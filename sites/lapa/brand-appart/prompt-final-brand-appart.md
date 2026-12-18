# PROMPT FINAL — ChronoBox North (#835, Lapa, batch 167)

Replika 1:1 homepage ChronoBox North (https://chronoboxnorth.example) + 5 sub-halaman, dari laporan inspeksi visual batch 167 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. TANPA cookie banner, TANPA harga di homepage. Iframe showreel/case-study dibangun sebagai panel berlabel, bukan video.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://chronoboxnorth.example — dicek terminal 28 Nov 2026, homepage 294.749 byte, 2 file CSS chunk Next.js (173.446 + 6.634 byte).
- Font: "PP Neue Montreal", "IBM Plex Mono", "Youth", Arial, Helvetica, sans-serif.
- Warna token: krem #fbf9ef; tinta #241f1d / #171412; coklat-abu #8e827c; abu #ddd; gelap #222.
- Durasi & easing: keyframes spin .8s linear infinite; film-modal-fade (durasi var --duration-xs .24s); nav_card_in (var --duration-md .42s); nav_row_in (var --duration-lg .64s). Var durasi: xs .24s, sm .32s, md .42s, lg .64s, xl 1.2s. Var --ease: cubic-bezier(.36,.33,0,1); var --ba-ease-out: cubic-bezier(.22,1,.36,1). Transition .24s/.3s/.12s/.1s/.32s/.42s/.82s. Easing: ease 85×, linear 22×.
- Layout & mobile: breakpoint 767/768/991/479; radius 50% (21×), 12px; ukuran teks 12px (0.75em), 14px (0.875em), 16px (1em), 20px (1.25em), 30px (1.875em), 34px, 48px, 56px (3.5em), 60px, 72px, 96px, 120px, 140px, 160px, 200px, 240px (15em); prefers-reduced-motion 5 aturan.
- H1 di HTML mentah: "The design© partner for top-tier companies"; browser membaca H1 "A DESIGN STUDIO for funded startups" (tidak ada di HTML mentah — dirender JS); build mengikuti browser. 0 &lt;video&gt;, 0 "USD"; "BRANDAPPART_SHOWREEL" tidak ada di HTML mentah; 1 &lt;iframe&gt; mentah hanya noscript Google Tag Manager.
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Krem (#fbf9ef) dengan tinta gelap (#241f1d) dan aksen oranye; tipografi PP Neue Montreal, IBM Plex Mono untuk angka.

## GENERATION PROMPT
Build a pixel-faithful static replica of the ChronoBox North homepage (chronoboxnorth.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- Header: logo "ChronoBox North", "About", "Service", "Work", "More", "Free Consultation" button; header stays visible while scrolling.
- Hero: H1 "A DESIGN STUDIO for funded startups"; "Let's Talk" button. Note panel about the raw-HTML H1 "The design© partner for top-tier companies" vs the browser H1.
- "Our best work, your next advantage." + client logo strip.
- Showreel: labelled panel "Showreel iframe panel (video not built)", "BRANDAPPART_SHOWREEL_V — 'Unmute' control, progress indicator showing 0." plus a line about the showreel frame showing Harvey phone mockups for Biscarosse, with a circular loading/spinner icon in its centre in the early views.
- "Featured work": work cards Incard ("1.2"), Sobry ("1.4"), Harvey ("1.8"), each a labelled case-study iframe panel (video not built). Sobry panel is a large solid-brown, almost entirely blank rectangle, with a note panel: the Sobry case preview stayed as a large solid-brown, almost entirely blank rectangle across two successive views, with only a tiny light sliver and a small dark dot visible.
- "What we do": service cards "(01) Branding", "(02) Product", "(03) Web design", "(04) Decks" (the Decks card has only one deck image in a large brown area). Note panel about the services-section image check (15 unavailable + 4 pending at one viewport, then 10 unavailable + 2 pending at the next, although the main preview images in the (01) Branding and (02) Product cards appeared rendered; this may reflect hidden or stacked duplicate images; one image at the lower right was still pending at an earlier viewport).
- "Trusted by +40 founders": testimonial names only (Théo Cesarini, Jean-Charles Samuelian, Sébastien Tomi, Alexis Botaya, Yoann Ros, Eddy Jellal, Jérémy Bendayan, David Katz, Mathilde Ferrari, Jonathan Haddad, Vincent Pessato). Note panel: the "Trusted by +40 founders" heading sat in a large blank cream area above the fanning testimonial cards. Quote text not verified.
- "Small team, big results": team section with a rotating team-photo carousel (summarised).
- Closing CTA: "Make every pixel pay for itself!" + "Let's Talk" button.
- Footer: "Make every pixel pay for itself!", hello@chronoboxnorth.example, +33 (0)7 68 08 27 00, 40 Avenue des Champs-Élysées, Paris 75008, France, "© 2026 ChronoBox North. All rights reserved."

SUB-PAGES:
- pricing.html — title "Pricing: Fixed-Scope Projects or On Demand | ChronoBox North". H1 "Two ways to buy design. One team behind both." H2s "Order of magnitude", "Choose what you need", "Your questions answered". No fixed price: "€320K" for a first-year in-house hire and "€25K" for an agency project; delivery tiers 1-5, 6-12, 13-20, 21+ days, "Standard 6-12 days" selected, slider "10 days". Testimonial names Théo Cesarini and Jérémy Bendayan (names only; quote text not verified). FAQ answers not recorded. Note about testimonial iframes below the top and images at top 0/0/0.
- about.html — title "About Us – Meet the Team Behind ChronoBox North". H1 "Eleven people. One conversation." H2s "Our process", "The ChronoBox North", "Our principles", "The people making it happen", "What founders say", "The Studio", "More about us", "Frequently asked questions". Black hero below the H1, largely empty, film button at the bottom; "Watch the full film 0:36" control; note about one small image pending at (817, 910). Team of 10 names: Arthur Humeau, Théodore Jean, Victor Lignel, Shana Benmoussa, Maeva Cubizolle, Céline Nguyen, Remy Darras, Axel Michel, Luc Ousmane, Quentin Muhl. Testimonial names: Sébastien Tomi, Mathilde Ferrari, Jérémy Bendayan, Alexis Botaya, Théo Cesarini, David Katz, Yoann Ros, Eddy Jellal (names only; quote text not verified). FAQ answers not recorded.
- blog.html — title "Journal – Branding, product design and startup growth". H1 "Journal". H2s "Popular articles", "All articles". Featured article cover and second article cover as labelled panels (pending at capture), plus a 48×48 author avatar panel; note about 3 pending images and black article-cover graphics with the "ba" mark visible.
- contact.html — title "Contact ChronoBox North – Talk to a design studio for startups". H1 "Start a project with us." No H2s at top. Project form (name, email, company, budget, project details), "Book a 30-min call" link. Black video thumbnail as a labelled panel (video not built): "Play the film: Jeremy Assayang, CEO & Co-Founder @chronoboxnorth, 2:19". Note: images at the top 0/0/0.
- careers.html — plain white Next.js-style 404: title "ChronoBox North – Design studio for bold startups", H1 "404", H2 "This page could not be found.", no header/footer/nav/cookie/images, no careers content. Note panel.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b167-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Logo strip scroll-driven | strip logo bergerak saat scroll (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 2 | Rotating team carousel | carousel foto tim berputar (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 3 | Showreel loading spinner | ikon loading/spinner melingkar di tengah frame showreel pada tampilan awal; durasi tidak tercatat | tidak tercatat | terverifikasi |
| 4 | Spin | animation spin .8s linear infinite ada di CSS | linear | terverifikasi |
| 5 | film-modal-fade | animation film-modal-fade durasi var --duration-xs (.24s) ada di CSS | cubic-bezier(.22,1,.36,1) | terverifikasi |
| 6 | nav_card_in | animation nav_card_in durasi var --duration-md (.42s) ada di CSS | cubic-bezier(.36,.33,0,1) | terverifikasi |
| 7 | nav_row_in | animation nav_row_in durasi var --duration-lg (.64s) ada di CSS | cubic-bezier(.36,.33,0,1) | terverifikasi |
| 8 | Transition | transition .24s/.3s/.12s/.1s/.32s/.42s/.82s ada di CSS | ease | terverifikasi |
| 9 | prefers-reduced-motion | prefers-reduced-motion ada di CSS (5 aturan) | tidak tercatat | terverifikasi |
| 10 | Duration vars | var --duration-xs .24s, --duration-sm .32s, --duration-md .42s, --duration-lg .64s, --duration-xl 1.2s ada di CSS | tidak tercatat | terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 13. H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
