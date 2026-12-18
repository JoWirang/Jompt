# PROMPT FINAL — Pica Collective 99 (#785, Lapa, batch 157)

Replika 1:1 homepage Pica Collective 99 (https://picacollective99.example) + 5 sub-halaman, dari laporan inspeksi visual batch 157 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. JANGAN invent teks testimoni — testimoni dibangun sebagai panel nama + catatan "quote text not verified" TANPA teks quote. TIDAK ADA H1 di halaman mana pun — JANGAN membangun <h1> di situs ini.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://picacollective99.example — dicek terminal 28 Nov 2026, homepage 732.860 byte, TIDAK ADA file CSS eksternal; 8 blok <style> inline (Framer), total 177.759 karakter.
- Font: "Conduit ITC Pro Regular", "Geist", "Inter", "Manuka Black", "RX100", "Fragment Mono".
- Warna token: #f7f7f7, #d4d4d4, #fff2f2, #e6fff0, #faf2ff, #e6f3ff, #c2c2c2.
- Durasi & easing: transition: opacity 1s ease, visibility 1s ease (1 aturan di CSS inline); keyframe framerCursorPopAway ada di CSS (1 pemakaian, durasi tidak tercatat). Animasi lain Framer JS-driven — tidak ada durasi di CSS.
- Breakpoint: Framer 810 / 1200. Ukuran teks tersering (style blocks): 14px, 12px, 16px, 18px, 28px, 26px, 80px, 70px. prefers-reduced-motion: 0 aturan.
- 21 &lt;video&gt; di HTML mentah (Framer, loop, muted, playsinline, preload none, dengan poster); TIDAK ADA video teramati di browser. 0 H1 di HTML mentah. 0 "cookie"; 15 hit "loader" (script + div#framer-preloader).
- Folder /tmp/b157-cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Latar putih, tipe condensed hitam sangat besar, tombol pill hijau mint dan aksen, wordmark "Pica Collective 99" raksasa di footer. Font Manuka Black / Conduit ITC Pro untuk display, Inter/Geist untuk body.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Pica Collective 99 homepage (picacollective99.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text. NO <h1> ANYWHERE on this site.

HOMEPAGE (index.html):
- Centred pill navigation bar: "Home", "Work", "Approach", "About", "Services", "Contact", "FAQ", "For AI Agents", "Fetus". (Footer links as recorded; header nav not detailed in the report.)
- Hero: giant "BE THE ONLY" in liquid chrome/mint-filled letters with a mint glow at the bottom (H3, NOT an H1); sub-copy as a summary line: "Pica Collective 99 is a strategic brand consultancy that finds unclaimed space in a market and builds a brand around it."; links "View All Projects" and "Find your Only".
- Note panel: "First load: the homepage screenshot was almost entirely blank white, with only a small black sparkle near the centre. The hero text appeared after scrolling / after a few seconds; the same blank-then-render pattern occurred on /about and /contact, and on the 404 pages. After the single reload, the same blank state occurred again, then the hero rendered."
- "Featured Projects" (H2 "The work" was listed in a scrolled view): project cards as labelled panels (NOT images): "Die Antwoord Website" (Music, South Africa), "Lore Website" (Fashion, Tech, India), "Zerocircle Website" (Tech, India), "Play It" (Consumer Goods, India), "Google Japan" (Technology), "Greed" (QSR, India), "Namaha Healthcare" (India), "Mountain Dew" (Beverages, India). Short quoted description: "We helped turn serious material science into a website people could actually act on."
- "Our Partners" logo strip: PepsiCo, Mountain Dew, Die Antwoord, Chappie, Google, Namaha.
- "Three ways we make you the Only" (H3) — brand strategy, branding, websites; services "Brand Audit", "Positioning", "Visual Identity", "Design Systems", "Website Design", "Ecommerce"; link "The Only Way".
- "Awards & Recognition": a long press/awards list largely about "Fetus" and "Zerocircle" (for example "Honorable Mention", "Site of the Week").
- "You might be ready for Pica Collective 99 if:" with five statements (for example "Your brand looks like everyone else in the category." — other four statements were not recorded; build only this one plus the note "Other four statements not recorded in the observation report.").
- Testimonials headed "What leaders say about working with Pica Collective 99" (H3): six name-only panels — "Die Antwoord x Chappie", "Namaha Healthcare", "Zerocircle", "PepsiCo", "Play It", "Control Z" — each with ONLY the note "Quote text not verified — quote text not recorded in the observation report." (NEVER write quote text).
- Marquee: "ONLY THE ONLY ✦ ONLY THE ONLY ✦".
- Closing heading "There's a space in your market that no one has claimed yet." and footer CTA "Let's find your only." (H3).
- H3 "Stop competing. Start owning." as observed in the heading list.
- Footer: links "Home", "Work", "Approach", "About", "Services", "Contact", "FAQ", "For AI Agents", "Fetus"; "hello@picacollective99.example"; "+91 7838430665"; "Linkedin", "Instagram", "Start a project"; full-width "Pica Collective 99" wordmark. NO cookie dialog, NO video anywhere.

SUB-PAGES:
- pricing.html, blog.html, careers.html — IDENTICAL 404 pages: plain white page; H3 "Page Not Found" in large black condensed type, centred; mint pill button "Go Back >". NO H1/H2, NO prices/plans/copy/navigation/footer. Note panel: "This page rendered in this form after about five seconds; the first two views were still the blank-white loading state with the small sparkle."
- about.html — NO H1/H2. H3s: "STOP COMPETING. START OWNING.", "OUR WHY", "Our mission is simple.", "How we work", "People over Titles", "Why we're not for everyone", "The kind of clients we're built for", "Not for you, if", "Meet the humans behind Pica Collective 99", "Where We Stand", "We're Hiring", "Let's find your only." Copy as summaries from the report: hero "STOP COMPETING. START OWNING."; intro describing Pica Collective 99 as a global branding and creative consultancy that finds the unclaimed space in a market; mission copy about building brands that "own the room" rather than blending in; section "Our mission is simple."; process steps "01 Discover", "02 Design", "03 Develop", "04 Deliver"; values "01 Make it Obvious", "02 Take Your Time, Not Ours", "03 Honest Conversations", "04 Care is Everything"; "Not for you, if" list, including "You want to look like everyone else." Stats: "2020", "8", "60+ projects", "40+ Awards", "2 Cities", "12+ clients". Team "Meet the humans behind Pica Collective 99": "Pranjal Kaila, Founder, Creative Director", "Parth Sharma, Co-founder, Creative Director", "Vanshika, Junior Creative Designer", "Sadhna, Junior Creative Designer", "Naman, Junior Designer", "Ishaan, Junior Designer", "Akshat, Junior Designer", "Niharika, Junior Visual Designer". Hiring copy: "We're hiring for:" (no role listed in the view), "Send your porfolio" [spelling as shown], "hello@picacollective99.example". Standard footer.
- contact.html — NO H1/H2. H3s: "FIND YOUR ONLY", "Looking to be next of kin?", "Let's find your only." H5: "Or reachout to". Copy: hero "FIND YOUR ONLY"; "Ready when you are."; summary: booking a free 30-minute discovery call to discuss the project; "Or reachout to"; "hello@picacollective99.example" and "+91 7838430665" with buttons "COPY EMAIL" and "COPY PHONE NUMBER"; "Linkedin" and "Instagram"; "Schedule a call". Note panel: "A circular loading spinner and the status text 'Loading' were visible below the hero after about five seconds — the scheduling/calendar area had not yet rendered. No contact form fields were listed in the page view." Standard footer.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b157-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero letters (liquid/chrome fill) | fill krom/cair pada huruf hero bergerak (terverifikasi observasi); durasi tidak tercatat di CSS (Framer JS-driven) | tidak tercatat | terverifikasi |
| 2 | Blank-then-render | halaman mula-mula blank putih + sparkle, lalu render setelah beberapa detik/scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Scroll reveals | section dan gambar muncul saat scroll (terverifikasi observasi); durasi tidak tercatat di CSS (Framer JS-driven) | tidak tercatat | terverifikasi |
| 4 | Marquee "ONLY THE ONLY" | marquee bergerak (terverifikasi observasi); durasi tidak tercatat di CSS | tidak tercatat | BELUM terverifikasi |
| 5 | Transisi opacity | transition: opacity 1s ease, visibility 1s ease ada di CSS inline | ease | terverifikasi |
| 6 | Cursor sparkle | keyframe framerCursorPopAway ada di CSS; durasi tidak tercatat | tidak tercatat | terverifikasi |
| 7 | Video | 21 <video> di HTML mentah (loop, muted, playsinline, preload none); tidak ada video teramati di browser | tidak tercatat | tidak terverifikasi |
| 8 | Loader / preloader | loader ada di HTML mentah (div#framer-preloader + script) | tidak tercatat | terverifikasi |
| 9 | Gambar | semua gambar ter-decode; tidak ada pending/gagal (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Scheduling /contact | "Loading" + spinner di area scheduling /contact setelah ~5 detik; kalender/form tidak tampil (terverifikasi observasi) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (8V/1B/1X); sel Durasi/Easing terisi: 8. H1 counts: 0/0/0/0/0/0 (index/pricing/about/blog/contact/careers).
