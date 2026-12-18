# Prompt Final — Fathom Finance Prime iOS Fathom Finance Prime & Fathom Finance Prime (batch 276, #1376, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://fathomfinanceprime.example — dicek terminal 1 Des 2026, halaman Mobbin 446.382 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Fathom Finance Prime — tidak ada file CSS layar Fathom Finance Prime yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spinner .8s linear infinite, spin 5s linear infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, baris atas, saldo, titik paginasi, tombol aksi, kartu pertukaran, tab bar, home indicator, transisi antar layar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Layar: gradien vertikal biru royal terang → navy hampir hitam; status bar putih "9:41" + ikon sinyal/Wi-Fi/baterai; baris atas avatar + kolom pencarian "Search" + tombol chart/dompet; "Personal · All accounts"; H1 "$19.98" (".98" lebih kecil); pill "Accounts"; area kosong; tiga titik paginasi (tanpa penanda aktif); empat tombol aksi "Add money" / "Move" / "Details" / "More"; kartu pertukaran gelap dengan dua baris "SGD → US dollar" / "Today, 23:27" / "+US$1.49" / "-$2" dan "See all"; bar "Products for you >"; tab bar Home (terpilih) / Invest / Payments / Crypto / Lifestyle; home indicator putih.

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. Avatar + kolom pencarian "Search" + tombol chart/dompet.
3. "Personal · All accounts" + H1 "$19.98" + pill "Accounts".
4. Tiga titik paginasi.
5. Tombol aksi "Add money" / "Move" / "Details" / "More".
6. Kartu pertukaran + "See all".
7. Bar "Products for you >" + tab bar + home indicator.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Avatar, bendera, dan ikon dibangun sebagai panel CSS. Label Mobbin TIDAK dibangun sebagai konten layar. Saldo/jumlah/waktu adalah teks statistik, BUKAN durasi. Label pertukaran di layar menampilkan literal "SGD → USD" — di build ditulis deskriptif "SGD → US dollar" sesuai aturan Jo 26 Nov 2026. Tidak ada kartu produk yang dibangun (tidak ada di sumber). Titik paginasi dibangun tanpa penanda aktif.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Baris atas: avatar + kolom pencarian "Search" + tombol chart/dompet (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Saldo H1 "$19.98" + "Personal · All accounts" + pill "Accounts" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Tiga titik paginasi carousel (statis; titik aktif tidak pasti) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Empat tombol aksi "Add money" / "Move" / "Details" / "More" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Kartu pertukaran "SGD → USD" + "See all" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Bar "Products for you >" + tab bar + home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Fathom Finance Prime iOS Fathom Finance Prime & Fathom Finance Prime Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Fathom Finance Prime & Fathom Finance Prime", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 446.382 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Gradien tampak redup di tampilan yang di-scroll (penyebab tidak terverifikasi); build memakai gradien biru cerah seperti tampilan atas utama. Literal "USD" di label pertukaran ("SGD → USD") ditulis deskriptif "SGD → US dollar" di build.
