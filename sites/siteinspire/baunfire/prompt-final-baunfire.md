# PROMPT FINAL — Alder Systems 94 (#879, SiteInspire, batch 176)

Replika 1:1 homepage Alder Systems 94 (https://aldersystems94.example) + 5 sub-halaman (/pricing 404; /about H1 "A passionate team, rooted in digital."; /blog H1 "Perspectives on digital and web."; /contact redirect ke /lets-talk; /careers H1 "Hustle hard. Make money."), dari laporan inspeksi visual batch 176 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. Testimoni NAMA SAJA di /about (Chris Salazar, Adam Jaques, Dmitry Lipkin) — isi kutipan TIDAK dibangun. Tidak ada harga di situs ini.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://aldersystems94.example — dicek terminal 28 Nov 2026, homepage 184.593 byte; CSS 1 file 118.569 karakter.
- Font: Montserrat, Neue Plak W01 (Bold/Light/Narrow Regular/Narrow SemiBold/Regular); warna #6f6f6f, #fff, #eee, #9c9c9c, #1f1e1d, #f84525 (merah), #111.
- Durasi & easing: swipe-line .75s/1.25s var(--primary-ease) forwards (satu-satunya keyframes); --primary-ease = var(--custom-ease-1) = cubic-bezier(0.475,0.425,0,0.995); --custom-ease-2 cubic-bezier(0.835,-0.005,0.06,1); --custom-ease-3 cubic-bezier(0.19,1,0.22,1); --custom-ease-4 cubic-bezier(0.63,0.03,0.21,1); transisi transform .35s/.45s var(--primary-ease); color .45s; all .75s/.85s var(--custom-ease-4); opacity .55s var(--primary-ease).
- Layout & mobile: breakpoint max-width 768px (319 aturan), 1440px, 1280px; min-width 769px; radius 50%; H1 Montserrat 700, 54px/74px desktop; .type-h1 28px/34px mobile; container max-width 1280/1440px.
- H1 mentah: 1 ("A digital agency focused on web." — hurufnya spaced di mentah); 0 &lt;video&gt;; 1 &lt;iframe&gt; mentah (GTM — tracking); 10 &lt;img&gt;; 0 USD.
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Hitam dominan di hero dan footer, putih di konten; font Montserrat; aksen merah #f84525; H1 54px/74px desktop.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Alder Systems 94 homepage (aldersystems94.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html, title "Alder Systems 94 | Web Design & Digital Agency in Silicon Valley | San Jose Bay Area"):
- Header: logo "Alder Systems 94" + "LET'S TALK" (underlined) + circular hamburger/menu button.
- Hero: H2 eyebrow "WE ARE Alder Systems 94" (small, faint red) + H1 "A digital agency focused on web." + intro paragraph + vertical "SCROLL" label + note panel about the opening animation (oversized dark-grey letters scrolling vertically at the right edge; H1 not yet visible immediately after load; small white and red "+" sparkles drifting/twinkling in the hero) + button "GET TO KNOW US".
- "Featured Work" + "Explore some of our latest website projects." + 4 cards (Karat, Cellares, Lumana, Ambi Robotics — each "Corporate Website" with the image description from the report) + link "VIEW MORE WORK".
- Red section "A DIGITAL AGENCY" + summary paragraph.
- "What we do" + "What we know and do best." + 3 panels with the exact captions (Websites: "We build impactful experiences through great UX, design, and development."; Creative: "We design visually-engaging marketing assets to help drive your brand forward."; Strategy: "We identify businesses challenges and develop solutions to achieve your goals.") + note panel about the tall sticky scroll-driven panel (tilted photograph rotating/moving across the screen, cycling Websites/Creative/Strategy with three dots at the right, large blank white area for about one scroll step before the "Websites" panel animated in) + link "VIEW OUR SERVICES".
- "Latest Insights" + "Our thoughts and perspectives on digital." + 4 article titles + link "VIEW MORE INSIGHTS".
- Footer: logo "Alder Systems 94" + "Making great things in Silicon Valley." + H2 "GET IN TOUCH" + hello@aldersystems94.example + (408) 899-8998 + "75 E Santa Clara St, Ste 1425 San Jose, California 95113" + H2 "EXPLORE" + links (Work, Services, About, Careers, Insights, Contact) + "Instagram · Facebook · Twitter · LinkedIn" + note panel "Note: no copyright line or privacy-policy link was visible in the footer; the four social icons appear as icons only, with no visible labels."

SUB-PAGES:
- pricing.html (title "Not Found") — 404. H1 "404" + H2 "WE'RE SORRY" + H3 "We couldn't find the page you're looking for." + circular "GO BACK" button + note panel "Note: the H1 '404' exists in the page structure but was not visibly rendered in the screenshot (black page, no numerals visible). The H2 'WE'RE SORRY' is visible in faint red. The page is otherwise blank black."
- about.html (title "Alder Systems 94 | About Us | Silicon Valley Digital Agency in San Jose, California | Bay Area Web Design, Creative, Brand Strategy") — H1 "A passionate team, rooted in digital." + H2 "WHO WE ARE" + "Building great things in the heart of Silicon Valley." + H2 "The Alder Systems 94 culture", "THE WAY WE WORK", "WHAT WE BELIEVE" + H3 "Values" + 8 values + H2 "THE STUDIO", "WORDS FROM CLIENTS" + 3 quote panels (Chris Salazar; Adam Jaques; Dmitry Lipkin — each with note panel "Note: quote text not verified — only the testimonial name was recorded; the quote text is not built.") + H2 "AWARDS", "WORK WITH US" + note panel "Note: this page first captured as an entirely blank white page before its content animated in a moment later."
- blog.html (title "Alder Systems 94 | Blog, Insights | Silicon Valley Digital Agency in San Jose, California | Bay Area Web Design, Creative, Brand Strategy") — H1 "Perspectives on digital and web." + H2 "INSIGHTS" + "Our thoughts on creativity, digital, and branding." + filter counts "WEB & DIGITAL DESIGN (47) · SEO & DIGITAL MARKETING (9) · CUSTOMER TRENDS (6) — 62 articles listed in the page structure." + 4 article titles + note panel "Note: the /blog H1 was blank at the first capture and appeared on the next observation (it animates in after a short delay)."
- contact.html (title "Alder Systems 94 | Make great things with us in Silicon Valley | Bay Area Digital Design, UIUX, Web Design in San Jose, CA") — represents /lets-talk (note panel: /contact redirects to /lets-talk; no H2 on this page). H1 "Hi. Tell us about your project." + "Fill out our form below or send us an email." + form (Company name, Your name, Phone number, Email address, Tell us about your project (Scope, timeline, budget, etc.), "SUBMIT" — all required) + note panel "Note: the form was not filled in during the observation. This page is /lets-talk on the live site — /contact redirects to /lets-talk. There is no H2 on this page."
- careers.html (title "Alder Systems 94 | Jobs, Careers | Silicon Valley Digital Agency in San Jose, California | Bay Area Web Design, Web Development, Creative") — H1 "Hustle hard. Make money." + H2 "CAREERS" + "Work with amazing people to build and shape great brands." + H2 "A TEAM OF A-PLAYERS", "Our people", "Work hard, play hard." + H2 "Open roles" + 5 roles with departments + H2 "Perks" + 6 perks + note panel "Note: no salaries were shown."

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b176-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Intro homepage (huruf besar scrolling + H1 fade/slide in) | tidak tercatat (durasi intro tidak ada di CSS yang terdownload) | tidak tercatat | terverifikasi |
| 2 | swipe-line | .75s/1.25s (terukur di CSS) | var(--primary-ease) = cubic-bezier(0.475,0.425,0,0.995) (terukur di CSS) | terverifikasi |
| 3 | Transisi transform var(--primary-ease) | .35s/.45s (terukur di CSS) | cubic-bezier(0.475,0.425,0,0.995) (terukur di CSS) | terverifikasi |
| 4 | Transisi all var(--custom-ease-4) | .75s/.85s (terukur di CSS) | cubic-bezier(0.63,0.03,0.21,1) (terukur di CSS) | terverifikasi |
| 5 | Transisi opacity var(--primary-ease) | .55s (terukur di CSS) | cubic-bezier(0.475,0.425,0,0.995) (terukur di CSS) | terverifikasi |
| 6 | Panel "What we do" scroll-driven (foto miring rotate + bergerak saat scroll) | terikat posisi scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 7 | Fade-in "VIEW MORE WORK" / "VIEW MORE INSIGHTS" (grey ke hitam saat scroll) | tidak tercatat (durasi fade tidak terukur) | tidak tercatat | terverifikasi |
| 8 | /blog H1 animating in setelah delay singkat | tidak tercatat (durasi animasi tidak terukur) | tidak tercatat | terverifikasi |
| 9 | /about + /contact blank putih lalu content animate in | tidak tercatat (durasi animasi tidak terukur) | tidak tercatat | terverifikasi |
| 10 | Sparkles "+" drift/twinkle di hero | tidak tercatat (posisi berbeda antar capture, durasi tidak terukur) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 9. H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
