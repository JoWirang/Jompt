# Prompt Final — Booking.com iOS Solstice Stay 56 (batch 283, #1414, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://solsticestay56.example — dicek terminal 1 Des 2026, halaman Mobbin 531.243 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Booking.com — tidak ada file CSS layar Booking.com yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spin 5s linear infinite, dot-loader-fade .75s infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: durasi/easing animasi layar (status bar, H1, kotak kode, tombol) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Pita header biru gelap (status bar "9:41" putih, "< Back" putih); H1 "Verify your email address"; "We sent a Solstice Stay 56 code to" + tebal "hello@solsticestay56.example." + "Enter this code to continue."; enam kotak kode "[credential:93fd008d-1c7f-4e53-883b-6c0b7fa983bc]" (terakhir ber-border biru = fokus); tombol biru "Verify email"; teks abu-abu kecil "Didn't get an email? Check your spam folder or request another code in 27 seconds"; tautan biru "Back to sign-in"; separuh bawah layar kosong putih; TIDAK ADA home indicator, TIDAK ADA tab bar.

## Layar (urutan baca)
1. Status bar "9:41".
2. "< Back".
3. H1: "Verify your email address".
4. "We sent a Solstice Stay 56 code to hello@solsticestay56.example. Enter this code to continue."
5. "F" / "V" / "E" / "V" / "4" / "C".
6. "Verify email".
7. "Didn't get an email? Check your spam folder or request another code in 27 seconds".
8. "Back to sign-in".

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Label Mobbin TIDAK dibangun sebagai konten layar. Apostrof LURUS di "Didn't" dibangun persis sebagaimana di laporan. URL gambar bytescale TIDAK dibangun (terpotong di inspeksi).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" putih di pita biru (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | "< Back" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | H1 "Verify your email address" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Teks "We sent a Solstice Stay 56 code to..." + email tebal (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Enam kotak kode "[credential:129d72a3-37a1-4e63-a44f-32a36bf158c8]" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol "Verify email" + tautan "Back to sign-in" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Tunggu kirim ulang "request another code in 27 seconds" — interval tunggu yang DINYATAKAN aplikasi (27 detik, dinyatakan di layar, bukan diukur) | 27 detik (dinyatakan di layar, bukan diukur) | tidak tercatat | Terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=4, B=6, X=0. Filled: 7/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Booking.com iOS Solstice Stay 56 Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Tag layar: "Solstice Stay 56", "Text Field", "Creating Account", "Logging In", "Onboarding".
- Terminal: halaman Mobbin 531.243 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Baris §8A 7 adalah pengecualian stated-wait (preseden b281 "8s"). Carousel 19 kartu (bukan 18); URL gambar terpotong, tidak dibangun.
