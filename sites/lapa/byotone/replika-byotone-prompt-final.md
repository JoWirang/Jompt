# Final Replica Prompt — Alder Systems 36 (1:1)

- Website: https://aldersystems36.example
- Site type: Multi-page company profile / landing page — live somatic sound sessions for nervous-system regulation
- Observation date: Thursday, 26 November 2026, 08:19–08:32 UTC (11:19–11:32 +03), desktop, viewport 1919×998, live visual observation in a browser
- Source of truth: `~/workspace/replika-website-270/inspeksi-visual-batch22-2026-11-26.md`, section "## Alder Systems 36" — visual observation wins over any text fetch
- Guide: `~/workspace/replika-website/prompt-umum-replika-1-1.md` (replica guide v2)
- Note: hex values are visual estimates, not stylesheet values. All prices are shown with "$" only — no currency code or name is displayed on the site. Anything not verified live is written as "tidak tercatat" / "not recorded".

## ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends, able to analyse and rebuild a website exactly 1:1.

## GOAL

Rebuild Alder Systems 36 (https://aldersystems36.example) so it is EXACTLY 1:1 with the original — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "improving" anything.

## HARD RULES

- Copy text VERBATIM. Do not paraphrase, shorten, change capitalisation, or change punctuation. Text that is all-caps stays all-caps.
- Do NOT "fix" typos or spelling from the original.
- Do NOT change numbers, prices, or dates. "$39" stays "$39".
- Do NOT add anything: no extra section, page, text, button, form, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or decoration that is not in the specification.
- Do NOT change the interaction model. If the original shows all rows at once, do not make it an accordion. If the original is scroll-pinned, do not make it a clickable carousel.
- Do NOT change the page architecture. A multi-page site stays multi-page.
- Do NOT move elements. A date that belongs to a section stays in that section, not in the footer.
- Do NOT change font weight. If the original is medium, do not make it extra-bold.
- Do NOT freeze transient animations. Scramble/glitch text must end as readable normal text.
- Do NOT invent prices, dates, numbers, or pages that were not observed; write "tidak tercatat" / "not recorded" for anything unverified.
- 0 preview files (do NOT generate images).
- 0 `<video>` elements in the build — the one video on /sessions becomes a labelled panel.
- 0 standalone currency code in the build — prices use "$" only, exactly as shown on the site.
- No cookie banner (the site uses no cookies: "The Site uses no cookies.").

## 1. IDENTITY

- Site name: Alder Systems 36 (written "Alder Systems 36" in the logo/header)
- URL: https://aldersystems36.example
- Homepage title: "Nervous-system regulation through live sound · Alder Systems 36"
- Site type: Multi-page company profile / landing page for live somatic sound sessions played live on modular synthesisers.
- Observation date: 26 November 2026.

## 2. SITEMAP

A MULTI-PAGE site. Main pages to rebuild: homepage + /sessions, /about, /contact, /newsletter, /terms, /privacy, and the 404 page.

| Page | URL | Reached from |
|---|---|---|
| Homepage | https://aldersystems36.example | Logo / main page |
| Sessions | https://aldersystems36.example | Header ("SESSIONS"), hero ("BOOK A SESSION") |
| About | https://aldersystems36.example | Header ("ABOUT") |
| Contact | https://aldersystems36.example | Header ("CONTACT"), homepage §H |
| Newsletter | https://aldersystems36.example | Footer ("NEWSLETTER") |
| Terms | https://aldersystems36.example | Footer ("TERMS") |
| Privacy | https://aldersystems36.example | Footer ("PRIVACY") |
| Pricing | https://aldersystems36.example | — (no link observed; direct URL = 404) |
| Blog | https://aldersystems36.example | — (no link observed; direct URL = 404) |
| Careers | https://aldersystems36.example | — (no link observed; direct URL = 404) |
| 404 page | (any missing URL, e.g. /pricing, /blog, /careers) | — |

Behind sign-in: the "LOG IN" button on /sessions and the session platform at aldersystems36.example — contents not recorded (not opened, no sign-in during observation).

## 3. COLOUR PALETTE

Visual estimates from screenshots (not stylesheet values):

- Main background: dark, near-black / dark charcoal — used on the homepage, the 404 page, and the contact section.
- Loader and entry gate background: dark (dark screen).
- Main text: white / pale white on the dark background.
- Secondary text: light grey / dimmed white.
- Accent: green — used on the large round voice-message button in §H / Contact (large round green button).
- Other accent colours: not recorded precisely.
- Dividers: thin, dimmed white on the dark background.

## 4. TYPOGRAPHY

- Display / large headings: grotesque sans-serif, all-caps for H1 and section titles, medium weight (observed) — do not guess extra-bold.
- Body text: sans-serif, regular, relatively smaller than headings, left-aligned (observed).
- Mono/label font: small all-caps labels for section markers (A–H, "CONCEPT", "BENEFITS", etc.) and the bottom readout ("ALPHA • 8.0 HZ").
- Alignment: hero and section titles left-aligned (observed); entry gate and loader centred.
- Exact line-height / sizes: not recorded (not measured from the stylesheet).

## 5. GENERAL LAYOUT

- Full-bleed with a dark background; content inside a container with side padding.
- Homepage is a sequence of sections A–H with section-snap scrolling.
- Persistent header at the top; persistent bottom bar at the bottom on every page.
- Corner radius: the voice-message button is round (a full circle); other buttons are square / small radius (exact value not recorded).
- Shadows: not recorded precisely.
- Thin dividers between areas (exact value not recorded).

## 6. SECTION ORDER PER PAGE

### Homepage (https://aldersystems36.example)
Loader → Entry gate → A Intro (hero) → B CONCEPT → C BENEFITS / "WHAT TO EXPECT" → D SCIENCE → E TESTIMONIALS → F SERVICES → G FAQ → H CONTACT → Footer + persistent bottom bar.

### Sessions (/sessions)
Header → H1 "SESSIONS PLAYED LIVE, FOR YOU" → buttons "START WITH INTRO $39" / "PREVIEW" / "SCHEDULE" / "LOG IN" → feature list → "UPCOMING SCHEDULE" → online group pack matrix → private 1-on-1 → gift (repeating strip) → panel "Preview of a live session…" → FAQ (11 questions) → Footer + persistent bottom bar.

### About (/about)
Header → H1 "ABOUT" → opening text → founder "JEAN MARC VIRARD, CREATOR OF Alder Systems 36" → "FROM A COURTYARD" (H2) → "OUR CURRENT JOURNEY" (H2) → Footer + persistent bottom bar.

### Contact (/contact)
Header → H1 "REACH OUT" → voice-message text (same as homepage §H) → round voice-message control → Footer + persistent bottom bar. NO text form.

### Newsletter (/newsletter)
Header → "STAY IN THE LOOP" → intro text → field "Your name" (required) → field "Your email address" (required) → button "SIGN UP" → Footer + persistent bottom bar.

### Terms (/terms)
Header → Terms text (including "LAST UPDATED: NOVEMBER 25TH, 2026") → Footer + persistent bottom bar.

### Privacy (/privacy)
Header → Privacy text (including "LAST UPDATED: OCTOBER 29TH, 2026") → Footer + persistent bottom bar.

### 404 page
Header → H1 "NOTHING RESONATES HERE" → "You landed on a page with a lost frequency." → Footer + persistent bottom bar. Page title: "404 error · Alder Systems 36".

## 7. PER SECTION

### 7.1 Loader (homepage only)

- Dark screen with the logo "Alder Systems 36", a "progressbar" (shown at 50 in the page view) and the text "loading experience".
- Total duration not recorded (not measured).
- No loader was observed when opening /sessions, /about, /contact, /newsletter, /terms, /privacy, or the 404 page directly.
- After the loader it changes to the entry gate.

### 7.2 Entry gate (first load of the homepage, full screen)

- "Alder Systems 36"
- "EXPERIENCE A NEW AUDIO JOURNEY"
- "We recommend enabling sound for the full experience. Headphones are not required, but they help."
- Buttons: "ENTER WITH SOUND" and "ENTER QUIETLY" (only the second was clicked during observation; the first was not clicked, its behaviour is not recorded).
- Entering via "ENTER QUIETLY" produced no sound.

### 7.3 Header / navigation (all pages)

- Logo on the left: "Alder Systems 36".
- On the right: a connected A–H section diagram — A intro, B "A regulator for your nervous system" / CONCEPT, C "What to expect" / BENEFITS, D "We are all harmonic beings" / SCIENCE, E "Real voices, real shifts" / TESTIMONIALS, F "Sound for body and space" / SERVICES, G "Questions, answered" / FAQ, H "Send us your signal" / CONTACT — plus "SESSIONS • ABOUT • CONTACT".
- The header diagram highlights the currently active section (see §8A).

### 7.4 Persistent bottom bar (all pages)

- Left: "NEXT SESSION IN 3 DAYS".
- Right: "ALPHA • 8.0 HZ" with a "Field energy" slider at 50 and a "Play sound" button (not clicked during observation; its behaviour is not recorded).

### 7.5 Homepage — A Intro (hero)

- H1: "YOUR BODY KNOWS HOW TO REST WE HELP IT REMEMBER"
- Subtext: "LIVE SESSIONS, PLAYED BY HAND" and "A sound bath, rebuilt from the nervous system up."
- Supporting line: "The body is not a machine to fix. It is a rhythm to remember."
- Buttons: "BOOK A SESSION", "START WITH INTRO $39" / "3 sessions, use within 3 weeks.", and "LISTEN" / "HOW IT WORKS".
- "LISTEN" was not clicked; its behaviour is not recorded.
- No `<video>` element on the homepage.

### 7.6 Homepage — B CONCEPT

- Label: B / CONCEPT — "A regulator for your nervous system".
- Title: "WE DON'T PLAY MUSIC TO RELAX YOU. WE TUNE THE ROOM SO YOUR BODY CAN LET GO."
- Content summary: a sound bath rebuilt as somatic sound, played live on a modular synthesiser; "We call the work somatic sound".

### 7.7 Homepage — C BENEFITS / "WHAT TO EXPECT"

- Label: C / BENEFITS — "What to expect".
- Items include: shoulders dropping, breath slowing, mind going quiet, deeper sleep.
- Statistics shown: "89% felt calmer after their first session", "98% would recommend it to a friend", "74% felt their body soften" (sample size / source: not recorded).

### 7.8 Homepage — D SCIENCE

- Label: D / SCIENCE — "We are all harmonic beings".
- Title: "SOUND WAVES BECOME BIOLOGY".
- Cites Dr. Stephen Porges (polyvagal theory), Dr. Daniel Levitin, Dr. Sara Lazar, and Dr. Andrew Huberman (summarised, not quoted in full).

### 7.9 Homepage — E TESTIMONIALS

- Label: E / TESTIMONIALS — "Real voices, real shifts".
- Title: "WHAT PEOPLE SAY" / "A REGULATOR, NOT A REMEDY".
- Four named testimonials; the names/roles were not all captured verbatim — do not invent testimonial names in the replica (write the attribution as not fully recorded; see the difference report).

### 7.10 Homepage — F SERVICES

- Label: F / SERVICES — "Sound for body and space".
- Title: "SOUND FOR BODY AND SPACE".
- "ONLINE GROUP SESSION" ("DISCOVER YOUR SOUND $39").
- "ONLINE PRIVATE 1-ON-1" ("$29").
- "IN PERSON SESSION" ("EXPERIENCE THE ROOM $175" / "ENQUIRE").

### 7.11 Homepage — G FAQ

- Label: G / FAQ — "Questions, answered".
- Title: "QUESTIONS, ANSWERED".
- 6 questions (answers not opened — not recorded):
  1. "WHAT ACTUALLY HAPPENS IN A SESSION?"
  2. "HOW IS THIS DIFFERENT FROM A TRADITIONAL SOUND BATH?"
  3. "DO I HAVE TO MEDITATE OR DO ANYTHING AT ALL?"
  4. "HOW DOES SOUND CHANGE MY BRAIN STATE?"
  5. "IS THERE REAL SCIENCE HERE OR IS THIS WELLNESS TALK?"
  6. "IS IT LOUD?"

### 7.12 Homepage — H CONTACT

- Label: H / CONTACT — "Send us your signal".
- Title: "SEND US YOUR SIGNAL".
- Text: "Leave a voice message to share your experience, open a collaboration, or tell us what kind of atmosphere you want to create."
- Large round green voice-message button (not clicked; recording not recorded).
- A large particle ring around the voice-message circle, with floating labels "GAMMA" / "THETA".

### 7.13 Footer (all pages)

- "NEWSLETTER • TERMS PRIVACY"
- "hello@aldersystems36.example"
- "IMAGINED BY L'ÉTUDE"
- "INSTAGRAM", "LINKEDIN" (destinations not clicked; not recorded).
- No copyright line, address, or phone number was visible in the footer; no copyright year was observed (not recorded).

### 7.14 Sessions (/sessions)

- Page title: "Live online sound sessions to reset your nervous system · Alder Systems 36".
- H1: "SESSIONS PLAYED LIVE, FOR YOU".
- Text: "Our composer plays every session live on modular synthesizers, straight into your headphones. Slow and precise frequencies that your nervous system follows on its own. There is nothing to learn, nothing to get right: your body knows the way."
- Buttons: "START WITH INTRO $39" ("3 sessions, use within 3 weeks."), "PREVIEW", "SCHEDULE", "LOG IN" (not clicked; behind sign-in: not recorded).
- Feature list:
  - "READY IN SECONDS. CALM IN MINUTES."
  - "LIVE, NOT RECORDED" ("Every session happens once, at a set time, with slots for the US and Europe.")
  - "ANY HEADPHONES"
  - "A PACK, NOT A PLAN"
  - "NO APP REQUIRED" ("We email you a personal link.")
  - "YOUR OWN SPACE"
  - "PLANS CHANGE?" ("Cancel up to 2h before and the session goes back into your pack.")
- Schedule shown: "UPCOMING SCHEDULE", "November 23–29", "1 session", theme "Reset" — "Low sound that brings you back to your body.", "THERMAL ENVELOPE, WEEK 2/4: GROUNDING", "Sun, Nov. 29, 9–10pm (1h)" and "Mon, Nov. 30, 5–6am / 6pm PST (1h)", each with "BOOK SESSION"; "TIMES IN YOUR TIMEZONE (GMT+3)".
- Pack matrix — online group:
  - INTRO "$39" ("3 sessions, $13 each", "Use within 3 weeks")
  - 10-PACK "$22 /session", "$220 total" ("Use within 3 months")
  - 20-PACK "$19 /session", "$380 total" ("Use within 6 months")
  - 40-PACK "$16 /session", "$640 total" ("Use within 12 months")
  - SINGLE "$29" ("Use within 1 month")
- Online private 1-on-1: "75' SESSION $175" ("Use within 1 month"); longer private sessions: "please contact us".
- Gift: "Single session – $29", "2 sessions – $58", "3 sessions – $87", "Private session – $175", "10-pack – $220", "20-pack – $380", "40-pack – $640"; "They have 12 months to book their first session… A private session must be booked within 1 month."
- Pricing statements: "A PACK, NOT A PLAN" and "Buy sessions as you go. No subscription, no auto-renewal."
- Video panel: one video element on /sessions labelled "Preview of a live session…" (with a phone mock-up showing the session screen, readout type "ALPHA", "7.0–8.0 HZ" in the image) — not played; duration/autoplay not recorded. In the build replace it with a labelled panel (no video element).
- FAQ on this page (answers not opened — not recorded):
  - "HOW IS IT DIFFERENT FROM A SOUND BATH?"
  - "IS THE SOUND PLAYED LIVE?"
  - "IS THE MUSIC AI-GENERATED?"
  - "DO I NEED TO KNOW OR DO ANYTHING FOR A SESSION?"
  - "HOW DO ONLINE SESSIONS WORK?"
  - "DO I NEED AN ACCOUNT?"
  - "CAN I BOOK ANY SESSION?"
  - "WHAT IF I NEED TO CANCEL?"
  - "DO PACKS EXPIRE?"
  - "WHAT HAPPENS IF A SESSION GETS CANCELLED?"
  - "CAN I GET A REFUND?"

### 7.15 About (/about)

- Page title: "About Alder Systems 36: sound for the nervous system".
- H1: "ABOUT".
- Opening text: "The modern world keeps asking for more. Faster schedules, more screens, more output, a low hum of stress that never quite switches off."
- Founder: "JEAN MARC VIRARD, CREATOR OF Alder Systems 36"; "Jean Marc Virard had spent 25 years making music for film, theatre and brands…"; "Alder Systems 36 never was a business plan but a composer trying to help the people around him breathe again."
- Studio: "L'Étude".
- "THE DEEP END, a series in a hidden courtyard on Almont Drive, West Hollywood."
- H2: "FROM A COURTYARD" and "OUR CURRENT JOURNEY" ("campus decompression zones, progressive retail spaces, private pop-ups and wellness centers worldwide").
- Images: "Jean Marc Virard on machines" and a room image with the caption "DURING A LIVE SESSION" (whether that image is a video poster: not recorded).
- No prices on this page.

### 7.16 Contact (/contact)

- Page title: "Contact · Alder Systems 36".
- H1: "REACH OUT".
- The same voice-message text as homepage §H.
- NO text contact form on this page — only the round voice-message control (not clicked) and the footer email link.
- Terms states: "The Site's contact facility records an audio message in place of text fields."

### 7.17 Newsletter (/newsletter)

- Title: "STAY IN THE LOOP".
- Text: "Receive occasional notes from Alder Systems 36: announcements, events, new sessions and sound environments. No noise, just what is worth knowing."
- Two required fields: "Your name" and "Your email address".
- Button: "SIGN UP" — nothing was entered or submitted during observation.

### 7.18 Terms (/terms)

- "LAST UPDATED: NOVEMBER 25TH, 2026".
- Operator: "OUTSTANDING CONTRIBUTION TO THE MODERN MOVEMENT LLC., Los Angeles, California".
- Address: "4860 Westhaven Street, 90016, Los Angeles, California".
- "Payments are processed by Stripe and private session times are booked through Cal.com".
- "Sales are final, except that a session we cancel returns to your pack…"
- Governed by California law.
- Full Terms text beyond the headings and quotes above: not recorded.

### 7.19 Privacy (/privacy)

- "LAST UPDATED: OCTOBER 29TH, 2026".
- "The Site uses no cookies."
- "Live sessions are not recorded."
- The session platform is called "aldersystems36.example".
- Full Privacy text beyond the headings and quotes above: not recorded.

### 7.20 404 page

- Page title: "404 error · Alder Systems 36".
- H1: "NOTHING RESONATES HERE".
- Text: "You landed on a page with a lost frequency."
- Applies to /pricing, /blog, /careers, and any other missing URL.
- There is NO dedicated pricing page; no monthly/yearly toggle, free plan, or trial was observed anywhere.

## 8. COMPONENTS & INTERACTION

- Full-screen entry gate on first homepage load (two entry buttons; only "ENTER QUIETLY" was clicked).
- Homepage-only loader (logo + progressbar at 50 + "loading experience").
- Section-snap scrolling on homepage A–H.
- Header A–H diagram highlights the active section.
- Persistent bottom bar with a "Field energy" slider (50) and a "Play sound" button (not clicked).
- FAQ: questions shown as a list; answers not visible without opening (not clicked) — the exact interaction model (accordion vs all shown) is not recorded.
- Buttons "BOOK SESSION", "BUY …", "PREVIEW", "LISTEN", "LOG IN", "SCHEDULE": not clicked; behaviour not recorded.
- Voice-message recording: not clicked; not recorded.
- Newsletter "SIGN UP": not filled/submitted; not recorded.
- Instagram/LinkedIn links: destinations not clicked; not recorded.
- No carousel, rotating words, counter, or hover effect was clearly verified.
- No cookie banner, consent pop-up, or promotional modal on any page opened (consistent with "The Site uses no cookies.").

### §8A — Table of animation movements

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Latar partikel / starfield gelap, titik-titik melayang (homepage, halaman 404, section contact) | Saat halaman dimuat | Titik-titik melayang pelan di latar gelap | tidak tercatat | V |
| 2 | Cincin partikel besar di sekitar lingkaran voice-message (§H / Contact) | Saat section terlihat | Cincin partikel mengelilingi lingkaran voice-message | 2.5s linear infinite, paused (dot-orbit) | V |
| 3 | Label melayang "GAMMA" / "THETA" di sekitar lingkaran voice-message | Saat section terlihat | Label melayang di sekitar cincin partikel | 38s + 7s × n, linear infinite (float-drift) | V |
| 4 | Section-snap scrolling homepage A–H | Scroll | Scroll berhenti (snap) di tiap section A–H | tidak tercatat | V |
| 5 | Diagram header A–H menyorot section aktif | Scroll / section aktif berubah | Penanda section aktif di diagram header berubah mengikuti section yang sedang terlihat | chapter-orbit 5s linear infinite; dash-travel 0.75s linear infinite, paused; clip-path 0.6s ease | V |
| 6 | Readout bawah "ALPHA • 8.0 HZ" | Selalu tampil di bottom bar | Readout frekuensi tampil di bottom bar persisten | tidak tercatat | V |
| 7 | Strip harga gift berulang di /sessions (marquee) | Saat halaman dimuat / scroll | Strip harga gift berulang dan terbaca sebagai marquee | tidak tercatat | V |
| 8 | Loader homepage: progressbar (terlihat di 50) + teks "loading experience" | Load pertama homepage | Layar gelap dengan logo "Alder Systems 36", progressbar, lalu berganti ke entry gate | fade-out 1.2s cubic-bezier(.33, 1, .68, 1); visibility 0s 1.6s (preloader .is-leaving); durasi progressbar tidak tercatat | V |
| 9 | Transisi dismiss entry gate setelah "ENTER QUIETLY" / "ENTER WITH SOUND" | Klik tombol masuk | Gate layar penuh hilang dan homepage tampil | tidak tercatat | B |
| 10 | Umpan balik tombol "Play sound" dan slider "Field energy" (50) di bottom bar | Klik / geser (tidak diklik saat observasi) | Perilaku suara / perubahan readout tidak teramati | tidak tercatat | B |
| 11 | Accordion FAQ (homepage §G dan /sessions) — jawaban terbuka saat pertanyaan diklik | Klik pertanyaan (tidak diklik saat observasi) | Jawaban tampil / tersembunyi — model pasti tidak teramati | 0.75s cubic-bezier(.165, .84, .44, 1) (grid-template-rows + opacity) | B |
| 12 | Gerakan pemutaran panel "Preview of a live session…" di /sessions | Klik / putar (tidak diputar saat observasi) | Durasi / autoplay tidak tercatat | phone-in 1.2s cubic-bezier(.165, .84, .44, 1) delay 0.2s; shadow-in 1.75s cubic-bezier(.33, 1, .68, 1) delay 0.25s | B |
| 13 | Animasi counter pada statistik "89%", "98%", "74%" (§C) | Scroll ke section | Angka menghitung naik saat tampil — tidak ada counter yang terverifikasi | tidak tercatat | X |
| 14 | Carousel / kata berputar (rotating words) | — | Tidak ada carousel atau kata berputar yang teramati | tidak tercatat | X |

Summary §8A: Documented: 8 movement(s). Not observed: 6 movements/elements.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://aldersystems36.example — dicek terminal 27 Nov 2026, homepage 244.992 byte, CSS 16 file, total 120.089 karakter.
- Font: General Sans (Variable, 1–999 + Italic) — file `GeneralSans-Variable.DPBdqygO.woff2` / `GeneralSans-VariableItalic.DTvWdyRY.woff2`; Montiac Mono (judul, `--font-title`) — file `MontiacMono-Regular.vii2EtUY.woff2`; Space Mono (`--font-mono`) — file `SpaceMono-Regular.ByFzXDto.woff2` / `SpaceMono-Bold.BPfQ8UCS.woff2`.
- Warna token: `--color-white:#fff`; `--color-darkgray:#191a1e`; `--color-red:#e72942`; aksen default `--color-accent:var(--color-accent-green)` — hijau `#acffce`, cyan `#89eefa`, pink `#f4a2c3`, ungu `#a2a7ff`, kuning `#ffe990`; latar gelap `#000`.
- Prompt box / elemen utama: tidak ada prompt box di situs ini. Elemen utama: preloader `.preloader` (z-index 300, `transition:opacity 1.2s var(--ease-cubic), visibility 0s 1.6s`); tombol orbit `.ButtonOrbit` (`animation:dot-orbit 2.5s linear infinite paused`); label melayang `.floating-info` (offset-path, `animation:float-drift calc(38s + var(--n,1) * 7s) linear infinite`).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Label melayang GAMMA / THETA (`.floating-info`, float-drift) | 38s + 7s × n | linear, infinite | FloatingInfo.BpibyB6Y.css |
  | Cincin / dot orbit tombol bundar (ButtonOrbit, dot-orbit) | 2.5s | linear, infinite, paused | ButtonOrbit.*.css |
  | Diagram header A–H / chapters (chapter-orbit) | 5s | linear, infinite | Layout.DA8iOPL1.css |
  | Dash progres chapter (dash-travel, `--dash-duration`) | 0.75s | linear, infinite, paused | Layout.DA8iOPL1.css |
  | Progres chapter clip-path | 0.6s | ease | Layout.DA8iOPL1.css |
  | Preloader fade-out (`.preloader.is-leaving`) | opacity 1.2s; visibility 0s 1.6s | cubic-bezier(.33, 1, .68, 1) | Layout.DA8iOPL1.css |
  | Panel preview sesi — phone-in | 1.2s, delay 0.2s | cubic-bezier(.165, .84, .44, 1) | SectionsBuilder.DZPHG_8G.css |
  | Panel preview sesi — shadow-in | 1.75s, delay 0.25s | cubic-bezier(.33, 1, .68, 1) | SectionsBuilder.DZPHG_8G.css |
  | Gelombang suara (sound-wave) | 2s × var(--wave,1) | linear, infinite, paused | VoiceMessage.*.css |
  | Gelombang bar (bars-wave) | 2.5s, stagger per index | cubic-bezier(.76, 0, .24, 1), infinite | VoiceMessage.*.css |
  | Panah scroll (scroll-arrow) | 2.25s | cubic-bezier(.33, 1, .68, 1), infinite | SectionsBuilder.DZPHG_8G.css |
  | Radar (radar) | 2.4s | cubic-bezier(.33, 1, .68, 1), infinite | SectionsBuilder.DZPHG_8G.css |
  | Transisi hover umum (`--transition-hover`) | 0.2s | cubic-bezier(.165, .84, .44, 1) | Layout.DA8iOPL1.css |
  | Transisi aksen (`--transition-accent`) | 0.5s | cubic-bezier(.33, 1, .68, 1) | Layout.DA8iOPL1.css |
  | Toggle / kontrol (`--toggle`) | 0.75s | cubic-bezier(.33, 1, .68, 1) | Layout.DA8iOPL1.css |
  | Accordion (grid-template-rows + opacity) | 0.75s | cubic-bezier(.165, .84, .44, 1) | SectionsBuilder.DZPHG_8G.css |
- Layout & mobile: breakpoint `@media (width>=768px)` (138 aturan), `>=992px`, `>=1320px`, `>=550px`, `>=1200px`; `prefers-reduced-motion:no-preference` (21 aturan — animasi float-drift hanya jalan bila motion diizinkan); margin sisi `--margin-side:16px` / `clamp(16px, 3.5vh, 48px)`; judul `.title-huge` Montiac Mono `clamp(3rem, 12vw, 6rem)` (desktop `clamp(4rem, 6.5vw, 8.5rem)`), `.title-large` 2.5rem → `clamp(2.5rem, 4.5vw, 4.5rem)`; radius tersering 100%/50% (lingkaran), lalu 4px/8px; H1 tidak ada di HTML mentah (di-render JS) — ukuran H1 tidak tercatat di HTML mentah; container max-width tunggal tidak tercatat (max-width terbesar yang terukur 520px pada elemen, bukan container halaman).
- Yang BELUM TERAMATI: durasi starfield/partikel latar (canvas WebGL — tidak ada durasi CSS); durasi progressbar preloader (tidak ada di CSS); section-snap scrolling (tidak ada aturan `scroll-snap` di CSS/HTML mentah — yang ada hanya Lenis smooth-scroll, `transition-duration:1ms`); marquee strip gift (tidak ada keyframe marquee di CSS yang didownload); durasi dismiss entry gate sebagai transisi terpisah (tidak ada di CSS); durasi readout bawah "ALPHA • 8.0 HZ" sebagai teks (gelombang suara 2s/2.5s di atas tidak dipetakan ke baris readout §8A); ukuran H1 persis (teks H1 tidak ada di HTML mentah).

## 9. FLOWS

- Enter the homepage: loader → entry gate → click "ENTER QUIETLY" (used during observation) → homepage A–H.
- Book a session: hero /sessions → "BOOK A SESSION" / "START WITH INTRO $39" / "BOOK SESSION" per schedule entry — steps after the click are not recorded (not clicked).
- Contact: no text-form flow — only the round voice-message control + footer email link.
- Newsletter: fill "Your name" + "Your email address" → "SIGN UP" — submission not recorded (not filled/submitted).
- Pack cancellation: "Cancel up to 2h before and the session goes back into your pack." (text only; click flow not recorded).

## 10. RESPONSIVE

- Desktop only verified (viewport 1919×998).
- Mobile/tablet layout: not recorded (not verified — do not guess).

## 11. WHAT DOES NOT EXIST

- No pricing page (/pricing = 404).
- No blog page (/blog = 404) and no careers page (/careers = 404).
- No monthly/yearly toggle, free plan, or trial.
- No cookie banner / consent pop-up / promotional modal.
- No text contact form on /contact.
- No copyright line/year in the footer as observed.
- No carousel, rotating words, or verified counter.
- No `<video>` element on the homepage.
- No currency code or name displayed — prices use "$" only.

## 12. WHAT IS STILL UNCERTAIN

- Exact testimonial names (all four quotes were visible but not all names were captured verbatim).
- FAQ answers (homepage 6 questions; /sessions 11 questions) — not opened.
- Full Terms/Privacy text beyond the headings and quotes above.
- Anything behind "LOG IN" / the live session platform at aldersystems36.example.
- Behaviour of the "PREVIEW", "LISTEN", "Play sound" buttons, the "Field energy" slider, the "BOOK SESSION" / "BUY …" buttons, voice-message recording, and newsletter "SIGN UP".
- Behaviour of "ENTER WITH SOUND" (not clicked).
- Destinations of the Instagram/LinkedIn links.
- Any animation duration, video duration, or loader duration.
- Mobile/tablet layout.
- Image loading failures noted by the browser on some pages (logo and some photos reported unavailable/pending in the tool view, although screenshots still showed the layout).
- Other frequencies mentioned on the site: "4-8HZ" (full context not recorded) and the "7.0–8.0 HZ" readout on the session preview image.

## BUILD

Build from this specification only. Do not open the original site again to add anything beyond the specification. Build every main page with working navigation between pages. Use external CSS/JS (no large inline script). Replace the /sessions video with a labelled panel. Do not generate preview images.
