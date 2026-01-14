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
"[project]/src/app/api/scrape/detail/route.js [app-route] (ecmascript)", ((__turbopack_context__) => {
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
    const rowIndex = parseInt(searchParams.get('index'), 10);
    // Additional filters
    const ampur = searchParams.get('ampur') || '';
    const tumbol = searchParams.get('tumbol') || '';
    const assetType = searchParams.get('asset_type') || '';
    const priceBegin = searchParams.get('price_begin') || '';
    const priceEnd = searchParams.get('price_end') || '';
    const targetLotNumber = searchParams.get('lot_number') || ''; // Critical for precise matching
    if (isNaN(rowIndex)) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Index is required'
        }, {
            status: 400
        });
    }
    let browser;
    try {
        browser = await __TURBOPACK__imported__module__$5b$externals$5d2f$playwright__$5b$external$5d$__$28$playwright$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$playwright$29$__["chromium"].launch({
            headless: true
        });
        const page = await browser.newPage();
        // 1. Navigate
        await page.goto('https://asset.led.go.th/newbidreg/default.asp');
        // 2. Solve Captcha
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
        if (!potentialCaptcha) throw new Error('Could not detect captcha');
        // 3. Search with FULL Context
        await page.fill('input#pass', potentialCaptcha);
        await page.fill('input#data', province);
        if (ampur) await page.fill('input[name="ampur"]', ampur);
        if (tumbol) await page.fill('input[name="tumbol"]', tumbol);
        if (assetType) await page.selectOption('select[name="asset_type"]', assetType);
        if (priceBegin) await page.fill('input[name="price_begin"]', priceBegin);
        if (priceEnd) await page.fill('input[name="price_end"]', priceEnd);
        await page.click('#GFG_Button');
        await page.waitForTimeout(3000);
        // 4. Calculate Target Page & Navigate
        // Assume ~20 items per page. 
        // If we are looking for the Nth item overall, it's on page Math.floor(N / 20) + 1
        // NOTE: The 'rowIndex' passed from the frontend is the GLOBAL index across all pages.
        const itemsPerPage = 20; // Estimated
        const targetPage = Math.floor(rowIndex / itemsPerPage) + 1;
        console.log(`Targeting Page ${targetPage} for global index ${rowIndex} (Lot: ${targetLotNumber})`);
        let currentPage = 1;
        while(currentPage < targetPage){
            const nextButton = page.locator('i.fa-step-forward').first();
            if (await nextButton.count() > 0) {
                await nextButton.click();
                await page.waitForTimeout(2000);
                currentPage++;
            } else {
                console.warn("Could not reach target page, stopping at page " + currentPage);
                break;
            }
        }
        // 5. Find Specific Row
        // Strategy: Match by Lot Number first (most precise), fallback to local index logic
        const rows = await page.locator('table tr[onclick]').all();
        let targetRow = null;
        if (targetLotNumber) {
            // Normalize target: "123/456 (Case: 789)" -> match parts
            for (const row of rows){
                const text = await row.innerText();
                // Simple check: does the row contain the lot number?
                // The lot number format in table is usually Column 2
                // We'll trust the 'targetLotNumber' string passed from frontend which is fairly unique
                // Be careful of partial matches, but usually sufficient.
                // Extract just the Lot digits "123/2566" from "Lot 123/2566 (Case...)"
                const rawLot = targetLotNumber.split('(')[0].trim();
                if (text.includes(rawLot)) {
                    targetRow = row;
                    break;
                }
            }
            if (!targetRow) {
                console.warn(`Lot number ${targetLotNumber} not found on page ${currentPage}. Fallback to index.`);
            }
        }
        if (!targetRow) {
            // Fallback: Use local index on this page
            const localIndex = rowIndex % itemsPerPage;
            if (localIndex < rows.length) {
                targetRow = rows[localIndex];
            }
        }
        if (!targetRow) {
            throw new Error('Target row not found on page');
        }
        // Listen for popup
        const popupPromise = page.waitForEvent('popup');
        await targetRow.click();
        const popup = await popupPromise;
        await popup.waitForLoadState();
        // 6. Scrape specific details from popup
        const details = await popup.evaluate(()=>{
            const text = document.body.innerText;
            const html = document.body.innerHTML;
            const extract = (pattern)=>{
                const match = text.match(pattern);
                return match ? match[1].trim() : null;
            };
            // Basic Legal Info
            const court = extract(/ศาล\s+(.*)/);
            const caseNo = extract(/คดีหมายเลขแดงที่\s+(.*)/);
            const plaintiff = extract(/โจทก์\s+(.*)/);
            const defendant = extract(/จำเลย\s+(.*)/);
            // Asset Details
            const type = extract(/ประเภททรัพย์\s+(.*)/);
            const deedNo = extract(/โฉนดเลขที่\s+(.*)/);
            const locationNo = extract(/เลขที่\s+(.*)/);
            // Location
            const tumbol = extract(/แขวง\/ตำบล\s+(.*)/);
            const ampur = extract(/เขต\/อำเภอ\s+(.*)/);
            const province = extract(/จังหวัด\s+(.*)/);
            // Area (Complex multiline often)
            // Look for "เนื้อที่" until newline or standard suffix
            const areaMatch = text.match(/เนื้อที่\s+([^]*?)ตร\.วา/);
            const area = areaMatch ? areaMatch[1].trim() + " ตร.วา" : extract(/เนื้อที่\s+(.*)/);
            const rai = extract(/(\d+(?:\.\d+)?)\s*ไร่/);
            const ngan = extract(/(\d+(?:\.\d+)?)\s*งาน/);
            const wah = extract(/(\d+(?:\.\d+)?)\s*ตร\.?วา/);
            // Owner & Contact
            const owner = extract(/ผู้ถือกรรมสิทธิ์\s+(.*)/);
            const contact = extract(/ติดต่อ\s+(.*)/);
            const phone = extract(/โทรศัพท์\s+(.*)/);
            const fileOwner = extract(/เจ้าของสำนวน\s+(.*)/);
            const saleLocation = extract(/สถานที่จำหน่าย\s+(.*)/);
            // Financials
            // Deposit amount often appears in "เงื่อนไขผู้เข้าสู้ราคา" section
            const deposit = extract(/วางหลักประกันเป็นจำนวน\s+([\d,.]+)/);
            // Appraisal
            const appraisalBlock = text.match(/ราคาประเมินของผู้เชี่ยวชาญ.*?บาท/s);
            const appraisalPrice = extract(/ราคาประเมิน.*จำนวน\s+([\d,.]+)\s+บาท/);
            // Images
            const images = Array.from(document.querySelectorAll('a[href$=".jpg"], a[href$=".png"], img[src*="show_img"], img[src*="DisplayImage"]')).map((e)=>e.href || e.src).filter((src)=>!src.includes('icon') && !src.includes('logo') && !src.includes('print') && !src.includes('close')).slice(0, 1);
            // Additional Details (Condition, Bidder info, Start Price, Note)
            const condition = extract(/จะทำการขายโดย\s+(.*)/);
            let bidderCondition = null;
            let startingPriceDetail = null;
            let note = null;
            // Use logical ordering of sections to extract blocks
            const idxBidder = text.indexOf('เงื่อนไขผู้เข้าสู้ราคา');
            const idxStartPrice = text.indexOf('ราคาเริ่มต้น', idxBidder > -1 ? idxBidder : 0);
            // Search for "หมายเหตุ" that appears after "ราคาเริ่มต้น"
            const idxNote = text.indexOf('หมายเหตุ', idxStartPrice > -1 ? idxStartPrice : 0);
            if (idxBidder > -1) {
                const end = idxStartPrice > -1 ? idxStartPrice : text.length;
                bidderCondition = text.substring(idxBidder + 'เงื่อนไขผู้เข้าสู้ราคา'.length, end).trim();
            }
            if (idxStartPrice > -1) {
                const end = idxNote > -1 ? idxNote : text.length;
                startingPriceDetail = text.substring(idxStartPrice + 'ราคาเริ่มต้น'.length, end).trim();
            }
            if (idxNote > -1) {
                // Taking everything after the last Note header found
                note = text.substring(idxNote + 'หมายเหตุ'.length).trim();
            }
            // Schedule Table
            const schedule = [];
            const table = document.querySelector('table.table-striped');
            if (table) {
                const rows = table.querySelectorAll('tbody tr');
                rows.forEach((row)=>{
                    const cols = row.querySelectorAll('td');
                    if (cols.length >= 3) {
                        schedule.push({
                            round: cols[0]?.innerText?.trim(),
                            date: cols[1]?.innerText?.trim(),
                            status: cols[2]?.innerText?.trim()
                        });
                    }
                });
            }
            return {
                court,
                caseNo,
                plaintiff,
                defendant,
                type,
                deedNo,
                locationNo,
                tumbol,
                ampur,
                province,
                area,
                rai,
                ngan,
                wah,
                owner,
                contact,
                phone,
                fileOwner,
                saleLocation,
                deposit,
                appraisalPrice,
                images,
                condition,
                bidderCondition,
                startingPriceDetail,
                note,
                schedule
            };
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            details
        });
    } catch (error) {
        console.error('Detail scrape error:', error);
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

//# sourceMappingURL=%5Broot-of-the-server%5D__a63191ec._.js.map