const fs = require('fs');
const path = require('path');

const productsPath = path.join(__dirname, 'server/db/products.json');
const outputDir = path.join(__dirname, 'server/db/products');

if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

const products = JSON.parse(fs.readFileSync(productsPath, 'utf8'));

products.forEach(p => {
    // Ensure 4 images
    while (p.images.length < 4) {
        // Cycle through existing images if we need more
        p.images.push(p.images[p.images.length % p.images.length]);
    }
    // Limit to 4 if more (though unlikely based on current data)
    p.images = p.images.slice(0, 4);

    const filePath = path.join(outputDir, `${p.id}.json`);
    fs.writeFileSync(filePath, JSON.stringify(p, null, 2));
    console.log(`Saved product ${p.id}`);
});

console.log(`Migrated ${products.length} products.`);
