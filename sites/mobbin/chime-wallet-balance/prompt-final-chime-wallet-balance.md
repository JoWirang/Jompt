# Prompt Final — Strata Treasury Prime iOS Strata Treasury Prime & Strata Treasury Prime (batch 280, #1400, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://stratatreasuryprime.example — dicek terminal 1 Des 2026, halaman Mobbin 451.401 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Strata Treasury Prime — tidak ada file CSS layar Strata Treasury Prime yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spinner .8s linear infinite, spin 5s linear infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, saldo, kartu Savings, banner, kartu Financial tools, tab bar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Seksi atas hijau gelap (status bar putih "9:41" + panah lokasi; lonceng + pill "Get $150"; H1 "Available"; "$533.23" + ">"; "$20.00 overdraft coverage" + ">"); kartu putih "Savings" tumpang tindih batas; banner mint "Welcome to Strata Treasury Prime+!" + "See your benefits" + "×" + ikon "+" + 4 titik carousel + sliver kuning; heading "Financial tools"; kartu "Direct Deposit" / "Rewards" terpotong; tab bar Home (aktif) / Move / Pay / Deals / Profile; TIDAK ADA home indicator.

## Layar (urutan baca)
1. Status bar "9:41" (putih) + panah location-services.
2. "Get $150".
3. H1: "Available".
4. "$533.23" / "$20.00 overdraft coverage".
5. "Savings" / "$3.31" / "3.00% APY".
6. "Welcome to Strata Treasury Prime+! Enjoy 3.00% APY, fee-free overdraft, and more" / "See your benefits".
7. "Financial tools" / "Direct Deposit" / "Rewards" (terpotong).
8. Tab bar: Home / Move / Pay / Deals / Profile.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Ikon dan glow dibangun sebagai panel/karakter CSS, bukan gambar. Label Mobbin TIDAK dibangun sebagai konten layar. Sliver kuning dibangun tanpa teks. Kartu "Direct Deposit" / "Rewards" dibangun terpotong. Home indicator TIDAK dibangun (tidak ada di layar). URL gambar (host unsplash) TIDAK dibangun.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Heading "Available" + saldo "$533.23" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Kartu "Savings" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Banner "Welcome to Strata Treasury Prime+!" + titik carousel (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Kartu carousel kedua (sliver kuning, statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Heading "Financial tools" + kartu terpotong (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Tab bar (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Strata Treasury Prime iOS Strata Treasury Prime & Strata Treasury Prime Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Tag layar: "Strata Treasury Prime & Strata Treasury Prime", "Home", "Tab Bar".
- Terminal: halaman Mobbin 451.401 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. URL gambar host unsplash (tidak dibangun); satu reload sempat gagal decode lalu ter-decode.
