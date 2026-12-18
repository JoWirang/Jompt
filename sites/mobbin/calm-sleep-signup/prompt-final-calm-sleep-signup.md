# Prompt Final — Velora 73 iOS Signup (batch 257, #1285, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://velora73.example — dicek terminal 1 Des 2026, halaman Mobbin 509.795 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Velora 73 — tidak ada file CSS layar Velora 73 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), spin 5s linear infinite, shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (kolom formulir, heading, kotak aturan, tombol, transisi) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat, bingkai gelap) di tengah halaman putih.
- Layar: latar biru navy gelap; status bar "9:41" putih di atas strip hitam; bar browser "oneid.Velora 73.com" (× kiri, ikon jendela kanan); heading "Create your Velora 73 account"; subheading "Continue below"; kolom "First Name*" / "Alex", "Email address*" / "hello@velora73.example", "Password*" / 11 titik masking + ikon mata; kotak aturan "Your password must contain: ✓ At least 8 characters"; tombol putih "Sign Up"; baris "Already have a Velora 73 account? Log in".

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai; bar browser "oneid.Velora 73.com".
2. Heading "Create your Velora 73 account"; subheading "Continue below".
3. Kolom "First Name*" / "Alex"; "Email address*" / "hello@velora73.example"; "Password*" / titik masking.
4. Kotak aturan password; tombol "Sign Up"; "Already have a Velora 73 account? Log in".

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Label Mobbin TIDAK dibangun sebagai konten layar. H1: heading layar "Create your Velora 73 account". TIDAK ada logo/wordmark Velora 73 di layar ini — logo pada thumbnail layar serupa adalah tangkapan yang BERBEDA. Nilai password ter-mask — tidak diisi nilai apa pun. Tidak ada harga, signup sosial, checkbox, atau teks syarat/privasi.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Kolom formulir (statis; animasi label mengambang tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Heading "Create your Velora 73 account" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Kotak aturan password (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Tombol "Sign Up" (statis; transisi tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Bar browser "oneid.Velora 73.com" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Velora 73 iOS Signup Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Signup", "Browser", "Creating Account", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Logo Velora 73 pada thumbnail layar serupa adalah tangkapan yang berbeda — tidak dibangun di layar ini.
- Terminal: halaman Mobbin 509.795 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar.
