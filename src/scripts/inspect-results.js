const { chromium } = require('playwright');

(async () => {
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();

    console.log('Navigating...');
    await page.goto('https://asset.led.go.th/newbidreg/default.asp');

    // Find Captcha
    const potentialCaptcha = await page.evaluate(() => {
        const textNodes = [];
        function getText(node) {
            if (node.nodeType === 3) textNodes.push(node.nodeValue);
            else node.childNodes.forEach(getText);
        }
        getText(document.body);
        const fullText = textNodes.join(' ');
        const match = fullText.match(/รหัสยืนยัน\s*(\d{6})/);
        return match ? match[1] : (fullText.match(/(\d{6})/) || [])[1];
    });

    if (!potentialCaptcha) {
        console.error('No captcha found');
        await browser.close();
        return;
    }

    console.log('Captcha:', potentialCaptcha);
    await page.fill('input#pass', potentialCaptcha);
    await page.fill('input#data', 'กรุงเทพมหานคร'); // Search Bangkok
    await page.click('#GFG_Button');

    await page.waitForTimeout(3000);

    // Inspect first row
    const rowHTML = await page.evaluate(() => {
        const row = document.querySelector('table tr[onclick]');
        return row ? row.outerHTML : 'No row found';
    });

    console.log('First Row HTML:', rowHTML);

    await browser.close();
})();
