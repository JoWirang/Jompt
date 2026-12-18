# PROMPT FINAL — Vespera 355 (#776, Lapa, batch 156)

Replika 1:1 homepage Vespera 355 (https://vespera355.example) + 5 sub-halaman, dari laporan inspeksi visual batch 156 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. JANGAN invent testimoni — testimoni dibangun sebagai panel "quote text not verified" dengan nama saja (Lauren W.) dan TANPA teks quote.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://vespera355.example — dicek terminal 28 Nov 2026, homepage 510.890 byte, CSS 11 file, total 71.137 karakter (Nuxt).
- Font: ABC Walter Neue (sans), HW Cigars (serif). File: abc-walter-neue-regular.woff2, hw-cigars-regular.woff2.
- Warna token: #0c310a (hijau gelap), #57772e, #fffdf6, #1e1414, #d5e798, #d0d4c8, #faf7ed.
- Durasi & easing: transition all .2s cubic-bezier(.33,1,.68,1); stroke .15s; background-color .15s/.25s; transition-duration .35s/.25s; cookie modal --cc-modal-transition-duration .25s/.35s. Easing tersering: cubic-bezier(.33,1,.68,1) (15×), ease (6×). 0 @vespera355 di CSS — carousel dan gerakan scroll bersifat scroll-driven (JS), tanpa durasi tetap.
- H1: tag &lt;h1&gt; polos tanpa class di HTML mentah; teks cocok dengan observasi browser; "best way" digarisbawahi SVG (stroke #d5e798). Ukuran H1: clamp 3.125rem–6rem (HW Cigars) — nilai clamp serif terbesar di CSS.
- Layout & mobile: breakpoint 640px, 58.75rem (940px), 68.75rem (1100px), 90rem (1440px). Radius tersering: 104px, 100%, 50%, 24px, 8px. prefers-reduced-motion: 1 aturan.
- 1 &lt;video&gt; di HTML mentah (autobuffer, autoplay, muted, loop, playsinline); 0 &lt;iframe&gt;; 0 "loader"; 28× "cookie" di HTML mentah.
- Folder ~/workspace/b156-work/cek/Vespera 355 sudah dipakai untuk inspeksi; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Hijau gelap #0c310a, krem #fffdf6, aksen hijau muda #d5e798, teks #1e1414. Font HW Cigars untuk heading, ABC Walter Neue untuk body. Radius 104px untuk tombol/pill, 8px untuk kartu. Header dengan tombol "Get Started" hijau muda.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Vespera 355 homepage (vespera355.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- Header: "Vespera 355" wordmark; "Housing Solutions +", "Standards +", "How it Works +", "Portfolio", "Resources +"; pale-green "Get Started" button.
- Hero (dark green): H1 "The best way to design and develop a property in the country" ("best way" underlined); sub-copy "Vespera 355 is a design-build company that designs, permits and builds homes in the country."; buttons "Start a project" and "Explore standards"; links "Scroll for more ↓", "See what we built ↓", "Who is Vespera 355? ↓". Labelled video panel: "Hero video — Unable to play media. The hero video element is disabled and never plays; the hero background is solid dark green." Stats strip: "200K+ Sq Ft Delivered", "100+ Families moved in". Note panel: a third hero stat figure was partly hidden by the cookie dialog and was not recorded.
- "Whatever type of home you want to build, we make it easy." (H2) — pinned horizontal-scroll carousel of 8 housing types: Starter Home, Forever Home, Second Home, Hybrid Home, ADU, Investment Property, Micro-Hospitality, Multi-Gen Compound. Note: vertical scrolling moves this carousel sideways.
- "We do it across the country" (H2) — aerial photographs of rural land and homes; note panel: images tilt, rotate and stack as they enter view.
- "Using a process built around you" (H3) — 6 steps: "01 Land", "02 Feasibility", "03 Design", "04 Permitting", "05 Construction", "06 Welcome Home".
- "The Vespera 355 Approach" (H2) — "A ‘Standard’ is a pre-designed home…" + pinned horizontal-scroll carousel: ADU, Small L, Small Bar, Medium Bar, Big L, Dogtrot, Village, Big Bar.
- "A few things we built recently" (H2) — 3 project cards: "Blueberry Hill ADU" (ADU, Studio, 1 Bath, &lt;500 Sqft), "Break House" (Second Home, 2 Bed, 2 Bath, 2,100 Sqft, 2.5 Acre), "Mountain View Meadow" (Second Home, 4 Bed, 3 Bath, 1,900 Sqft, 2 Acre). Note: project images scale and fade in on scroll.
- Testimonials (H2): "But, don’t take it from us, take it from our clients." — one named panel "Lauren W., Tusten, NY — Break House, Second Home" with the note "Quote text not verified — the testimonial text was not recorded in the observation report." + a note panel that additional testimonials were present but their names and texts were not recorded.
- "Still don’t believe it?" (H2) — stats "200K+ Sqft Designed &amp; Built", "100+ Happy Clients", "15 States".
- CTA: "Let’s find that place you’ve been dreaming about" + "The best way to design and develop your home in the country." + "Get Started" button.
- Footer (dark green): "Vespera 355", "hello@vespera355.example", "For Partners", "Sign up for the newsletter" + "Sign Up"; columns Housing Solutions (8 types), Standards (What is a Standard?, ADU, Small L, Small Bar, Medium Bar, Big L, Dogtrot, Village, Big Bar), Company (The Vespera 355 Approach, Services, Portfolio, About), Resources (Vespera 355 Tools, Vespera 355 Guides, Development Opportunities, The Land Report, The Field Report), "ALSO FROM Vespera 355" (The Department of Leisure, The Starter Home, Courses); "©2026 Vespera 355", "Privacy Policy", "Terms of Use".
- Fixed centre popup (first-load state): "Vespera 355 Tools is live — and a little unhinged.", "A collection of tools to make home-building fun.", "Explore Vespera 355 Tools" button, black-and-white striped card with a cat illustration.
- Cookie dialog (every page, bottom right): "We use cookies" + summary copy + buttons "Accept", "Necessary only", "Manage preferences". NO prices anywhere.

SUB-PAGES:
- pricing.html, blog.html, careers.html — IDENTICAL 404 pages: "404 ERROR", "Page not found" (NOT an H1 — plain text), green line illustration of a cat asleep in a cardboard box (labelled panel), "Go Back Home" button, header navigation + "Get Started", standard CTA + footer, cookie dialog. Title "Error - Page Not Found – Vespera 355". NO H1 anywhere on these pages.
- about.html — H1 "A group of architects, designers, builders, project managers and overall nice people working to make the process of getting the house you want more fun and suck less." Hero with handshake illustration (labelled panel, fade/slide-in noted). "Why Does Vespera 355 Exist?" — "The process is broken." + "Building a home in the country is fun but hard, expensive and slow. Vespera 355, started in 2019 in Sullivan County, NY, exists to make it easier." "Senior Team" — Wayne, Amanda, Joseph, Sean. "What We Believe" — "Design matters.", "No one should get lost.", "You don’t need all the answers.", "Do it once, do it right.", "We’re in this together." + note panel that the supporting paragraphs were not recorded. Standard CTA + footer + cookie dialog.
- contact.html — NO H1. Main headline (H3): "Want to create design-build partnerships?" + email pill "hello@vespera355.example →" + note that the page is for partners, not general enquiries, and there is no contact form. "Why Partner With Vespera 355?" + "How we work with our partners" — Realtors, Contractors, Landowners, Developers + note panel that the descriptions were not recorded. Standard CTA + footer + cookie dialog.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b156-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Header | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Carousel tipe rumah (pinned horizontal scroll) | scroll-driven; tanpa durasi tetap di CSS (0 @vespera355 di CSS) | tidak tercatat | terverifikasi |
| 4 | Carousel Standards (pinned horizontal scroll) | scroll-driven; tanpa durasi tetap di CSS (0 @vespera355 di CSS) | tidak tercatat | terverifikasi |
| 5 | Gambar udara miring/berputar/menumpuk saat scroll | scroll-driven; tanpa durasi tetap di CSS | tidak tercatat | terverifikasi |
| 6 | Gambar proyek scale/fade saat scroll | transition all .2s cubic-bezier(.33,1,.68,1) ada di CSS | cubic-bezier(.33,1,.68,1) | terverifikasi |
| 7 | Tombol/hover | transition all .2s cubic-bezier(.33,1,.68,1) ada di CSS | cubic-bezier(.33,1,.68,1) | terverifikasi |
| 8 | Video hero | 1 <video> di HTML mentah (autobuffer, autoplay, muted, loop, playsinline); "Unable to play media." di browser | tidak tercatat | tidak terverifikasi |
| 9 | Cookie dialog | transition .25s/.35s ada di CSS (--cc-modal-transition-duration); 28× "cookie" di HTML mentah | ease | terverifikasi |
| 10 | Loader | 0 "loader" di HTML mentah; tidak ada loader teramati di browser | tidak tercatat | tidak terverifikasi |

§8A counts: 10 baris (6V/2B/2X); sel Durasi/Easing terisi: 11. H1 counts: 1/0/1/0/0/0 (index/pricing/about/blog/contact/careers).
