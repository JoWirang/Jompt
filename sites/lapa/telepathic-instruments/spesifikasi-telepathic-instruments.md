# SPESIFIKASI REPLIKA — Kestrel Works 49 (#791, Lapa, batch 159)

## 1. IDENTITAS
- Situs: Kestrel Works 49 — https://kestrelworks49.example
- Nomor: #791 (fase 2 Lapa)
- Folder: `lapa/telepathic-instruments/`
- Judul tab homepage: "Kestrel Works 49 – Kestrel Works 49 LLC"

## 2. RINGKASAN
Kestrel Works 49 menjual Marigold, mesin chord untuk menulis lagu. Homepage: announcement bar hijau marquee, hero hitam "Artist (Price) Drop" dengan gambar keyboard Marigold dan promo 25% off, dua baris produk featured, bagian Marigold (Ideas/Hardware/Software/Community), The Garden, Kestrel Works 49 Studios, Community (testimoni bernama, teks quote TIDAK dibangun verbatim), dan penutup "Stay Kestrel Works 49." dengan form email. /pricing, /about, /careers semuanya 404 bermerek; /blog redirect ke /blogs/content-hub ("Transmissions", tanpa post terlihat); /contact 404 polos gaya server (template berbeda). TIDAK ADA cookie dialog. TIDAK ADA video teramati di browser (6 &lt;video&gt; ada di HTML mentah).

## 3. STRUKTUR NAVIGASI
- Header: "Kestrel Works 49", "MARIGOLD", "PLUGINS", "SHOP ALL", "SUPPORT", "BAG 0".
- Announcement bar di atas header: "ARTISTPRICE: 25% OFF MARIGOLD" berulang (marquee).

## 4. WARNA & TIPOGRAFI
- Warna (terminal): latar hitam hero, aksen hijau neon pada announcement bar; tombol gelap.
- Font (terminal): satu display sangat chunky/membulat untuk headline, sans gaya Swiss (regular, bold, semibold, mono) untuk body/UI, dan serif editorial ultra-tipis untuk aksen. Nama font tidak dipublikasikan.
- Ukuran teks (terminal): H1 48px (class text-d2), --text-h1 24px, --text-d3 32px; radius tersering 16px (2xl), 24px (3xl), 32px (4xl). Breakpoint: 640 / 768 / 1024 / 1280 / 1440 / 1680 / 1880. prefers-reduced-motion: 1 aturan.
- Transisi (terminal): --default-transition-duration .15s (150ms); duration classes 100/200/300/400/500/700/750; transition .2s transform, .3s opacity.

## 5. URUTAN SECTION HOMEPAGE
1. Announcement bar: "ARTISTPRICE: 25% OFF MARIGOLD" berulang.
2. Hero (latar hitam, gambar keyboard Marigold): H1 "Artist (Price) Drop"; "25% Off*", "Limited Stock. Limited Time.", tombol "CLAIM YOURS", "*The price, not the product."
3. "Featured Products" (H2, muncul dua kali): baris pertama "Marigold MGD—1" (tanpa harga) dan "???N20" (tanpa harga); baris kedua "Marigold MGD—1 with Case", "Marigold V Plugin", "Very Orange Case", "Coiled USB-C Cable Yellow" + tombol "QUICK ADD" dan "SHOP ALL".
4. Marigold sebagai chord machine untuk songwriting: heading pendek "Ideas", "Hardware", "Software", "Community".
5. "The Garden": ajakan bergabung Patreon dan Discord.
6. "Kestrel Works 49 Studios": menonton musisi memakai Marigold, link "WATCH ON YOUTUBE".
7. "Community": testimoni pengguna — bernama "Elias Brandt" / "VELLUM" (teks quote TIDAK dibangun verbatim — panel nama + catatan "quote text not verified"); testimoni Discord/Patreon lain namanya tidak tercatat.
8. Penutup "Stay Kestrel Works 49.": field email, pilihan "NORTH AMERICA" / "INTERNATIONAL", tombol "SUBMIT" (ditampilkan disabled).
9. Footer: "FIND WHAT'S ON YOUR MIND", link "RETURNS POLICY", "PRIVACY POLICY", "TERMS OF SERVICE", "WARRANTY", "YOUR PRIVACY CHOICES", "IMPRINT", "INSTAGRAM", "YOUTUBE", "PATREON", "DISCORD", "TIKTOK", delapan badge metode pembayaran generik, "© 2026 Kestrel Works 49", "Made with Love And Money", tombol "JOIN THE MAILING LIST".

## 6. HARGA & STATISTIK
- "Marigold MGD—1 with Case" — $699 (US dollar); "Marigold V Plugin" — $149 (US dollar); "Very Orange Case" — $89 (US dollar); "Coiled USB-C Cable Yellow" — $20 (US dollar). Situs menampilkan literal mata uang (lihat §12); di build ditulis deskriptif "US dollar" per keputusan pemilik proyek 26 Nov 2026.
- "Marigold MGD—1" dan "???N20" (baris pertama) TIDAK ADA harga yang ditampilkan.
- TIDAK ADA statistik numerik lain yang tercatat.

