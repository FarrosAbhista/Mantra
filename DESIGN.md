# Mantra — Design System

Mantra adalah aplikasi tukar skill antar mahasiswa: *Teach what you know. Learn what you love.*
Gaya visual: **neo-brutalism yang playful**. Outline hitam tebal, shadow keras tanpa blur, warna primer yang berani, latar grid tipis, dan maskot karakter berbulu.

## 1. Prinsip
- **Tegas & jujur:** setiap elemen interaktif punya border hitam dan shadow keras.
- **Playful:** warna aksen cerah, sudut kotak, sedikit rotasi untuk momen spesial (misalnya It's a Match).
- **Konsisten:** semua nilai diambil dari token, tidak ada hex lepas.

## 2. Warna
Token tersedia dalam mode **Light** dan **Dark** (koleksi Figma: `Mantra / Tokens`).

| Token | Light | Dark | Pemakaian |
|---|---|---|---|
| primary/red | #EC1818 | #FF4D4D | CTA utama, tab aktif, tombol kirim |
| primary/blue | #003DF2 | #4D7BFF | Aksi sekunder, tab Connect aktif, bubble chat milik user |
| accent/yellow | #F3E631 | #F3E631 | Kartu profil, tag hashtag, highlight |
| accent/mint | #9AD3C2 | #9AD3C2 | Tag "mau belajar" |
| accent/lavender | #B5B2FE | #B5B2FE | Aksen ilustrasi |
| accent/pink | #FE8888 | #FE8888 | Aksen ilustrasi |
| accent/sky | #9AC7FE | #9AC7FE | Tag "Looking for" |
| status/success | #00F230 | #00F230 | Online, swipe kanan |
| status/danger | #F34D4D | #F34D4D | Error, swipe kiri |
| neutral/black | #000000 | #000000 | Border |
| neutral/white | #FFFFFF | #221D2B | Kartu, input |
| neutral/surface | #FDFDFD | #14111A | Latar halaman |
| neutral/grid | #F9F5F5 | #2A2434 | Garis grid latar |
| neutral/gray-300 | #C4C4C4 | #5A5266 | Placeholder, disabled |
| text/primary | #2A2434 | #F5F3F8 | Teks utama |
| text/secondary | #827895 | #B7B1C2 | Teks pendukung, meta |
| text/brand | #222A41 | #C9CFE0 | Logo & wordmark |
| text/muted | #EFEEF2 | #3A3346 | Teks di latar gelap/berwarna |
| shadow/hard | #000000 | #4D3A7A | Warna shadow keras |

**Aturan:** teks di atas warna aksen (kuning, mint, sky, dan lainnya) selalu memakai `neutral/black`, di Light maupun Dark.

## 3. Tipografi
Font: **Manrope**. Line-height 130%.

| Style | Weight | Size / LH | Pemakaian |
|---|---|---|---|
| Heading/H1 | ExtraBold 800 | 32 / 42 | Judul halaman, wordmark |
| Heading/H2 | Bold 700 | 28 / 36 | Judul section besar |
| Heading/H3 | SemiBold 600 | 24 / 31 | Judul section |
| Heading/H4 | Medium 500 | 20 / 26 | Nama di kartu |
| Body/Body1 | Regular 400 | 16 / 21 | Teks utama, tombol |
| Body/Body2 | Light 300 | 14 / 18 | Deskripsi, pesan chat |
| Caption/Small | ExtraLight 200 | 12 / 16 | Catatan kecil |
| Label/Medium 12 | Medium 500 | 12 / 16 | Label tombol, tag |
| Caption/Tiny Medium 8 | Medium 500 | 8 / 10 | Timestamp, badge |
| Caption/Tiny Light 8 | Light 300 | 8 / 10 | Meta tambahan |

## 4. Spacing
Skala berbasis 4: `0, 2, 4, 6, 8, 10, 12, 16, 20, 24, 32, 40, 64`.
- Padding halaman: 16–20
- Gap antar kartu: 16
- Padding kartu/tombol: 10–12
- Gap dalam komponen: 4–8

## 5. Radius, border & shadow
- **Radius:** `none 0` (default, gaya kotak) · `md 10` · `lg 15` · `full 999` (avatar bulat, badge)
- **Border:** `thin 1` (tag) · `bold 2` (kartu, tombol, input) · `heavy 3` (frame khusus)
- **Shadow keras:** offset 4,4 · blur 0 · warna `shadow/hard`. Tombol kecil memakai 2–3, kartu 4, CTA besar 5–6.

## 6. Icon
- Set: **Vuesax Bold**
- Ukuran: 20 (input), 24 (inline), 32 (navigasi/aksi)
- Tombol navigasi: kotak 48, border 2, shadow keras 4,4
- Aktif: isian merah/biru dengan ikon putih. Non-aktif: isian putih dengan ikon berwarna.

## 7. Komponen inti
- **Button primer:** isian `primary/red`, teks putih Label/Body1 tebal, border 2, shadow 4.
- **Button sekunder:** isian `neutral/white`, teks `text/primary`, border 2, shadow 3.
- **Tab toggle (Connect/Request):** aktif `primary/blue` dengan teks putih, non-aktif `neutral/white`.
- **Input:** isian putih, border 2, shadow 3, placeholder `gray-300`.
- **Kartu profil:** foto dan blok info kuning, border 2, shadow 4.
- **Kartu koneksi:** avatar dengan blok warna di belakangnya, titik online hijau, tag ↑ ngajarin (biru) dan ↓ belajar (aksen), tombol chat merah.
- **Bubble chat:** milik orang lain `accent/yellow` rata kiri, milik user `primary/blue` rata kanan.
- **Tag:** padding 2×6, border 1, Caption Tiny 8.

## 8. Alur aplikasi
1. **Prelogin → Sign in / Sign up** (email kampus)
2. **Home:** swipe kanan (→) untuk kirim request, swipe kiri (←) untuk skip
3. **Request:** terima atau tolak permintaan masuk
4. **It's a Match!:** muncul saat request diterima; pilih Mulai Chat atau Lanjut Swipe
5. **Connect:** daftar orang yang sudah terhubung, tap untuk membuka chat
6. **Chat Inbox → Chat room**
7. **Explore:** cari orang lewat search dan hashtag
8. **Profile**

## 9. Dark mode
- Ganti mode koleksi `Mantra / Tokens` ke **Dark** di frame.
- Border tetap hitam, shadow memakai `shadow/hard` (ungu tua).
- Warna aksen tidak berubah. Merah dan biru dibuat lebih terang supaya tetap kontras.
- Gambar latar grid berupa foto, jadi di dark mode diganti isian `neutral/surface`.