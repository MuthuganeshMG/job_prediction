// context/UserContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    // Load user from localStorage on initial load
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const updateUser = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  useEffect(() => {
    // Auto-login if token exists but no user data
    const token = localStorage.getItem('token');
    if (token && !user) {
      // Extract username from token or use default
      try {
        const tokenData = JSON.parse(atob(token.split('.')[1]));
        updateUser({
          name: tokenData.name || 'User',
          email: tokenData.email || '',
          id: tokenData.id || Date.now().toString()
        });
      } catch (error) {
        updateUser({ name: 'User', email: '', id: Date.now().toString() });
      }
    }
  }, [user]);

  return (
    <UserContext.Provider value={{ user, updateUser, logout }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);