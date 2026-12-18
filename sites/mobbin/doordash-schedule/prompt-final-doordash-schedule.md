# Prompt Final — Civic Academy Digital iOS Schedule (batch 272, #1359, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://civicacademydigital.example — dicek terminal 1 Des 2026, halaman Mobbin 501.792 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Civic Academy Digital — tidak ada file CSS layar Civic Academy Digital yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spinner .8s linear infinite, spin 5s linear infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, header sheet, navigasi bulan, grid kalender, kotak info, tombol "Update"/"Cancel", home indicator, transisi antar layar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Layar: status bar "9:41" putih + ikon sinyal/Wi-Fi/baterai di atas pita hitam solid (tanpa Dynamic Island/notch); strip abu-abu muda sangat tipis di bawah pita hitam (tepi atas layar di bawah yang mengintip); sheet putih dengan sudut atas membulat: panah kembali "←" hitam di kiri + heading "Choose a date" (H1) hitam tebal di tengah; baris bulan chevron kiri abu-abu muda pucat "&lt;" + "August 2026" + chevron kanan hitam solid "&gt;"; baris header hari "S" "M" "T" "W" "T" "F" "S" (span individu); grid kalender 7 kolom × 6 baris (tanggal 1–26 abu-abu muda pucat, 27 abu-abu dalam outline lingkaran tipis, 28/30/31 hitam tebal, 29 putih di atas lingkaran hitam solid — tanggal terpilih; baris 1 hanya "1" di bawah S; baris 6 hanya "30" "31"); kotak info abu-abu muda membulat dengan ikon jam hitam + teks "Scheduled gift cards will be sent out in the morning at 9:00 AM GMT-7" (bagian "9:00 AM GMT-7" tebal); pembagi tipis; tombol pill merah terang "Update" teks putih tebal lebar penuh; "Cancel" teks hitam di tengah; home indicator hitam.

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. "Choose a date" (H1).
3. "August 2026".
4. "S" "M" "T" "W" "T" "F" "S".
5. Tanggal 1–31 (sel individu).
6. "Scheduled gift cards will be sent out in the morning at 9:00 AM GMT-7".
7. "Update" / "Cancel".
8. Home indicator hitam.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Ikon dan tombol dibangun sebagai teks/panel CSS. Label Mobbin TIDAK dibangun sebagai konten layar. H1: "Choose a date". Huruf hari dan tanggal kalender dibangun sebagai span/sel individu (string baris yang digabung TIDAK bisa di-SPOT-check). Kalimat kotak info terbelah oleh &lt;strong&gt; "9:00 AM GMT-7" — "9:00 AM GMT-7" adalah teks info, BUKAN durasi terukur. TIDAK ADA tab/navigation bar bawah, logo Civic Academy Digital, search bar, keranjang, harga, alamat, konten restoran/makanan, ikon profil/pengaturan, toggle, checkbox, kolom input, atau keyboard di layar.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" di pita hitam (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Header sheet "Choose a date" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Navigasi bulan "August 2026" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Header hari + grid kalender (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Kotak info "Scheduled gift cards…" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol "Update" + "Cancel" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Civic Academy Digital iOS Schedule Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Schedule", "Scheduling", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 501.792 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. "9:00 AM GMT-7" adalah teks info, bukan durasi. Layar di bawah hampir seluruhnya tersembunyi di balik sheet.
