import { chromium } from "playwright"
import {test, expect}  from '@playwright/test'


test('NoFixture', async()=>{

    const browser = await chromium.launch({
        channel: 'chrome',
        headless: false
    });

    const page = await browser.newPage();
    await page.goto("https://www.google.com/");
    console.log(await page.title())
    await browser.close();
})