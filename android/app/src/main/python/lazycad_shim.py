"""Spike (on-device builds): stand-ins for the packages CadQuery imports but that have no Android build.

CadQuery 2.8.0 imports vtkmodules (rendering and VTK exporters), numba (speed-ups in nurbs.py) at module level. None of them is ever called while building a model with `soma build`: the GLB comes from
soma's own mesher, not VTK. Calling a stub raises, it never returns a wrong result. (nlopt, the sketch solver, and casadi, the assembly
solver, are real Android builds: native/nlopt, native/build-casadi.sh.) Call `install()` once before `import cadquery`.
"""
import importlib.abc
import importlib.machinery
import sys
import types

# Top-level packages replaced by stubs (scipy: no Chaquopy wheel for Python 3.13, only nurbs.py uses scipy.sparse)
STUBBED = ("vtkmodules", "vtk", "scipy", "numba", "trame", "trame_vtk", "trame_components", "trame_vuetify")


class _Unavailable(Exception):
    pass


def _make_stub_class(module, name):
    def refuse(self, *a, **k):
        raise _Unavailable(f"{module}.{name} is not available on Android (needs a desktop build of {module.split('.')[0]})")
    # A real class: can be used in annotations, as a base class and in isinstance checks; using it raises
    return type(name, (), {"__init__": refuse, "__module__": module})


class _StubModule(types.ModuleType):
    def __init__(self, name):
        super().__init__(name)
        self.__path__ = []  # lets `import vtkmodules.vtkRenderingCore` find submodules through the finder
        self.__stub__ = True

    def __getattr__(self, attr):
        if attr.startswith("__"):
            raise AttributeError(attr)
        if self.__name__ == "numba" and attr == "njit":
            return _njit
        cls = _make_stub_class(self.__name__, attr)
        setattr(self, attr, cls)
        return cls


def _njit(*args, **kwargs):
    """numba.njit without numba: the plain Python function (slower, same result)."""
    if len(args) == 1 and callable(args[0]) and not kwargs:
        return args[0]
    return lambda f: f


class _Finder(importlib.abc.MetaPathFinder, importlib.abc.Loader):
    def find_spec(self, fullname, path=None, target=None):
        if fullname.split(".")[0] in STUBBED:
            return importlib.machinery.ModuleSpec(fullname, self, is_package=True)
        return None

    def create_module(self, spec):
        return _StubModule(spec.name)

    def exec_module(self, module):
        pass


# OCP modules left out of the Android build (VTK/OpenGL bindings, native/prepare_ocp.py DROP_ALL). cadquery imports the
# IVtk ones for its VTK conversion only. OCP is one extension module, not a package, so `from OCP.X import ...` works only
# for names already in sys.modules: register them here.
DROPPED_OCP = ("IVtk", "IVtkOCC", "IVtkTools", "IVtkVTK")


def install():
    if not any(isinstance(f, _Finder) for f in sys.meta_path):
        sys.meta_path.append(_Finder())  # last: a real package, if one is ever installed, still wins
    import OCP  # noqa: F401  (the extension registers its own submodules)
    for name in DROPPED_OCP:
        sys.modules.setdefault("OCP." + name, _StubModule("OCP." + name))
    try:
        use_newton_instead_of_ipopt()  # needs the real casadi (native/build-casadi.sh); without it assemblies just fail
    except ImportError:
        pass

class _Solution:
    """What `Opti.solve_limited()` returns; CadQuery only calls `.stats()` on it and reads values from the Opti."""

    def __init__(self, opti, stats):
        self._opti, self._stats = opti, stats

    def stats(self):
        return dict(self._stats)

    def value(self, expr, *args):
        return self._opti.value(expr, *args)


