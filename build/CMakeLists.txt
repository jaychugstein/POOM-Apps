# One POOM app as its own file, for the POOM's GAME SLOT. APP picks which one, POOM is the POOM firmware's folder
cmake_minimum_required(VERSION 3.16)
set(P "$ENV{POOM}")
set(EXTRA_COMPONENT_DIRS ${P}/board ${P}/components/button ${P}/drivers/button_driver ${P}/drivers/buzzer ${P}/drivers/i2c ${P}/drivers/ws2812
    ${P}/third-party/oled ${P}/third-party/lsm6ds3 ${P}/modules/poom_arduboy_display ${P}/modules/poom_sbus
    ${P}/applications/poom_imu_stream ${P}/applications/poom_led_rainbow)
if("$ENV{APP_RADIO}" STREQUAL "1")
    file(GLOB MORE LIST_DIRECTORIES true ${P}/modules/* ${P}/applications/* ${P}/third-party/* ${P}/drivers/* ${P}/kernel/* ${P}/components/*)
    foreach(d ${MORE})
        if(EXISTS ${d}/CMakeLists.txt AND NOT d MATCHES "poom_app_pack|zb_cli|esp-zigbee|open_?thread|poom_menu|poom_cli")
            list(APPEND EXTRA_COMPONENT_DIRS ${d})
        endif()
    endforeach()
    list(REMOVE_DUPLICATES EXTRA_COMPONENT_DIRS)
endif()
set(COMPONENTS main)
set(PROJECT_VER "$ENV{APP_VER}")
include($ENV{IDF_PATH}/tools/cmake/project.cmake)
project($ENV{APP})
