import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    try {
      const res = await axios.get('/api/auth/me');
      if (res.data.success) {
        // Ensure role is standardized
        const userData = res.data.data;
        if (userData && userData.role) userData.role = userData.role.trim().toLowerCase();
        setUser(userData);
      }
    } catch (err) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      const res = await axios.post('/api/auth/login', { email, password });
      const userData = res.data.user;
      if (userData && userData.role) userData.role = userData.role.trim().toLowerCase();
      setUser(userData);
      toast.success('Successfully logged in!');
      return res.data.user; // Return user object for navigation
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
      return null;
    }
  };

  const register = async (userData) => {
    try {
      const res = await axios.post('/api/auth/register', userData);
      setUser(res.data.user);
      toast.success('Account created successfully!');
      return res.data.user; // Return user object for navigation
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
      return null;
    }
  };

  const logout = async () => {
    try {
      await axios.get('/api/auth/logout');
      setUser(null);
      toast.success('Logged out');
    } catch (err) {
      toast.error('Logout failed');
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, checkUser }}>
      {children}
    </AuthContext.Provider>
  );
};
