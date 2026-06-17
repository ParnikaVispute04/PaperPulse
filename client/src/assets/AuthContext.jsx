// src/context/AuthContext.js
import { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState(null); // Store user role (admin, user, etc.)

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const role = localStorage.getItem('userRole'); // Assume you store role in localStorage
    if (token && role) {
      setIsAuthenticated(true);
      setUserRole(role); // Set user role based on the stored data
    }
  }, []);

  const login = () => {
    setIsAuthenticated(true);
    setUserRole('user'); // Set to 'user' or 'admin' based on your logic
    localStorage.setItem('authToken', 'yourAuthToken');
    localStorage.setItem('userRole', 'user'); // Or 'admin'
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUserRole(null);
    localStorage.removeItem('authToken');
    localStorage.removeItem('userRole');
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, userRole, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
