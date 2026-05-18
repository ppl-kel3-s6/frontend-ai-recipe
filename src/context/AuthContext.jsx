import { createContext, useContext, useState, useEffect, useCallback } from "react";
import authService from "../services/authService";

const AuthContext = createContext(null);

const TOKEN_KEY = "ai_recipe_token";
const USER_KEY  = "ai_recipe_user";

export function AuthProvider({ children }) {
  const [user, setUser]           = useState(null);
  const [token, setToken]         = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Restore session dari localStorage atau URL OAuth saat pertama load
  useEffect(() => {
    try {
      const hashParams = new URLSearchParams(window.location.hash.replace("#", ""));
      const accessToken = hashParams.get("access_token");
      const type = hashParams.get("type");

      // Jika ada token dari OAuth Google (bukan dari link recovery password)
      if (accessToken && type !== "recovery") {
        // Decode JWT payload (bagian ke-2 dari token) untuk mendapatkan data user
        const base64Url = accessToken.split('.')[1];
        let base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        
        // Tambahkan padding "=" jika perlu agar panjangnya kelipatan 4
        const pad = base64.length % 4;
        if (pad) {
          base64 += '='.repeat(4 - pad);
        }

        const jsonPayload = decodeURIComponent(window.atob(base64).split('').map(function(c) {
            return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        }).join(''));
        const payload = JSON.parse(jsonPayload);

        const userData = {
          id    : payload.sub,
          email : payload.email,
          name  : payload.user_metadata?.full_name 
                  || payload.user_metadata?.name 
                  || payload.email?.split("@")[0] 
                  || "User",
          avatar: payload.user_metadata?.avatar_url || payload.user_metadata?.picture || null,
        };

        localStorage.setItem(TOKEN_KEY, accessToken);
        localStorage.setItem(USER_KEY, JSON.stringify(userData));
        setToken(accessToken);
        setUser(userData);

        // Panggil backend untuk sinkronisasi (memicu verifyUser middleware agar insert ke tabel users)
        authService.syncUser().catch(console.error);

        // Bersihkan URL bar agar token tidak terekspos
        window.history.replaceState(null, "", window.location.pathname);
      } else {
        // Jika tidak ada di URL, coba ambil dari localStorage
        const savedToken = localStorage.getItem(TOKEN_KEY);
        const savedUser  = localStorage.getItem(USER_KEY);
        if (savedToken && savedUser) {
          setToken(savedToken);
          setUser(JSON.parse(savedUser));
        }
      }
    } catch (e) {
      console.error("Gagal memulihkan sesi:", e);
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
   * Backend mengembalikan { message, session: { access_token, user, ... }, profile }
   */
  const login = useCallback(async ({ email, password, rememberMe = false }) => {
    const data = await authService.login({ email, password });
    const { session, profile } = data;

    // Normalise user object dari Supabase session dan database profile
    const userData = {
      id    : session.user.id,
      email : session.user.email,
      name  : profile?.fullname
              || session.user.user_metadata?.fullname
              || session.user.email?.split("@")[0]
              || "User",
      avatar: profile?.image_url || session.user.user_metadata?.avatar_url || null,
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
