import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import AuthLayout from "../../layouts/AuthLayout";

export default function LoginPage() {
  const { login, loginWithGoogle } = useAuth();
  const navigate  = useNavigate();

  const [email, setEmail]           = useState("");
  const [password, setPassword]     = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError]           = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Auto-fill dari "remember me" sebelumnya
  useEffect(() => {
    const savedEmail    = localStorage.getItem("rememberedEmail");
    const savedPassword = localStorage.getItem("rememberedPassword");
    if (savedEmail && savedPassword) {
      setEmail(savedEmail);
      setPassword(savedPassword);
      setRememberMe(true);
    }
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("Password harus minimal 8 karakter");
      return;
    }

    setIsSubmitting(true);
    try {
      await login({ email, password, rememberMe });

      window.Swal.fire({
        title             : "Berhasil!",
        text              : "Selamat datang di AI Recipe Platform",
        icon              : "success",
        timer             : 1500,
        showConfirmButton : false,
        allowOutsideClick : false,
      }).then(() => navigate("/pantry"));
    } catch (err) {
      setError(err.message || "Login gagal. Silakan coba lagi.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout>
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-['Playfair_Display'] font-bold text-[#2C2C2C] mb-2">
          Login Your Account
        </h2>
        <p className="text-[#2C2C2C] text-sm italic">
          Search or Make Your Own Recipe
        </p>
      </div>

      <form onSubmit={handleLogin} className="space-y-4">
        {/* Email */}
        <div className="text-left">
          <label className="block text-xs text-gray-400 mb-1 ml-4">Email</label>
          <input
            id="login-email"
            type="email"
            placeholder="Masukkan Email"
            className="w-full px-6 py-3 bg-white rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-[#F2CC8F] text-[#2C2C2C]"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        {/* Password */}
        <div className="relative text-left">
          <label className="block text-xs text-gray-400 mb-1 ml-4">Password</label>
          <input
            id="login-password"
            type={showPassword ? "text" : "password"}
            placeholder="Masukkan Password"
            className="w-full px-6 pr-12 py-3 bg-white rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-[#F2CC8F] text-[#2C2C2C]"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-[36px] transition-opacity hover:opacity-70 focus:outline-none"
          >
            <EyeIcon visible={showPassword} />
          </button>
          {error && <p className="text-red-500 text-[10px] mt-1 ml-4 font-bold">{error}</p>}
        </div>

        {/* Remember Me & Forgot Password */}
        <div className="flex justify-between items-center px-2">
          <Link
            to="/forgot-password"
            className="text-xs text-blue-500 hover:underline italic"
          >
            Forgot Password?
          </Link>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] text-gray-400">Remember sign in details</span>
            <input
              id="login-remember"
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="accent-[#81B29A] w-4 h-4 cursor-pointer"
            />
          </div>
        </div>

        {/* Submit */}
        <button
          id="login-submit"
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-[#F2CC8F] text-[#2C2C2C] font-semibold py-3 rounded-2xl shadow-md hover:bg-[#e6c185] transition mt-4 text-sm disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Logging in..." : "Login"}
        </button>

        {/* Divider */}
        <div className="relative flex py-2 items-center">
          <div className="flex-grow border-t border-gray-300" />
          <span className="flex-shrink mx-4 text-gray-400 text-xs font-bold uppercase">OR</span>
          <div className="flex-grow border-t border-gray-300" />
        </div>

        {/* Google */}
        <button
          type="button"
          onClick={loginWithGoogle}
          className="w-full bg-[#F2CC8F] text-[#2C2C2C] font-semibold py-3 rounded-2xl shadow-md hover:bg-[#e6c185] flex items-center justify-center gap-2 text-sm transition"
        >
          <img
            src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
            className="w-4 h-4"
            alt="google"
          />
          Continue with Google
        </button>

        <p className="text-center text-xs text-gray-500 mt-4">
          Don&apos;t have an account?{" "}
          <Link to="/register" className="text-blue-500 font-bold hover:underline">
            Sign up
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}

// ── Ikon mata (show/hide password) ────────────────────────────────────────────
function EyeIcon({ visible }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke={visible ? "#E07A5F" : "#9CA3AF"}
      className="w-5 h-5 transition-colors duration-200"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      {!visible && <path strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18" />}
    </svg>
  );
}
