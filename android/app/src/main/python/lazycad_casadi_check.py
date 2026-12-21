"""Spike (on-device builds): small casadi checks, run on the phone and on the desktop with the same results.
`run()` returns "name=json" lines: the NLP solve CadQuery's assembly solver replaces IPOPT with, and the sparse LDL
solve that cadquery/occ_impl/nurbs.py uses."""
import json


def run():
    import casadi as ca
    out = {}
    # min (x-1)^2 + (y-2)^2  subject to  x + y == 1   ->  x = 0, y = 1
    opti = ca.Opti()
    x = opti.variable(2)
    opti.minimize((x[0] - 1) ** 2 + (x[1] - 2) ** 2)
    opti.subject_to(x[0] + x[1] == 1)
    opti.set_initial(x, [5, -3])
    opti.solver("sqpmethod", {"qpsol": "qrqp", "print_header": False, "print_iteration": False, "print_time": False},
                {})
    sol = opti.solve()
    out["opti_sqpmethod"] = [round(float(v), 6) for v in sol.value(x)]
    # the same through nlpsol directly
    xs = ca.MX.sym("x", 2)
    nlp = {"x": xs, "f": (xs[0] - 1) ** 2 + (xs[1] - 2) ** 2, "g": xs[0] + xs[1]}
    s = ca.nlpsol("s", "sqpmethod", nlp, {"qpsol": "qrqp", "print_header": False, "print_iteration": False,
                                           "print_time": False})
    r = s(x0=[5, -3], lbg=1, ubg=1)
    out["nlpsol_sqpmethod"] = [round(float(v), 6) for v in r["x"].full().ravel()]
    # sparse LDL, as nurbs.py uses it: solve A z = b with A = [[4, 1], [1, 3]]
    A = ca.DM([[4, 1], [1, 3]])
    D, L, P = ca.ldl(A, True)
    z = ca.ldl_solve(ca.DM([1, 2]), D, L, P)
    out["ldl_solve"] = [round(float(v), 6) for v in z.full().ravel()]
    return sorted(f"{k}={json.dumps(v)}" for k, v in out.items())


if __name__ == "__main__":
    print("\n".join(run()))
