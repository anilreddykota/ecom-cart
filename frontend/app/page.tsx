 'use client'

import React, { useEffect, useState } from 'react';
import { Product, Receipt as ReceiptType } from '../src/types';
import { getProducts, checkout } from '../src/lib/api';
import { useCartStorage } from '../src/lib/storage';
import ProductCard from '../components/ProductCard';
import Cart from '../components/Cart';
import CheckoutForm from '../components/CheckoutForm';
import Receipt from '../components/Receipt';
import { ProductCardSkeleton } from '@/components/Skeletons';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const [receipt, setReceipt] = useState<ReceiptType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { items: cartItems, addItem, removeItem, total: cartTotal, isLoading: cartLoading } = useCartStorage();

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const response = await getProducts();
      setProducts(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load products');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async (productId: number, quantity: number) => {
    try {
      const product = products.find(p => p.id === productId);
      if (!product) {
        throw new Error('Product not found');
      }
      // Generate a temporary ID for the new cart item
      const tempId = Date.now();
      await addItem({
        id: tempId,
        product_id: productId,
        product: product,
        quantity: quantity
      });
      setError(null);
    } catch (err) {
      setError('Failed to add item to cart');
      console.error(err);
    }
  };

  const handleRemoveFromCart = async (itemId: number) => {
    try {
      await removeItem(itemId);
      setError(null);
    } catch (err) {
      setError('Failed to remove item from cart');
      console.error(err);
    }
  };

  const handleCheckout = async (formData: { name: string; email: string }) => {
    try {
      const response = await checkout(formData);
      setReceipt(response.data);
      setShowCheckout(false);
      setError(null);
    } catch (err) {
      setError('Failed to process checkout');
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      <div className="container mx-auto px-4 py-12">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-6 py-4 rounded-xl mb-8 shadow-sm">
            <p className="font-medium">{error}</p>
          </div>
        )}

        <div className="mb-12 text-center">
          <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500 mb-4">
            Nexora.fashion
          </h1>
          <p className="text-purple-600 text-lg max-w-2xl mx-auto">
            Where Vibes Meet Fashion ✨ Discover your perfect style with AI-powered recommendations
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="flex flex-col sm:flex-row justify-between items-center mb-8 space-y-4 sm:space-y-0">
              <h2 className="text-2xl font-bold text-purple-900">Trending Vibes</h2>
              <div className="flex space-x-2">
                <button className="px-4 py-2 text-sm font-medium text-purple-600 bg-purple-50 rounded-full hover:bg-purple-100 transition-colors">
                  Popular
                </button>
                <button className="px-4 py-2 text-sm font-medium text-purple-600 bg-purple-50 rounded-full hover:bg-purple-100 transition-colors">
                  New Arrivals
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={(quantity) => handleAddToCart(product.id, quantity)}
                />
              ))}
            </div>
          </div>
          <div className="lg:col-span-1 sticky top-8 self-start">
            <Cart
              items={cartItems}
              total={cartTotal}
              onRemoveItem={handleRemoveFromCart}
              onCheckout={() => setShowCheckout(true)}
              loading={cartLoading}
            />
          </div>
        </div>
      </div>

      {showCheckout && (
        <div className="fixed inset-0 bg-purple-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-gradient-to-br from-white to-purple-50 rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <div className="text-center mb-6">
              <h2 className="text-3xl font-bold text-purple-900 mb-2">Complete Your Vibe</h2>
              <p className="text-purple-600">Just a few details to finish your order</p>
            </div>
            <CheckoutForm
              onSubmit={handleCheckout}
              onCancel={() => setShowCheckout(false)}
            />
          </div>
        </div>
      )}

      {receipt && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 min-w-[640px] z-50">
          <Receipt receipt={receipt} onClose={() => setReceipt(null)} />
        </div>
      )}
    </main>
  );
}
   

