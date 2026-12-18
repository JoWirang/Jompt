# Spesifikasi — Bramble Labs 651 (batch 222, #1106)

Situs: https://bramblelabs651.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: kolom koran tengah yang scroll; panel download kanan TETAP + credit kiri bawah TETAP; masthead tanggal "29" / "NOV" + "20" / "26"; H1 "Bramble Labs 651"; H2 "Bramble Labs 651 BRIEFINGS ON ANY TOPICS YOU FOLLOW"; ilustrasi tangan robot memegang ponsel (panel berlabel); panel "Scan to download Bramble Labs 651" + QR (panel berlabel) + tombol oranye "Download for iOS"; credit "Designed and built by Roman Tesliuk with much love in Berlin. If you'd like to chat about anything, drop me a line here."; bagian "Personalized knowledge, curated by you" + 6 topik; 6 kartu contoh-issue (judul listing-only); "Bramble Labs 651 updates from platforms where news first break" + daftar sumber; "Compressed knowledge, made clear" + kutipan; "Receive Bramble Labs 651 notifications"; 8 pertanyaan FAQ tertutup TANPA jawaban teramati; "Bramble Labs 651 Crossword" + daftar clue Across/Down; footer "Intelligence for curious minds" + Privacy/Terms/Imprint/Contact + "Bramble Labs 651 • All Rights reserved • 2026".
- /pricing, /about, /blog, /contact, /careers: semuanya 404 polos putih identik — H1 "404" + H2 "This page could not be found.", tanpa header/navigasi/footer.
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah.

## §2 Struktur halaman
- `index.html` — homepage (kolom tengah + panel kanan tetap + credit kiri bawah tetap + masthead + bagian konten + crossword + footer).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 polos identik (H1 "404" + H2 "This page could not be found.").
- `style.css`, `script.js` — gaya + tanpa animasi JS.

## §3 Homepage
- Panel kanan (fixed): H3 "Scan to download Bramble Labs 651"; "Download for iOS and create your first issue for free"; QR code (panel berlabel); tombol oranye "Download for iOS".
- Credit kiri bawah (fixed): "Designed and built by" / "Roman Tesliuk" / "with much love in Berlin. If you'd like to chat about anything, drop me a line" / "here" / ".".
- Masthead: tanggal "29" / "NOV" (kiri) dan "20" / "26" (kanan); foto portrait kecil (panel berlabel); H1 "Bramble Labs 651"; H2 "Bramble Labs 651 BRIEFINGS ON ANY TOPICS YOU FOLLOW"; ilustrasi tangan robot memegang ponsel (panel berlabel).
- "Personalized knowledge, curated by you" (H3): "Type in what you want to follow, get briefings on it every morning."; ringkasan (mengetik topik lalu menerima briefing setiap pagi; masalahnya adalah informasi yang tepat pada waktu yang tepat); "There is no shortage of information. There is a shortage of the right information, at the right time"; 6 topik: "Industry updates" ("Get briefings on what happened in your industry in the last 24h"), "Brand mentions" ("Track company or product mentions across the web"), "Social media" ("Follow discussions on Twitter, Reddit, or Substack"), "Blogs and Substacks" ("Follow your favorite writers and thinkers without RSS Readers"), "Stock market" ("Track ticker movements, earning reports and industry news"), "Sports" ("Follow your favorite teams or players, in and off season").
- Kartu contoh-issue (judul H3 listing-only, label listing-only): "AI Ledger" ("Issue #75 • Wednesday, Mar 18"), "AI Angle" ("Issue #11 • Thursday, Mar 19"), "The Design Wire" ("Issue #24 • Thursday, Mar 19"), "The Signal" ("Issue #12 • Sunday, Mar 2"), "The Intel" ("Issue #69 • Thursday, Mar 19"), "Paddock Post" ("Issue #5 • Thursday, Mar 19"). Isi kutipan contoh-issue TIDAK dikutip.
- "Bramble Labs 651 updates from platforms where news first break" (H3): ringkasan (sumber Twitter, Reddit, Substack, blog perusahaan, publikasi, lalu disaring); sumber: Twitter, Substack, Blogs, Reddit, Google News, Publications, Social discussions.
- "Compressed knowledge, made clear" (H3): ringkasan (pembaca sebagai editor sendiri; cara lebih tenang mengikuti minat tanpa kewalahan); kutipan "Progress has always belonged to the informed. Not the fastest, but the most aware."; "Receive Bramble Labs 651 notifications" (H4) + ringkasan (notifikasi harian saat issue baru siap, misalnya pagi hari).
- FAQ (8 pertanyaan H4, ditampilkan tertutup, jawaban TIDAK teramati — tidak dibangun): "Who is Bramble Labs 651 for?"; "How much does Bramble Labs 651 cost?"; "What makes Bramble Labs 651 different from Google News or Apple News?"; "How is this different from newsletters or RSS readers?"; "What kind of topics can I follow in Bramble Labs 651?"; "Can I track specific companies, people, or public figures?"; "Can I follow tech, stocks, sports, politics, and niche topics at the same time?"; "Will I miss important updates if I don’t check social media?".
- "Bramble Labs 651 Crossword" (H3): "Across" + clue "1 Ended Sketch's reign overnight", "5 Second brain app, first distraction", "6 When the original idea didn't work", "9 The whole exceeds the parts", "10 Asking a robot the right question", "11 Half the AI voices you heard this week", "16 AI editor that codes while you watch", "19 Build, don’t talk about it", "20 Letter spacing only designers see", "21 Reads every post, never comments", "22 Text to vectors for machines"; "Down".
- Footer: H3 "Intelligence for curious minds"; "Privacy", "Terms", "Imprint", "Contact"; "Bramble Labs 651 • All Rights reserved • 2026".
- Tidak ada menu navigasi atas. Tidak ada harga produk. Tidak ada testimoni. Tidak ada email/alamat/telepon.

