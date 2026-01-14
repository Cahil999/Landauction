module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/src/app/api/scrape/route.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$playwright__$5b$external$5d$__$28$playwright$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$playwright$29$__ = __turbopack_context__.i("[externals]/playwright [external] (playwright, esm_import, [project]/node_modules/playwright)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$playwright__$5b$external$5d$__$28$playwright$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$playwright$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$playwright__$5b$external$5d$__$28$playwright$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$playwright$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
async function GET(request) {
    const { searchParams } = new URL(request.url);
    const province = searchParams.get('province') || 'กรุงเทพมหานคร';
    const ampur = searchParams.get('ampur') || '';
    const tumbol = searchParams.get('tumbol') || '';
    const assetType = searchParams.get('asset_type') || '';
    const priceBegin = searchParams.get('price_begin') || '';
    const priceEnd = searchParams.get('price_end') || '';
    let browser;
    try {
        browser = await __TURBOPACK__imported__module__$5b$externals$5d2f$playwright__$5b$external$5d$__$28$playwright$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$playwright$29$__["chromium"].launch({
            headless: true
        });
        const page = await browser.newPage();
        // Go to page
        await page.goto('https://asset.led.go.th/newbidreg/default.asp');
        // 1. Find Captcha (Refined)
        const potentialCaptcha = await page.evaluate(()=>{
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
            throw new Error('Could not detect captcha');
        }
        // 2. Fill Form
        await page.fill('input#pass', potentialCaptcha);
        // Fill Search Data
        // Province
        await page.fill('input#data', province);
        // Amphoe
        if (ampur) await page.fill('input[name="ampur"]', ampur);
        // Tambon
        if (tumbol) await page.fill('input[name="tumbol"]', tumbol);
        // Asset Type
        if (assetType) {
            // "asset_type" is the name of the select element based on inspection
            await page.selectOption('select[name="asset_type"]', assetType);
        }
        // Price Range
        if (priceBegin) {
            await page.fill('input[name="price_begin"]', priceBegin);
        }
        if (priceEnd) {
            await page.fill('input[name="price_end"]', priceEnd);
        }
        // 3. Search
        await page.click('#GFG_Button');
        // Wait for results
        await page.waitForTimeout(3000);
        // 4. Parse Results (with Pagination)
        const assets = [];
        let currentPage = 1;
        const maxPages = parseInt(searchParams.get('max_pages') || '5', 10); // Default 5 pages to prevent infinite loop
        do {
            console.log(`Scraping page ${currentPage}...`);
            const rows = await page.locator('table tr').all();
            for (const row of rows){
                const onclick = await row.getAttribute('onclick');
                if (!onclick) continue;
                // Extract hidden inputs for detailed data without popup
                const hiddenInputs = await row.locator('input[type="hidden"]').all();
                let landPicturePath = null;
                let tumbol = null;
                let ampur = null;
                let province = null;
                for (const input of hiddenInputs){
                    const name = await input.getAttribute('name');
                    if (name === 'landpicture') {
                        landPicturePath = await input.getAttribute('value');
                    } else if (name === 'deedtumbol') {
                        tumbol = await input.getAttribute('value');
                    } else if (name === 'deedampur') {
                        ampur = await input.getAttribute('value');
                    } else if (name === 'deedcity') {
                        province = await input.getAttribute('value');
                    }
                }
                // Resolve Image URL
                let imageUrl = null;
                if (landPicturePath && landPicturePath.includes(':')) {
                    const parts = landPicturePath.split('\\');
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
                        imageUrl = `https://asset.led.go.th/img/${category}/${year}/${month}/${day}/${filename}`;
                    }
                }
                const cells = await row.locator('td').allInnerTexts();
                if (cells.length < 10) continue;
                const type = cells[3] || 'Unknown';
                // Fallback for address if hidden inputs are missing
                if (!tumbol) tumbol = cells[8];
                if (!ampur) ampur = cells[9];
                if (!province) province = cells[10];
                assets.push({
                    rowIndex: assets.length,
                    lotNumber: cells[1] + ' (Case: ' + cells[2] + ')',
                    type: type,
                    details: `${tumbol} ${ampur} ${province}`.trim(),
                    tumbol: tumbol?.trim(),
                    ampur: ampur?.trim(),
                    province: province?.trim(),
                    price: cells[7],
                    imageUrl: imageUrl,
                    rai: cells[4],
                    ngan: cells[5],
                    wah: cells[6]
                });
            }
            // Check for Next Page
            if (currentPage >= maxPages) {
                console.log(`Reached max pages (${maxPages}). Stopping.`);
                break;
            }
            // The "Next" button usually has the class 'fa-step-forward' or is inside a link
            // Based on inspection, it's often an icon inside a link: <a ...><i class="fas fa-step-forward"></i></a>
            const nextButton = page.locator('i.fa-step-forward').first();
            const hasNext = await nextButton.count() > 0;
            if (hasNext) {
                console.log('Found Next button, clicking...');
                // Click the parent <a> tag usually
                await nextButton.click();
                await page.waitForTimeout(3000); // Wait for load
                currentPage++;
            } else {
                console.log('No Next button found. Stopping.');
                break;
            }
        }while (true)
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            assets
        });
    } catch (error) {
        console.error('Scrape error:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: error.message
        }, {
            status: 500
        });
    } finally{
        if (browser) await browser.close();
    }
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__8a928578._.js.map