import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  // Check for a simple "logged-in" flag using localStorage
  const isLoggedIn = Boolean(localStorage.getItem('user'));
  return isLoggedIn ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
