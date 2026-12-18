# Prompt Final — Northbound 41 iOS Northbound 41 & Get Started (batch 281, #1403, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://northbound41.example — dicek terminal 1 Des 2026, halaman Mobbin 545.740 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Northbound 41 — tidak ada file CSS layar Northbound 41 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spin 5s linear infinite, dot-loader-fade .75s infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, headline, foto latar, ketiga tombol, teks legal, home indicator) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Latar biru navy gelap atas memudar ke foto full-bleed (panel CSS); status bar "9:41" PUTIH; "Northbound 41" kuning tengah; H1 "MAKE THE" / "FIRST MOVE" (kuning kapital tebal, dua baris); tombol "Continue with Apple" (putih), "Continue with Facebook" (biru terang), "Use mobile number" (putih); teks legal di bawah tombol ("Terms" + "Privacy Policy" digarisbawahi); home indicator putih di paling bawah.

## Layar (urutan baca)
1. Status bar "9:41".
2. "Northbound 41".
3. H1: "MAKE THE" / "FIRST MOVE".
4. "Continue with Apple".
5. "Continue with Facebook".
6. "Use mobile number".
7. "By signing up, you agree to our Terms. See how we use your data in our Privacy Policy. We never post to Facebook."

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Foto latar dibangun sebagai panel CSS, bukan foto. Label Mobbin TIDAK dibangun sebagai konten layar. Baris legal dibangun verbatim sebagai satu baris legal pendek, pecah di tautan ("Terms", "Privacy Policy"). Home indicator putih dibangun.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | "Northbound 41" + heading "MAKE THE FIRST MOVE" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Foto latar (panel, statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Tombol "Continue with Apple" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Tombol "Continue with Facebook" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol "Use mobile number" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Teks legal + home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Northbound 41 iOS Northbound 41 & Get Started Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Tag layar: "Northbound 41 & Get Started", "Button", "Creating Account", "Deleting & Deactivating Account", "Logging Out", "Onboarding".
- Terminal: halaman Mobbin 545.740 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Foto latar panel CSS; tidak ada teks terpotong di sumber.
