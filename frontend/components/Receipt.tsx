import React from 'react';
import { Receipt as ReceiptType } from '@/src/types';

interface ReceiptProps {
  receipt: ReceiptType;
  onClose: () => void;
}

const Receipt: React.FC<ReceiptProps> = ({ receipt, onClose }) => {
  return (
    <div className="w-[95vw] sm:w-[440px] md:w-[480px] max-h-[90vh] overflow-y-auto scrollbar-thin scrollbar-thumb-purple-300 scrollbar-track-purple-100 bg-gradient-to-br from-white to-purple-50 p-4 sm:p-6 md:p-8 rounded-2xl shadow-2xl mx-auto border border-purple-100">
      <div className="text-center mb-6 sm:mb-8">
        <span className="text-3xl sm:text-4xl mb-3 sm:mb-4 inline-block">🎉</span>
        <h2 className="text-2xl sm:text-3xl font-bold text-purple-900 mb-2">Thank You!</h2>
        <p className="text-sm sm:text-base text-purple-600">Your vibe is on its way!</p>
      </div>

      <div className="bg-white/50 rounded-xl p-4 sm:p-6 mb-4 sm:mb-6 backdrop-blur-sm">
        <div className="flex justify-between items-center mb-4">
          <div>
            <p className="text-xs sm:text-sm font-medium text-purple-600">Order</p>
            <p className="text-base sm:text-lg font-bold text-purple-900">#{receipt.orderId}</p>
          </div>
          <div className="text-right">
            <p className="text-xs sm:text-sm font-medium text-purple-600">Date</p>
            <p className="text-sm sm:text-base text-purple-900">{new Date(receipt.timestamp).toLocaleString()}</p>
          </div>
        </div>
      </div>

      <div className="bg-white/50 rounded-xl p-4 sm:p-6 mb-4 sm:mb-6 backdrop-blur-sm">
        <h3 className="text-base sm:text-lg font-bold text-purple-900 mb-2 sm:mb-3">Customer Details</h3>
        <p className="text-sm sm:text-base text-purple-900 font-medium">{receipt.customerName}</p>
        <p className="text-xs sm:text-sm text-purple-600">{receipt.customerEmail}</p>
      </div>

      <div className="bg-white/50 rounded-xl p-4 sm:p-6 mb-4 sm:mb-6 backdrop-blur-sm">
        <h3 className="text-base sm:text-lg font-bold text-purple-900 mb-3 sm:mb-4">Order Summary</h3>
        <div className="space-y-3 sm:space-y-4">
          {receipt.items.map((item, index) => (
            <div key={index} className="flex justify-between items-center pb-3 border-b border-purple-100 last:border-0">
              <div>
                <p className="text-sm sm:text-base font-medium text-purple-900">{item.name}</p>
                <p className="text-xs sm:text-sm text-purple-600">
                  {item.quantity} × ${Number(item.price).toFixed(2)}
                </p>
              </div>
              <p className="text-sm sm:text-base font-bold text-purple-900">${(Number(item.price) * Number(item.quantity)).toFixed(2)}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-purple-900 text-white rounded-xl p-4 sm:p-6 mb-6 sm:mb-8">
        <div className="flex justify-between items-center">
          <p className="text-lg sm:text-xl font-medium">Total</p>
          <p className="text-xl sm:text-2xl font-bold">${Number(receipt.total).toFixed(2)}</p>
        </div>
      </div>

      <button
        onClick={onClose}
        className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-3 sm:py-4 rounded-xl 
          font-bold text-base sm:text-lg shadow-lg hover:from-purple-700 hover:to-pink-600 
          transform transition-all hover:scale-[1.02] active:scale-[0.98]"
      >
        Continue Shopping ✨
      </button>
    </div>
  );
};

export default Receipt;