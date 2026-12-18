# Final Replica Prompt — Northstack Lab

- Website URL: https://northstacklab.example
- SITE TYPE: Company profile / landing page for a browser with AI (SaaS), multi-page
- Observation date: Thursday 26 Nov 2026, 09:04–09:13 +03 (Asia/Riyadh), live desktop observation (1919×998) by Agot
- Note: all hex values in this document are visual estimates, not values taken from a stylesheet.
- Single source of truth: `~/workspace/replika-website-270/inspeksi-visual-batch15-2026-11-26.md` (Northstack Lab section). If a text fetch contradicts the inspection report, THE REPORT WINS.

# ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends, able to analyze and rebuild a website so it matches the original exactly 1:1.

# GOAL

Rebuild the Northstack Lab website (https://northstacklab.example) so it is EXACTLY 1:1 with the original — appearance, text, numbers, colors, layout, components, animations, and behavior — without adding, changing, or "improving" anything.

# GROUND RULES — READ BEFORE STARTING

1. This is a replica task, not an audit. Record facts, then rebuild from those facts.
2. Work in 5 phases in order: KNOW THE SITE TYPE → OBSERVE → SPECIFY → BUILD → VERIFY. Do not build before observation is done and the specification is written.
3. Follow what EXISTS on the site. Northstack Lab is a multi-page site: homepage, Plans, For Work, Apps, Careers (on a separate domain), and a 404 page.
4. What is copied is the DESIGN + CONTENT of the site itself (text, numbers, images, structure). The replica is for learning and design reference only, not for publication as another product.

# PHASE 0 — SITE TYPE & SITEMAP

- Site type: company profile / landing page for a browser with AI.
- Multi-page site. Pages to replicate: Homepage (/), Plans (/pricing redirects to /plans), For Work (/forwork), Apps (/apps), Careers (https://northstacklab.example — separate domain; replicate as a simple page with an honest note), 404 page (/about, /blog, and /contact all return 404).
- There is NO About page — /about is a 404. There is NO Blog page — /blog is a 404. There is NO Contact page — /contact is a 404.
- "ABOUT US" in the footer points to https://northstacklab.example — a SEPARATE domain. Do NOT replicate that domain in full; in the Northstack Lab build it is an external labelled link only.
- There is no sign-in; nothing sits behind a login.
- Content is static. Video exists only on the homepage (4 `<video>` elements in the DOM, all labelled "Unable to play media." — unplayable in the observation browser). No audio, map, 3D, or embeds. No multi-language version or dark/light mode observed.

# PHASE 1 — OBSERVATION (facts recorded, verbatim)

## Loader

- NO loader was visible. On the initial load and on homepage reload, the page went straight to the hero; no loader logo, text, percentage, spinner, or progress bar was visible. Duration: not recorded.
- Note: https://northstacklab.example (the "About Us" destination) visually shows only the circular "THE BROWSER COMPANY OF NY" logo in the middle of a cream screen, although an H1 exists in the DOM; duration/cause not recorded.

## Header / navigation

- Floating white pill centered at the top.
- Logo: "Northstack Lab" (black half-circle icon + text).
- Nav: "What's New", "Apps", "Security" (in this exact order).
- The "Join the Waitlist" button appears as a white pill at the top right after scrolling; in the hero it is a black button.
- "Apps" links to /apps. The destinations of "What's New" (/release-notes/latest) and "Security" were NOT opened/verified — render them as non-navigating links.

## Hero (homepage)

- H1: "More than a browser. A better workday."
- Subtext: not recorded — no subtext paragraph under the H1 was readable; the hero goes straight to the Northstack Lab browser window video/image. DO NOT invent a subtext.
- Hero button: "Join the Waitlist" (black button).
- Note: "Available for macOS and Windows".
- Hero video panel: 4 `<video>` elements listed in the DOM, all labelled "Unable to play media." [disabled] in the observation browser; no play button, controls, or duration visible. Visually the hero CHANGED between loads: once a yellow background with large "Northstack Lab" lettering, once a cream background with the Northstack Lab browser window — indicating the hero video/animation changes scenes. Autoplay and duration: not recorded.
- Replica: the hero is a labelled panel alternating between the two observed scenes (yellow "Northstack Lab" ↔ cream/Northstack Lab browser window) + an honest note "video could not be played in the observation browser ('Unable to play media.')". NO `<video>` tag in the build.

## Homepage sections, in order

1. Hero/video (see above).
2. "Northstack Lab reads. Northstack Lab writes. Northstack Lab does. Northstack Lab finds. Northstack Lab builds." + "Every tab, every app, every file — Northstack Lab sees the whole picture." + button "Learn more".
3. "Built for" + "the way you work" (doubled text, one of them reading "Built for the way you work") + "Every app in one place" + numbered cards: "01 Start your day with the Morning Brief", "02 One prompt, every answer", "03 Your work, in context", "04 Tasks, handled", "05 Decisions, made" (each with a description, e.g. "A Morning Brief isn't just a summary — it's the start of your day." — the other card descriptions were not fully observed; write what was observed + "not recorded" for the rest, DO NOT invent).
4. "Privacy first with you in control" + "Northstack Lab keeps your data yours. Everywhere, all the time." + "Your data stays yours", "Your work stays yours", "Your conversations stay yours", button "Learn more".
5. Closing: "Ready for better days at work?" + "Download Northstack Lab to start your better days at work." + "Join the Waitlist" + "Available for macOS and Windows".
6. Footer.

## Footer (all northstacklab.example pages)

- 4 columns:
  - "PRODUCT": "FOR WORK", "RELEASE NOTES", "CHANGELOG", "WINDOWS"
  - "RESOURCES": "HELP", "STATUS", "PRIVACY", "TERMS OF USE", "SECURITY", "TRUST CENTER"
  - "COMPANY": "ABOUT US", "CAREERS", "NEWSLETTER", "EARLY BIRDS PROGRAM"
  - "CONNECT": "X", "LINKEDIN", "INSTAGRAM"
  - Plus the circular logo "THE BROWSER COMPANY OF NY".
- Address, email, phone: not recorded (none in the footer).
- Copyright: "COPYRIGHT ©2026" and "DESIGNED AND BUILT BY THE BROWSER COMPANY OF NEW YORK".
- "FOR WORK" links to /forwork; "CAREERS" links to the Careers page; "ABOUT US" is an external link to https://northstacklab.example All other footer links were not opened — render them as non-navigating links.

## Plans (/plans)

- Page title: "Northstack Lab Browser | Plans". H1: "A better workday is waiting".
- Three cards:
  - "Better Browser" — "A better browser, without the AI." — "Free" (features: "Profiles and tab groups", "Split-view and picture-in-picture video", "Built-in ad and tracking blocker", "Cross-device sync").
  - "Better Answers" — "MOST POPULAR" — "Start every day briefed, with Northstack Lab ready to work for you." — "$10/month" ("Get the Morning Brief for a daily edition of everything you may missed" [sic — write exactly as on the page], "Ask Northstack Lab to find, summarize, draft, or build what you need", "Connect your tools in one place so Northstack Lab can work across all of them", "Keep your data yours with security at the core of how Northstack Lab works").
  - "Better Days" — "Put Northstack Lab to work on every project, every day, all day long." — "$100/month" ("Everything in Better Answers", "20x more asks for enough chats, tasks, reports and decks for Northstack Lab to work alongside you all day").
- Each card has a "Join the Waitlist" button.
- Below the cards: "Want Northstack Lab to do more? Add credits to any plan, any time." / "USAGE LIMITS APPLY" / link "GET IN TOUCH" / "TO LEARN ABOUT OUR ENTERPRISE AI SECURITY AND PRIVACY FEATURES."
- FAQ: "Frequently asked questions", categories "PLANS & PRICING", "FREE TRIAL", "BILLING & USAGE", "AVAILABILITY OF PAID PLANS", example questions: "What plans does Northstack Lab offer?", "Can I change or cancel my plan?", "How does the free trial work?", "How am I charged?", "When do paid plans start?", "I'm on Windows — does this apply to me?" (answers not opened — list the questions only).
- No prices on the homepage. Prices use "$" only, no currency code.

## For Work (/forwork)

- Page title: "Northstack Lab Browser | Work". H1: "Northstack Lab is built for work". Subtext: "We're getting Northstack Lab ready for companies of all sizes."
- Northstack Lab window image (labelled placeholder panel in the replica) with tab "Work" and prompt "Is Northstack Lab Website - Figma updated to match the feedback from Jane in Slack?"
- FAQ (collapsed, "+" on the right, answers not opened): "What is Northstack Lab?", "What makes Northstack Lab better than using my old browser with ChatGPT?", "Is Northstack Lab SOC 2 compliant?", "Does Northstack Lab support enterprise MDM controls?", "Does Northstack Lab or its AI systems train on corporate data?", "Does Northstack Lab offer AI security controls?", "How is my data kept private in Northstack Lab?", "Does Northstack Lab support Single Sign On (SSO)?", "Can I import my bookmarks, extensions, profiles, tabs, passwords, and history?"
- No prices, no forms.

## Apps (/apps)

- Page title: "Apps | Northstack Lab Browser". H1: "All your apps, working together." Subtext: "Northstack Lab pulls in the right context across your apps, so you can move through your day without missing a detail." Button: "Join the Waitlist".
- "Featured apps": "Slack — Keep your team in sync", "Figma — Your designs, connected", "Notion — Your knowledge, connected", "Granola — From meeting to momentum", "Google — Less searching. More doing.", "LinkedIn — Start one step ahead".
- "Apps" list includes: "Slack", "Gmail", "Google Calendar", "Google Drive", "Notion", "Jira", "Confluence", "Amplitude", "Granola", "Loom", "GitHub", "LinkedIn", "Linear", "Figma", "Teams", "Outlook", "SharePoint", "Zoom".
- No prices.

## Careers (https://northstacklab.example — separate domain, simple replica page)

- Page title: "Careers - The Browser Company". H1: "Build the future of the Internet."
- Text: "The Browser Company of New York is a group of friendly humans working to make the internet feel more like home again. But how?" and "The web browser is one of the most important tools we use — not just on our computers, but in our lives."
- Section "Open Roles" — "Even if you don't fit the exact role that fits your qualifications, it's worth dropping your details to one of our Talent Pools. We always review folks in our Talent Pools when opening up new roles!" — the role list shows "Loading..." (no role names were measurable — replicate as an honestly labelled "Loading...").
- FAQ "Frequently Asked Questions", "Question 1: Why do web browsers still matter?" through "Question 6: What's your approach to pay, benefits, and everything in between?" (answers not opened).
- Email "hello@northstacklab.example". Footer "Copyright2026The Browser Company" (also a "COPYRIGHT 2025" group).
- The replica page carries an honest note that the original page lives on northstacklab.example.

## 404 page (/about, /blog, /contact)

- Page title: "Northstack Lab Browser | Page Not Found", H1: "404", text: "This page could not be found.", button: "Go back home".
- No blog link in the header/footer. No contact link in the header/footer.

## Video / cookie banner / pop-up / modal / form

- Homepage: 4 `<video>` elements in the DOM, all "Unable to play media." [disabled]; no play button, controls, or duration visible. Plans, For Work, and Apps pages: NO `<video>` element found.
- NO cookie banner, pop-up, or modal was visible on the homepage, Plans, For Work, Apps, Careers, or the 404 page.
- NO form with fields was visible on any northstacklab.example page opened (only "Join the Waitlist" links/buttons, with no name/email fields). On the Careers page (northstacklab.example) there are only a "Talent Pools." link and the email "hello@northstacklab.example"; form fields were not recorded.

# PHASE 2 — SPECIFICATION

The full specification is in `replika-dia-spesifikasi.md` (§1 IDENTITAS through §12 YANG BELUM PASTI), written in the standard v2 format. Build ONLY from that specification.

## Colors (visual estimates)

- Main background: cream / off-white `#F5F1E8` (visual estimate) — cream page background and second hero scene.
- First hero scene background: yellow `#F5D90A` (visual estimate) with large "Northstack Lab" lettering.
- Main text: near-black `#111111` (visual estimate).
- Secondary text: dark gray `#555555` (visual estimate).
- Header pill / cards: white `#FFFFFF` (visual estimate).
- Primary button: black `#111111` background with white text (visual estimate).
- Dividers: light gray `#E5E0D5` (visual estimate).
- Logo "Northstack Lab": black half-circle icon + text.

## Typography

- Display/headings: grotesque sans-serif, medium–bold (observed); exact weight not measured.
- Body: sans-serif, regular (observed). H1 large and dominant, centered in the hero; section headings large, centered or left per section.
- ALL-CAPS is used for footer labels and some section labels (e.g. "PRODUCT", "MOST POPULAR", "USAGE LIMITS APPLY") — copy exactly as on the original.
- Line-height: loose and airy (observed); exact values not measured.

## §8A Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Video hero berganti adegan (kuning "Northstack Lab" ↔ krem/jendela browser Northstack Lab) | Otomatis / pergantian adegan video | Latar hero berubah antar pemuatan: sekali latar kuning dengan huruf besar "Northstack Lab", sekali latar krem dengan jendela browser Northstack Lab | tidak tercatat | V |
| 2 | Header pil tetap terlihat saat scroll (sticky/mengambang) | Scroll | Pil putih "What's New / Apps / Security" di tengah atas dan pil "Join the Waitlist" di kanan atas tetap terlihat saat scroll | tidak tercatat | V |
| 3 | Carousel "Featured apps" (halaman Apps) | Klik "Previous featured apps" / "More featured apps" | Carousel menampilkan aplikasi unggulan: Slack, Figma, Notion, Granola, Google, LinkedIn; tombol "Previous featured apps" [disabled] saat observasi | tidak tercatat | V |
| 4 | Accordion FAQ halaman Plans | Klik pertanyaan (tanda "+" di kanan) | Semua pertanyaan collapsed; jawaban tidak dibuka | tidak tercatat | V |
| 5 | Accordion FAQ halaman For Work | Klik pertanyaan (tanda "+" di kanan) | Semua pertanyaan collapsed; jawaban tidak dibuka | tidak tercatat | V |
| 6 | Durasi / interval pergantian adegan video hero | Otomatis | Berapa lama tiap adegan tampil dan interval pergantiannya: tidak tercatat | tidak tercatat | B |
| 7 | Autoplay video hero | Load halaman | Apakah video hero autoplay dan dari adegan mana dimulai: tidak tercatat (video berlabel "Unable to play media.") | tidak tercatat | B |
| 8 | Perilaku buka/tutup accordion FAQ Plans + isi jawaban | Klik pertanyaan | Jawaban tidak dibuka; perilaku buka/tutup dan isi jawaban belum terverifikasi | tidak tercatat | B |
| 9 | Perilaku buka/tutup accordion FAQ For Work + isi jawaban | Klik pertanyaan | Jawaban tidak dibuka; perilaku buka/tutup dan isi jawaban belum terverifikasi | tidak tercatat | B |
| 10 | Perilaku klik carousel "Featured apps" | Klik "Previous featured apps" / "More featured apps" | Tombol tidak diklik; apakah daftar bergeser dan ke aplikasi mana belum terverifikasi | tidak tercatat | B |
| 11 | Animasi scroll-reveal | Scroll, saat masuk viewport | Timing kemunculan elemen saat scroll: tidak diukur atau dikonfirmasi selama observasi | tidak tercatat | B |
| 12 | Animasi hover | Hover | Animasi hover yang terukur: tidak teramati | tidak tercatat | B |
| 13 | Tujuan tautan "Join the Waitlist" | Klik "Join the Waitlist" | Tujuan tautan tidak diklik/diverifikasi | tidak tercatat | B |
| 14 | Tujuan tautan "Learn more" | Klik "Learn more" | Tujuan tautan tidak diklik/diverifikasi | tidak tercatat | B |
| 15 | Loader / preloader | — | Tidak ada loader di load awal maupun reload homepage | tidak tercatat | X |
| 16 | Elemen video yang dapat diputar (tombol play / kontrol / durasi) | — | 4 elemen video di DOM homepage semuanya berlabel "Unable to play media." [disabled]; tidak ada tombol play, kontrol, atau durasi yang terlihat | tidak tercatat | X |
| 17 | Elemen video di halaman Plans, For Work, Apps | — | Tidak ditemukan elemen video di halaman Plans, For Work, dan Apps | tidak tercatat | X |
| 18 | Cookie banner / pop-up / modal | — | Tidak ada cookie banner, pop-up, atau modal di homepage, Plans, For Work, Apps, Careers, maupun halaman 404 | tidak tercatat | X |
| 19 | Marquee | — | Tidak ada marquee yang teramati | tidak tercatat | X |
| 20 | Counter angka | — | Tidak ada counter angka yang teramati | tidak tercatat | X |
| 21 | Kata berputar di headline | — | Tidak ada kata berputar yang teramati | tidak tercatat | X |

Documented: 5 movements. Not observed: 16 movements/elements.

# PHASE 3 — BUILD 1:1 (from the specification only)

- Build the multi-page site from the specification only: `index.html` (homepage), `plans.html`, `forwork.html`, `apps.html`, `careers.html` (simple page with an honest note that the original lives on northstacklab.example), `not-found.html` (404 page for /about, /blog, /contact), `style.css`, `script.js` (EXTERNAL — do NOT inline scripts in HTML).
- COPY TEXT VERBATIM. Do not paraphrase, summarize, change capitalization or punctuation. Do not fix typos — "everything you may missed" stays exactly as on the page. Do not change numbers, prices, or dates.
- DO NOT ADD ANYTHING: no extra sections, pages, text, buttons, forms, pop-ups, cookie banners, newsletters, badges, eyebrow labels, or hero subtext (the hero has no recorded subtext — do not invent one).
- DO NOT change interaction models: FAQ questions stay folded (answers were not opened — show an honest note instead of invented answers); the "Featured apps" carousel stays click-controlled with "Previous featured apps" disabled on load; the hero is a labelled panel alternating between the two observed scenes, with the honest note that the video could not be played in the observation browser.
- DO NOT use a `<video>` tag anywhere. DO NOT write "USD" in the build (write "$" only). DO NOT generate preview images.
- "Join the Waitlist" is a link/button only, never a form. Footer links whose destinations were not opened are rendered as non-navigating links; only verified destinations are linked (For Work → forwork.html, Careers → careers.html, Apps → apps.html, "ABOUT US" → external https://northstacklab.example).
- The heading "Why use Northstack Lab?" was seen once in an early element reading but did NOT appear in the later full DOM reading — DO NOT build it; it is recorded in §12 of the specification.
- Card descriptions 02–05 in the "Built for the way you work" section were not fully observed — show "tidak tercatat" honestly instead of inventing descriptions.
- Colors/fonts are visual estimates — mark hex values as visual estimates in the specification.

# PHASE 4 — VERIFY

Compare the replica against the original page by page, scrolling top to bottom, section by section. Write the differences report (`replika-dia-laporan-beda.md`) in this format per item: No. | Page | Section | What is on the original site | What is in the replica | Fix needed | Priority (Critical/High/Medium/Low).

Order fixes from most damaging to likeness: (1) wrong architecture, typography/word-breaking, wrong interaction model; (2) missing elements and invented elements to remove; (3) paraphrased text, "fixed" typos, changed numbers; (4) small details: spacing, punctuation, date placement, link styling, overused accent color.

# HONEST LIMITATIONS (write in the verification report if they occur)

- Content behind login/paywall cannot be fully replicated — only its outward appearance.
- Live data (prices, stats, feeds) can only be a snapshot at observation time.
- Copyrighted photos cannot be copied raw for commercial use — the replica is for learning.
- Mobile/tablet behavior not observed is written as "unverified", not guessed.

# OUTPUT FILES

1. Specification: `replika-dia-spesifikasi.md`
2. Differences report: `replika-dia-laporan-beda.md`
3. This combined final prompt: `replika-dia-prompt-final.md`
4. Build: `index.html`, `plans.html`, `forwork.html`, `apps.html`, `careers.html`, `not-found.html`, `style.css`, `script.js`

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://northstacklab.example — dicek terminal 27 Nov 2026, homepage 137.592 byte, CSS 1 file, total 159.838 karakter.
- Font: ABC Oracle (sans, utama) + ABC Oracle Triple + ABC Favorit Mono (mono) + Exposure VAR + Ammer Handwriting (cursive). File woff2: `/fonts/ABCOracle-Regular.woff2` (di HTML mentah).
- Warna token: latar #f8f8f8 / #ffffff; teks #000000 / #0b0b0b; aksen biru #0358f7; aksen merah #fa3d1d; kuning #FFB005; ungu muda #e1e1fe.
- Prompt box / elemen utama: tidak ada kotak prompt/form di homepage. H1 class `absolute inset-x-24 top-[104px] text-balance text-center font-serif text-28 font-500 leading-[1.1] -tracking-4 text-true-white 800:inset-x-0 800:top-[calc(116*var(--s)+var(--pad))] 800:text-[max(28px,calc(38.793*var(--s)))]` dengan inline `style="opacity:0;transform:translateY(24px)"` (H1 mulai transparan + turun 24px, lalu page-enter); tidak ada inline `style="transition..."` di HTML mentah. 4 elemen `<video>` ada di HTML mentah (sesuai observasi browser: "Unable to play media").
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber (CSS/HTML) |
  |---|---|---|---|
  | Page enter | 0,4 dtk | cubic-bezier(.87,0,.13,1) | `animation:page-enter .4s cubic-bezier(.87,0,.13,1) both` |
  | Pulse | 1,25 dtk | cubic-bezier(.87,0,.13,1) infinite alternate | `animation:pulse 1.25s cubic-bezier(.87,0,.13,1) infinite alternate` |
  | Chroma sweep | 0,9 dtk | ease-in-out, delay 0,1 dtk, forwards | `animation:chroma-sweep .9s ease-in-out .1s forwards` |
  | Chroma expand | 0,85 dtk | ease-in-out, delay 0,6 dtk, forwards | `animation:chroma-expand-bidirectional .85s ease-in-out .6s forwards` |
  | Fade-to-black sweep | 1,2 dtk | ease-in-out, delay var(--animation-delay,.1s), forwards | `animation:fade-to-black-sweep 1.2s ease-in-out var(--animation-delay,.1s) forwards` |
  | Caret blink (app tour) | 1,1 dtk | step-end infinite | `animation:app-tour-caret-blink 1.1s step-end infinite` |
  | Spin | 1 dtk | linear infinite | `animation:spin 1s linear infinite` |
  | Transisi umum | 150–500ms (paling sering 150ms, 18×) | ease tersering (26×), cubic-bezier(.4,0,.2,1) (18×), cubic-bezier(.77,0,.175,1) (6×), cubic-bezier(.22,1,.36,1) (6×) | `transition-duration` tersering `.15s` (18×); duration class 100–1000ms; contoh `transition:transform .45s cubic-bezier(.22,1,.36,1),opacity .3s ease` |
- Layout & mobile: container max-w bervariasi (`max-w-[443px]`, `max-w-[48ch]`, `max-w-[50ch]`); H1 28px HP / `max(28px, calc(38.793*var(--s)))` mulai min-width 800px; grid `grid-cols-2`, `grid-cols-10`, `grid-cols-12`; breakpoint min-width 400 / 600 / 700 / 800 / 900 / 1000 / 1100 / 1200 / 1300 / 1400 / 1600 / 1800 px; radius tersering 1.2–4rem (pill 9999px); `prefers-reduced-motion: reduce` ada (4 aturan).
- Yang BELUM TERAMATI: durasi/interval pergantian adegan video hero, autoplay video, header pil sticky, carousel "Featured apps", accordion FAQ Plans/For Work, scroll-reveal/hover, tujuan tautan — tidak ada nilai spesifik per elemen di CSS/HTML yang diunduh; keyframes marquee (`diaMarqueeL/R`, `marqueeL/R/U/D`) ada di CSS tapi tidak ada `animation:` yang memasangkannya dengan durasi di file ini, dan marquee tidak teramati live, jadi baris §8A 19 tetap X/tidak tercatat; tidak ada `--default-transition-duration` di CSS situs ini.
