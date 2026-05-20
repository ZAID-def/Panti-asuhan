# 🏠 Website Panti Asuhan Cahaya Kasih

Proyek website panti asuhan yang dibangun menggunakan arsitektur Modern MERN Stack (React, Node.js, Express, MySQL) dan dihiasi dengan Tailwind CSS v4.

## 🛠️ Prasyarat (Requirements)
Sebelum menjalankan program ini, pastikan Anda telah menginstal:
1. **Node.js** (direkomendasikan versi 18.x ke atas)
2. **XAMPP** (Untuk menjalankan MySQL database)

---

## 🚀 Cara Menjalankan Program

Ikuti langkah-langkah di bawah ini secara berurutan:

### Langkah 1: Setup Database (Menggunakan XAMPP)
1. Buka **XAMPP Control Panel**.
2. Klik tombol **Start** pada modul **MySQL** dan **Apache**.
3. Buka browser Anda dan kunjungi [http://localhost/phpmyadmin](http://localhost/phpmyadmin).
4. Klik tombol "Baru" (New) dan buat database baru dengan nama persis: **`panti_asuhan`**.
> *Catatan: Anda **tidak perlu** repot membuat tabel secara manual. Sistem backend akan mendeteksi dan membuat tabel otomatis saat pertama kali dijalankan.*

### Langkah 2: Menjalankan Backend (Server API)
Buka terminal / command prompt baru, masuk ke folder utama proyek Anda, lalu arahkan ke folder `backend`:
```bash
# Masuk ke folder backend
cd backend

# Instal semua dependensi
npm install

# Jalankan server
npm run dev
```
*(Server backend akan menyala di `http://localhost:5000` dan otomatis memasukkan tabel-tabel ke dalam database `panti_asuhan` Anda).*

### Langkah 3: Menjalankan Frontend (Antarmuka Website)
Biarkan terminal backend tetap menyala. Buka terminal baru lagi, arahkan ke folder `frontend`:
```bash
# Masuk ke folder frontend
cd frontend

# Instal semua dependensi
npm install

# Jalankan website
npm run dev
```
*(Website akan menyala di `http://localhost:5173`)*

### Langkah 4: Selesai! 🎉
Buka browser Anda dan ketikkan alamat: **http://localhost:5173**
Website Panti Asuhan Anda sudah siap digunakan!

---

## 📁 Struktur Utama Proyek
- **`/frontend`** : Berisi semua tampilan halaman (React + Vite + Tailwind). Halaman berada di dalam `/src/pages`.
- **`/backend`** : Berisi logika server (Node.js + Express) dan kode untuk menyimpan/mengambil data dari database MySQL. Koneksi database ada di `/db/index.js`.

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.