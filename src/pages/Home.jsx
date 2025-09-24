 import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="relative">
      {/* Hero Section with Background Image and Overlay */}
      <div
        className="relative h-screen bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: "url('/assets/images/home-hero.jpg')" }}
      >
        <div className="absolute inset-0 bg-black opacity-60"></div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Welcome to Service_Hub</h1>
          <p className="text-xl md:text-2xl mb-8">
            Your one-stop solution for premium home services. Experience excellence!
          </p>
          <Link
            to="/services"
            className="px-8 py-4 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold text-lg rounded-full shadow-lg transition"
          >
            Explore Our Services
          </Link>
        </div>
      </div>

      {/* Service Categories Section */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Service Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Category 1 - AC Services */}
            <div className="bg-white rounded-lg shadow-xl overflow-hidden">
              <img
                src="/assets/images/ac-installation.jpg"
                alt="AC Services"
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <h3 className="text-2xl font-semibold text-gray-800">AC Services</h3>
                <p className="mt-2 text-gray-600">
                  Installation, repair, and maintenance for all your cooling needs.
                </p>
              </div>
            </div>

            {/* Category 2 - Cleaning */}
            <div className="bg-white rounded-lg shadow-xl overflow-hidden">
              <img
                src="/assets/images/home-cleaning.jpg"
                alt="Cleaning Services"
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <h3 className="text-2xl font-semibold text-gray-800">Cleaning</h3>
                <p className="mt-2 text-gray-600">
                  Professional home and office cleaning services for a spotless environment.
                </p>
              </div>
            </div>

            {/* Category 3 - Plumbing */}
            <div className="bg-white rounded-lg shadow-xl overflow-hidden">
              <img
                src="/assets/images/pipe-install.jpg"
                alt="Plumbing Services"
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <h3 className="text-2xl font-semibold text-gray-800">Plumbing</h3>
                <p className="mt-2 text-gray-600">
                  Expert plumbing services including installation, repair, and drain cleaning.
                </p>
              </div>
            </div>

            {/* Category 4 - Electrical */}
            <div className="bg-white rounded-lg shadow-xl overflow-hidden">
              <img
                src="/assets/images/wire-setup.jpg"
                alt="Electrical Services"
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <h3 className="text-2xl font-semibold text-gray-800">Electrical</h3>
                <p className="mt-2 text-gray-600">
                  Switch replacement, wiring, and all your electrical setup needs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