## 7. DETAIL HOMEPAGE
- H1: "Artist (Price) Drop" (1 H1; di HTML mentah: &lt;h1 class='text-d2 mb-2'&gt;, 48px — konsisten dengan observasi browser).
- H2: "Featured Products" (dua kali), "Kestrel Works 49 makes products that help you find what's on your mind.", "The Garden", "Kestrel Works 49 Studios", "Community", "Stay Kestrel Works 49."
- Loading: area "Featured Products" pertama sempat blank putih besar (2 gambar pending 906 × 906); baris kedua juga blank (4 gambar produk pending 447 × 447 + 1 gambar kecil; gambar Studios pending 1142 × 952). Gambar The Garden kemudian ter-decode (6 gambar). TIDAK ADA gambar yang dilaporkan gagal. Setelah reload, hero tampil dan 1 gambar ter-decode, 0 pending.
- Animasi: satu-satunya gerakan yang terverifikasi dari tampilan statis adalah announcement bar berulang di atas homepage. TIDAK ADA video yang terlihat diputar.
- Cookie dialog: TIDAK ADA di halaman mana pun. Footer memuat link "YOUR PRIVACY CHOICES", tapi TIDAK ADA teks cookie atau tombol accept/reject yang tampil.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Announcement bar marquee | animate-scroll 30s linear infinite ada di CSS; class dipakai 6× di HTML mentah | linear | terverifikasi |
| 2 | Hero reveal / fade-in | animation fade-in .4s / fade-in-up .4s ada di CSS | tidak tercatat | terverifikasi |
| 3 | Pixel in/out | pixel-in .3s linear / pixel-out .3s linear forwards ada di CSS | linear | terverifikasi |
| 4 | Play waves | play-wave-1/2/3 3s ease-in-out infinite ada di CSS | ease-in-out | terverifikasi |
| 5 | Swiper preloader spin | swiper-preloader-spin 1s infinite linear ada di CSS | linear | terverifikasi |
| 6 | Default transition | --default-transition-duration .15s (150ms) di CSS; duration classes 100/200/300/400/500/700/750 | tidak tercatat | terverifikasi |
| 7 | Video | 6 &lt;video&gt; di HTML mentah (loop, muted, playsinline, poster; play/pause via x-intersect); tidak ada video teramati di browser | tidak tercatat | tidak terverifikasi |
| 8 | Loader / spinner | 25 "loader" + 66 "spinner" di HTML mentah (Swiper preloader); tidak ada loader teramati di browser | tidak tercatat | terverifikasi |
| 9 | Gambar pending | gambar produk pending teramati di browser (2 gambar 906×906, lalu 4 gambar 447×447 + 1 kecil; Studios 1142×952); tidak ada gambar gagal | tidak tercatat | terverifikasi |
| 10 | Cookie | 35 "cookie" di HTML mentah (JS document.cookie / conversion tracking); tidak ada cookie dialog teramati di browser | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Announcement marquee "ARTISTPRICE: 25% OFF MARIGOLD".
- Kartu produk sebagai panel berlabel (bukan gambar).
- Testimoni: panel nama + catatan (tanpa teks quote).
- Form email "Stay Kestrel Works 49." dengan pilihan region (tombol SUBMIT ditampilkan disabled).
- TIDAK ADA cookie dialog, TIDAK ADA video yang diputar.

## 9. SUBPAGE
- /pricing — 404 bermerek. H1: "Go back. You're not supposed to see this." Latar foto full-screen pohon di atas air, tombol "BACK TO HOME". TIDAK ADA harga/produk/copy pricing.
- /about — 404 bermerek, identik dengan /pricing (H1, latar, tombol sama). TIDAK ADA copy about.
- /blog — redirect ke /blogs/content-hub. H1: "Transmissions". Kalimat intro (ringkasan: berbagi pekerjaan, update, dan pembelajaran dari studio); TIDAK ADA judul post, tanggal, atau daftar artikel di bagian atas; area di bawah intro berupa blank hitam besar di atas footer. Header/footer sama dengan homepage.
- /contact — 404 polos gaya server (template BERBEDA dari 404 bermerek). TIDAK ADA H1/H2. H3: "Something went wrong.", "What happened?", "404 Not Found", "What can I do?" Teks: URL yang diminta tidak ditemukan di server; link "Return to the previous page." TIDAK ADA detail kontak, form, atau navigasi situs.
- /careers — 404 bermerek, identik dengan /pricing dan /about. TIDAK ADA copy careers atau lowongan.

## 10. FOOTER
- Lihat §5 butir 9.

## 11. ALUR PENGGUNA
- Hero promo → produk featured → Marigold → The Garden → Studios → Community → Stay Kestrel Works 49 → footer. /pricing, /about, /careers → 404 bermerek; /blog → Content Hub tanpa post; /contact → 404 polos.

## 12. YANG BELUM PASTI
- Harga di situs menampilkan literal mata uang (14 kemunculan "USD" di HTML mentah, harga "$699 USD" dst.); di build ditulis deskriptif "US dollar" per keputusan pemilik proyek 26 Nov 2026.
- Produk baris pertama kedua bernama "???N20" persis seperti yang tampil di page content browser; HTML mentah mengonfirmasi nama itu (alt "???N20", file gambar kartu produk N20). TIDAK ADA harga untuk produk ini.
- 6 &lt;video&gt; di HTML mentah (loop, muted, playsinline, poster); TIDAK ADA video teramati di browser — TIDAK dibangun sebagai video.
- 1 &lt;iframe&gt; di HTML mentah (modal video, src dinamis via :src); TIDAK ADA iframe teramati di browser — TIDAK dibangun sebagai iframe; dicatat di sini saja.
- 35 "cookie" di HTML mentah semuanya JS (document.cookie / conversion tracking); TIDAK ADA cookie dialog teramati — TIDAK dibangun dialog cookie.
- H1 counts: 1/1/1/1/0/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (9V/0B/1X); sel Durasi/Easing terisi: 14.
