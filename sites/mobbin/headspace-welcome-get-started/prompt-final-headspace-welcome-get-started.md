# Prompt Final — Harbor Craft 50 iOS Harbor Craft 50 & Get Started (batch 262, #1307, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://harborcraft50.example — dicek terminal 1 Des 2026, halaman Mobbin 513.815 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Harbor Craft 50 — tidak ada file CSS layar Harbor Craft 50 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), spin 5s linear infinite, shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (heading, teks badan, titik-titik carousel, ilustrasi, tombol "Continue", home indicator, transisi antar layar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Layar: latar putih polos; heading "We’re better together" (H1, apostrof keriting) rata kiri ~22% ke bawah; teks badan "You’re joining millions of people caring for their minds." (apostrof keriting; jeda baris setelah "for"); tiga titik carousel (abu-abu muda, hitam besar tengah, abu-abu muda — halaman tengah dari 3); ilustrasi tiga potret dengan blob biru/pink/kuning + dekorasi (busur pelangi, setengah lingkaran biru, bintang kuning, gelembung oranye 3 titik putih) sebagai bentuk CSS; tombol pill biru terang "Continue"; home indicator hitam.

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. "We’re better together" (H1).
3. "You’re joining millions of people caring for their minds."
4. Tiga titik carousel (tengah aktif).
5. Ilustrasi tiga potret + dekorasi.
6. "Continue" (tombol).
7. Home indicator hitam.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Ilustrasi dibangun sebagai panel warna/bentuk CSS — BUKAN foto. Strip footer arang gelap file sumber ("Harbor Craft 50" + "curated by Mobbin") TIDAK dibangun. Label Mobbin TIDAK dibangun sebagai konten layar. H1: "We’re better together". Warna adalah deskripsi visual (hex persis tidak dinyatakan di halaman). Abaikan pill "See similar" dan peredupan Mobbin saat scroll — layar dibangun lengkap.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Heading "We’re better together" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Teks badan "You’re joining millions..." (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Titik-titik carousel 3 halaman (statis; halaman tengah) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Ilustrasi tiga potret + dekorasi (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol "Continue" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Harbor Craft 50 iOS Harbor Craft 50 & Get Started Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", tag "Harbor Craft 50 & Get Started", "Creating Account", "Onboarding", "Selecting & Choosing", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 513.815 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Strip footer arang gelap file sumber ("Harbor Craft 50" + "curated by Mobbin") adalah watermark Mobbin — TIDAK dibangun.
