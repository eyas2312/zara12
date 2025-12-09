const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, 'db');
const PRODUCTS_DIR = path.join(DB_PATH, 'products');
const OUTPUT_FILE = path.join(DB_PATH, 'products_backup.json');

function syncProducts() {
    try {
        console.log('Starting product sync...');

        // Read all JSON files from products directory
        const files = fs.readdirSync(PRODUCTS_DIR)
            .filter(f => f.endsWith('.json'))
            .sort((a, b) => {
                // Sort numerically by filename
                const numA = parseInt(a.replace('.json', ''));
                const numB = parseInt(b.replace('.json', ''));
                return numA - numB;
            });

        console.log(`Found ${files.length} product files`);

        // Read and consolidate all products
        const products = [];
        for (const file of files) {
            const filePath = path.join(PRODUCTS_DIR, file);
            const product = JSON.parse(fs.readFileSync(filePath, 'utf8'));
            products.push(product);
            console.log(`Loaded: ${file} - ${product.name}`);
        }

        // Write consolidated data to products_backup.json
        fs.writeFileSync(OUTPUT_FILE, JSON.stringify(products, null, 2), 'utf8');

        console.log(`\n✓ Successfully synced ${products.length} products to products_backup.json`);
        console.log('Server will now serve the correct product data with matching images.');

    } catch (error) {
        console.error('Sync failed:', error);
        process.exit(1);
    }
}

syncProducts();