## §4 Sub-halaman
- /pricing, /about, /blog, /contact, /careers: 404 polos putih identik — H1 "404" + H2 "This page could not be found."; tanpa header, navigasi, gambar, atau konten lain; tab title sama dengan homepage ("Bramble Labs 651 - Your Personalized Bramble Labs 651 Briefings").

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar mentah: 2 `<img>` (listing browser 4 gambar pada beberapa tampilan — diskrepansi image-check, §12).
- Animasi terukur (terminal): TIDAK ADA @bramblelabs651 di CSS; TIDAK ADA deklarasi animation; kelas durasi duration-200 / duration-700; transisi default 0.15s cubic-bezier(.4,0,.2,1); position:fixed 1× + position:sticky 1× di CSS; TIDAK ADA elemen loader di HTML mentah.
- Gerakan teramati (browser): TIDAK ADA gerakan/animasi yang teramati jelas; panel kanan + credit kiri tetap saat kolom tengah scroll (fixed/sticky, bukan animasi).

## §6 Warna dan tipografi (terukur dari terminal)
- Font: display "Perfectly Nineties" (Georgia, serif); sans "Inter" (system-ui); mono "JetBrains Mono" (ui-monospace); Google Fonts: JetBrains Mono, Playfair Display, Inter.
- Warna: latar kertas #f7f3ea (replika); token CSS mencakup #1447e6, #008138, #4F483E, #8a7d6b; tombol oranye (hex persis tidak diisolasi dari CSS — dipakai oranye generik).
- `prefers-reduced-motion: reduce` TIDAK ADA di CSS.

## §7 Animasi — ringkasan
- Keyframes: TIDAK ADA. Deklarasi animation: TIDAK ADA.
- Transisi default: 0.15s cubic-bezier(.4,0,.2,1); kelas duration-200 (0,2 detik) dan duration-700 (0,7 detik).
- Loader: TIDAK ADA di HTML mentah. Halaman statis; tidak ada animasi lain yang teramati.
- Pilihan replika (dicatat, bukan nilai situs): panel kanan + credit kiri memakai position:fixed sesuai observasi browser.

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

## §9 Media
- Video: 0 di HTML mentah; 0 di listing. Iframe: 0 di HTML mentah; 0 di listing. Gambar mentah: 2 `<img>`.

## §10 Testimoni
- Tidak ada testimoni. Tidak ada nama testimoni.

## §11 Harga
- Tidak ada harga produk. Aplikasi iOS dengan "create your first issue for free". Angka "$100K in prizes", "$12 billion", "$23.86 billion" ada di dalam kutipan contoh-issue (listing-only) — BUKAN harga produk, tidak dibangun.

## §12 Catatan dan perbedaan
- **Raw heading berbeda dengan browser:** H1 ×1 (cocok, "Bramble Labs 651"); H2 ×1; H3 ×1 di HTML mentah — sebagian besar heading di-render client-side (homepage hanya 17.562 byte); heading lengkap mengikuti listing browser.
- **Diskrepansi image-check:** pada beberapa tampilan tool melaporkan 0 decoded / 4 unavailable padahal keempat gambar terlihat jelas di screenshot; setelah reload 4 decoded / 0 unavailable — dicatat di sini saja, BUKAN kegagalan terkonfirmasi.
- **Raw HTML (terminal):** H1 ×1; H2 ×1; H3 ×1; 0 tag `<video>`; 0 `<iframe>`; 2 `<img>`; CSS 1 file (43.292 karakter); homepage 17.562 byte.
- **Tab title:** semua 6 halaman "Bramble Labs 651 - Your Personalized Bramble Labs 651 Briefings".
- **Varian homepage:** reload dan re-open sama dengan first load — tidak ada varian konten.
- **§8A counts:** V=10, B=0, X=0. Filled: 17/20.
