# Portofolio Sando Alexander Simbolon

Website portofolio pribadi dua bahasa (Indonesia & Inggris), dibuat dengan [Astro](https://astro.build) dan di-hosting di [Vercel](https://vercel.com).

- Bahasa Indonesia: `/`
- Bahasa Inggris: `/en/`

## Cara update isi website

Semua isi website ada di file teks yang mudah dibaca. Setiap teks punya versi `id` (Indonesia) dan `en` (Inggris).

| Yang mau diubah | File |
|---|---|
| Nama, jabatan, ringkasan, kontak, angka dampak, kompetensi, sertifikasi | `src/data/profile.ts` |
| Pengalaman kerja & pendidikan | `src/data/experience.ts` |
| Program & proyek (kartu dan halaman detailnya) | `src/data/programs.ts` |
| Teks menu dan tombol | `src/i18n/ui.ts` |
| Artikel blog | `src/content/blog/id/` dan `src/content/blog/en/` |

Setiap perubahan yang di-push ke GitHub otomatis tayang di Vercel dalam 1–2 menit.

### Menambah foto program

1. Pilih foto, lalu kecilkan dulu ukurannya (lebar sekitar 2000 px sudah cukup).
2. Simpan di folder program yang sesuai, misalnya `src/assets/photos/konservasi-penyu/`.
3. Foto diurutkan berdasarkan nama file. File pertama jadi sampul. Contoh nama: `01-pelepasan-tukik.jpg`, `02-edukasi.jpg`.
4. Opsional: tulis keterangan foto di `captions` pada `src/data/programs.ts`.

Daftar folder program:

- `konservasi-penyu`
- `konservasi-orangutan`
- `survei-macan-tutul-jawa`
- `penanaman-pohon-ngantang`
- `reverse-vending-machine`
- `kerangka-csv`
- `riset-mikroplastik-citarum`
- `desain-ipa-tangerang`

### Foto profil

Simpan foto sebagai `src/assets/profile.jpg`. Kalau file ini belum ada, website menampilkan inisial "SS".

### Menulis artikel

Salin `src/content/blog/_contoh-artikel.md` ke folder `src/content/blog/id/` (atau `en/`), ganti nama file, lalu isi. Petunjuk lengkapnya ada di dalam file contoh itu.

## Menjalankan di komputer sendiri (opsional)

Butuh [Node.js](https://nodejs.org) versi 22 atau lebih baru.

```bash
npm install
```

```bash
npm run dev
```

Lalu buka http://localhost:4321.

Sebelum push, cek tidak ada error:

```bash
npm run check && npm run build
```
