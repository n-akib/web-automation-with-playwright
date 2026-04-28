const { test, expect } = require('@playwright/test');

test.describe('Browser context handling', () => {
  test('@regression should isolate cookies between two independent contexts', async ({ browser }) => {
    const firstContext = await browser.newContext();
    const secondContext = await browser.newContext();
    await firstContext.addCookies([
      {
        name: 'session',
        value: 'context-one',
        domain: 'automationexercise.com',
        path: '/'
      }
    ]);

    const firstCookies = await firstContext.cookies('https://automationexercise.com/');
    const secondCookies = await secondContext.cookies('https://automationexercise.com/');

    expect(firstCookies.some((cookie) => cookie.name === 'session')).toBeTruthy();
    expect(secondCookies.some((cookie) => cookie.name === 'session')).toBeFalsy();

    await firstContext.close();
    await secondContext.close();
  });
});
