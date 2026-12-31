/* launch two separate browser instances using Playwright:
1. Load Red Bus in an Edge browser instance and verify the page title and URL.
2. Load Flipkart in a Webkit browser instance and verify the page title and URL. */


import { chromium, webkit, test } from "@playwright/test";

test('Launch RedBus in Edge and Flipkart in WebKit', async () => {

    // Browser Instance 1 - Microsoft Edge
    const edgeBrowser = await chromium.launch({
        channel: 'msedge',
        headless: false
    });

    const edgeContext = await edgeBrowser.newContext();
    const edgePage = await edgeContext.newPage();

    await edgePage.goto('https://www.redbus.in');

    console.log('========== REDBUS - EDGE ==========');
    console.log('Page Title:', await edgePage.title());
    console.log('Current URL:', edgePage.url());


    // Browser Instance 2 - WebKit
    const webkitBrowser = await webkit.launch({
        headless: false
    });

    const webkitContext = await webkitBrowser.newContext();
    const webkitPage = await webkitContext.newPage();

    await webkitPage.goto('https://www.flipkart.com');

    console.log('========== FLIPKART - WEBKIT ==========');
    console.log('Page Title:', await webkitPage.title());
    console.log('Current URL:', webkitPage.url());


    // Keep both browsers open for observation
    await edgePage.waitForTimeout(5000);

    // Close both browser instances
    await edgeBrowser.close();
    await webkitBrowser.close();

});

/* Output:
Running 1 test using 1 worker
[chromium] › tests\launchFlipkartRedbus.spec.ts:8:1 › Launch RedBus in Edge and Flipkart in WebKit
========== REDBUS - EDGE ==========
Page Title: Bus Booking Online and Train Tickets at Lowest Price - redBus
Current URL: https://www.redbus.in/
========== FLIPKART - WEBKIT ==========
Page Title: Online Shopping Site for Mobiles, Electronics, Furniture, Grocery, Lifestyle, Books & More. Best Offers!
Current URL: https://www.flipkart.com/
  1 passed (17.5s)
   */