import { Router } from 'express';
import db from '../config/database';
import { CartItem, Order, Product } from '../types';

const router = Router();

// POST /api/checkout - Process checkout
router.post('/', async (req, res) => {
  const client = await db.connect();

  try {
    await client.query('BEGIN');

    const { name, email } = req.body;

    // Get cart items with product details
    const cartResult = await client.query<CartItem & Product>(
      `SELECT ci.*, p.name, p.price, p.stock 
       FROM cart_items ci 
       JOIN products p ON ci.product_id = p.id`
    );

    if (cartResult.rows.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' });
    }

    // Calculate total and validate stock
    let total = 0;
    for (const item of cartResult.rows) {
      if (item.stock < item.quantity) {
        await client.query('ROLLBACK');
        return res.status(400).json({
          error: `Not enough stock for ${item.name}. Available: ${item.stock}`
        });
      }
      total += item.price * item.quantity;
    }

    // Create order
    const orderResult = await client.query<Order>(
      `INSERT INTO orders (name, email, total_amount) 
       VALUES ($1, $2, $3) 
       RETURNING *`,
      [name, email, parseFloat(total.toFixed(2))]
    );

    const order = orderResult.rows[0];

    // Create order items and update stock
    for (const item of cartResult.rows) {
      await client.query(
        `INSERT INTO order_items 
         (order_id, product_id, quantity, price_at_time) 
         VALUES ($1, $2, $3, $4)`,
        [order.id, item.product_id, item.quantity, item.price]
      );

      await client.query(
        `UPDATE products 
         SET stock = stock - $1 
         WHERE id = $2`,
        [item.quantity, item.product_id]
      );
    }

    // Clear cart
    await client.query('DELETE FROM cart_items');

    await client.query('COMMIT');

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
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error processing checkout:', error);
    res.status(500).json({ error: 'Internal server error' });
  } finally {
    client.release();
  }
});

export default router;