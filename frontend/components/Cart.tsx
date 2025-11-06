import React from 'react';
import { CartItem } from '@/src/types';
import Image from 'next/image';
import { CartItemSkeleton } from '@/components/Skeletons';

interface CartProps {
  items: CartItem[];
  total: number;
  onRemoveItem: (itemId: number) => void;
  onCheckout: () => void;
  loading?: boolean;
}

const Cart: React.FC<CartProps> = ({ items, total, onRemoveItem, onCheckout, loading = false }) => {
  if (loading) {
    return (
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl shadow-xl p-8 border border-purple-100">
        <div className="space-y-6">
          {[...Array(3)].map((_, i) => (
            <CartItemSkeleton key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl shadow-xl p-8 border border-purple-100">
        <div className="text-center">
          <div className="text-4xl mb-4">🛍️</div>
          <p className="text-lg font-medium text-purple-900">Your Vibe Cart is Empty</p>
          <p className="text-sm text-purple-600 mt-2">Ready to add some fashion energy?</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl shadow-xl p-8 border border-purple-100">
      <h2 className="text-3xl font-bold mb-6 text-purple-900 flex items-center">
        <span className="mr-2">Your Vibe Cart</span>
        <span className="text-2xl">✨</span>
      </h2>
      <div className="space-y-6">
        {items.map((item) => {
          const price = Number(item.product.price) || 0;
          const lineTotal = price * item.quantity;
          return (
            <div 
              key={item.id} 
              className="flex items-center justify-between border-b border-purple-100 pb-6 transition-all hover:bg-white/50 p-4 rounded-xl"
            >
              <div className="flex items-center space-x-4">
                {item.product.image_url && (
                  <div className="relative h-24 w-24 overflow-hidden rounded-xl shadow-lg transform transition-transform hover:scale-105">
                    <Image
                      src={item.product.image_url}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <div>
                  <h3 className="font-bold text-lg text-purple-900">{item.product.name}</h3>
                  <p className="text-sm text-purple-600 mt-1">
                    {item.quantity} × <span className="font-medium">${price.toFixed(2)}</span>
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-end space-y-2">
                <span className="font-bold text-lg text-purple-900">
                  ${lineTotal.toFixed(2)}
                </span>
                <button
                  onClick={() => onRemoveItem(item.id)}
                  className="text-sm px-3 py-1 rounded-full border border-purple-200 text-purple-600 hover:bg-purple-100 hover:text-purple-700 transition-colors"
                >
                  Remove
                </button>
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-8 pt-6 border-t border-purple-100">
        <div className="flex justify-between items-center mb-6">
          <span className="text-2xl font-bold text-purple-900">Total</span>
          <span className="text-2xl font-bold text-purple-900">${total.toFixed(2)}</span>
        </div>
        <button
          onClick={onCheckout}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:from-purple-700 hover:to-pink-600 transform transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          Checkout Your Vibe
        </button>
      </div>
    </div>
  );
};

export default Cart;