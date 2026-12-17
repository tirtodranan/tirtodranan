# Website SD Negeri Tirtodranan

Website profil resmi **SD Negeri Tirtodranan, Purworejo, Jawa Tengah**.
Dibangun dengan Next.js + panel admin: isi website (teks, angka, berita,
foto) diubah lewat halaman `/admin`, tanpa menyentuh kode.

Halaman: Beranda, Profil, Guru, Akademik, Prestasi, Galeri, Berita,
PPDB 2027, Kesiswaan, Kontak, dan halaman 404.

## ⚠️ Isi dulu placeholder-nya

Data yang belum diketahui ditandai `[isi …]` / `[Contoh …]` dan nomor
WhatsApp `628xxxxxxxxxx` — sengaja tidak dikarang. Ganti semuanya lewat
`/admin` (atau edit `data/konten.json`), termasuk: NPSN, akreditasi,
statistik, nama & sambutan & foto kepala sekolah, alamat, telepon/
WhatsApp, email, jam layanan, program, prestasi, syarat & jadwal PPDB.

Angka pada gambar referensi desain (Akreditasi A, 32+, 500+, 12+) **belum**
dipakai karena belum terkonfirmasi sebagai data asli sekolah.

Foto hero `public/foto-sekolah.jpg` adalah **gambar hasil generate AI**
mengikuti referensi desain, bukan foto asli sekolah/siswa. Ganti dengan
foto asli gedung dan siswa sekolah (lebar ±1920px) lewat `/admin`
(kolom `fotoSekolah`) sebelum website diumumkan resmi. Logo bawaan
`public/logo.svg` juga dapat diganti logo resmi sekolah.

Jangan menulis nama lengkap, alamat rumah, atau data pribadi siswa
di website, termasuk keterangan foto galeri.

## Jalankan di komputer

1. Pasang Node.js versi LTS dari nodejs.org.
2. Ekstrak zip, buka terminal di folder ini.
3. `npm install` lalu `npm run dev`, buka http://localhost:3000

## Unggah ke GitHub

1. Buat repository baru (kosong) di github.com.
2. Jalankan:

   ```bash
   git init
   git add .
   git commit -m "Website SD Negeri Tirtodranan"
   git branch -M main
   git remote add origin https://github.com/NAMA-ANDA/NAMA-REPO.git
   git push -u origin main
   ```

## Deploy di Vercel

1. Masuk vercel.com dengan akun GitHub.
2. **Add New → Project**, pilih repository, klik **Deploy**
   (pengaturan bawaan Next.js sudah benar, tanpa build command khusus).
3. Salin alamat situs ke kolom `url` di `data/konten.json`
   (lewat `/admin` atau edit berkas), lalu push lagi.

Setiap push ke GitHub otomatis di-deploy ulang oleh Vercel.

## Halaman admin (/admin)

Agar admin bisa login dan menyimpan, isi Environment Variables
di Vercel (**Settings → Environment Variables**), lalu **Redeploy**:

| Variabel | Isi |
|---|---|
| `ADMIN_USER` | `admin` |
| `ADMIN_PASSWORD` | password admin pilihan sekolah — hanya diisi di Vercel, jangan ditulis di kode/GitHub |
| `SESSION_SECRET` | teks acak panjang (rahasia) |
| `GITHUB_REPO` | `NAMA-ANDA/NAMA-REPO` |
| `GITHUB_TOKEN` | token GitHub dengan izin menulis isi repo tersebut |
| `GITHUB_BRANCH` | `main` |

Cara membuat token: GitHub → Settings → Developer settings →
Personal access tokens → Fine-grained tokens → pilih repository ini →
izin **Contents: Read and write**.

Di komputer sendiri: salin `.env.example` menjadi `.env.local`, isi
`ADMIN_USER`, `ADMIN_PASSWORD`, `SESSION_SECRET` (tanpa GitHub pun bisa;
admin menyimpan langsung ke berkas), lalu `npm run dev`.

Catatan: setelah mengedit lewat admin, jalankan `git pull` sebelum
push dari komputer, agar perubahan admin tidak tertimpa.

## Mengganti isi

- **Lewat admin (disarankan):** buka `/admin`, login, ubah, klik Simpan.
  Foto dapat diunggah langsung (JPG/PNG/WebP, maks 3 MB).
- **Lewat kode:** seluruh isi ada di `data/konten.json`; menu dan
  akses cepat di `data/sekolah.ts`; tampilan di `app/` dan `components/`.

## Fitur

- Desain profesional navy–teal mengikuti referensi: navbar kaca,
  hero foto sekolah, kartu statistik kaca, agenda & berita, akses cepat.
- Animasi halus (Framer Motion), menghormati `prefers-reduced-motion`.
- Mode terang/gelap tersimpan, responsif mobile-first, SEO + Open Graph,
  sitemap otomatis, formulir kontak diarahkan ke WhatsApp.
