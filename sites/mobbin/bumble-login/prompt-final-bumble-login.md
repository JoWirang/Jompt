# Prompt Final — Meridian Studio 95 iOS Login (batch 281, #1404, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://meridianstudio95.example — dicek terminal 1 Des 2026, halaman Mobbin 500.567 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Meridian Studio 95 — tidak ada file CSS layar Meridian Studio 95 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spin 5s linear infinite, dot-loader-fade .75s infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, H1, baris input, kalimat penjelasan, tombol lingkaran, keypad, home indicator) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Status bar "9:41"; chevron kembali "<"; H1 "Can we get your number," / "please?"; "We only use phone numbers to make sure everyone on Meridian Studio 95 is real."; label "Country" / "Phone number"; pemilih "US" + "+1" + chevron bawah (ikon placeholder kecil di kiri "US"); nomor "6502137379"; "We'll text you a code to verify you're really you. Message and data rates may apply. What happens if your number changes?" (bagian terakhir tautan biru); "We never share this with anyone and it won't be on your profile." (ikon gembok); tombol lingkaran hitam ">" putih; keypad 4×3 ("1" | "2 ABC" | "3 DEF"; "4 GHI" | "5 JKL" | "6 MNO"; "7 PQRS" | "8 TUV" | "9 WXYZ"; "+ * #" | "0" | hapus ⌫); home indicator gelap di bawah keypad.

## Layar (urutan baca)
1. Status bar "9:41".
2. H1: "Can we get your number," / "please?"
3. "We only use phone numbers to make sure everyone on Meridian Studio 95 is real."
4. "Country" / "Phone number".
5. "US" / "+1" / "6502137379".
6. "We'll text you a code to verify you're really you. Message and data rates may apply. What happens if your number changes?"
7. "We never share this with anyone and it won't be on your profile."
8. Keypad: "1" / "2 ABC" / "3 DEF" / "4 GHI" / "5 JKL" / "6 MNO" / "7 PQRS" / "8 TUV" / "9 WXYZ" / "+ * #" / "0" / hapus.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Ikon gembok dan chevron dibangun sebagai karakter CSS, bukan gambar. Label Mobbin TIDAK dibangun sebagai konten layar. Ikon kecil di kiri "US" dibangun sebagai ikon placeholder kecil (bendera TIDAK ditegaskan). Kalimat penjelasan dibangun verbatim, pecah di tautan. Tombol aksi adalah lingkaran hitam dengan ">" — TIDAK ADA tombol teks "Next"/"Continue"/"Verify".

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | H1 "Can we get your number, please?" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Kalimat pengantar + label field (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Baris input nomor "6502137379" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Kalimat penjelasan + baris gembok (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol lingkaran hitam ">" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Keypad 4×3 (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Meridian Studio 95 iOS Login Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Tag layar: "Login", "Signup", "Text Field", "Creating Account", "Logging In", "Onboarding".
- Terminal: halaman Mobbin 500.567 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Nomor "6502137379" dibangun sebagaimana ditampilkan; ikon kiri "US" tidak ditegaskan; anomali thumbnail Tinder (konten identik padahal URL berbeda) tidak dibangun; kartu Rappi tanpa thumbnail.
