# Prompt Final — Northbound North iOS Signup (batch 262, #1308, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://northboundnorth.example — dicek terminal 1 Des 2026, halaman Mobbin 524.531 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Northbound North — tidak ada file CSS layar Northbound North yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), spin 5s linear infinite, shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (baris navigasi, heading, kolom teks, baris legal, tombol, home indicator, transisi antar layar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Layar: latar putih polos; chevron kembali "<" kiri + "Already have an account? Log in" kanan; heading "Welcome to Northbound North" (H1); subteks "Create an account to access meditations, sleep sounds, music to help you focus, and more."; empat kolom teks KOSONG ("First name*", "Last name*", "Email address*", "Password (8+ characters)*"); baris legal "By continuing, you agree to Northbound North's Terms & Conditions and Privacy Policy." ("Terms & Conditions" dan "Privacy Policy" biru); tombol pill biru terang "Continue"; tombol pill krem pucat "Continue with SSO"; teks "or"; tiga tombol lingkaran sosial (Apple hitam, Facebook biru, Google putih); home indicator hitam.

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. "<" + "Already have an account? Log in".
3. "Welcome to Northbound North" (H1).
4. "Create an account to access meditations, sleep sounds, music to help you focus, and more."
5. "First name*", "Last name*", "Email address*", "Password (8+ characters)*" (kolom kosong).
6. "By continuing, you agree to Northbound North's Terms & Conditions and Privacy Policy."
7. "Continue" (tombol).
8. "Continue with SSO" (tombol).
9. "or".
10. Tiga lingkaran sosial (Apple, Facebook, Google).
11. Home indicator hitam.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Keempat kolom HARUS kosong — JANGAN isi nilai apa pun (jangan isi value="password123" atau sejenisnya); tidak ada ikon mata di kolom Password. Logo sosial dibangun sebagai bentuk/huruf CSS. Label Mobbin TIDAK dibangun sebagai konten layar. H1: "Welcome to Northbound North". Abaikan pill "See similar" dan peredupan Mobbin saat scroll — layar dibangun lengkap.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Baris navigasi "<" + "Already have an account? Log in" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Heading "Welcome to Northbound North" + subteks (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Empat kolom teks kosong (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Baris legal "By continuing..." (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol "Continue" + "Continue with SSO" + "or" + sosial (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Northbound North iOS Signup Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Signup", "Creating Account", "Onboarding", "Subscribing & Upgrading", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 524.531 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar.
