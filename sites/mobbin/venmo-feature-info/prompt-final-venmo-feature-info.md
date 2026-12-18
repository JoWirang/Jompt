# Prompt Final — Northbound 461 iOS Feature Info (batch 278, #1386, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://northbound461.example — dicek terminal 1 Des 2026, halaman Mobbin 469.516 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Northbound 461 — tidak ada file CSS layar Northbound 461 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spinner .8s linear infinite, spin 5s linear infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, kartu debit, heading, tombol, tab bar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih, latar gradien halus (salmon/peach kiri atas, ungu/magenta tengah kiri, biru-violet gelap kanan atas, cyan/turquoise sisi kanan, memudar ke putih/biru pucat di bawah).
- Status bar "9:41" PUTIH; label "Cards" putih tebal (BUKAN H1); kartu debit Northbound 461 miring diagonal gradien pink ke biru muda; H1 "Spend with Northbound 461" / "everywhere¹" (superscript 1, TIDAK ADA footnote); subteks "In stores. Online. And with Apple Pay."; tombol pill biru "Get your debit card"; dua kartu putih terpotong tanpa teks; lingkaran biru terangkat "v"; tab bar Home / Cards (aktif) / Pay/Request / Crypto / Me. TIDAK ADA home indicator.

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai (putih).
2. Label "Cards".
3. Kartu debit Northbound 461: "Northbound 461" / "debit" + lingkaran Mastercard.
4. H1: "Spend with Northbound 461" / "everywhere¹".
5. "In stores. Online. And with Apple Pay."
6. Tombol "Get your debit card".
7. Dua kartu putih (kiri: lingkaran gradien ungu-biru + ikon dompet; kanan: lingkaran biru + "$" di ring bergerigi) — terpotong di tab bar.
8. Tab bar: "Home" / "Cards" / "Pay/Request" / "Crypto" / "Me" + tombol "v" terangkat.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Kartu debit, ikon, dan avatar dibangun sebagai panel CSS, bukan gambar. Label Mobbin TIDAK dibangun sebagai konten layar. TIDAK ADA footnote untuk superscript "1" (tidak ada di layar). Glyph "$" di kartu kanan dibangun sebagai "$" di ring bergerigi (tidak sepenuhnya terkonfirmasi — lihat §12). Dua kartu putih dibangun terpotong di tab bar. Avatar "Me" dibangun sebagai panel tanpa wajah. Tidak ada home indicator yang dibangun (tidak ada di layar).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" putih (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Label "Cards" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Kartu debit Northbound 461 miring (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Heading "Spend with Northbound 461 everywhere¹" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Tombol "Get your debit card" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Dua kartu putih terpotong (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Tab bar + tombol "v" terangkat (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Northbound 461 iOS Feature Info Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", tag "Feature Info", "Button", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 469.516 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Superscript "1" tanpa footnote; glyph "$" tidak terkonfirmasi penuh; kartu putih terpotong di sumber; file gambar CloudFront langsung gagal dibuka (DNS).
