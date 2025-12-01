/**
 * Task 3: Huge File Analysis (Use Gemini 1.5 Pro for massive context)
 * 
 * This is a LARGE legacy file (500+ lines) that needs full analysis.
 * Gemini's huge context window can handle the entire file at once.
 * 
 * TASK: Select ALL code, use Gemini to analyze dependencies,
 * security issues, and architectural problems.
 */

const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const stripe = require('stripe')(process.env.STRIPE_KEY);
const nodemailer = require('nodemailer');
const { Pool } = require('pg');

const app = express();
const dbPool = new Pool({ connectionString: process.env.DATABASE_URL });

// ===== AUTHENTICATION =====
async function register(req, res) {
    const { email, password, name } = req.body;

    try {
        const existingUser = await dbPool.query('SELECT * FROM users WHERE email = $1', [email]);
        if (existingUser.rows.length > 0) {
            return res.status(400).json({ error: 'User exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const result = await dbPool.query(
            'INSERT INTO users (email, password, name) VALUES ($1, $2, $3) RETURNING id, email, name',
            [email, hashedPassword, name]
        );

        const user = result.rows[0];
        const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: '24h' });

        res.json({ token, user });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Registration failed' });
    }
}

async function login(req, res) {
    const { email, password } = req.body;

    try {
        const result = await dbPool.query('SELECT * FROM users WHERE email = $1', [email]);
        if (result.rows.length === 0) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const user = result.rows[0];
        const validPassword = await bcrypt.compare(password, user.password);

        if (!validPassword) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: '24h' });
        res.json({ token, user: { id: user.id, email: user.email, name: user.name } });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Login failed' });
    }
}

function authMiddleware(req, res, next) {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
        return res.status(401).json({ error: 'No token' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded.userId;
        next();
    } catch (error) {
        res.status(401).json({ error: 'Invalid token' });
    }
}

// ===== PRODUCTS =====
async function getProducts(req, res) {
    try {
        const result = await dbPool.query('SELECT * FROM products WHERE active = true ORDER BY name');
        res.json(result.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch products' });
    }
}

async function getProduct(req, res) {
    const { id } = req.params;

    try {
        const result = await dbPool.query('SELECT * FROM products WHERE id = $1', [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Product not found' });
        }
        res.json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch product' });
    }
}

async function createProduct(req, res) {
    const { name, description, price, inventory } = req.body;

    try {
        const result = await dbPool.query(
            'INSERT INTO products (name, description, price, inventory, active) VALUES ($1, $2, $3, $4, true) RETURNING *',
            [name, description, price, inventory]
        );
        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to create product' });
    }
}

// ===== ORDERS =====
async function createOrder(req, res) {
    const { items, shippingAddress, paymentMethod } = req.body;
    const userId = req.userId;

    try {
        // Check inventory
        for (const item of items) {
            const product = await dbPool.query('SELECT inventory FROM products WHERE id = $1', [item.productId]);
            if (product.rows[0].inventory < item.quantity) {
                return res.status(400).json({ error: `Insufficient inventory for product ${item.productId}` });
            }
        }

        // Calculate total
        let total = 0;
        for (const item of items) {
            const product = await dbPool.query('SELECT price FROM products WHERE id = $1', [item.productId]);
            total += product.rows[0].price * item.quantity;
        }

        // Process payment
        const charge = await stripe.charges.create({
            amount: Math.round(total * 100),
            currency: 'usd',
            source: paymentMethod,
            description: 'Order payment'
        });

        // Create order
        const orderResult = await dbPool.query(
            'INSERT INTO orders (user_id, total, status, shipping_address) VALUES ($1, $2, $3, $4) RETURNING *',
            [userId, total, 'pending', JSON.stringify(shippingAddress)]
        );
        const order = orderResult.rows[0];

        // Add order items
        for (const item of items) {
            await dbPool.query(
                'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES ($1, $2, $3, (SELECT price FROM products WHERE id = $2))',
                [order.id, item.productId, item.quantity]
            );

            // Update inventory
            await dbPool.query(
                'UPDATE products SET inventory = inventory - $1 WHERE id = $2',
                [item.quantity, item.productId]
            );
        }

        // Send confirmation email
        const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: process.env.SMTP_PORT,
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS
            }
        });

        await transporter.sendMail({
            from: 'orders@example.com',
            to: (await dbPool.query('SELECT email FROM users WHERE id = $1', [userId])).rows[0].email,
            subject: `Order Confirmation #${order.id}`,
            text: `Your order has been confirmed. Total: $${total}`
        });

        res.status(201).json({ order, transactionId: charge.id });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Order creation failed' });
    }
}

