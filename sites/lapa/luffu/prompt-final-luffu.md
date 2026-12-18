# PROMPT FINAL — Lumen Craft 69 (#720, Lapa, batch 144)

Replika 1:1 situs Lumen Craft 69 (https://lumencraft69.example) — homepage + 5 sub-halaman (/pricing, /about, /blog, /careers 404 bermerek; /contact error polos tanpa merek). Tulis SEMUA copy dari spesifikasi `spesifikasi-luffu.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Banner promo gelap di atas: "Preorder today and save $50 on Lumen Craft 69 Link ($249.99 after $50 instant savings)." — "Preorder today" adalah link.
- Header sticky: logo "Lumen Craft 69"; nav "Lumen Craft 69 Link", "Life with Lumen Craft 69", "What’s Next", "Our Story"; "Cart, 0 items" (ikon tas).
- Hero carousel: H1 "When the whole family relies on you, rely on Lumen Craft 69". Teks "From the founders of Fitbit™, Lumen Craft 69 makes it easy to stay on top of your whole family’s health, safety, and wellbeing." Kartu di atas foto hero: "Lumen Craft 69 Link is now available". Slide (panel berlabel, BUKAN video): "Lumen Craft 69 Link" — "The Ultimate LTE Health and Safety Band."; "What’s Next" — "A new smart device that brings the Family Intelligence of Lumen Craft 69 into the home."; "Lumen Craft 69 App" — "Turn health, safety, and wellness insights into actionable alerts with the App."; slide ke-4 sebagai panel catatan "slide 4 title not verified". Kontrol: "Next slide", "Go to slide 1", "Go to slide 2", "Go to slide 3", "Go to slide 4". Tombol: "Preorder Lumen Craft 69 Link" (×2), "Learn more" (×2), "Our Story", "A day in the life with Lumen Craft 69".
- H1 kedua: "Tech that lightens your mental load, from the founders of Fitbit".
- "Our family of products can help yours" (H2): H3 "Lumen Craft 69 App", "Lumen Craft 69 Link", "Coming Soon".
- "For the caregivers who do it all" (H2): tab "Around-the-clock guardian" (terpilih), "Effortless health logging", "Easy health Q&A", "Involve family & caregivers". Teks panel (apa adanya, terpotong): "You have enough on your plate. Lumen Craft 69 watches for changes—missed medications, shifting health and act…"
- "Featured in" (H2): logo press "AARP", "The Verge", "Forbes", "USA Today", "WIRED", "CNET", "Fast Company", "The Washington Post" (marquee).
- Footer: H2 "You don’t have to carry it all alone.", tombol "Sign up for newsletter updates", link "Lumen Craft 69 Link", "Life With Lumen Craft 69", "What’s Next", "Our Story", "Contact", "Instagram", "X", "Facebook", "LinkedIn", "Privacy Policy", "Terms", "©Lumen Craft 69 All Rights Reserved."

## SUB-HALAMAN
- pricing.html, about.html, blog.html, careers.html: 404 bermerek identik. Judul tab "404 Not Found – Lumen Craft 69". H1 "Oops, this page is missing". Teks persis: "We can't seem to find the page you were looking for. It may have been moved or deleted. Let's get you back on track." Tombol "Explore Lumen Craft 69 Link →" (ke index.html) + link header/footer standar. Gambar band Lumen Craft 69 Link emas di kanan sebagai panel berlabel.
- contact.html: halaman error polos tanpa merek. Judul tab "404 Not Found". TANPA H1. H3 "What happened?" dan "What can I do?" Teks persis: "Something went wrong." / "What happened?" / "404 Not Found" / "What can I do?" / "Return to the previous page." Hanya link "Return to the previous page." TANPA header, navigasi, cart, footer, gambar, harga, atau cookie dialog.

## ATURAN
- 0 video, 0 gambar, 0 inline script. 26 <video> di HTML mentah dibangun sebagai panel berlabel, BUKAN elemen video.
- JANGAN membangun H1 di /contact (tidak ada H1 live).
- JANGAN mengarang judul slide ke-4 atau kelanjutan teks panel caregiver.
- Harga hanya "$249.99 after $50 instant savings" / "save $50" di banner; tidak ada harga lain.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero carousel (slide) | tidak tercatat (auto-advance tidak terverifikasi; kontrol slide terlihat) | tidak tercatat | BELUM terverifikasi |
| 2 | Loader | 0 loader visual; "loader" di HTML mentah hanya modul JS Shopify | tidak tercatat | BELUM terverifikasi |
| 3 | Header (sticky) | header sticky (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Tombol/hover | opacity .24s ease-in-out (8× di CSS); opacity .24s cubic-bezier(0.4,0,0.6,1); color .24s ease-in-out; transform .28s cubic-bezier(0.4,0,0.6,1) | ease-in-out (19× di CSS); cubic-bezier(0.4,0,0.6,1) | terverifikasi |
| 5 | Video cover (26 <video>) | 26 <video> video-cover__video muted loop playsinline preload="metadata" di HTML mentah; tidak terlihat memutar di browser | tidak tercatat | tidak terverifikasi |
| 6 | Marquee ("Featured in") | featured-marquee-scroll calc(var(--marquee-items, 10) * 5s) linear infinite ada di CSS | linear | terverifikasi |
| 7 | H1 (ukuran) | .text-h1 3.8rem (mobile) / 4.8rem (desktop), line-height 1, letter-spacing -.2rem di CSS | tidak tercatat | terverifikasi |
| 8 | Cookie dialog | tidak tercatat (tidak ada dialog teramati) | tidak tercatat | BELUM terverifikasi |
| 9 | Footer | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 10 | Promo banner | tidak tercatat | tidak tercatat | BELUM terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://lumencraft69.example — dicek terminal 28 Nov 2026, homepage 190.442 byte, CSS 3 file, total 114.524 karakter.
- Font: 'ABCArizonaFlare', Georgia, serif (display/H1/H2); 'ABCArizonaSans', sans-serif (body/CTA/legal). --easing-sharp: cubic-bezier(0.4, 0, 0.6, 1).
- Warna token: #080808, #202223, #5c5f62, #f6f7f0, #fafbfb, #fcfcfa, #f6f6f7, #cb3801, #550957, #792866, #7a5c34, #3d2f1c, #b5ddff, #d7ebf7, #eef3ff, #ffd2cd.
- Durasi & easing: opacity .24s ease-in-out (8×); opacity .24s var(--easing-sharp) (6×); color .24s ease-in-out; width .3s var(--easing-sharp); opacity .24s var(--easing-sharp), visibility .24s var(--easing-sharp); background-color .24s var(--easing-sharp), color .24s var(--easing-sharp), border-color .24s var(--easing-sharp); opacity .4s ease; background .24s ease-in-out; border-color .24s ease-in-out; transform .28s var(--easing-sharp). Easing tersering: ease-in-out (19×), ease (2×).
- Keyframes: featured-marquee-scroll — animation: featured-marquee-scroll calc(var(--marquee-items, 10) * 5s) linear infinite.
- Breakpoint (min-width): 768px (51×), 1024px (50×), 640px, 1280px, 980px, 390px; max-width 1023px, 767px. prefers-reduced-motion: 10 kemunculan. Radius tersering: 50%, 1.2rem, 1.6rem, 8px, 2.4rem, .8rem, 999px. Ukuran teks tersering: 1.6rem, 2rem, 1.4rem, 1.5rem, 1.2rem, 2.4rem, 2.8rem, 3.2rem, 4.4rem, 3.8rem, 4.8rem, 4rem, 6.4rem. Max-width: 1024px, 1100px, 112.9rem, 113.2rem, 119.2rem, 1280px.
- H1 di HTML mentah: "When the whole family relies on you, rely on Lumen Craft 69" (class home-hero__heading text-h1) dan "Tech that lightens your mental load, from the founders of Fitbit" — SAMA dengan observasi browser. .text-h1: 3.8rem mobile / 4.8rem desktop, line-height 1, letter-spacing -.2rem, weight 400.
- 26 <video> di HTML mentah (class video-cover__video; muted, loop, playsinline, preload="metadata") — tidak terlihat memutar di browser; dibangun sebagai panel berlabel.
- "loader" di HTML mentah hanya modul JS Shopify (loader.init-*.esm.js), bukan loader visual. Tidak ada meta description di HTML mentah.
- Folder /tmp/luffu-cek sudah dihapus; HTML/CSS mentah tidak di-commit.
