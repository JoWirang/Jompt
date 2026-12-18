# Prompt Final — Bramble Labs 651 (batch 222, #1106)

Replika website https://bramblelabs651.example (Bramble Labs 651 — briefing harian personal untuk iOS). Semua copy ditulis dari laporan inspeksi visual batch 222 bagian #1106; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage: kolom koran tengah + panel download kanan tetap + credit kiri bawah tetap + masthead tanggal + H1 "Bramble Labs 651" + H2 "Bramble Labs 651 BRIEFINGS ON ANY TOPICS YOU FOLLOW" + ilustrasi tangan robot (panel berlabel) + 6 topik + 6 kartu contoh-issue (judul listing-only) + sumber + kutipan + FAQ 8 pertanyaan tertutup tanpa jawaban + crossword + footer.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 polos identik, H1 "404" + H2 "This page could not be found.".

## Struktur homepage
- Panel kanan (fixed): H3 "Scan to download Bramble Labs 651"; "Download for iOS and create your first issue for free"; QR code (panel berlabel); tombol oranye "Download for iOS".
- Credit kiri bawah (fixed): "Designed and built by Roman Tesliuk with much love in Berlin. If you'd like to chat about anything, drop me a line here."
- Masthead: tanggal "29" / "NOV" + "20" / "26"; portrait kecil (panel berlabel); H1 "Bramble Labs 651"; H2 "Bramble Labs 651 BRIEFINGS ON ANY TOPICS YOU FOLLOW"; ilustrasi tangan robot (panel berlabel).
- "Personalized knowledge, curated by you" (H3) + ringkasan + "There is no shortage of information. There is a shortage of the right information, at the right time" + 6 topik.
- Kartu contoh-issue (H3 listing-only + label listing-only): AI Ledger, AI Angle, The Design Wire, The Signal, The Intel, Paddock Post — isi kutipan TIDAK dikutip.
- "Bramble Labs 651 updates from platforms where news first break" (H3) + ringkasan + sumber: Twitter, Substack, Blogs, Reddit, Google News, Publications, Social discussions.
- "Compressed knowledge, made clear" (H3) + ringkasan + kutipan "Progress has always belonged to the informed. Not the fastest, but the most aware."; "Receive Bramble Labs 651 notifications" (H4) + ringkasan.
- FAQ: 8 pertanyaan (H4) tertutup, TANPA jawaban (jawaban tidak teramati).
- "Bramble Labs 651 Crossword" (H3): "Across" + 11 clue SEEN; "Down".
- Footer: H3 "Intelligence for curious minds"; Privacy, Terms, Imprint, Contact; "Bramble Labs 651 • All Rights reserved • 2026".

## Struktur 404
- H1 "404"; H2 "This page could not be found."; tanpa header, navigasi, gambar, atau konten lain.

## Gaya
- Latar kertas #f7f3ea; tinta gelap; tombol oranye.
- Font: display "Perfectly Nineties" (Georgia, serif); sans "Inter"; mono "JetBrains Mono".

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b222-base` tepat 1× di style.css.
- H1 per halaman: index 1, pricing 1, about 1, blog 1, contact 1, careers 1.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://bramblelabs651.example — dicek terminal 29 Nov 2026, homepage 17.562 byte, CSS eksternal 1 file (43.292 karakter).
- Font: display "Perfectly Nineties" (Georgia, serif); sans "Inter" (system-ui); mono "JetBrains Mono" (ui-monospace); Google Fonts: JetBrains Mono, Playfair Display, Inter.
- Durasi & easing: TIDAK ADA @bramblelabs651 di CSS; TIDAK ADA deklarasi animation; kelas durasi duration-200 (0,2 detik) dan duration-700 (0,7 detik); transisi default 0.15s cubic-bezier(.4,0,.2,1); position:fixed 1× + position:sticky 1× di CSS; `prefers-reduced-motion: reduce` TIDAK ADA.
- Layout & mobile: breakpoint min-width 1200px / 40rem / 48rem / 64rem / 80rem / 96rem; radius tersering 10px.
- Yang BELUM TERAMATI: sebagian besar heading di-render client-side (H2 ×1, H3 ×1 di HTML mentah vs listing browser lengkap); hex persis tombol oranye tidak diisolasi dari CSS.
- Raw: H1 ×1 ("Bramble Labs 651" — cocok dengan browser); H2 ×1; H3 ×1; 0 tag `<video>`; 0 `<iframe>`; 2 `<img>`; TIDAK ADA loader di HTML mentah.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Transisi default | 0,15 detik | cubic-bezier(.4,0,.2,1) | Terverifikasi |
| 2 | Kelas durasi duration-200 / duration-700 | 0,2 detik / 0,7 detik | tidak dinyatakan | Terverifikasi |
| 3 | Panel download kanan position:fixed (terverifikasi di CSS) | position:fixed (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 4 | position:sticky terverifikasi di CSS (1×) | position:sticky (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 5 | Tidak ada @bramblelabs651 di CSS | tidak ada @bramblelabs651 di CSS | tidak ada @bramblelabs651 di CSS | Terverifikasi |
| 6 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 7 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 8 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 9 | Tidak ada animasi lain yang teramati | tidak ada animasi lain yang teramati | tidak ada animasi lain yang teramati | Terverifikasi |
| 10 | 2 `<img>` di HTML mentah | 2 `<img>` di HTML mentah | 2 `<img>` di HTML mentah | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 17/20.
