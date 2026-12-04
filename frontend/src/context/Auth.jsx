import { createContext, useContext, useState } from 'react';
import api from '../services/api';
const Ctx = createContext();
export const useAuth = () => useContext(Ctx);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('cs-user')) || null;
    } catch {
      return null;
    }
  });

  const saveSession = (data) => {
    if (data) {
      localStorage.setItem('cs-token', data.token);
      localStorage.setItem('cs-user', JSON.stringify(data.user));
      setUser(data.user);
    } else {
      localStorage.removeItem('cs-token');
      localStorage.removeItem('cs-user');
      setUser(null);
    }
  };

  const login = async (credentials) => {
    const response = await api.post('/auth/login', credentials);
    saveSession(response.data);
    return response.data.user;
  };

  const register = async (userData) => {
    const response = await api.post('/auth/register', userData);
    saveSession(response.data);
    return response.data.user;
  };

  const logout = () => saveSession(null);

  return (
    <Ctx.Provider value={{ user, login, register, logout }}>
      {children}
    </Ctx.Provider>
  );
}
