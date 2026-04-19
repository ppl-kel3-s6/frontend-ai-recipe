import { useState, useEffect } from "react"; // Tambahkan useEffect

export default function Login({ setPage }) {
  const [email, setEmail] = useState(""); // State untuk email
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false); // State untuk checkbox
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // 1. Ambil data dari localStorage saat komponen pertama kali dimuat
  useEffect(() => {
    const savedEmail = localStorage.getItem("rememberedEmail");
    const savedPassword = localStorage.getItem("rememberedPassword");
    
    if (savedEmail && savedPassword) {
      setEmail(savedEmail);
      setPassword(savedPassword);
      setRememberMe(true);
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password.length < 8) {
      setError("Password harus minimal 8 karakter");
    } else {
      setError("");
      
      // 2. Logika penyimpanan: Jika dicentang simpan, jika tidak hapus
      if (rememberMe) {
        localStorage.setItem("rememberedEmail", email);
        localStorage.setItem("rememberedPassword", password);
      } else {
        localStorage.removeItem("rememberedEmail");
        localStorage.removeItem("rememberedPassword");
      }

   
    window.Swal.fire({
      title: 'Berhasil!',
      text: 'Selamat datang di AI Recipe Platform',
      icon: 'success',
      timer: 1500, // Alert akan hilang otomatis dalam 2 detik
      showConfirmButton: false, // Menghilangkan tombol OK
      allowOutsideClick: false
    }).then(() => {
      // Otomatis pindah ke halaman Pantry setelah timer habis
      setPage('pantry'); 
    });
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F4F1ED] font-['Source_Sans_3']">
      <div className="flex bg-white rounded-3xl shadow-2xl overflow-hidden max-w-4xl w-full m-4">
        
        {/* Sisi Kiri - Gambar */}
        <div className="hidden md:flex w-1/2 bg-[#E07A5F] items-center justify-center p-12">
          <div className="bg-[#F4F1ED] rounded-full p-8 w-80 h-80 flex items-center justify-center shadow-inner">
            <img 
              src="https://cdn-icons-png.flaticon.com/512/3448/3448163.png" 
              alt="Recipe Logo" 
              className="w-48 h-48 object-contain"
            />
          </div>
        </div>

        {/* Sisi Kanan - Form */}
        <div className="w-full md:w-1/2 p-8 md:p-12 bg-[#F4F1ED] flex flex-col justify-center text-left">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-['Playfair_Display'] font-bold text-[#2C2C2C] mb-2 text-center">
              Login Your Account
            </h2>
            <p className="text-[#2C2C2C] text-sm italic text-center">
              Search or Make Your Own Recipe
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {/* Input Email */}
            <div className="text-left">
              <label className="block text-xs text-gray-400 mb-1 ml-4">Email</label>
              <input
                type="email"
                placeholder="Masukkan Email"
                className="w-full px-6 py-3 bg-white rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-[#F2CC8F] text-[#2C2C2C]"
                value={email} // Hubungkan ke state email
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {/* Input Password */}
            <div className="relative text-left">
              <label className="block text-xs text-gray-400 mb-1 ml-4">Password</label>
              <input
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
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  strokeWidth={1.5} 
                  stroke={showPassword ? "#E07A5F" : "#9CA3AF"} 
                  className="w-5 h-5 transition-colors duration-200"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  {!showPassword && (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18" />
                  )}
                </svg>
              </button>

              {error && <p className="text-red-500 text-[10px] mt-1 ml-4 font-bold">{error}</p>}
            </div>

            <div className="flex justify-between items-center px-2">
              <button 
                type="button"
                onClick={() => setPage('forgot')}
                className="text-xs text-blue-500 hover:underline italic"
              >
                Forgot Password?
              </button>
              
              {/* Checkbox Remember Me */}
              <div className="flex items-center space-x-2">
                <span className="text-[10px] text-gray-400">Remember sign in details</span>
                <input 
                  type="checkbox" 
                  checked={rememberMe} // Hubungkan ke state
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="accent-[#81B29A] w-4 h-4 cursor-pointer" 
                />
              </div>
            </div>

            <button type="submit" className="w-full bg-[#F2CC8F] text-[#2C2C2C] font-semibold py-3 rounded-2xl shadow-md hover:bg-[#e6c185] transition mt-4 text-sm">
              Login
            </button>

            <div className="relative flex py-2 items-center">
                <div className="flex-grow border-t border-gray-300"></div>
                <span className="flex-shrink mx-4 text-gray-400 text-xs font-bold uppercase">OR</span>
                <div className="flex-grow border-t border-gray-300"></div>
            </div>

            <button type="button" className="w-full bg-[#F2CC8F] text-[#2C2C2C] font-semibold py-3 rounded-2xl shadow-md hover:bg-[#e6c185] flex items-center justify-center gap-2 text-sm transition">
              <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-4 h-4" alt="google" />
              Continue with google
            </button>

            <p className="text-center text-xs text-gray-500 mt-4">
              Don't Have an account?{" "}
              <button 
                onClick={() => setPage('register')} 
                type="button"
                className="text-blue-500 font-bold hover:underline"
              >
                Sign up
              </button>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}