cmake_minimum_required(VERSION 3.22)
# Spike (on-device builds): nlopt 2.11.0 as a static library plus the pybind11 wrapper in nlopt_py.cpp, one Python
# extension per ABI. Configured by build-nlopt.sh.
project(nlopt_android LANGUAGES C CXX)
set(CMAKE_POSITION_INDEPENDENT_CODE ON)
set(CMAKE_CXX_STANDARD 17)

# Only the C library: no SWIG, Python, Octave, Matlab or Guile bindings
set(NLOPT_PYTHON OFF CACHE BOOL "" FORCE)
set(NLOPT_OCTAVE OFF CACHE BOOL "" FORCE)
set(NLOPT_MATLAB OFF CACHE BOOL "" FORCE)
set(NLOPT_GUILE OFF CACHE BOOL "" FORCE)
set(NLOPT_SWIG OFF CACHE BOOL "" FORCE)
set(NLOPT_TESTS OFF CACHE BOOL "" FORCE)
set(BUILD_SHARED_LIBS OFF CACHE BOOL "" FORCE)
add_subdirectory("${NLOPT_SRC}" nlopt-lib EXCLUDE_FROM_ALL)

add_library(nlopt_module MODULE nlopt_py.cpp)
target_include_directories(nlopt_module PRIVATE "${PYBIND11_SRC}/include" "${PYTHON_INCLUDE}" "${NLOPT_SRC}/src/api" "${CMAKE_BINARY_DIR}/nlopt-lib")
target_compile_options(nlopt_module PRIVATE -fvisibility=hidden -O2)
target_link_libraries(nlopt_module PRIVATE nlopt "${PYTHON_LIB}")
target_link_options(nlopt_module PRIVATE -Wl,--gc-sections -Wl,--exclude-libs,ALL)
set_target_properties(nlopt_module PROPERTIES OUTPUT_NAME nlopt PREFIX "" SUFFIX ".cpython-313-${PY_TRIPLE}.so")
