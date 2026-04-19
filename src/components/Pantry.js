import { useState } from "react";

export default function Pantry({ setPage }) {
  const [selectedImage, setSelectedImage] = useState(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(URL.createObjectURL(file)); // Fitur Preview Image 
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F1ED] p-8 font-['Source_Sans_3']">
      <div className="max-w-4xl mx-auto">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-['Playfair_Display'] font-bold text-[#2C2C2C]">My Pantry</h1>
          <button 
            onClick={() => setPage('login')} 
            className="text-sm text-[#E07A5F] font-bold hover:underline"
          >
            Logout
          </button>
        </header>

        {/* Fitur Utama: Scan Gambar [cite: 6] */}
        <div className="bg-white rounded-3xl shadow-xl p-10 text-center border-2 border-dashed border-gray-300">
          <h2 className="text-xl font-semibold mb-4 text-[#2C2C2C]">Upload Bahan Makanan</h2>
          <p className="text-gray-500 mb-6 italic text-sm">Ambil foto isi dapurmu untuk deteksi bahan otomatis [cite: 24]</p>
          
          <div className="flex flex-col items-center justify-center">
            {selectedImage ? (
              <div className="mb-6">
                <img src={selectedImage} alt="Preview" className="w-64 h-64 object-cover rounded-2xl shadow-md mx-auto" />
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
                <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
              </label>
            )}
            
            {selectedImage && (
              <button className="bg-[#81B29A] hover:bg-[#6c9682] text-white font-bold py-3 px-12 rounded-2xl transition shadow-lg mt-4">
                Deteksi Bahan [cite: 12]
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}