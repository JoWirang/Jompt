# PROMPT FINAL — Axis Collective Prime (#764, Lapa, batch 153)

Replika 1:1 homepage Axis Collective Prime (https://axiscollectiveprime.example) + 5 sub-halaman, dari laporan inspeksi visual batch 153 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://axiscollectiveprime.example — dicek terminal 28 Nov 2026, homepage 184.710 byte, CSS 2 file, total 86.020 karakter (Next.js).
- Font: neoFormaSans, neoFormaSerif, lateCinemaScript (script), neoFormaIcons.
- Warna token: #2c180f (cokelat gelap, 52×), #f5f3ee (krem), #fe3d06 (oranye), #f7f6f0, #c7c6ff.
- Durasi & easing: grid-col-in .6s cubic-bezier(.16,1,.3,1) both; grid-col-out .6s cubic-bezier(.7,0,.84,0) both; cta-stopmotion 1s step-end infinite (3 varian); ClientsMarquee scroll 46s linear infinite; divider-drift 5s linear infinite; transition background .15s, color .3s, opacity .2s, transform .25s cubic-bezier(.16,1,.3,1), transform .3s ease-in-out; duration-150/200/300/500/700/1000. Easing tersering: ease (22×), ease-out (7×), linear (6×), ease-in-out (5×), cubic-bezier(.16,1,.3,1) (4×).
- Breakpoint: min-width 820px; Tailwind 40/48/64/80/96rem; 580px / 1024px. Radius tersering: 8px, .25rem, 6px, 12px, 16px. Ukuran teks tersering: 24px, 16px, 15px, 17px, 18px, 26px.
- 3 elemen &lt;video&gt; di HTML mentah (CTA stopmotion; 2 tersembunyi 0-size, 1 notebook.webm) TIDAK terlihat sebagai video di browser; TIDAK dibangun sebagai video.
- 0 &lt;h1&gt; di HTML mentah — H1 "We" di-render JS; build mengikuti observasi browser.
- 0 "loader" di HTML mentah — loader di-render JS, terlihat di browser.
- Folder /tmp/studio-loop-cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Krem #f5f3ee, cokelat gelap #2c180f, oranye #fe3d06. Font neoFormaSerif untuk heading, neoFormaSans untuk body, lateCinemaScript (script oranye) untuk "make it yours" dan "watching". Radius 8px. Header sticky. Hero berlatar cokelat gelap.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Axis Collective Prime homepage (axiscollectiveprime.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- A full-screen dark-brown loader overlay with a large orange "Axis Collective Prime" wordmark that clears after load (replica; no duration claimed).
- Sticky header: lowercase "Axis Collective Prime" logo left; nav "Work", "About", "Careers", "Blog"; button "Start a Project".
- Hero (dark brown background): eyebrow "[A multi-craft studio]"; H1 "We"; lines "create with us" and "make it yours" (orange script); text "The studio that creates impossible to ignore audiovisual and social campaigns."; buttons "START A PROJECT" and "SEE OUR WORK". A labelled note panel: "Hero images — 5 hero images were reported pending/not decoded on first load; the hero background was solid dark brown with no hero image visible. Images decoded in later views." NO &lt;video&gt; tag.
- "Our Services" (H2) + "We do everything a campaign needs, from concept to delivery — with one team, in one place." + 6 service cards: "Strategy" — "Positioning, messaging, and campaign thinking before anything gets made."; "Branding" — "Identity and visual language that stands out and stays consistent everywhere."; "Social & Content" — "Content and campaigns built for social feeds, from concept to post."; "Audiovisual" — "Film, motion and video made to be watched, shared, and remembered."; "Design" — "Design that connects visuals, words, and motion into one clear story."; "Web" — "Websites and digital experiences built to launch fast and grow with you."
- "Our Work" (H2) + "Here’s some of the work we’ve done, and the partners who trusted us." + 10 projects: "KIKO MILANO — Sicily Diaries" / "MASCARA"; "H2OH! KISS CAMPAIGN"; "ALEXA: 10 YEARS IN BRAZIL"; "THE CHALLENGE BEHIND THE LENS"; "JAZZ FESTIVAL"; "CHILDREN'S BOOK DAY CAMPAIGN"; "SUMMER 2026"; "ROCK IN RIO"; "CASA DE VERÃO"; "KIKO MILANO".
- "Who we are" (H2) + "[A multi-craft studio] We create audiovisual, motion and social-first campaigns for brands that want to be seen." + "What we do" (H2) + "[From concept to the feed] We shape ideas, design worlds, produce video and motion, then launch content that fits every platform." + stats "15+ Projects delivered", "8+ Brands served", "6 Years creating".
- "The Axis Collective Prime Team" (H2) + "A small team doing big things: creativity, craft, and a lot of coffee." + members: Camila — Founder & CEO; Renata — Creative Director; Caio — Designer; Pedro — Motion Designer; Rafael — Video Editor; Maria — Social Media; role "Art Director".
- "Clients" (H2) + "Who trusts us" (H2) + "These are some of the brands we’ve worked with — the trust that keeps the Axis Collective Prime going." + a scrolling marquee strip (46s linear infinite, measured CSS value) with: Amazon, KIKO MILANO, Havaianas, Rock in Rio, Warner Music, Zé Delivery, Spotify, Aperol, Campari Group, Itaú, Nubank, Claro, Seara, Netflix.
- Closing: H2 "Let’s make something worth watching" (with "watching" in orange script) + link "Your next project starts looping here" + "Get the best of Axis Collective Prime delivered to your inbox weekly" + "Get first access to new work, studio stories, and blog posts." + email field labelled "Your email" + buttons "Subscribe" and "JOIN THE Axis Collective Prime" (form not submitted).
- Footer: "Axis Collective Prime", "STORIES. SYSTEMS. INTERNET", "[FROM BRASIL TO EVERYWHERE]", "2026", contact "hello@axiscollectiveprime.example" and "+55 11 91345-2833", links "Privacy Policy", "Cookies", nav "Work", "About", "Careers", "Blog". NO cookie dialog. NO prices anywhere.

SUB-PAGES:
- pricing.html — 404: title "Axis Collective Prime — Page not found", H1 "Page not found.", text "Whatever you were looking for isn’t here anymore, or never was.", buttons "GO TO HOMEPAGE" and "SEE OUR WORK". Same header and footer.
- about.html — NO H1. H2 "who are" + line "a multi craft studio. one goal: be impossible to ignore." + "[ Who we are ]" + paragraph "A multi-craft studio with one goal: being responsive to everyday creative needs. By merging audiovisual spheres in every delivery, we prove that creativity plus art are a powerful problem solver." + note panel "Note: no H1 was identified on this page during the visual observation, so this page is built without an H1." Same header and footer.
- blog.html — H1 "Blog" + filter pills "ALL POSTS", "MOTION", "PRESS", "OPINIONS" + H2 "Pinned" + article "THE Axis Collective Prime INSIDE STORY — A STUDY OF MOTION: Axis Collective Prime'S TAKE ON SOCIAL FIRST ANIMATION." (with a note panel "Article image — grey placeholder as observed (images pending on this page).") + H2 "Articles" + "MOTION — Why motion is our first language" and "PRESS — Press release: Axis Collective Prime and spotify". Same header and footer.
- contact.html — H1 "Start project" + "Let's talk about your next project — or just say hi." + "Say hi!" / "Write to us or send us a message on WhatsApp." + "Email — hello@axiscollectiveprime.example" + "WhatsApp — +55 11 91345-2833" + form fields "Name", "Email", "What's the project about?" + button "START THE Axis Collective Prime" (form not submitted). Same header and footer.
- careers.html — H1 "Careers" + "[ Who we are ]" + the same paragraph as /about + H2 "Apply" + note "No job listings were shown at the top during the observation." + application form (First name, Last name, Position, Location, Resume / CV (link), Date available, Email address, Portfolio or website, Other social links, specialist-area, team-size and role questions, Skill set, Software proficiency, "APPLY" button; form not submitted). Same header and footer.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b153-base" exactly once in style.css. Forms are prevented from submitting in script.js. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Header (sticky) | header sticky (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Clients marquee | animation 46s linear infinite ClientsMarquee scroll ada di CSS | linear | terverifikasi |
| 4 | CTA stopmotion | animation 1s step-end infinite cta-stopmotion ada di CSS | step-end | terverifikasi |
| 5 | Grid col in/out | animation .6s cubic-bezier(.16,1,.3,1) both grid-col-in / .6s cubic-bezier(.7,0,.84,0) grid-col-out ada di CSS | cubic-bezier(.16,1,.3,1) | terverifikasi |
| 6 | Divider drift | animation 5s linear infinite divider-drift ada di CSS | linear | terverifikasi |
| 7 | Tombol/hover | transition transform .25s cubic-bezier(.16,1,.3,1), color .2s ada di CSS; duration-150/200/300/500/700/1000 ada di CSS | cubic-bezier(.16,1,.3,1) | terverifikasi |
| 8 | Loader | 0 "loader" di HTML mentah; loader coklat gelap dengan wordmark "Axis Collective Prime" terlihat di browser, durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 9 | Video | 3 <video> di HTML mentah (CTA stopmotion; 2 tersembunyi 0-size, 1 notebook.webm) | tidak tercatat | tidak terverifikasi |
| 10 | Gambar pending | 5 gambar hero pending saat load pertama, ter-decode kemudian (terverifikasi observasi) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (7V/2B/1X); sel Durasi/Easing terisi: 14. H1 counts: 1/1/0/1/1/1 (index/pricing/about/blog/contact/careers).
