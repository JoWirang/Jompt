# Spesifikasi — Velora 463 (velora463.example)

- Situs: https://velora463.example → https://velora463.example
- Batch: 193 (#963)
- Sumber: SiteInspire
- Observasi visual langsung oleh Agot via browser, 28 Nov 2026 (Environment 1)
- Inspeksi terminal: OK — lihat bagian Inspeksi Terminal di bawah

## H1 per halaman (teramati di browser)
- index.html: 1 — "25% OFF LIGHTING ICONS"
- pricing.html: 1 — "404"
- about.html: 1 — "404"
- blog.html: 1 — "404"
- contact.html: 1 — "404"
- careers.html: 1 — "404"

## Video per halaman (teramati di browser)
- Semua halaman: 0 video terlihat/didaftar; tidak ada video yang diputar.

## Iframe per halaman (teramati di browser)
- Semua halaman: 3 iframe — semuanya widget chat/messaging ("Close message", "Message from company", "Button to launch messaging window").

## Gambar per halaman (teramati di browser)
- Homepage: tile produk di "Shop Best Sellers", "Up To 25% Off" dan "SHOP NEW IN", serta tile kategori SEATING, LIGHTING, TABLES, OUTDOOR dan ACCESSORIES, tampil sebagai persegi kosong abu-abu pucat/putih — nama dan harga di bawahnya terbaca, tetapi tidak ada gambar lampu/kursi/meja yang terlihat. Gambar besar "Discover the new 1025 Collection" dan gambar besar "SHOP THE LOOK" juga tampil sebagai area pucat kosong (yang kedua dengan titik hotspot kecil dan label "View Totto Stool" / "View 1025 Dining Table" melayang di atas area kosong). Strip pucat kosong yang panjang juga muncul sebelum footer. Gambar yang tampil: gambar hero lampu di atas; gambar lampu fringe full-bleed di bawah "Velora 463 SETS THE AMBIANCE"; thumbnail kecil Totto Stool di kartu "$889" dekat footer. Cek gambar browser melaporkan 0 pending dan 0 tidak tersedia (1 decoded di atas, 0–1 decoded di bawah), jadi tile kosong tidak ditampilkan sebagai load pending.
- /pricing, /about, /blog, /contact, /careers: 0 gambar decoded di atas.

## Inspeksi Terminal — Nilai CSS Terukur
- Sumber: https://velora463.example — dicek terminal 28 Nov 2026, homepage 314.273 byte, CSS 4 file (064a65713d45934f.css 10.321, 21c199454fd572e2.css 90.513, 26e510cf7ca2727c.css 121.834, d6bbd9438773456b.css 10.133), total 232.801 karakter.
- Jumlah mentah: 1 `<video>` (hero, autoPlay loop muted, poster velora463.example), 62 `<img>`, 0 `<h1>`, 1 `<iframe>` (GTM noscript, hidden).
- Literal "USD" 1× HANYA di konfigurasi JSON ("currencies":["USD"]), bukan teks terlihat.
- Font: **helveticaNueue** (helveticaNueue, Helvetica Neue, Helvetica, Arial, sans-serif); **kingsCaslonDisplay**.
- Durasi & easing (terukur di CSS): modalEnter / modalExit 0,1333 detik cubic-bezier(.3,.5,.5,1) forwards; popoverEnter 0,15 detik / popoverExit 0,1 detik cubic-bezier(.3,.5,.5,1) forwards; fadeOut 0,2 detik ease-in forwards; fadeIn 0,3 detik ease-out forwards; drawer blur / slide 0,3 detik (ease-in reverse saat menutup); product-details-modal slide / modal-slide-up 0,3 detik (ease-in reverse saat menutup); spinner 0,45 detik linear infinite; caption fadeInCaptions 0,5 detik ease-in-out (delay 0,3 detik); upholstery-skeleton-shimmer 1,4 detik ease-in-out infinite; variabel --animation-duration-instant 0 detik, --animation-duration-quick 0,2 detik, --animation-duration-standard 0,6 detik, --animation-duration-slow 1 detik; --animation-ease-out cubic-bezier(.25,1,.5,1); transition tersering transform 0,2 detik ease-in-out (4×) dan transform 0,2 detik (3×), background / opacity var(--animation-duration-standard) var(--animation-ease-out) (5× / 3×); easing tersering ease-out (29×), lalu ease-in-out (17×).
- Layout & mobile: breakpoint min-width 1024px / 640px / 768px / 1280px; prefers-reduced-motion ada.
- §8A memakai nilai "(teramati)" dari observasi browser di mana ada; sel tanpa observasi ditulis "tidak tercatat"/BELUM TERAMATI (aturan Moy 28 Nov 2026 00:15 WIB).

## Halaman utama
- Redirect: velora463.example → /en/us. Tab title: "Velora 463 is a design company dedicated to celebrating the luxury of living life. | Velora 463". Reload 1×; scroll dicoba ~0,7 layar sampai footer.
- Top banner: "Black Friday ✨ 25% off lighting icons".
- Header: "Private", "Professionals", "Login", "US"; navigasi "SEATING", "LIGHTING", "TABLES", "OUTDOOR", "ACCESSORIES", "NEWS", "INSPIRATION", "BLACK FRIDAY". Header juga berisi tombol ikon saja (pencarian, lokasi, keranjang) tanpa teks terlihat — bukan heading.
- H1: "25% OFF LIGHTING ICONS"; tombol "Shop Black Friday".
- H2: "Shop Best Sellers", "Up To 25% Off", "Velora 463 SETS THE AMBIANCE", "SHOP BY CATEGORY", "Discover the new 1025 Collection", "SHOP NEW IN", "SHOP THE LOOK", "GAMFRATESI: THE COLLECTION", "Explore the new" / "Totto Stool Collection" (dua baris dari satu blok heading), "Explore the world of Velora 463".
- H3 (di bawah SHOP BY CATEGORY): "SEATING", "LIGHTING", "TABLES", "OUTDOOR", "ACCESSORIES".
- Tidak ada heading kosong/structure-only. "SIGN UP FOR OUR NEWSLETTER" tampil di footer sebagai teks biasa, bukan heading.
- Modal cookie (hanya homepage): panel modal di tengah meredupkan seluruh homepage dan scroll tidak menggerakkan halaman saat load pertama (empat percobaan scroll ~0,7 layar membuat screenshot tidak berubah, hanya hero dan panel yang terlihat). Panel tidak diklik/ditutup. Setelah reload panel tidak ada lagi dan scroll berjalan normal; tidak muncul lagi di lima sub-halaman. Heading "We value your privacy"; body persis seperti di build; tombol (di daftar isi): "Continue without Accepting", "Manage Cookies", "Reject All Cookies", "Accept All Cookies"; plus tombol close (×) tanpa nama di kanan atas panel.
- Newsletter (seperti terdaftar, tampaknya terpotong): "Enjoy 10% off your first purchase and be the first to hear about new collections, special invitation". Persetujuan newsletter: "By subscribing, you agree to receive emails from Velora 463. You can unsubscribe at any time. Read our Privacy Policy to see how we handle your data."
- Paragraf 1025 Collection dan "Explore the world of Velora 463" DIRINGKAS. Chat bubble di setiap halaman: "Hi. Need any help?" (tetap di kanan bawah).
- Produk (semua harga "$", tanpa label mata uang lain; locale United States; TIDAK ADA harga coret/diskon yang terlihat, meskipun ada banner 25% off):
  - Shop Best Sellers: "Multi-Lite Portable Lamp" $595; "Multi-Lite Pendant Lamp, Brass" $1,245; "Multi-Lite Pendant Lamp, Small, Brass" $745; "Multi-Lite Pendant Lamp, Large, Brass" $1,495; "Multi-Lite Table Lamp" $1,245; "Multi-Lite Floor Lamp" $2,945; "Multi-Lite Pendant Lamp" $1,245.
  - Up To 25% Off: "Bestlite BL3 Table Lamp, Medium" $1,245; "Bestlite BL3 Table Lamp, Small" $1,095; "Bestlite BL2 Table Lamp" $895; "Bestlite BL1 Table Lamp" $595; "Bestlite BL3 Floor Lamp" $2,195; "Bestlite BL3 Pendant Lamp, Medium" $1,295; "Bestlite BL3 Pendant Lamp, Small" $1,145; "Bestlite BL1 Pendant Lamp" $945.
  - SHOP NEW IN (1025 Collection): "Coco Dining Chair" $1,245; "Velora 463 1025 Table" $1,595; "Velora 463 1025 Chair" $895; "Velora 463 1025 Dining Table" $2,495.
  - SHOP THE LOOK / GamFratesi: "Totto Stool" $889.
  - Catatan visibilitas: sebagian besar nama dan harga produk/kategori dibaca dari daftar isi halaman sekaligus screenshot, karena tile gambarnya kosong; nama dan harga sendiri terbaca di screenshot.
- Footer: "Velora 463 A/S|CVR 17940384|© 2026 All rights reserved", "Shopping in: United States", grup tautan (COMPANY, CUSTOMER SERVICE, PROFESSIONALS, FOLLOW US), newsletter sign-up. Tidak ada kontak footer.
- Tidak ada testimoni.

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: SEMUA 404 yang sama (redirect ke bentuk /en/us/). Tab title: "Page not found | Velora 463". H1: "404"; satu-satunya copy terlihat di atas: "This page doesn’t exist. Back to home." ("home" adalah tautan). Tanpa H2/H3, tanpa produk/harga/testimoni, tanpa cookie banner, tanpa kontak footer di atas; sisa viewport putih kosong, dengan header biasa dan chat bubble. Video 0; iframe 3 (widget chat); gambar decoded di atas 0. Grup tautan footer (termasuk "About Velora 463", "Contact", "Careers") ada di daftar isi halaman di bawah lipatan, tidak terlihat secara visual di atas — tidak ada detail footer yang dibangun dari sana.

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

## §12 Catatan lain
- Raw-vs-browser (menunggu Moy): 1 `<video>` mentah (hero, autoPlay loop muted) vs 0 video teramati di browser; 62 `<img>` mentah vs 1 decoded di atas + 0–1 decoded di bawah di browser (tile kosong tidak tercatat pending); 0 `<h1>` mentah vs 1 browser ("25% OFF LIGHTING ICONS" — konten homepage di-render JS, tidak ada di HTML mentah; build mengikuti browser); 1 `<iframe>` mentah (GTM noscript) vs 3 iframe widget chat di browser.
- Literal "USD" 1× HANYA di konfigurasi JSON ("currencies":["USD"]), bukan teks terlihat.
- "Shopping in: United States" di footer BUKAN mata uang — dibangun apa adanya.
- Tile gambar kosong dicatat apa adanya; tidak ada gambar yang dikarang di build.
