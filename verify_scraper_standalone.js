const { chromium } = require('playwright');

async function verifyScraper() {
    console.log("Starting Verification...");
    const browser = await chromium.launch({ headless: false }); // Headless false to see what happens
    const page = await browser.newPage();

    // Mock Params - simluating a request for an item on Page 2 (approx index 25)
    // You might need to adjust these values based on real live data available now.
    // Let's try to search for something broad like "Nonthaburi" and try to pick a high index.
    const province = "นนทบุรี";
    const rowIndex = 22; // Target item ~3rd on Page 2 (assuming 20 items/page)
    const lotNumber = ""; // Leave empty to test index fallback first, or fill if known

    try {
        console.log(`1. Navigating to ${'https://asset.led.go.th/newbidreg/default.asp'}`);
        await page.goto('https://asset.led.go.th/newbidreg/default.asp');

        // Solve Captcha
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
        console.log("Captcha found:", potentialCaptcha);

        if (!potentialCaptcha) throw new Error("No captcha");

        await page.fill('input#pass', potentialCaptcha);
        await page.fill('input#data', province);
        await page.click('#GFG_Button');
        await page.waitForTimeout(3000);

        // Calculate Page
        const itemsPerPage = 20;
        const targetPage = Math.floor(rowIndex / itemsPerPage) + 1;
        console.log(`Target Page: ${targetPage}`);

        let currentPage = 1;
        while (currentPage < targetPage) {
            console.log(`On Page ${currentPage}, clicking next...`);
            const nextButton = page.locator('i.fa-step-forward').first();
            if (await nextButton.count() > 0) {
                await nextButton.click();
                await page.waitForTimeout(3000);
                currentPage++;
            } else {
                console.log("No next button!");
                break;
            }
        }

        console.log(`Reached Page ${currentPage}`);

        // Find Row
        const rows = await page.locator('table tr[onclick]').all();
        const localIndex = rowIndex % itemsPerPage;
        console.log(`Targeting local index ${localIndex} (Global ${rowIndex})`);

        if (localIndex < rows.length) {
            const row = rows[localIndex];
            const text = await row.innerText();
            console.log("Found Row Text:", text.substring(0, 100) + "...");

            // Click to verify popup
            const popupPromise = page.waitForEvent('popup');
            await row.click();
            const popup = await popupPromise;
            await popup.waitForLoadState();
            const popupTitle = await popup.title();
            console.log("Popup Opened: ", popupTitle);

            const bodyText = await popup.evaluate(() => document.body.innerText.substring(0, 50));
            console.log("Popup Content Preview:", bodyText);

        } else {
            console.error("Index out of bounds on this page");
        }

    } catch (e) {
        console.error("Error:", e);
    } finally {
        await browser.close();
    }
}

verifyScraper();
