# Spesifikasi — Solstice Works 43 (batch 206, #1030)

Situs: https://solsticeworks43.example — portofolio studio brand strategy & design, New York.
Sumber: laporan inspeksi visual batch 206 (`inspeksi-visual-batch206-2026-11-28.md`, bagian #1030).

## §1 Ringkasan
Homepage studio: panel oranye first-load ("Solstice Works 43", "EST. 2014 NEW YORK") yang tidak muncul lagi setelah scroll/reload; top bar ramping fixed ("Solstice Works 43", "Information", lingkaran kosong); H1 satu-satunya "Solstice Works 43 makes brands easy to understand." (rata kanan); grid 69 tile proyek (nama + tag layanan + tahun 2014–2026); footer wordmark hitam besar "Solstice Works 43®" + tautan. /contact adalah halaman nyata (form inquiry); 4 sub-halaman lain adalah 404 yang sama. Tidak ada harga atau testimoni.

## §2 Struktur halaman
- `index.html` — homepage lengkap.
- `pricing.html`, `about.html`, `blog.html`, `careers.html` — halaman 404 yang sama: H1 "Not Found", "Sorry, we couldn't find the page you are looking for.", tautan oranye "Email Us →". Judul tab "Not Found".
- `contact.html` — halaman nyata: H1 "Contact", alamat, email, form inquiry.
- Judul tab homepage: "Solstice Works 43: Brand Strategy & Design, New York".
- Tidak ada panel pemblokir (modal, pop-up, cookie banner, sign-in wall) di halaman mana pun. Widget Cloudflare "Verifying..." hanya listing-only — TIDAK dibangun.

## §3 Homepage — top dan hero
- First load: panel oranye full-screen, wordmark "Solstice Works 43" sangat besar, "EST. 2014 NEW YORK" kanan atas. Setelah scroll dan reload: halaman putih dengan top bar ramping — "Solstice Works 43" kiri, "Information" tengah (abu-abu), lingkaran kosong kecil kanan — lalu area putih besar dan H1 rata kanan, dengan "↓" oranye kiri bawah. Panel oranye tidak muncul lagi di tampilan atas setelahnya. Di build panel oranye disembunyikan script saat scroll dan tidak ditampilkan lagi di sesi yang sama (pilihan replika, lihat §12).
- H1 (satu-satunya heading): "Solstice Works 43 makes brands easy to understand."
- Dua paragraf di bawah H1 (diringkas): studio didirikan 2014, mengintegrasikan strategy, identity, dan communications; setiap engagement dipimpin principal yang paham business, culture, dan design.
- Baris klien SEEN di atas: "Selected clients include Bloomberg, Josh Greene Design, Macmillan, Neal Beckstedt, Rent the Runway, Susan Rothenberg Foundation, and The Met."

## §4 Homepage — grid proyek
- H2–H6: tidak ada. Judul proyek adalah teks listing biasa, bukan heading.
- Intro grid (listing-only): "An evolving selection of our most impactful work."
- Grid 4 kolom, 69 tile (2014–2026), masing-masing nama klien + tag layanan + tahun. Contoh SEEN:
  - "Moon House" — "Creative Direction, Visual Identity, Web Design" — "2026".
  - "The Met" — "Naming, Visual Identity, Signage" — "2026".
  - "Harvard" — "Strategy, Visual Identity" — "2026".
  - "Cuyana" — "Strategy, Visual Identity, Art Direction, Web Design" — "2026".
  - "Weruzo" — "Strategy, Visual Identity, Web Design" — "2014".
- Dua tile di satu screenshot tengah halaman (Moon House dan Harley Street) tampak sebagai persegi panjang pucat kosong — dicatat sebagai area kosong yang teramati, bukan kegagalan yang terkonfirmasi.
- Tile lain (64) hanya listing — tidak dibangun sebagai tile; dicatat di panel catatan.

## §5 Homepage — footer
- Wordmark hitam besar "Solstice Works 43®".
- Tautan: "Index", "Information", "Contact", "Privacy Policy".
- "© 2026 Solstice Works 43 Inc. All rights reserved."
- Kontrol "Scroll ↑" di dekat bawah.
- Tidak ada email, alamat, atau nomor telepon di footer homepage.

## §6 Sub-halaman
- /pricing, /about, /blog, /careers — 404 (lihat §2). Nav situs sendiri mengarah ke "Information" (About Solstice Works 43), bukan /about.
- /contact — halaman nyata: H1 "Contact"; "167 Madison Ave, New York, NY"; "hello@solsticeworks43.example"; "@solsticeworks43"; "Mon-Fri 10:00-6:00 By Appointment"; "Inquiry Form" dengan field "Name", "Email Address", "Referral", "Message"; tombol oranye "Send →" (listing-only: disabled sampai form terisi). Foto besar di bawah form berupa kotak abu-abu kosong di kedua screenshot (alt text listing-only: tanaman berdaun hijau di vas kaca; listing pertama pending lalu decoded, tetapi tidak ter-render secara visual).

## §7 Warna dan tipografi (terukur dari terminal)
- Latar putih; teks hitam; aksen oranye (panel intro, "↓", tautan "Email Us →", tombol "Send →").
- Font: "Scto Grotesk A".
- Breakpoint terukur: 991px, 767px, 479px, 1920px.

## §8 Animasi — ringkasan
Tidak ada animasi yang dapat dikonfirmasi dari screenshot diam; tidak ada durasi yang diberikan. Top bar tetap fixed saat scroll. Satu-satunya perubahan antar tampilan adalah panel oranye first-load yang berganti ke tampilan H1 putih. Tidak ada video.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi spin (spin) | 0,8 detik | linear infinite | Terverifikasi |
| 2 | Transisi all 0,3 detik | 0,3 detik | tidak tercatat | Terverifikasi |
| 3 | Transisi all 0,4 detik | 0,4 detik | tidak tercatat | Terverifikasi |
| 4 | Transisi opacity 0,2 detik | 0,2 detik | tidak tercatat | Terverifikasi |
| 5 | Transisi background-color/color 0,1 detik | 0,1 detik | tidak tercatat | Terverifikasi |
| 6 | Top bar fixed saat scroll | top bar fixed di atas saat scroll (tetap terlihat) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 7 | Panel oranye first-load berganti ke tampilan H1 | tidak tercatat (perubahan antar tampilan; durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 8 | Tidak ada video autoplay / media bergerak lain | tidak ada video autoplay atau media bergerak lain (terverifikasi) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 9 | Reload kembali ke posisi scroll sebelumnya (dekat footer) | tidak tercatat (perilaku reload; durasi tidak berlaku) | tidak tercatat | Terverifikasi |
| 10 | Tile kosong (Moon House, Harley Street) | tidak tercatat (area kosong teramati; bukan animasi) | tidak tercatat | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 10/20.

## §9 Media
- Video: 0 di listing homepage; 0 SEEN.
- Iframe: 0 di listing.
- Gambar: 69 `<img>` di HTML mentah — tidak dibangun (0 elemen img di build).

## §10 Responsif
Grid 4 kolom menjadi 2 kolom di bawah 991px dan 1 kolom di bawah 479px. Breakpoint terukur: 991px, 767px, 479px, 1920px.

## §11 Catatan teknis
- Terminal OK: homepage 140.850 byte; CSS 1 file Webflow shared 85.155 karakter + 2 blok inline style (total 86.942 karakter).
- Raw: H1 sama dengan browser; 69 `<img>`; 0 `<video>`; 0 `<iframe>`; 0 literal "USD".

## §12 Perbedaan dan yang menunggu Moy
- Raw vs browser: tidak ada perbedaan H1, video, atau harga yang tercatat.
- Panel oranye first-load: perilaku "tidak muncul lagi setelah reload" direplika lewat sessionStorage di build (pilihan replika, bukan nilai terukur).
- Foto /contact: alt text listing-only (tanaman berdaun hijau di vas kaca); tidak ter-render di screenshot — dibangun sebagai panel berlabel.
- Widget Cloudflare "Verifying..." listing-only — tidak dibangun, tidak masuk SPOT/ABSENT.
