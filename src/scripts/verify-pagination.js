const { chromium } = require('playwright');

async function verifyPagination() {
    console.log('Verifying pagination locally (simulating the server logic)...');

    // We can't easily call the Next.js API route directly from node script without running the server, 
    // so we will copy the logic here to verify it roughly works before relying on the API.

    // IMPORTANT: This script replicates the logic we just added to route.js

    const browser = await chromium.launch({ headless: false }); // Headless false to see
    const page = await browser.newPage();

    try {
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

        if (potentialCaptcha) await page.fill('input#pass', potentialCaptcha);

        // Search parameters
        await page.fill('input#data', 'กรุงเทพมหานคร');

        // Search
        await page.click('#GFG_Button');
        await page.waitForTimeout(3000);

        // Pagination Logic Verification
        let currentPage = 1;
        const maxPages = 3; // Test just 3 pages
        let totalAssetsFound = 0;
        const collectedIds = new Set();

        do {
            console.log(`--- Processing Page ${currentPage} ---`);
            const rows = await page.locator('table tr').all();
            let pageAssets = 0;

            for (const row of rows) {
                const onclick = await row.getAttribute('onclick');
                if (!onclick) continue;

                // Just count them
                const cells = await row.locator('td').allInnerTexts();
                if (cells.length > 2) {
                    const id = cells[1] + cells[2]; // Lot + Case
                    if (!collectedIds.has(id)) {
                        collectedIds.add(id);
                        pageAssets++;
                        totalAssetsFound++;
                    }
                }
            }
            console.log(`Found ${pageAssets} unique assets on this page.`);

            if (currentPage >= maxPages) break;

            // Find Next
            const nextButton = page.locator('i.fa-step-forward').first();
            if (await nextButton.count() > 0) {
                console.log('Clicking Next...');
                await nextButton.click();
                await page.waitForTimeout(4000);
                currentPage++;
            } else {
                console.log('No next button.');
                break;
            }

        } while (true);

        console.log(`\nTOTAL ASSETS FOUND: ${totalAssetsFound}`);
        console.log('Pagination seems to work!');

    } catch (e) {
        console.error('Error:', e);
    } finally {
        await browser.close();
    }
}

verifyPagination();
