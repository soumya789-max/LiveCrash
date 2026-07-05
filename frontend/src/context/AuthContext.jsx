import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { apiFetch } from '../utils/api';

const AuthContext = createContext(null);

function safeParse(value) {
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => safeParse(window.localStorage.getItem('livecrash_user')));
  const [token, setToken] = useState(() => window.localStorage.getItem('livecrash_token'));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token) {
      window.localStorage.setItem('livecrash_token', token);
    } else {
      window.localStorage.removeItem('livecrash_token');
    }
  }, [token]);

  useEffect(() => {
    if (user) {
      window.localStorage.setItem('livecrash_user', JSON.stringify(user));
    } else {
      window.localStorage.removeItem('livecrash_user');
    }
  }, [user]);

  const login = async (credentials) => {
    setLoading(true);
    try {
      const data = await apiFetch('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify(credentials),
      });
      setToken(data.token);
      setUser(data.user || { _id: data._id, name: data.name, email: data.email });
      return data;
    } finally {
      setLoading(false);
    }
  };

  const register = async (payload) => {
    setLoading(true);
    try {
      const data = await apiFetch('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      setToken(data.token);
      setUser(data.user || { _id: data._id, name: data.name, email: data.email });
      return data;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
  };

  const value = useMemo(
    () => ({ user, token, loading, login, register, logout, isAuthenticated: Boolean(token) }),
    [user, token, loading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return value;
}
