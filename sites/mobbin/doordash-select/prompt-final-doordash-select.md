# Prompt Final — Bramble Labs 25 iOS Select (batch 273, #1361, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://bramblelabs25.example — dicek terminal 1 Des 2026, halaman Mobbin 428.049 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Bramble Labs 25 — tidak ada file CSS layar Bramble Labs 25 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spinner .8s linear infinite, spin 5s linear infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, baris pencarian, carousel "Epic deals", heading, bottom sheet, opsi kematangan, tombol "Request", transisi antar layar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Layar: status bar abu-abu muda "9:41"; baris pencarian "←" + kolom "Search Safeway"; heading "Epic deals" + tombol panah "→"; carousel "Epic deals" tiga kartu (kartu promosi navy "EPIC DEALS ONLY ON DASHPASS"; kartu alpukat "Ripeness", "56% off", "with DashPass", "$0.88" / "$2.00" dicoret, "Medium Avocado", "(each)", badge "1×"; kartu kanan terpotong "30% off", "with DashPass", "$3.00" / "$4.29" dicoret, "12 ct", "Lucerne Cage", "Extra Large W…"); heading "Fruits" + tombol panah "→"; bottom sheet putih dengan drag handle, H1 "Do you have a preference?", subteks "Your Dasher will see if it's available", tiga opsi "Firm" / "Almost ripe" / "Ripe" (terpilih, pill hitam), tombol merah "Request"; tidak ada home indicator.

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. "Search Safeway".
3. "Epic deals" + carousel tiga kartu.
4. "Fruits".
5. "Do you have a preference?" (H1) + "Your Dasher will see if it's available".
6. "Firm" / "Almost ripe" / "Ripe".
7. "Request".

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Foto produk, karton telur, dan alpukat dibangun sebagai teks/panel CSS. Label Mobbin TIDAK dibangun sebagai konten layar. H1: "Do you have a preference?". Kartu kanan dibangun persis sebagaimana terpotong ("Extra Large W…"), nama lengkap TIDAK ditebak. TIDAK ADA home indicator, tombol tutup "×" di bottom sheet, stepper kuantitas selain badge "1×", harga total, atau tombol checkout di layar.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Baris pencarian "Search Safeway" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Carousel "Epic deals" (statis, tidak ada gerakan terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Heading "Epic deals" + "Fruits" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Bottom sheet "Do you have a preference?" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Opsi kematangan "Firm" / "Almost ripe" / "Ripe" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Tombol "Request" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Bramble Labs 25 iOS Select Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Select", "Selecting & Choosing", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 428.049 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Kartu produk kanan terpotong di file sumber Mobbin itu sendiri ("Extra Large W…", nama lengkap tidak terbaca dan tidak ditebak).
