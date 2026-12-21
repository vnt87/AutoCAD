cmake_minimum_required(VERSION 3.22)
# Spike (on-device builds, step 3): the trimmed OCP bindings as one Python extension for Android.
# Configured by build-ocp.sh, which passes WORK, ABI paths and the Python target.
project(OCP LANGUAGES CXX C)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_POSITION_INDEPENDENT_CODE ON)

set(TRIMMED "${WORK}/ocp/trimmed")
file(GLOB CPP_FILES "${TRIMMED}/*.cpp")

add_library(OCP MODULE ${CPP_FILES})
# pybind11 is header-only; its own CMake wants a desktop Python, so only the headers are used
target_include_directories(OCP PRIVATE "${PYBIND11_SRC}/include" "${TRIMMED}" "${OCCT_INSTALL}/include/opencascade" "${PYTHON_INCLUDE}" "${FMT_SRC}/include" "${WORK}/rapidjson/include")
target_compile_definitions(OCP PRIVATE FMT_HEADER_ONLY=1)
target_compile_options(OCP PRIVATE -fpermissive -fvisibility=hidden -fvisibility-inlines-hidden -ffunction-sections -fdata-sections -O2 -w)

file(GLOB OCCT_LIBS "${OCCT_INSTALL}/lib/libTK*.a")
target_link_libraries(OCP PRIVATE "-Wl,--start-group" ${OCCT_LIBS} "${WORK}/freetype-install-${ANDROID_ABI}/lib/libfreetype.a" "-Wl,--end-group" "${PYTHON_LIB}" log)
target_link_options(OCP PRIVATE -Wl,--gc-sections -Wl,--allow-multiple-definition -Wl,--exclude-libs,ALL)
set_target_properties(OCP PROPERTIES PREFIX "" SUFFIX ".cpython-313-${PY_TRIPLE}.so")
