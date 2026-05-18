import { useState } from "react";
import { Link } from "react-router-dom";
import AuthLayout from "../../layouts/AuthLayout";
import authService from "../../services/authService";

export default function ForgotPasswordPage() {
  const [email, setEmail]               = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sent, setSent]                 = useState(false);
  const [error, setError]               = useState("");

  const handleReset = async (e) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      await authService.forgotPassword({ email });
      setSent(true);
      window.Swal.fire({
        title              : "Email Terkirim!",
        text               : `Instruksi reset password telah dikirim ke ${email}`,
        icon               : "success",
        confirmButtonColor : "#E07A5F",
      });
    } catch (err) {
      setError(err.message || "Gagal mengirim email. Silakan coba lagi.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout>
      <div className="text-center mb-8">
        <h2 className="text-3xl font-['Playfair_Display'] font-bold text-[#2C2C2C] mb-4">
          Forgot Password
        </h2>
        <p className="text-[#2C2C2C] text-xs font-semibold mb-2">
          Email to send reset instructions to
        </p>
      </div>

      <form onSubmit={handleReset} className="space-y-6">
        <div className="text-left">
          <label className="block text-[10px] text-gray-400 mb-1 ml-4 uppercase tracking-wider">
            Email
          </label>
          <input
            id="forgot-email"
            type="email"
            placeholder="Masukkan Email"
            className="w-full px-6 py-3 bg-white rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-[#F2CC8F] text-[#2C2C2C] text-sm"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={sent}
          />
          {error && <p className="text-red-500 text-[10px] mt-1 ml-4 font-bold">{error}</p>}
        </div>

        <button
          id="forgot-submit"
          type="submit"
          disabled={isSubmitting || sent}
          className="w-full bg-[#F2CC8F] text-[#2C2C2C] font-semibold py-3 rounded-2xl shadow-md hover:bg-[#e6c185] transition text-sm disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Mengirim..." : sent ? "Email Terkirim ✓" : "Send"}
        </button>

        <p className="text-center text-[11px] text-gray-500 mt-6">
          Back to{" "}
          <Link to="/login" className="text-blue-500 font-bold hover:underline">
            Log in
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
