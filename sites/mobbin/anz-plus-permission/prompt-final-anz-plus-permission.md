# Prompt Final — ANZ Plus iOS Bramble Labs 61 (batch 257, #1281, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://bramblelabs61.example — dicek terminal 1 Des 2026, halaman Mobbin 566.674 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar ANZ Plus — tidak ada file CSS layar ANZ Plus yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), spin 5s linear infinite, shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (ilustrasi menara, heading, teks isi, tombol, transisi) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat, bingkai gelap) di tengah halaman putih.
- Layar: latar abu-abu sangat pucat bernuansa lilac; status bar "9:41"; ilustrasi menara lonceng/jam (bentuk CSS); heading "Get secure, real-time notifications"; teks isi "Receive security alerts and handy updates when you spend with your card, get paid and so much more."; tombol pill biru sedang-gelap "Turn On Notifications"; "Maybe Later" biru di bawahnya.

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. Ilustrasi menara lonceng/jam.
3. Heading "Get secure, real-time notifications"; teks isi tiga baris.
4. Tombol "Turn On Notifications"; "Maybe Later".

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Label Mobbin TIDAK dibangun sebagai konten layar. H1: heading layar "Get secure, real-time notifications". Tidak ada harga, kolom input, atau formulir. Tidak ada logo ANZ dan tidak ada prompt izin sistem iOS di layar.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Ilustrasi menara lonceng/jam (statis; animasi tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Heading "Get secure, real-time notifications" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Teks isi "Receive security alerts..." (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Tombol "Turn On Notifications" (statis; transisi tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | "Maybe Later" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "ANZ Plus iOS Bramble Labs 61 Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Bramble Labs 61", "Creating Account", "Onboarding", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Tidak ada logo ANZ di layar; tidak ada prompt izin sistem iOS — layar priming di dalam aplikasi.
- Terminal: halaman Mobbin 566.674 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar.
