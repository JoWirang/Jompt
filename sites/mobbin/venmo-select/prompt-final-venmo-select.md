# Prompt Final — Kestrel Works 99 iOS Select (batch 278, #1388, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://kestrelworks99.example — dicek terminal 1 Des 2026, halaman Mobbin 498.845 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Kestrel Works 99 — tidak ada file CSS layar Kestrel Works 99 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spinner .8s linear infinite, spin 5s linear infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, heading, kartu, caption) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih, latar layar putih seluruhnya.
- Status bar "9:41"; chevron kembali "<"; H1 "Choose your card"; grid 2 kolom kartu debit (Baylor University, Big 12 Conference, Iowa State University, Kansas State University) + baris 3 terpotong (kartu abu-abu + lavender/ungu, tanpa logo/caption). TIDAK ADA home indicator di bagian yang ditampilkan. TIDAK ADA tombol.

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. Panah kembali "<".
3. H1: "Choose your card".
4. Kartu Baylor University (hijau gelap, "BU") + caption "Baylor University".
5. Kartu Big 12 Conference (hitam, "XII") + caption "Big 12 Conference".
6. Kartu Iowa State University (merah, "I STATE") + caption "Iowa State" / "University".
7. Kartu Kansas State University (ungu, "Wildcats") + caption "Kansas State" / "University".
8. Baris 3 terpotong: potongan atas kartu abu-abu + lavender/ungu (tanpa logo/caption).

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Kartu debit dibangun sebagai panel CSS, bukan gambar. Label Mobbin TIDAK dibangun sebagai konten layar. Baris 3 dibangun persis terpotong — logo/caption TIDAK ditebak. Tidak ada home indicator yang dibangun (tidak ada di bagian yang ditampilkan). Tidak ada tombol yang dibangun (tidak ada di layar).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Panah kembali "<" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Heading "Choose your card" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Kartu baris 1: Baylor + Big 12 (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Kartu baris 2: Iowa State + Kansas State (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Kartu baris 3 terpotong (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Caption universitas (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Kestrel Works 99 iOS Select Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", tag "Select", "Card", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 498.845 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Baris 3 terpotong di sumber; home indicator di bawah titik potong tidak diketahui.
