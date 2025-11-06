import axios from 'axios';
import { Product, Cart, CheckoutRequest, Receipt } from '../types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Products
export const getProducts = () => api.get<Product[]>('/products');
export const getProduct = (id: number) => api.get<Product>(`/products/${id}`);

// Cart
export const getCart = () => api.get<Cart>('/cart');
export const addToCart = (productId: number, quantity: number) => 
  api.post('/cart', { productId, quantity });
export const removeFromCart = (itemId: number) => 
  api.delete(`/cart/${itemId}`);

// Checkout
export const checkout = (data: CheckoutRequest) => 
  api.post<Receipt>('/checkout', data);

export default api;