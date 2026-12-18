# PROMPT FINAL — Velora 65 (#831, Lapa, batch 167)

Replika 1:1 homepage Velora 65 (https://velora65.example) + 5 sub-halaman (/pricing, /blog, /careers 404; /about redirect ke /about-onskn/; /contact hidup), dari laporan inspeksi visual batch 167 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. JANGAN membangun &lt;video&gt; (16 &lt;video&gt; di HTML mentah tidak teramati di browser — carousel dibangun sebagai panel berlabel). JANGAN menulis ulang teks testimoni (nama saja + panel "quote text not verified"). Harga tampil "$29 / $49 / $48 / $106" (simbol "$" saja); literal "USD" hanya di JS Site Kit — TIDAK ada di build.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://velora65.example — dicek terminal 28 Nov 2026, homepage 247.530 byte, 1 file CSS utama (main.css 162.962 byte).
- Font: 'Jost', sans-serif; Georgia, serif (display).
- Warna token: krem #F8F2ED / #f7f1ea; teks gelap #1f1310 / #1c1410; cokelat #3a2a20; rust #8a3524 / #943E25; pasir #eadfd5; putih #fff.
- Durasi & easing: animation ticker 25s linear infinite; marquee-rtl 35s linear infinite; onxloop 36s/45s/70s linear infinite; onxfloat 6s ease-in-out infinite; onsknFootMq 22s linear infinite; transition all .15s/.25s/.3s/.5s/.75s; background-color .2s/.3s. Easing tersering linear (27×), ease (18×), cubic-bezier(.2,.8,.2,1) (5×). Keyframes: ticker, marquee-rtl, onxloop, onxfloat, onsknFootMq.
- Layout & mobile: breakpoint max-width 767/1099/599/1023; min-width 768/1024/1100; radius 999px (37×), 28px (10×), 50%; ukuran teks 15px tersering, lalu 14px, 16px, 17px, 13px, 18px, 22px; prefers-reduced-motion 6 aturan.
- H1 di HTML mentah: 1 — "Skin you feel proud of." (dengan titik); browser membaca tanpa titik; build mengikuti browser. 16 &lt;video&gt; di HTML mentah (hero campaign, muted loop playsinline preload="none") — tidak teramati di browser, tidak dibangun sebagai video. 1 "USD" hanya di JS Google Site Kit (wcdata.currency) — bukan harga tampil. 0 iframe; 11 kemunculan "loader" di HTML mentah (nama class/JS).
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Krem hangat (#F8F2ED) dengan teks cokelat gelap (#1f1310) dan aksen rust (#8a3524); tombol pill 999px; kartu produk putih radius 28px. Font Jost untuk teks, Georgia untuk display.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Velora 65 homepage (velora65.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- Top strip: "Black Friday | 20% off sitewide | Starting 11/25."
- Sticky header: logo "Velora 65", "Shop", "About", "Journal", "Contact", "Your Bag (0)".
- Hero: H1 "Skin you feel proud of"; promo "Black Friday: 20% off sitewide"; summary "Personalised skincare: a three-step cleanse–treat–moisturise ritual, with ingredient and benefit descriptions."; buttons "Take the quiz", "Shop the ritual". Note panel about the raw-HTML H1 trailing full stop.
- Best Sellers (H2 "Best Sellers"): Pore Velora 65 Cleanser $29; Even Velora 65 Serum $49; Dew Glisten Moisturizer $48. Labelled product-image panels. Note panel: on first arrival four product images were pending and the cards were white/empty; the Cleanser and Moisturizer images were still blank in the next view.
- Shop by skin concern (H2 "Shop by skin concern").
- What's inside (H2 "What's inside").
- Your ritual in three steps (H2 "Your ritual in three steps"): "Cleanse, treat, moisturize." — Cleanse / Treat / Moisturize.
- Velora 65 in action (H2 "Velora 65 in action"): 15-item video carousel as a labelled panel — "1/15", Previous / Next; first items showed still images of people applying products; remaining items disabled, "Unable to play media." No video was seen playing. Note panel: the carousel did not appear to advance by itself.
- The Velora 65 Set (H2 "The Velora 65 Set"): Velora 65 Set $106; "Shop the ritual".
- Dew Glisten Moisturizer (H2 "Dew Glisten Moisturizer"): large empty rust-brown panel while the image was pending; $48.
- What people are saying (H2 "What people are saying"): names only — Sophie M., Emma R., Daniel K., Sarah L., Alex T., Jess M., Aisha K., Mia P., Lily H., Nathan W. Note panel: testimonial text was not quoted; quote text not verified.
- Velora 65 Face Serum (H2 "Velora 65 Face Serum"): two large blank panels — brown gradient left, cream right — while both images were pending; both had loaded by the following view. Even Velora 65 Serum $49.
- Follow us @velora65 (H2 "Follow us @velora65"): social tile panel; note that one tile was pending at the right edge.
- Frequently asked questions (H2 "Frequently asked questions"): answers not recorded.
- Stay in the know (H2 "Stay in the know"): newsletter email field + "Subscribe".
- Footer: "Copyright © 2026 Velora 65. All rights reserved"; App Store / Google Play badges as a labelled panel. Note panel about the three images flagged unavailable at the final footer view although still visible in the screenshot.
- Sticky bottom-right strip: "20% off sitewide — Shop now".
- Cookie banner, bottom-left: "We value your privacy", "Customize", "Reject all", "Accept all".

SUB-PAGES:
- pricing.html / blog.html / careers.html — identical 404: title "Page not found | Velora 65"; H1 "This page went missing."; summary "The link may be old or mistyped."; "Shop" link; the three products and the $106 set shown below the message; cookie banner present. blog.html note: no blog listing was shown. careers.html note: no careers listing was shown.
- about.html — title "About | Velora 65"; H1 "Skincare built by someone who needed it."; note panel that the live /about URL redirects to /about-onskn/. H2s "Meet our founder" (founder portrait as a labelled panel; summary of the founder's own acne/skin struggle leading to the brand), "How we get there", "Velora 65 is clean skincare"; footer H2s "Follow us @velora65", "Frequently asked questions", "Stay in the know". No cookie banner on this page (as captured).
- contact.html — title "Contact Velora 65 | Support, Shipping and Returns"; H1 "Contact Velora 65"; "We'd love to hear from you."; H2s "Shipping and general inquiries" (hello@velora65.example), "Press inquiries" (hello@velora65.example), "Send us a message" (Name/Email/Message form + "Send message"), "Shipping and returns", "Frequently asked questions". Cookie banner present.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b167-base" exactly once in style.css. No preview images.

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

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 16. H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
