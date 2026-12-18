# SPESIFIKASI REPLIKA — Velora 65 (#831, Lapa, batch 167)

## 1. IDENTITAS
- Situs: Velora 65 — https://velora65.example
- Nomor: #831 (fase 2 Lapa)
- Folder: `lapa/Velora 65/`
- Judul tab homepage: "Velora 65 Skincare | Discover Personalized Skincare"

## 2. RINGKASAN
Velora 65 adalah toko skincare personalisasi (WooCommerce/WordPress). Homepage: H1 "Skin you feel proud of"; strip Black Friday "Black Friday | 20% off sitewide | Starting 11/25."; produk Best Sellers (Cleanser $29, Serum $49, Moisturizer $48, Set $106); ritual tiga langkah "Cleanse, treat, moisturize."; carousel video "Velora 65 in action" 15 item (item sisanya "Unable to play media."); 10 nama testimonial (teks tidak dikutip); cookie banner "We value your privacy" kiri bawah; strip lengket kanan bawah "20% off sitewide / Shop now"; header lengket Shop / About / Journal / Contact + "Your Bag (0)". /pricing, /blog, /careers 404 ("This page went missing.") dengan 3 produk + set $106 di bawah pesan; /about redirect ke /about-onskn/ (H1 "Skincare built by someone who needed it."); /contact hidup (hello@velora65.example, hello@velora65.example). Gambar pending/transient di banyak tempat — dibangun sebagai panel berlabel.

## 3. STRUKTUR NAVIGASI
- Header (lengket): logo "Velora 65", "Shop", "About", "Journal", "Contact", "Your Bag (0)".
- Footer: "Copyright © 2026 Velora 65. All rights reserved", badge App Store / Google Play (panel berlabel).

## 4. WARNA & TIPOGRAFI
- Warna (terminal, main.css): krem #F8F2ED / #f7f1ea; teks gelap #1f1310 / #1c1410; cokelat #3a2a20; rust #8a3524 / #943E25; pasir #eadfd5; putih #fff.
- Font (terminal): 'Jost', sans-serif; Georgia, serif (display).
- Ukuran teks (terminal): 15px tersering, lalu 14px, 16px, 17px, 13px, 18px, 22px, 12px, 20px, 24px. Breakpoint: max-width 767/1099/599/1023; min-width 768/1024/1100. Radius: 999px (37×), 28px (10×), 50%, 2px, 24px, 12px. prefers-reduced-motion: 6 aturan.
- Easing tersering (terminal): linear (27×), ease (18×), cubic-bezier(.2,.8,.2,1) (5×).

## 5. URUTAN SECTION HOMEPAGE
1. Strip atas: "Black Friday | 20% off sitewide | Starting 11/25."
2. Hero: H1 "Skin you feel proud of"; promo "Black Friday: 20% off sitewide"; ringkasan (personalised skincare, ritual tiga langkah); tombol "Take the quiz", "Shop the ritual".
3. Best Sellers (H2 "Best Sellers"): Pore Velora 65 Cleanser $29; Even Velora 65 Serum $49; Dew Glisten Moisturizer $48. Panel catatan: saat pertama tiba, 4 gambar produk pending dan kartu putih/kosong; Cleanser dan Moisturizer masih kosong di tampilan berikutnya.
4. Shop by skin concern (H2 "Shop by skin concern").
5. What's inside (H2 "What's inside").
6. Your ritual in three steps (H2 "Your ritual in three steps"): "Cleanse, treat, moisturize." — Cleanse / Treat / Moisturize.
7. Velora 65 in action (H2 "Velora 65 in action"): carousel video 15 item ("1/15", Previous/Next) — panel berlabel; item pertama gambar diam orang memakai produk; item sisanya disabled "Unable to play media." Tidak ada video yang terlihat diputar. Carousel tidak tampak maju sendiri.
8. The Velora 65 Set (H2 "The Velora 65 Set"): Velora 65 Set $106; "Shop the ritual".
9. Dew Glisten Moisturizer (H2 "Dew Glisten Moisturizer"): panel rust-brown besar kosong saat gambar pending; $48.
10. What people are saying (H2 "What people are saying"): 10 nama saja — Sophie M., Emma R., Daniel K., Sarah L., Alex T., Jess M., Aisha K., Mia P., Lily H., Nathan W. Teks testimoni tidak dikutip (panel catatan "quote text not verified").
11. Velora 65 Face Serum (H2 "Velora 65 Face Serum"): dua panel kosong besar — gradien cokelat kiri, krem kanan — saat kedua gambar pending; keduanya sudah termuat di tampilan berikut. Even Velora 65 Serum $49.
12. Follow us @velora65 (H2 "Follow us @velora65"): satu tile pending di tepi kanan (panel berlabel).
13. Frequently asked questions (H2 "Frequently asked questions"): pertanyaan/jawaban tidak tercatat di laporan.
14. Stay in the know (H2 "Stay in the know"): newsletter (email + Subscribe).
15. Footer: "Copyright © 2026 Velora 65. All rights reserved"; badge App Store / Google Play. Panel catatan: image check terakhir menandai 3 gambar unavailable (logo header 142×20 dan dua badge 136×40), padahal logo dan badge masih terlihat di screenshot — flag itu tidak diperlakukan sebagai kegagalan visual terkonfirmasi.

