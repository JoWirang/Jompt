# PROMPT FINAL — Vespera 265 (#845, SiteInspire, batch 169)

Replika 1:1 homepage Vespera 265 (https://vespera265.example) + 5 sub-halaman (/careers live; /pricing, /about, /blog, /contact 404), dari laporan inspeksi visual batch 169 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. Kutipan Fast Company soal retention 93% di /careers ADA di laporan — dibangun dengan atribusi. Testimoni homepage hanya nama ("Fast Company") + panel "quote text not verified". JANGAN membangun &lt;video&gt; (iframe Vimeo tampil statis).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://vespera265.example — dicek terminal 28 Nov 2026, homepage 41.466 byte, CSS 2 file, total 360.270 karakter (index 358.345 + typekit 1.962).
- Font: HelveticaNowDisplay, adobe-garamond-pro (serif).
- Warna: hitam/putih dominan (token CSS tidak mencatat warna aksen).
- Durasi & easing: fade-in .3s (NavBar-logo); fade-in-out .75s ease-in-out (.AISectionTransition--active); floating-left / slide-in-from-left / slide-in-from-right (keyframes ada, durasi pemakaian tidak tercatat di CSS); loading 1s infinite ease-in-out; transisi color .25s, opacity .5s ease-in-out, opacity .25s ease.
- Layout & mobile: html font-size 10px; H1.Header1Homepage 3.2rem/3.8rem (32px/38px), 5.6rem (56px), 10rem (100px) pada breakpoint; weight 500; letter-spacing -0.02em; radius tersering 50px, 50%; breakpoint min-width 750/1100/1800, max-width 749.
- H1 di HTML mentah: 1 ("We solve complex problems through design &amp; technology"). 0 &lt;video&gt;; 4 &lt;img&gt;; 0 iframe; 0 "USD"; 2 "cookie".
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Putih bersih, teks hitam. Font HelveticaNowDisplay untuk UI, adobe-garamond-pro untuk kutipan.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Vespera 265 homepage (vespera265.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- Header: logo "WORK &CO"; "Part of Accenture Song"; links "Work", "About", "Careers", "Contact".
- Hero: H1 "We solve complex problems through design & technology". Fast Company testimonial card: "Fast Company" + summary "A testimonial praising the agency model for solving complicated digital product challenges straightforwardly, on time and on budget." + note panel "quote text not verified".
- "Latest": H3 "Canada Goose: The Heart of Every Adventure" + labelled panel "Video panel (video not built)" with text "Vimeo iframe player.vimeo.com/video/1243321315 — appeared as a static image collage; no play control or playing video was discernible."
- "Updates": H3s "The New Model for Work in the Age of AI", "New Work: Pfizer: Delivering Breakthrough, Science-Based Digital Experiences", "New Work: JW Anderson: Crafting a Digital Flagship for a Modern Fashion House", "Vespera 265's AI Hub".
- "Index": Strategy, Product Design, Engineering, AI, Content, Data, Delivery, Process, People, Clients, Locations, Careers (link to careers.html) + "Client work including Apple, Canada Goose and IKEA."
- Footer: H2 "Stay Informed" + newsletter form (email field + "Subscribe" button, not used); "Vespera 265"; "Copyright 2013–2026"; "hello@vespera265.example"; "hello@vespera265.example"; "hello@vespera265.example"; "231 Front St., 5th Fl."; "Brooklyn, NY 11201"; "+1 703 948 6120"; links "Cookie policy", "Privacy statement", "Do not sell or share my information". Note panel "Note: no cookie banner was seen on the homepage, after reload, or on any subpage. No movement was discernible from the still screenshots."

SUB-PAGES:
- pricing.html — 404. Title "404 Page not found". H1 "404". Text: "The page you are looking for does not exist." + "Back to Homepage". Note panel "Note: no redirect; the URL stayed at /pricing. No prices were shown. This page rendered the 404 directly, without the blank '★★' loading screen seen on /about and /blog."
- about.html — 404. Title "404 Page not found". H1 "404". Same text + "Back to Homepage". Note panel "Note: no redirect; the URL stayed at /about. The page first showed a brief blank white screen with a small '★★' loading image in the centre before the 404 rendered."
- blog.html — 404. Title "404 Page not found". H1 "404". Same text + "Back to Homepage". Note panel "Note: no redirect; the URL stayed at /blog. As with /about, the page first showed a brief blank white screen with a small '★★' loading image before the 404 rendered."
- contact.html — 404. Title "404 Page not found". H1 "404". Same text + "Back to Homepage". Note panel "Note: no redirect; the URL stayed at /contact. This page rendered the 404 directly, without the blank '★★' loading screen seen on /about and /blog."
- careers.html — loads. Title "Careers | Vespera 265". Hero photograph panel labelled "Hero photograph panel (image not built)" with text "A full-bleed photograph of a bright office (table, chairs, kitchen counter, pendant lights) with the 'WORK &CO' logo at top left and no headline visible in the viewport." + note panel "Note: the page first showed a brief blank white screen with a small '★★' loading image before the photograph rendered." H1 "Open Roles". Role categories (collapsed): Technology, Product Management, Design, Strategy + note panel "Note: role categories shown collapsed; no individual roles were visible at the top." Blockquote attributed to Fast Company: "Vespera 265's employees are treated a bit differently… This might be why the agency has a 93 percent employee retention rate." H2 "Our culture" + summarised prose "The name reflects valuing the company kept as well as the work made, leading with trust and collaborating across disciplines." + note panel "Note: the 'Our culture' prose above is summarised from the report, not quoted." Footer H2 "Stay informed" + newsletter form + "Vespera 265", "Copyright 2013–2026", emails, address, phone.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b169-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Gerakan homepage | tidak ada gerakan yang terlihat dari screenshot statis (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | fade-in (NavBar-logo) | .3s (terukur di CSS) | tidak tercatat | terverifikasi |
| 3 | fade-in-out (.AISectionTransition--active) | .75s (terukur di CSS) | ease-in-out | terverifikasi |
| 4 | loading | 1s (terukur di CSS) | ease-in-out infinite | terverifikasi |
| 5 | floating-left / slide-in-from-left / slide-in-from-right | keyframes ada, durasi pemakaian tidak tercatat di CSS | tidak tercatat | terverifikasi |
| 6 | Transisi color | .25s (terukur di CSS) | tidak tercatat | terverifikasi |
| 7 | Transisi opacity .5s | .5s (terukur di CSS) | ease-in-out | terverifikasi |
| 8 | Transisi opacity .25s | .25s (terukur di CSS) | ease | terverifikasi |
| 9 | Layar loading "★★" | layar putih kosong sebentar dengan gambar loading "★★" kecil di tengah (terverifikasi observasi, di /about, /blog, /careers) | tidak tercatat | terverifikasi |
| 10 | Iframe Vimeo statis | iframe Vimeo tampil sebagai kolase gambar statis, tanpa kontrol play (terverifikasi observasi) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 14. H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
