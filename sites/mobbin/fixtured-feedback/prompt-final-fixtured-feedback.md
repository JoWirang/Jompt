# Prompt Final — Ridgeline 232 iOS Ridgeline 232 (batch 271, #1355, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://ridgeline232.example — dicek terminal 1 Des 2026, halaman Mobbin 523.486 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Ridgeline 232 — tidak ada file CSS layar Ridgeline 232 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spinner .8s linear infinite, spin 5s linear infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, sheet, heading, tombol tutup, kartu alasan, area abu-abu bawah, transisi antar layar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Layar: bottom sheet umpan balik pembatalan, bukan halaman aplikasi penuh; latar abu-abu muda dingin pucat / abu-abu lavender sangat pucat; strip sempit di belakang status bar abu-abu sedang sedikit lebih gelap; status bar "9:41" hitam; sheet besar dengan sudut atas membulat: heading "Why are you cancelling?" (H1) di tengah dekat atas sheet; tombol tutup lingkaran putih berisi "×" hitam di kanan atas sheet; kartu persegi panjang membulat putih berisi enam baris — "Too expensive" / "Don't use the app" (apostrof lurus) / "Not valuable enough" / "Missing sports/competitions" / "Missing features" / "Other" — dipisahkan garis pembagi horizontal abu-abu muda yang sangat tipis, tanpa ikon/radio/checkbox/checkmark/chevron/highlight, tanpa baris terpilih; di bawah kartu area abu-abu pucat kosong (~setengah bawah) dengan sudut bawah membulat sheet di paling bawah.

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. "Why are you cancelling?" (H1) + tombol tutup "×".
3. "Too expensive".
4. "Don't use the app".
5. "Not valuable enough".
6. "Missing sports/competitions".
7. "Missing features".
8. "Other".
9. Area abu-abu kosong bawah.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Sheet dan tombol dibangun sebagai panel/teks CSS. Label Mobbin TIDAK dibangun sebagai konten layar. H1: "Why are you cancelling?" (apostrof lurus di "Don't use the app"). Panah mouse-pointer hitam yang terlihat di beberapa screenshot adalah pointer browser live, BUKAN terpanggang di gambar — TIDAK dibangun. TIDAK ADA bar home indicator, navigation/tab bar bawah, tombol kembali, tombol konfirmasi/lanjutkan/kirim, kolom teks, branding/logo/ilustrasi, state terpilih/dicentang, atau kolom entri teks "Other".

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Sheet + heading "Why are you cancelling?" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Tombol tutup "×" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Kartu putih + baris "Too expensive" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Baris "Don't use the app" + "Not valuable enough" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Baris "Missing sports/competitions" + "Missing features" + "Other" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Area abu-abu kosong bawah sheet (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Ridgeline 232 iOS Ridgeline 232 Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Ridgeline 232", "Cancel", "Canceling Subscription", "Giving Ridgeline 232", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 523.486 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Nilai hex warna abu-abu tidak diukur; warna adalah deskripsi visual saja.
