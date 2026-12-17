cmake_minimum_required(VERSION 3.16)

project(bangladesh_national_identity_card
  VERSION 0.1.0
  DESCRIPTION "Validate the National Identity Card Number (NID) of Bangladesh"
  HOMEPAGE_URL "https://github.com/publicprojects-io/bangladesh-national-identity-card/tree/main/implementations/cpp"
  LANGUAGES CXX)

include(GNUInstallDirs)

# The header-only library: link publicprojects::bangladesh_national_identity_card to get the include path and C++17.
add_library(bangladesh_national_identity_card INTERFACE)
add_library(publicprojects::bangladesh_national_identity_card ALIAS bangladesh_national_identity_card)
target_include_directories(bangladesh_national_identity_card INTERFACE
  $<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}/include>
  $<INSTALL_INTERFACE:${CMAKE_INSTALL_INCLUDEDIR}>)
target_compile_features(bangladesh_national_identity_card INTERFACE cxx_std_17)

# cmake --install puts the header and a package configuration in place, so that
# find_package(bangladesh_national_identity_card CONFIG REQUIRED) provides publicprojects::bangladesh_national_identity_card.
install(TARGETS bangladesh_national_identity_card EXPORT bangladesh_national_identity_card-targets)
install(DIRECTORY include/ DESTINATION ${CMAKE_INSTALL_INCLUDEDIR})
install(EXPORT bangladesh_national_identity_card-targets
  FILE bangladesh_national_identity_cardConfig.cmake
  NAMESPACE publicprojects::
  DESTINATION ${CMAKE_INSTALL_LIBDIR}/cmake/bangladesh_national_identity_card)

# The tests build only when this is the top-level project, not when it is fetched by another.
if(CMAKE_SOURCE_DIR STREQUAL CMAKE_CURRENT_SOURCE_DIR)
  option(BUILD_TESTING "Build the tests" ON)
  if(BUILD_TESTING)
    enable_testing()
    add_executable(test_bangladesh_national_identity_card tests/test_bangladesh_national_identity_card.cpp tests/second_unit.cpp)
    target_link_libraries(test_bangladesh_national_identity_card PRIVATE publicprojects::bangladesh_national_identity_card)
    set_target_properties(test_bangladesh_national_identity_card PROPERTIES CXX_EXTENSIONS OFF)
    if(MSVC)
      target_compile_options(test_bangladesh_national_identity_card PRIVATE /W4 /WX /utf-8)
    else()
      target_compile_options(test_bangladesh_national_identity_card PRIVATE -Wall -Wextra -Wpedantic -Werror -Wconversion -Wsign-conversion -Wshadow)
    endif()
    add_test(NAME test_bangladesh_national_identity_card COMMAND test_bangladesh_national_identity_card)
  endif()
endif()
