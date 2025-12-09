const fs = require('fs');
const path = require('path');

// Carefully selected images that match each product name and description
const productImages = {
    1: ['https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=1200'], // Blazer Classique Noir - Black blazer
    2: ['https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=1200'], // Chemise en Lin Blanc - White linen shirt
    3: ['https://images.unsplash.com/photo-1542272604-787c3835535d?w=1200'], // Jean Slim Fit - Slim fit jeans
    4: ['https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=1200'], // Robe d'Été Florale - Floral summer dress
    5: ['https://images.unsplash.com/photo-1551028719-00167b16eac5?w=1200'], // Veste en Cuir - Leather jacket
    6: ['https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=1200'], // Pull à Col Roulé - Turtleneck sweater
    7: ['https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=1200'], // Manteau Trench - Trench coat
    8: ['https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=1200'], // Jupe Plissée - Pleated skirt
    9: ['https://images.unsplash.com/photo-1549298916-b41d501d3772?w=1200'], // Sneakers Blanches - White sneakers
    10: ['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=1200'], // Sac à Main Cuir - Leather handbag
    11: ['https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=1200'], // Écharpe en Laine - Wool scarf
    12: ['https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=1200'], // Pantalon Chino - Chino pants
    13: ['https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=1200'], // Cardigan en Laine - Wool cardigan
    14: ['https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=1200'], // Bottines en Cuir - Leather boots
    15: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1200'], // T-shirt Basique Blanc - Basic white t-shirt
    16: ['https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=1200'], // Costume Deux-Pièces - Two-piece suit
    17: ['https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=1200'], // Lunettes de Soleil - Sunglasses
    18: ['https://images.unsplash.com/photo-1583846112988-f82bbfdacdb4?w=1200'], // Chemisier en Soie - Silk blouse
    19: ['https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=1200'], // Short en Jean - Denim shorts
    20: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1200']  // Montre Classique - Classic watch
};

const productsDir = path.join(__dirname, 'server/db/products');

let updated = 0;
Object.keys(productImages).forEach(productId => {
    const filePath = path.join(productsDir, `${productId}.json`);

    if (fs.existsSync(filePath)) {
        const product = JSON.parse(fs.readFileSync(filePath, 'utf8'));
        product.images = productImages[productId];
        fs.writeFileSync(filePath, JSON.stringify(product, null, 2));
        console.log(`✓ ${productId}. ${product.name}`);
        updated++;
    }
});

console.log(`\n✓ Successfully updated ${updated} products with matching images!`);
