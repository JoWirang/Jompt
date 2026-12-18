# Prompt Final — Clearway 64 iOS Clearway 64 & Clearway 64 (batch 274, #1369, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearway64.example — dicek terminal 1 Des 2026, halaman Mobbin 505.712 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Clearway 64 — tidak ada file CSS layar Clearway 64 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spinner .8s linear infinite, spin 5s linear infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, sheet, teks instruksi, lingkaran, busur hitam, ilustrasi kepala-dan-bahu, panah, transisi antar layar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Layar: band abu-abu muda di atas dengan status bar "9:41" putih + ikon sinyal/Wi-Fi/baterai putih; sheet putih dengan drag handle; baris "<" kiri dan "×" kanan; H1 abu-abu terpusat "Turn your head slightly right"; lingkaran abu-abu gelap besar dengan busur hitam tebal (tengah atas → berlawanan arah jarum jam ke bawah sisi kiri → tengah bawah) berisi ilustrasi garis kepala-dan-bahu dan panah "→" hitam di sisi kanan; sepertiga bawah putih kosong; tidak ada home indicator.

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. Sheet: drag handle, "<" / "×".
3. H1 "Turn your head slightly right".
4. Lingkaran abu-abu gelap + busur hitam + ilustrasi kepala-dan-bahu + panah "→".
5. Ruang putih kosong di bawah lingkaran.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Lingkaran, busur, dan ilustrasi kepala-dan-bahu dibangun sebagai panel warna CSS/SVG. Label Mobbin TIDAK dibangun sebagai konten layar. H1: "Turn your head slightly right". Busur hitam: mulai tengah atas, berlawanan arah jarum jam ke bawah sisi kiri, berakhir tengah bawah — posisi perkiraan, BUKAN persentase terukur. Panah mouse-pointer adalah kursor browser live, TIDAK dibangun. TIDAK ADA home indicator.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Sheet putih + drag handle + tombol "<" / "×" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Teks instruksi "Turn your head slightly right" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Lingkaran abu-abu gelap + busur hitam (statis; tanpa gerakan) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Ilustrasi kepala-dan-bahu + panah "→" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Ruang putih kosong di bawah lingkaran (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Clearway 64 iOS Clearway 64 & Clearway 64 Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Clearway 64 & Clearway 64", "Coach Marks", "Scanning", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 505.712 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Persentase busur tidak terukur; mouse-pointer tidak dibangun; tidak ada home indicator.
