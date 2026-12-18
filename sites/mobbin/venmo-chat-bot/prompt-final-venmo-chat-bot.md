# Prompt Final — Halcyon Co 38 iOS Halcyon Co 38 Bot (batch 278, #1387, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://halcyonco38.example — dicek terminal 1 Des 2026, halaman Mobbin 520.768 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Halcyon Co 38 — tidak ada file CSS layar Halcyon Co 38 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spinner .8s linear infinite, spin 5s linear infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, header, bubble Halcyon Co 38, tautan, feedback, input) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih, latar layar putih seluruhnya.
- Status bar "9:41" hitam tebal; header Halcyon Co 38: "<" + H1 "Halcyon Co 38 Assistant" + sparkle biru, garis pemisah abu-abu muda; bubble biru "Hi, how do I add money to Halcyon Co 38?"; jawaban + daftar bernomor 1–5; "Limitations apply."; "Read more here:"; 5 tautan biru bergaris bawah; baris feedback "Did this resolve your question?" + thumbs-up/down; baris input hamburger + "Type a message". TIDAK ADA home indicator.

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. Header: "<" + "Halcyon Co 38 Assistant" + sparkle biru.
3. Bubble biru: "Hi, how do I add money to Halcyon Co 38?"
4. Jawaban: "You can add money to your Halcyon Co 38 balance through the app. Please note, this is not available on the web."
5. Daftar: "1. Go to the Me tab." / "2. Tap Add Money." / "3. Select From a bank or debit card." / "4. Enter the amount and choose your payment method." / "5. Tap Add."
6. "Limitations apply." / "Read more here:"
7. Tautan: "Adding Money to Your Halcyon Co 38 Balance" / "How to Transfer Money to a Bank Account" / "Sending & Requesting Money" / "Money in Your Halcyon Co 38 Account and Halcyon Co 38 Balance" / "Add Cash in Stores".
8. Feedback: "Did this resolve your question?" + thumbs-up/down.
9. Input: "Type a message" (placeholder).

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Ikon sparkle, thumbs, dan menu dibangun sebagai karakter/panel CSS, bukan gambar. Label Mobbin TIDAK dibangun sebagai konten layar. TIDAK ADA tombol kirim yang dibangun (tidak ada di layar). Tidak ada home indicator yang dibangun (tidak ada di layar). Efek fade saat scroll di halaman Mobbin TIDAK dibangun — build memakai opacity penuh.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Header "Halcyon Co 38 Assistant" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Bubble Halcyon Co 38 biru (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Jawaban + daftar bernomor (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Lima tautan biru (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Baris feedback "Did this resolve your question?" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Baris input "Type a message" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Halcyon Co 38 iOS Halcyon Co 38 Bot Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Layar ini TIDAK punya tag di halaman Mobbin.
- Terminal: halaman Mobbin 520.768 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Fade scroll adalah efek viewport halaman Mobbin, dibangun opacity penuh.
