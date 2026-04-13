cmake_minimum_required(VERSION 3.28)
project(openMP)

set(CMAKE_CXX_STANDARD 17)

add_executable(openMP main.cpp)

add_executable(p2 punkt2.cpp)
add_executable(p3 punkt3.cpp)
add_executable(p4 punkt4.cpp)
add_executable(p5 punkt5.cpp)
add_executable(p6 punkt6.cpp)
add_executable(p7 punkt7.cpp)


# include для omp.h
include_directories(/opt/homebrew/opt/libomp/include)

# OpenMP флаги
target_compile_options(openMP PRIVATE -Xpreprocessor -fopenmp)

# библиотека
target_link_libraries(openMP /opt/homebrew/opt/libomp/lib/libomp.dylib)


target_compile_options(p2 PRIVATE -Xpreprocessor -fopenmp)
target_link_libraries(p2 /opt/homebrew/opt/libomp/lib/libomp.dylib)

target_compile_options(p3 PRIVATE -Xpreprocessor -fopenmp)
target_link_libraries(p3 /opt/homebrew/opt/libomp/lib/libomp.dylib)

target_compile_options(p4 PRIVATE -Xpreprocessor -fopenmp)
target_link_libraries(p4 /opt/homebrew/opt/libomp/lib/libomp.dylib)

target_compile_options(p5 PRIVATE -Xpreprocessor -fopenmp)
target_link_libraries(p5 /opt/homebrew/opt/libomp/lib/libomp.dylib)

target_compile_options(p6 PRIVATE -Xpreprocessor -fopenmp)
target_link_libraries(p6 /opt/homebrew/opt/libomp/lib/libomp.dylib)

target_compile_options(p7 PRIVATE -Xpreprocessor -fopenmp)
target_link_libraries(p7 /opt/homebrew/opt/libomp/lib/libomp.dylib)