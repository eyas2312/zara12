const fs = require('fs');
const path = require('path');
const db = require('./db/db');

const DB_PATH = path.join(__dirname, 'db');

async function importData() {
    try {
        console.log('Starting data import...');
        const connection = await db.getConnection();

        // 1. Import Users
        const usersPath = path.join(DB_PATH, 'users.json');
        if (fs.existsSync(usersPath)) {
            const users = JSON.parse(fs.readFileSync(usersPath, 'utf8'));
            for (const user of users) {
                // Check if exists
                const [existing] = await connection.query('SELECT id FROM users WHERE email = ?', [user.email]);
                if (existing.length === 0) {
                    await connection.query(
                        'INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)',
                        [user.username, user.email, user.password, user.role || 'user']
                    );
                    console.log(`Imported user: ${user.username}`);
                }
            }
        }

        // 2. Import Products
        const productsDir = path.join(DB_PATH, 'products');
        if (fs.existsSync(productsDir)) {
            const files = fs.readdirSync(productsDir).filter(f => f.endsWith('.json'));
            for (const file of files) {
                const p = JSON.parse(fs.readFileSync(path.join(productsDir, file), 'utf8'));

                // Check if exists (by name to avoid dupes on re-run)
                const [existing] = await connection.query('SELECT id FROM products WHERE name = ?', [p.name]);
                if (existing.length === 0) {
                    await connection.query(
                        `INSERT INTO products (name, description, price, category, subcategory, stock, featured, image1, image2, image3, image4) 
                         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                        [p.name, p.description, p.price, p.category, p.subcategory, p.stock, p.featured,
                        p.images?.[0] || '', p.images?.[1] || '', p.images?.[2] || '', p.images?.[3] || '']
                    );
                    console.log(`Imported product: ${p.name}`);
                }
            }
        }

        console.log('Data import completed successfully!');
        connection.release();
        process.exit(0);
    } catch (error) {
        console.error('Import failed:', error);
        process.exit(1);
    }
}

importData();
