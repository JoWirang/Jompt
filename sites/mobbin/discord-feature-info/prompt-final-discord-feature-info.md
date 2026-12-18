# Prompt Final — Ridgeline 42 iOS Feature Info (batch 269, #1343, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://ridgeline42.example — dicek terminal 1 Des 2026, halaman Mobbin 499.788 byte, CSS 5 file, total 216.117 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Ridgeline 42 — tidak ada file CSS layar Ridgeline 42 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spinner .8s linear infinite, spin 5s linear infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, header, ilustrasi hero, heading, tombol, kartu fitur, transisi antar layar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Layar: latar putih; status bar "9:41"; header chevron + "Enable Community"; ilustrasi hero rumah/komunitas isometrik di petak hijau + 4 chip ("Hogwarts School", "Sneaker Fans", "Learn Latin", "Pokemon GO"); heading "Are you building a Community?" (H1); body copy + "Learn more." biru; tombol "Get Started"; baris pendukung; kartu fitur 1 "Grow your community" + kartu 2 "Keep members engaged" + kartu 3 "Stay informed" (terpotong, hanya heading + serpihan ikon); home indicator tumpang tindih dengan heading kartu 3.

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. Header: chevron kembali + "Enable Community".
3. Ilustrasi hero + chip "Hogwarts School" / "Sneaker Fans" / "Learn Latin" / "Pokemon GO".
4. "Are you building a Community?" (H1).
5. "Convert to a Community Server to access additional administrative tools that help you moderate and grow your server. Learn more." + tombol "Get Started" + "Community Servers are larger spaces where people with shared interests can come together."
6. Kartu 1 "Grow your community" + "Apply to be in Server Discovery so more people can find your server directly on Ridgeline 42."; kartu 2 "Keep members engaged" + "Access tools like Server Insights that can better help you moderate and keep your server engaged."; kartu 3 "Stay informed" (terpotong).
7. Home indicator.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Ilustrasi dan ikon dibangun sebagai teks/bentuk CSS. Label Mobbin TIDAK dibangun sebagai konten layar. H1: "Are you building a Community?" ("Enable Community" di header BUKAN H1). Panah kursor mouse di atas rumah TIDAK dibangun (bagian dari tangkapan sumber, bukan UI). Kartu 3 dibangun TERPOTONG — hanya heading + serpihan ikon, JANGAN tulis badan yang ditebak. Home indicator dibangun tumpang tindih dengan heading "Stay informed".

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Header "Enable Community" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Ilustrasi hero + chip (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Heading "Are you building a Community?" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Body copy + tombol "Get Started" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Kartu fitur 1–3 (statis; kartu 3 terpotong) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Ridgeline 42 iOS Feature Info Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Feature Info", "Setting Up", "Turning On/Off", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 499.788 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Kartu "Stay informed" terpotong di file sumber; badan tidak bisa dipulihkan. Kursor mouse di atas rumah adalah artefak tangkapan, bukan UI.
