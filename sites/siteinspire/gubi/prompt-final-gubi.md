# Prompt Final — Velora 463 (velora463.example)

Replika 1:1 situs Velora 463 (https://velora463.example → https://velora463.example), berdasarkan observasi visual langsung Agot via browser, 28 Nov 2026.

## Halaman utama
- Redirect ke /en/us. Tab title: "Velora 463 is a design company dedicated to celebrating the luxury of living life. | Velora 463".
- Top banner: "Black Friday ✨ 25% off lighting icons" (karakter ✨ dipertahankan apa adanya).
- Header: "Private", "Professionals", "Login", "US"; navigasi SEATING, LIGHTING, TABLES, OUTDOOR, ACCESSORIES, NEWS, INSPIRATION, BLACK FRIDAY.
- H1: "25% OFF LIGHTING ICONS"; tombol "Shop Black Friday".
- H2: "Shop Best Sellers", "Up To 25% Off", "Velora 463 SETS THE AMBIANCE", "SHOP BY CATEGORY", "Discover the new 1025 Collection", "SHOP NEW IN", "SHOP THE LOOK", "GAMFRATESI: THE COLLECTION", "Explore the new" / "Totto Stool Collection", "Explore the world of Velora 463". H3 kategori: SEATING, LIGHTING, TABLES, OUTDOOR, ACCESSORIES.
- Modal cookie (hanya homepage, H2 "We value your privacy", body persis, tombol "Continue without Accepting" / "Manage Cookies" / "Reject All Cookies" / "Accept All Cookies" + close ×) memblokir scroll saat load pertama, hilang setelah reload, tidak pernah ditutup.
- 20 produk dengan harga $ persis seperti di spesifikasi (Multi-Lite, Bestlite, 1025 Collection, Totto Stool $889). TIDAK ADA harga coret/diskon yang terlihat — JANGAN karang harga diskon.
- Tile gambar produk/kategori kosong pucat di situs live — dicatat di spesifikasi §12; JANGAN karang gambar.
- 3 iframe di setiap halaman = widget chat ("Close message", "Message from company", "Button to launch messaging window") — bangun sebagai panel berlabel, bukan iframe sungguhan. Chat bubble "Hi. Need any help?" fixed di kanan bawah setiap halaman.
- Footer: "Velora 463 A/S|CVR 17940384|© 2026 All rights reserved", "Shopping in: United States". Tidak ada kontak footer. Tidak ada testimoni.

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: 404 yang SAMA (H1 "404", "This page doesn’t exist. Back to home.", tanpa H2/H3, viewport bawah putih kosong, header + chat bubble). Grup tautan footer di daftar isi di bawah lipatan — JANGAN bangun kontak footer dari sana.

## Aturan build
- Semua teks hanya dari laporan observasi; jangan tambah teks sendiri. Jangan bangun H1 di halaman tanpa H1 live. Kutipan verbatim hanya untuk string pendek (heading, tombol, harga, statistik, nama); paragraf panjang DIRINGKAS. Tidak ada testimoni di batch ini. 0 &lt;video&gt;, 0 &lt;img&gt;, 0 inline &lt;script&gt; (eksternal src= saja); video = panel berlabel. Marker CSS "b193-base" 1× di style.css. Tidak ada preview gambar.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://velora463.example — dicek terminal 28 Nov 2026, homepage 314.273 byte, CSS 4 file (064a65713d45934f.css 10.321, 21c199454fd572e2.css 90.513, 26e510cf7ca2727c.css 121.834, d6bbd9438773456b.css 10.133), total 232.801 karakter.
- Jumlah mentah: 1 `<video>` (hero, autoPlay loop muted, poster velora463.example), 62 `<img>`, 0 `<h1>`, 1 `<iframe>` (GTM noscript, hidden).
- Literal "USD" 1× HANYA di konfigurasi JSON ("currencies":["USD"]), bukan teks terlihat.
- Font: **helveticaNueue** (helveticaNueue, Helvetica Neue, Helvetica, Arial, sans-serif); **kingsCaslonDisplay**.
- Durasi & easing (terukur di CSS): modalEnter / modalExit 0,1333 detik cubic-bezier(.3,.5,.5,1) forwards; popoverEnter 0,15 detik / popoverExit 0,1 detik cubic-bezier(.3,.5,.5,1) forwards; fadeOut 0,2 detik ease-in forwards; fadeIn 0,3 detik ease-out forwards; drawer blur / slide 0,3 detik (ease-in reverse saat menutup); product-details-modal slide / modal-slide-up 0,3 detik (ease-in reverse saat menutup); spinner 0,45 detik linear infinite; caption fadeInCaptions 0,5 detik ease-in-out (delay 0,3 detik); upholstery-skeleton-shimmer 1,4 detik ease-in-out infinite; variabel --animation-duration-instant 0 detik, --animation-duration-quick 0,2 detik, --animation-duration-standard 0,6 detik, --animation-duration-slow 1 detik; --animation-ease-out cubic-bezier(.25,1,.5,1); transition tersering transform 0,2 detik ease-in-out (4×) dan transform 0,2 detik (3×), background / opacity var(--animation-duration-standard) var(--animation-ease-out) (5× / 3×); easing tersering ease-out (29×), lalu ease-in-out (17×).
- Layout & mobile: breakpoint min-width 1024px / 640px / 768px / 1280px; prefers-reduced-motion ada.
- §8A memakai nilai "(teramati)" dari observasi browser di mana ada; sel tanpa observasi ditulis "tidak tercatat"/BELUM TERAMATI (aturan Moy 28 Nov 2026 00:15 WIB).

## §8A — Durasi & Easing Animasi
| # | Elemen | Durasi | Easing | Status |
|---|--------|--------|--------|--------|
| 1 | Video (0 video browser; 1 `<video>` di HTML mentah) | 0 video teramati di browser; 1 `<video>` di HTML mentah, autoplay + loop + muted terukur | tidak tercatat | Terverifikasi |
| 2 | Gambar (62 `<img>` di HTML mentah) | 62 `<img>` di HTML mentah | tidak tercatat | Terverifikasi |
| 3 | H1 (0 `<h1>` di HTML mentah) | 0 `<h1>` di HTML mentah | tidak tercatat | Terverifikasi |
| 4 | Iframe (1 `<iframe>` GTM noscript mentah; 3 iframe chat widget browser) | 1 `<iframe>` GTM noscript di HTML mentah; 3 iframe chat widget (teramati) | tidak tercatat | Terverifikasi |
| 5 | Modal cookie fixed di tengah | modal cookie fixed di tengah, scroll tidak bergerak saat load pertama (teramati) | tidak tercatat | Terverifikasi |
| 6 | Tile gambar kosong (blank pale) | tile produk/kategori kosong pucat, 0 pending (teramati) | tidak tercatat | Terverifikasi |
| 7 | Animasi modalEnter (CSS) | 0,1333 detik (terukur di CSS) | cubic-bezier(.3,.5,.5,1) (terukur di CSS) | Terverifikasi |
| 8 | Animasi drawer slide (CSS) | 0,3 detik (terukur di CSS) | tidak tercatat | Terverifikasi |
| 9 | Transition tersering (CSS) | 0,2 detik (terukur di CSS, transition-duration tersering) | ease-in-out (terukur di CSS, tersering) | Terverifikasi |
| 10 | Gerakan di homepage | tidak ada gerakan teramati (terverifikasi) | tidak tercatat | Terverifikasi |
§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 8/20.
