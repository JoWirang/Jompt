# Prompt Final — Booking.com iOS Feature Info (batch 283, #1415, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://harborview.example — dicek terminal 1 Des 2026, halaman Mobbin 559.700 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Booking.com — tidak ada file CSS layar Booking.com yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spin 5s linear infinite, dot-loader-fade .75s infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: durasi/easing animasi layar (status bar, H1, badan, titik paginasi, "Skip") — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Status bar "9:41" hitam; "×" kiri atas dan "Help Center" biru kanan atas; ikon taksi garis biru di tengah di atas heading; H1 "Trusted taxis around the world" (dua baris); badan "Airport transfers or city trips – travel with experienced local drivers from our global network of taxi partners" (tanpa titik di akhir); tiga titik paginasi (pertama biru solid); "Skip" biru di tengah dekat bawah; TIDAK ADA home indicator, TIDAK ADA tab bar.

## Layar (urutan baca)
1. Status bar "9:41".
2. "Help Center" ("×" di kiri atas).
3. H1: "Trusted taxis around the world".
4. "Airport transfers or city trips – travel with experienced local drivers from our global network of taxi partners".
5. "Skip".

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Ikon taksi dibangun sebagai bentuk garis CSS, bukan gambar. Label Mobbin TIDAK dibangun sebagai konten layar. En dash (–) setelah "trips" dan ketiadaan titik di akhir badan dibangun persis sebagaimana di laporan.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | "×" + "Help Center" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | H1 "Trusted taxis around the world" + ikon taksi (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Teks badan "Airport transfers..." (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Tiga titik paginasi (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | "Skip" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Tidak ada home indicator / tab bar (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Booking.com iOS Feature Info Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Tag layar: "Feature Info".
- Terminal: halaman Mobbin 559.700 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Kartu carousel 2 (Citi Bike), 16 (Matter), 18 (Places) tanpa judul tautan — hanya brand + tag; tag carousel sebagian terpotong di baris kartu (bukan di gambar ponsel).
