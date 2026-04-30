import { useState, useCallback } from 'react';
import { UserOut, UserLogin, UserCreate } from '../types/user';
import { login as loginApi, register as registerApi, getMe as getMeApi } from '../api/auth';

export const useAuth = () => {
  const [user, setUser] = useState<UserOut | null>(() => {
    const stored = localStorage.getItem('user');
    return stored ? JSON.parse(stored) : null;
  });
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('token'));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = useCallback(async (data: UserLogin) => {
    setLoading(true);
    setError(null);
    try {
      const result = await loginApi(data);
      setToken(result.access_token);
      localStorage.setItem('token', result.access_token);
      const userMe = await getMeApi();
      setUser(userMe);
      localStorage.setItem('user', JSON.stringify(userMe));
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Login failed');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (data: UserCreate) => {
    setLoading(true);
    setError(null);
    try {
      await registerApi(data);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Registration failed');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }, []);

  const getMe = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const userMe = await getMeApi();
      setUser(userMe);
      localStorage.setItem('user', JSON.stringify(userMe));
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to get user');
      logout();
    } finally {
      setLoading(false);
    }
  }, [logout]);

  return { user, token, loading, error, login, register, logout, getMe };
};
