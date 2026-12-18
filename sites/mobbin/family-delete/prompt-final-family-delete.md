# Prompt Final — Harbor Craft 14 iOS Delete (batch 265, #1321, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://harborcraft14.example — dicek terminal 1 Des 2026, halaman Mobbin 534.317 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Harbor Craft 14 — tidak ada file CSS layar Harbor Craft 14 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), spin 5s linear infinite, shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, heading, kartu wallet, blok peringatan, tombol "Continue", transisi antar layar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman abu-abu muda.
- Layar: latar putih; status bar "9:41" hitam; heading "Remove Wallet" (H1) di tengah; subteks dua baris abu-abu; kartu wallet gradien merah-pink (ikon asterisk, "0xdeaf…fb8b" + ikon salin, "Sam's" + "$17.94", pill "Backed Up"); blok peringatan abu-abu sangat pucat; tombol pill merah koral "Continue"; home indicator gelap.

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. "Remove Wallet" (H1).
3. "This wallet will be permanently removed from your device."
4. Kartu wallet: "0xdeaf…fb8b", "Sam's", "$17.94", "Backed Up".
5. Peringatan: "Make sure you've backed up your wallet manually or with iCloud, otherwise you will lose access forever."
6. Tombol "Continue".
7. Home indicator.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Kartu wallet dan ikon dibangun sebagai bentuk CSS. Label Mobbin TIDAK dibangun sebagai konten layar. H1: "Remove Wallet". Layar dibangun dengan warna penuh — abaikan overlay peredupan putih Mobbin saat scroll. Teks peringatan dibangun abu-abu muda rendah kontras sebagaimana di sumber.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Heading "Remove Wallet" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Subteks "This wallet will be permanently removed from your device." (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Kartu wallet gradien (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Blok peringatan (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol "Continue" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Harbor Craft 14 iOS Delete Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", tag "Delete", "Deleting & Removing", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 534.317 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Overlay peredupan putih Mobbin saat scroll diabaikan; layar dibangun dengan warna penuh.
