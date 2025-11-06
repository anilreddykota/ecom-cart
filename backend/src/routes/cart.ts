import { Router } from 'express';
import db from '../config/database';
import { CartItem, Product } from '../types';

const router = Router();

// GET /api/cart - Get cart items
router.get('/', async (req, res) => {
  try {
    const result = await db.query<CartItem & Product>(
      `SELECT ci.*, p.name, p.price, p.image_url 
       FROM cart_items ci 
       JOIN products p ON ci.product_id = p.id`
    );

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
  } catch (error) {
    console.error('Error fetching cart:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/cart - Add item to cart
router.post('/', async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    // Check if product exists and has enough stock
    const productResult = await db.query<Product>(
      'SELECT * FROM products WHERE id = $1',
      [productId]
    );

    if (productResult.rows.length === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }

    const product = productResult.rows[0];
    if (product.stock < quantity) {
      return res.status(400).json({ error: 'Not enough stock available' });
    }

    // Check if item already exists in cart
    const existingItem = await db.query<CartItem>(
      'SELECT * FROM cart_items WHERE product_id = $1',
      [productId]
    );

    let result;
    if (existingItem.rows.length > 0) {
      // Update quantity
      result = await db.query<CartItem>(
        'UPDATE cart_items SET quantity = quantity + $1, updated_at = CURRENT_TIMESTAMP WHERE product_id = $2 RETURNING *',
        [quantity, productId]
      );
    } else {
      // Insert new item
      result = await db.query<CartItem>(
        'INSERT INTO cart_items (product_id, quantity) VALUES ($1, $2) RETURNING *',
        [productId, quantity]
      );
    }

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error adding to cart:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE /api/cart/:id - Remove item from cart
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query(
      'DELETE FROM cart_items WHERE id = $1 RETURNING *',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Cart item not found' });
    }

    res.json({ message: 'Item removed from cart' });
  } catch (error) {
    console.error('Error removing from cart:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;