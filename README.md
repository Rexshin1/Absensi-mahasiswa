# 🎓 Sistem Absensi Digital (UNUGIRI Edition)

![Laravel](https://img.shields.io/badge/Laravel-11.x-FF2D20?style=for-the-badge&logo=laravel&logoColor=white)
![React](https://img.shields.io/badge/React-18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.0-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![MariaDB](https://img.shields.io/badge/MariaDB-11.x-003545?style=for-the-badge&logo=mariadb&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-Fast-646CFF?style=for-the-badge&logo=vite&logoColor=white)

**Sistem Absensi Mahasiswa Real-time** yang dibangun dengan arsitektur *Fullstack Modern*. Aplikasi ini dirancang untuk mempermudah pencatatan kehadiran mahasiswa Universitas Nahdlatul Ulama Sunan Giri (UNUGIRI) secara digital, cepat, dan terintegrasi langsung dengan database server.

---

## 📸 Tampilan Aplikasi (Screenshots)

| Halaman Input Absen | Riwayat Kehadiran |
| :---: | :---: |
| <img src="https://via.placeholder.com/400x300?text=Form+Input+Absen" alt="Input Absen" width="400"/> | <img src="https://via.placeholder.com/400x300?text=Tabel+Riwayat" alt="Riwayat" width="400"/> |

*(Catatan: Ganti link gambar di atas dengan link screenshot asli aplikasi Anda)*

---

## ✨ Fitur Unggulan

* **⚡ Instant Recording:** Pencatatan data mahasiswa ke database dalam hitungan milidetik.
* **🔄 Auto-Refresh History:** Tabel riwayat kehadiran diperbarui otomatis tanpa perlu refresh halaman.
* **📱 Responsive UI:** Tampilan antarmuka yang adaptif untuk Desktop, Tablet, dan Mobile (menggunakan Tailwind CSS).
* **🛡️ Secure API:** Komunikasi antara Frontend dan Backend dilindungi menggunakan standar REST API Laravel.
* **📂 Monorepo Structure:** Manajemen kode Backend dan Frontend dalam satu repositori yang terorganisir.

---

## 🛠️ Teknologi (Tech Stack)

Project ini dibangun menggunakan teknologi industri terkini:

### Backend (API)
| Teknologi | Versi | Fungsi |
| :--- | :--- | :--- |
| **Laravel** | 11.x | Framework utama untuk logic server dan API endpoints. |
| **MariaDB** | 11.x | Database Management System (DBMS) penyimpanan data. |
| **PHP** | 8.2+ | Bahasa pemrograman server-side. |

### Frontend (Client)
| Teknologi | Versi | Fungsi |
| :--- | :--- | :--- |
| **React.js** | 18 | Library JavaScript untuk membangun antarmuka pengguna. |
| **Vite** | 5.x | Build tool super cepat untuk pengembangan frontend. |
| **Tailwind CSS** | 3.4 | Framework CSS utility-first untuk styling modern. |
| **Axios** | 1.x | HTTP Client untuk menghubungkan React dengan Laravel. |
| **Lucide React** | Latest | Set ikon visual yang ringan dan konsisten. |

---

## 📂 Struktur Folder (Monorepo)

```bash
absensi-sekolah-dasar/
├── backend/     # 🧠 Logika Server (Laravel 11)
│   ├── app/
│   ├── database/
│   ├── routes/
│   └── ...
├── frontend/    # 🎨 Tampilan User (React + Vite)
│   ├── src/
│   ├── public/
│   └── ...
└── README.md    # 📄 Dokumentasi ini