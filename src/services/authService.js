import api from "./api";

/**
 * authService — wrapper untuk semua endpoint auth di backend.
 *
 * Endpoint backend (Express + Supabase):
 *   POST /auth/register        → { message, user }
 *   POST /auth/login           → { message, session }
 *   POST /auth/google          → { url }
 *   POST /auth/forgot-password → { message }
 *   PATCH /auth/update-password → { message }  ← pakai recovery token dari email
 */
const authService = {
  /**
   * Login dengan email & password.
   * @returns {{ message: string, session: { access_token, refresh_token, user, ... } }}
   */
  login: ({ email, password }) =>
    api.post("/auth/login", { email, password }),

  /**
   * Registrasi user baru.
   * Backend menyimpan fullname ke tabel users terpisah dari Supabase auth.
   * @returns {{ message: string, user: object }}
   */
  register: ({ email, password, fullname }) =>
    api.post("/auth/register", { email, password, fullname }),

  /**
   * Mulai flow OAuth Google.
   * @returns {{ url: string }} — redirect user ke URL ini
   */
  loginWithGoogle: () =>
    api.get("/auth/google", false),

  /**
   * Kirim email reset password.
   * Backend menggunakan redirectTo: http://localhost:3000/reset-password
   * @returns {{ message: string }}
   */
  forgotPassword: ({ email }) =>
    api.post("/auth/forgot-password", { email }),

  /**
   * Update password dengan recovery token dari URL hash email.
   * Recovery token dikirim sebagai Authorization: Bearer {recoveryToken}
   * @returns {{ message: string }}
   */
  updatePassword: ({ password, recoveryToken }) =>
    api.post("/auth/update-password", { password }, true, recoveryToken),
  /**
   * Sync user profile dengan database lokal (table users).
   * Middleware backend akan meng-insert user jika belum ada.
   * @returns {{ user_id: string, email: string }}
   */
  syncUser: () =>
    api.get("/user/me"),
};

export default authService;
