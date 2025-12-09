const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

const DB_PATH = path.join(__dirname, 'db');

// Helper function to read JSON files
const readJsonFile = (filename) => {
    const filePath = path.join(DB_PATH, filename);
    if (!fs.existsSync(filePath)) {
        return [];
    }
    const data = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(data);
};

// Helper function to write JSON files
const writeJsonFile = (filename, data) => {
    const filePath = path.join(DB_PATH, filename);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
};

// --- Auth Routes ---

app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;
    const users = readJsonFile('users.json');
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        const { password, ...userWithoutPassword } = user;
        res.json(userWithoutPassword);
    } else {
        res.status(401).json({ message: 'Email ou mot de passe incorrect' });
    }
});

app.post('/api/auth/register', (req, res) => {
    const { username, email, password } = req.body;
    const users = readJsonFile('users.json');

    if (users.find(u => u.email === email)) {
        return res.status(400).json({ message: 'Cet email existe déjà' });
    }

    const newUser = {
        id: Date.now(),
        username,
        email,
        password,
        role: 'user'
    };

    users.push(newUser);
    writeJsonFile('users.json', users);

    const { password: _, ...userWithoutPassword } = newUser;
    res.status(201).json({ success: true, message: 'Inscription réussie', user: userWithoutPassword });
});

// --- Product Routes (Using products_backup.json) ---

app.get('/api/products', (req, res) => {
    const products = readJsonFile('products_backup.json');
    res.json(products);
});

app.get('/api/products/:id', (req, res) => {
    const products = readJsonFile('products_backup.json');
    const product = products.find(p => p.id === parseInt(req.params.id));

    if (product) {
        res.json(product);
    } else {
        res.status(404).json({ message: 'Produit non trouvé' });
    }
});

// --- Cart Routes ---

app.get('/api/cart/:userId', (req, res) => {
    const carts = readJsonFile('carts.json');
    const cart = carts.find(c => c.userId === parseInt(req.params.userId));
    res.json(cart ? cart.items : []);
});

app.post('/api/cart/:userId', (req, res) => {
    const userId = parseInt(req.params.userId);
    const { items } = req.body;
    const carts = readJsonFile('carts.json');

    let cartIndex = carts.findIndex(c => c.userId === userId);

    if (cartIndex > -1) {
        carts[cartIndex].items = items;
    } else {
        carts.push({ userId, items });
    }

    writeJsonFile('carts.json', carts);
    res.json({ success: true });
});

// --- Checkout Route ---

app.post('/api/checkout', (req, res) => {
    const { items, payment, total } = req.body;
    const products = readJsonFile('products_backup.json');

    // 1. Validate stock
    for (const item of items) {
        const product = products.find(p => p.id === item.product.id);
        if (!product) {
            return res.status(404).json({ message: `Produit non trouvé: ${item.product.name}` });
        }
        if (product.stock < item.quantity) {
            return res.status(400).json({
                message: `Stock insuffisant pour ${product.name}. Disponible: ${product.stock}`
            });
        }
    }

    // 2. Process payment (Mock)
    if (!payment.cardNumber || !payment.cvv || !payment.expiryDate) {
        return res.status(400).json({ message: 'Données de paiement invalides' });
    }

    // 3. Update stock and save order
    try {
        const orderItems = [];
        for (const item of items) {
            const productIndex = products.findIndex(p => p.id === item.product.id);
            if (productIndex > -1) {
                products[productIndex].stock -= item.quantity;

                orderItems.push({
                    productId: products[productIndex].id,
                    name: products[productIndex].name,
                    price: products[productIndex].price,
                    quantity: item.quantity,
                    total: products[productIndex].price * item.quantity
                });
            }
        }

        // Save updated products to products_backup.json
        writeJsonFile('products_backup.json', products);

        // Save order to orders.json
        const orders = readJsonFile('orders.json');
        const newOrder = {
            id: Date.now(),
            date: new Date().toISOString(),
            userId: payment.userId || null,
            customerName: payment.cardName,
            total: total,
            items: orderItems
        };
        orders.push(newOrder);
        writeJsonFile('orders.json', orders);

        res.json({ success: true, message: 'Paiement accepté' });
    } catch (error) {
        console.error('Checkout error:', error);
        res.status(500).json({ message: 'Erreur lors du traitement de la commande' });
    }
});

// --- Admin Routes ---

// Get Dashboard Stats
app.get('/api/admin/stats', (req, res) => {
    const orders = readJsonFile('orders.json');
    const users = readJsonFile('users.json');

    const totalEarnings = orders.reduce((sum, order) => sum + order.total, 0);
    const totalOrders = orders.length;

    // Calculate spending per user
    const userSpending = users
        .filter(user => user.role !== 'admin') // Exclude admin users
        .map(user => {
            const userOrders = orders.filter(o => o.userId === user.id);
            const spent = userOrders.reduce((sum, o) => sum + o.total, 0);
            return {
                id: user.id,
                username: user.username,
                email: user.email,
                totalSpent: spent,
                orderCount: userOrders.length
            };
        });

    res.json({
        earnings: totalEarnings,
        totalOrders: totalOrders,
        userStats: userSpending
    });
});

// Create Product
app.post('/api/products', (req, res) => {
    const newProduct = req.body;
    const products = readJsonFile('products_backup.json');

    // Generate new ID
    const ids = products.map(p => p.id);
    const newId = ids.length > 0 ? Math.max(...ids) + 1 : 1;

    newProduct.id = newId;
    products.push(newProduct);

    writeJsonFile('products_backup.json', products);

    res.status(201).json(newProduct);
});

// Update Product
app.put('/api/products/:id', (req, res) => {
    const productId = parseInt(req.params.id);
    const updatedData = req.body;
    const products = readJsonFile('products_backup.json');

    const index = products.findIndex(p => p.id === productId);

    if (index > -1) {
        // Merge existing product with updates
        products[index] = { ...products[index], ...updatedData };
        writeJsonFile('products_backup.json', products);
        res.json(products[index]);
    } else {
        res.status(404).json({ message: 'Produit non trouvé' });
    }
});

// Delete Product
app.delete('/api/products/:id', (req, res) => {
    const productId = parseInt(req.params.id);
    const products = readJsonFile('products_backup.json');

    const newProducts = products.filter(p => p.id !== productId);


    if (newProducts.length < products.length) {
        writeJsonFile('products_backup.json', newProducts);
        res.json({ success: true });
    } else {
        res.status(404).json({ message: 'Produit non trouvé' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
