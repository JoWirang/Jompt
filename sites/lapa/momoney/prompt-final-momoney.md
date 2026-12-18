# PROMPT FINAL — Meridian Studio 79 (#763, Lapa, batch 153)

Replika 1:1 homepage Meridian Studio 79 (https://meridianstudio79.example → https://meridianstudio79.example) + 5 sub-halaman, dari laporan inspeksi visual batch 153 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. JANGAN invent testimoni — testimoni dibangun sebagai panel "quote text not verified" berisi NAMA saja.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://meridianstudio79.example — dicek terminal 28 Nov 2026, homepage 196.539 byte, CSS 2 file, total 151.111 karakter (Next.js).
- Font: Archivo Black (display), Manrope (body), JetBrains Mono, Permanent Marker.
- Warna token: #fafafa (bg), #171717 (teks), #e40014 (merah), #fff5dd, #f2d8e1, #262626, #0a0a0a.
- Durasi & easing: marquee 60s linear infinite; pulse 2s ease-in-out infinite; survey-ticket-glide 2.8s cubic-bezier(.45,.05,.35,1) infinite; survey-env-bump / survey-ping 2.8s ease-out infinite; mobile-menu-hours-pulse 1.6s ease-in-out infinite; transition transform .3s cubic-bezier(.4,0,.2,1); duration-0/100/200/300; enter/exit .15s ease (default). Easing tersering: ease (22×), ease-out (9×), ease-in-out (7×), linear (7×).
- Breakpoint: Tailwind 40/48/64/80/96rem; 640px / 768px. Radius: .25rem, 4px. Ukuran teks tersering: 10px, 15px, 17px, 22px, 28px, 32px, 42px, 44px, 64px, 72px. prefers-reduced-motion: 4 aturan.
- H1 di HTML mentah: "Meridian Studio 79, the Museum of Money in Dallas: Dallas's interactive money museum." — build mengikuti observasi browser.
- 1 elemen &lt;video&gt; di HTML mentah (hero-video, autoplay, muted, loop, playsInline, poster /images/home/hero/portrait.webp) TIDAK terlihat diputar di browser; TIDAK dibangun sebagai video.
- 0 "cookie" di HTML mentah; TIDAK ADA cookie dialog.
- Folder /tmp/momoney-cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Latar #fafafa, teks #171717, aksen merah #e40014, logo kuning, tombol pink. Font Archivo Black untuk heading (uppercase), Manrope untuk body, JetBrains Mono untuk label. Border 2px hitam, radius kecil (.25rem). Header sticky.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Meridian Studio 79 homepage (meridianstudio79.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- "Skip to main content" link. Sticky header: yellow "Meridian Studio 79" logo mark with "MUSEUM OF MONEY" beneath, nav "EXHIBITS", "VISIT", "EVENTS", "ABOUT", "CONTACT", pink pill button "TICKETS".
- Hero: a labelled black note panel "Welcome reel" stating the hero video area was black/blank on first load and later showed a still image of the museum interior with speech bubbles "FREE DOM", "POWER!" and "OPPORTUNITY"; that 1 video element exists in raw HTML (autoplay, muted, loop, playsInline, poster image) but no video was seen playing. NO &lt;video&gt; tag. H1 "Meridian Studio 79, THE MUSEUM OF MONEY IN DALLAS:"; body line "DALLAS'S INTERACTIVE MONEY MUSEUM"; text "Step inside a hands-on money museum in the heart of Dealey Plaza. Play with giant bills, dive into a cash shower, and learn how money actually works — no boring lectures."; buttons "GET TICKETS" and "SEE WHAT'S INSIDE".
- Press: H2 "WHY TAKE OUR WORD FOR IT?" + "As seen in" + 5 short press quotes with publication names: "MONEY, UP CLOSE AND PERSONAL" (Fort Worth Star-Telegram); "A HIDDEN GEM IN THE HEART OF DEALEY PLAZA" (Dallas Morning News); "WE NEED MORE PLACES LIKE THIS" (Texas Monthly); "OUR KIDS TALKED ABOUT IT FOR WEEKS" (CultureMap Dallas); "BOLD, BRIGHT, AND BRILLIANTLY FUN" (Dallas Observer).
- Intro: H2 "A HANDS-ON MUSEUM ABOUT MONEY—NO BORING LECTURES." + descriptive paragraph following the report summary (hands-on place to touch, play with and test money, not a lecture) + buttons "PLAN YOUR VISIT", "EXPLORE THE EXHIBITS".
- Exhibits: H2 "THE GOOD STUFF INSIDE" + H2 "3 ROOMS OF PURE MO-MONEY MAYHEM" + 3 cards (coloured backgrounds): "The Money Wall" — "A towering wall of giant bills — climb, touch, and spot the fakes."; "The Cash Shower" — "Jump in the shower and grab the cash while it flies — then learn where it all goes."; "The Bank" — "Spin the vault dial, stack the coins, and crack the code to open the vault." Button "SEE ALL EXHIBITS".
- Reviews: H2 "WHAT PEOPLE ARE SAYING" + "4.6 ★★★★★ 480+ Google reviews" + 4 note panels, NAME ONLY (A. Rodriguez; J. Carter; S. Patel; M. Thompson), each with "Quote text not verified — name only, as recorded in the observation report." Button "READ ALL REVIEWS".
- Visit: H2 "WHERE TO FIND US" + badges "OPEN 6 DAYS", "FREE PARKING", "ADA ACCESSIBLE" + address "501 Elm Street, Suite 100 Dealey Plaza · Dallas, TX 75202" + hours "MON–THU 10AM–6PM · FRI–SAT 10AM–8PM · SUN 10AM–6PM" + a grey labelled panel "Map — Blank light-grey rectangle as observed — no map tiles or map text visible." + buttons "GET DIRECTIONS", "SEE FULL HOURS".
- Questions: H2 "IS IT FOR ME?" + 6 questions: "Is it actually fun for adults?", "Is it good for kids?", "How long should I plan?", "Can I bring a school group?", "Is it accessible?", "Do I need to book ahead?"
- Practical: H2 "GOOD TO KNOW BEFORE YOU GO" + summary paragraph (admission from $16, visit typically 60–90 minutes, open six days a week, fully accessible).
- CTA: H2 "SOUNDS LIKE YOUR KIND OF PLACE?" + "Tickets from $16." + buttons "GET TICKETS", "PLAN A VISIT".
- Plan a visit: H2 "YOUR VISIT, SORTED." + ticket list "Ticket — $16.00", "Members — $0.00", "Group (4+) — $12.00", "Kids under 5 — $0.00" + hours + note "Skip the line · Book online · Free cancellation up to 24h before" + buttons "GET TICKETS", "PLAN YOUR VISIT".
- Footer: tagline "The first interactive money museum in Dallas, Texas. Learn how money really works — through play, not lectures." + columns EXPLORE (Exhibits, Visit, Events, About, Contact), TICKETS (Buy Tickets, Group Visits, Gift Cards, Membership), HOURS (hours + "All hours"), FIND US (address + "Get Directions"), FOLLOW (Instagram, TikTok, YouTube, Facebook) + bottom "©2026 Meridian Studio 79 · 4.8 ★★★★★ ON GOOGLE" + "Legal", "Privacy" + note panel "Rating note: the reviews section shows 4.6 with 480+ Google reviews, while the footer shows 4.8 stars on Google. Both are shown exactly as observed." NO cookie dialog anywhere.

SUB-PAGES:
- pricing.html and careers.html — IDENTICAL 404 pages: title "404 | Page not found | Meridian Studio 79", H1 "WRONG VAULT.", text "That page doesn't exist, or it walked off. Try one of these instead.", links "BACK TO HOME →", "BUY TICKETS", "PLAN A VISIT". Same header and footer.
- about.html — H1 "MONEY SHOULD NOT FEEL LIKE HOMEWORK." + intro "Why we built Meridian Studio 79 — and why it had to be a museum, not a lecture. A place where people can play with money and actually understand it." + paragraph "Money runs everything in modern life, and most people are taught about it badly or not at all. Schools skip it. Others complicate it. We thought a museum could do better. So we built one." + buttons "GET TICKETS", "EXPLORE THE EXHIBITS" + H2 "WHAT WE BELIEVE" + H3s "Learning by doing", "Honest, not preachy", "For everyone". Same header and footer.
- blog.html — replicates the homepage exactly (the /blog URL redirects to the homepage).
- contact.html — H1 "GOT A QUESTION." + text "For anything that isn't in the FAQs below, reach out — a real human will get back to you as soon as we can." + H2 "Direct contact information" with "Email — hello@meridianstudio79.example", "Phone — (214) 555-0110", "Address — 501 Elm Street, Suite 100 Dealey Plaza, Dallas, TX 75202" + button "CONTACT US VIA EMAIL" + H2 "LOOKING FOR THIS?". Same header and footer.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b153-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Header (sticky) | header sticky (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Marquee | animation 60s linear infinite marquee ada di CSS | linear | terverifikasi |
| 4 | Tombol/hover | transition transform .3s cubic-bezier(.4,0,.2,1) ada di CSS; duration-100/200/300 ada di CSS | cubic-bezier(.4,0,.2,1) | terverifikasi |
| 5 | Pulse | animation 2s ease-in-out infinite pulse ada di CSS | ease-in-out | terverifikasi |
| 6 | Survey ticket glide | animation 2.8s cubic-bezier(.45,.05,.35,1) infinite survey-ticket-glide ada di CSS | cubic-bezier(.45,.05,.35,1) | terverifikasi |
| 7 | Video hero | 1 <video> di HTML mentah (autoplay, muted, loop, playsInline, poster) | tidak tercatat | tidak terverifikasi |
| 8 | Gambar pending | hero hitam/blank saat load pertama; kartu exhibit tampil sebagai blok warna sebelum gambar muncul (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Mobile menu hours pulse | animation 1.6s ease-in-out infinite mobile-menu-hours-pulse ada di CSS | ease-in-out | terverifikasi |
| 10 | Halaman 404 | tidak tercatat | tidak tercatat | BELUM terverifikasi |

§8A counts: 10 baris (7V/2B/1X); sel Durasi/Easing terisi: 13. H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
