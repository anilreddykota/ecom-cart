import React, { useState } from 'react';
import Image from 'next/image';
import { Product } from '@/src/types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (quantity: number) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [showAddAnimation, setShowAddAnimation] = useState(false);

  const handleAddToCart = () => {
    setIsAdding(true);
    setShowAddAnimation(true);
    
    // Add item to cart
    onAddToCart(1);

    // Reset animation states
    setTimeout(() => {
      setIsAdding(false);
      setShowAddAnimation(false);
    }, 1000);
  };

  return (
    <div className="group bg-gradient-to-br from-white to-purple-50 rounded-2xl shadow-xl overflow-hidden border border-purple-100 transform transition-all duration-300 hover:scale-[1.02] relative">
      {/* Add to cart animation */}
      {showAddAnimation && (
        <div className="absolute z-50 inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 text-2xl animate-fly-to-cart">
            ✨
          </div>
        </div>
      )}
      
      {product.image_url && (
        <div className="relative h-64 w-full overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10" />
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
      )}
      <div className="p-6">
        <div className="mb-4">
          <h3 className="text-xl font-bold text-purple-900 mb-2">{product.name}</h3>
          <p className="text-purple-600 text-sm leading-relaxed">{product.description}</p>
        </div>
        <div className="flex flex-col space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-2xl font-bold text-purple-900">
              ${(typeof product.price === 'number' ? product.price : parseFloat(String(product.price)) || 0).toFixed(2)}
            </span>
            <span className="text-sm font-medium text-purple-600">
              {product.stock} available
            </span>
          </div>
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0 || isAdding}
            className={`w-full py-3 px-6 rounded-xl font-bold text-white shadow-lg transform transition-all duration-300 relative overflow-hidden ${
              product.stock === 0
                ? 'bg-gray-400 cursor-not-allowed'
                : isAdding
                ? 'bg-gradient-to-r from-purple-600 to-pink-500 cursor-wait'
                : 'bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 hover:shadow-xl active:scale-[0.98]'
            }`}
          >
            {product.stock === 0 ? (
              <span className="flex items-center justify-center">
                <span className="mr-2">🚫</span> Out of Stock
              </span>
            ) : (
              <span className={`flex items-center justify-center transition-opacity duration-200 ${isAdding ? 'opacity-0' : 'opacity-100'}`}>
                <span className="mr-2">✨</span> Add to Your Vibe
              </span>
            )}
            
            {/* Success animation */}
            {isAdding && (
              <span className="absolute inset-0 flex items-center justify-center text-white">
                <span className="animate-success-bounce">Added! ✨</span>
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;