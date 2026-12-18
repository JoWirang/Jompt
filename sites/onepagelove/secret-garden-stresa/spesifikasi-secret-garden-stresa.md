# Spesifikasi — Meridian Studio 73 (#1018, batch 204)

## §1 Identitas
- Nama: Meridian Studio 73
- URL: meridianstudio73.example
- Sumber: OnePageLove
- Nomor: #1018
- Batch: 204
- Tanggal observasi visual: 29 Nov 2026
- Tanggal inspeksi terminal: 29 Nov 2026

## §2 Ringkasan
Meridian Studio 73 adalah private boutique residence di Meridian Studio 73 (Danau Veloro) untuk satu pasangan dalam satu waktu — taman privat dan spa, pagi yang tenang, hari yang lambat, layanan diskret. Homepage: hero foto vila/taman dengan kolam, danau dan pegunungan; H1 "A Meridian Studio 73 where elegance is measured in silence"; banyak seksi H2/H3; stat tamu/kamar; jarak lokasi; area reservasi kalender; footer email + social. SEMUA 5 sub-halaman adalah 404 bermerek yang sama (H1 "This path is not in our Meridian Studio 73").

## §3 Struktur halaman
- index.html — header (logo "Meridian Studio 73" + nav "The Residence" / "Accommodations" / "Location" / "Experiences" / "Contact" / "Reserve" + "EN" / "DE") + hero (foto panel + "Meridian Studio 73" + "BOUTIQUE HOTEL" + "DI Meridian Studio 73" + "Scroll to residence") + intro (H1 + H3 "Where elegance meets exclusivity" + stat) + H2 "Meridian Studio 73 — a residence created for one couple at a time" + H2 "A private, elegant boutique residence — calm by design" (3 H3) + H2 "Residence, Meridian Studio 73 and private SPA, exclusively yours" (3 H3) + H2 "A calm residence — privacy, elegance and attention to detail" (H3 "Kitchen" / "Large double bed" / "Bathroom") + H2 "The art of doing nothing, beautifully" + H2 "Stay in your private residence in Meridian Studio 73" (9 H3) + H2 "Your private residence" (3 H3) + H2 "Meridian Studio 73, Lake Veloro" + H2 "Valmora, at your pace" (3 H3 + jarak) + H2 "Quiet mornings, soft light, and time that belongs to you" (5 H3) + H2 "Choose dates & details" (kalender) + H2 "Contact" (H3 "Direct contact") + footer (H2 "Meridian Studio 73" + email + social + "IMPRESSUM" / "PRIVACY POLICY" / "BOOKING TERMS").
- pricing.html / about.html / blog.html / contact.html / careers.html — 404 yang sama: "404" besar + "PRIVATE BOUTIQUE RESIDENCE · Meridian Studio 73" + H1 "This path is not in our Meridian Studio 73" + "RETURN HOME" / "CONTACT US".

## §4 Warna & tipografi
- Latar: ivory #f4efe6; panel #fffaf1; teks espresso #1c0d08 / cocoa #2a160f / bark #3b2418; emas #b49a62 / hero-gold #c9a24f; moss #263a28; sage #8f9a87; terakota #792c18.
- Font (terukur di CSS mentah): 'Display Serif A' (serif display), 'Geo Sans B', 'Body Sans C', 'Script D' (script).
- H1 clamp(2rem, 4.2vw, 3.8rem); hero display clamp(3.6rem, 9.4vw, 8.25rem).

## §5 Komponen
- Hero: foto panel berlabel + "Meridian Studio 73" besar + "BOUTIQUE HOTEL" + "DI Meridian Studio 73" + "Scroll to residence".
- Stat: "2 Guests", "1 Residence", "4 Bedrooms", "1 Bathroom", "1 Meridian Studio 73", "2 Spa".
- Tombol: "RESERVE YOUR STAY", "DISCOVER THE RESIDENCE", "CONTACT THE RESIDENCE", "SEE ALL DATES", "FIND YOUR DATES", "SEND REQUEST".
- Jarak: "5 min to the centre of Meridian Studio 73", "10 min to the Meridian Studio 73 ferry terminal", "2 h 30 min to Northgate Airport", "5 min to the Meridian Studio 73 railway station".
- Kalender reservasi: "Check-in", "Check-out", "August 2026", "September 2026", "Mon Tue Wed Thu Fri Sat Sun", "Arrival — 15:00", "Departure — 11:00", "Guests", "2 Guests", "Total guests".
- Kontak: "You can reach us directly by email or phone" (tidak ada nomor telepon yang ditampilkan).

