import React, { createContext, useContext, useState, useEffect } from 'react';
import { api, setAuthToken, getAuthToken } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('finflow_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [loading, setLoading] = useState(true);

  // Check existing token on mount
  useEffect(() => {
    const token = getAuthToken();
    if (token) {
      api
        .getProfile()
        .then((res) => {
          if (res.user) {
            setUser(res.user);
            localStorage.setItem('finflow_user', JSON.stringify(res.user));
          }
        })
        .catch(() => {
          logout();
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email, password) => {
    const data = await api.login({ email, password });
    setAuthToken(data.token);
    setUser(data.user);
    localStorage.setItem('finflow_user', JSON.stringify(data.user));
    return data;
  };

  const register = async (name, email, password) => {
    const data = await api.register({ name, email, password });
    setAuthToken(data.token);
    setUser(data.user);
    localStorage.setItem('finflow_user', JSON.stringify(data.user));
    return data;
  };

  const logout = () => {
    setAuthToken(null);
    setUser(null);
    localStorage.removeItem('finflow_user');
    localStorage.removeItem('finflow_transactions');
    localStorage.removeItem('finflow_budgets');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
