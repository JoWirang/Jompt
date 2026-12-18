# Final Replica Prompt — Julian Weber Lab (https://julianweberlab.example)

- URL: https://julianweberlab.example
- SITE TYPE: Brand/design consultancy company profile (portfolio + services agency)
- Observation date: Thursday, 26 November 2026, 12:52–12:54 +03 (09:52–09:54 UTC), desktop viewport 1919×998
- Source: live visual observation in a browser (inspeksi-visual-batch28-2026-11-26.md, "Julian Weber Lab" section)
- Note: hex values below are visual estimates from screenshots, not values taken from a stylesheet.

## ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends, skilled at analysing and rebuilding a website to match the original exactly 1:1.

## GOAL

Rebuild the Julian Weber Lab website (https://julianweberlab.example) so it is EXACTLY 1:1 with the original — look, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "improving" anything.

## GROUND RULES

- The audit prompt is NOT the replica prompt. Record facts, then rebuild from those records.
- Work in 5 phases in order: KNOW THE SITE TYPE → OBSERVE → SPECIFY → BUILD → VERIFY. Do not build before observation is done and the specification is written.
- Follow what EXISTS on the site. This site is a multi-page agency site, not a single long landing page and not a store: there is no pricing, plan, trial, sign-in, or purchase flow anywhere.
- What is copied is the site's own DESIGN + CONTENT (text, numbers, images, structure). This replica is for learning and design reference only, not for publication as another product.
- COPY TEXT VERBATIM. Do not paraphrase, summarise, change capitalisation, or change punctuation.
- DO NOT FIX THE ORIGINAL'S TYPOS. The 404 page writes "B apologies for tysops & grammar" — keep it exactly as written, including the typo.
- DO NOT CHANGE NUMBERS. "8x Agency of the Year", "All Programs (11)", "5,275 books & a cup of coffee", "A 10-year partnership in seeing" stay exactly as observed.
- DO NOT ADD ANYTHING: no extra section, page, text, button, form, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or decoration that is not in the specification.
- DO NOT CHANGE THE INTERACTION MODEL. The Arts & Culture carousel is a click-controlled carousel (previous/next buttons); do not turn it into an auto-playing slideshow. The "Work with us" and "Careers" buttons copy an email address and show an "Email copied" tooltip; do not turn them into links or forms.
- DO NOT CHANGE THE PAGE ARCHITECTURE. Multi-page stays multi-page: home, Programs, Arts & Culture, and the site 404 page.
- DO NOT MOVE ELEMENTS. A date or number that belongs to one section stays in that section.
- DO NOT FREEZE TRANSIENT ANIMATIONS. If a text scramble/glitch animation ends as readable text, the final readable text is what is built.
- If a detail is uncertain, pick the version closest to the original, DO NOT INVENT, and record it under UNCERTAIN.

## 1. IDENTITY

- Site name: Julian Weber Lab
- URL: https://julianweberlab.example
- Site type: brand/design consultancy (agency). Not a SaaS product: no prices, plans, trials, sign-in, or purchase flow on any page visited.
- Homepage page title: "Julian Weber Lab".

## 2. SITEMAP

A multi-page site. Pages observed and to be replicated:

| Page | URL | Reached from |
|---|---|---|
| Home | / | — |
| Programs | /programs/ | Menu overlay, footer, homepage "Explore Programs" / "All Programs (11)" |
| Arts & Culture | /arts-culture/ | Menu overlay, footer, homepage "Explore" |
| Site 404 | /pricing, /blog, /careers | Direct URL (all three return the site's 404 page, no redirect) |

Verified redirects (not pages of their own):

- /about → redirects to https://julianweberlab.example ("Programs | Julian Weber Lab").
- /contact → redirects to https://julianweberlab.example ("Arts & Culture | Julian Weber Lab", H1 "Arts & Culture", "Learning to see."). Verified twice, independently and in parallel.

Pages whose titles are listed but were NOT opened (do not replicate as pages): individual case-study pages (e.g. Red Wing Shoes, Bose, Robinhood), individual program pages, collaboration pages, individual Reflection essays, and individual "Stories" pages.

## 3. COLOUR PALETTE

Visual estimates from screenshots:

- Main background: white / light warm off-white (estimate #F5F2EC) — homepage and content pages.
- Main text: near-black (estimate #111111).
- Video panel: dark (estimate #1A1A1A) with an illustration inside.
- 404 page: dark brown background (estimate #3A2A22) with light text.
- Accent: no dominant accent colour identified; the site is dominated by black-white/cream with coloured image blocks as accents.
- Award laurel badges: black text on a light background.

## 4. TYPOGRAPHY

- Display font: grotesque sans-serif, medium–bold weight for the H1 "Rewrite your worth." and the large footer heading "Case Studies".
- Body font: regular sans-serif for section text and lists.
- Large headings left-aligned. Hero H1 is one short line ("Rewrite your worth.").
- Exact font weights (light/regular/medium/bold) were not recorded from a stylesheet — the build uses a grotesque medium/bold for headings and regular for body copy, matching the visual impression.

## 5. GENERAL LAYOUT

- Full-width layout with generous side padding; content left-aligned.
- Collapsed header: one row, wordmark top-left, hamburger top-right.
- Sections stacked vertically top to bottom with large gaps between sections.
- Video panel corners rounded.
- No sidebar.

## 6. SECTION ORDER PER PAGE

### 6.1 Homepage (/)

1. Collapsed header (wordmark "Julian Weber Lab" + hamburger "open menu").
2. Hero: H1 "Rewrite your worth." (no subtext, no CTA button).
3. "8x Agency of the Year" + award laurel badges.
4. Video region (dark rounded panel, illustration of a hand holding a phone).
5. "Programs" — "Eleven ways we help brands find and command their unique premium."
6. "Case Studies" — "Design a future so irresistible, it becomes inevitable." (second video region after "Bose").
7. "Arts & Culture" — "Learning to see." (carousel).
8. Footer — large heading "Case Studies", links, buttons, newsletter, social media.

### 6.2 /programs/

1. Header (same as homepage).
2. Full list of 11 programs.
3. "Our Programs Deliver Impact" (6 items).
4. "Capabilities — Built to Move Companies Upmarket".
5. Floating collage of case-study images (some blurred).
6. Footer (same as homepage).

### 6.3 /arts-culture/

1. Header (same as homepage).
2. H1 "Arts & Culture" — "Learning to see."
3. "Collaborations", "Gatherings", "Leadership Sojourns", "Treehaus".
4. "Reflections" — "Writing on the art—and practice—of seeing differently."
5. Footer (same as homepage).

### 6.4 Site 404 page

Dark brown background, "404", page-specific text per URL, "Home" button. Three text variants were observed (see §7.5).

## 7. PER SECTION

### 7.1 Header (all pages)

- Wordmark "Julian Weber Lab" top-left.
- Hamburger top-right labelled "open menu".
- No other header links are visible until the menu is opened.

### 7.2 Menu overlay (full-screen, opened from the hamburger)

- Left: "Case Studies", "Programs", "Arts & Culture", "Work with us", "Team", "Careers", "Press".
- Right: "Stories" / "Read the latest in…" — "Resilient Futures", "Design is Enchantment", "How to Slay a Plastic Dragon", "To Be Creative, Practice", "Design Is Not What We Make", "See more".
- Bottom: newsletter "Keep up to date" / "Your email" and "X (Twitter)", "LinkedIn", "Instagram".
- Closed with Escape (observed). No explicit close button was recorded.

### 7.3 Hero (homepage)

- H1: "Rewrite your worth."
- No hero subtext paragraph and no hero CTA button.
- Below the H1: "8x Agency of the Year" with laurel badges: "AdAge 2026", "AdAge 2025", "AdAge 2024", "AdAge 2023", "D&AD 2021", "AdAge 2021", "AdAge 2020", "AdAge 2019".

### 7.4 Video regions (homepage, 2 regions)

- First region in the hero; second region inside Case Studies after "Bose".
- Both are labelled "video player" in the page structure.
- Appearance: dark rounded panel, illustration of a hand holding a phone (hero).
- NO play button, duration, controls, or visible playback were observed; the panel shows a static illustration in every screenshot and no movement was visible.
- Whether these are real video elements or autoplay was NOT verified from the visible page.
- The replica uses a labelled panel, NOT a video element.

### 7.5 "Programs" section (homepage)

- Heading: "Programs".
- Text: "Eleven ways we help brands find and command their unique premium."
- Link: "Explore Programs".
- 4 programs shown on the homepage:
  - "Brand Refresh — Stay Relevant. Stay Valuable."
  - "Reposition — Don’t Become the Best. Become the Only."
  - "Expansion — Enter New Markets with an Edge."
  - "Turnaround — Make Your Next Move Your Turning Point."
- Link: "All Programs (11)".

### 7.6 /programs/ page (all 11 programs)

1. "Brand Refresh — Stay Relevant. Stay Valuable."
2. "Reposition — Don’t Become the Best. Become the Only."
3. "Premiumization — Elevate Every Signal."
4. "Expansion — Enter New Markets with an Edge."
5. "Turnaround — Make Your Next Move Your Turning Point."
6. "Scale-Up — Go From Growing Pains to High Performance."
7. "Brand Creation — Build the Next Hottest Thing."
8. "Architecture Restructure — Greater Portfolio Value. Less Confusion."
9. "Value-Market Fit — Expand Your Value. Command Your Market."
10. "Exit (IPO/Sale) — Be Designed to Attract. Positioned to Sell."
11. "Brand Merger — Turn an Addition Into a Multiplier."

"Our Programs Deliver Impact":

- "Establish Market Distinction"
- "Create Cultural Relevance"
- "Command Premium Pricing"
- "Optimize Portfolios"
- "Accelerate Growth"
- "Open Market Opportunity"

"Capabilities — Built to Move Companies Upmarket" (intro text was summarised during observation: they partner with leaders ready to move companies upmarket, blending commercial logic with creative imagination; the verbatim English intro text was not recorded — see §12).

Floating collage of case-study images in varied sizes/positions, some of them blurred — consistent with a scroll/depth effect, but blur/positions were static in the screenshots.

### 7.7 "Case Studies" section (homepage)

- Heading: "Case Studies".
- Text: "Design a future so irresistible, it becomes inevitable."
- Link: "Explore".
- 9 clients, in this order: "Red Wing Shoes", "Target: up&up", "Bose", "Robinhood", "Arcane", "San Francisco Symphony", "Primary", "YouTube Gaming", "Cadia".
- The second video region sits after "Bose" (see §7.4).
- Individual case-study pages were not opened.

### 7.8 "Arts & Culture" section (homepage)

- Heading: "Arts & Culture".
- Text: "Learning to see."
- Link: "Explore".
- Carousel with "previous slide" / "next slide" buttons (slides were not advanced, the transition was not observed).
- 10 cards recorded: "Hope as Defiance", "Enjoy the Rays", "Resilient Futures", "Design Is Not What We Make", "Rehearsing Tomorrow", "How to Slay a Plastic Dragon", "The Imaginals", "To Be Creative, Practice", "Design is Enchantment", "From Plastic to Seaweed".

### 7.9 /arts-culture/ page

- H1: "Arts & Culture".
- Text: "Learning to see."
- Sections listed: "Collaborations", "Gatherings", "Leadership Sojourns", "Treehaus", "Reflections".
- "Reflections" — "Writing on the art—and practice—of seeing differently." — essays: "101 Design Rules", "The Rabbit and the Banjo", "Julian Weber Lab’ Masters Series", "I Hope You Stay", "Hope as Defiance".
- Non-money numbers observed in this area: "5,275 books & a cup of coffee" (Julian Weber Lab Coffeehaus), "A 10-year partnership in seeing" (David Whyte Sessions). The exact section placement of these two items was not recorded.

### 7.10 Footer (all pages)

- Large heading: "Case Studies".
- Links: "Case Studies", "Programs", "Arts & Culture".
- Buttons: "Work with us", "Team", "Careers", "Press".
- Newsletter: label "Keep up to date", required email textbox with placeholder "Your email", button "subscribe to newsletter". The form was NOT filled in or submitted during observation.
- Social media: "X (Twitter)", "LinkedIn", "Instagram".
- NO email address, phone number, or copyright line was visible anywhere in the footer.

### 7.11 "Work with us" and "Careers" buttons (copy-email)

- Clicking them opens no form or page — it copies an email address to the clipboard and briefly shows an "Email copied" tooltip.
- The address itself is not displayed in the page text, so it is not quoted here and must NOT be invented.
- Replica: the buttons show an "Email copied" tooltip without displaying any address.

### 7.12 Site 404 page (three variants)

- /pricing → site 404: dark brown background, "404", "B apologies for tysops & grammar" [sic — the site's original typo, kept as-is], "Home" button. No redirect.
- /blog → 404: "404" / "Stand by." / "Home" button, no redirect.
- /careers → 404: "404" / "Would you like a tea?" / "Home" button. No equivalent careers/jobs page was found; the "Careers" button (menu/footer) only copies an email address ("Email copied" tooltip) and opens no page. No job listings and no salaries were visible anywhere.

### 7.13 Prices / currency

- None. No money figures appear on the homepage, /programs/, /arts-culture/, or the 404 pages; a text search for "$" returned nothing on the homepage and on /programs/.
- The only numbers visible are non-money: "8x Agency of the Year", award years, "All Programs (11)", "5,275 books & a cup of coffee" (Julian Weber Lab Coffeehaus), "A 10-year partnership in seeing" (David Whyte Sessions).
- No currency is displayed anywhere.

### 7.14 Loader / preloader

- None observed. The homepage, /programs/, /arts-culture/, and 404 pages rendered directly on load with no loading screen, spinner, or progress text visible. Duration: not applicable / not recorded.

### 7.15 Cookie banner / pop-up / modal / form

- No cookie/consent banner appeared on any page visited, and no cookie button was clicked. No pop-up appeared.
- The only overlay seen is the full-screen navigation menu (opened deliberately, closed with Escape).
- The only form on the site is the footer/menu newsletter form (see §7.10), which was NOT filled in.
- There is NO contact form on /contact or on /arts-culture/: no name/message/subject fields there.

## 8. COMPONENTS & INTERACTIONS

- Full-screen menu overlay: opened from the "open menu" hamburger, closed with Escape.
- Arts & Culture carousel: "previous slide" / "next slide" buttons; slides were not advanced during observation, the transition was not observed; auto-advance was not observed.
- Floating image collage on /programs/: varied sizes/positions, some blurred; consistent with a scroll/depth effect, but blur/positions were static in the screenshots.
- Sections revealed on scroll (scroll-reveal).
- "Email copied" tooltip: appears briefly after clicking "Work with us" / "Careers".
- "Video player" regions: no play button, duration, controls, or visible playback; whether they are real video elements or autoplay was not verified.
- No marquee, animated counter, confirmed-moving hover animation, loader, or cookie banner.
- Newsletter form: one required email textbox + "subscribe to newsletter" button; submit behaviour was not verified (the form was not submitted).

### §8A

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Menu overlay full-screen terbuka saat hamburger "open menu" diklik | Klik hamburger "open menu" | Overlay full-screen tampil dengan daftar navigasi kiri, "Stories" kanan, dan newsletter + sosial media di bawah | tidak tercatat | V |
| 2 | Menu overlay full-screen tertutup dengan Escape | Tekan Escape | Overlay hilang dan halaman kembali tampil | tidak tercatat | V |
| 3 | Section terungkap saat scroll (scroll-reveal) | Scroll | Section/konten halaman muncul saat halaman di-scroll | 500ms opacity cubic-bezier(.445,.05,.55,.95) + 1000ms transform cubic-bezier(.19,1,.22,1) (gambar saat muncul); 800ms clip-path + transform cubic-bezier(.19,1,.22,1) (kartu) | V |
| 4 | Tooltip "Email copied" muncul sebentar setelah klik "Work with us" / "Careers" | Klik tombol "Work with us" / "Careers" | Tooltip "Email copied" tampil sementara, lalu hilang; tidak ada form atau halaman yang terbuka | tidak tercatat | V |
| 5 | Carousel Arts & Culture: transisi slide saat tombol "previous slide" / "next slide" diklik | Klik "previous slide" / "next slide" | Slide tidak di-advance saat observasi, jadi transisi slide itu sendiri tidak teramati | tidak tercatat | B |
| 6 | Kolase gambar case-study melayang di /programs/ (efek scroll/depth, beberapa blur) | Scroll | Blur/posisi statis di screenshot; gerakan efek scroll/depth tidak teramati | tidak tercatat | B |
| 7 | Region "video player" memutar video (hero dan Case Studies setelah "Bose") | Otomatis / load halaman | Tidak ada tombol play, durasi, kontrol, atau pemutaran yang terlihat; panel menampilkan ilustrasi statis di setiap screenshot; apakah ini elemen video sungguhan atau autoplay tidak terverifikasi | tidak tercatat | B |
| 8 | Auto-advance carousel Arts & Culture | Otomatis | Tidak teramati apakah carousel berputar sendiri | tidak tercatat | B |
| 9 | Efek hover pada tombol, kartu, dan link | Hover | Tidak diuji saat observasi | 250ms (all/color) cubic-bezier(.215,.61,.355,1) (transisi umum hover/link, CSS situs) | B |
| 10 | Pengiriman form newsletter (tombol "subscribe to newsletter") | Klik "subscribe to newsletter" | Form tidak diisi/dikirim saat observasi; perilaku submit tidak terverifikasi | tidak tercatat | B |
| 11 | Perubahan header saat scroll | Scroll | Tidak tercatat apakah header berubah (menyusut/hilang/sticky) saat scroll | tidak tercatat | B |
| 12 | Loader / preloader | Load halaman | Tidak ada di situs | tidak tercatat | X |
| 13 | Cookie banner / consent banner | Load halaman | Tidak ada di situs | tidak tercatat | X |
| 14 | Marquee / ticker berjalan | Otomatis | Tidak ada marquee yang teramati di situs | tidak tercatat | X |
| 15 | Animated counter / count-up angka | Scroll / masuk viewport | Tidak ada counter animasi yang teramati; angka tampil statis | tidak tercatat | X |
| 16 | Pop-up / modal selain menu navigasi | Otomatis / load halaman | Tidak ada pop-up atau modal lain yang muncul di halaman mana pun | tidak tercatat | X |

Documented: 4 movement(s). Not observed: 12 movements/elements.


## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://julianweberlab.example — dicek terminal 27 Nov 2026, homepage 183.074 byte, CSS 8 file, total 62.342 karakter (entry.DdWfn7dd.css 46.073, Stories 5.830, List 4.248, Card 2.087, MuxVideoPlayer 1.841, Close 1.112, HeadGroup 961, AppCarousel 183) + 1 blok <style> inline, 71.407 karakter.
- Font: "Julian Weber Lab Portrait Text Web" (serif, H1) + "Julian Weber Lab Graphik Web" (sans); woff2 /fonts/graphik-400.woff2, /fonts/portrait-text-400.woff2.
- Warna token: latar #f8f8f7, #fff, #000, aksen #ff7600, #140700, #514c49.
- Prompt box / elemen utama: H1 .head__title — font 400 var(--font-size-xl) var(--font-family-primary): 2.3rem <768px, 3rem → 3.625rem → 4.5rem desktop, line-height 1; entrance opacity 1s ease + transform 2s cubic-bezier(.19,1,.22,1), delay .07s/.1s, awal opacity 0 translateY(8rem); container max-width 1244px.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber (CSS/HTML) |
  | Reveal gambar (opacity / transform) | 500ms / 1000ms | cubic-bezier(.445,.05,.55,.95) / cubic-bezier(.19,1,.22,1) | entry CSS |
  | Reveal kartu (clip-path / transform / opacity) | 800ms / 800ms / 250ms | cubic-bezier(.19,1,.22,1) / cubic-bezier(.445,.05,.55,.95) | entry CSS |
  | Hover umum (all / color) | 250ms | cubic-bezier(.215,.61,.355,1) | entry CSS |
  | Panah (arrowA / arrowB / arrowExpandA / arrowExpandB) | 800ms / 500ms | var(--ease-out-cubic) = cubic-bezier(.215,.61,.355,1) | entry CSS |
  | Shake | 200ms | — | entry CSS |
  | Transisi halaman (newPage / oldPage) | var(--view-transition-duration) — nilainya tidak ditemukan di CSS yang diunduh | cubic-bezier(.5,.3,0,1) | entry CSS |
  | Easing tersering | — | cubic-bezier(.19,1,.22,1) (--ease-out-expo), cubic-bezier(.215,.61,.355,1) (--ease-out-cubic) | entry CSS |
- Layout & mobile: container max-width 1244px; H1 2.3rem HP / 3–4.5rem desktop; breakpoint width >=768px / >=960px / >=494px; radius tersering 1rem, 6rem, 10rem.
- Yang BELUM TERAMATI: durasi buka/tutup menu overlay; transisi slide carousel Arts & Culture (carousel memakai scroll-snap, tanpa durasi transisi di CSS); durasi tooltip "Email copied"; durasi video player (Mux player, tanpa durasi animasi di CSS); auto-advance carousel; nilai var(--view-transition-duration). Tidak ada aturan prefers-reduced-motion di CSS.
## 9. FLOWS

- Menu flow: click the "open menu" hamburger → full-screen overlay appears → pick a navigation link / "Stories" item / newsletter → close with Escape.
- Contact flow (form replacement): click "Work with us" or "Careers" → an email address is copied to the clipboard → an "Email copied" tooltip appears briefly. The email address is not displayed in the page text.
- Newsletter flow: fill the required email textbox (placeholder "Your email") → click "subscribe to newsletter". The form was not filled in or submitted during observation.
- Carousel flow: click "previous slide" / "next slide" in the Arts & Culture section. Slides were not advanced during observation.
- No purchase, sign-in, or checkout flow (none exists on the site).

## 10. RESPONSIVE

- Only the desktop viewport (1919×998) was observed. Mobile/tablet layout was not verified — do not guess; the build uses a simple responsive layout (columns shrink, navigation wraps) with a note that the original mobile behaviour was not recorded.

## 11. WHAT DOES NOT EXIST

- No prices, plans, billing toggle, free plan, or trial anywhere.
- No equivalent pricing page (the closest equivalent is /programs/).
- No loader / preloader.
- No cookie banner / consent banner.
- No pop-up.
- No contact form anywhere (no name/message/subject fields on /contact or /arts-culture/).
- No CTA button in the hero (no hero subtext and no hero button).
- No email address, phone number, or copyright line in the footer.
- No careers/jobs page (the "Careers" button only copies an email address).
- No verified video element (the two "video player" regions were not confirmed to be real video elements or autoplay).
- No marquee, animated counter, or moving video was observed.

## 12. UNCERTAIN

- Whether the two "video player" regions on the homepage are real video elements or autoplay (no play button, duration, controls, or visible movement).
- Individual case-study, program, collaboration, Reflection essay, and "Stories" pages (titles listed, pages not opened).
- The "Team" and "Press" buttons (behaviour not verified).
- The "Explore" / "Explore Programs" / "All Programs (11)" links (exact destinations not clicked; assumed to lead to the related pages).
- The carousel previous/next buttons (slides not advanced; transition not observed).
- The newsletter subscribe button (form not submitted).
- The X (Twitter) / LinkedIn / Instagram links (not clicked).
- The email address copied by "Work with us" / "Careers" (not displayed in the page text).
- Hover states.
- The verbatim English intro text of "Capabilities — Built to Move Companies Upmarket" (only a summary was recorded during observation).
- The exact section placement of "5,275 books & a cup of coffee" (Julian Weber Lab Coffeehaus) and "A 10-year partnership in seeing" (David Whyte Sessions).
- Mobile/tablet layout (only the desktop viewport was observed).
- Exact hex colours (all hex values in §3 are visual estimates).
- Any page beyond those listed in §2.

## BUILD

Build the site from this specification only. Files: index.html, style.css, script.js (external JavaScript, no large inline script), programs.html, arts-culture.html, not-found.html. Original images are replaced with labelled CSS blocks (not the original photos). No video element in the build. No preview images are generated.
