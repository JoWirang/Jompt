# Prompt Final — Cinder Works 38 iOS Dark Mode (batch 272, #1357, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://cinderworks38.example — dicek terminal 1 Des 2026, halaman Mobbin 459.069 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Cinder Works 38 — tidak ada file CSS layar Cinder Works 38 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spinner .8s linear infinite, spin 5s linear infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, header, baris tab, heading, grid item, banner, navigation bawah, home indicator, transisi antar layar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px) di tengah halaman putih, latar layar hitam/charcoal sangat gelap.
- Layar: status bar "9:41" putih + panah lokasi + pill Dynamic Island hitam + ikon sinyal/Wi-Fi/baterai putih; header aplikasi "X" putih dalam lingkaran abu-abu gelap, judul "El Grullense Grill" putih tebal di tengah, hati + "⋯" putih dalam lingkaran abu-abu gelap; baris tab ikon daftar + ikon pencarian + "Most Ordered" putih tebal bergaris bawah (aktif) + "Beverages/Bebidas" abu-abu; heading "Featured Items" (H1) putih tebal besar + "See all (25)" merah/oranye di kanan; grid 3 kolom × 2 baris item makanan (foto sebagai panel warna CSS berlabel, tombol "+" lingkaran hitam, nama putih tebal, harga putih + jempol "% (jumlah)" abu-abu muda, badge "#2 Most Liked" / "#3 Most Liked" pill abu-abu gelap); kolom ketiga terpotong di tepi kanan ("Super…" / "$14.0…", "Califo…" / "$15.0…"); banner merah gelap/maroon "Earn credit by sharing a photo of select items" dengan ikon kamera putih dan chevron "›"; navigation bawah charcoal gelap "Home" (merah, aktif) / "Pickup" / "Browse" / "Me" (abu-abu); home indicator putih.

## Layar (urutan baca)
1. Status bar "9:41" + panah lokasi + Dynamic Island + ikon sinyal/Wi-Fi/baterai.
2. "El Grullense Grill" (header).
3. "Most Ordered" / "Beverages/Bebidas".
4. "Featured Items" (H1) / "See all (25)".
5. "Super Burrito" "$14.50" "89% (46)" "#2 Most Liked" / "Meaty Fries" "$14.00" "89% (38)" "#3 Most Liked" / "Super…" "$14.0…" / "Regular Burrito" "$13.50" "78% (19)" / "Aguas Frescas" "$6.00" "90% (21)" / "Califo…" "$15.0…".
6. "Earn credit by sharing a photo of select items".
7. "Home" / "Pickup" / "Browse" / "Me".
8. Home indicator putih.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Foto makanan dan ikon dibangun sebagai teks/panel CSS. Label Mobbin TIDAK dibangun sebagai konten layar. H1: "Featured Items". Nama dan harga kolom ketiga dibangun persis sebagaimana terpotong ("Super…", "$14.0…", "Califo…", "$15.0…") — JANGAN tebak nama lengkap atau digit akhir harga. Strip Mobbin "curated by Mobbin" TIDAK dibangun. TIDAK ADA tombol/total keranjang, alamat pengiriman, waktu pengiriman, search bar, banner promo, header rating/jarak restoran, atau baris ketiga item di layar.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" + Dynamic Island (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Header "El Grullense Grill" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Baris tab "Most Ordered" / "Beverages/Bebidas" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Heading "Featured Items" + "See all (25)" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Grid item makanan 2 baris (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Banner merah "Earn credit…" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Navigation bawah + home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Cinder Works 38 iOS Dark Mode Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Dark Mode", "Switching to Dark Mode", pill "See similar" (UI Mobbin), bagian "Explore similar screens", strip "curated by Mobbin".
- Terminal: halaman Mobbin 459.069 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Kolom ketiga grid terpotong di file sumber Mobbin itu sendiri (720 × 1681 px); nama penuh dan digit akhir harga tidak ditebak. Dynamic Island nyaris tak terlihat di hitam.
