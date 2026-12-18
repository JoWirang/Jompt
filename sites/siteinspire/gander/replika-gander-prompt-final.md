# Final Replica Prompt — Oakhaven Studio Nine (1:1)

- URL: https://oakhavenstudionine.example
- Site type: Creative / branding agency (company profile + work portfolio)
- Observation date: Thursday, 26 November 2026 (live visual desktop observation, viewport 1919×998, approx. 13:14–13:22 +03 / 10:14–10:22 UTC)
- Source: `inspeksi-visual-batch30-2026-11-26.md` (section "Oakhaven Studio Nine", lines 63–74)
- Note: hex values below are visual estimates from screenshots, not values from the stylesheet.

Rebuild the website https://oakhavenstudionine.example so it is EXACTLY 1:1 with the original — appearance, text, numbers, colours, layout, components, animation, and behaviour — without adding, changing, or "improving" anything. Copy text verbatim. Do not fix typos. Do not change numbers or dates. Do not add any section, page, text, button, form, pop-up, cookie banner, newsletter, badge, or decoration that is not in this specification. Photos are replaced with labelled CSS blocks (not the original photos); embedded video iframes are replaced with labelled panels (not a video element, not an iframe). There is no price anywhere on this site — do not invent one.

## §1 IDENTITY

- Site name: Oakhaven Studio Nine
- URL: https://oakhavenstudionine.example
- Site type: Award-winning creative/branding agency (not a product store).
- Homepage page title: "Oakhaven Studio Nine".
- Other observed page titles: "Oakhaven Studio Nine | Contact" (/contact), "Oakhaven Studio Nine | Careers" (/careers), "Oakhaven Studio Nine | Studio" (/studio), "Page not found" (404 page).
- Services offered: Strategy, Brand Identity, Verbal Identity, Packaging Design, Illustration, Creative Direction, Web Design, Campaigns and Brand Activations, in a three-step process: "01 Strategic Foundation", "02 Brand Metamorphosis", "03 Activation & Launch".
- Founded: 2015 (per /studio). Based in New York. Four-day week (Monday–Thursday).
- There is NO subscription plan, plan name, price, billing toggle, free plan, or trial anywhere observed — this is a branding agency, not a subscription service.
- Site language: English. No dark/light mode was observed.

## §2 SITEMAP

Multi-page site. Main pages to replicate: homepage + /work, /studio, /contact, /careers, and the site's 404 page.

| Page | URL | Reached from |
|---|---|---|
| Homepage | https://oakhavenstudionine.example | — |
| Work | https://oakhavenstudionine.example | Nav "WORK", footer "Work", homepage link "All Work" |
| Studio (About equivalent) | https://oakhavenstudionine.example | Nav "STUDIO", footer "Studio", homepage link "Our Studio →" |
| Contact | https://oakhavenstudionine.example | Nav "CONTACT", footer "Contact" |
| Careers | https://oakhavenstudionine.example | Footer "Careers" |
| Site 404 page | /pricing, /about, /blog (direct URLs, all 404) | Direct URLs (no redirect, URL unchanged) |

- Pages that do NOT exist on this site: /pricing, /about, /blog — all return the same site 404 page (browser title "Page not found").
- "Skip to content" is the first link in the DOM.
- A "•" dot marks the current page in the header nav.
- Individual work case-study pages are NOT replicated as pages (their links were not clicked during observation; their destinations are unverified).
- There is no standalone blog page; the closest equivalents are the homepage press/news carousel and /work.
- No sign-in page was observed.

## §3 COLOUR PALETTE

Visual estimates from screenshots (not stylesheet values):

| Colour | Estimated hex | Used for |
|---|---|---|
| White | #FFFFFF | Main page background |
| Pale peach | #FBE9D8 | Blank page as first painted before content fades in |
| Black | #111111 | Main text, footer (black bar) |
| Sprout green | #7A9B4A | Small green sprout at top centre when the homepage first loads |
| Grey placeholder | #CCCCCC | Grey placeholder of the Swehl thumbnail on /work (when not playing) |
| Dark green / dark forest | #1E2B22 | Dark forest illustration on the 404 page |
| Light grey | #F5F5F5 | Labelled photo-block background / neutral areas in the replica |

- No single dominant accent colour was verified from the stylesheet; the site is dominated by white/black with coloured photos and video.
- Original photos are replaced with labelled CSS blocks in the replica (not the original photos); video iframes are replaced with labelled panels (not video, not iframe).

