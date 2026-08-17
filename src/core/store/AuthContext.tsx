import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { User } from '../types/models';
import { authService } from '../services/authService';
import type { LoginInput, RegisterInput } from '../services/authService';
import { loginDemo } from '../services/demo';
import { runMigrations } from '../services/migrate';

interface AuthContextValue {
  user: User | null;
  /** true أثناء تحميل الجلسة عند فتح التطبيق */
  initializing: boolean;
  login: (input: LoginInput) => Promise<void>;
  register: (input: RegisterInput) => Promise<void>;
  demo: () => Promise<void>;
  logout: () => Promise<void>;
  /** إعادة تحميل بيانات المستخدم بعد تغييرات خارجية (ترقية باقة، رصيد…) */
  refresh: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    let alive = true;
    runMigrations();
    authService.current().then((u) => {
      if (alive) {
        setUser(u);
        setInitializing(false);
      }
    });
    return () => {
      alive = false;
    };
  }, []);

  const login = useCallback(async (input: LoginInput) => {
    setUser(await authService.login(input));
  }, []);

  const register = useCallback(async (input: RegisterInput) => {
    setUser(await authService.register(input));
  }, []);

  const demo = useCallback(async () => {
    setUser(await loginDemo());
  }, []);

  const logout = useCallback(async () => {
    await authService.logout();
    setUser(null);
  }, []);

  const refresh = useCallback(async () => {
    setUser(await authService.current());
  }, []);

  const value = useMemo(
    () => ({ user, initializing, login, register, demo, logout, refresh }),
    [user, initializing, login, register, demo, logout, refresh],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
