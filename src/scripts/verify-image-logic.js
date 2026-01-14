const { chromium } = require('playwright');
// Native fetch assumed in modern Node

(async () => {
    // We can't easily call valid API from here without running Next app,
    // so we'll simulate the logic on the page to verify it works.

    // OR we can just run the same extraction logic in a script on the real site
    // to see if it produces valid URLs.

    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    await page.goto('https://asset.led.go.th/newbidreg/default.asp');

    // Captcha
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

    if (!potentialCaptcha) { console.error('No captcha'); await browser.close(); return; }

    await page.fill('input#pass', potentialCaptcha);
    await page.fill('input#data', 'กรุงเทพมหานคร');
    await page.click('#GFG_Button');
    await page.waitForTimeout(3000);

    const imageLinks = await page.evaluate(() => {
        const rows = Array.from(document.querySelectorAll('table tr[onclick]'));
        return rows.map(row => {
            const input = row.querySelector('input[name="landpicture"]');
            if (!input || !input.value) return null;

            const path = input.value;
            // Logic replication
            if (path.includes(':')) {
                const parts = path.split('\\');
                if (parts.length >= 5) {
                    const filename = parts[parts.length - 1];
                    const day = parts[parts.length - 2];
                    const month = parts[parts.length - 3];
                    const year = parts[parts.length - 4];
                    const categoryRaw = parts[parts.length - 5];

                    let category = 'amn';
                    if (categoryRaw.includes('ล้ม')) {
                        category = 'lom';
                    }

                    return `https://asset.led.go.th/img/${category}/${year}/${month}/${day}/${filename}`;
                }
            }
            return null;
        });
    });

    console.log('Extracted URLs:', imageLinks.slice(0, 5));

    // Verify first non-null
    const url = imageLinks.find(u => u);
    if (url) {
        console.log('Verifying first URL:', url);
        // Note: fetch might not work if node version < 18 and no node-fetch
        // But we just want to see the URL structure mostly.
    }

    await browser.close();
})();