## §4 TYPOGRAPHY

- Hero title: "Oakhaven Studio Nine" in giant letters (all capitals), bold weight (observed), above the hero video.
- Body font: clean sans-serif, regular weight for body text, medium–bold (observed) for section titles.
- Hero tagline: "We make brands take flight."; sub-text: "New York Branding & Design Studio."
- The Services heading and the press/news carousel heading are rendered as images (alt: "WHAT WE DO" and "Latest alt") — in the replica they are shown as text headings with a note to that effect.
- No font name was verified from the stylesheet; no special mono/label font was observed.

## §5 GENERAL LAYOUT

- Full-width with a content container; one-row header (logo top left, nav on the right).
- Full-width hero: giant "Oakhaven Studio Nine" letters above the video (sizzle panel), tagline below, "scroll" indicator at the bottom right.
- Multi-column Work grid on desktop (exact column count not recorded).
- Sections stacked top to bottom with vertical spacing.
- Footer: a black bar.
- Corner radius: 0 or very small (observed: minimal look).
- Shadows: no shadows observed on cards.

## §6 SECTION ORDER PER PAGE

### Homepage (https://oakhavenstudionine.example)
1. Header (logo "goose" top left; "WORK", "STUDIO", "MAKE 🌱 MEADOWS", "CONTACT"; "•" dot marks the current page)
2. Hero (H1 "Oakhaven Studio Nine" in giant letters above the video; "We make brands take flight."; "New York Branding & Design Studio."; "scroll" indicator bottom right; NO hero CTA button)
3. Intro ("Welcome to the Ganderverse. …")
4. Work Grid + "All Work" link (7 works: Stiller's Soda, Yellowbird, Celebrate Brooklyn, Graza, Swehl, Drumroll, Smallhold)
5. Services (image heading "what we do", alt "WHAT WE DO"; service list; "Our Studio →" link; service sub-list)
6. Press/news carousel (image heading, alt "Latest alt"; 9 items; prev/next buttons)
7. Meadows ("We’ve got plans for the planet.", "Follow along", "@makemeadows")
8. Footer (black bar)

### Work (/work)
1. Header (same; "•" on "WORK")
2. Filters ("All, Environmental, Food & Beverage, Arts & Community, Naming, Web Design, Wellness, Retail, Non-Profit")
3. Work client list (25 names, see §7.5)
4. Footer (same)

### Studio (/studio)
1. Header (same; "•" on "STUDIO")
2. Studio intro ("Hi, we’re Oakhaven Studio Nine", "founded in 2015", New York, four-day week)
3. Services (Strategy, Brand Identity, Verbal Identity, Packaging Design, Illustration, Creative Direction, Web Design, Campaigns, Brand Activations)
4. Three-step process ("01 Strategic Foundation", "02 Brand Metamorphosis", "03 Activation & Launch")
5. Studio awards
6. Testimonials (4 names, see §7.6)
7. Footer (same)

### Contact (/contact)
1. Header (same; "•" on "CONTACT")
2. Greeting text + email links (Project Inquiries, Careers & Internships, Press) — NO form
3. Footer (same)

### Careers (/careers)
1. Header (same)
2. "Open Positions:" — "None at this time. Please stay tuned!" + email hello@oakhavenstudionine.example
3. Footer (same)

### Site 404 page (/pricing, /about, /blog)
1. Header (same)
2. Dark forest illustration + text "It appears you have strayed from the path." + link "Return home →"
3. Footer (same)

## §7 PER SECTION

### 7.1 Header (all pages)
- Top left: logo (Oakhaven Studio Nine "goose" mark).
- Nav, in order: "WORK", "STUDIO", "MAKE 🌱 MEADOWS", "CONTACT".
- A "•" dot marks the current page.
- "Skip to content" is the first link in the DOM.
- Header behaviour on scroll: not recorded.
- The "MAKE 🌱 MEADOWS" link was not clicked during observation; its destination is unverified.

### 7.2 Hero (homepage)
- H1: "Oakhaven Studio Nine" in giant letters above the video.
- Tagline: "We make brands take flight."
- Sub-text: "New York Branding & Design Studio."
- "scroll" indicator at the bottom right.
- NO hero CTA button was visible.
- The hero video is an embedded iframe, "Oakhaven Studio Nine Sizzle Header" (autoplay; scenes changed between screenshots: a man with a hot dog, then olive oil being poured). NO play button, pause control, timeline, or duration was visible. In the replica, the hero uses a labelled panel, NOT a video element and NOT an iframe.

### 7.3 Intro (homepage)
- Verbatim text: "Welcome to the Ganderverse. We’re a team of earth-based creatives whose purpose is to unstick what’s stuck and make the ordinary extraordinary."

### 7.4 Work Grid (homepage)
- Link: "All Work" (→ /work).
- 7 works, each with a verbatim tagline:

| # | Work | Tagline |
|---|---|---|
| 1 | Stiller's Soda | "...Coming Soon." |
| 2 | Yellowbird | "Keeping hot sauce weird." |
| 3 | Celebrate Brooklyn | "A festival identity that's all about gathering." |
| 4 | Graza | "The nation’s most iconic olive oil brand." |
| 5 | Swehl | "A fresh solution for modern parenting." |
| 6 | Drumroll | "Because life without donuts is no way to live." |
| 7 | Smallhold | "Inviting fungi fanatics to take a dip." |

- The Swehl thumbnail is an embedded iframe, "GNDR_SWEHL_THUMB1" (also on /work); in the /work screenshot it appeared as a grey placeholder and did not play. In the replica, the Swehl thumbnail is a labelled panel, NOT a video and NOT an iframe.
- Individual case-study links were NOT clicked during observation; in the replica they appear as links with an honest note, not as invented pages.

### 7.5 Work (/work)
- Filters (in order): "All", "Environmental", "Food & Beverage", "Arts & Community", "Naming", "Web Design", "Wellness", "Retail", "Non-Profit".
- Work clients (in observed order): Celebrate Brooklyn, The Locavore Guide, Pursuit, Graza, Stiller's Soda, Gotham Greens, Pop Up Grocer, Toom, Folkland, OKO, Mamahuhu, Nothing, Magic Spoon, Yellowbird, Wooden Spoon Herbs, Banza, Smallhold, Coconut Bliss, Swehl, Drumroll, Cure, Immi, Happy Viking, Phil’s Finest, Behave.
- Each client's category was NOT observed; in the replica, choosing a filter other than "All" shows an honest note.

### 7.6 Services (homepage) and Studio (/studio)
- The Services heading is rendered as an image, alt: "WHAT WE DO".
- Service text: "Strategy, Identity, Packaging, Photo & Video, Web Design, Brand Activation".
- Link: "Our Studio →" (→ /studio).
- Homepage service sub-list: "Strategy" ("Research, Brand Audit, Consumer Interviews, Archetype Development, Positioning…"), "Identity", "Packaging", "Photo & Video", "Web Design", "Brand Activation".
- Services on /studio: Strategy, Brand Identity, Verbal Identity, Packaging Design, Illustration, Creative Direction, Web Design, Campaigns, Brand Activations.
- Three-step process: "01 Strategic Foundation", "02 Brand Metamorphosis", "03 Activation & Launch".
- /studio intro: "Hi, we’re Oakhaven Studio Nine", "founded in 2015", New York, four-day week.
- Studio awards: "The Dieline Awards: Best of Sustainability (2025)", "Fast Company’s Most Innovative (2024)", "D&AD: Graphite Pencil (2023)".
- Testimonials on /studio name: Andrew Benin, Co-Founder of Graza; Emily Schildt, Founder of Pop Up Grocer; Lauren Haynes, Founder of Wooden Spoon Herbs; Kevin Lee, Co-Founder of Immi. The testimonial quote texts were NOT recorded verbatim; the only money-adjacent wording in the testimonials, with no amount or currency, is: "we rocked a 9% conversion rate for our first 18 months after go-live", "we doubled our revenue", and "a multiple six figure revenue launch month".

### 7.7 Press/news carousel (homepage)
- The heading is rendered as an image, alt: "Latest alt".
- 9 items (in observed order):
1. "Green Between: A Community Garden Art Exhibition"
2. "Snaxshot Feature: Stiller's is more than a nostalgic sip"
3. "Oakhaven Studio Nine named one of the most influential design companies of 2024 by Fast Company"
4. "Awards: Yellowbird takes 1st place in The Dieline's Best in Packaging 2024"
5. "Fast Company Feature: Graza is cracking open a new way to refill its iconic bottles"
6. "Pursuit Bash 2024"
7. "Awards: Smallhold wins The Dieline's "Best of Food" award"
8. "Meadows: Companion Planting Guide"
9. "Forbes Feature: Busy Philipps Takes On A Sweet New Role As Investor And Advisor In Behave"
- Prev/next buttons exist; they were NOT clicked during observation. Auto-advance: not recorded (the carousel did not appear to change during observation).

### 7.8 Meadows (homepage)
- Text: "We’ve got plans for the planet.", "Follow along", "@makemeadows".
- The "@makemeadows" and "Make Meadows" links were NOT clicked during observation; their destinations are unverified.

### 7.9 Footer (all pages, black bar)
- In order: "Work", "Studio", "Make 🌱 Meadows", "Contact", "Careers", "@Oakhaven Studio Nine", "@makemeadows", "© Oakhaven Studio Nine 2026", "Oakhaven Studio Nine is open for biz Monday-Thursday.", "Currently, we are SLEEPING.", "124 9th St, Brooklyn, NY", "NEWSLETTER SIGN UP", "Be the first to know what we had for lunch!", "Email" field, "SAY HELLO", "Contact Us", "Careers", "Instagram".
- NO phone number is shown.
- Newsletter form in the footer (the only form on the site): heading "NEWSLETTER SIGN UP", "Be the first to know what we had for lunch!", one "Email" textbox and an unnamed arrow (→) button. The form was NOT filled in or submitted during observation; submission is unverified.

### 7.10 Contact (/contact)
- NO form — /contact has no form fields at all.
- Text: "For new business inquiries or just to say hello, drop us a line. We’re around Monday to Thursday—hit us up!"
- Email links: "Project Inquiries: hello@oakhavenstudionine.example", "Careers & Internships: hello@oakhavenstudionine.example", "Press: hello@oakhavenstudionine.example".
- Email delivery is NOT verified.

### 7.11 Careers (/careers)
- "Open Positions:" — "None at this time. Please stay tuned!"
- "Feel free to email us at hello@oakhavenstudionine.example if no current positions apply to you—we love to connect to talented and interested people. (Just please don’t send large email attachments!)"
- NO job listings and NO salary are shown.

### 7.12 Site 404 page (/pricing, /about, /blog)
- Browser title: "Page not found".
- No redirect; the URL does not change.
- Dark forest illustration; the image alt text describes "a dark forest. Eyes open one at a time to reveal the numbers "404"".
- Exact text: "It appears you have strayed from the path."
- Link: "Return home →".
- In the replica, the forest illustration is a labelled dark panel, not the original image.

### 7.13 Prices / currency
- NO price is stated anywhere observed. NO money figure was found; NO currency symbol appears in the homepage or /studio text (a search for "$" returned nothing on either).
- NO plan names, prices, billing toggles, free plans, or trials anywhere on the homepage, /studio, /work, /contact, or /careers.
- Closest equivalent: the services listed on /studio plus requesting a project quote by email on /contact — "Project Inquiries: hello@oakhavenstudionine.example".

## §8 COMPONENTS & INTERACTIONS

- Header nav: links between pages work (WORK → work.html, STUDIO → studio.html, CONTACT → contact.html); a "•" dot marks the current page.
- "Skip to content": first link in the DOM; its behaviour was not clicked during observation.
- Hero: labelled sizzle panel (replacing the "Oakhaven Studio Nine Sizzle Header" iframe); no play/pause/timeline/duration controls.
- Work Grid: work cards shown as a grid; individual case-study links appear as links with an honest note (destination unverified, not clicked).
- Press/news carousel: prev/next buttons change the displayed item in the replica (manual behaviour in the replica; the original buttons were not clicked and auto-advance is not recorded).
- /work filters: "All" shows all 25 clients; other filters show an honest note because each client's category was not observed.
- Footer newsletter form: "Email" field + arrow (→) button; submission was NOT filled in/sent during observation; in the replica, submitting shows an honest note (it sends nothing anywhere).
- NO cookie banner, consent notice, pop-up, or modal appeared on any page visited.
- NO contact form on /contact and NO sign-in form anywhere observed.
- NO video element exists in the DOM of any page visited; what exists are two embedded iframes (hero and Swehl thumbnail) — both replaced with labelled panels in the replica.
- NO loading screen, spinner, progress bar, or "loading" text was visible; on first load, pages first painted as a blank pale-peach page (homepage: only a small green sprout at top centre), then the content faded in.

## §8A TABEL ANIMASI / GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Video sizzle hero autoplay (adegan berubah) | Otomatis | Iframe "Oakhaven Studio Nine Sizzle Header" autoplay/bergerak; adegan berubah di antara screenshot (pria dengan hot dog, lalu minyak zaitun dituang) | tidak tercatat | V |
| 2 | Konten memudar masuk saat load halaman | Load halaman | Halaman pertama ter-paint sebagai halaman kosong peach pucat (homepage: hanya tunas hijau kecil di tengah atas), lalu konten memudar masuk; teramati di homepage, halaman 404, dan /studio | 800ms, delay 400ms (fadeIn, CSS) | V |
| 3 | Ilustrasi hutan 404: mata terbuka satu per satu memperlihatkan "404" | Otomatis / load | Alt text gambar mendeskripsikan mata yang terbuka satu per satu untuk memperlihatkan "404", tapi mata/angka itu tidak jelas terlihat di screenshot diam yang diambil | tidak tercatat | B |
| 4 | Auto-advance carousel press/news | Otomatis / waktu | Carousel tidak terlihat berubah selama observasi; auto-advance tidak tercatat | tidak tercatat | B |
| 5 | Carousel press/news maju manual (tombol prev/next) | Klik | Tombol prev/next ada; tidak diklik saat observasi, jadi perilaku majunya tidak teramati | tidak tercatat | B |
| 6 | Grid Work berubah / berganti | Otomatis / waktu | Grid Work tidak terlihat berubah selama observasi | tidak tercatat | B |
| 7 | Efek hover (kartu work, link, nav) | Hover | Tidak ada efek hover yang diuji atau diukur | 300ms (--transition-short, CSS) | B |
| 8 | Header sticky / menyusut saat scroll | Scroll | Perilaku header saat scroll tidak tercatat | tidak tercatat | B |
| 9 | Scroll reveal section lain | Scroll | Tidak ada efek reveal saat scroll yang terverifikasi di luar fade-in saat load (baris 2) | tidak tercatat | B |
| 10 | Loader / preloader (layar loading, spinner, progress bar, teks "loading") | Load halaman | Tidak ada loading screen, spinner, progress bar, atau teks "loading" yang terlihat | tidak tercatat | X |
| 11 | Marquee / ticker berjalan | Otomatis | Tidak ada marquee atau ticker yang teramati di halaman mana pun | tidak tercatat | X |
| 12 | Animated counter / angka menghitung naik | Scroll | Tidak ada counter atau angka beranimasi yang teramati | tidak tercatat | X |
| 13 | Kontrol video (play, pause, timeline, durasi) | Klik / tampil | Tidak ada tombol play, kontrol pause, timeline, atau durasi yang terlihat di iframe mana pun | tidak tercatat | X |
| 14 | Pemutaran thumbnail Swehl ("GNDR_SWEHL_THUMB1") | Otomatis / klik | Iframe Swehl tampil sebagai placeholder abu-abu di screenshot /work dan tidak diputar; tidak ada kontrol yang diklik | tidak tercatat | B |
| 15 | Umpan balik submit newsletter (animasi / pesan setelah kirim) | Submit form | Form newsletter tidak diisi atau dikirim saat observasi; umpan balik setelah submit tidak teramati | tidak tercatat | B |

Documented: 2 movement(s). Not observed: 13 movements/elements.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://oakhavenstudionine.example — dicek terminal 27 Nov 2026, homepage 290.927 byte, CSS 1 file, total 60.791 karakter (Next.js bdda1b9ff24c46f1.css).
- Font: Denim INK Regular + Denim INK SemiBold. Tidak ada file woff2 di HTML mentah.
- Warna token: #fff4ed (peach — latar halaman kosong saat load), #171717, #ffc29b, #ffc34f, #87a3ec, #7d7d7d, #000, #fff.
- Prompt box / elemen utama: TIDAK ADA <h1> di HTML mentah (hero "Oakhaven Studio Nine" raksasa bukan elemen h1); `body{opacity:0}` + `html.is-loaded body{animation:fadeIn .8s .4s both}` — konten memudar masuk 800ms, delay 400ms; indikator scroll: `animation:bounce .5s infinite alternate` + transition opacity .5s; accordion `.c-accordion__content` transition height .4s cubic-bezier(0,1,.8,1) .2s, opacity .4s; hover kartu work: transition transform var(--transition-short) / opacity var(--transition-short) — --transition-short: 0.3s; --animation-speed default 30s.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Fade-in load halaman (body) | 800ms, delay 400ms | (opacity saja) | next.css (fadeIn) |
  | Indikator scroll | 500ms infinite alternate | (bounce) | next.css |
  | Hover kartu work / slide proyek | 300ms | (--transition-short) | next.css |
  | Accordion | 400ms, delay 200–300ms | cubic-bezier(0,1,.8,1) | next.css |
  | Transisi opacity umum | 300ms / 500ms / 1s | (tidak tertulis) | next.css |
  | Transisi transform umum | 300ms | (tidak tertulis) | next.css |
  | Marquee teks (.c-text-marquee) | 30s default; 105s / 116s inline di HTML | linear infinite | next.css + inline style HTML |
  | Easing tersering | — | linear (3x), cubic-bezier(0,1,.8,1) (2x) | next.css |
- Layout & mobile: breakpoint max-width 600px (9x), 1024px (5x), min-width 1025px, 2300px; radius tersering 8px (16x); prefers-reduced-motion: reduce ada (1 aturan).
- Yang BELUM TERAMATI: durasi auto-advance carousel press/news (tidak ada di CSS); durasi pergantian manual carousel (tidak ada nilai spesifik di CSS); durasi scroll-reveal (fadeIn hanya untuk load halaman); durasi video iframe hero (Vimeo, bukan CSS situs). Catatan: elemen `.c-text-marquee` ADA di HTML mentah (sub-list Services, inline `--animation-speed:116s` dan `105s`) meski observasi browser tidak mencatat marquee bergerak — perlu verifikasi ulang saat observasi berikutnya, bukan keputusan sepihak di sini; baris 11 §8A dibiarkan "tidak tercatat".


## §9 FLOWS

- No form/cart/checkout flow was observed (nothing was filled, bought, or submitted).
- The only observed flow is reading navigation: homepage → /work / /studio / /contact / /careers (nav/footer links), and direct URLs → the site 404 page.
- Contact flow: NO form; contact only via email links (hello@oakhavenstudionine.example, hello@oakhavenstudionine.example, hello@oakhavenstudionine.example).
- Newsletter flow: footer form ("Email" field + arrow button) — not filled in/submitted; behaviour after submit is unverified.
- "Return home" flow: link on the 404 page (not clicked during observation).
- Carousel prev/next, case-study link, and Instagram link flows: not clicked; unverified.

## §10 RESPONSIVE

- Observation was desktop viewport only, 1919×998 (live desktop browser). Mobile/tablet layout is NOT verified — do not guess it.
- The replica uses a generic responsive layout (grid narrows on small screens) as a practical approach; the original responsive behaviour is not recorded.

## §11 WHAT DOES NOT EXIST

- No subscription plan / plan names / prices / billing toggle / free plan / trial.
- No price, fee, salary, or billing term shown anywhere observed.
- No hero CTA button.
- No phone number shown.
- No contact form on /contact.
- No sign-in form anywhere observed.
- No cookie banner, consent notice, pop-up, or modal.
- No video element in the DOM of any page visited.
- No play button, pause control, timeline, or video duration visible.
- No loading screen, spinner, progress bar, or "loading" text.
- No marquee, animated counter, or /pricing, /about, /blog pages (all three are 404).
- No standalone blog page.
- No job listings and no salary on /careers.
- No individual case-study pages replicated (their links are unverified).

## §12 WHAT IS STILL UNCERTAIN

- Mobile/tablet layout.
- Destinations of the individual work case-study links, "All Work" (other than /work), "Our Studio" (other than /studio), the carousel prev/next buttons, the newsletter submit button, "Return home", and the Instagram links (@Oakhaven Studio Nine, @makemeadows, Make Meadows) — none were clicked.
- Video playback, sound, or duration inside the iframes ("Oakhaven Studio Nine Sizzle Header", "GNDR_SWEHL_THUMB1").
- Whether the 404 forest-eyes animation really moves as the alt text describes (not clear in still screenshots).
- Whether a cookie banner appears on a different visit/region.
- Newsletter or email delivery (not filled in/sent).
- The verbatim wording of the /studio testimonial quotes (only names and roles are recorded, plus three money-adjacent phrases — see §7.6).
- Each client's category in the /work filters.
- Hex colours and font names are visual estimates, not stylesheet values.
- Any page beyond the homepage, /work, /studio, /contact, /careers, and the 404 page.
