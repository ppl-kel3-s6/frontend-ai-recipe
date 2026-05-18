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

          {/* Upload Section */}
          <div className="bg-white rounded-3xl shadow-xl p-10 text-center border-2 border-dashed border-gray-300">
            <h2 className="text-xl font-semibold mb-4 text-[#2C2C2C]">Upload Bahan Makanan</h2>
            <p className="text-gray-500 mb-6 italic text-sm">
              Ambil foto isi dapurmu untuk deteksi bahan otomatis
            </p>

            <div className="flex flex-col items-center justify-center">
              {selectedImage ? (
                <div className="mb-6">
                  <img
                    src={selectedImage}
                    alt="Preview"
                    className="w-64 h-64 object-cover rounded-2xl shadow-md mx-auto"
                  />
                  <button
                    onClick={() => setSelectedImage(null)}
                    className="mt-4 text-xs text-red-500 font-bold"
                  >
                    Hapus Gambar
                  </button>
                </div>
              ) : (
                <label className="cursor-pointer bg-[#F2CC8F] hover:bg-[#e6c185] text-[#2C2C2C] font-bold py-4 px-10 rounded-2xl transition shadow-md">
                  <span>Pilih Foto atau Kamera</span>
                  <input
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={handleImageUpload}
                  />
                </label>
              )}

              {selectedImage && (
                <button className="bg-[#81B29A] hover:bg-[#6c9682] text-white font-bold py-3 px-12 rounded-2xl transition shadow-lg mt-4">
                  Deteksi Bahan
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </RequireAuth>
  );
}
