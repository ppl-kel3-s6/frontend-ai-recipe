const BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:8000/api";

function getToken() {
  return localStorage.getItem("ai_recipe_token");
}

function buildHeaders(withAuth = true, customToken = null) {
  const headers = { "Content-Type": "application/json" };
  if (withAuth) {
    const token = customToken || getToken();
    if (token) headers["Authorization"] = `Bearer ${token}`;
  }
  return headers;
}

async function handleResponse(response) {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = data.error || data.message || `HTTP Error ${response.status}`;
    const err = new Error(message);
    err.status = response.status;
    err.data   = data;
    throw err;
  }
  return data;
}

// Wrapper untuk tangkap network error (CORS, server mati, dll)
async function safeFetch(fetchFn) {
  try {
    return await fetchFn();
  } catch (err) {
    if (err.status) throw err; // sudah di-handle oleh handleResponse
    // TypeError: Failed to fetch → CORS atau server tidak bisa diakses
    const netErr = new Error(
      "Tidak dapat terhubung ke server. Pastikan backend berjalan dan CORS sudah dikonfigurasi."
    );
    netErr.isNetworkError = true;
    netErr.original = err.message;
    throw netErr;
  }
}

const api = {
  get: (endpoint, withAuth = true) =>
    safeFetch(() =>
      fetch(`${BASE_URL}${endpoint}`, {
        method : "GET",
        headers: buildHeaders(withAuth),
      }).then(handleResponse)
    ),

  post: (endpoint, body, withAuth = false, customToken = null) =>
    safeFetch(() =>
      fetch(`${BASE_URL}${endpoint}`, {
        method : "POST",
        headers: buildHeaders(withAuth, customToken),
        body   : JSON.stringify(body),
      }).then(handleResponse)
    ),

  put: (endpoint, body, withAuth = true) =>
    safeFetch(() =>
      fetch(`${BASE_URL}${endpoint}`, {
        method : "PUT",
        headers: buildHeaders(withAuth),
        body   : JSON.stringify(body),
      }).then(handleResponse)
    ),

  patch: (endpoint, body, withAuth = true, customToken = null) =>
    safeFetch(() =>
      fetch(`${BASE_URL}${endpoint}`, {
        method : "PATCH",
        headers: buildHeaders(withAuth, customToken),
        body   : JSON.stringify(body),
      }).then(handleResponse)
    ),

  delete: (endpoint, withAuth = true) =>
    safeFetch(() =>
      fetch(`${BASE_URL}${endpoint}`, {
        method : "DELETE",
        headers: buildHeaders(withAuth),
      }).then(handleResponse)
    ),
};

export default api;
