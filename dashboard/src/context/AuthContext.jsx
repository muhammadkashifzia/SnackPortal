import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check for stored user data on initial load
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (userData) => {
    const userWithPremium = {
      ...userData,
      isPremium: userData.isPremium || false,
    };
    setUser(userWithPremium);
    localStorage.setItem('user', JSON.stringify(userWithPremium));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const isPremium = () => {
    return user?.isPremium || true;
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isPremium }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => useContext(AuthContext);
