"""Spike (on-device builds): stand-ins for the packages CadQuery imports but that have no Android build.

CadQuery 2.8.0 imports vtkmodules (rendering and VTK exporters), numba (speed-ups in nurbs.py) and casadi (assembly
constraints) at module level. None of them is ever called while building a model with `soma build`: the GLB comes from
soma's own mesher, not VTK. Calling a stub raises, it never returns a wrong result. (nlopt, the sketch solver, is a real
Android build: native/nlopt.) Call `install()` once before `import cadquery`.
"""
import importlib.abc
import importlib.machinery
import sys
import types

# Top-level packages replaced by stubs (scipy: no Chaquopy wheel for Python 3.13, only nurbs.py uses scipy.sparse)
STUBBED = ("vtkmodules", "vtk", "scipy", "numba", "casadi", "trame", "trame_vtk", "trame_components", "trame_vuetify")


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
