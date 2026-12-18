# Prompt Final — Halcyon Co 86 iOS Halcyon Co 86 (batch 275, #1374, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://halcyonco86.example — dicek terminal 1 Des 2026, halaman Mobbin 437.022 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Halcyon Co 86 — tidak ada file CSS layar Halcyon Co 86 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spinner .8s linear infinite, spin 5s linear infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, header, kolom pencarian, strip tab, kartu saldo, tombol aksi, daftar transaksi, kartu email, tab bar bawah, home indicator, transisi antar layar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Layar: status bar putih "9:41" + ikon sinyal/Wi-Fi/baterai; header avatar "JS" + H1 "Home" + ikon grafik/lonceng; kolom "Search"; strip tab "Accounts" (terpilih) / "Cards" / "nked" / "Stocks" / "Vaul"; kartu saldo "S$5" + chevron biru + bendera Singapura setengah lingkaran + "Singapore Dollar"; tombol aksi "Add money" / "Exchange" / "More"; heading "Transactions" + 2 baris ("Metal plan fee", "Today, 8:50 AM", "-S$19.99"; "Money added via", "··3279", "Today, 8:49 AM", "+S$24.99"); kartu "Confirm your email address" ("Verify your email to keep your" / "account extra secure", "×"); tombol biru tanpa label (hanya tepi atas terlihat); tab bar bawah "Home" (terpilih, biru) / "Transfer" / "Hub"; home indicator abu-abu gelap.

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. Header "JS" + H1 "Home" + ikon.
3. Kolom "Search" + strip tab.
4. Kartu saldo "S$5" + "Singapore Dollar".
5. Tombol aksi.
6. "Transactions" + 2 baris.
7. Kartu email + tombol biru tanpa label.
8. Tab bar bawah + home indicator.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Bendera Singapura dan ikon dibangun sebagai panel warna CSS. Tab "nked" dan "Vaul" dibangun persis sebagaimana di sumber — JANGAN dilengkapi. Tombol biru di bawah kartu email dibangun tanpa label (label TIDAK TERBACA, bukan ditebak). "S$5" / "-S$19.99" / "+S$24.99" / "Today, 8:50 AM" / "Today, 8:49 AM" adalah teks statistik/waktu, BUKAN durasi. Label Mobbin TIDAK dibangun sebagai konten layar.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Header avatar "JS" + H1 "Home" + ikon (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Kolom "Search" + strip tab (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Kartu saldo "S$5" + "Singapore Dollar" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Tombol aksi "Add money" / "Exchange" / "More" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Daftar "Transactions" 2 baris (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Kartu "Confirm your email address" + tombol biru tanpa label + tab bar + home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Halcyon Co 86 iOS Halcyon Co 86", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Halcyon Co 86", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 437.022 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Tab "nked"/"Vaul" dibangun persis terpotong; tombol biru tanpa label; bendera Singapura setengah lingkaran.
