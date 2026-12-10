import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { api } from './api';

const Ctx = createContext(null);
export const useAuth = () => useContext(Ctx);

/** Full-screen branded loading screen shown during auth check */
function AppLoader({ slow }) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-5 bg-gradient-to-b from-sky-50 via-white to-slate-50 px-6 dark:from-[#0c192c] dark:via-gray-950 dark:to-black">
      <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-tr from-blue-600 to-sky-400 text-3xl font-extrabold text-white shadow-xl shadow-blue-500/30 select-none animate-pulse">
        P
      </div>
      <div className="text-center">
        <div className="flex items-center justify-center gap-2">
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">Prepo</h1>
          <span className="rounded-full bg-sky-500/10 px-2.5 py-0.5 text-[11px] font-bold text-sky-600 dark:bg-sky-500/20 dark:text-sky-300">
            CSE 2027
          </span>
        </div>
        <p className="mt-1 text-xs font-semibold text-blue-600 dark:text-sky-400">
          Prepared by Avneesh
        </p>
      </div>
      {/* Smooth progress bar */}
      <div className="h-1.5 w-52 overflow-hidden rounded-full bg-slate-200 dark:bg-gray-800">
        <div className="h-full w-1/2 animate-[pulse_1.2s_ease-in-out_infinite] rounded-full bg-gradient-to-r from-blue-600 via-sky-400 to-indigo-500" />
      </div>
      {slow ? (
        <div className="max-w-xs rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-2.5 text-center text-xs text-amber-800 dark:border-amber-900/40 dark:bg-amber-950/30 dark:text-amber-300">
          <p className="font-semibold">Waking up the server (cold start)…</p>
          <p className="mt-0.5 text-[11px] opacity-80">Usually ready in 10–20 seconds. Thanks for your patience!</p>
        </div>
      ) : (
        <p className="max-w-xs text-center text-xs text-slate-500 dark:text-gray-400">
          Preparing your personalized placement dashboard, mocks &amp; practice tracks…
        </p>
      )}
    </div>
  );
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [slowLoad, setSlowLoad] = useState(false);

  useEffect(() => {
    // After 5s, show "backend waking up" message
    const slowTimer = setTimeout(() => setSlowLoad(true), 5000);
    api
      .get('/auth/me')
      .then((r) => setUser(r.user))
      .catch(() => {
        if (typeof localStorage !== 'undefined') localStorage.removeItem('pp_token');
        setUser(null);
      })
      .finally(() => {
        clearTimeout(slowTimer);
        setSlowLoad(false);
        setLoading(false);
      });
    return () => clearTimeout(slowTimer);
  }, []);

  const login = useCallback(async (email, password) => {
    const r = await api.post('/auth/login', { email, password });
    if (r.token && typeof localStorage !== 'undefined') localStorage.setItem('pp_token', r.token);
    setUser(r.user);
  }, []);

  const register = useCallback(async (body) => {
    const r = await api.post('/auth/register', body);
    if (r.token && typeof localStorage !== 'undefined') localStorage.setItem('pp_token', r.token);
    setUser(r.user);
  }, []);

  const logout = useCallback(async () => {
    try { await api.post('/auth/logout'); } catch {}
    if (typeof localStorage !== 'undefined') localStorage.removeItem('pp_token');
    setUser(null);
  }, []);

  if (loading) return <AppLoader slow={slowLoad} />;

  return (
    <Ctx.Provider value={{ user, setUser, loading, login, register, logout }}>
      {children}
    </Ctx.Provider>
  );
}

export function Protected({ children }) {
  const { user } = useAuth();
  const loc = useLocation();
  if (!user) return <Navigate to="/login" replace state={{ from: loc.pathname }} />;
  return children;
}
