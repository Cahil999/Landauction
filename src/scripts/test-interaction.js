const { chromium } = require('playwright');

(async () => {
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();

    await page.goto('https://asset.led.go.th/newbidreg/default.asp');

    // Check initial state of ampur
    const ampurBefore = await page.evaluate(() => {
        const el = document.querySelector('input[name="ampur"]');
        return { tagName: el.tagName, outerHTML: el.outerHTML, list: el.getAttribute('list') };
    });
    console.log('Ampur Before:', ampurBefore);

    // Fill Province
    await page.fill('input#data', 'นนทบุรี');
    // Trigger events
    await page.dispatchEvent('input#data', 'change');
    await page.dispatchEvent('input#data', 'blur');

    await page.waitForTimeout(2000);

    // Check state of ampur
    const ampurAfter = await page.evaluate(() => {
        const el = document.querySelector('input[name="ampur"]'); // Or select?
        const sel = document.querySelector('select[name="ampur"]');
        if (sel) return { tagName: 'SELECT', optionsCount: sel.options.length };
        return { tagName: el.tagName, outerHTML: el.outerHTML, list: el.getAttribute('list') };
    });
    console.log('Ampur After:', ampurAfter);

    await browser.close();
})();
