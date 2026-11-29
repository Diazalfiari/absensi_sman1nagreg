# Sistem Informasi Presensi Siswa SMAN 1 Nagreg (Frontend)

Aplikasi frontend untuk Sistem Informasi Presensi Siswa SMAN 1 Nagreg. Dibangun dengan **React 18**, **React Router**, dan **Tailwind CSS**. Frontend menyediakan halaman untuk Admin, Guru, dan Siswa, lalu berkomunikasi dengan backend REST API untuk autentikasi dan pengelolaan data. Antarmuka mendukung tampilan responsif dan tema terang/gelap.

---

## 📑 Daftar Isi

- [Fitur Utama](#-fitur-utama)
- [Peran Pengguna & Hak Akses](#-peran-pengguna--hak-akses)
- [Integrasi Backend](#-integrasi-backend)
- [Struktur Rute (Routing)](#-struktur-rute-routing)
- [Struktur Direktori Proyek](#-struktur-direktori-proyek)
- [Teknologi yang Digunakan](#-teknologi-yang-digunakan)
- [Panduan Instalasi & Menjalankan](#-panduan-instalasi--menjalankan)
- [Format Template Spreadsheet](#-format-template-spreadsheet)

---

## ✨ Fitur Utama

### Antarmuka

- Halaman beranda dan login.
- Tema terang/gelap melalui React Context.
- Layout responsif untuk desktop, tablet, dan ponsel.
- Komponen bersama seperti loading state, modal, notifikasi, pagination, dan dialog konfirmasi.

### Admin

- Dashboard ringkasan data sekolah dan presensi.
- Rekapitulasi kehadiran yang dapat difilter berdasarkan kelas dan tanggal, dengan ekspor Excel.
- Laporan matriks presensi bulanan dengan filter bulan, tahun, kelas, dan mata pelajaran, serta ekspor Excel.
- Pengelolaan pengguna, kelas, mata pelajaran, jadwal, dan log aktivitas.
- Import data Guru dan Siswa melalui file spreadsheet/CSV atau data yang ditempel dari spreadsheet, dengan pratinjau sebelum disimpan.

### Guru

- Dashboard dan kalender jadwal mengajar.
- Memulai dan menyelesaikan sesi pembelajaran.
- Mengisi status presensi siswa: Hadir, Sakit, Izin, atau Alpa.
- Mencatat materi pembelajaran, tugas, dan kuis pada sesi.
- Melihat riwayat sesi mengajar.

### Siswa

- Dashboard ringkasan kehadiran.
- Jadwal dan detail mata pelajaran.
- Riwayat kehadiran pribadi.

---

## 👥 Peran Pengguna & Hak Akses

| Peran (Role) | Hak Akses Utama                                                                                                      |
| :----------- | :------------------------------------------------------------------------------------------------------------------- |
| **Admin**    | Dashboard, rekapitulasi dan laporan, manajemen pengguna/kelas/mapel/jadwal, log aktivitas, serta import/export data. |
| **Guru**     | Dashboard, jadwal mengajar, pencatatan presensi dan sesi pembelajaran, serta riwayat mengajar.                       |
| **Siswa**    | Dashboard kehadiran, jadwal pelajaran, detail mata pelajaran, dan riwayat presensi pribadi.                          |

---

## 🔌 Integrasi Backend

Frontend menggunakan REST API backend Express. URL API dapat ditentukan melalui variabel `REACT_APP_API_URL`. Jika variabel tersebut tidak diisi, frontend menggunakan URL lokal berikut:

```text
http://localhost:5000/api
```

Contoh konfigurasi tersedia di `.env.example`. Salin menjadi `.env.local`, lalu sesuaikan URL dengan alamat backend yang digunakan. Backend harus dijalankan secara terpisah. Akun untuk masuk dikelola oleh backend/database; repository frontend ini tidak menyediakan akun uji hard-coded.

---

## 🗺️ Struktur Rute (Routing)

| Path URL                          | Akses  | Komponen / Halaman      | Deskripsi                                                                   |
| :-------------------------------- | :----- | :---------------------- | :-------------------------------------------------------------------------- |
| `/`                               | Publik | `Home.jsx`              | Halaman utama / Landing page                                                |
| `/login`                          | Publik | `Login.jsx`             | Login menggunakan NIP atau NISN; tujuan halaman mengikuti role dari backend |
| `/admin`                          | Admin  | `AdminDashboard.jsx`    | Ringkasan statistik & metrik absensi                                        |
| `/admin/rekapitulasi`             | Admin  | `AdminRekap.jsx`        | Rekapitulasi kehadiran & filter tanggal                                     |
| `/admin/laporan-bulanan`          | Admin  | `LaporanBulanan.jsx`    | Rekapitulasi bulanan & fitur Export Excel                                   |
| `/admin/tambah-jadwal`            | Admin  | `TambahJadwal.jsx`      | Form pembuatan jadwal pelajaran baru                                        |
| `/admin/manajemen-pengguna`       | Admin  | `ManajemenPengguna.jsx` | Kelola akun & Import pengguna via Excel                                     |
| `/admin/manajemen-kelas`          | Admin  | `ManajemenKelas.jsx`    | Daftar kelas & pengaturan wali kelas                                        |
| `/admin/manajemen-kelas/:kelasId` | Admin  | `DetailKelas.jsx`       | Daftar dan pengelolaan siswa pada kelas                                     |
| `/admin/kelas/:kelasId`           | Admin  | `DetailKelas.jsx`       | Alias rute detail kelas                                                     |
| `/admin/manajemen-mapel`          | Admin  | `ManajemenMapel.jsx`    | Pengelolaan mata pelajaran                                                  |
| `/admin/log-aktivitas`            | Admin  | `LogAktivitas.jsx`      | Audit trail riwayat aktivitas & ekspor log Excel                            |
| `/guru`                           | Guru   | `GuruDashboard.jsx`     | Dashboard pengajar & jadwal aktif hari ini                                  |
| `/guru/Jadwal-mengajar`           | Guru   | `JadwalMengajar.jsx`    | Kalender/tabel jadwal mengajar guru                                         |
| `/guru/detail-sesi`               | Guru   | `DetailSesi.jsx`        | Form input presensi siswa per sesi pelajaran                                |
| `/guru/riwayat`                   | Guru   | `GuruRiwayat.jsx`       | Log riwayat sesi presensi guru                                              |
| `/siswa`                          | Siswa  | `SiswaDashboard.jsx`    | Dashboard statistik kehadiran siswa                                         |
| `/siswa/jadwal`                   | Siswa  | `JadwalPelajaran.jsx`   | Jadwal mata pelajaran siswa                                                 |
| `/siswa/detail-pelajaran`         | Siswa  | `DetailPelajaran.jsx`   | Detail mata pelajaran & guru pengampu                                       |
| `/siswa/riwayat`                  | Siswa  | `SiswaRiwayat.jsx`      | Riwayat log presensi siswa                                                  |

---

## 📁 Struktur Direktori Proyek

```plaintext
absensi_sman1nagreg/
├── public/                     # Static assets & HTML template
├── src/
│   ├── assets/                 # Gambar, logo, dan aset visual
│   │   └── images/
│   ├── components/             # Komponen UI modular
│   │   ├── admin/              # Komponen panel Admin
│   │   │   ├── class/          # Komponen pengelolaan kelas dan siswa
│   │   │   ├── reports/        # Filter dan tabel laporan bulanan
│   │   │   └── user/           # Form, modal, dan import pengguna
│   │   ├── common/             # Komponen reusable (Navbar, Sidebar, Modal, Button, Toast, dll.)
│   │   └── guru/               # Komponen khusus panel Guru (Form Presensi)
│   ├── contexts/               # React Context (ThemeContext untuk Dark/Light mode)
│   ├── pages/                  # Halaman aplikasi
│   │   ├── Admin/              # Dashboard, laporan, dan manajemen Admin
│   │   ├── Guru/               # Dashboard, jadwal, sesi, dan riwayat Guru
│   │   ├── Siswa/              # Dashboard, jadwal, detail, dan riwayat Siswa
│   │   ├── Home.jsx            # Landing page
│   │   └── Login.jsx           # Halaman login
│   ├── services/               # Client dan layanan REST API backend
│   ├── utils/                  # Helper, format tanggal, laporan, serta import pengguna
│   │   ├── attendanceReport.js
│   │   ├── exportMonthlyReport.js
│   │   ├── helpers.js
│   │   ├── reportHelpers.js
│   │   └── userImport.js
│   ├── App.jsx                 # Routing utama & Protected Route wrapper
│   ├── index.css               # Konfigurasi Tailwind CSS & custom styling
│   └── index.js                # Entry point React
├── package.json                # Dependensi & script proyek
├── tailwind.config.js          # Konfigurasi tema Tailwind CSS
└── README.md                   # Dokumentasi proyek
```

---

## 🛠️ Teknologi yang Digunakan

- **Frontend Core**: [React.js 18](https://react.dev/)
- **Routing**: [React Router DOM v6](https://reactrouter.com/)
- **CSS & Styling**: [Tailwind CSS v3](https://tailwindcss.com/) dengan dukungan Dark Mode
- **Spreadsheet Processing**: [ExcelJS](https://github.com/exceljs/exceljs) untuk import/export `.xlsx`
- **Icons**: [Lucide React](https://lucide.dev/)
- **Komunikasi Backend**: Fetch API melalui client terpusat pada `src/services/api.js`
- **Build Tool**: [Create React App (react-scripts)](https://create-react-app.dev/)

---

## 🚀 Panduan Instalasi & Menjalankan

### Prasyarat

- Node.js dan npm.
- Backend REST API aktif dan dapat diakses dari frontend.

### Langkah-langkah

1. **Masuk ke direktori frontend**:

   ```bash
   cd absensi_sman1nagreg
   ```

2. **Pasang dependency**:

   ```bash
   npm install
   ```

3. **Atur URL backend** dengan membuat `.env.local` dari `.env.example`. Untuk backend lokal, nilai default-nya adalah `http://localhost:5000/api`.

4. **Jalankan frontend**:

   ```bash
   npm start
   ```

5. **Buka aplikasi** di [http://localhost:3000](http://localhost:3000).

6. **Build untuk produksi**:
   ```bash
   npm run build
   ```

---

## 📊 Format Template Spreadsheet

### Import Pengguna (Admin)

Import mendukung file `.xlsx`, `.csv`, dan data tab-separated yang ditempel dari spreadsheet. Baris header bersifat opsional. Susunan kolom mengikuti role:

| Role  | Urutan kolom                                            |
| :---- | :------------------------------------------------------ |
| Siswa | Nama lengkap, NISN, kelas, jenis kelamin (`L` atau `P`) |
| Guru  | Nama lengkap, NIP, mata pelajaran pengampu              |

Setelah file dibaca, data ditampilkan sebagai pratinjau. Pengguna dapat memeriksa dan menghapus baris sebelum menyimpan data ke backend.

### Ekspor Laporan

Halaman rekapitulasi dan laporan bulanan Admin dapat mengunduh file `.xlsx`. Laporan bulanan berisi matriks tanggal, status kehadiran (`H`, `S`, `I`, `A`), dan ringkasan kehadiran siswa sesuai filter yang dipilih.

---

## 📝 Catatan Tambahan

- Repository ini berisi aplikasi frontend. Backend REST API dijalankan dan dikonfigurasi secara terpisah.
- Token autentikasi dan profil pengguna aktif disimpan pada `localStorage` oleh frontend.
- Jika API mengembalikan status `401`, frontend menghapus sesi lokal dan mengarahkan pengguna ke halaman login.
- Untuk menguji aplikasi, gunakan akun yang tersedia pada backend/database; jangan mengandalkan kredensial contoh dari dokumentasi lama.
