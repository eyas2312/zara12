const fs = require('fs');
const path = require('path');

const productsDir = path.join(__dirname, 'server/db/products');

// Manual mapping based on the images found
const imageMap = {
    1: ['BlazerClassiqueNoir1.png', 'BlazerClassiqueNoir2.png', 'BlazerClassiqueNoir3.jpg', 'BlazerClassiqueNoir4.webp'],
    2: ['chemiseenlin-blanc1.jpg', 'chemiseenlin-blanc2.jpg.png', 'chemiseenlin-blanc3.jpg.png', 'chemiseenlin-blanc4.jpg.png'],
    3: ['JeanSlimFit1.webp', 'JeanSlimFit2.webp', 'JeanSlimFit3.webp', 'JeanSlimFit4.webp'],
    4: ["Robed'ÉtéFlorale1.jpg", "Robed'ÉtéFlorale2.webp", "Robed'ÉtéFlorale3.webp", "Robed'ÉtéFlorale4.webp"],
    5: ['VesteenCuir1.webp', 'VesteenCuir2.webp', 'VesteenCuir3.webp', 'VesteenCuir4.webp'],
    6: ['T-ShirtRayéEnfant1.webp', 'T-ShirtRayéEnfant2.webp', 'T-ShirtRayéEnfant3.webp', 'T-ShirtRayéEnfant4.webp'],
    7: ['pullenlaine1.jpg', 'pullenlaine2.jpg', 'pullenlaine3.jpg', 'pullenlaine4.jpg'],
    8: ['pantalonchino1.jpg', 'pantalonchino2.jpg', 'pantalonchino3.jpg', 'pantalonchino4.jpg'],
    9: ['vesteenjean1.jpg', 'vesteenjean2.jpg', 'vesteenjean3.jpg', 'vesteenjean4.jpg'],
    10: ['sweatacapucheimprime1.jpg', 'sweatacapucheimprime2.jpg', 'sweatacapucheimprime3.jpg', 'sweatacapucheimprime4.jpg'],
    11: ["Manteaud'HiverEnfant1.jpg", "Manteaud'HiverEnfant2.jpg", "Manteaud'HiverEnfant3.jpg", "Manteaud'HiverEnfant4.jpg"],
    12: ['PoloBleuMarine1.jpg', 'PoloBleuMarine2.jpg', 'PoloBleuMarine3.jpg', 'PoloBleuMarine4.jpg'],
    13: ['GiletenTricot1.png', 'GiletenTricot2.png', 'GiletenTricot3.png', 'GiletenTricot4.png'],
    14: ['Trenchcoat1.png', 'Trenchcoat2.png', 'Trenchcoat3.png', 'Trenchcoat4.png'],
    15: ['shortencoton1.jpg', 'shortencoton2.jpg', 'shortencoton3.jpg', 'shortencoton4.jpg'],
    16: ['robemaxi1.jpg', 'robemaxi2.jpg', 'robemaxi3.jpg', 'robemaxi4.jpg'],
    17: ['jupecrayon1.png', 'jupecrayon2.jpg', 'jupecrayon3.jpg', 'jupecrayon4.jpg'],
    18: ['ChemisierenSoie1.png', 'ChemisierenSoie2.png', 'ChemisierenSoie3.png', 'ChemisierenSoie4.png'],
    19: ['shortcargo1.jpg', 'shortcargo2.jpg', 'shortcargo3.jpg', 'shortcargo4.jpg'],
    20: ['JoggingSport1.png', 'JoggingSport2.png', 'JoggingSport4.png', 'JoggingSport1.png'] // Only 3 images, using first as 4th
};

let updated = 0;
let errors = [];

Object.keys(imageMap).forEach(productId => {
    const filePath = path.join(productsDir, `${productId}.json`);

    if (fs.existsSync(filePath)) {
        try {
            const product = JSON.parse(fs.readFileSync(filePath, 'utf8'));
            product.images = imageMap[productId].map(img => `assets/images/products/${img}`);
            fs.writeFileSync(filePath, JSON.stringify(product, null, 2));
            console.log(`✓ ${productId}. ${product.name} (${imageMap[productId].length} images)`);
            updated++;
        } catch (error) {
            errors.push(`Error updating product ${productId}: ${error.message}`);
        }
    } else {
        errors.push(`Product file not found: ${productId}.json`);
    }
});

console.log(`\n✅ Successfully updated ${updated} products!`);
if (errors.length > 0) {
    console.log('\n❌ Errors:');
    errors.forEach(err => console.log(`  ${err}`));
}
