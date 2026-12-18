# Frontend Portal (GitHub + Vercel)

Folder ini adalah situs statis. Datanya tetap di Apps Script + Spreadsheet.

## Langkah 1. Siapkan backend (Apps Script)
1. Salin semua file di folder `1-BACKEND-AppsScript` ke proyek Apps Script (ganti isi file yang namanya sama).
2. Di Spreadsheet, jalankan menu **Portal PII > 1. Siapkan Database** (menyusun sheet Config berbahasa biasa, Kartu_Angka, Kategori_Agenda). Disarankan juga menu 4 (folder Drive) dan 7 (jadwal otomatis).
3. **Deploy > Kelola deployment > Edit > Versi baru > Deploy** dengan pengaturan:
   - Jalankan sebagai: **Saya**
   - Yang memiliki akses: **Siapa saja**
4. Salin **URL aplikasi web** (berakhiran `/exec`). Uji: buka `URL/exec?api=1` di browser, harus muncul JSON berisi `"ok":true`.

## Langkah 2. Isi alamat API
Buka `config.js` di folder ini lalu ganti `GANTI_DENGAN_ID_DEPLOYMENT_ANDA` dengan alamat `/exec` dari langkah 1.

## Langkah 3. GitHub
Buat repositori baru (boleh privat), lalu unggah **isi folder ini** (index.html, verif.html, app.js, style.css, config.js, sw.js, manifest.webmanifest, vercel.json, folder icons) ke akar repositori.

## Langkah 4 (alternatif). GitHub Pages
Ikuti `PANDUAN-GITHUB-PAGES.md`. Berkas `.github/workflows/deploy-pages.yml` sudah tersedia.

## Langkah 4. Vercel
1. Vercel > Add New > Project > pilih repositori tadi.
2. Framework Preset: **Other**. Build Command: kosong. Output Directory: kosong. Klik Deploy.
3. Project > Settings > Domains > tambahkan domain Anda, lalu atur DNS sesuai petunjuk yang ditampilkan Vercel.

## Langkah 5. Setelah domain aktif
- Buka portal, masuk sebagai Super Admin, **Panel > Pengaturan > Identitas Aplikasi**, isi **Alamat Situs Web** (contoh `https://portal.namadomain.id`). Kode QR di KTA akan mengarah ke domain Anda.
- Ganti **Nama Aplikasi**, **Nama Singkat Aplikasi**, dan **Logo Organisasi** di tempat yang sama. Nama tab, header, dan ikon aplikasi mengikuti pengaturan ini.

## Memasang sebagai aplikasi (pintasan layar utama)
- Android/Chrome atau Edge: tombol **Pasang** muncul di header, atau menu browser > Pasang aplikasi.
- iPhone/iPad (Safari): Bagikan > **Tambah ke Layar Utama**.
- Ikon pintasan dibuat dari logo organisasi (PNG latar transparan paling baik). Ikon dibaca saat memasang, jadi bila logo diganti, hapus pintasan lama lalu pasang ulang.

## Memperbarui frontend
Setiap kali berkas di `1-BACKEND-AppsScript` (Style.html, Script.html, Page.html, Index.html, Verif.html) berubah, bangun ulang folder frontend ini:
```
cd 3-ALAT-pembangun && npm install      (sekali saja, opsional: memperkecil berkas)
cd .. && node 3-ALAT-pembangun/build-frontend.js
```
Lalu unggah ulang isi folder `2-FRONTEND-GitHub-Vercel` ke GitHub. Vercel otomatis memasang versi baru. `config.js` tidak ditimpa.

## Catatan
- Permintaan ke Apps Script dikirim sebagai POST bertipe teks biasa agar tidak memerlukan preflight CORS.
- Kuota Apps Script akun gratis tetap berlaku (30 eksekusi bersamaan per akun). Cache di server dan di perangkat mengurangi beban.
- Jangan menaruh kata sandi atau token di repositori; `config.js` hanya berisi alamat API yang memang publik.
