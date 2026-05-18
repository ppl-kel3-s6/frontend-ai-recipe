// Re-export useAuth dari AuthContext agar import path lebih pendek
// Contoh penggunaan:
//   import { useAuth } from "../hooks/useAuth";
//
// Ini adalah convenience re-export — logikanya tetap ada di AuthContext.jsx

export { useAuth } from "../context/AuthContext";
