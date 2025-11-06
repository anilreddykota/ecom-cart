"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const database_1 = __importDefault(require("../config/database"));
const router = (0, express_1.Router)();
// POST /api/checkout - Process checkout
router.post('/', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const client = yield database_1.default.connect();
    try {
        yield client.query('BEGIN');
        const { name, email } = req.body;
        // Get cart items with product details
        const cartResult = yield client.query(`SELECT ci.*, p.name, p.price, p.stock 
       FROM cart_items ci 
       JOIN products p ON ci.product_id = p.id`);
        if (cartResult.rows.length === 0) {
            return res.status(400).json({ error: 'Cart is empty' });
        }
        // Calculate total and validate stock
        let total = 0;
        for (const item of cartResult.rows) {
            if (item.stock < item.quantity) {
                yield client.query('ROLLBACK');
                return res.status(400).json({
                    error: `Not enough stock for ${item.name}. Available: ${item.stock}`
                });
            }
            total += item.price * item.quantity;
        }
        // Create order
        const orderResult = yield client.query(`INSERT INTO orders (name, email, total_amount) 
       VALUES ($1, $2, $3) 
       RETURNING *`, [name, email, parseFloat(total.toFixed(2))]);
        const order = orderResult.rows[0];
        // Create order items and update stock
        for (const item of cartResult.rows) {
            yield client.query(`INSERT INTO order_items 
         (order_id, product_id, quantity, price_at_time) 
         VALUES ($1, $2, $3, $4)`, [order.id, item.product_id, item.quantity, item.price]);
            yield client.query(`UPDATE products 
         SET stock = stock - $1 
         WHERE id = $2`, [item.quantity, item.product_id]);
        }
        // Clear cart
        yield client.query('DELETE FROM cart_items');
        yield client.query('COMMIT');
        // Generate receipt
        const receipt = {
            orderId: order.id,
            customerName: name,
            customerEmail: email,
            items: cartResult.rows.map(item => ({
                name: item.name,
                quantity: item.quantity,
                price: item.price,
                subtotal: parseFloat((item.price * item.quantity).toFixed(2))
            })),
            total: parseFloat(total.toFixed(2)),
            timestamp: order.created_at
        };
        res.json(receipt);
    }
    catch (error) {
        yield client.query('ROLLBACK');
        console.error('Error processing checkout:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
    finally {
        client.release();
    }
}));
exports.default = router;
