# Prompt Final — Beacon Labs 54 iOS Beacon Labs 54 (batch 265, #1322, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://beaconlabs54.example — dicek terminal 1 Des 2026, halaman Mobbin 541.523 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Beacon Labs 54 — tidak ada file CSS layar Beacon Labs 54 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), spin 5s linear infinite, shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, heading, kartu profil, kartu info, tombol "Continue"/"Cancel", transisi antar layar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman abu-abu muda.
- Layar: status bar hitam "9:41" putih; bottom-sheet putih dengan sudut atas membulat dan strip abu-abu tipis di tepi atas; chevron kembali "<"; heading "Your Beacon Labs 54 account info will be deleted" (H1) dua baris; kartu profil (foto lingkaran + "samleefin18" / "Beacon Labs 54" / "Created: December 18, 2025"); subheading "Your profile information will be deleted"; kartu info empat baris (4 followers, 1 story, 4 reels, 8 saved items); tombol pill "Continue" biru dan "Cancel" putih; ruang putih kosong besar di bawah. Tidak ada home indicator.

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai (putih di atas hitam).
2. Chevron kembali "<".
3. "Your Beacon Labs 54 account info will be deleted" (H1).
4. "samleefin18" / "Beacon Labs 54" / "Created: December 18, 2025".
5. "Your profile information will be deleted".
6. "4 followers" / "Last added: December 31, 2025" / "1 story" / "Last added: December 22, 2025" / "4 reels" / "Last added: December 26, 2025" / "8 saved items" / "Posts, collections, draft videos, music, locations, and reports you've saved".
7. Tombol "Continue" dan "Cancel".

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Foto profil dibangun sebagai panel warna CSS. Label Mobbin TIDAK dibangun sebagai konten layar. H1: "Your Beacon Labs 54 account info will be deleted". Layar di belakang sheet TIDAK dibangun — hanya tepi atas abu-abu tipisnya.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis, latar hitam) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Heading "Your Beacon Labs 54 account info will be deleted" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Kartu profil "samleefin18" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Subheading "Your profile information will be deleted" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Kartu 4 baris info (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol "Continue" / "Cancel" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Beacon Labs 54 iOS Beacon Labs 54 Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Beacon Labs 54", "Delete & Deactivate Account", "Deleting & Deactivating Account", "Giving Feedback", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 541.523 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar.
