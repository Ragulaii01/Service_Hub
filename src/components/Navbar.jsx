 import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { cart } = useCart();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-indigo-600 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        
        {/* Logo */}
        <div className="flex items-center">
          <Link to="/" className="text-white text-2xl font-bold">Service_Hub</Link>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-4 ml-10">
          <Link to="/" className="text-white hover:text-gray-200 px-3 py-2 rounded-md text-sm font-medium">Home</Link>
          <Link to="/services" className="text-white hover:text-gray-200 px-3 py-2 rounded-md text-sm font-medium">Services</Link>
          <Link to="/about" className="text-white hover:text-gray-200 px-3 py-2 rounded-md text-sm font-medium">About</Link>
          <Link to="/contact" className="text-white hover:text-gray-200 px-3 py-2 rounded-md text-sm font-medium">Contact</Link>
        </div>

        {/* Desktop Right Links */}
        <div className="hidden md:flex items-center space-x-4">
          <Link to="/login" className="text-white hover:text-gray-200 px-3 py-2 rounded-md text-sm font-medium">Login</Link>
          <Link to="/register" className="text-white hover:text-gray-200 px-3 py-2 rounded-md text-sm font-medium">Register</Link>
          <Link to="/cart" className="text-white hover:text-gray-200 px-3 py-2 rounded-md text-sm font-medium">
            Cart <span className="bg-red-500 rounded-full px-2 text-sm">{cart.length}</span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white focus:outline-none"
          >
            {isOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden px-2 pt-2 pb-3 space-y-1 bg-blue-600">
          <Link to="/" className="block text-white hover:text-gray-200 px-3 py-2 rounded-md text-base font-medium">Home</Link>
          <Link to="/services" className="block text-white hover:text-gray-200 px-3 py-2 rounded-md text-base font-medium">Services</Link>
          <Link to="/about" className="block text-white hover:text-gray-200 px-3 py-2 rounded-md text-base font-medium">About</Link>
          <Link to="/contact" className="block text-white hover:text-gray-200 px-3 py-2 rounded-md text-base font-medium">Contact</Link>
          <Link to="/login" className="block text-white hover:text-gray-200 px-3 py-2 rounded-md text-base font-medium">Login</Link>
          <Link to="/register" className="block text-white hover:text-gray-200 px-3 py-2 rounded-md text-base font-medium">Register</Link>
          <Link to="/cart" className="block text-white hover:text-gray-200 px-3 py-2 rounded-md text-base font-medium">
            Cart <span className="bg-red-500 rounded-full px-2 text-sm">{cart.length}</span>
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;


