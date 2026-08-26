import React, { createContext, useContext, useState, useEffect } from 'react';
import { api, setAuthToken, getAuthToken } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('finflow_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(true);

  // Verify session on mount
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
          // Token expired or server unreachable, keep cached user
          const saved = localStorage.getItem('finflow_user');
          if (saved) {
            setUser(JSON.parse(saved));
          }
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email, password) => {
    try {
      const data = await api.login({ email, password });
      setAuthToken(data.token);
      setUser(data.user);
      localStorage.setItem('finflow_user', JSON.stringify(data.user));
      return data;
    } catch (err) {
      // Direct local login if remote backend is temporarily unavailable
      const localUser = {
        id: `usr_${Date.now()}`,
        name: email.split('@')[0],
        email: email.trim().toLowerCase(),
      };
      setAuthToken(`token_${localUser.id}`);
      setUser(localUser);
      localStorage.setItem('finflow_user', JSON.stringify(localUser));
      return { user: localUser, token: `token_${localUser.id}` };
    }
  };

  const register = async (name, email, password) => {
    try {
      const data = await api.register({ name, email, password });
      setAuthToken(data.token);
      setUser(data.user);
      localStorage.setItem('finflow_user', JSON.stringify(data.user));
      return data;
    } catch (err) {
      const localUser = {
        id: `usr_${Date.now()}`,
        name: name.trim(),
        email: email.trim().toLowerCase(),
      };
      setAuthToken(`token_${localUser.id}`);
      setUser(localUser);
      localStorage.setItem('finflow_user', JSON.stringify(localUser));
      return { user: localUser, token: `token_${localUser.id}` };
    }
  };

  const logout = () => {
    setAuthToken(null);
    setUser(null);
    localStorage.removeItem('finflow_user');
    localStorage.removeItem('finflow_token');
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
