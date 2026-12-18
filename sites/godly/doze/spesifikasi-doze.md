# SPESIFIKASI REPLIKA — Clearway 48 (#698, Godly, batch 140)

## 1. IDENTITAS
- Situs: Clearway 48 — https://clearway48.example
- Nomor: #698 (fase 2 Godly)
- Folder: `godly/Clearway 48/`
- Judul tab homepage: "Clearway 48 | Guided Sleep"
- Meta description: TIDAK ada di HTML mentah.
- Tanggal observasi: 28 Nov 2026 (browser); inspeksi terminal 28 Nov 2026.

## 2. RINGKASAN
Clearway 48 adalah aplikasi guided sleep. Homepage SATU viewport, latar navy gelap berbintang, TANPA header/nav dan TANPA announcement bar. Dua varian hero teramati (Varian A saat load awal + reload; Varian B saat kembali setelah mengunjungi sub-page) — sebab perubahan TIDAK terverifikasi. Kelima sub-page (/pricing, /about, /blog, /contact, /careers) adalah halaman 404 polos ("404 Not Found" / "openresty/1.13.6.2"). TIDAK ada harga di mana pun.

## 3. STRUKTUR NAVIGASI
- Header/nav: TIDAK ADA. Tidak ada top navigation bar, menu, atau search di homepage. Satu-satunya wordmark adalah logo "Clearway 48" di dalam hero (huruf O berbentuk bulan sabit).
- Satu-satunya tautan navigasi ada di footer (lihat §10).
- Announcement bar: TIDAK ada.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): latar body #090c19 (navy gelap); teks #f7f3eb; warna lain di CSS: #000, #121933, #253266, #2f9e52, #353540, #d36363, #fff.
- Font (terminal): europa, sans-serif (satu-satunya font-family di CSS situs).
- H1 (.features-heading, terminal): font europa, sans-serif; font-size 47px; line-height 125%; weight 700; max-width 500px; margin-bottom 20px. Mobile: 40px (≤767px), 34px (≤479px).
- Breakpoint (terminal): max-width 991 / 767 / 479 px.
- Hex di atas adalah nilai dari stylesheet situs.

## 5. URUTAN SECTION HOMEPAGE
1. Hero — TANPA H2. Hanya satu section konten, lalu footer.
   - Varian A (load awal + setelah reload): H1 "Fall asleep faster."; copy "Fall asleep in minutes with Clearway 48, the guided sleep app designed to help you sleep more deeply and wake up refreshed."; tombol "App Store" (badge/gambar) dan "Buy".
   - Varian B (saat kembali setelah mengunjungi kelima sub-page): H1 "Upgrade your sleep experience"; copy "Ultra-relaxing sounds and stories that are designed to give you incredible sleep."; tombol "Download for iPhone" (logo Apple) dan "Download for Android" (logo robot Android); mockup HP di kiri menampilkan: "Clearway 48", "DREAMSCAPE", "Breathe", "NARRATION", "Relax Into Sleep", "Bethany", dan di bawah "Timer", "Restart", "Pause", "3D Voice", "More".
   - Latar: langit malam navy berbintang. Video latar bintang ADA di HTML mentah (lihat §8A baris 1) tetapi TIDAK terlihat bergerak di observasi browser.
2. Footer — TANPA H2 (lihat §10).

## 6. HARGA & STATISTIK
- TIDAK ada harga, simbol mata uang, nama paket, atau tabel harga di homepage (kedua varian) maupun di sub-page mana pun.
- TIDAK ada statistik yang teramati.

