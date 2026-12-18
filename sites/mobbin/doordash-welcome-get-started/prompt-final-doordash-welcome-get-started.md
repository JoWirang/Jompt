# Prompt Final — Lumen Craft 85 iOS Lumen Craft 85 & Get Started (batch 272, #1356, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://lumencraft85.example — dicek terminal 1 Des 2026, halaman Mobbin 511.582 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Lumen Craft 85 — tidak ada file CSS layar Lumen Craft 85 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spinner .8s linear infinite, spin 5s linear infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, kolase hero, logo, heading, tombol, catatan kaki legal, home indicator, transisi antar layar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Layar: latar putih; status bar "9:41" hitam; kolase hero fotografis ~45% atas (dibangun sebagai panel warna CSS berlabel: burger &amp; kentang goreng, pack pil oranye, mangkuk makanan hewan, kotak hadiah turquoise, mangkuk salad, buket bunga, karton telur, lemon) dengan pemudaran putih ke arah tengah-bawah; wordmark "Lumen Craft 85" merah di tengah area hero; heading "Discover more from your neighborhood" (H1, dua baris, rata kiri); empat tombol pill "Continue with Email" (merah, teks putih), "Continue with Google" (abu-abu muda, logo "G"), "Continue with Facebook" (abu-abu muda, logo "f"), "Continue with Apple" (abu-abu muda, logo Apple); "Continue as Guest" teks hitam polos; pembagi tipis; catatan kaki legal tiga baris dengan frasa tautan "Terms &amp; Conditions" dan "Privacy Policy" berwarna tautan; home indicator abu-abu.

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. Kolase hero + wordmark "Lumen Craft 85".
3. "Discover more from your neighborhood" (H1).
4. "Continue with Email" / "Continue with Google" / "Continue with Facebook" / "Continue with Apple" / "Continue as Guest".
5. Catatan kaki legal "By tapping Continue with Email, Google, Facebook, or Apple, or by continuing as Guest, you agree to Lumen Craft 85's Terms &amp; Conditions and Privacy Policy."
6. Home indicator abu-abu.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Kolase hero dan ikon dibangun sebagai teks/panel CSS. Label Mobbin TIDAK dibangun sebagai konten layar. H1: "Discover more from your neighborhood". TIDAK ADA tombol "Get Started" atau "Log In" di layar ini. TIDAK ADA navigation bar bawah, tab bar, tombol kembali, kolom pencarian, tombol tutup/X, tautan skip, atau titik halaman/indikator carousel di layar.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Kolase hero fotografis (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Logo "Lumen Craft 85" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Heading "Discover more from your neighborhood" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Tombol "Continue with …" + "Continue as Guest" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Pembagi + catatan kaki legal (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Lumen Craft 85 iOS Lumen Craft 85 & Get Started Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Lumen Craft 85 & Get Started", "Button", "Creating Account", "Logging In", "Logging Out", "Onboarding", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 511.582 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Kolase hero terpotong di tepi karena edge-bleed di file sumber Mobbin itu sendiri.