## 6. HARGA & STATISTIK
- Harga: Pore Velora 65 Cleanser $29; Even Velora 65 Serum $49; Dew Glisten Moisturizer $48; Velora 65 Set $106. Penawaran Black Friday: 20% off sitewide. Semua harga memakai simbol "$" saja (tanpa kode mata uang tampil).
- Carousel video 15 item; 10 nama testimonial.

## 7. DETAIL HOMEPAGE
- H1: "Skin you feel proud of" (browser). H1 di HTML mentah: "Skin you feel proud of." (dengan titik) — build mengikuti browser.
- H2 (urutan visual): "Best Sellers", "Shop by skin concern", "What's inside", "Your ritual in three steps", "Velora 65 in action", "The Velora 65 Set", "Dew Glisten Moisturizer", "What people are saying", "Velora 65 Face Serum", "Follow us @velora65", "Frequently asked questions", "Stay in the know". Juga ada di struktur halaman: "Your Bag (0)".
- Testimonial: nama saja (lihat §5.10); teks tidak dikutip.
- Loading/blank: transient blank/pending berulang lalu sebagian besar termuat di tampilan berikutnya (lihat §5.3, §5.9, §5.11, §5.12, §5.15).
- Animasi/gerakan: tidak ada autoplay atau gerakan lain yang teramati di tampilan diam; carousel tidak tampak maju sendiri. Header dan strip 20%-off tetap (fixed) saat scroll.
- Reload: satu reload; kembali ke posisi footer, URL/judul/konten tidak berubah.
- Cookie banner: ada sepanjang scroll homepage dan setelah reload, kiri bawah, judul "We value your privacy", tombol "Customize", "Reject all", "Accept all". Menutupi area kiri bawah footer/copyright secara persisten. Tidak ditutup.
- Video/iframe: tidak ada iframe. Carousel "Velora 65 in action" 15 item video; item pertama gambar diam; sisanya disabled "Unable to play media." Tidak ada video yang terlihat diputar. 16 &lt;video&gt; di HTML mentah (hero campaign video muted loop playsinline preload="none") — tidak teramati di browser, tidak dibangun sebagai video.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Ticker strip | animation ticker 25s linear infinite ada di CSS | linear | terverifikasi |
| 2 | Marquee RTL | animation marquee-rtl 35s linear infinite ada di CSS | linear | terverifikasi |
| 3 | onxloop animations | animation onxloop 36s/45s/70s linear infinite ada di CSS | linear | terverifikasi |
| 4 | onxfloat | animation onxfloat 6s ease-in-out infinite ada di CSS | ease-in-out | terverifikasi |
| 5 | Footer marquee | animation onsknFootMq 22s linear infinite ada di CSS | linear | terverifikasi |
| 6 | Transitions | transition all .15s/.25s/.3s/.5s/.75s; background-color .2s/.3s ada di CSS | cubic-bezier(.2,.8,.2,1) | terverifikasi |
| 7 | Sticky header + offer strip | header lengket dan strip "20% off sitewide / Shop now" tetap (fixed) saat scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 8 | Video carousel (no autoplay) | carousel "Velora 65 in action" tidak tampak maju sendiri (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 9 | Transient pending images | gambar produk pending lalu termuat di tampilan berikutnya; panel Moisturizer rust-brown kosong; panel Face Serum gradien cokelat/krem kosong saat pending (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Video + USD di HTML mentah | 16 &lt;video&gt; di HTML mentah (hero campaign, muted loop playsinline preload="none"); 1 "USD" hanya di JS Google Site Kit (wcdata.currency) — bukan harga tampil | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Tombol "Take the quiz", "Shop the ritual", "Subscribe", "Send message", "Customize", "Reject all", "Accept all" (statis).
- Carousel "Velora 65 in action": label "1/15", Previous/Next (statis di build; counter diperbarui script.js).
- Form: newsletter (email), contact (Name/Email/Message).
- Semua gambar sebagai panel berlabel kosong (bukan &lt;img&gt;).

## 9. SUBPAGE
- /pricing — 404, tanpa redirect. Title "Page not found | Velora 65". H1 "This page went missing." Ringkasan: link mungkin lama atau salah ketik, dengan link ke shop. Tiga produk dan set $106 ditampilkan di bawah pesan 404. Cookie banner ada.
- /about — redirect ke /about-onskn/. Title "About | Velora 65". H1 "Skincare built by someone who needed it." H2 di atas: "Meet our founder", "How we get there", "Velora 65 is clean skincare"; H2 footer "Follow us @velora65", "Frequently asked questions", "Stay in the know". Founder: prose tentang perjuangan acne/kulit founder yang melahirkan brand (diringkas). Potret founder pending (912×860) saat capture tetapi terlihat di screenshot. Cookie banner tidak terlihat di tampilan atas About saat capture.
- /blog — 404, tanpa redirect. Title "Page not found | Velora 65". H1 "This page went missing." Layout 404 sama seperti /pricing, dengan tiga produk. Cookie banner ada. Tidak ada daftar blog.
- /contact — hidup, tanpa redirect. Title "Contact Velora 65 | Support, Shipping and Returns". H1 "Contact Velora 65". H2: "Shipping and general inquiries", "Press inquiries", "Send us a message", "Shipping and returns", "Frequently asked questions". Teks pendek: "We'd love to hear from you."; hello@velora65.example; hello@velora65.example. Form Name/Email/Message + "Send message" (tidak diisi). Cookie banner ada.
- /careers — 404, tanpa redirect. Title "Page not found | Velora 65". H1 "This page went missing." Layout 404 sama seperti /pricing dan /blog, dengan tiga produk. Cookie banner ada. Tidak ada daftar careers.

## 10. FOOTER
- "Copyright © 2026 Velora 65. All rights reserved"; badge App Store / Google Play (panel berlabel).

## 11. ALUR PENGGUNA
- Homepage hidup; /about redirect ke /about-onskn/; /contact hidup; /pricing, /blog, /careers 404 dengan produk di bawah pesan.

## 12. YANG BELUM PASTI
- H1 HTML mentah "Skin you feel proud of." (dengan titik) vs browser "Skin you feel proud of" — build mengikuti browser.
- 16 &lt;video&gt; di HTML mentah (hero campaign video, muted loop playsinline preload="none", data-land/data-port) — browser hanya melihat item carousel "Unable to play media."; tidak dibangun sebagai video.
- 1 "USD" hanya di JS Google Site Kit (`window._googlesitekit.wcdata.currency = "USD"`) — bukan harga tampil; literal "USD" tidak ada di build.
- 11 kemunculan "loader" di HTML mentah (nama class/JS); tidak ada loader visual yang teramati di browser.
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 16.
