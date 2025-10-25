import React, { createContext, useState, useContext, useEffect } from 'react';
import apiClient from '../api';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true); 

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      setIsAuthenticated(true);
    }
    setIsLoading(false); 
  }, []);

  const login = async (username, password) => {
    try {
      const response = await apiClient.post('/token/', {
        username: username,
        password: password,
      });

      const { access, refresh } = response.data;

      localStorage.setItem('accessToken', access);
      localStorage.setItem('refreshToken', refresh);

      apiClient.defaults.headers.common['Authorization'] = `Bearer ${access}`;

      setIsAuthenticated(true);
      return true; 

    } catch (error) {
      console.error('Error en el login:', error);
      logout();
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    delete apiClient.defaults.headers.common['Authorization'];
    setIsAuthenticated(false);
  };

  const value = {
    isAuthenticated,
    isLoading,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {!isLoading && children}
    {/* --- ¡AQUÍ ESTABA EL ERROR! (Línea 77 corregida) --- */}
    </AuthContext.Provider> 
  );
}

export const useAuth = () => {
  return useContext(AuthContext);
};