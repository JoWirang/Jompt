# PROMPT FINAL — Solstice Works 77 (#723, Lapa, batch 145)

Replika 1:1 situs Solstice Works 77 (https://solsticeworks77.example) — homepage + 5 sub-halaman (semuanya 404 Next.js identik). Tulis SEMUA copy dari spesifikasi `spesifikasi-control.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Header: logo "Solstice Works 77" (ke /), link "LOGIN", tombol "TRY FREE" (tetap di kanan atas saat scroll). Logo/"LOGIN" tidak terlihat di view berlatar hitam — jangan klaim seluruh header fixed.
- Hero: H1 "Design Bespoke Websites"; tombol/link "START BUILDING"; teks "Solstice Works 77 is good for" (label use-case tidak tercatat — hanya teks pengantar yang dibangun).
- Daftar fitur panjang ter-pin dengan kartu showcase miring yang berganti saat scroll: kartu "Olivia Perry" — "Photographer, Art-Director", "NYC - VIENNA", "Born in New York City, I'm drawn"; kartu "Charlotte Moor" — "Creative Writer, Digital Designer" (juga tercatat sebagai "Content Writer, Digital Designer" — tampilkan keduanya dengan catatan).
- H2 section berurutan: "Design your website from scratch", "Animate", "Solstice Works 77 Typography", "Shaders", "Components", "Make it Responsive", "Connect your domain", "Get Guided", "Tutorials", "Templates", "Frequently Asked Questions", "Integrations", "Need some help?", "Make Your Website Happen".
- "Components": kartu "01 First", "02 Second", "03 Third", "04 Fourth", "05 Fifth".
- "Get Guided": mock-up situs Olivia Perry di gradient hijau (panel berlabel).
- "Tutorials": ikon burung hantu, "My First Layout", "Ross Sokolovski" — "A photographer portfolio" / "A photographer based in NYC".
- "Templates": strip gambar template (panel berlabel — isi rectangle tidak terlihat saat observasi).
- "Frequently Asked Questions" (latar hitam, accordion "+"): pertanyaan H3 "Is Solstice Works 77 free?", "What is Solstice Works 77?", "Can I use my own domain?", "Can I cancel anytime?", "What happens after the trial?" — jawaban TIDAK dibangun (tidak dibaca).
- "Integrations": "Slack", "Discord".
- "Need some help?": tombol "Talk to us".
- CTA akhir: H2 "Make Your Website Happen" + tombol "START NOW".
- Rectangle showcase kosong: bangun sebagai rectangle abu-abu kosong berlabel ("showcase content not visible in observation") — di bawah hero, "Animate", "Shaders", "Components", "Make it Responsive", "Get Guided", separuh kanan "Templates".
- Spinner melingkar di rectangle abu-abu besar tepat di bawah hero (animasi 1s linear infinite dari CSS).
- Cookie dialog di TENGAH setiap halaman (termasuk sub-page): kotak gelap, teks persis "WE USE COOKIES TO ANALYZE SITE TRAFFIC. READ OUR PRIVACY POLICY." — link "PRIVACY POLICY" (hijau), tombol "REJECT" (abu-abu) dan "ACCEPT" (oranye). Tombol TIDAK diklik.
- Footer: H2 "Make Your Website Happen", tombol "START NOW", link "TERMS OF SERVICE", "PRIVACY POLICY", "© Solstice Works 77 SOFTWARE GMBH", "DISCORD", "INSTA", "hello@solsticeworks77.example", "BUILT IN Solstice Works 77" (hijau, kanan bawah).
- Tombol/link lain: "VIEW SITE", "Contact", "Start building", "Get started", "Explore templates", "Templates".

## SUB-HALAMAN
- pricing.html, about.html, blog.html, contact.html, careers.html: SEMUA 404 Next.js identik. Judul tab "404: This page could not be found". H1: "404". H2: "This page could not be found." Halaman putih polos; "404" dan "This page could not be found." di tengah, dipisah garis vertikal. TIDAK ADA header, footer, harga, tombol, atau link — kecuali cookie dialog (teks sama seperti homepage).

## ATURAN
- 0 video, 0 gambar, 0 inline script. 63 <video> di HTML mentah TIDAK dibangun sebagai video.
- JANGAN membangun H1 selain yang teramati ("Design Bespoke Websites" di homepage; "404" di sub-page).
- JANGAN mengarang jawaban FAQ, label use-case hero, atau isi rectangle kosong. Panel catatan bila perlu.
- H1 di HTML mentah BERBEDA ("Freehand website builder for creatives by creatives.") — build mengikuti observasi browser.
- TIDAK ADA harga di situs ini — jangan tambah harga apa pun.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Cookie dialog | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Spinner (di bawah hero) | spinner terlihat di browser; keyframe splide-loading 1s linear infinite ada di CSS | linear | terverifikasi |
| 4 | Showcase cards (scroll-driven) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 5 | Tombol/hover | transition .15s / .2s / .3s ease-in-out ada di CSS | ease-in-out | terverifikasi |
| 6 | LightBox fade/slide | keyframe lbFadeIn/lbSlideIn ada di CSS; durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 7 | Pricing fadeIn | animation Pricing_fadeIn .1s ease / ease-in-out ada di CSS | ease; ease-in-out | terverifikasi |
| 8 | Video | 63 <video> di HTML mentah (muted, loop; 0 autoplay); durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 9 | Strip template / komponen | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 10 | Footer | tidak tercatat | tidak tercatat | BELUM terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://solsticeworks77.example — dicek terminal 28 Nov 2026, homepage 1.382.862 byte, CSS 1 file, total 32.154 karakter (Next.js).
- Font: ABC Favorit Mono, DepartureMono-Regular, Goudy Bookletter 1911, KMRMelangeGrotesk, Proto Mono (monospace), Waldenburg (sans-serif).
- Warna token: #00ea40 (hijau), #cd2316 (merah), #fac000 (kuning), #c4c4c4, #2d2d2d, #1ee65b.
- Durasi & easing: transition background-color .2s / .3s ease-in-out, color .2s ease, fill .15s ease-in-out, opacity .15s/.2s ease-in-out, transform .1s ease-in / .3s ease-in-out, splide speed .5s; keyframe Pricing_fadeIn .1s ease / ease-in-out, splide-loading 1s linear infinite; keyframe LightBox fade/slide (lbFadeIn/lbFadeOut/lbSlideIn/lbSlideOut) — durasi tidak ada di CSS.
- Easing tersering: ease-in-out (12×), ease (4×), ease-in (1×).
- Breakpoint: min-width 1024px (30×), max-width 1023px (22×). Radius tersering: 50% (5×), 6px. prefers-reduced-motion: 0 aturan.
- H1 di HTML mentah: "Freehand website builder for creatives by creatives." — BERBEDA dari H1 observasi browser ("Design Bespoke Websites"); build mengikuti observasi browser.
- 63 elemen <video> di HTML mentah (muted, loop; 0 autoplay) TIDAK terlihat sebagai video player di browser; TIDAK dibangun sebagai video.
- 5 "loader" di HTML mentah — semuanya kode GTM loader (JavaScript), BUKAN loader halaman.
- Meta description: "Create custom, fully-editable websites in your browser."
- Folder /tmp/control-cek sudah dihapus; HTML/CSS mentah tidak di-commit.