def use_newton_instead_of_ipopt():
    """CadQuery's assembly solver minimises one smooth sum-of-squares objective over the parts' poses with
    `Opti.solver("ipopt", ...)`, then `Opti.solve_limited()`. There are no constraints: the assembly constraints
    are cost terms. IPOPT needs MUMPS (Fortran), which the Android NDK cannot build, and casadi's own `sqpmethod`
    gave up on about half of a random set of assemblies. So the minimisation is done here instead: casadi still
    supplies the exact gradient and Hessian, and a damped Newton iteration (eigenvalues of the Hessian reflected to
    be positive, backtracking line search) does the rest. Problems with constraints (not CadQuery's) and other
    solvers go to casadi unchanged. Call once after `import cadquery`; safe to call again."""
    import casadi as ca
    import numpy as np

    if getattr(ca.Opti, "_lazycad_newton", False):
        return
    original_solver = ca.Opti.solver
    original_solve_limited = ca.Opti.solve_limited

    def solver(self, plugin, plugin_options=None, solver_options=None):
        self._lazycad_ipopt = plugin == "ipopt"
        if self._lazycad_ipopt:
            self._lazycad_verbose = int((solver_options or {}).get("print_level", 0)) > 0
            return None
        return original_solver(self, plugin, plugin_options or {}, solver_options or {})

    def solve_limited(self):
        if not getattr(self, "_lazycad_ipopt", False) or self.ng != 0:
            return original_solve_limited(self)
        x, p, f = self.x, self.p, self.f
        fgh = ca.Function("fgh", [x, p], [f, ca.gradient(f, x), ca.hessian(f, x)[0]])

        def stop_here():
            # Opti.value() only answers after a solve: run casadi's solver with tolerances so loose that it stops at
            # once, at the current initial guess
            original_solver(self, "sqpmethod", {"qpsol": "qrqp", "qpsol_options": {"print_iter": False,
                "print_header": False, "print_info": False}, "tol_pr": 1e30, "tol_du": 1e30, "print_header": False,
                "print_iteration": False, "print_status": False, "print_time": False}, {})
            original_solve_limited(self)

        stop_here()
        pv = np.array(self.value(p), dtype=float).reshape(-1)
        xk = np.array(self.value(x), dtype=float).reshape(-1)

        def at(v):
            fv, g, h = fgh(v, pv)
            return float(fv), np.array(g, dtype=float).reshape(-1), np.array(h.full(), dtype=float)

        fk, g, h = at(xk)
        status, iters = "Maximum_Iterations_Exceeded", 0
        for iters in range(1, 501):
            if xk.size == 0 or np.max(np.abs(g)) <= 1e-12 * (1.0 + abs(fk)):  # no free variables: nothing to solve
                status = "Solve_Succeeded"
                break
            w, v = np.linalg.eigh(0.5 * (h + h.T))
            w = np.maximum(np.abs(w), 1e-8 * max(1.0, float(np.max(np.abs(w)))))
            step = -v @ ((v.T @ g) / w)
            slope = float(g @ step)
            t, accepted = 1.0, False
            for _ in range(60):
                xn = xk + t * step
                fn = float(fgh(xn, pv)[0])
                if np.isfinite(fn) and fn <= fk + 1e-4 * t * slope:
                    accepted = True
                    break
                t *= 0.5
            if not accepted:
                status = "Search_Direction_Becomes_Too_Small"
                break
            small = np.max(np.abs(t * step)) <= 1e-14 * (1.0 + np.max(np.abs(xk)))
            xk = xn
            fk, g, h = at(xk)
            if small:
                status = "Solve_Succeeded"
                break
        # hand the result to Opti, so that Opti.value() returns it
        self.set_initial(x, xk)
        stop_here()
        stats = {"success": status == "Solve_Succeeded", "return_status": status, "iter_count": iters,
                 "unified_return_status": "SOLVER_RET_SUCCESS" if status == "Solve_Succeeded" else "SOLVER_RET_LIMITED"}
        return _Solution(self, stats)

    ca.Opti.solver = solver
    ca.Opti.solve_limited = solve_limited
    ca.Opti._lazycad_newton = True
