// ─── Base API Configuration ───────────────────────────────────────────────────
// Saat ini pakai native fetch. Jika nanti ingin pakai axios, install dulu:
//   npm install axios
// lalu ganti implementasi di bawah.
// ─────────────────────────────────────────────────────────────────────────────

const BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:8000/api";

// ── Helper: ambil token dari localStorage ─────────────────────────────────────
function getToken() {
  return localStorage.getItem("ai_recipe_token");
}

// ── Helper: build headers ──────────────────────────────────────────────────────
function buildHeaders(withAuth = true) {
  const headers = { "Content-Type": "application/json" };
  if (withAuth) {
    const token = getToken();
    if (token) headers["Authorization"] = `Bearer ${token}`;
  }
  return headers;
}

// ── Helper: handle response ────────────────────────────────────────────────────
async function handleResponse(response) {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.message || `HTTP Error ${response.status}`);
    error.status = response.status;
    error.data   = data;
    throw error;
  }
  return data;
}

// ── API object ─────────────────────────────────────────────────────────────────
const api = {
  get: (endpoint, withAuth = true) =>
    fetch(`${BASE_URL}${endpoint}`, {
      method : "GET",
      headers: buildHeaders(withAuth),
    }).then(handleResponse),

  post: (endpoint, body, withAuth = false) =>
    fetch(`${BASE_URL}${endpoint}`, {
      method : "POST",
      headers: buildHeaders(withAuth),
      body   : JSON.stringify(body),
    }).then(handleResponse),

  put: (endpoint, body, withAuth = true) =>
    fetch(`${BASE_URL}${endpoint}`, {
      method : "PUT",
      headers: buildHeaders(withAuth),
      body   : JSON.stringify(body),
    }).then(handleResponse),

  delete: (endpoint, withAuth = true) =>
    fetch(`${BASE_URL}${endpoint}`, {
      method : "DELETE",
      headers: buildHeaders(withAuth),
    }).then(handleResponse),
};

export default api;

// ── Auth endpoints (contoh pemakaian) ─────────────────────────────────────────
// Uncomment dan gunakan di AuthContext ketika backend sudah siap:
//
// export const authService = {
//   login    : (data) => api.post("/auth/login",    data),
//   register : (data) => api.post("/auth/register", data),
//   logout   : ()     => api.post("/auth/logout",   {}, true),
//   getMe    : ()     => api.get("/auth/me"),
// };
