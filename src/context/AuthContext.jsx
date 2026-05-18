import { createContext, useContext, useState, useEffect, useCallback } from "react";

// ─── Shape dari AuthContext ───────────────────────────────────────────────────
// user       : object | null  → data user yang sedang login
// token      : string | null  → JWT / session token
// isLoading  : bool           → sedang cek auth saat pertama load
// isAuthenticated : bool      → derived dari user !== null
// login()    : async fn       → proses login
// register() : async fn       → proses register
// logout()   : fn             → hapus session
// ─────────────────────────────────────────────────────────────────────────────

const AuthContext = createContext(null);

const TOKEN_KEY = "ai_recipe_token";
const USER_KEY  = "ai_recipe_user";

export function AuthProvider({ children }) {
  const [user, setUser]         = useState(null);
  const [token, setToken]       = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // ── Baca session dari localStorage saat pertama load ───────────────────────
  useEffect(() => {
    try {
      const savedToken = localStorage.getItem(TOKEN_KEY);
      const savedUser  = localStorage.getItem(USER_KEY);

      if (savedToken && savedUser) {
        setToken(savedToken);
        setUser(JSON.parse(savedUser));
      }
    } catch {
      // Data korup — bersihkan
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // ── Simpan session ke localStorage ────────────────────────────────────────
  const saveSession = useCallback((userData, tokenValue) => {
    localStorage.setItem(TOKEN_KEY, tokenValue);
    localStorage.setItem(USER_KEY, JSON.stringify(userData));
    setToken(tokenValue);
    setUser(userData);
  }, []);

  // ── Hapus session dari localStorage ───────────────────────────────────────
  const clearSession = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    // Bersihkan "remember me" lama juga
    localStorage.removeItem("rememberedEmail");
    localStorage.removeItem("rememberedPassword");
    setToken(null);
    setUser(null);
  }, []);

  // ── Login ──────────────────────────────────────────────────────────────────
  // Saat ini simulasi — ganti dengan API call nyata nanti (lihat services/api.js)
  const login = useCallback(async ({ email, password, rememberMe = false }) => {
    // TODO: ganti dengan → await api.post("/auth/login", { email, password })
    // Simulasi response dari server
    const fakeToken = "fake-jwt-token-" + Date.now();
    const fakeUser  = {
      id    : 1,
      name  : "User",
      email : email,
      avatar: null,
    };

    if (rememberMe) {
      // Simpan credential untuk auto-fill (bukan untuk auth sesungguhnya)
      localStorage.setItem("rememberedEmail",    email);
      localStorage.setItem("rememberedPassword", password);
    } else {
      localStorage.removeItem("rememberedEmail");
      localStorage.removeItem("rememberedPassword");
    }

    saveSession(fakeUser, fakeToken);
    return fakeUser;
  }, [saveSession]);

  // ── Register ───────────────────────────────────────────────────────────────
  const register = useCallback(async ({ name, email, password }) => {
    // TODO: ganti dengan → await api.post("/auth/register", { name, email, password })
    const fakeToken = "fake-jwt-token-" + Date.now();
    const fakeUser  = {
      id    : Date.now(),
      name  : name,
      email : email,
      avatar: null,
    };

    saveSession(fakeUser, fakeToken);
    return fakeUser;
  }, [saveSession]);

  // ── Logout ─────────────────────────────────────────────────────────────────
  const logout = useCallback(() => {
    clearSession();
  }, [clearSession]);

  // ── Derived state ──────────────────────────────────────────────────────────
  const isAuthenticated = user !== null && token !== null;

  const value = {
    user,
    token,
    isLoading,
    isAuthenticated,
    login,
    register,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// ── Custom hook untuk pakai context ───────────────────────────────────────────
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth harus dipakai di dalam <AuthProvider>");
  }
  return context;
}

export default AuthContext;
