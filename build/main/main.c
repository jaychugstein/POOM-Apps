// Runs one POOM app by itself, from the POOM's GAME SLOT. By Jay Chugstein. SPDX-License-Identifier: MIT
// Leaving the app restarts the POOM, and its own start-up code goes back to the normal menu.
#include "Arduboy2.h"
#include "button_driver.h"
#include "esp_ota_ops.h"
#include "esp_system.h"
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"
#include "i2c.h"
#include "nvs_flash.h"
#include "poom_led_rainbow.h"
#include "poom_sbus.h"

void APP_SHOW(void);
static volatile bool s_done;
static void done_(const poom_sbus_msg_t *msg, void *ctx) { (void)msg; (void)ctx; s_done = true; }

/* the POOM's start-up code already goes back to the normal menu next time. If an older one didn't, do it here */
static void home_next_(void)
{
    const esp_partition_t *poom = esp_partition_find_first(ESP_PARTITION_TYPE_APP, ESP_PARTITION_SUBTYPE_APP_OTA_0, NULL);
    const esp_partition_t *next = esp_ota_get_boot_partition();
    if ((poom != NULL) && ((next == NULL) || (next->address != poom->address)))
    {
        (void)esp_ota_set_boot_partition(poom);
    }
}

void app_main(void)
{
    home_next_();
    (void)nvs_flash_init();          /* if this can't start, the app still runs: it just won't save. Never erase the POOM's own settings */
    i2c_init();
    i2c_unlock();
    poom_sbus_init();
    poom_sbus_start(4, 4096);
    button_module_begin();
    poom_arduboy_begin();
#ifndef APP_NO_BLINK
    poom_led_rainbow_init();         /* blinks a light twice. Apps that ask about flashing first go without */
#endif
    (void)poom_sbus_register_topic("poom/menu/resume");
    (void)poom_sbus_subscribe_cb("poom/menu/resume", done_, "standalone");
    APP_SHOW();
    while (!s_done)
    {
        vTaskDelay(pdMS_TO_TICKS(100));
    }
    vTaskDelay(pdMS_TO_TICKS(250));  /* let the app finish tidying up */
    esp_restart();
}
