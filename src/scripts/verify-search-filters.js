const { chromium } = require('playwright');

async function verifySearchFilters() {
    const browser = await chromium.launch({ headless: false }); // Headless false to see it work
    const page = await browser.newPage();

    try {
        console.log('Navigating to LED Asset site...');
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
            console.log('Could not auto-detect captcha.');
        }

        // 2. Fill Search Data
        const assetType = '001'; // Vacant Land
        const priceMin = '100000';
        const priceMax = '500000';

        console.log(`Applying Filters: Type=${assetType}, Price=${priceMin}-${priceMax}`);

        // Asset Type
        await page.selectOption('select[name="asset_type"]', assetType);

        // Price Range
        await page.fill('input[name="price_begin"]', priceMin);
        await page.fill('input[name="price_end"]', priceMax);

        // Province (Default)
        await page.fill('input#data', 'กรุงเทพมหานคร');


        // 3. Search
        console.log('Clicking Search...');
        await page.click('#GFG_Button');

        // 4. Wait for results
        await page.waitForTimeout(5000);

        // 5. Verify Results
        const rows = await page.locator('table tr').all();
        console.log(`Found ${rows.length} total rows.`);

        let validAssets = 0;
        for (const row of rows) {
            const cells = await row.locator('td').allInnerTexts();
            if (cells.length < 10) continue;

            const type = cells[3]; // Asset Type column
            const price = parseFloat(cells[7].replace(/,/g, '')); // Price column

            console.log(`Row: Type=${type}, Price=${price}`);

            // Verification Logic
            const isTypeMatch = type.includes('ที่ดินว่างเปล่า');
            const isPriceMatch = price >= 100000 && price <= 500000;

            if (isTypeMatch && isPriceMatch) {
                console.log('  -> MATCH');
                validAssets++;
            } else {
                console.log('  -> MISMATCH');
            }
        }

        console.log(`Summary: ${validAssets} matching assets found.`);
        await page.screenshot({ path: 'verify_filters_result.png' });

    } catch (e) {
        console.error('Error:', e);
    } finally {
        await browser.close();
    }
}

verifySearchFilters();
