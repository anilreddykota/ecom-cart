import React, { useState } from 'react';
import { CheckoutRequest } from '@/src/types';

interface CheckoutFormProps {
  onSubmit: (data: CheckoutRequest) => void;
  onCancel: () => void;
}

const CheckoutForm: React.FC<CheckoutFormProps> = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<CheckoutRequest>({
    name: '',
    email: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-purple-700">
          Your Name
        </label>
        <input
          type="text"
          id="name"
          required
          placeholder="Enter your full name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="mt-2 block w-full px-4 py-3 rounded-xl border-purple-200 bg-white/50 shadow-sm 
            focus:border-purple-500 focus:ring-purple-500 focus:ring-opacity-50
            placeholder:text-purple-300"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-purple-700">
          Email Address
        </label>
        <input
          type="email"
          id="email"
          required
          placeholder="you@example.com"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="mt-2 block w-full px-4 py-3 rounded-xl border-purple-200 bg-white/50 shadow-sm 
            focus:border-purple-500 focus:ring-purple-500 focus:ring-opacity-50
            placeholder:text-purple-300"
        />
      </div>

      <div className="flex flex-col sm:flex-row justify-end space-y-3 sm:space-y-0 sm:space-x-4 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-3 text-sm font-medium text-purple-600 bg-white border border-purple-200 
            rounded-xl shadow-sm hover:bg-purple-50 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-6 py-3 text-sm font-medium text-white bg-gradient-to-r from-purple-600 
            to-pink-500 rounded-xl shadow-lg hover:from-purple-700 hover:to-pink-600 
            transform transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          Complete Order ✨
        </button>
      </div>
    </form>
  );
};

export default CheckoutForm;