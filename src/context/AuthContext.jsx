import React, { createContext, useContext, useState, useEffect } from 'react';
import { clientDb } from '../services/storage';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => clientDb.getSession());
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const session = clientDb.getSession();
    if (session) {
      setUser(session);
    }
  }, []);

  const login = async (email, password) => {
    const data = await clientDb.login({ email, password });
    setUser(data.user);
    return data;
  };

  const register = async (name, email, password) => {
    const data = await clientDb.register({ name, email, password });
    setUser(data.user);
    return data;
  };

  const updateProfile = async ({ name, avatar, currentPassword, newPassword }) => {
    if (!user?.id) throw new Error('Not authenticated');
    const updatedUser = await clientDb.updateProfile(user.id, { name, avatar, currentPassword, newPassword });
    setUser(updatedUser);
    return updatedUser;
  };

  const logout = () => {
    clientDb.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: !!user,
        login,
        register,
        updateProfile,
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