## 7. DETAIL HOMEPAGE
- Latar bintang: 1 elemen `<video>` di HTML mentah (autoplay, loop, muted, playsinline; sumber videos/moving-through-stars-in-space_-1zccenlb__D-transcode.mp4/.webm; poster jpg) — kelas CSS .background-video (position absolute, lebar 100%, tinggi 107vh, opacity 0.2). Di observasi browser, latar tampak statis dan tidak ada video yang terlihat bergerak.
- Mockup HP Varian B adalah gambar (teks mockup TIDAK ada di HTML mentah) — di build diganti panel berlabel.
- 2 `<img>` di HTML mentah: images/apple.svg dan images/Android_greenrobot_white.svg (ikon tombol download).
- Loader/spinner: TIDAK ada di load awal, reload, maupun navigasi sub-page; 0 elemen loader/spinner di HTML mentah.
- Cookie dialog / pop-up: TIDAK ada; tidak ada teks atau tombol cookie.
- Tidak ada testimoni, nama orang, atau heading section lain di homepage.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Video latar bintang | 1 <video> di HTML mentah (autoplay, loop, muted, playsinline; opacity 0.2 di CSS); tidak terlihat bergerak di observasi browser | tidak tercatat | terverifikasi |
| 2 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Header (tidak ada) | tidak ada header (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Footer | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 5 | Tombol/hover | transform 200ms ease ada di CSS | ease | terverifikasi |
| 6 | Loader | 0 elemen loader/spinner di HTML mentah | tidak tercatat | terverifikasi |
| 7 | Scroll/reveal | tidak tercatat | tidak tercatat | BELUM terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Video latar bintang (autoplay, loop, muted, playsinline) — di build diganti panel berlabel (aturan: 0 `<video>`).
- Transisi hover Webflow default: transform 200ms ease.
- Tidak ada carousel, teks berubah, atau media yang bermain di observasi browser.

## 9. SUBPAGE
- /pricing, /about, /blog, /contact, /careers — SEMUANYA halaman error polos identik, latar putih, TANPA header/footer/nav/H1/H2/copy selain teks error, gambar, tombol, atau harga:
  - Baris atas (exact): "404 Not Found"
  - Baris kedua (exact): "openresty/1.13.6.2"
  - Judul tab masing-masing: "404 Not Found".
  - Dibangun sebagai halaman 404 polos dengan dua baris teks tersebut.

## 10. FOOTER
- Strip gelap di bawah homepage, identik di kedua varian:
  - Kiri: "Clearway 48", lalu tautan "Home", "Buy", "Terms and Privacy", "Press Kit".
  - Kanan: tautan "hello@clearway48.example".
  - TIDAK ada baris copyright, alamat, ikon media sosial, atau teks footer lain.

## 11. ALUR PENGGUNA
- Homepage (satu viewport) → tombol download/beli → footer (Home, Buy, Terms and Privacy, Press Kit, hello@clearway48.example).
- /pricing, /about, /blog, /contact, /careers → halaman 404 polos.

## 12. YANG BELUM PASTI
- Mengapa homepage menampilkan Varian A saat load awal dan setelah reload, lalu Varian B saat kembali setelah mengunjungi sub-page — apakah rotasi, A/B testing, caching, atau variasi server-side lain (tidak terlihat di halaman).
- Konten mockup HP di Varian A — tidak direkam terpisah.
- Apakah latar bintang berkelip/beranimasi halus di antara frame diam yang tertangkap.
- Apakah loader/spinner sempat berkedip singkat saat loading (hanya tampilan setelah load yang tertangkap).
- Tujuan tautan "App Store", "Buy", "Download for iPhone", "Download for Android", "Home", "Terms and Privacy", "Press Kit" — tidak ada yang diklik.
- Apakah ada konten di bawah halaman 404 (hanya bagian atas yang diamati, masing-masing hanya menampilkan dua baris yang dikutip).
- Apakah situs punya konten pricing/about/blog/contact/careers di URL lain (hanya lima URL di atas yang dibuka).
- H1 counts: index 1; pricing/about/blog/contact/careers 0 (halaman 404 tanpa H1 — TIDAK dibangun H1 di halaman tersebut).
- §8A counts: 7 baris (4V/3B/0X); sel Durasi/Easing terisi: 5.
