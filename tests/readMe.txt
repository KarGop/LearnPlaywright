
Install playwright in specific workspace: npm init playwright@latest
Check the version: npx playwright --version
execute specific test script: npx playwright test filename.spec.ts
open last HTML report run: npx playwright show-report

See the browser window: add --headed flag
Run tests on different browsers: --project=chromium --project webkit --project firefox
Run one file: npx playwright test tests/example.spec.ts.

Run last failed tests: npx playwright test --last-failed
Debug tests in UI mode: npx playwright test --ui
Debug tests with the Playwright Inspector: npx playwright test --debug

===============================================================================
Types of Load States:
Load state	Meaning
commit	Navigation response has been received and the document has started loading.
domcontentloaded	HTML document has been completely parsed and DOM is ready.
load	Page and dependent resources such as images, stylesheets and scripts have loaded.

===============================================================================
waitForLoadState vs waitForTimeout:
waitForLoadState()	waitForTimeout()
Waits for a browser loading event	Waits for a fixed duration
Event-based waiting	Time-based waiting
No fixed delay required	Fixed delay required
Generally preferred	Avoid unnecessary use

Example:
await page.waitForTimeout(5000);
This waits exactly 5 seconds, even if the page loads in 1 second.
===============================================================================