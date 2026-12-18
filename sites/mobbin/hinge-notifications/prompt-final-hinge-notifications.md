# Prompt Final — Halcyon Co 84 iOS Halcyon Co 84 (batch 283, #1413, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://halcyonco84.example — dicek terminal 1 Des 2026, halaman Mobbin 409.479 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Halcyon Co 84 — tidak ada file CSS layar Halcyon Co 84 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spin 5s linear infinite, dot-loader-fade .75s infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: durasi/easing animasi layar (status bar, H1, chip, kartu foto, tab bar, home indicator) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Status bar "9:41"; kartu "Likes You" (H1 "Likes You", "Your profile is seen sooner" + ikon "i", chip "Recent" terpilih / "Your type" / "Last active" / "Nea" terpotong); kartu foto ("Liked your photo" miring, panel foto, "Ivan"); baris kedua setengah tersembunyi ("Liked your photo" / "You just met the fun…"); tab bar arang gelap (ikon saja, badge "50+" dan "3"); home indicator putih di bawah tab bar.

## Layar (urutan baca)
1. Status bar "9:41".
2. H1: "Likes You".
3. "Your profile is seen sooner".
4. "Recent" / "Your type" / "Last active" / "Nea".
5. "Liked your photo" (gelembung).
6. "Ivan".
7. "Liked your photo" / "You just met the fun…".
8. Tab bar: "50+" / "3".

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Kartu foto dibangun sebagai panel berlabel, bukan gambar. Label Mobbin TIDAK dibangun sebagai konten layar. "Halcyon Co 84" TIDAK dibangun sebagai heading — heading layar adalah "Likes You". Chip "Nea" dibangun persis "Nea", kata lengkapnya tidak dilengkapi. Baris kedua dibangun setengah tersembunyi di atas tab bar, sebagaimana di file sumber.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | H1 "Likes You" + "Your profile is seen sooner" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Chip filter "Recent" / "Your type" / "Last active" / "Nea" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Kartu foto "Liked your photo" + "Ivan" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Baris kedua setengah tersembunyi (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tab bar + badge "50+" / "3" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Home indicator putih (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Halcyon Co 84 iOS Halcyon Co 84 Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Tag layar: "Chip", "Misc".
- Terminal: halaman Mobbin 409.479 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Carousel live hanya 8 kartu (bukan 18); chip "Nea" terpotong; fungsi ikon tab bar ber-badge tidak terkonfirmasi.