## §6 Konten & copy
- Copy panjang DIRINGKAS: residence privat untuk satu pasangan, taman privat dan spa, pagi tenang, hari lambat, layanan diskret; lokasi Meridian Studio 73 di Danau Veloro, Kepulauan Lantern, pegunungan dan pantai sebagai perjalanan sehari; seksi "hari" (pagi, siang, sore, malam, larut malam) sebagai waktu tanpa tergesa di residence.
- TANPA harga di mana pun (tidak ada tarif malam, jumlah mata uang, atau label harga). TANPA testimoni. TANPA alamat jalan / nomor telepon di mana pun.
- Footer: "hello@meridianstudio73.example" + "@meridianstudio73" + "IMPRESSUM" / "PRIVACY POLICY" / "BOOKING TERMS".

## §7 Media
- 0 video, 0 iframe di listing homepage.
- 2 pita krem kosong terlihat di screenshot (satu di bawah foto dapur, satu di area reservasi/kalender) — dicatat sebagai blank area lewat panel catatan, bukan kegagalan terkonfirmasi.
- 0 elemen `<video>`, 0 `<img>`, 0 inline `<script>` di build; foto dibangun sebagai panel berlabel.

## §8 Animasi & interaksi
- Animasi diisi dari inspeksi terminal (lihat §8A). Tidak ada gerakan teramati di screenshot diam; durasi tidak diukur dari browser.
- Hero memakai slideshow crossfade (.hero-slide, opacity 1,4 detik).

## §8A
| # | Elemen | Durasi | Easing | Status |
| 1 | Hero slideshow crossfade | 1,4 detik | ease | Terverifikasi |
| 2 | Kartu space terbuka (gambar zoom) | 700ms | ease | Terverifikasi |
| 3 | Transisi umum (tombol/menu) | 220ms | ease | Terverifikasi |
| 4 | Transisi background/border | 180ms | ease | Terverifikasi |
| 5 | Thumbnail hover zoom | 260ms | ease | Terverifikasi |
| 6 | Tidak ada @meridianstudio73 di CSS | tidak ada @meridianstudio73 di CSS | tidak ada easing | Terverifikasi |
| 7 | Scroll ke footer | tidak tercatat (durasi tidak diukur) | tidak tercatat | BELUM TERAMATI |
| 8 | Reload memulihkan posisi scroll | tidak tercatat (posisi dipulihkan browser, bukan animasi situs) | tidak tercatat | BELUM TERAMATI |
| 9 | Kalender reservasi | tidak tercatat (durasi tidak diukur) | tidak tercatat | BELUM TERAMATI |
| 10 | Pita krem kosong | tidak tercatat (area kosong statis; bukan animasi) | tidak tercatat | BELUM TERAMATI |

## §9 Responsif
- Breakpoint CSS mentah: min-width 981px; max-width 980px / 640px / 380px; prefers-reduced-motion: 1 aturan.
- Build memakai grid responsif + breakpoint 980px / 640px.

## §10 Aksesibilitas / SEO
- Judul tab: "Meridian Studio 73 | Private boutique residence" (homepage); "404 | Meridian Studio 73" (semua sub-halaman).
- Foto dan kalender diberi label teks (role="note").
- 0 video/iframe di build; tidak ada konten yang hanya mengandalkan gambar.

## §11 Catatan build
- Marker `b204-base` tepat 1× di style.css. `node --check` lolos untuk script.js.
- H1 per halaman: index 1, pricing 1, about 1, blog 1, contact 1, careers 1.
- Tidak ada token `USD` berdiri sendiri di HTML/CSS/JS build.

## §12 Perbedaan & hal yang belum terverifikasi
- §8A counts: V=6, B=4, X=0; filled 12/20.
- H1 MENTAH vs LISTING (menunggu reviewer): `<h1>` mentah hanya 1 — teks display "Meridian Studio 73" (terpecah di span). Teks H1 listing "A Meridian Studio 73 where elegance is measured in silence" TIDAK ADA di HTML mentah (0× "measured", 0× "silence") — kemungkinan di-render JS (site.js). Build mengikuti listing browser.
- Raw vs browser (menunggu reviewer): 19 `<h2>` mentah, 9 `<h3>` mentah; 0 `<video>` mentah vs 0 listing; 28 `<img>` mentah; 0 `<iframe>`; literal "USD" 0×.
- SEMUA 5 sub-halaman adalah 404 bermerek yang sama.
- Dua pita krem kosong (blank area) dicatat sebagai area kosong, bukan kegagalan terkonfirmasi.
