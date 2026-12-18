# Prompt Final — Velora 47 iOS Charts (batch 277, #1385, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://velora47.example — dicek terminal 1 Des 2026, halaman Mobbin 439.301 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Velora 47 — tidak ada file CSS layar Velora 47 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spinner .8s linear infinite, spin 5s linear infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, harga, chart, pemilih rentang, toggle, tombol "Buy", transisi antar layar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Status bar "9:41"; chevron kembali; "Bitcoin"; H1 "$64,167.13"; "- $2,156.81 (3.25%) Past week"; chart garis merah bergerigi (SVG, terpotong tepi kiri/kanan); pemilih rentang "24h" / "1w" (terpilih, pill hitam) / "1m" / "6m" / "1y" / "All"; "Price alerts" + toggle MATI; ikon oranye "₿"; "What is Bitcoin (BTC)?" + dua baris body (baris kedua terpotong di sumber); tombol "Buy" + tombol swap melingkar. TIDAK ADA home indicator.

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. Chevron kembali "<".
3. "Bitcoin".
4. H1 "$64,167.13".
5. "- $2,156.81 (3.25%) Past week".
6. Chart garis merah (SVG).
7. Pemilih rentang "24h" / "1w" / "1m" / "6m" / "1y" / "All".
8. "Price alerts" + toggle MATI.
9. Ikon oranye "₿".
10. "What is Bitcoin (BTC)?".
11. "• Bitcoin was created to be a new kind of digital".
12. "currency that could be sent directly from one person" (terpotong di sumber).
13. Tombol "Buy" + tombol swap.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Chart dibangun sebagai SVG inline, ikon Bitcoin sebagai panel CSS, bukan gambar. Label Mobbin TIDAK dibangun sebagai konten layar. Kalimat penjelasan TIDAK dilengkapi (terpotong di sumber). Tidak ada home indicator yang dibangun (tidak ada di layar). Harga/persentase adalah teks statistik, bukan durasi.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Harga H1 "$64,167.13" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Chart garis merah (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Pemilih rentang waktu (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Toggle "Price alerts" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Penjelasan "What is Bitcoin (BTC)?" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Tombol "Buy" + tombol swap (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Velora 47 iOS Charts Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Charts", "Product Detail", "Segmented Control", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 439.301 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Kalimat Bitcoin terpotong di sumber (tidak dilengkapi); bentuk persis garis chart adalah perkiraan visual.
