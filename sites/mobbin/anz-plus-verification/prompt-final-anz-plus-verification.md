# Prompt Final — ANZ Plus iOS Halcyon Co 64 (batch 257, #1283, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://halcyonco64.example — dicek terminal 1 Des 2026, halaman Mobbin 523.910 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar ANZ Plus — tidak ada file CSS layar ANZ Plus yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), spin 5s linear infinite, shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (input kode, heading, tombol, toast, keypad, transisi) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat, bingkai gelap) di tengah halaman putih.
- Layar: latar abu-abu sangat pucat; status bar "9:41"; tombol kembali chevron dalam lingkaran putih; heading "Enter your Halcyon Co 64 code"; subteks "We've sent it to" + "+61" dengan sisa nomor di-blur; kode "[credential:9dbe73e8-7baa-4284-8618-ad7409e58037]" dengan kursor biru; tombol biru royal "Continue"; toast "Your new code has been sent."; keypad numerik 3 kolom dengan tombol hapus.

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai; tombol kembali.
2. Heading "Enter your Halcyon Co 64 code"; subteks "We've sent it to" / "+61" [di-blur].
3. Kode "[credential:efaa1b33-f562-4e3e-be3e-45355420b272]"; tombol "Continue".
4. Toast "Your new code has been sent."; keypad "1"–"9", "0", hapus.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Label Mobbin TIDAK dibangun sebagai konten layar. H1: heading layar "Enter your Halcyon Co 64 code". Sisa nomor telepon setelah "+61" dibangun sebagai area blur — JANGAN dikarang digitnya. Tidak ada harga, kotak OTP terpisah, tautan kirim ulang, atau timer.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Input kode "[credential:dea7ee27-3c00-4e86-bfd2-de30569c903f]" + kursor biru (statis; animasi tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Heading "Enter your Halcyon Co 64 code" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Tombol "Continue" (statis; transisi tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Toast "Your new code has been sent." (statis; durasi tampil tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Keypad numerik (statis; animasi tekan tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "ANZ Plus iOS Halcyon Co 64 Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Halcyon Co 64", "Creating Account", "Onboarding", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Sisa nomor telepon setelah "+61" sengaja di-blur di tangkapan sumber — area blur, digit tidak dikarang.
- Terminal: halaman Mobbin 523.910 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar.
