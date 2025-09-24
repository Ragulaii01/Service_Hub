 import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const OrderSuccess = () => {
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [countdown, setCountdown] = useState(5); // 5 seconds countdown

  useEffect(() => {
    // Fade-in effect
    const fadeTimer = setTimeout(() => setShow(true), 100);

    // Countdown timer
    const intervalId = setInterval(() => {
      setCountdown((prev) => {
        if (prev === 1) {
          clearInterval(intervalId);
          navigate('/');  // Redirect after countdown ends
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearTimeout(fadeTimer);
      clearInterval(intervalId);
    };
  }, [navigate]);

  return (
    <div className="container mx-auto p-8 text-center min-h-screen flex items-center justify-center">
      <div
        role="alert"
        aria-live="assertive"
        aria-atomic="true"
        className={`max-w-md mx-auto bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg transition-opacity duration-700 ${
          show ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <svg
          className="mx-auto mb-6 w-20 h-20 text-green-500"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
        <h1 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">
          Payment Successful!
        </h1>
        <p className="text-lg mb-6 text-gray-700 dark:text-gray-300">
          Thank you for your purchase. Your order has been confirmed.
        </p>
        <p className="text-sm mb-6 text-gray-500 dark:text-gray-400">
          Redirecting to home in {countdown} second{countdown > 1 ? 's' : ''}...
        </p>
        <Link
          to="/"
          className="inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default OrderSuccess;
