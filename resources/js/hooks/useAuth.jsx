import React, { createContext, useContext, useState, useEffect } from 'react';
import axleApi from '../services/AxleApi';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check if user is authenticated (session-based)
  const isAuthenticated = !!user;

  // Initialize auth state on app load
  useEffect(() => {
    initializeAuth();
  }, []);

  const initializeAuth = async () => {
    try {
      setIsLoading(true);
      
      // Try to get user info if we have a session
      const response = await axleApi.get('/api/auth/user');
      if (response.data && response.data.user) {
        setUser(response.data.user);
      }
    } catch (error) {
      // No valid session, user needs to login
      console.log('No active session');
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email, password, rememberMe = false) => {
    try {
      // CSRF token is now handled automatically by the interceptor
      // Attempt login
      const response = await axleApi.post('/api/auth/login', {
        email,
        password,
        remember: rememberMe
      });

      if (response.data.user) {
        setUser(response.data.user);
        return { success: true, user: response.data.user };
      }
    } catch (error) {
      console.error('Login error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Login failed'
      };
    }
  };

  const logout = async () => {
    try {
      await axleApi.post('/api/auth/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setUser(null);
    }
  };

  const checkRole = (allowedRoles) => {
    if (!user || !allowedRoles.length) return true;
    return allowedRoles.includes(user.role);
  };

  const value = {
    user,
    isAuthenticated,
    isLoading,
    login,
    logout,
    checkRole,
    setUser
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
