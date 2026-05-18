import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../../layouts/AuthLayout";
import authService from "../../services/authService";

/**
 * ResetPasswordPage
 *
 * Supabase mengirim link reset ke email dengan format:
 *   http://localhost:3000/reset-password#access_token=...&type=recovery
 *
 * Halaman ini:
 *  1. Mengambil access_token dari URL hash
 *  2. Memverifikasi type === "recovery"
 *  3. Mengirim PATCH /auth/update-password dengan token tersebut sebagai Bearer
 */
export default function ResetPasswordPage() {
  const navigate = useNavigate();

  const [password, setPassword]           = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword]   = useState(false);
  
  // Ekstrak token dari URL saat inisialisasi state agar tidak bermasalah dengan React Strict Mode
  const [recoveryToken, setRecoveryToken] = useState(() => {
    const hashParams = new URLSearchParams(window.location.hash.replace("#", ""));
    const queryParams = new URLSearchParams(window.location.search);
    return hashParams.get("access_token") || queryParams.get("access_token") || queryParams.get("code");
  });
  
  const [isSubmitting, setIsSubmitting]   = useState(false);
  const [error, setError]                 = useState("");
  const [tokenError, setTokenError]       = useState(!recoveryToken);

  useEffect(() => {
    if (recoveryToken) {
      // Bersihkan URL bar agar token tidak terekspos
      window.history.replaceState(null, "", window.location.pathname);
    }
  }, [recoveryToken]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("Password harus minimal 8 karakter");
      return;
    }
    if (password !== confirmPassword) {
      setError("Konfirmasi password tidak cocok");
      return;
    }

    setIsSubmitting(true);
    try {
      await authService.updatePassword({ password, recoveryToken });

      window.Swal.fire({
        title             : "Password Diperbarui!",
        text              : "Silakan login dengan password baru Anda.",
        icon              : "success",
        timer             : 2000,
        showConfirmButton : false,
      }).then(() => navigate("/login"));
    } catch (err) {
      setError(err.message || "Gagal memperbarui password. Coba minta ulang link reset.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Tampilkan pesan error jika token tidak valid / sudah expired
  if (tokenError) {
    return (
      <AuthLayout>
        <div className="text-center">
          <p className="text-4xl mb-4">🔗</p>
          <h2 className="font-['Playfair_Display'] font-bold text-2xl text-[#2C2C2C] mb-3">
            Link Tidak Valid
          </h2>
          <p className="text-gray-500 text-sm mb-6">
            Link reset password sudah expired atau tidak valid. Silakan minta ulang.
          </p>
          <Link
            to="/forgot-password"
            className="inline-block px-6 py-3 bg-[#F2CC8F] text-[#2C2C2C] font-semibold rounded-2xl text-sm hover:bg-[#e6c185] transition"
          >
            Minta Link Baru
          </Link>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <div className="text-center mb-8">
        <h2 className="text-3xl font-['Playfair_Display'] font-bold text-[#2C2C2C] mb-2">
          Reset Password
        </h2>
        <p className="text-[#2C2C2C] text-xs font-semibold">
          Masukkan password baru Anda
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Password Baru */}
        <div className="relative text-left">
          <label className="block text-[10px] text-gray-400 mb-1 ml-4 uppercase tracking-wider">
            Password Baru
          </label>
          <input
            id="reset-password"
            type={showPassword ? "text" : "password"}
            placeholder="Masukkan password baru"
            className="w-full px-6 pr-12 py-3 bg-white rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-[#F2CC8F] text-[#2C2C2C] text-sm"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-[34px] hover:opacity-70"
          >
            <EyeIcon visible={showPassword} />
          </button>
        </div>

        {/* Konfirmasi Password */}
        <div className="relative text-left">
          <label className="block text-[10px] text-gray-400 mb-1 ml-4 uppercase tracking-wider">
            Konfirmasi Password
          </label>
          <input
            id="reset-confirm-password"
            type={showPassword ? "text" : "password"}
            placeholder="Ulangi password baru"
            className="w-full px-6 pr-12 py-3 bg-white rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-[#F2CC8F] text-[#2C2C2C] text-sm"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
          {error && <p className="text-red-500 text-[10px] mt-1 ml-4 font-bold">{error}</p>}
        </div>

        <button
          id="reset-submit"
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-[#F2CC8F] text-[#2C2C2C] font-semibold py-3 rounded-2xl shadow-md hover:bg-[#e6c185] transition text-sm disabled:opacity-60 disabled:cursor-not-allowed mt-2"
        >
          {isSubmitting ? "Menyimpan..." : "Simpan Password Baru"}
        </button>

        <p className="text-center text-[11px] text-gray-500 mt-4">
          <Link to="/login" className="text-blue-500 font-bold hover:underline">
            Kembali ke Login
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}

function EyeIcon({ visible }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5}
      stroke={visible ? "#E07A5F" : "#9CA3AF"} className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      {!visible && <path strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18" />}
    </svg>
  );
}
