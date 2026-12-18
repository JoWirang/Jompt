# Prompt Final — Alder Systems 66 iOS Empty State (batch 256, #1276, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://aldersystems66.example — dicek terminal 1 Des 2026, halaman Mobbin 520.994 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Alder Systems 66 — tidak ada file CSS layar Alder Systems 66 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), spin 5s linear infinite, shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (ilustrasi, segmented, tab bar, transisi) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat, bingkai gelap) di tengah halaman putih.
- Layar: latar putih polos; status bar "9:41"; kontrol segmented "Today" (terpilih, pill arang) / "Upcoming" (pill abu-abu sangat muda); ilustrasi buku terbuka (bentuk CSS); pesan "You don't have any reservations" dua baris; tab bar 5 tab ("Today" aktif pink #FF385C, "Calendar", "Listings", "Messages", "Menu" dengan titik notifikasi pink); home indicator hitam.

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. Segmented "Today" / "Upcoming".
3. Ilustrasi buku terbuka; pesan "You don't have any reservations".
4. Tab bar: "Today", "Calendar", "Listings", "Messages", "Menu".

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Label Mobbin TIDAK dibangun sebagai konten layar. TIDAK ada H1 di layar (tidak ada judul halaman) — pesan dibangun sebagai paragraf. Tidak ada harga, kolom pencarian, tombol, atau call-to-action.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Ilustrasi buku 3D (statis; animasi tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Kontrol segmented "Today"/"Upcoming" (statis; transisi tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Tab bar bawah (statis; transisi tab tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Titik notifikasi "Menu" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Pesan "You don't have any reservations" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Alder Systems 66 iOS Empty State Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Empty State", "Switching Account", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Panah hitam kecil di atas buku pada beberapa screenshot adalah kursor mouse browser, bukan bagian layar.
- Terminal: halaman Mobbin 520.994 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar.
