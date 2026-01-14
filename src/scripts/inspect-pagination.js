const { chromium } = require('playwright');

async function inspectPagination() {
    const browser = await chromium.launch({ headless: false }); // Headless false to see it work
    const page = await browser.newPage();

    try {
        console.log('Navigating to LED Asset site to inspect pagination...');
        await page.goto('https://asset.led.go.th/newbidreg/default.asp');

        // 1. Handle Captcha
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

        if (potentialCaptcha) {
            console.log(`Found Potential Captcha: ${potentialCaptcha}`);
            await page.fill('input#pass', potentialCaptcha);
        } else {
            console.log('Could not auto-detect captcha. Proceeding anyway...');
        }

        // 2. Fill Search Data - Broad search to ensure many results
        console.log('Performing broad search to trigger pagination...');
        await page.fill('input#data', 'กรุงเทพมหานคร');

        // 3. Search
        await page.click('#GFG_Button');

        // 4. Wait for results
        await page.waitForTimeout(5000);

        // 5. Inspect Pagination
        const paginationInfo = await page.evaluate(() => {
            // Check for common pagination patterns
            const links = Array.from(document.querySelectorAll('a'));
            const pagingLinks = links.filter(a => {
                const text = a.innerText.trim();
                return text.includes('หน้าถัดไป') || text.includes('Next') || text.includes('>') || !isNaN(parseInt(text));
            }).map(a => ({
                text: a.innerText.trim(),
                href: a.href,
                outerHTML: a.outerHTML
            }));

            // Check if there is a specific container for pagination
            const paginationContainer = document.querySelector('.pagination') || document.querySelector('table[width="98%"]');

            return {
                pagingLinks,
                containerHTML: paginationContainer ? paginationContainer.innerHTML.substring(0, 500) : 'Not found'
            };
        });

        console.log('Pagination Inspection Results:', JSON.stringify(paginationInfo, null, 2));

        // Take a screenshot of the bottom of the page
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
        await page.waitForTimeout(1000);
        await page.screenshot({ path: 'pagination_inspection.png' });

    } catch (e) {
        console.error('Error:', e);
    } finally {
        await browser.close();
    }
}

inspectPagination();
