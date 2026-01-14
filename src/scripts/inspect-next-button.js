const { chromium } = require('playwright');

async function inspectNextButton() {
    const browser = await chromium.launch({ headless: false });
    const page = await browser.newPage();

    try {
        await page.goto('https://asset.led.go.th/newbidreg/default.asp');

        // Reuse captcha logic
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

        if (potentialCaptcha) await page.fill('input#pass', potentialCaptcha);

        await page.fill('input#data', 'กรุงเทพมหานคร');
        await page.click('#GFG_Button');
        await page.waitForTimeout(5000);

        // Targeted inspection for Next button
        const nextButtonInfo = await page.evaluate(() => {
            // Look for font awesome icons usually used for next
            const icons = Array.from(document.querySelectorAll('.fas, .fa'));
            const nextIcon = icons.find(i => i.className.includes('forward') || i.className.includes('right') || i.className.includes('next'));

            if (nextIcon) {
                const link = nextIcon.closest('a');
                const form = link ? link.closest('form') : null;
                return {
                    found: true,
                    linkHTML: link ? link.outerHTML : 'No link',
                    formHTML: form ? form.outerHTML : 'No form',
                    formName: form ? form.name : null,
                    pageInputValue: form ? form.querySelector('input[name="page"]')?.value : null
                };
            }

            // Fallback: search for text "ถัดไป"
            const links = Array.from(document.querySelectorAll('a'));
            const nextLink = links.find(a => a.innerText.includes('ถัดไป') || a.innerText.includes('Next'));
            if (nextLink) {
                const form = nextLink.closest('form');
                return {
                    found: true,
                    type: 'text',
                    linkHTML: nextLink.outerHTML,
                    formHTML: form ? form.outerHTML : 'No form'
                };
            }

            return { found: false };
        });

        console.log('Next Button Info:', JSON.stringify(nextButtonInfo, null, 2));

    } catch (e) {
        console.error('Error:', e);
    } finally {
        await browser.close();
    }
}

inspectNextButton();
