# Prompt Final — Northbound 29 iOS Northbound 29 & Northbound 29 (batch 272, #1358, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://northbound29.example — dicek terminal 1 Des 2026, halaman Mobbin 503.583 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Northbound 29 — tidak ada file CSS layar Northbound 29 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spinner .8s linear infinite, spin 5s linear infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, header review, sheet, tooltip, chip, kolom teks, tombol "Done", keyboard, transisi antar layar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Layar: status bar "9:41" hitam + pill Dynamic Island hitam + ikon sinyal/Wi-Fi/baterai di atas latar abu-abu sangat muda; layar review di bawah meredup dengan chevron kembali "&lt;" dan heading "Add a review" (H1) di tengah; bottom sheet putih dengan sudut atas membulat dan pill handle seret abu-abu kecil, menutupi kira-kira dua pertiga bawah; tooltip coach-mark hitam (ikon sparkle putih, judul "Tags update automatically", body "These tags reflect key points from your review and will refresh as you type.", ekor segitiga menunjuk ke chip "Specific items"); chip "Taste" / "Portion" / "Freshness" / "Would order again?" / "Specific items" (outline lebih gelap, target coach mark); baris penulis avatar abu-abu + "Alex S" + pill "Everyone" dengan chevron bawah; label "Tell us more" tebal + "(optional)" abu-abu; kotak teks kosong besar; "Min characters: 25"; tombol pill merah koral/salmon "Done" di kanan di atas keyboard; keyboard iOS 4 baris (tombol sebagai span individu per tombol).

## Layar (urutan baca)
1. Status bar "9:41" + Dynamic Island + ikon sinyal/Wi-Fi/baterai.
2. "Add a review" (H1, layar di bawah yang meredup).
3. Tooltip "Tags update automatically" / "These tags reflect key points from your review and will refresh as you type."
4. "Taste" / "Portion" / "Freshness" / "Would order again?" / "Specific items".
5. "Alex S" / "Everyone".
6. "Tell us more" "(optional)" / kotak teks kosong / "Min characters: 25" / "Done".
7. Keyboard "Q" "W" "E" "R" "T" "Y" "U" "I" "O" "P" / "A" "S" "D" "F" "G" "H" "J" "K" "L" / shift "Z" "X" "C" "V" "B" "N" "M" hapus / ".?123" "space" "return".

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Ikon dan tombol dibangun sebagai teks/panel CSS. Label Mobbin TIDAK dibangun sebagai konten layar. H1: "Add a review" (heading layar review di bawah sheet — tooltip "Tags update automatically" BUKAN H1). Tombol keyboard dibangun sebagai span individu per tombol (string baris yang digabung TIDAK bisa di-SPOT-check). Kotak teks review dibangun KOSONG — tanpa placeholder, tanpa teks yang dimasukkan, tanpa kursor. TIDAK ADA rating bintang, foto, nama restoran/hidangan, harga, tombol kirim/post selain "Done", tombol tutup (×) di sheet, tab bar bawah, atau home indicator di layar.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" + Dynamic Island (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Header layar di bawah "Add a review" (meredup, statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Bottom sheet putih (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Tooltip coach-mark "Tags update automatically" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Chip tag + baris penulis/audiens (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Kolom teks review + "Min characters: 25" + tombol "Done" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Keyboard iOS (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Northbound 29 iOS Northbound 29 & Northbound 29 Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Northbound 29 & Northbound 29", "Coach Marks", "Reviewing & Rating", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 503.583 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Layar review di bawah hampir seluruhnya tertutup sheet dan meredup; tidak ada home indicator di gambar sumber.
