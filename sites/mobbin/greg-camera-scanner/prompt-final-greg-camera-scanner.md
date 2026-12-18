# Prompt Final — Velora 45 iOS Velora 45 & Velora 45 (batch 271, #1352, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://velora45.example — dicek terminal 1 Des 2026, halaman Mobbin 538.964 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Velora 45 — tidak ada file CSS layar Velora 45 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spinner .8s linear infinite, spin 5s linear infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, wordmark, pill kontrol, panduan framing, pill petunjuk, tombol shutter, tab bar, home indicator, transisi antar layar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Layar: viewfinder hitam solid dan kosong; status bar "9:41" putih; wordmark "PlantVision" (H1 — "Plant" tebal, "Vision" berat biasa) dengan ikon daun hijau terang; pill kontrol vertikal tepi kanan "Scans" / "Flash" / "Upload"; panduan framing lingkaran putus (empat busur di posisi diagonal, celah di titik kardinal, bagian dalam hitam kosong); pill petunjuk "Try turning on some lights 🔦"; tombol shutter putih besar; tab bar "Schedule" / "Shop" / "Identify / Add" (aktif, hijau) / "Community" / "Profile"; home indicator putih.

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. "PlantVision" (H1).
3. "Scans" / "Flash" / "Upload" (pill kontrol vertikal).
4. Panduan framing lingkaran putus.
5. "Try turning on some lights 🔦".
6. Tombol shutter putih.
7. Tab bar "Schedule" / "Shop" / "Identify / Add" / "Community" / "Profile" + home indicator putih.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Ikon dan panduan framing dibangun sebagai teks/panel CSS. Label Mobbin TIDAK dibangun sebagai konten layar. H1: "PlantVision" (wordmark sebagai judul utama layar). Emoji torch dibangun sebagai entity numerik `&#128294;`. Strip "Velora 45" + "curated by Mobbin" TIDAK dibangun (watermark/footer ekspor Mobbin). Layar dibangun HITAM — abaikan overlay peredupan abu-abu Mobbin saat scroll dan pill "See similar" yang menutupi sebagian tab bar.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Wordmark "PlantVision" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Pill kontrol "Scans" / "Flash" / "Upload" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Panduan framing lingkaran putus (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Pill petunjuk "Try turning on some lights" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol shutter (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Tab bar + home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Velora 45 iOS Velora 45 & Velora 45 Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Velora 45 & Velora 45", "Toolbar", "Adding & Creating", "Uploading & Downloading", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 538.964 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Overlay peredupan abu-abu Mobbin saat scroll dan pill "See similar" diabaikan; layar dibangun hitam.
