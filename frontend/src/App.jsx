import { useState, useEffect } from 'react';
import { UserCheck, History } from 'lucide-react'; // Hapus 'School' karena kita ganti gambar
import axios from 'axios';

// --- IMPORT GAMBAR DARI FOLDER ASSETS ---
// Pastikan nama filenya SAMA PERSIS dengan yang ada di VS Code kamu
import logoKampus from './assets/icon.a0d4ae4.png'; 

function App() {
  const [nama, setNama] = useState("");
  const [loading, setLoading] = useState(false);
  const [dataAbsen, setDataAbsen] = useState([]);

  const ambilData = async () => {
    try {
      const res = await axios.get('http://127.0.0.1:8000/api/absen');
      setDataAbsen(res.data);
    } catch (err) {
      console.error("Gagal ambil data", err);
    }
  };

  useEffect(() => {
    ambilData();
  }, []);

  const handleAbsen = async (e) => {
    e.preventDefault();
    if (!nama) return alert("Isi nama dulu bro!");

    setLoading(true);
    try {
      const res = await axios.post('http://127.0.0.1:8000/api/absen', {
        nama: nama,
        lat: 0, lng: 0
      });
      alert("SUKSES: " + res.data.message);
      setNama(""); 
      ambilData();
    } catch (err) {
      alert("GAGAL: Server error.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center p-4 py-10">
      
      {/* KARTU ABSEN (ATAS) */}
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md mb-8">
        <div className="text-center mb-6">
          
          {/* --- LOGO KAMPUS --- */}
          <div className="flex justify-center mb-4">
            <img 
              src={logoKampus} 
              alt="Logo UNUGIRI"
              className="w-32 h-32 object-contain drop-shadow-md hover:scale-105 transition-transform" 
            />
          </div>
          {/* ------------------- */}

          <h1 className="text-2xl font-bold text-gray-800">Absensi Mahasiswa</h1>
          <p className="text-gray-500 text-sm">Universitas Nahdlatul Ulama Sunan Giri</p>
        </div>

        <form onSubmit={handleAbsen} className="space-y-4">
          <input 
            type="text" 
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            placeholder="Masukkan Nama Mahasiswa..."
            className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 outline-none transition-all"
          />
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-green-600 text-white py-3 rounded-xl font-bold hover:bg-green-700 transition flex justify-center gap-2 shadow-lg"
          >
            {loading ? "Menyimpan..." : <><UserCheck size={20}/> ABSEN SEKARANG</>}
          </button>
        </form>
      </div>

      {/* TABEL DAFTAR HADIR (BAWAH) */}
      <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-2xl">
        <div className="flex items-center gap-2 mb-4 border-b pb-2">
          <History className="text-gray-500"/>
          <h2 className="text-xl font-bold text-gray-700">Riwayat Kehadiran Hari Ini</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100 text-gray-600 text-sm uppercase">
                <th className="p-3 rounded-l-lg">Nama</th>
                <th className="p-3">Waktu</th>
                <th className="p-3 rounded-r-lg text-center">Status</th>
              </tr>
            </thead>
            <tbody className="text-gray-700 text-sm">
              {dataAbsen.length === 0 ? (
                <tr>
                  <td colSpan="3" className="p-4 text-center text-gray-400">Belum ada data absen.</td>
                </tr>
              ) : (
                dataAbsen.map((item, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50 transition">
                    <td className="p-3 font-medium capitalize">{item.nama_siswa}</td>
                    <td className="p-3 text-gray-500">
                      {new Date(item.created_at).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} WIB
                    </td>
                    <td className="p-3 text-center">
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

export default App;