import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

/**
 * ProtectedRoute sederhana — jika tidak login, redirect ke /login.
 * Komponen ini dibuat inline agar PantryPage bisa self-contained.
 * Nanti bisa dipindah ke src/components/ProtectedRoute.jsx.
 */
function RequireAuth({ children }) {
  const { isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate("/login", { replace: true });
    }
  }, [isAuthenticated, isLoading, navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F4F1ED]">
        <div className="w-8 h-8 border-4 border-[#E07A5F] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return isAuthenticated ? children : null;
}

// ─────────────────────────────────────────────────────────────────────────────

export default function PantryPage() {
  const { user, logout } = useAuth();
  const navigate          = useNavigate();
  const [selectedImage, setSelectedImage] = useState(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) setSelectedImage(URL.createObjectURL(file));
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <RequireAuth>
      <div className="min-h-screen bg-[#F4F1ED] p-8 font-['Source_Sans_3']">
        <div className="max-w-4xl mx-auto">
          <header className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-['Playfair_Display'] font-bold text-[#2C2C2C]">
                My Pantry
              </h1>
              {user && (
                <p className="text-xs text-gray-500 mt-1">
                  Halo, <span className="font-semibold text-[#E07A5F]">{user.name}</span>!
                </p>
              )}
            </div>
            <button
              id="logout-btn"
              onClick={handleLogout}
              className="text-sm text-[#E07A5F] font-bold hover:underline"
            >
              Logout
            </button>
          </header>
          <div>
            <p className="text-4xl text-gray-500 mt-1">
              DASHBOARD PANTRY
            </p>
          </div>
        </div>
      </div>
    </RequireAuth>
  );
}
