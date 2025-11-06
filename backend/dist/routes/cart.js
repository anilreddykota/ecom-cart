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
// GET /api/cart - Get cart items
router.get('/', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const result = yield database_1.default.query(`SELECT ci.*, p.name, p.price, p.image_url 
       FROM cart_items ci 
       JOIN products p ON ci.product_id = p.id`);
        const cartItems = result.rows.map(row => ({
            id: row.id,
            product_id: row.product_id,
            quantity: row.quantity,
            product: {
                id: row.product_id,
                name: row.name,
                price: row.price,
                image_url: row.image_url
            }
        }));
        const total = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
        res.json({
            items: cartItems,
            total: parseFloat(total.toFixed(2))
        });
    }
    catch (error) {
        console.error('Error fetching cart:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}));
// POST /api/cart - Add item to cart
router.post('/', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { productId, quantity } = req.body;
        // Check if product exists and has enough stock
        const productResult = yield database_1.default.query('SELECT * FROM products WHERE id = $1', [productId]);
        if (productResult.rows.length === 0) {
            return res.status(404).json({ error: 'Product not found' });
        }
        const product = productResult.rows[0];
        if (product.stock < quantity) {
            return res.status(400).json({ error: 'Not enough stock available' });
        }
        // Check if item already exists in cart
        const existingItem = yield database_1.default.query('SELECT * FROM cart_items WHERE product_id = $1', [productId]);
        let result;
        if (existingItem.rows.length > 0) {
            // Update quantity
            result = yield database_1.default.query('UPDATE cart_items SET quantity = quantity + $1, updated_at = CURRENT_TIMESTAMP WHERE product_id = $2 RETURNING *', [quantity, productId]);
        }
        else {
            // Insert new item
            result = yield database_1.default.query('INSERT INTO cart_items (product_id, quantity) VALUES ($1, $2) RETURNING *', [productId, quantity]);
        }
        res.status(201).json(result.rows[0]);
    }
    catch (error) {
        console.error('Error adding to cart:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}));
// DELETE /api/cart/:id - Remove item from cart
router.delete('/:id', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const result = yield database_1.default.query('DELETE FROM cart_items WHERE id = $1 RETURNING *', [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Cart item not found' });
        }
        res.json({ message: 'Item removed from cart' });
    }
    catch (error) {
        console.error('Error removing from cart:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}));
exports.default = router;
