import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import AuthLayout from "../../layouts/AuthLayout";

export default function RegisterPage() {
  const { register, loginWithGoogle } = useAuth();
  const navigate      = useNavigate();

  const [formData, setFormData] = useState({
    name           : "",
    email          : "",
    password       : "",
    confirmPassword: "",
  });
  const [error, setError]       = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword]               = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.password.length < 8) {
      setError("Password harus minimal 8 karakter");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Konfirmasi password tidak cocok");
      return;
    }

    setIsSubmitting(true);
    try {
      await register({
        name    : formData.name,
        email   : formData.email,
        password: formData.password,
      });

      window.Swal.fire({
        title             : "Registrasi Berhasil!",
        text              : "Akun Anda telah dibuat. Silakan cek email untuk verifikasi.",
        icon              : "success",
        timer             : 2000,
        showConfirmButton : false,
      }).then(() => navigate("/login"));
    } catch (err) {
      setError(err.message || "Registrasi gagal. Silakan coba lagi.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout>
      {/* Header */}
      <div className="text-center mb-6">
        <h2 className="text-3xl font-['Playfair_Display'] font-bold text-[#2C2C2C] mb-1">
          Create Your Account
        </h2>
        <p className="text-[#2C2C2C] text-xs italic">
          For All Your Culinary Needs
        </p>
      </div>

      <form onSubmit={handleRegister} className="space-y-3">
        {/* Name */}
        <div>
          <label className="block text-[10px] text-gray-400 mb-1 ml-4 uppercase tracking-wider">
            Name
          </label>
          <input
            id="register-name"
            type="text"
            name="name"
            placeholder="Masukkan Nama Anda"
            className="w-full px-5 py-2.5 bg-white rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-[#F2CC8F] text-[#2C2C2C] text-sm"
            onChange={handleChange}
            required
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-[10px] text-gray-400 mb-1 ml-4 uppercase tracking-wider">
            Email
          </label>
          <input
            id="register-email"
            type="email"
            name="email"
            placeholder="Masukkan Email Anda"
            className="w-full px-5 py-2.5 bg-white rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-[#F2CC8F] text-[#2C2C2C] text-sm"
            onChange={handleChange}
            required
          />
        </div>

        {/* Password */}
        <div className="relative">
          <label className="block text-[10px] text-gray-400 mb-1 ml-4 uppercase tracking-wider">
            Password
          </label>
          <input
            id="register-password"
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Masukkan Password"
            className="w-full px-5 pr-12 py-2.5 bg-white rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-[#F2CC8F] text-[#2C2C2C] text-sm"
            onChange={handleChange}
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-[32px] transition-opacity hover:opacity-70"
          >
            <EyeIcon visible={showPassword} />
          </button>
        </div>

        {/* Confirm Password */}
        <div className="relative">
          <label className="block text-[10px] text-gray-400 mb-1 ml-4 uppercase tracking-wider">
            Confirm Password
          </label>
          <input
            id="register-confirm-password"
            type={showConfirmPassword ? "text" : "password"}
            name="confirmPassword"
            placeholder="Masukkan Kembali Password"
            className="w-full px-5 pr-12 py-2.5 bg-white rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-[#F2CC8F] text-[#2C2C2C] text-sm"
            onChange={handleChange}
            required
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-4 top-[32px] transition-opacity hover:opacity-70"
          >
            <EyeIcon visible={showConfirmPassword} />
          </button>
          {error && (
            <p className="text-red-500 text-[10px] mt-1 ml-4 font-bold">{error}</p>
          )}
        </div>

        {/* Submit */}
        <button
          id="register-submit"
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-[#F2CC8F] text-[#2C2C2C] font-semibold py-3 rounded-2xl shadow-md hover:bg-[#e6c185] transition duration-300 mt-4 text-sm disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Creating account..." : "Create Account"}
        </button>

        {/* Divider */}
        <div className="relative flex py-2 items-center">
          <div className="flex-grow border-t border-gray-300" />
          <span className="flex-shrink mx-4 text-gray-400 text-[10px] font-bold uppercase">OR</span>
          <div className="flex-grow border-t border-gray-300" />
        </div>

        {/* Google */}
        <button
          type="button"
          onClick={loginWithGoogle}
          className="w-full bg-[#F2CC8F] text-[#2C2C2C] font-semibold py-3 rounded-2xl shadow-md hover:bg-[#e6c185] transition duration-300 flex items-center justify-center gap-2 text-sm"
        >
          <img
            src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
            className="w-4 h-4"
            alt="google"
          />
          Sign up with Google
        </button>

        <p className="text-center text-[11px] text-gray-500 mt-4">
          Have an account?{" "}
          <Link to="/login" className="text-blue-600 font-bold hover:underline">
            Log In
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}

// ── Ikon mata ─────────────────────────────────────────────────────────────────
function EyeIcon({ visible }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke={visible ? "#E07A5F" : "#9CA3AF"}
      className="w-5 h-5"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      {!visible && <path strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18" />}
    </svg>
  );
}
