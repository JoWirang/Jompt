# Prompt Final — Meridian Studio 77 iOS Meridian Studio 77 Code Meridian Studio 77 (batch 271, #1353, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://meridianstudio77.example — dicek terminal 1 Des 2026, halaman Mobbin 534.968 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Meridian Studio 77 — tidak ada file CSS layar Meridian Studio 77 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spinner .8s linear infinite, spin 5s linear infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, chevron kembali, heading, kolom entri kode, tombol panah, keypad, home indicator, transisi antar layar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Layar: latar putih di ~dua pertiga atas, abu-abu muda (gaya #E5E5EA) di area keypad di bawah; status bar "9:41" hitam dengan panah layanan lokasi hitam kecil; chevron kembali "&lt;" hitam kecil di kiri atas; heading "What's the code?" (H1, apostrof lurus); subteks "Enter the code sent to +65 8379 4988" (nomor telepon dalam berat sedikit lebih tebal); enam underscore kosong; area putih kosong besar di tengah; tombol lingkaran ungu/indigo vivid solid di sisi kanan di atas keypad, berisi panah putih "→"; keypad numerik iOS standar 3 kolom × 4 baris (tombol sebagai span individu per tombol); home indicator hitam.

## Layar (urutan baca)
1. Status bar "9:41" + panah lokasi + ikon sinyal/Wi-Fi/baterai.
2. Chevron kembali "&lt;".
3. "What's the code?" (H1).
4. "Enter the code sent to +65 8379 4988".
5. Enam underscore kosong.
6. Area putih kosong besar.
7. Tombol panah lingkaran ungu "→".
8. Keypad "1" / "2 ABC" / "3 DEF" / "4 GHI" / "5 JKL" / "6 MNO" / "7 PQRS" / "8 TUV" / "9 WXYZ" / "0" + tombol hapus "⌫".
9. Home indicator hitam.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Tombol dan ikon dibangun sebagai teks/panel CSS. Label Mobbin TIDAK dibangun sebagai konten layar. H1: "What's the code?" (apostrof lurus). Nomor telepon dibangun persis "+65 8379 4988", tidak diformat ulang. Enam underscore dibangun KOSONG — tidak ada digit, tidak ada kursor, tidak ada kotak terisi. Tombol keypad dibangun sebagai span individu per tombol (string baris yang digabung TIDAK bisa di-SPOT-check). Sel kiri baris 4 keypad adalah ruang abu-abu kosong (tidak ada tombol). TIDAK ADA "Resend code", "Didn't get a code?", timer/countdown, teks bantuan/support, pesan error, tombol teks "Verify"/"Continue", logo/branding Meridian Studio 77, ilustrasi/foto, navigation/tab bar bawah, toolbar keyboard, tombol "Done", tombol globe/emoji di keypad.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Chevron kembali "<" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Heading "What's the code?" + subteks (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Kolom entri kode enam underscore (statis, kosong) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Area putih kosong tengah (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol panah lingkaran ungu (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Keypad numerik + home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Meridian Studio 77 iOS Meridian Studio 77 code Meridian Studio 77", subtitle "Meridian Studio 77 code Meridian Studio 77 field with number pad.", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Meridian Studio 77", "Button", "Text Field", "Creating Account", "Logging In", "Onboarding", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 534.968 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Tidak ada timer/countdown di layar.
