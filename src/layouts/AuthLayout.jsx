import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

/**
 * AuthLayout — wrapper untuk semua halaman autentikasi (Login, Register, ForgotPassword).
 *
 * Fungsi:
 * - Redirect ke /pantry jika user sudah login
 * - Menyediakan split-screen layout (kiri: ilustrasi, kanan: form)
 */
export default function AuthLayout({ children }) {
  const { isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();

  // Redirect kalau sudah login
  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      navigate("/pantry", { replace: true });
    }
  }, [isAuthenticated, isLoading, navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F4F1ED] font-['Source_Sans_3']">
      <div className="flex bg-white rounded-3xl shadow-2xl overflow-hidden max-w-4xl w-full m-4">

        {/* Sisi Kiri — Ilustrasi (tersembunyi di mobile) */}
        <div className="hidden md:flex w-1/2 bg-[#E07A5F] items-center justify-center p-12">
          <div className="bg-[#F4F1ED] rounded-full p-8 w-80 h-80 flex items-center justify-center shadow-inner">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3448/3448163.png"
              alt="AI Recipe Illustration"
              className="w-48 h-48 object-contain"
            />
          </div>
        </div>

        {/* Sisi Kanan — Konten form dari children */}
        <div className="w-full md:w-1/2 p-8 md:p-12 bg-[#F4F1ED] flex flex-col justify-center text-left">
          {children}
        </div>

      </div>
    </div>
  );
}
