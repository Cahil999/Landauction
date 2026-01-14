const text1 = "เนื้อที่ 1 ไร่ 2 งาน 30 ตร.วา";
const text2 = "เนื้อที่ 0-1-50";
const text3 = "เนื้อที่ 50 ตร.วา";
const text4 = "เนื้อที่ 2 งาน";

// Current Logic
const extract = (text, pattern) => {
    const match = text.match(pattern);
    return match ? match[1].trim() : null;
};

const test = (text) => {
    const areaMatch = text.match(/เนื้อที่\s+([^]*?)ตร\.วา/);
    const area = areaMatch ? areaMatch[1].trim() + " ตร.วา" : extract(text, /เนื้อที่\s+(.*)/);
    console.log(`Input: "${text}" => Output: "${area}"`);
}

test(text1);
test(text2);
test(text3);
test(text4);
