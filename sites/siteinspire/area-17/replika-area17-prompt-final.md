# Final Replica Prompt 1:1 — Draftline Studio

- Website URL: https://draftlinestudio.example
- SITE TYPE: Company profile / agency (brand, experience, technology) — multi-page site
- Observation date: Thursday, 26 November 2026, 09:52–09:54 UTC, live visual observation on desktop (1919×998)
- Source: `~/workspace/replika-website-270/inspeksi-visual-batch28-2026-11-26.md`, section "Draftline Studio"
- Note: hex values below are visual estimates, not values from the stylesheet.

## Role

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends, able to analyze and rebuild a website exactly 1:1.

## Goal

Rebuild the website Draftline Studio (https://draftlinestudio.example) so it is EXACTLY 1:1 with the original — look, text, numbers, colors, layout, components, animations, and behavior — without adding, changing, or "fixing" anything.

## Ground rules

- Copy text VERBATIM. Do not paraphrase, summarize, change capitalization, or change punctuation.
- Do NOT fix typos or spelling from the original site.
- Do NOT change numbers, prices, or dates.
- Do NOT add anything: no extra section, page, text, button, form, popup, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or decoration that is not in the specification.
- Do NOT change the interaction model. If the original shows all rows at once, do not make an accordion. If the original is scroll-pinned, do not make a clickable carousel.
- Do NOT change the page architecture. A multi-page site stays multi-page.
- Do NOT move elements. A date that belongs to a section stays in that section, not in the footer.
- Do NOT change font weight.
- Do NOT freeze transient animations. Scramble/glitch text must end as readable normal text.
- Do NOT replace photos carelessly. Describe the original photo in detail; if a substitute must be used, record it as a difference in the verification report.
- Do NOT "beautify" or "improve" the design. Your job is to imitate, not redesign.
- If a detail is uncertain, pick the version closest to the original site, do NOT invent, and write it under "NOT YET CERTAIN".

## §1 — Identity

- Site name: Draftline Studio
- URL: https://draftlinestudio.example
- Homepage page title: "Draftline Studio — Brand, experience, and technology transformation"
- Type: brand / experience / technology agency; no products sold, no prices anywhere
- Language: English; a "Version française" link exists (not clicked, behavior not verified)

## §2 — Sitemap

Multi-page site. Pages opened and observed live:

| Page | URL | Status |
|---|---|---|
| Home | https://draftlinestudio.example | Live |
| Capabilities | https://draftlinestudio.example | Live |
| Culture (replacement for /about) | https://draftlinestudio.example | Live |
| Contact | https://draftlinestudio.example | Live |
| Updates (replacement for /blog) | https://draftlinestudio.example | Live |
| 404 (for /blog, /careers, /latest) | https://draftlinestudio.example /careers, /latest | Site 404 |

- /pricing: does NOT exist as a page — https://draftlinestudio.example loads the homepage directly (no 404 text). Do not build a pricing table for this site.
- /about: redirects to https://draftlinestudio.example (live; title "Culture — Draftline Studio").
- /blog: 404 — URL stays https://draftlinestudio.example shows "Error", a giant "404", "The page you were looking for doesn’t exist." / "You may have mistyped the address or the page may have moved."
- /careers: the same 404. Equivalent replacement: the "Join our team" section on /contact.
- /latest: ALSO the same 404.
- /clients: NOT opened separately — do not replicate it as a page (link only, with an honest note).
- Hierarchy: Home → Clients / Capabilities / Culture / Contact / Latest (header). Footer: newsletter, LinkedIn, Instagram, Diversity, Equity & Inclusion, Privacy Policy, "© Draftline Studio", "Version française".

## §3 — Color palette (visual estimates)

- Black (hero, video panels): dark near-black background, estimated #000000–#111111
- White (main content background, text on black hero): estimated #FFFFFF
- Grey (non-highlighted client names, video panel): estimated #888888–#999999
- Dark grey (secondary text): estimated #666666
- Thin light-grey divider lines: estimated #E5E5E5
- No strong accent color observed; the site is dominated by black, white, and grey.

## §4 — Typography

- Display font: grotesque sans-serif, medium weight (observed), large for the hero H1
- Body font: sans-serif, regular, medium relative size
- Hero H1 left-aligned, multi-line
- No serif or mono font observed as a main font
- Do not guess font weights beyond what was observed (medium for display)

## §5 — General layout

- Full-width with a content container; black full-bleed hero on top
- Fixed header on top; changes color on scroll (see §8A)
- Sections stacked vertically, top to bottom
- Corner radius: small / near 0 (no large rounded corners observed)
- Thin divider lines between sections
- Original images are replaced with labeled CSS blocks (not the original photos)

## §6 — Section order per page

### Home (/)
1. Header (logo "Draftline Studio" / large "A/" top left; nav: Clients, Capabilities, Culture, Contact, Latest; "Skip to main content" link)
2. Hero — H1 + rotating client name list + "View all clients" + large video panel
3. Intro — H2 + links "See our capabilities" / "Explore our culture"
4. "Industries we serve" (H3, 12 links)
5. "Latest updates" (H3, 5 items + "More updates")
6. Closing CTA + "Get in touch" button
7. Footer
8. Cookie banner (at the bottom of every page)

### /capabilities
1. Header
2. H1 capabilities + 3 offerings (Brand, Experience, Technology) + approach principles
3. Case-study carousel "Autoplay Carousel" (11 slides)
4. Testimonial carousel (5 slides)
5. Footer + cookie banner

### /culture
1. Header
2. H1 "Culture" + tagline + principles (Craft / Impact / Soul)
3. Founding summary (Arnaud Mercier and George Eid)
4. Leadership (4 names) + team lists (Strategy / Partnerships / Design / Engineering / Production / Operations)
5. Video (6 "Pause" buttons)
6. Footer + cookie banner

### /contact
1. Header
2. H1 "Contact" + subtext + "Get in touch" button (opens the "Let’s start talking" dialog)
3. Paris and New York offices
4. "Join our team" section (careers replacement)
5. Footer + cookie banner

### /updates
1. Header
2. H1 "Latest" + list of about 44 items (only the first 5 items were recorded)
3. Footer + cookie banner

### 404 (/blog, /careers, /latest)
1. Header
2. "Error", giant "404", "The page you were looking for doesn’t exist." / "You may have mistyped the address or the page may have moved."
3. Footer + cookie banner

## §7 — Per section

### Home — Hero
- H1 (verbatim): "We partner with the world’s most influential organizations to realize their vision and achieve their greatest impact."
- No separate hero subtext.
- Rotating client name list below the H1: "Lucas Museum of Narrative Art", "Saint Laurent", "ElevenLabs", "Fondation Cartier", "Consumer Technology Association". The "Saint Laurent" highlight was seen in white while the others were grey; the highlight change timing was NOT measured.
- Button/link: "View all clients".
- Large black/grey video panel below the hero with a "Pause" button — the panel stays black/grey and static, with NO play button / progress bar / timestamp / duration visible — replicate with a labeled panel, NOT a video element.
- No other hero button is shown.

### Home — Intro
- H2 (verbatim): "We’re consultants and craftspeople. We integrate brand, experience, and technology to create lasting value for our clients."
- Links/buttons: "See our capabilities", "Explore our culture".

### Home — Industries we serve (H3)
12 links: "AI and technology", "ClimateTech and mobility", "Health and life sciences", "Fintech and finance", "Fashion and luxury", "Hospitality and travel", "E-commerce and retail", "Design and consulting", "Arts and culture", "Education and edTech", "Media and news", "Public institutions and nonprofits".

### Home — Latest updates (H3)
5 items:
1. Clients — "We launched two AI models for the Institute of Foundation Models" ("Read about our collaboration →")
2. News — "Our work for Green Climate Fund won a Lovie Award in the Sustainability & Environment category" ("Explore Green Climate Fund ↗ (opens in a new tab)")
3. News — "We were in Seattle for MCN’s annual conference, joining as a proud partner" ("Explore MCN ↗")
4. Ideas — "This is (Not) an AI Talk: On meaning, presence, and what's worth making" ("Watch the discussion →")
5. News — "The Webby Awards ranked us amongst France's top companies" ("See the ranking ↗")
- Then "More updates".

### Home — Closing CTA
- "Let’s explore how we can help you achieve your goals." + "Get in touch" button.

### Home — Footer
- "Subscribe to our newsletter →", "Linkedin", "Instagram", "Diversity, Equity & Inclusion", "Privacy Policy", "© Draftline Studio", "Version française".
- NO email address or phone number in the footer.

### /capabilities
- H1 (verbatim): "We partner with influential leaders to address today’s challenges and unlock tomorrow’s opportunities."
- 3 offerings:
  - Brand — "Elevate your brand to embody your vision, inspire belonging, and lead with purpose in a changing world": Business and brand insights; Brand strategy; Brand architecture and offering; Visual and verbal identity; Messaging strategy; Brand toolkits and rollout; example clients National Gallery of Canada, The New York Times, International Energy Agency.
  - Experience — "Accelerate growth through experiences shaped by emerging technologies and evolving customer needs": Research and analysis; Experience vision and strategy; Concepting and prototyping; Experience design; Prioritization and roadmapping; Design systems; Saint Laurent, OpenAI, ElevenLabs.
  - Technology — "Turn your infrastructure into a strategic asset that drives performance, fuels innovation, and ensures scalability": Technology strategy and architecture; Custom application development; Custom interface development; Data and systems integrations; AI integrated solutions; Analytics and optimization; Cloud-native DevOps; Accor, The Art Institute of Chicago, Getty.
- Approach principles: "Outcomes over outputs", "No black boxes or big reveals", "Challenge assumptions", "Turn uncertainty into progress".
- Carousel "Autoplay Carousel": 11 case-study slides (11 repeating titles — titles not recorded; replicate the carousel with an honest note).
- Testimonial carousel, 5 slides (names and titles recorded; quote text not recorded):
  - Mark Silver, Vice President, The New York Times
  - Sasha Suda, CEO, National Gallery of Canada
  - Jad Mouawad, Head of Communications and Digital, International Energy Agency
  - Michael Bierut, Partner, Pentagram
  - Jane F. Huber, Chief Communications Officer, Harvard Radcliffe Institute
  - Controls "Pause" / "Play" and "Previous" / "Next" — slide change timing NOT measured.
- 6 video elements reported as "Video" / "Unable to play media." [disabled], each with a "Pause" button — replicate with labeled panels, NOT video elements.

### /culture
- H1 "Culture" / "We co-create the world we want to live in through craft, impact and soul."
- Principles: "Craft — Principles over pixels", "Impact — Enhance life—don’t distract from it", "Soul — Great work comes from great lives".
- Founders: Arnaud Mercier and George Eid; applying "modernist design principles to the web" and treating "brand, experience, and technology" as one whole.
- Leadership: George Eid (Founder, CEO), Kemp Attwood (Founding Partner), Alexandre Bommelaer (Managing Director, Europe & Asia), Mark Jarecke (Managing Director, North America).
- Long team lists for Strategy / Partnerships / Design / Engineering / Production / Operations — individual team member names not recorded.
- 6 "Pause" buttons for video — all replicated as labeled panels, NOT video elements.

### /contact
- H1 "Contact" / "Let’s chat about how we can support you on your journey."
- "Get in touch" button.
- Paris office: "Europe & Asia headquarters — +33 9 78 80 65 12 — 69 Quai de Valmy, 75010 Paris".
- New York office: "The Americas headquarters — +1 646-277-7117 — 26 Dobbin St, 3rd Floor, Brooklyn, NY 11222".
- NO email address shown on the page.
- Contact form ONLY as a dialog ("Let’s start talking") opened by "Get in touch" — NOT filled in or submitted:
  - Radio Subject: "New business" (checked) / "Press inquiries" / "Everything else"
  - Link "Looking for careers?"
  - Textbox "Message" (required)
  - Button "Attach a file" ("No file chosen")
  - Textbox "Company/organization" (required)
  - Dropdown "Business headquarters location" (options: "North America", "Latin America & Caribbean", "Europe", "Middle East & Africa", "Asia-Pacific")
  - First name, Last name, Email (all required), "Phone number (optional)"
  - Checkbox "I agree to receive insights and updates from Draftline Studio"
  - Button "Send Message" (disabled when empty)
- DEFECT to replicate as-is: the email field label/placeholder is rendered literally as "__('contact.email_studio_placeholder')" — write exactly that in the build, do not "fix" it.
- "Join our team" section (careers replacement), with NO salaries:
  - Full-time — "Responsable People / People Director — Paris", "Talent Manager — New York", "Head of Business Development — Paris"
  - Freelance — "Join our Talent Community — New York", "Rejoignez notre communauté de talents — Paris"

### /updates
- H1 "Latest"; about 44 items (Clients / News / Ideas / Report), starting with the same five items as the homepage "Latest updates".
- Only the first 5 items were recorded; the rest are not recorded, do not invent them.

### 404
- "Error", giant "404", "The page you were looking for doesn’t exist." / "You may have mistyped the address or the page may have moved."

### Prices / currency
- NO money figures anywhere. No plan prices, fees, or salaries.
- Numbers shown are not money, e.g. "800 years", "150 years", "one-million subscriber platform", "22-year journey", "+33 9 78 80 65 12", "+1 646-277-7117".

### Cookie banner (at the bottom of every page, NOT clicked)
- Exact text: "We use cookies and trackers (including from third parties) to understand and optimize your browsing experience and to provide you with advertising messages based on your browsing habits and profile. You can accept or decline cookies by clicking below. For more information, you can read our Privacy Policy."
- Buttons: "Accept", "Decline"; the words "Privacy Policy" are a link.

### "Newsletter sign-up" modal (observed in the DOM only, not opened)
- First name (required), Last name (required), Email address (required), "Submit", "Thank you for subscribing".

## §8 — Components & interactions

- Header changes color on scroll (white-on-black over the black hero, black-on-white after scrolling past it)
- Hero client name list rotates / highlight changes ("Saint Laurent" highlighted in white, others grey; change timing not measured)
- Hero video panel: "Pause" button; panel static black/grey, no play / progress bar / timestamp / duration
- /capabilities case-study carousel: "Autoplay Carousel", 11 slides; the DOM marks it as autoplay, but no slide change was measured in time
- /capabilities testimonial carousel: 5 slides, "Pause" / "Play" and "Previous" / "Next" controls
- Video panels on /capabilities (6) and /culture (6): each with a "Pause" button; /capabilities status "Video" / "Unable to play media." [disabled]
- Contact dialog "Let’s start talking": opened by "Get in touch"; form not filled in or submitted
- "Newsletter sign-up" modal: observed in the DOM only, not opened
- Cookie banner: "Accept" / "Decline" — NOT clicked
- NO loader
- NO marquee, animated counter, or other visibly moving element
- "Skip to main content" link exists in the header

## §8A — TABEL GERAKAN ANIMASI

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Highlight nama klien hero — nama yang ter-highlight (putih) berganti di antara 5 nama klien, nama lain abu-abu | Otomatis | Di screenshot berurutan nama yang ter-highlight adalah "Saint Laurent" sementara nama lain abu-abu; perubahan highlight sendiri tidak diukur waktunya | tidak tercatat | V |
| 2 | Perubahan warna header saat scroll — putih-di-atas-hitam di atas hero hitam, hitam-di-atas-putih setelah scroll | Scroll | Header berubah warna setelah scroll melewati hero | tidak tercatat | V |
| 3 | Panel video hero — tombol "Pause" | Klik | Tidak tercatat — tombol ada, panel tetap statis hitam/abu-abu; efek pause tidak teramati | tidak tercatat | B |
| 4 | Carousel case-study /capabilities — "Autoplay Carousel" 11 slide, ganti slide otomatis | Otomatis | Tidak tercatat — DOM menandai autoplay, tapi tidak ada perubahan slide yang diukur waktunya | 10s linear infinite (scroll-animation; var --autoplay-scroll-timing, default 10s, app.css) | B |
| 5 | Carousel testimoni /capabilities — ganti slide via "Previous" / "Next" | Klik | Tidak tercatat — kontrol ada tapi tidak diklik; pergantian slide tidak terverifikasi | tidak tercatat | B |
| 6 | Carousel testimoni /capabilities — kontrol "Pause" / "Play" | Klik | Tidak tercatat — kontrol ada tapi tidak diklik; efek pause/play tidak terverifikasi | tidak tercatat | B |
| 7 | Panel video /capabilities (6) — tombol "Pause" per panel | Klik | Tidak tercatat — tombol ada, panel dilaporkan "Video" / "Unable to play media." [disabled]; efek pause tidak terverifikasi | tidak tercatat | B |
| 8 | Panel video /culture (6) — tombol "Pause" per panel | Klik | Tidak tercatat — tombol ada; efek pause dan pemutaran tidak terverifikasi | tidak tercatat | B |
| 9 | Dialog kontak "Let’s start talking" — terbuka via "Get in touch" | Klik | Tidak tercatat — dialog hanya teramati di DOM, tidak pernah dibuka | 300ms cubic-bezier(0,0,.58,1) (opacity + transform, class .effect-hidden-fade-translate — transisi umum overlay situs, app.css) | B |
| 10 | Modal "Newsletter sign-up" — terbuka via "Subscribe to our newsletter" | Klik | Tidak tercatat — modal hanya teramati di DOM, tidak pernah dibuka | 300ms cubic-bezier(0,0,.58,1) (opacity, class .effect-hidden-fade — transisi umum overlay situs, app.css) | B |
| 11 | Cookie banner — muncul dan menutup via "Accept" / "Decline" | Load halaman / klik | Tidak tercatat — banner muncul di bawah setiap halaman, tombol tidak diklik | tidak tercatat | B |
| 12 | Daftar Updates — memuat / menampilkan sekitar 44 item | Load halaman / klik "More updates" | Tidak tercatat — hanya 5 item pertama yang tercatat; link "More updates" tidak diklik | tidak tercatat | B |
| 13 | Link "View all clients" / nav "Clients" — membuka halaman /clients | Klik | Tidak tercatat — halaman /clients tidak dibuka secara terpisah | tidak tercatat | B |
| 14 | Hover state tombol / link | Hover | Tidak tercatat — efek hover tidak diuji secara terpisah | tidak tercatat | B |
| 15 | Loader / preloader | Load halaman | Tidak ada di situs — tidak ada loading screen, spinner, atau indikator progres yang teramati di halaman mana pun | tidak tercatat | X |
| 16 | Marquee / ticker teks berjalan | Otomatis | Tidak ada di situs — tidak ada marquee atau ticker yang terlihat bergerak | tidak tercatat | X |
| 17 | Counter animasi / angka menghitung naik | Scroll | Tidak ada di situs — angka tampil statis | tidak tercatat | X |
| 18 | Animasi yang dipicu scroll (scroll-reveal) | Scroll | Tidak ada di situs — tidak ada animasi yang dipicu scroll yang teramati atau diukur waktunya | tidak tercatat | X |
| 19 | Video autoplay / pemutaran video yang terlihat bergerak | Load halaman | Tidak ada di situs — panel video tetap hitam/abu-abu dan statis di semua observasi; tidak ada gerakan autoplay, durasi, atau transkrip yang teramati | tidak tercatat | X |

Documented: 2 movement(s). Not observed: 17 movements/elements.


## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://draftlinestudio.example — dicek terminal 27 Nov 2026, homepage 195.272 byte, CSS 2 file, total 300.342 karakter (app.css 273.568 + filepond.css 26.774, library upload).
- Font: SuisseIntl (sans, var --10) + SuisseWorks; woff2 SuisseIntl-Regular-WebXL, SuisseIntl-Book-WebXL (preload di HTML).
- Warna token: #000, #fff, #fafafa, #e8e8e8, #c1c1c1, #9ca3af; aksen #007aff (library filepond).
- Prompt box / elemen utama: H1 .f-heading-01 — font SuisseIntl weight 500, font-size var(--1a): 2rem → 3.4375rem (55px) → 4.5625rem (73px), line-height 115%, letter-spacing -0.012em; container .container width calc(100% - 2*gutter), margin auto.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber (CSS/HTML) |
  | Autoplay carousel (scroll-animation) | 10s infinite | linear | app.css (var --autoplay-scroll-timing, default 10s) |
  | Overlay dialog/modal (.effect-hidden-fade / .effect-hidden-fade-translate) | 300ms | cubic-bezier(0,0,.58,1) | app.css |
  | Intro halaman / hero (.transition-page, [data-homefeatures-intro]) | 350ms | ease | app.css |
  | Spinner | 1s infinite | linear | app.css (keyframes spin) |
  | Fall / shake | 500ms (delay 125ms) / 650ms | linear | app.css (keyframes terdefinisi; pemakaian tidak ditemukan di CSS homepage) |
  | Transisi umum | 150–350ms | cubic-bezier(.4,0,.2,1) tersering (26x) | app.css |
- Layout & mobile: breakpoint min-width 600/900/1200/2000px; radius tersering 8px, 4px; H1 32px → 55px → 73px.
- Yang BELUM TERAMATI: interval rotasi highlight nama klien hero (JS); durasi perubahan warna header saat scroll; durasi pause video / kontrol carousel testimoni; durasi cookie banner; durasi video (panel statis); durasi scroll-reveal (tidak ada di CSS); keyframes fall/shake terdefinisi tapi pemakaiannya tidak ditemukan di CSS homepage. prefers-reduced-motion: reduce ada (1 aturan).
## §9 — Flows

- Contact: "Get in touch" → "Let’s start talking" dialog → fill Subject / Message / Company/organization / Business headquarters location / First name / Last name / Email / Phone number (optional) → insights checkbox → "Send Message" (disabled when empty). Form NOT filled in or submitted during observation.
- Newsletter: "Subscribe to our newsletter →" → "Newsletter sign-up" modal → First name / Last name / Email address → "Submit" → "Thank you for subscribing". Modal not opened during observation.
- Cookie: banner appears at the bottom of every page → "Accept" / "Decline" (not clicked).
- No cart/checkout (not a shop); no sign-in attempted.

## §10 — Responsive

- Desktop only observed (viewport 1919×998)
- Mobile/tablet layout not verified — do not guess

## §11 — What does NOT exist

- No loader/preloader
- No /pricing page (redirects to homepage, no 404 text)
- No live /blog, /careers, /latest pages (all 404)
- No money figures, plan prices, fees, or salaries anywhere
- No email address in the footer or on the /contact page
- No play button, progress bar, timestamp, or video duration visible
- No marquee, animated counter, or scroll-triggered animation observed
- No /clients page opened separately
- No video element visibly playing (all video panels are replicated as labeled panels, not video elements)

## §12 — Not yet certain

- Titles of the 11 case-study carousel slides on /capabilities (repeating titles, not recorded)
- Quote text of the 5 testimonial slides on /capabilities (only names and titles recorded)
- Updates items 6 through about 44 (only the first 5 items recorded)
- Individual team member names on /culture (only the 4 leadership names recorded; the long team list not recorded)
- Hero client-name highlight rotation timing and carousel slide-change timing (not measured)
- Duration and content of the videos in the hero panel, /capabilities, and /culture (no playback observed)
- Exact behavior of the "Get in touch" / "Subscribe to our newsletter" buttons and the dialog/modal contents (observed in the DOM only)
- Destinations of "View all clients", "See our capabilities", "Explore our culture", "More updates", external links (LinkedIn, Instagram, Green Climate Fund, MCN, Webby Awards), "Version française", "Diversity, Equity & Inclusion", "Privacy Policy" (not clicked)
- Mobile/tablet layout

## Build instructions

Build from this specification only. Multi-page site: index.html, capabilities.html, culture.html, contact.html, updates.html, not-found.html, plus shared style.css and script.js (external JS, no large inline script). No preview images. No `<video>` elements — video panels are labeled CSS blocks. No "USD" as a standalone word in the build. Do not invent prices, dates, numbers, or unobserved pages. Anything unverified is written as "not recorded" / honest note. Original images are replaced with labeled CSS blocks.
