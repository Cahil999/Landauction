// Native fetch in Node 18+

const paths = [
    'https://asset.led.go.th/img/lom/2566/05/18/30154p.jpg',
    'https://asset.led.go.th/img/amn/2566/05/18/30154p.jpg',
    'https://asset.led.go.th/newbidreg/img/lom/2566/05/18/30154p.jpg',
    'https://asset.led.go.th/newbidreg/img/amn/2566/05/18/30154p.jpg'
];

(async () => {
    for (const url of paths) {
        try {
            const res = await fetch(url, { method: 'HEAD' });
            console.log(`${url} -> ${res.status}`);
            if (res.status === 200) {
                console.log('FOUND VALID URL:', url);
            }
        } catch (e) {
            console.log(`${url} -> Error: ${e.message}`);
        }
    }
})();
