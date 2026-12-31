import { chromium, test } from "@playwright/test";

//Manually launch chromium browser
test('Launch Amazon with Manual browser launch', async () => {
    let browser = await chromium.launch({ headless: false })  //Explicitly launches Chromium
    let context = await browser.newContext()
    let page = await context.newPage()

    // console.log("Manual browser:", browser.browserType().name());
    // console.log("Manual Browser user agent:", await page.evaluate(() => navigator.userAgent));
    // console.log("Browser executable:", browser.browserType().executablePath());

    await page.goto('https://www.redbus.in/') //url of the page
    console.log('Browser URL:', page.url());

    await page.waitForLoadState('domcontentloaded')
    console.log('DOM is loaded')

    await page.waitForLoadState('load');
    console.log('Page is fully loaded');

    await page.waitForTimeout(3000)
    
    //title of the page
    console.log('Title:', await page.title())
})
