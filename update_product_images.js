const fs = require('fs');
const path = require('path');

// Single high-quality image per product with consistent white background
const productImages = {
    4: ['https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=1200'], // Robe d'Été Florale
    5: ['https://images.unsplash.com/photo-1551028719-00167b16eac5?w=1200'], // Veste en Cuir
    6: ['https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=1200'], // Pull à Col Roulé
    7: ['https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=1200'], // Manteau Trench
    8: ['https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=1200'], // Jupe Plissée
    9: ['https://images.unsplash.com/photo-1549298916-b41d501d3772?w=1200'], // Sneakers Blanches
    10: ['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=1200'], // Sac à Main Cuir
    11: ['https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=1200'], // Écharpe en Laine
    12: ['https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=1200'], // Pantalon Chino
    13: ['https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=1200'], // Cardigan en Laine
    14: ['https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=1200'], // Bottines en Cuir
    15: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1200'], // T-shirt Basique Blanc
    16: ['https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=1200'], // Costume Deux-Pièces
    17: ['https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=1200'], // Lunettes de Soleil
    18: ['https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=1200'], // Chemisier en Soie
    19: ['https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=1200'], // Short en Jean
    20: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1200']  // Montre Classique
};

const productsDir = path.join(__dirname, 'server/db/products');

Object.keys(productImages).forEach(productId => {
    const filePath = path.join(productsDir, `${productId}.json`);

    if (fs.existsSync(filePath)) {
        const product = JSON.parse(fs.readFileSync(filePath, 'utf8'));
        product.images = productImages[productId];
        fs.writeFileSync(filePath, JSON.stringify(product, null, 2));
        console.log(`✓ Updated product ${productId}: ${product.name}`);
    }
});

console.log('\n✓ All products now have 1 consistent image!');
