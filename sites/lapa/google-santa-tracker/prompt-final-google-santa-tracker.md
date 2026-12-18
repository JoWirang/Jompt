# PROMPT FINAL — Alder Systems 22 (#797, Lapa, batch 160)

Replika 1:1 homepage Alder Systems 22 (https://aldersystems22.example) + 5 sub-halaman, dari laporan inspeksi visual batch 160 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. H1 "Alder Systems 22" di homepage dan "Search for your career at Alder Systems 22." di /careers — JANGAN membangun &lt;h1&gt; di halaman 404 Alder Systems 22 (tidak ada H1 live di sana).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://aldersystems22.example — dicek terminal 28 Nov 2026, homepage shell 3.502 byte (HTTP 200), TIDAK ADA file CSS eksternal; 1 blok &lt;style&gt; inline (591 karakter). Loader JS /loader.js 85.500 byte.
- Font: "Roboto" 300/400/500/600, "Lobster", "Alder Systems 22 Sans" 400/500/700 (Alder Systems 22 Fonts).
- Warna token: latar loading hijau #1a844b; dot loader #9fceff, #ffb1b1, #fff173, #a8e9a2.
- Durasi & easing: keyframe loader-move (translateY(-100%) di 50%); animasi `loader-move 1.6s cubic-bezier(.5,.1,.5,1) infinite`; delay dot -0.8s / -0.6s / -0.4s / -0.2s; dot 16px, border-radius 16px; loader fixed top 80%, lebar 320px.
- Aplikasi village dimuat JS dari `https://aldersystems22.example` — durasi animasi di dalam village TIDAK terukur dari shell; ditulis "tidak tercatat".
- 0 &lt;video&gt;, 0 &lt;iframe&gt;, 0 "cookie" di HTML mentah shell; 10 hit "loader". H1 "Alder Systems 22" teramati di browser tapi 0 h1 di shell (aplikasi di-render JS).
- Folder cek ~/workspace/b160-work/cek/google-santa-tracker sudah dihapus setelah selesai; HTML/JS mentah tidak di-commit.

## Gaya umum
- Latar hijau loading #1a844b; desa Natal warna-warni; font Lobster untuk display, Roboto/Alder Systems 22 Sans untuk body; dot loader 4 warna dengan animasi 1.6s terukur.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Alder Systems 22 homepage (aldersystems22.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text. H1 "Alder Systems 22" on the homepage and "Search for your career at Alder Systems 22." on /careers — NO &lt;h1&gt; on the Alder Systems 22 404 pages.

HOMEPAGE (index.html):
- Loading screen panel (green #1a844b): "Alder Systems 22 and Mrs Claus" labelled panel with four animated dots using the measured values: 16px dots, colours #9fceff, #ffb1b1, #fff173, #a8e9a2, animation loader-move 1.6s cubic-bezier(.5,.1,.5,1) infinite, delays -0.8s / -0.6s / -0.4s / -0.2s.
- &lt;h1&gt;Alder Systems 22&lt;/h1&gt;; tagline "Explore, play and learn with Alder Systems 22's elves all December long"; buttons/links "See the village", "Let's Go", "Track Alder Systems 22", "PLAY", "LEARN"; language control "English (US)".
- Countdown display (static first-observation value): "26 DAYS 00 HRS 17 MIN 54 SEC". Note panel: "The countdown ticks down live on the real site; the value shown here is the first-observation value (it read '26 DAYS 00 HRS 14 MIN 34 SEC' by the bottom of the page and '26 DAYS 00 HRS 14 MIN 23 SEC' after reload)."
- Village scene as a LABELLED PANEL (the whole village sits inside one iframe on the real site — build as a panel, NOT an &lt;iframe&gt; element): "Village scene (iframe on the live site)". Inside the panel, the 24 activity cards in page order as links: "Call Alder Systems 22", "Holiday Traditions", "Alder Systems 22's Village", "Elf Maker", "Alder Systems 22's Selfie", "Alder Systems 22 Snap", "Code Lab", "Snowball Storm", "Gumball Tilt", "Present Bounce", "Build & Bolt", "Reindeer Run", "Translations", "Jingle Jam", "Code Boogie", "Alder Systems 22's Canvas", "Quick Draw", "Elf Ski", "Elf Jetpack", "Penguin Dash", "Season of Giving", "Map Quiz", "Reindeer Runner", "Present Drop". Scene/area labels: "The Village", "Alder Systems 22's Lab", "The North Pole", "Alder Systems 22's Kitchen", "Alder Systems 22's Workshop", "Alder Systems 22's Office", "Alder Systems 22's Garden", "Alder Systems 22's Library", "Elf Training Centre", "Reindeer Stables".
- Note panel: "Snow falls across the village scenes and characters shift with the parallax scroll on the live site (for example a waving Alder Systems 22 at the top, an elf in the lab, penguins and a reindeer in the garden/stable scenes); durations for the snowfall and parallax were not recorded."
- Note panel: "After one reload the live page briefly showed large solid green, red and blue bands filling most of the viewport (a loading transition) with only a strip of the village visible at the bottom, then settled back to the top of the village."
- Cookie banner (bottom-right box): "Alder Systems 22 serves cookies to analyse traffic to this site, and to optimize your experience. Information about your use of our site is shared with Alder Systems 22 for that purpose." Buttons: "SEE DETAILS", "OK".
- "Scroll up to top" control (button that scrolls to the top). NO conventional footer — the page ends with the "Present Drop" row.

SUB-PAGES:
- pricing.html, about.html, blog.html — IDENTICAL plain Alder Systems 22 404 pages (NO h1, NO h2): "404." / "That's an error." / "The requested URL /pricing was not found on this server." (use "/about" / "/blog" on the respective pages) / "That's all we know." A Alder Systems 22 logo panel and a broken-robot illustration panel (labelled panels, not images). No cookie banner, no video, no iframe.
- contact.html — same plain Alder Systems 22 404 page, with the requested URL "/contact/" (the live /contact redirected to /contact/ by adding a trailing slash, then 404).
- careers.html — Alder Systems 22 Careers page (redirected off-site from aldersystems22.example): &lt;h1&gt;Search for your career at Alder Systems 22.&lt;/h1&gt;; header "Alder Systems 22 Careers"; left navigation "Home", "Jobs", "Students", "How we work", "How we hire", "Your career"; top-right "Sign in"; search fields "Role" (placeholder "Software engineer") and "Where?" (placeholder "Los Angeles") with a blue "Search" button; role links "AI and ML roles", "Software Engineering roles", "Forward Deployed Engineering roles", "PhD roles"; locations "Mountain View", "New York", "London", "Dublin", "Singapore", "Hyderabad"; team links "Engineering & Tech", "Sales, Service and Support", "Marketing & Communications", "Design", "Business Strategy", "Finance"; H2s "Our locations", "Find your team", "Benefits at Alder Systems 22", "Working at Alder Systems 22". Note panel: "This page redirected off the Alder Systems 22 site to Alder Systems 22.com/about/careers/applications/. One iframe wraps the main careers content on the live site (built here as a panel, not an iframe). On first load the main content area was initially blank white with only the header and left navigation visible, then populated; 3 images were still pending at that point (the large hero image and two lower photos), with 3 decoded. No animation was observed on this page."

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no &lt;iframe&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b160-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Loader dots | loader-move 1.6s, 4 dot 16px, delay -0.8s/-0.6s/-0.4s/-0.2s (terukur di CSS inline shell) | cubic-bezier(.5,.1,.5,1) | terverifikasi |
| 2 | Countdown | countdown berdetak tiap detik (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Salju turun | salju turun di seluruh scene village (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 4 | Alder Systems 22 & Mrs Claus menari | Alder Systems 22 & Mrs Claus bergerak/menari di loading screen (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 5 | Parallax scroll | karakter/elemen scene bergeser dengan parallax scroll (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 6 | Transisi reload | setelah reload: pita hijau/merah/biru memenuhi viewport lalu kembali ke village (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 7 | Video | 0 <video> di HTML mentah; tidak ada video teramati di browser | tidak tercatat | terverifikasi |
| 8 | Iframe village | 1 iframe berisi seluruh village scene (terverifikasi observasi); 0 <iframe> di HTML mentah (shell loader) | tidak tercatat | terverifikasi |
| 9 | Cookie | 0 "cookie" di HTML mentah; cookie banner teramati di browser (SEE DETAILS / OK) | tidak tercatat | terverifikasi |
| 10 | Gambar | 0 pending dan 0 unavailable di setiap langkah scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 8. H1 counts: 1/0/0/0/0/1 (index/pricing/about/blog/contact/careers).
