# Prompt Final — Clearway 14 iOS Signup (batch 277, #1383, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearway14.example — dicek terminal 1 Des 2026, halaman Mobbin 530.068 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Clearway 14 — tidak ada file CSS layar Clearway 14 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spinner .8s linear infinite, spin 5s linear infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, indikator progres, kolom, tombol "Next", transisi antar layar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Status bar "9:41"; baris atas: chevron kembali + indikator progres 6 segmen (segmen keempat saat ini, pill biru gelap panjang); H1 "Add your account info"; subteks; kolom Email "hello@clearway14.example", Username "@clearway14", Password (titik tersamarkan) + tick + ikon mata; tautan "Helpful sign up information"; ruang putih kosong besar; checkbox tercentang + teks usia 18+; teks legal dengan tautan "E-Sign Disclosure and Consent"; tombol pill biru "Next". TIDAK ADA home indicator.

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. Chevron kembali "<" + indikator progres 6 segmen.
3. H1 "Add your account info".
4. Subteks "You can be paid by your username, email, or phone number."
5. Kolom Email "hello@clearway14.example".
6. Kolom Username "@clearway14".
7. Kolom Password (titik tersamarkan) + tick "✓" + ikon mata.
8. Tautan "Helpful sign up information".
9. Ruang putih kosong.
10. Checkbox tercentang + "I'm at least 18 years old and agree to the following terms:".
11. Teks legal "By clicking Next, I've read and agree to the E-Sign Disclosure and Consent to receive all communications electronically."
12. Tombol "Next".

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Ikon mata/tick dibangun sebagai panel CSS, bukan gambar. Label Mobbin TIDAK dibangun sebagai konten layar. Tidak ada home indicator yang dibangun (tidak ada di layar). Jumlah titik password tidak diklaim (tidak terverifikasi). Teks dan tombol dibangun tajam/jenuh seperti tampilan atas utama (pudar saat scroll adalah efek fade viewport, bukan sumber).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Indikator progres 6 segmen (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Heading H1 "Add your account info" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Kolom Email/Username/Password (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Tautan "Helpful sign up information" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Checkbox + teks legal (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Tombol "Next" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Clearway 14 iOS Signup Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Signup", "Creating Account", "Onboarding", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 530.068 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Jumlah titik password tidak terverifikasi; pudar saat scroll adalah efek fade viewport.
