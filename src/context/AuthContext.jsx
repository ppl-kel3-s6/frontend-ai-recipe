import { createContext, useContext, useState, useEffect, useCallback } from "react";
import authService from "../services/authService";

const AuthContext = createContext(null);

const TOKEN_KEY = "ai_recipe_token";
const USER_KEY  = "ai_recipe_user";

export function AuthProvider({ children }) {
  const [user, setUser]           = useState(null);
  const [token, setToken]         = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Restore session dari localStorage saat pertama load
  useEffect(() => {
    try {
      const savedToken = localStorage.getItem(TOKEN_KEY);
      const savedUser  = localStorage.getItem(USER_KEY);
      if (savedToken && savedUser) {
        setToken(savedToken);
        setUser(JSON.parse(savedUser));
      }
    } catch {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const saveSession = useCallback((userData, tokenValue) => {
    localStorage.setItem(TOKEN_KEY, tokenValue);
    localStorage.setItem(USER_KEY, JSON.stringify(userData));
    setToken(tokenValue);
    setUser(userData);
  }, []);

  const clearSession = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem("rememberedEmail");
    localStorage.removeItem("rememberedPassword");
    setToken(null);
    setUser(null);
  }, []);

  /**
   * Login — memanggil POST /auth/login
   * Backend mengembalikan { message, session: { access_token, user, ... } }
   */
  const login = useCallback(async ({ email, password, rememberMe = false }) => {
    const data = await authService.login({ email, password });
    const { session } = data;

    // Normalise user object dari Supabase session
    const userData = {
      id    : session.user.id,
      email : session.user.email,
      name  : session.user.user_metadata?.fullname
              || session.user.email?.split("@")[0]
              || "User",
      avatar: session.user.user_metadata?.avatar_url || null,
    };

    if (rememberMe) {
      localStorage.setItem("rememberedEmail",    email);
      localStorage.setItem("rememberedPassword", password);
    } else {
      localStorage.removeItem("rememberedEmail");
      localStorage.removeItem("rememberedPassword");
    }

    saveSession(userData, session.access_token);
    return userData;
  }, [saveSession]);

  /**
   * Register — memanggil POST /auth/register
   * Backend TIDAK mengembalikan session (hanya { message, user })
   * → User harus login secara terpisah (atau verifikasi email dulu)
   */
  const register = useCallback(async ({ name, email, password }) => {
    const data = await authService.register({
      email,
      password,
      fullname: name,
    });
    // Tidak saveSession karena backend tidak mengembalikan token
    return data; // { message, user }
  }, []);

  /**
   * Login dengan Google — redirect ke URL OAuth dari backend
   * Backend mengembalikan { url } lalu frontend redirect ke sana
   */
  const loginWithGoogle = useCallback(async () => {
    const data = await authService.loginWithGoogle();
    window.location.href = data.url;
  }, []);

  /**
   * Logout — hapus session lokal (tidak perlu hit backend, JWT stateless)
   */
  const logout = useCallback(() => {
    clearSession();
  }, [clearSession]);

  const isAuthenticated = user !== null && token !== null;

  return (
    <AuthContext.Provider value={{
      user, token, isLoading, isAuthenticated,
      login, register, loginWithGoogle, logout,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth harus dipakai di dalam <AuthProvider>");
  return context;
}

export default AuthContext;
