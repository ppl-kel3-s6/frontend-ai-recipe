import { useState } from "react";

export default function Register({ setPage }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [error, setError] = useState("");
  
  // State untuk show/hide password (kita buat dua agar bisa kontrol masing-masing)
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = (e) => {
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

    // Pakai SweetAlert2 jika sudah pasang scriptnya di index.html
    window.Swal.fire({
      title: 'Registrasi Berhasil!',
      text: 'Akun Anda telah dibuat.',
      icon: 'success',
      timer: 1500, // Alert akan hilang otomatis dalam 2 detik
      showConfirmButton: false, // Menghilangkan tombol OK
    }).then(() => {
        // Otomatis pindah ke halaman Pantry setelah timer habis
        setPage('login'); 
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F4F1ED] font-['Source_Sans_3']">
      <div className="flex bg-white rounded-3xl shadow-2xl overflow-hidden max-w-4xl w-full m-4">
        
        {/* Sisi Kiri - Gambar */}
        <div className="hidden md:flex w-1/2 bg-[#E07A5F] items-center justify-center p-12">
          <div className="bg-[#F4F1ED] rounded-full p-8 w-72 h-72 flex items-center justify-center shadow-inner">
            <img 
              src="https://cdn-icons-png.flaticon.com/512/3448/3448163.png" 
              alt="Chef Illustration" 
              className="w-44 h-44 object-contain"
            />
          </div>
        </div>

        {/* Sisi Kanan - Form */}
        <div className="w-full md:w-1/2 p-8 md:p-10 bg-[#F4F1ED] flex flex-col justify-center text-left">
          <div className="text-center mb-6">
            <h2 className="text-3xl font-['Playfair_Display'] font-bold text-[#2C2C2C] mb-1 text-center">
              Create Your Account
            </h2>
            <p className="text-[#2C2C2C] text-xs italic text-center">
              For All Your Culinary Needs
            </p>
          </div>

          <form onSubmit={handleRegister} className="space-y-3">
            {/* Input Name */}
            <div>
              <label className="block text-[10px] text-gray-400 mb-1 ml-4 uppercase tracking-wider">Name</label>
              <input
                type="text"
                name="name"
                placeholder="Masukkan Nama Anda"
                className="w-full px-5 py-2.5 bg-white rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-[#F2CC8F] text-[#2C2C2C] text-sm"
                onChange={handleChange}
                required
              />
            </div>

            {/* Input Email */}
            <div>
              <label className="block text-[10px] text-gray-400 mb-1 ml-4 uppercase tracking-wider">Email</label>
              <input
                type="email"
                name="email"
                placeholder="Masukkan Email Anda"
                className="w-full px-5 py-2.5 bg-white rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-[#F2CC8F] text-[#2C2C2C] text-sm"
                onChange={handleChange}
                required
              />
            </div>

            {/* Input Password */}
            <div className="relative">
              <label className="block text-[10px] text-gray-400 mb-1 ml-4 uppercase tracking-wider">Password</label>
              <input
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
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke={showPassword ? "#E07A5F" : "#9CA3AF"} className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  {!showPassword && <path strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18" />}
                </svg>
              </button>
            </div>

            {/* Input Confirm Password */}
            <div className="relative">
              <label className="block text-[10px] text-gray-400 mb-1 ml-4 uppercase tracking-wider">Confirm Password</label>
              <input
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
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke={showConfirmPassword ? "#E07A5F" : "#9CA3AF"} className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  {!showConfirmPassword && <path strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18" />}
                </svg>
              </button>
              {error && <p className="text-red-500 text-[10px] mt-1 ml-4 font-bold">{error}</p>}
            </div>

            {/* Tombol Sign Up */}
            <button
              type="submit"
              className="w-full bg-[#F2CC8F] text-[#2C2C2C] font-semibold py-3 rounded-2xl shadow-md hover:bg-[#e6c185] transition duration-300 mt-4 text-sm"
            >
              Create Account
            </button>

            <div className="relative flex py-2 items-center">
                <div className="flex-grow border-t border-gray-300"></div>
                <span className="flex-shrink mx-4 text-gray-400 text-[10px] font-bold uppercase">OR</span>
                <div className="flex-grow border-t border-gray-300"></div>
            </div>

            {/* Tombol Google */}
            <button
              type="button"
              className="w-full bg-[#F2CC8F] text-[#2C2C2C] font-semibold py-3 rounded-2xl shadow-md hover:bg-[#e6c185] transition duration-300 flex items-center justify-center gap-2 text-sm"
            >
              <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-4 h-4" alt="google" />
              Sign up with google
            </button>

            <p className="text-center text-[11px] text-gray-500 mt-4">
              Have an account?{" "}
              {/* LINK KE LOGIN */}
              <button 
                type="button"
                onClick={() => setPage('login')} 
                className="text-blue-600 font-bold hover:underline"
              >
                Log In
              </button>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}