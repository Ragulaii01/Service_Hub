 import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const Payment = () => {
  const { clearCart } = useCart();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = (e) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      clearCart();
      navigate('/order-success');
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-2xl p-8 relative">
        {isProcessing && (
          <div className="absolute inset-0 bg-white bg-opacity-80 flex flex-col items-center justify-center z-10 rounded-2xl">
            <div className="w-12 h-12 border-4 border-green-500 border-dashed rounded-full animate-spin"></div>
            <p className="mt-4 text-green-600 font-semibold text-lg">Processing your payment...</p>
          </div>
        )}

        <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">Complete Your Payment</h1>

        <form onSubmit={handlePayment} className={`${isProcessing ? 'opacity-50 pointer-events-none' : ''}`}>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block font-medium text-gray-700 mb-1">Name on Card</label>
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block font-medium text-gray-700 mb-1">Card Number</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="1234 5678 9012 3456"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                  <div className="absolute inset-y-0 right-3 flex items-center space-x-2">
                  </div>
                </div>
              </div>
              <div className="flex space-x-4">
                <div className="w-1/2">
                  <label className="block font-medium text-gray-700 mb-1">Expiry Date</label>
                  <input
                    type="text"
                    required
                    placeholder="MM/YY"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <div className="w-1/2">
                  <label className="block font-medium text-gray-700 mb-1">CVV</label>
                  <input
                    type="password"
                    required
                    placeholder="123"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
              </div>
            </div>

            <div className="border rounded-lg p-6 bg-gray-50 shadow-inner">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">Order Summary</h2>
              <ul className="text-gray-700 mb-4 space-y-2">
                <li className="flex justify-between">
                  <span>Service Total</span>
                  <span>₹2499</span>
                </li>
                <li className="flex justify-between">
                  <span>Tax (5%)</span>
                  <span>₹125</span>
                </li>
                <li className="flex justify-between font-bold border-t pt-2">
                  <span>Total</span>
                  <span>₹2624</span>
                </li>
              </ul>
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full py-3 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold text-lg rounded-lg shadow-lg transition duration-300"
              >
                {isProcessing ? 'Processing...' : 'Pay ₹2624 Now'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Payment;
