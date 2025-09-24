 import React from 'react';

const About = () => {
  return (
    <div className="bg-white text-gray-800 p-8 max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold mb-6 text-center">About Us</h1>
      <p className="text-lg mb-6 text-center">
        At <span className="font-semibold text-blue-600">Advanced Services</span>, we aim to simplify your everyday needs with professional and affordable home services.
        From AC installation to plumbing and home cleaning, we connect you with trusted service experts.
      </p>

      <div className="grid md:grid-cols-3 gap-6 text-center mt-8">
        <div className="bg-gray-100 p-6 rounded-xl shadow hover:shadow-md transition">
          <h3 className="text-xl font-bold mb-2 text-blue-700">✅ Trusted Professionals</h3>
          <p className="text-sm text-gray-600">All our service providers are verified, experienced, and rated by customers like you.</p>
        </div>
        <div className="bg-gray-100 p-6 rounded-xl shadow hover:shadow-md transition">
          <h3 className="text-xl font-bold mb-2 text-blue-700">💸 Affordable Pricing</h3>
          <p className="text-sm text-gray-600">We believe quality shouldn't break the bank. Transparent pricing for every service.</p>
        </div>
        <div className="bg-gray-100 p-6 rounded-xl shadow hover:shadow-md transition">
          <h3 className="text-xl font-bold mb-2 text-blue-700">⚡ Quick Booking</h3>
          <p className="text-sm text-gray-600">Easily book services with just a few clicks. Fast, secure, and hassle-free process.</p>
        </div>
      </div>

      <div className="mt-10 text-center text-gray-600">
        <p className="text-sm">
          Our mission is to bring convenience and peace of mind to your doorstep. Whether it’s fixing a tap or deep-cleaning your home, we're here for you.
        </p>
      </div>
    </div>
  );
};

export default About;
