const { chromium } = require('playwright');

async function scrapeLED() {
  const browser = await chromium.launch({ headless: false }); // Headless false for debugging
  const page = await browser.newPage();

  try {
    console.log('Navigating to LED Asset site...');
    await page.goto('https://asset.led.go.th/newbidreg/default.asp');

    // 1. Handle Captcha
    // Strategy: Look for the text that usually says "รหัสยืนยัน" or similar, or check for specific element.
    // Based on analysis, it might be in a font tag or simple text.
    // Let's print the text content around the captcha input to identify it.

    // Locate the captcha input to find context
    const passInput = page.locator('input#pass');
    await passInput.waitFor();

    // Analyze text around the input. 
    // Usually the code is near the input.
    // Let's try to find the code.
    const bodyText = await page.innerText('body');
    // Regex to find a 6-digit number that might be the captcha, or look for specific label
    // Common pattern: "Gen Password : XXXXXX" or similar text on older ASP sites.

    // Alternative: The subagent noted it's text. Let's look for known labels.
    // Inspecting commonly used elements for captcha on this site:
    // It is often in a <font> tag near the input.

    // Let's try to extract commonly found 6-digit numbers or just dump structure for now if vague.
    // Ideally, we'd see "รหัสยืนยัน : 123456"

    // Heuristic: Find text node containing 6 digits close to #pass.
    // For now, let's pause or dump HTML to debug if immediate extraction fails.

    // Refined Captcha Extraction
    const potentialCaptcha = await page.evaluate(() => {
      const textNodes = [];
      function getText(node) {
        if (node.nodeType === 3) textNodes.push(node.nodeValue);
        else node.childNodes.forEach(getText);
      }
      getText(document.body);
      const fullText = textNodes.join(' ');

      // Look for "รหัสยืนยัน" followed by digits
      const match = fullText.match(/รหัสยืนยัน\s*(\d{6})/);
      if (match) return match[1];

      // Fallback: look for just 6 digits if label missing
      const matchDig = fullText.match(/(\d{6})/);
      return matchDig ? matchDig[1] : null;
    });

    if (potentialCaptcha) {
      console.log(`Found Potential Captcha: ${potentialCaptcha}`);
      await page.fill('input#pass', potentialCaptcha);
    } else {
      console.log('Could not auto-detect captcha. Manual input might be needed.');
    }

    // 2. Search Criteria
    // Use #data input for text search as confirmed by subagent
    console.log('Filling search criteria...');
    await page.fill('input#data', 'กรุงเทพมหานคร');

    // 3. Click Search
    console.log('Clicking Search...');
    await page.click('#GFG_Button');

    // 4. Wait for results
    await page.waitForTimeout(3000); // Wait a bit for navigation/reload
    // await page.waitForLoadState('networkidle'); // Sometimes flakes if no network

    // Screenshot for debug
    await page.screenshot({ path: 'debug-search-result.png' });

    // 5. Scrape Results
    // Try broader selector
    const rows = await page.locator('table tr').all();
    console.log(`Found ${rows.length} total rows.`);

    const assets = [];

    for (const row of rows) { // Limit handled inside loop
      const text = await row.innerText();
      console.log('Row Text:', text.substring(0, 100).replace(/\n/g, ' ')); // Log first 100 chars

      const onclick = await row.getAttribute('onclick');
      if (!onclick) continue; // Skip headers/footers without click

      // Extract basic info from columns
      const tds = await row.locator('td').allInnerTexts();

      // key: Check for links in this row
      const links = await row.locator('a').all();
      const hrefs = [];
      for (const link of links) {
        const href = await link.getAttribute('href');
        if (href) hrefs.push(href);
      }

      // Filter out rows that are not assets (too few columns)
      if (tds.length < 5) continue;

      assets.push({
        raw: text.substring(0, 50) + '...',
        onclick: onclick,
        hrefs: hrefs,
        columns: tds
      });

      if (assets.length >= 5) break;
    }

    console.log(`Found ${assets.length} valid asset rows.`);
    console.log(`Found ${assets.length} valid asset rows.`);

    // Debug: Extract forms to understand navigation
    const forms = await page.evaluate(() => {
      return Array.from(document.forms).map(f => ({
        name: f.name,
        action: f.action,
        inputs: Array.from(f.elements)
          .filter(e => e.name && e.type === 'hidden') // Just interested in hidden inputs usually
          .map(e => ({ name: e.name, value: e.value }))
      }));
    });
    console.log('Forms found:', JSON.stringify(forms.slice(0, 5), null, 2));
    console.log('Sample Assets:', JSON.stringify(assets, null, 2));

    // Debug: Click the first asset and verify request
    if (assets.length > 0) {
      console.log('Attaching popup listener...');
      const popupPromise = page.waitForEvent('popup');

      console.log('Clicking first asset...');
      const firstRow = page.locator('table tr[onclick]').first();
      await firstRow.click();

      try {
        const popup = await popupPromise;
        await popup.waitForLoadState();
        console.log('Popup detected!');
        console.log('Popup URL:', popup.url());

        // Check frames
        const frames = popup.frames();
        console.log(`Popup has ${frames.length} frames.`);

        for (let i = 0; i < frames.length; i++) {
          const frame = frames[i];
          console.log(`Frame ${i} URL: ${frame.url()}`);

          // Check images in this frame
          const imgs = await frame.evaluate(() => Array.from(document.images).map(img => img.src));
          console.log(`  Images: ${imgs.length}`);
          if (imgs.length > 0) {
            console.log('Sample Images:', JSON.stringify(imgs.slice(0, 5), null, 2));
          }

          // Dump content
          const content = await frame.content();
          const fs = require('fs');
          fs.writeFileSync(`popup_frame_${i}.html`, content);
        }

      } catch (e) {
        console.log('No popup detected within timeout (or error):', e.message);
        // Fallback: check if main page navigated
        console.log('Main Page URL:', page.url());
      }
    }

  } catch (e) {
    console.error('Error:', e);
  } finally {
    await browser.close();
  }
}

scrapeLED();
