# PROMPT FINAL — Solstice Works 773 (#744, Lapa, batch 149)

Replika 1:1 situs Solstice Works 773 (https://solsticeworks773.example) — homepage 10 seksi + /about (redirect ke /team-and-culture) + /contact (halaman nyata) + 3 sub-halaman 404 identik. Tulis SEMUA copy dari spesifikasi `spesifikasi-synthesis.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Header (statis, tidak diklaim sticky): logo "Solstice Works 773" oranye huruf kecil; nav "OUR FOCUS", "RECENT WORK", "TEAM & CULTURE", "LIBRARY", "CONTACT".
- Hero: H1 "We future-proof business with the world’s data"; "We’re a global cultural intelligence agency."; "Solstice Works 773 was founded in 2021 in Singapore by a team of data scientists, strategists and culture obsessives."; tujuan sesuai ringkasan spesifikasi §5; tombol "WORK WITH US" (pill oranye); collage sebagai panel berlabel.
- Strip klien: "Our clients include:" — Tetra Pak, Netflix, Suntory, Unilever, Brown-Forman, 2K, Diageo, Meta, Nissin, Coca-Cola, Kraft Heinz, Ayala Land, LVMH, Asahi, Nestlé, Pernod Ricard, General Mills, Nike, Moët Hennessy, Samsung, Mondelez International, PepsiCo, Heineken.
- "Our recent launches": "A monthly summary of what’s hot in global culture." Kartu: "SCHEMA", "CULTURE SHAPERS REPORT 2026" ("A report that helps brands understand and harness the power of culture"), "MENU 2037: CUP NOODLES", "IN FRAME: SOCCER", "MENU 2037", "BOOK OF THE YEAR", "MENU 2035". Tombol: "VIEW ALL LAUNCHES".
- "We specialise in": intro sesuai ringkasan spesifikasi §5. Kartu: "FUTURES" ("How to build a brand for tomorrow?"), "AUDIENCES", "CULTURE POSITIONING". Tombol: "EXPLORE OUR FOCUS", "WORK WITH US".
- "Recent work": kartu "TETRA PAK JUICE" ("How Tetra Pak is turning 100% juice into a family ritual"), "AYALA LAND", "NETFLIX & ANIME" ("How Netflix can win the hearts of anime fans"), "BROWN FORMAN", "2K GAMES", "DIAGEO", "ASAHI". Tombol: "EXPLORE OUR RECENT WORK".
- Showreel: panel berlabel "Play video, Solstice Works 773 Showreel | 2025", durasi 1:24, "buffering" (tidak diputar) + tombol "Watch our showreel" + panel catatan.
- "We give brands an advantage": "In today's world of infinite data, culture is the lens that turns information into insight — and insight into action." Collage sebagai panel berlabel. H3: "Data at scale", "Technology that finds the patterns", "Experts who turn insight into action", "Culture at the core". Tombol: "READ OUR STORY".
- "What our clients say": 3 panel catatan tanpa atribusi dengan "quote text not verified". JANGAN membangun teks kutipan testimoni.
- "Join our newsletter": "Get sharp, snackable insights in your inbox every month." Field email "your email...", tombol "Subscribe to newsletter".
- Footer (oranye): "We future-proof business by making sense of the world’s open data. Certified B-Corp."; "SUBSCRIBE TO OUR NEWSLETTER", field email, tombol "Subscribe to newsletter"; jam SG/UK/NY sebagai label + panel catatan (waktu tidak ditranskrip); "© 2026 Solstice Works 773 Partners"; "Partner with us: hello@solsticeworks773.example"; "Join us: hello@solsticeworks773.example"; "LinkedIn", "Instagram"; "Solstice Works 773 Partners are a Certified B Corporation"; wordmark "Solstice Works 773" besar.

## SUB-HALAMAN
- pricing.html, blog.html, careers.html: SEMUA 404 identik. Judul tab: "404 - Page Not Found | Solstice Works 773 Partners". H1: "Page not found". Teks: "Sorry, the page you're looking for wasn't found. This might be because it moved, got deleted or there's a typo in the URL." Tombol: "EXPLORE Solstice Works 773", "RECENT WORK".
- about.html: halaman /team-and-culture (tujuan redirect /about). H1: "Our Team & Culture". Teks overlay: "WE THRIVE AT THE CUTTING EDGE OF TECHNOLOGY AND HUMAN INSIGHT TO SHAPE STRATEGIES FOR THE WORLD'S LEADING BRANDS." Collage sebagai panel berlabel + panel catatan (hanya bagian atas yang teramati).
- contact.html: H1: "Contact". H2: "Partner with us", "Join us". Teks: "We’d love to talk about how we can help you unlock the power of culture." / "Send us a few details about your project and we’ll be in touch." Kantor Singapura: "71 Robinson Road, #14-01, Singapore 068895", "+65 6011 7074", "hello@solsticeworks773.example"; "Join us: hello@solsticeworks773.example". TIDAK ADA tombol call-to-action di viewport pertama + panel catatan (hanya bagian atas yang teramati).

## ATURAN
- 0 video, 0 gambar, 0 inline script. 1 <video> di HTML mentah TIDAK dibangun sebagai video.
- JANGAN mengarang teks testimoni — hanya panel catatan tanpa atribusi dengan "quote text not verified".
- JANGAN mengarang harga — TIDAK ADA harga di situs ini.
- Header dibangun statis (sticky tidak terverifikasi penuh).
- Form newsletter presentasional saja (tidak ada pengiriman).

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat (H1 hero tidak ada di HTML mentah) | tidak tercatat | BELUM terverifikasi |
| 2 | Video showreel | 1 <video> di HTML mentah (controls, preload metadata); durasi video 1:24 (terverifikasi observasi) | tidak tercatat | tidak terverifikasi |
| 3 | Header (sembunyi saat scroll?) | tidak tercatat (header mungkin sembunyi saat scroll, tidak terverifikasi penuh) | tidak tercatat | BELUM terverifikasi |
| 4 | Spinner (Webflow shared CSS) | animation spin 0.8s linear infinite (Webflow shared CSS, class generik) | linear | terverifikasi |
| 5 | Hover/tombol | transition opacity .2s/.3s ease (inline style, HTML mentah) | ease-out | terverifikasi |
| 6 | Jam footer (SG/UK/NY) | tidak tercatat (jam footer berubah-ubah; interval tidak tercatat) | tidak tercatat | BELUM terverifikasi |
| 7 | Loader | 0 "loader" di HTML mentah | tidak tercatat | tidak terverifikasi |
| 8 | Cookie dialog | 0 "cookie" di HTML mentah; dialog tidak pernah tampil (terverifikasi observasi) | tidak tercatat | tidak terverifikasi |
| 9 | Gambar collage | 2 gambar dilaporkan unavailable di satu posisi scroll (teramati di browser); visual collage tetap tampil | tidak tercatat | terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://solsticeworks773.example — dicek terminal 28 Nov 2026, homepage 158.424 byte, CSS 1 file eksternal (shared.css, 249.948 karakter) + 8 style block inline, total 264.059 karakter (Webflow).
- Font: "Fraunces 72pt Soft" (display) + "IBM Plex Mono" (label) + "Public Sans (Local)" (body).
- Warna token: #ffefe5 (latar), #fff6ee, #ff4f29 (oranye), #ececec (garis), #fafafa, #3c3c3c, #464646, #2e2d29 (teks), #2D4F8E, #3898ec.
- Durasi & easing: keyframe "spin" — animation .8s linear infinite (Webflow shared CSS, class generik); transition opacity .2s ease-out; opacity .3s ease, visibility 0s linear .3s; width 0.3s ease; flex-grow/flex-basis 0.3s ease. Easing tersering: ease-out 20×, ease 8×, ease-in-out 2×. TIDAK ADA duration class.
- Breakpoint: max-width 479px (HP), 767px, 991px (tablet); min-width 768px; min-width 1440px (desktop). Radius tersering: 12px, 16px, 8px, 24px, 40px, 100%, 60px. Ukuran teks tersering: 14px, 18px, 16px, 24px, 20px, 32px, 40px. prefers-reduced-motion: 2 aturan (reduce + no-preference).
- H1 di HTML mentah: HANYA 1 tag — teks footer "We future-proof business by making sense of the world's data". H1 hero TIDAK ADA di HTML mentah (build mengikuti observasi browser).
- 1 elemen <video> di HTML mentah (showreel; controls, preload metadata, poster, background #000) TIDAK dibangun sebagai video.
- 0 "loader" di HTML mentah; 0 "cookie" di HTML mentah.
- Meta description: "At Solstice Works 773, we work with partners like Nike, PepsiCo and Airbnb to help them identify opportunities for the future with open data insights."
- Folder /tmp/synthesis-cek sudah dihapus; HTML/CSS mentah tidak di-commit.
