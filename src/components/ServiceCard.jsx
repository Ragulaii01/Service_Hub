 import React from 'react';
import { useCart } from '../context/CartContext';

const ServiceCard = ({ service }) => {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-lg shadow-xl overflow-hidden transform transition duration-500 hover:scale-105">
      <img
        src={service.image}
        alt={service.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-6">
        <h2 className="text-2xl font-bold text-gray-800">{service.name}</h2>
        <p className="mt-2 text-gray-600">
          Price: <span className="font-semibold">₹{service.price}</span>
        </p>
        <button
          onClick={() => addToCart(service)}
          className="mt-4 w-full py-2 bg-gradient-to-r from-green-500 to-green-600 hover:to-green-700 text-white font-semibold shadow-md rounded-lg transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ServiceCard;
