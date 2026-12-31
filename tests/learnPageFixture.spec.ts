import { test } from "@playwright/test";

/* page fixture is an inbuilt playwright fixture that provides a fresh browser tab for each test
    automatically, so we can directly perform actions without manually creating browser,context, page */

test("Launch browser using fixture", async ({ page }) => {
    /* console.log(
        "Fixture Browser:",
        page.context().browser()?.browserType().name()
    ); */
    // console.log("Fixture UA:", await page.evaluate(() => navigator.userAgent));
    /* console.log(
        "Fixture executable:",
        page.context().browser()?.browserType().executablePath()
    ); */
    await page.goto("https://playwright.dev/")
    console.log('Browser URL:', page.url());
    await page.waitForLoadState('domcontentloaded')
    console.log(`TITLE USING PAGE FIXTURE: ${await page.title()}`)
})


/* 
npx playwright test learnPageFixture.spec.ts --headed

OUTPUT:
======

Running 4 tests using 4 workers
[webkit] › tests\learnPageFixture.spec.ts:6:1 › Launch browser using fixture
Browser URL: https://playwright.dev/
[Microsoft Edge] › tests\learnPageFixture.spec.ts:6:1 › Launch browser using fixture
Browser URL: https://playwright.dev/
[webkit] › tests\learnPageFixture.spec.ts:6:1 › Launch browser using fixture
TITLE USING PAGE FIXTURE: Fast and reliable end-to-end testing for modern web apps | Playwright
[Microsoft Edge] › tests\learnPageFixture.spec.ts:6:1 › Launch browser using fixture
TITLE USING PAGE FIXTURE: Fast and reliable end-to-end testing for modern web apps | Playwright
[chromium] › tests\learnPageFixture.spec.ts:6:1 › Launch browser using fixture
Browser URL: https://playwright.dev/
TITLE USING PAGE FIXTURE: Fast and reliable end-to-end testing for modern web apps | Playwright
[firefox] › tests\learnPageFixture.spec.ts:6:1 › Launch browser using fixture
Browser URL: https://playwright.dev/
TITLE USING PAGE FIXTURE: Fast and reliable end-to-end testing for modern web apps | Playwright
  4 passed (18.1s)

*/