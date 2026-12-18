# Prompt Final — Alder Systems 14 iOS Alder Systems 14 (batch 281, #1401, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://aldersystems14.example — dicek terminal 1 Des 2026, halaman Mobbin 558.195 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Alder Systems 14 — tidak ada file CSS layar Alder Systems 14 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spin 5s linear infinite, dot-loader-fade .75s infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (latar redup, ilustrasi amplop, heading, email termasking, tombol "Verify email now", tautan bawah) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Area atas redup hijau gelap (tanpa status bar — bagian atas gambar sumber ter-crop; "$0 >" terpotong di tepi atas; pill "Add money"; "Unlock SpotMe >"; "Savings"; "$0"; "Get 1.00% APY >"); sheet putih bawah (ilustrasi amplop hijau + centang; H1 "Verify your email"; "Please verify your email to continue."; "Send a new Alder Systems 14 email to"; "b…@aldersystems14.com"; tombol hijau "Verify email now"; "This is not my email"; "Need help?"); TIDAK ADA tab bar, TIDAK ADA home indicator.

## Layar (urutan baca)
1. "$0 >" (terpotong di tepi atas).
2. "Add money".
3. "Unlock SpotMe >" / "Savings" / "$0" / "Get 1.00% APY >".
4. H1: "Verify your email".
5. "Please verify your email to continue."
6. "Send a new Alder Systems 14 email to" / "b…@aldersystems14.com".
7. "Verify email now".
8. "This is not my email" / "Need help?".

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Ilustrasi amplop dibangun sebagai panel/karakter CSS, bukan gambar. Label Mobbin TIDAK dibangun sebagai konten layar. Baris "$0 >" dibangun terpotong. Email termasking dibangun sebagai "b…@aldersystems14.com" tanpa klaim jumlah titik. Status bar TIDAK dibangun (tidak ada di layar). URL gambar (host unsplash) TIDAK dibangun.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Latar redup hijau gelap "$0 >" / "Add money" / "Unlock SpotMe >" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Baris "Savings" / "$0" / "Get 1.00% APY >" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Ilustrasi amplop hijau + centang (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Heading "Verify your email" + instruksi (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Email termasking "b…@aldersystems14.com" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol "Verify email now" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Tautan "This is not my email" / "Need help?" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Alder Systems 14 iOS Alder Systems 14 Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Tag layar: "Alder Systems 14", "Illustration".
- Terminal: halaman Mobbin 558.195 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. URL gambar host unsplash (tidak dibangun); status bar tidak ada di layar (bagian atas ter-crop); jumlah titik masking email tidak ditetapkan.
