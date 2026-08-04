import React, { createContext, useContext, useState, useEffect } from 'react';
import axiosInstance from '../api/axiosInstance';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Initialize token and user from localStorage if available (helps E2E and page reloads)
  const initialToken = localStorage.getItem('edusphere_token') || null;
  let initialUser = null;
  try {
    const raw = localStorage.getItem('edusphere_user');
    if (raw) initialUser = JSON.parse(raw);
  } catch (e) {
    initialUser = null;
  }

  const [user, setUser] = useState(initialUser);
  const [token, setToken] = useState(initialToken);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCurrentUser = async () => {
      // If user is already hydrated from localStorage, skip fetching /auth/me
      if (user) {
        setLoading(false);
        return;
      }

      if (token) {
        try {
          const response = await axiosInstance.get('/auth/me');
          if (response.data && response.data.data) {
            setUser(response.data.data.user);
            // persist for reloads
            try { localStorage.setItem('edusphere_user', JSON.stringify(response.data.data.user)); } catch (e) {}
          }
        } catch (error) {
          console.error('Failed to fetch user:', error);
          logout();
        }
      }
      setLoading(false);
    };

    fetchCurrentUser();
  }, [token]);

  const login = (userData, authToken) => {
    localStorage.setItem('edusphere_token', authToken);
    try { localStorage.setItem('edusphere_user', JSON.stringify(userData)); } catch (e) {}
    setToken(authToken);
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('edusphere_token');
    localStorage.removeItem('edusphere_user');
    setToken(null);
    setUser(null);
  };

  const updateUser = (updatedUserData) => {
    setUser((prev) => ({ ...prev, ...updatedUserData }));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!token && !!user,
        loading,
        login,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
