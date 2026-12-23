import { createContext, useContext, useEffect, useState } from 'react';
import api from '../api';
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); const [loading, setLoading] = useState(true);
  const refresh = async () => { try { const { data } = await api.get('/auth/me'); setUser(data.user); } catch { setUser(null); } finally { setLoading(false); } };
  useEffect(() => { refresh(); const fn = () => setUser(null); window.addEventListener('ucms:unauthorized', fn); return () => window.removeEventListener('ucms:unauthorized', fn); }, []);
  const login = async values => { const { data } = await api.post('/auth/login', values); setUser(data.user); return data; };
  const signup = async values => { const { data } = await api.post('/auth/signup', values); setUser(data.user); return data; };
  const logout = async () => { try { await api.post('/auth/logout'); } finally { setUser(null); } };
  return <AuthContext.Provider value={{ user, loading, login, signup, logout, refresh }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
