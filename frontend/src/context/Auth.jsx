import { createContext, useContext, useState } from 'react';
import api from '../services/api';
const Ctx = createContext();
export const useAuth = () => useContext(Ctx);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => { try { return JSON.parse(localStorage.getItem('cs-user')); } catch { return null; } });
  const set = (d) => {
    if (d) { localStorage.setItem('cs-token', d.token); localStorage.setItem('cs-user', JSON.stringify(d.user)); setUser(d.user); }
    else { localStorage.removeItem('cs-token'); localStorage.removeItem('cs-user'); setUser(null); }
  };
  const login = async (b) => set((await api.post('/auth/login', b)).data);
  const register = async (b) => set((await api.post('/auth/register', b)).data);
  return <Ctx.Provider value={{ user, login, register, logout: () => set(null) }}>{children}</Ctx.Provider>;
}
