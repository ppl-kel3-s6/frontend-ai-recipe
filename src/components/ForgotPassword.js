import { useState } from "react";

export default function ForgotPassword({ setPage }) {
  const [email, setEmail] = useState("");

  const handleReset = (e) => {
    e.preventDefault();
    
    // Logika pengiriman email (simulasi)
    window.Swal.fire({
      title: 'Email Terkirim!',
      text: `Instruksi reset password telah dikirim ke ${email}`,
      icon: 'success',
      confirmButtonColor: '#E07A5F'
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F4F1ED] font-['Source_Sans_3']">
      <div className="flex bg-white rounded-3xl shadow-2xl overflow-hidden max-w-4xl w-full m-4">
        
        {/* Sisi Kiri - Gambar (Sama dengan Login) */}
        <div className="hidden md:flex w-1/2 bg-[#E07A5F] items-center justify-center p-12">
          <div className="bg-[#F4F1ED] rounded-full p-8 w-80 h-80 flex items-center justify-center shadow-inner">
            <img 
              src="https://cdn-icons-png.flaticon.com/512/3448/3448163.png" 
              alt="Recipe Logo" 
              className="w-48 h-48 object-contain"
            />
          </div>
        </div>

        {/* Sisi Kanan - Form Forgot Password */}
        <div className="w-full md:w-1/2 p-8 md:p-12 bg-[#F4F1ED] flex flex-col justify-center text-left">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-['Playfair_Display'] font-bold text-[#2C2C2C] mb-4 text-center">
              Forgot Password
            </h2>
            <p className="text-[#2C2C2C] text-xs font-semibold mb-2">
              Email to send reset instructions to
            </p>
          </div>

          <form onSubmit={handleReset} className="space-y-6">
            <div className="text-left">
              <label className="block text-[10px] text-gray-400 mb-1 ml-4 uppercase tracking-wider">Email</label>
              <input
                type="email"
                placeholder="Masukkan Email"
                className="w-full px-6 py-3 bg-white rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-[#F2CC8F] text-[#2C2C2C] text-sm"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <button 
              type="submit" 
              className="w-full bg-[#F2CC8F] text-[#2C2C2C] font-semibold py-3 rounded-2xl shadow-md hover:bg-[#e6c185] transition text-sm"
            >
              Send
            </button>

            <p className="text-center text-[11px] text-gray-500 mt-6">
              Back to{" "}
              <button 
                onClick={() => setPage('login')} 
                type="button"
                className="text-blue-500 font-bold hover:underline"
              >
                Log in
              </button>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}