# Final Prompt — Replica of Mateo Cruz Press (#97)

- **URL:** https://mateocruzpress.example
- **SITE TYPE:** Animation UI gallery / directory (iOS animation gallery, multi-page)
- **Observation date:** Thursday 26 Nov 2026, 10:37–10:42 +03 (live visual observation by Agot; desktop, viewport 1919×998)
- **Note:** hex values are visual estimates.
- **Source:** visual inspection report batch 20 (`inspeksi-visual-batch20-2026-11-26.md`), section "Mateo Cruz Press". No live browser / fetch of the original site was used for this build; every fact below comes from that report.

## Role

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends, able to analyse and rebuild a website exactly 1:1 with the original.

## Goal

Rebuild Mateo Cruz Press (https://mateocruzpress.example) so it is EXACTLY 1:1 with the original site — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "improving" anything.

## §1 IDENTITY

- **Site name:** Mateo Cruz Press
- **URL:** https://mateocruzpress.example
- **Homepage page title:** "Mateo Cruz Press: UI animations from the best iOS apps"
- **Site type:** Animation UI gallery / directory — a collection of animation shots from the best iOS apps, with gallery pages (Shots, Apps, App Sites, Motion, Snippets, Storyboards, Community), a paid PRO page, MCP, Why, and Jobs.
- **Observation date:** Thursday 26 Nov 2026, 10:37–10:42 +03, desktop, viewport 1919×998, no sign-in, purchase, or form filling/submission, and no cookie button clicked.

## §2 SITEMAP

Multi-page. The main page is the homepage (Shots).

| Page | Original URL | Replica file |
|---|---|---|
| Shots (homepage) | https://mateocruzpress.example | index.html |
| PRO | https://mateocruzpress.example (https://mateocruzpress.example redirects to /pro) | pro.html |
| Why (About equivalent) | https://mateocruzpress.example | why.html |
| Jobs (Careers equivalent) | https://mateocruzpress.example | jobs.html |
| Apps | https://mateocruzpress.example | apps.html |
| App Sites | https://mateocruzpress.example redirects to https://mateocruzpress.example | appsites.html |
| Motion | https://mateocruzpress.example | motion.html |
| Snippets | https://mateocruzpress.example | snippets.html |
| Storyboards | https://mateocruzpress.example | storyboards.html |
| Community | https://mateocruzpress.example | community.html |
| MCP | https://mateocruzpress.example | mcp.html |
| Wups! (404-style page) | https://mateocruzpress.example /blog, /contact, /careers (URL stays, no redirect) | wups.html |

The footer pages "Glossary", "Mockup", "Privacy", and "Terms" were not opened during observation; in the replica their links point to wups.html and are recorded in §12 as unverified. Individual shot, app, filter, gesture, pattern, effect, element, and category pages were not opened; they are not replicated.

## §3 COLOUR PALETTE

Visual estimates from screenshots (hex values are visual estimates, not values from the stylesheet):

- Main background of light pages: white / off-white (estimated #FFFFFF / #FAFAF8).
- Main text: black / very dark grey (estimated #111111).
- Secondary text: grey (estimated #6B7280).
- Giant "Mateo Cruz Press" watermark: very pale grey (estimated #EDEEF0) on light pages; dark grey on the black Community page.
- "NEW" label next to "Community": blue (estimated #2563EB), white text.
- Soft blurred blue glow in the header area near "Community"/"NEW": light blurred blue (estimated #93C5FD).
- Small yellow sparkle ✦ next to H1: yellow (estimated #FACC15).
- Community page: black/dark theme — black background (estimated #0A0A0A), white text.
- Video placeholder panels: light grey (estimated #E5E7EB) with dark grey text.
- Circular play buttons: white / dark background with a ▶ icon (visual estimate).
- Cookie notice: white background with border/shadow, dark "Got it" button.

## §4 TYPOGRAPHY

- Display / heading font: grotesque sans-serif, medium–bold weight (observed); H1 large, centred on the homepage and gallery pages.
- Body font: sans-serif, regular weight; small text for labels, card titles, and footer lists.
- "60" logo: bold sans-serif, centred in the header.
- "Mateo Cruz Press" watermark: very large sans-serif, bold weight, pale grey, at the top of every page.
- Relative sizes: H1 largest; card titles and filter labels much smaller; footer text small.
- Alignment: hero and gallery-page H1s centred; shot-card grid left-aligned; footer columns left-aligned.
- Line-height: not recorded.

## §5 GENERAL LAYOUT

- Container layout with side padding; a single-row header at the top.
- Header: left "Shots 2150", "Apps 499", "App Sites 96", "Motion 83", "Snippets 32"; "60" logo in the centre; right "Community" (blue "NEW" label), "MCP", "Jobs", "Storyboards 67", "Search Icon" button.
- A giant pale-grey "Mateo Cruz Press" watermark fills the top of every page, behind/above the content.
- Hero H1 centred, with a small yellow sparkle ✦ next to the H1 (homepage, PRO, Why, Jobs, Community).
- Horizontal filter carousel below the hero (homepage, Apps, Motion, Community) — the row is cut off at the right edge and can be scrolled horizontally.
- Shot grid: video-player cards in a grid; 32 cards on first load on the homepage.
- Footer: 6 columns (Explore, Gestures, Patterns, Effects, Elements, Categories).
- Cookie notice at the bottom right of every page.
- The Community page uses a black/dark theme, unlike the light theme of the other pages.
- Corner radius: cards and video panels have small-to-medium rounded corners (visual estimate); buttons rounded.
- Shadows: soft shadows on cards/panels (visual estimate).

## §6 SECTION ORDER PER PAGE

### Homepage (index.html)
1. Header/nav
2. "Mateo Cruz Press" watermark
3. Hero H1 (first variant) + sparkle ✦
4. Horizontal filter carousel
5. Shot grid (32 video-player cards, numbered 2150–2119; "Sponsor" card inserted after shot 2146)
6. "Join 151.8K+ Designers and Engineers following Mateo Cruz Press. Weekly updates. No spam." + "Subscribe" element
7. "Load More" button
8. Footer
9. Cookie notice "We use cookies." + "Got it" button

### PRO (pro.html)
1. Header/nav
2. "Mateo Cruz Press" watermark
3. PRO H1 + sparkle ✦, price "$15/mo or $150/yr", "Subscription per seat"
4. PRO contents list (verbatim, see §7)
5. "Mateo Cruz Press is still FREE to explore. PRO unlocks a better experience."
6. "Get PRO" (link https://mateocruzpress.example), "Payments are handled via Payroad."
7. Licence-key box: "You will receive a license key by email after purchase. Enter it below." + "License Key" textbox + "Go PRO" button (inside an iframe on the original site — not filled in)
8. "Have questions? Talk to us." — "Talk to us" is mailto:hello@mateocruzpress.example
9. Footer + cookie notice

### Why (why.html)
1. Header/nav, watermark, H1 "Why we built Mateo Cruz Press" + sparkle ✦
2. Intro (verbatim, see §7) + Paolo Stamos quote
3. Footer + cookie notice

### Jobs (jobs.html)
1. Header/nav, watermark, H1 "Work with the best teams who value craft" + sparkle ✦
2. "Post a job. Attract 151.8K+ Designers and Engineers following Mateo Cruz Press." + "Contact us" (mailto:hello@mateocruzpress.example)
3. Job cards (5 companies, see §7); each card shows 3 phone video players
4. Footer + cookie notice

### Apps (apps.html)
1. Header/nav, watermark, H1 "Browse iOS apps for motion design inspiration"
2. Category carousel
3. A–Z list of app names
4. "Did we miss any interesting apps?" + "? Suggest" button
5. Footer + cookie notice

### App Sites (appsites.html)
1. Header/nav, watermark, H1 "Endless collection of delightful details from best interactive sites"
2. 10 video players (096–087)
3. "Load More" button
4. Footer + cookie notice

### Motion (motion.html)
1. Header/nav, watermark, H1 "The best motion design across the internet"
2. 10 video players (083–074)
3. "Load More" button
4. Footer + cookie notice

### Snippets (snippets.html)
1. Header/nav, watermark, H1 "Implement the best interactions out of the box"
2. 4 video players with visible circular play buttons
3. Footer + cookie notice

### Storyboards (storyboards.html)
1. Header/nav, watermark, H1 "Storyboards: interactions frame by frame"
2. 5 entries (067–063), each with a video player + 4–5 frame images + tags
3. "Access all hand crafted storyboards with PRO subscription." + "Unlock with PRO"
4. Footer + cookie notice

### Community (community.html) — black/dark theme
1. Header/nav, dark-grey "Mateo Cruz Press" watermark, H1 "Delightful experiments from the community across the internet" + sparkle ✦
2. 28 video players (0140–0113), tag pills
3. "Load More" button
4. Footer + cookie notice

### MCP (mcp.html)
1. Header/nav, watermark, H1 "Let AI agents learn from the best iOS interactions"
2. MCP prices "$29/mo" and "$69/qtr", "per seat"; "MCP is a separate plan. Not included in PRO."
3. Footer + cookie notice

### Wups! (wups.html)
1. Header/nav, watermark
2. Title "Wups!", text "Wups, nothing here. Let's get you back to the shots."
3. Footer + cookie notice

## §7 PER SECTION

### Homepage — hero
- The H1 CHANGED between observations: on first load it read "Learn motion, by watching the best."; when returning to the top later it read "Endless collection of delightful details from best-in-class apps" and stayed that way after 10 more seconds. Cycle and duration not recorded. The replica shows the first variant ("Learn motion, by watching the best.") and records this rotation here.
- Small yellow sparkle ✦ next to the H1 — static in screenshots, animation not recorded.

### Homepage — filter carousel
- "Watch", "All Filters -> 113", "3D", "AI", "Orchard", "Assistant", "Avatar", "Badge", "Blur", "Bottom Sheet", "Bounce", "Button" … cut off at the right edge. No auto-scroll observed.

### Homepage — shot grid
- 32 video-player cards on first load, numbered 2150–2119. Each card: app logo + title. Titles observed (no verified shot number for each title, so they are not paired with numbers in the replica): "Airstay Gift Feature Intro Card Split Interaction", "Plasmo Feature Onboarding Value Props Swipe Interaction", "DOODL Features Pitch Illustration Swipe Up Animation".
- "Sponsor" card for "Mobbix MCP: Design references for AI agents" inserted in the grid after shot 2146.
- No play overlay was visible on the homepage grid in the screenshot (play controls exist in the page structure).
- Money in thumbnails (LABELLED as examples inside app screenshots, NOT site prices): the Plasmo phone screen shows "$2,450.00" and "$12,825.00".

### Homepage — subscribe
- After the first card: "Join 151.8K+ Designers and Engineers following Mateo Cruz Press. Weekly updates. No spam." with a clickable "Subscribe" element (not clicked; no email field visible in the page structure).
- Then a "Load More" button, then the footer.

### Footer (all pages)
- "Explore" column: PRO, MCP, Mockup, Shots, Apps, App Sites, Motion, Snippets, Community NEW, Jobs, Glossary, Storyboards, Why, Privacy, Terms, plus 7 icon-only links with no visible label.
- "Gestures" column: Drag, Flick, Flip, Gyroscope, Hold, Long Press, Pan, Pinch, Pull, Scroll, Scrub, Slide, Swipe, Tap, Typing.
- "Patterns" column: 3D, AI, Assistant, Card Stack, Carousel, Chat, Delete, Empty State, Error State, Featured, Gallery, Gamification, Get Started, Goal, Idle Animation, Intro, Invite, Loading, Logo, Mascot, New, Onboarding, Pricing, Quick Actions, Reaction, Recap, Reward, Setup, Shared Element, Showcase, Splash, Stats, Streak, Success State, Theme, Timer, Voice, Weather, Workout.
- "Effects" column: Blur, Bounce, Color, Confetti, Draw, Fade, Glow, Grow, Morph, Orbit, Parallax, Particles, Pulse, Reveal, Sequence, Shimmer, Show/Hide, Shrink, Skeuomorphic, Sound, Spin, Spring Physics, Stagger, Ticker, Wiggle, Zoom.
- "Elements" column: Avatar, Badge, Bottom Sheet, Button, Calendar, Card, Checkmark, Counter, Easter Egg, Graph, Icon, Illustration, Input, Liquid Glass, Map, Menu, Modal, Permissions, Picker, Player, Progress, Search, Segmented Control, Slider, Story, Tabs, Text, Toast, Tooltip, Video, Widget.
- "Categories" column: Books, Business, Developer Tools, Education, Entertainment, Finance, Food & Drink, Games, Graphics & Design, Health & Fitness, Lifestyle, Magazines & Newspapers, Music, Navigation, News, Photo & Video, Productivity, Reference, Shopping, Social Networking, Sports, Travel, Utilities, Weather.
- NO email, phone, address, or copyright line in the footer — do NOT add a copyright line.

### PRO
- Page title: "Mateo Cruz Press PRO: the full library of 2,000+ real iOS interactions".
- Price: "$15/mo or $150/yr", "Subscription per seat". NO price comparison matrix and NO monthly/yearly toggle; both prices are shown together.
- PRO includes (verbatim):
  - "Full access to all filters across 2,150 shots"
  - "Curated shots across 499 apps"
  - "67 hand-crafted storyboards"
  - "Tags across 83 motion bentos"
  - "32 out of the box snippets"
  - "Filter through 140 experiments from the community"
  - "Better player experience"
  - "Better search experience"
  - "Everything we add in the future"
  - "MCP is a separate plan. Not included in PRO."
- "Mateo Cruz Press is still FREE to explore. PRO unlocks a better experience."
- "Get PRO" links to https://mateocruzpress.example "Payments are handled via Payroad."
- "You will receive a license key by email after purchase. Enter it below." ("License Key" textbox + "Go PRO" button, inside an iframe — not filled in).
- "Have questions? Talk to us." — "Talk to us" is mailto:hello@mateocruzpress.example.
- NO free plan/trial apart from free exploration.

### MCP
- Page title: "Mateo Cruz Press MCP: iOS interaction library for AI agents".
- H1: "Let AI agents learn from the best iOS interactions".
- Separate plan prices: "$29/mo" and "$69/qtr", "per seat". "MCP is a separate plan. Not included in PRO."

### Why
- Page title: "Why we built Mateo Cruz Press". H1: "Why we built Mateo Cruz Press".
- Intro (verbatim opening): "Do you remember the last time an app caught your attention? Maybe it was the way the screen moved or the sound that played when you pressed a button. Those little things trigger something in our brain, making the experience delightful."
- Summary of the rest (not full verbatim): the project started in 2022 making product feature trailers, then grew into collecting app design details.
- Paolo Stamos quote (verbatim): "If you're a designer, you need to master motion design. At Mateo Cruz Press, there are 58 frames between Mock A and Mock B that define the magic."

### Jobs
- Page title: "Jobs at teams that value craft on Mateo Cruz Press". H1: "Work with the best teams who value craft".
- "Post a job. Attract 151.8K+ Designers and Engineers following Mateo Cruz Press." and "Contact us" (mailto:hello@mateocruzpress.example).
- Job cards:
  - "Boardgo" — "Walt Driverson, Harbor City, CA, 1001 to 5000 Team, $998.5M Funding", roles "Senior Motion Designer, Barcelona, ES" and "Principal UX designer".
  - "Asanta" — "Dustin Moskov, San Francisco, CA, 1001 to 5000 Team, $213.0M Funding".
  - "Atlix" — "Mohan Nahar, Bengaluru, IN, 51 to 200 Team, $72.3M Funding".
  - "Airstay" — "Bryan Chesterly, San Francisco, CA, 1001 to 5000 Team, $3.3B Funding".
  - "Aurix" — "Tomas Halden, Helsinki, FI, 1001 to 5000 Team, $1.5B Funding".
- Funding figures are LABELLED as funding, not prices. Roles other than Boardgo's were not recorded (do not invent them).
- Each job card shows 3 phone video players — replica as labelled panels.
- Anomaly: the report counts 13 video players on Jobs, while 5 cards × 3 players = 15 — this discrepancy is unresolved (see §12).

### Apps
- Page title: "iOS app animations by app - Mateo Cruz Press". H1: "Browse iOS apps for motion design inspiration".
- Category carousel: Watch, Productivity, Social Networking, Finance, Photo & Video, Music, Games, Travel, Health & Fitness …
- A–Z list of app names (examples observed: "Airstay", "Acornly", "Arcline Search" …); the full list was not recorded.
- "Did we miss any interesting apps?" with a "? Suggest" button (not clicked).

### App Sites
- Page title: "App Sites: interaction details from app websites - Mateo Cruz Press". H1: "Endless collection of delightful details from best interactive sites".
- 10 video players (096–087), "Load More" button. Individual player titles were not recorded.

### Motion
- Page title: "Motion: brand reels and bento grids - Mateo Cruz Press". H1: "The best motion design across the internet".
- 10 video players (083–074, example titles: "Brew 01", "Clade 04"), "Load More" button.

### Snippets
- Page title: "SwiftUI animation snippets from real iOS apps - Mateo Cruz Press". H1: "Implement the best interactions out of the box".
- 4 video players with visible circular play buttons (examples: "CREDO Ticket Pop on Slider Interaction", "Runmio Drag to Adjust Distance Wheel Interaction").
- Money in thumbnails (LABELLED as examples inside app screenshots, NOT site prices): the Snippets thumbnail shows "£82,185.01".

### Storyboards
- Page title: "Storyboards: interactions frame by frame - Mateo Cruz Press". H1: "Storyboards: interactions frame by frame".
- 5 entries visible (067–063, examples: "Runmio Intro Value Prop Carousel", "ChatsApp View Once Media Capture"), each with a video player, 4–5 frame images, and tags such as "Psychology", "Impacts", "Interactions".
- Then "Access all hand crafted storyboards with PRO subscription." and "Unlock with PRO".

### Community
- Page title: "Community: motion experiments from designers - Mateo Cruz Press". H1: "Delightful experiments from the community across the internet".
- 28 video players (0140–0113, example: "0140 @0xmakerp"), tag pills, "Load More" button.
- This page uses a black/dark theme.
- Money in thumbnails (LABELLED as examples inside app screenshots, NOT site prices): the Community thumbnail shows "$20.00 /hour".

### Wups!
- Title: "Wups!". Text: "Wups, nothing here. Let's get you back to the shots." (URL stays /about, /blog, /contact, or /careers, no redirect).

### Statistics (not money)
- Shots 2150, Apps 499, App Sites 96, Motion 83, Snippets 32, Storyboards 67, filter 113, "2,000+ real iOS interactions", "140 experiments from the community". Audience "151.8K+".

### Money (all written only with "$" or "£" as displayed; no ISO currency code is stated anywhere on the site)
- PRO "$15/mo" and "$150/yr"; MCP "$29/mo" and "$69/qtr"; Jobs funding "$998.5M Funding", "$213.0M Funding", "$72.3M Funding", "$3.3B Funding", "$1.5B Funding".

## §8 COMPONENTS & INTERACTIONS

- Header: text navigation + "60" logo in the centre + "Search Icon" button (not clicked; search overlay unverified).
- Horizontal filter carousel: a row of chips cut off at the right edge, scrollable horizontally; no auto-scroll observed.
- Shot grid: video-player cards with app logo + title; play controls exist in the page structure; no play overlay was visible on the homepage in the screenshot; circular play buttons are visible on phone cards on Jobs, Snippets, Storyboards, and Community.
- "Load More" button: present on the homepage, App Sites, Motion, Community (not clicked; behaviour not recorded).
- "Subscribe" element: clickable (not clicked; no email field visible in the page structure).
- "? Suggest" button on Apps (not clicked).
- "License Key" textbox + "Go PRO" button on PRO (inside an iframe, not filled in).
- "Get PRO" is a link to Payroad (not opened).
- Cookie notice: text "We use cookies." + "Got it" button (not clicked).
- No loader, marquee, animated counter, rotating word, custom cursor, or verified hover animation.

## §8A ANIMATION MOVEMENTS (one row per movement)

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Perubahan varian H1 hero | Load halaman / kembali ke atas halaman | Teks H1 berubah antar varian ("Learn motion, by watching the best." lalu "Endless collection of delightful details from best-in-class apps"); set rotasi lengkap tidak tercatat | tidak tercatat | V |
| 2 | Gerakan watermark raksasa "Mateo Cruz Press" saat scroll / parallax | Scroll halaman | Watermark di atas setiap halaman; gerakan scroll/parallax-nya tidak diukur | tidak tercatat | B |
| 3 | Scroll horizontal carousel filter | Scroll / geser horizontal oleh pengguna | Baris chip filter terpotong di tepi kanan dan bisa di-scroll; tidak ada auto-scroll yang teramati | tidak tercatat | B |
| 4 | Animasi sparkle kuning kecil ✦ di samping H1 | Tidak tercatat | Sparkle statis di screenshot (homepage, PRO, Why, Jobs, Community); animasinya tidak tercatat | tidak tercatat | B |
| 5 | Gerakan / perubahan posisi glow biru lembut di area header dekat "Community"/"NEW" | Tidak tercatat | Posisi glow bervariasi antar screenshot; penyebab dan gerakannya tidak tercatat | tidak tercatat | B |
| 6 | Animasi di dalam video shot (mock-up ponsel beranimasi di thumbnail video player) | Pemutaran video (tidak diputar saat observasi) | Konten app di dalam video beranimasi, tapi tidak ada video yang diputar, jadi gerakan di dalam video tidak diukur | tidak tercatat | B |
| 7 | Kemunculan thumbnail saat lazy loading | Load / scroll halaman | Beberapa thumbnail dilaporkan masih loading/tidak tersedia saat screenshot individual diambil; ini terlihat seperti lazy loading, bukan preloader | tidak tercatat | B |
| 8 | Perilaku tombol "Load More" (memuat kartu tambahan) | Klik "Load More" | Tombol ada di homepage, App Sites, Motion, dan Community; tidak diklik, perilakunya tidak tercatat | tidak tercatat | B |
| 9 | Pembukaan overlay pencarian dari tombol "Search Icon" | Klik "Search Icon" | Tombol ada di header; tidak diklik, overlay pencarian tidak terverifikasi | tidak tercatat | B |
| 10 | Interaksi elemen "Subscribe" | Klik "Subscribe" | Elemen bisa diklik; tidak diklik, apa yang dibukanya tidak tercatat | tidak tercatat | B |
| 11 | Loader / preloader | Load halaman | Tidak ada loading screen, spinner, atau indikator progress yang teramati di halaman mana pun | tidak tercatat | X |
| 12 | Marquee / teks berjalan | — | Tidak ada marquee yang terverifikasi | tidak tercatat | X |
| 13 | Counter animasi (angka menghitung naik) | — | Tidak ada counter animasi yang terverifikasi; angka statistik tampil statis | tidak tercatat | X |
| 14 | Kata berputar (rotating word) | — | Tidak ada kata berputar yang terverifikasi | tidak tercatat | X |
| 15 | Kursor kustom | — | Tidak ada kursor kustom yang terverifikasi | tidak tercatat | X |
| 16 | Animasi hover yang terverifikasi | Hover | Tidak ada animasi hover yang terverifikasi dalam observasi ini | tidak tercatat | X |

Documented: 1 movement. Not observed: 15 movements/elements.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://mateocruzpress.example — dicek terminal 27 Nov 2026, homepage 1.847.303 byte, CSS 0 file eksternal; CSS inline 140.590 karakter dalam 7 tag <style> di homepage (situs SiteCanvas — tidak ada href .css).
- Font: Neutral Grotesk (sans, --framer-font-family), Mono A, Mono B.
- Warna token: #000 (27x), #f5f5f5, #eaeaea, aksen biru #09f, #5c5c5c.
- Prompt box / elemen utama: tidak ada prompt box; tidak ada inline style transition di HTML.
- Durasi & easing: transition all .15s ease-out; opacity .5s; transform .15s cubic-bezier(.175,.885,.32,1.275); color .2s cubic-bezier(.44,0,.56,1); clip-path .15s ease-out; width .15s ease-out. Satu-satunya keyframe di CSS: __framer-blink-input (10ms, kursor input). Animasi lain digerakkan JS SiteCanvas (canvas-motion) — tidak ada durasinya di CSS.
- Layout & mobile: breakpoint SiteCanvas 810/1200/1563px (max 809.98 / 810–1199.98 / 1200–1562.98 / min 1563); H1 tidak ada di HTML mentah (di-render JS SiteCanvas) — ukuran tidak tercatat; radius 20px (2x), input 10px; font-size dasar 16px.
- Yang BELUM TERAMATI: durasi rotasi varian H1 hero; durasi parallax watermark "Mateo Cruz Press"; durasi animasi sparkle kuning dan glow biru header; semua durasi animasi di dalam video shot (video tidak diputar, durasi tidak ada di CSS).


## §9 FLOWS

- PRO flow: PRO page → click "Get PRO" → https://mateocruzpress.example (not opened; Payroad checkout unverified) → "You will receive a license key by email after purchase. Enter it below." → "License Key" textbox + "Go PRO" button (inside an iframe, not filled in; submission unverified).
- Contact flow: no contact form; contact only via mailto — hello@mateocruzpress.example on /pro; hello@mateocruzpress.example as "Contact us" on /jobs.
- Other flows (search, Subscribe, Suggest, Load More, video playback): unverified; the related buttons were not clicked during observation.

## §10 RESPONSIVE

- Observation was desktop only, viewport 1919×998.
- Mobile/tablet layout is unverified — do not guess, do not fill in assumptions. The replica uses a basic responsive layout (columns stack on narrow screens) as a build choice, recorded as a difference in the diff report.

## §11 WHAT DOES NOT EXIST

- No loader / preloader (not on the site).
- No separate pricing page (/pricing redirects to /pro).
- No price comparison matrix and no monthly/yearly toggle.
- No free plan/trial apart from free exploration.
- No standalone /about, /blog, /contact, /careers pages — all show the "Wups!" page.
- No contact or newsletter form; no email field visible in the page structure for "Subscribe".
- No email, phone, address, or copyright line in the footer.
- No marquee, animated counter, rotating word, custom cursor, or verified hover animation.
- No video element is played; no autoplay, duration, or playback behaviour was verified.
- No pop-up or modal other than the cookie notice.
- No sign-in.

## §12 WHAT IS STILL UNCERTAIN

- Cycle and duration of the hero H1 variant rotation; the full rotation set.
- Scroll/parallax movement of the giant "Mateo Cruz Press" watermark.
- Sparkle ✦ animation; cause and movement of the blue glow in the header.
- Behaviour of "Load More", the search overlay ("Search Icon"), the "Subscribe" control, and the "? Suggest" button.
- Playback, duration, and autoplay of any video; movement inside video shots.
- Payroad checkout flow for "Get PRO"; licence-key submission for "Go PRO"; "Get MCP" checkout.
- Individual shot, app, filter, gesture, pattern, effect, element, and category pages (only the main gallery/index pages were opened).
- Footer pages "Glossary", "Mockup", "Privacy", and "Terms" (not opened).
- Mobile/tablet layout.
- Jobs video-count anomaly: the report counts 13 video players on Jobs, while 5 job cards × 3 phone video players per card = 15 — this discrepancy is unresolved; the replica shows 3 players per card, following the per-card observation.
- Shot numbers for each observed shot title (Airstay, Plasmo, DOODL) were not recorded — titles are not paired with numbers in the replica.
- The full A–Z app list on /apps was not recorded (only the examples Airstay, Acornly, Arcline Search).
- Titles of each of the 10 App Sites players and numbers for the Motion titles "Brew 01" / "Clade 04" were not recorded.
- Thumbnails reported as unavailable at screenshot time (e.g. homepage filter thumbnails, App Sites videos appearing white/empty on first paint) — the exact cause was not recorded.
- Exact hex colours and font weights: visual estimates, not values from the stylesheet.

## BUILD RULES

- Copy text VERBATIM. Do not paraphrase, summarise, change capitalisation, or change punctuation. Do not "fix" typos in the original.
- Do NOT change numbers, prices, or dates.
- Do NOT add anything: no extra section, page, text, button, form, pop-up, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or other decoration not in this specification.
- Do NOT change the interaction model. If the original shows all rows at once, do not make an accordion. If the original is scroll-pinned, do not make a clickable carousel.
- Do NOT move elements. A date that belongs to one section stays in that section, not in the footer.
- Do NOT freeze transient animation. A scramble/glitch text must end as readable normal text, matching the final state on the original site.
- If a detail is uncertain, pick the version closest to the original site, do NOT invent, and write it in §12.
- All videos are replicated as labelled panels with a play button and an honest note — NO video element in the build. Original photos are replaced with labelled placeholder panels.
- No preview file is generated.
