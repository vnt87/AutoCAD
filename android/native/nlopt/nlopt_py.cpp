// Spike (on-device builds): the part of nlopt's Python API that CadQuery's sketch solver uses, over nlopt's C API.
// The desktop package builds nlopt's own SWIG bindings; SWIG is not needed here. Same names and behaviour for:
//   opt(algorithm, n), set_min_objective(f), set_lower_bounds, set_upper_bounds, set_ftol_abs, set_ftol_rel,
//   set_xtol_rel, set_xtol_abs, set_maxeval, set_maxtime, optimize(x0), last_optimum_value(), last_optimize_result(),
//   get_numevals(), plus the algorithm and result constants. f(x, grad) fills grad in place and returns the value.
#include <pybind11/pybind11.h>
#include <pybind11/numpy.h>
#include <nlopt.h>

#include <exception>
#include <stdexcept>
#include <string>
#include <vector>

namespace py = pybind11;
using Array = py::array_t<double, py::array::c_style | py::array::forcecast>;

namespace {

struct Opt {
    nlopt_opt o = nullptr;
    unsigned n = 0;
    py::object fn;
    double last_value = 0;
    int last_result = NLOPT_FAILURE;
    std::exception_ptr error;  // raised by the Python objective, rethrown after nlopt has returned

    Opt(int algorithm, unsigned dim) : n(dim) {
        o = nlopt_create(static_cast<nlopt_algorithm>(algorithm), dim);
        if (!o) throw std::invalid_argument("nlopt: invalid algorithm or dimension");
    }
    ~Opt() { if (o) nlopt_destroy(o); }
    Opt(const Opt&) = delete;
    Opt& operator=(const Opt&) = delete;
};

// nlopt calls this from C. A Python exception must not unwind through C frames: keep it, stop the optimizer, rethrow later.
double trampoline(unsigned n, const double* x, double* grad, void* data) {
    auto* self = static_cast<Opt*>(data);
    try {
        Array xa(n, x);  // a copy: the callback may keep it
        Array ga;
        if (grad) ga = Array(n, grad, py::capsule(grad, [](void*) {}));  // a view on nlopt's buffer, no copy: f writes into it
        else ga = Array(0);
        return self->fn(xa, ga).cast<double>();
    } catch (...) {
        self->error = std::current_exception();
        nlopt_force_stop(self->o);
        return 0.0;
    }
}

std::vector<double> to_vec(const Array& a, unsigned n, const char* what) {
    if (static_cast<unsigned>(a.size()) != n) throw std::invalid_argument(std::string("nlopt: ") + what + " has the wrong length");
    return std::vector<double>(a.data(), a.data() + a.size());
}

void check(nlopt_result r, const char* what) {
    if (r >= 0) return;
    switch (r) {
        case NLOPT_INVALID_ARGS: throw std::invalid_argument(std::string("nlopt invalid argument (") + what + ")");
        case NLOPT_OUT_OF_MEMORY: throw std::bad_alloc();
        case NLOPT_ROUNDOFF_LIMITED: throw std::runtime_error("nlopt roundoff-limited");
        case NLOPT_FORCED_STOP: throw std::runtime_error("nlopt forced stop");
        default: throw std::runtime_error("nlopt failure");
    }
}

}  // namespace

PYBIND11_MODULE(nlopt, m) {
    m.doc() = "nlopt subset for CadQuery's sketch solver (Android build)";

    py::class_<Opt>(m, "opt")
        .def(py::init<int, unsigned>(), py::arg("algorithm"), py::arg("n"))
        .def("set_min_objective", [](Opt& s, py::object f) {
            s.fn = f;
            check(nlopt_set_min_objective(s.o, trampoline, &s), "set_min_objective");
        })
        .def("set_lower_bounds", [](Opt& s, const Array& lb) { check(nlopt_set_lower_bounds(s.o, to_vec(lb, s.n, "lower bounds").data()), "lb"); })
        .def("set_lower_bounds", [](Opt& s, double lb) { check(nlopt_set_lower_bounds1(s.o, lb), "lb"); })
        .def("set_upper_bounds", [](Opt& s, const Array& ub) { check(nlopt_set_upper_bounds(s.o, to_vec(ub, s.n, "upper bounds").data()), "ub"); })
        .def("set_upper_bounds", [](Opt& s, double ub) { check(nlopt_set_upper_bounds1(s.o, ub), "ub"); })
        .def("set_ftol_abs", [](Opt& s, double v) { check(nlopt_set_ftol_abs(s.o, v), "ftol_abs"); })
        .def("set_ftol_rel", [](Opt& s, double v) { check(nlopt_set_ftol_rel(s.o, v), "ftol_rel"); })
        .def("set_xtol_rel", [](Opt& s, double v) { check(nlopt_set_xtol_rel(s.o, v), "xtol_rel"); })
        .def("set_xtol_abs", [](Opt& s, double v) { check(nlopt_set_xtol_abs1(s.o, v), "xtol_abs"); })
        .def("set_xtol_abs", [](Opt& s, const Array& v) { check(nlopt_set_xtol_abs(s.o, to_vec(v, s.n, "xtol_abs").data()), "xtol_abs"); })
        .def("set_maxeval", [](Opt& s, int v) { check(nlopt_set_maxeval(s.o, v), "maxeval"); })
        .def("set_maxtime", [](Opt& s, double v) { check(nlopt_set_maxtime(s.o, v), "maxtime"); })
        .def("optimize", [](Opt& s, const Array& x0) {
            std::vector<double> x = to_vec(x0, s.n, "x0");
            double minf = 0;
            s.error = nullptr;
            nlopt_result r = nlopt_optimize(s.o, x.data(), &minf);
            if (s.error) std::rethrow_exception(s.error);  // the objective raised
            s.last_value = minf;
            s.last_result = r;
            check(r, "optimize");
            return Array(s.n, x.data());
        })
        .def("last_optimum_value", [](Opt& s) { return s.last_value; })
        .def("last_optimize_result", [](Opt& s) { return s.last_result; })
        .def("get_numevals", [](Opt& s) { return nlopt_get_numevals(s.o); })
        .def("get_dimension", [](Opt& s) { return s.n; });

    // The constants Python code is most likely to use (values from nlopt.h, so they follow the library)
    m.attr("LD_SLSQP") = static_cast<int>(NLOPT_LD_SLSQP);
    m.attr("LD_MMA") = static_cast<int>(NLOPT_LD_MMA);
    m.attr("LD_LBFGS") = static_cast<int>(NLOPT_LD_LBFGS);
    m.attr("LN_COBYLA") = static_cast<int>(NLOPT_LN_COBYLA);
    m.attr("LN_NELDERMEAD") = static_cast<int>(NLOPT_LN_NELDERMEAD);
    m.attr("LN_BOBYQA") = static_cast<int>(NLOPT_LN_BOBYQA);
    m.attr("SUCCESS") = static_cast<int>(NLOPT_SUCCESS);
    m.attr("STOPVAL_REACHED") = static_cast<int>(NLOPT_STOPVAL_REACHED);
    m.attr("FTOL_REACHED") = static_cast<int>(NLOPT_FTOL_REACHED);
    m.attr("XTOL_REACHED") = static_cast<int>(NLOPT_XTOL_REACHED);
    m.attr("MAXEVAL_REACHED") = static_cast<int>(NLOPT_MAXEVAL_REACHED);
    m.attr("MAXTIME_REACHED") = static_cast<int>(NLOPT_MAXTIME_REACHED);
}
