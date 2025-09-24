 import React from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cart, updateQuantity } = useCart();
  const navigate = useNavigate();

  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = totalAmount > 3000 ? totalAmount * 0.1 : 0;
  const finalTotal = totalAmount - discount;

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold text-center mb-8">Your Cart</h1>
      {cart.length === 0 ? (
        <p className="text-center text-xl text-gray-600">No items in the cart.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full text-left">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-6 py-3 text-xl font-semibold">Service</th>
                <th className="px-6 py-3 text-xl font-semibold">Price</th>
                <th className="px-6 py-3 text-xl font-semibold">Quantity</th>
                <th className="px-6 py-3 text-xl font-semibold">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item.id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-4">{item.name}</td>
                  <td className="px-6 py-4">₹{item.price}</td>
                  <td className="px-6 py-4 flex items-center">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="px-3 py-1 border border-gray-400 rounded-md hover:bg-gray-200 transition"
                    >
                      -
                    </button>
                    <span className="mx-3">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="px-3 py-1 border border-gray-400 rounded-md hover:bg-gray-200 transition"
                    >
                      +
                    </button>
                  </td>
                  <td className="px-6 py-4">₹{item.price * item.quantity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <div className="mt-8 text-right text-2xl">
        <p>Total: ₹{totalAmount.toFixed(2)}</p>
        <p>Discount: ₹{discount.toFixed(2)}</p>
        <p className="font-bold">Final Total: ₹{finalTotal.toFixed(2)}</p>
      </div>
      {cart.length > 0 && (
        <div className="flex justify-center mt-8">
          <button
            onClick={() => navigate('/payment')}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-lg transition"
          >
            Pay Now
          </button>
        </div>
      )}
    </div>
  );
};

export default Cart;