async function getOrders(req, res) {
    const userId = req.userId;

    try {
        const result = await dbPool.query(
            'SELECT o.*, json_agg(json_build_object(\'productId\', oi.product_id, \'quantity\', oi.quantity, \'price\', oi.price)) as items FROM orders o LEFT JOIN order_items oi ON o.id = oi.order_id WHERE o.user_id = $1 GROUP BY o.id ORDER BY o.created_at DESC',
            [userId]
        );
        res.json(result.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch orders' });
    }
}

async function getOrder(req, res) {
    const { id } = req.params;
    const userId = req.userId;

    try {
        const result = await dbPool.query(
            'SELECT o.*, json_agg(json_build_object(\'productId\', oi.product_id, \'quantity\', oi.quantity, \'price\', oi.price)) as items FROM orders o LEFT JOIN order_items oi ON o.id = oi.order_id WHERE o.id = $1 AND o.user_id = $2 GROUP BY o.id',
            [id, userId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Order not found' });
        }

        res.json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch order' });
    }
}

// ===== ADMIN ROUTES =====
async function getAllOrders(req, res) {
    try {
        const result = await dbPool.query(
            'SELECT o.*, u.email, json_agg(json_build_object(\'productId\', oi.product_id, \'quantity\', oi.quantity, \'price\', oi.price)) as items FROM orders o LEFT JOIN users u ON o.user_id = u.id LEFT JOIN order_items oi ON o.id = oi.order_id GROUP BY o.id, u.email ORDER BY o.created_at DESC LIMIT 100'
        );
        res.json(result.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch orders' });
    }
}

async function updateOrderStatus(req, res) {
    const { id } = req.params;
    const { status } = req.body;

    try {
        const result = await dbPool.query(
            'UPDATE orders SET status = $1, updated_at = NOW() WHERE id = $2 RETURNING *',
            [status, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Order not found' });
        }

        res.json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to update order' });
    }
}

async function getAnalytics(req, res) {
    try {
        const totalOrders = await dbPool.query('SELECT COUNT(*) as count FROM orders');
        const totalRevenue = await dbPool.query('SELECT SUM(total) as revenue FROM orders WHERE status = \'completed\'');
        const topProducts = await dbPool.query(
            'SELECT p.name, SUM(oi.quantity) as total_sold FROM order_items oi JOIN products p ON oi.product_id = p.id GROUP BY p.id, p.name ORDER BY total_sold DESC LIMIT 10'
        );

        res.json({
            totalOrders: parseInt(totalOrders.rows[0].count),
            totalRevenue: parseFloat(totalRevenue.rows[0].revenue || 0),
            topProducts: topProducts.rows
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch analytics' });
    }
}

// ===== ROUTES =====
app.post('/api/auth/register', register);
app.post('/api/auth/login', login);

app.use('/api/orders', authMiddleware);
app.use('/api/admin', authMiddleware); // Should have admin check!

app.get('/api/products', getProducts);
app.get('/api/products/:id', getProduct);
app.post('/api/products', authMiddleware, createProduct);

app.post('/api/orders', createOrder);
app.get('/api/orders', getOrders);
app.get('/api/orders/:id', getOrder);

app.get('/api/admin/orders', getAllOrders);
app.patch('/api/admin/orders/:id', updateOrderStatus);
app.get('/api/admin/analytics', getAnalytics);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

// PROBLEMS TO IDENTIFY (Gemini should find these):
// - No input validation
// - SQL injection potential (though using parameterized queries)
// - No rate limiting
// - No admin role check (anyone authenticated can access admin routes!)
// - Password requirements not enforced
// - N+1 query problems in createOrder
// - No transaction handling (order could fail midway)
// - Hardcoded Stripe dependency
// - No error logging service
// - Environment variables not validated
// - JWT secret should be rotated
// - No CORS configuration
// - No request body size limits
// - Email credentials in env (should use service)

// DEPENDENCIES: express, bcrypt, jsonwebtoken, stripe, nodemailer, pg
// ARCHITECTURE: Monolithic, no separation of concerns, all in one file
