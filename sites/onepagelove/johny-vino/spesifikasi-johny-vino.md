# Spesifikasi — Harbor Craft 88 (batch 210, #1048)

Situs: https://harborcraft88.example — portfolio Human Interface Designer di Apple (OnePageLove).
Sumber: laporan inspeksi visual batch 210 (`inspeksi-visual-batch210-2026-11-29.md`, bagian #1048).

## §1 Ringkasan
Portfolio satu halaman: latar hitam pola titik putih, H1 "Humanize Design" huruf outline titik, H2 "Human Interface Designer at Apple", "Across Products, Across the Globe.", "Thinking in Motion" (listing-only), "Sharing the Craft", "Kind Words" (8 nama listing-only), "After Hours: Volleyball, Camera, and Gardening". Footer email hello@harborcraft88.example. Semua 5 sub-halaman adalah 404 situs sendiri (H1 "404"). 4 tombol "Play video" (listing). Tanpa produk/harga. 0 video/iframe di listing.

## §2 Struktur halaman
- `index.html` — homepage lengkap (H1 1).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — 404 situs yang sama: H1 "404", "This page could not be found on harborcraft88.example.", tautan "← Back to the homepage".
- Judul tab: homepage "Harbor Craft 88 Portfolio | Apple HI Designer"; sub-halaman "Page Not Found | Harbor Craft 88".

## §3 Homepage — top dan hero
- Atas halaman: latar hitam pola titik putih; "MENU" kiri atas, "Harbor Craft 88" tengah atas, ikon light-mode (matahari) kanan atas (JS toggle mode terang).
- H1 "Humanize Design" — SEEN, huruf outline titik besar.
- H2 "Human Interface Designer at Apple" — SEEN.
- Paragraf intro (listing-only untuk wording penuh; sebagian terlihat): ringkasan — Harbor Craft 88 memperkenalkan diri sebagai desainer di Apple yang bekerja di Maps, pengalaman 9+ tahun dan 25+ proyek lintas produk dan platform.
- Paragraf Apple/Maps (SEEN sebagian): ringkasan — kerja di Apple Maps lintas iPhone, iPad, Mac, Watch, CarPlay dan Vision Pro, dan interaksi peta.
- "Maps are more than routes—they are stories. And I'm the storyteller."

## §4 Homepage — produk, motion, craft
- H2 "Across Products, Across the Globe." — SEEN; copy diringkas (kerja desain lintas produk untuk Adobe, Samsung, Meta dan perusahaan lain).
- Preview "Interaction Library" SEEN: tile "SHOPPING", "FOCUS", "MAP" — dibangun sebagai panel berlabel.
- "Thinking in Motion" — H2 listing-only (preview tersemat terlihat, heading tidak terbaca di screenshot) — dibangun sebagai teks biasa + panel catatan, BUKAN H2.
- 4 tombol "Play video" (listing; 1 ikon play SEEN di kartu proyek Maps) — dibangun sebagai tombol panel berlabel; video tidak diputar/dibangun.
- H2 "Sharing the Craft" — SEEN; H3 "Mobile App and Motion Design Workshop", "Adobe Live — A Designer's Portfolio Talk", "Featured in a Book — Interaction Design Principles", "Interaction Design Workshop — Designing for Play" — SEEN; "FEDC Taiwan Talk — The Interface Behind Maps" listing-only — teks biasa + panel catatan, BUKAN H3.

## §5 Homepage — testimoni, after hours, footer
- H2 "Kind Words" — SEEN; 8 nama listing-only (Michael J, Ashish C, Alex F, Dan D, Kailash M, Ashfaq U, Kunal S, Prashant S) — nama saja + panel catatan "quote text not verified" + catatan listing-only.
- H2 "After Hours: Volleyball, Camera, and Gardening" — SEEN; H3 "Volleyball", "Photography", "Favorites", "Well Made" — SEEN.
- Footer SEEN: "MESSAGE ME", "hello@harborcraft88.example", "CLICK TO COPY" (JS menyalin email); tautan sosial LINKEDIN, INSTAGRAM, DRIBBBLE, MEDIUM, YOUTUBE, X; "© 2015–2026 Johnyvino. All rights reserved." Tanpa alamat/telepon (listing-only: tidak ada).

## §6 Sub-halaman
- /pricing, /about, /blog, /contact, /careers — 404 situs sendiri (lihat §2). Tidak ada konten pricing/about/blog/contact/careers yang teramati.

## §7 Warna dan tipografi (terukur dari terminal)
- Font: "Harbor Craft 88 Text", "Harbor Craft 88 Mono", -apple-system, BlinkMacSystemFont, "SF Pro Text", Arial, sans-serif.
- Variabel durasi: --duration-fast 0.2s, --duration-base 0.4s, --duration-slow 0.6s; easing --ease-bounce cubic-bezier(0.23,1,0.32,1), --ease-out cubic-bezier(0.4,0,0.2,1), --ease-spring cubic-bezier(0.34,1.56,0.64,1).
- Transisi tersering: 0.2s ease (6×), 0.3s ease, 0.18s ease; easing tersering ease (47×), linear (16×).
- Latar hitam + pola titik putih (replica choice); H1 outline titik.

## §8 Animasi — ringkasan
Signature draw 3s, tooltip 0.4s + pulse 2s, dot appear 0.15s, gallery fade 0.2s/0.25s, transisi hover 0.18–1.5s. Tidak ada gerakan/animasi yang terkonfirmasi dari screenshot diam (pola titik hero dan thumbnail statis).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Signature draw (drawSignature 3s cubic-bezier(0.4,0,0.2,1) forwards) | 3 detik | cubic-bezier(0.4,0,0.2,1) | Terverifikasi |
| 2 | Tooltip appear + pulse (0.4s ease 2s forwards; 2s ease-in-out 2.4s infinite) | 0,4 detik (delay 2 detik) + 2 detik | ease + ease-in-out infinite | Terverifikasi |
| 3 | Dot appear (0.15s ease forwards) | 0,15 detik | ease | Terverifikasi |
| 4 | Gallery fade-in / image-in (0.2s ease / 0.25s ease) | 0,2 detik / 0,25 detik | ease | Terverifikasi |
| 5 | Transisi hover/link tersering 0,2s | 0,2 detik | ease | Terverifikasi |
| 6 | Transisi transform/box-shadow 0,5s (var --ease-bounce) | 0,5 detik | cubic-bezier(0.23,1,0.32,1) | Terverifikasi |
| 7 | Transisi opacity 0,8s | 0,8 detik | ease | Terverifikasi |
| 8 | Transisi opacity 1,5s | 1,5 detik | ease | Terverifikasi |
| 9 | 8 <video> di HTML mentah (autoplay muted loop) | 8 <video> di HTML mentah (autoplay, muted, loop) | 8 <video> di HTML mentah (autoplay, muted, loop) | Terverifikasi |
| 10 | Tidak ada @harborcraft88 lain selain 6 yang terukur (terverifikasi) | tidak ada @harborcraft88 lain di CSS | tidak ada @harborcraft88 lain di CSS | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 20/20.

## §9 Media
- Video: 0 di listing homepage; 0 SEEN; 8 di HTML mentah (autoplay muted loop, preload none).
- Iframe: 0 di listing; 0 SEEN; 0 di HTML mentah.
- Gambar: 25 `<img>` di HTML mentah — tidak dibangun (0 elemen img di build).

## §10 Responsif
Breakpoint tidak diekstrak eksplisit dari CSS (layout memakai class desktop-only/mobile-only). Replica memakai 768px untuk H1.

## §11 Catatan teknis
- Terminal OK: homepage 60.747 byte; 2 file CSS (bundle.css 48.584 byte + reduced-motion.css 518 byte, total 49.088 karakter); 1 blok inline `<style>` (margin/padding/overflow-x saja, tanpa nilai animasi).
- Raw: 8 `<video>` (autoplay muted loop) vs 0 di listing; 25 `<img>`; 0 `<iframe>`; 0 literal "USD". H1 mentah sama dengan listing.
- Keyframes mentah: dotAppear, drawSignature, galleryFadeIn, galleryImgIn, tooltip-appear, tooltip-pulse. `prefers-reduced-motion` ada (reduced-motion.css).
- Inline style mentah: `overflow-x: clip` di html/body — dipakai replica.

## §12 Perbedaan dan yang menunggu Moy
- "Thinking in Motion" (H2) dan "FEDC Taiwan Talk — The Interface Behind Maps" (H3) listing-only — dibangun sebagai teks biasa + panel catatan, bukan heading.
- 8 nama testimoni listing-only — dibangun sebagai nama saja + panel catatan.
- Raw 8 `<video>` vs 0 di listing — dibangun sebagai 4 tombol "Play video" berlabel (sesuai listing) + dicatat di §11; video tidak diputar.
- 2 tampilan scroll tengah tanpa screenshot terlampir — keterbatasan observasi (heading/nama di atas ditandai listing-only karenanya).
- Image checker: 0 pending dan 0 unavailable di screenshot; jumlah gambar ter-decode bervariasi per viewport (0–4).
