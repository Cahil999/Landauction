const { chromium } = require('playwright');

(async () => {
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();

    console.log('Navigating to page...');
    await page.goto('https://asset.led.go.th/newbidreg/default.asp');

    // Dump all select and input elements inside the form (or body)
    const inputs = await page.evaluate(() => {
        const els = Array.from(document.querySelectorAll('select, input'));
        return els.map(el => {
            const info = {
                tagName: el.tagName,
                id: el.id,
                name: el.name,
                width: el.style.width,
                placeholder: el.placeholder,
                value: el.value,
                optionsCount: el.tagName === 'SELECT' ? el.options.length : undefined,
            };
            if (el.tagName === 'SELECT') {
                info.options = Array.from(el.options).map(o => ({ text: o.text, value: o.value })).slice(0, 10); // First 10
            }
            return info;
        });
    });

    console.log('Form Elements:', JSON.stringify(inputs, null, 2));

    await browser.close();
})();
