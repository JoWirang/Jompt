# FINAL REPLICA PROMPT — Cinder Press Lab

Project: 2145 templates — site #51 from daftar-270-situs-baru.md (Landbook #51).
Single source of truth: the live visual inspection report
`~/workspace/replika-website-270/inspeksi-visual-batch11-2026-11-26.md`
(Cinder Press Lab section + closing notes), observed live by Agot on Thu 26 Nov 2026,
~07:59–08:10 +03, desktop browser, Environment 1. No purchase, sign-in, or form
filling. No consent/cookie button was clicked.

Replicate https://cinderpresslab.example 1:1 as a static website (HTML + external CSS +
external JavaScript). Do NOT generate any preview images. Do NOT invent sections,
a footer, a Pricing page, or a Contact page — they were not observed.

## 1. IDENTITY

- Site name: Cinder Press Lab
- URL: https://cinderpresslab.example
- Homepage title: "Cinder Press Lab - The place for writers"
- Type: writers' submission directory — submission calls, jobs, funding,
  magazines, presses, MFA programs, membership.
- Site language: English.

## 2. SITE MAP

| Route | Title | Build as |
|---|---|---|
| `/` | Cinder Press Lab - The place for writers | `index.html` |
| `/membership` | Membership - Cinder Press Lab | `membership.html` |
| `/submission-calls` | Submission Calls for Writers — Cinder Press Lab | `submission-calls.html` |
| `/jobs` | Jobs and Pitch Calls for Writers and Editors — Cinder Press Lab | `jobs.html` |
| `/funding` | Grants, Fellowships and Residencies for Writers — Cinder Press Lab | `funding.html` |
| `/browse/magazines` | Browse Literary Magazines - Cinder Press Lab | `magazines.html` |
| `/browse/presses` | Browse Indie Presses - Cinder Press Lab | `presses.html` |
| `/mfa-partners` | MFA Programs \| Cinder Press Lab | `mfa.html` |
| `/about` | About - Cinder Press Lab | `about.html` |
| `/blog` | Blog - Cinder Press Lab | `blog.html` |
| `/pricing` | 404 — "Page not found - Cinder Press Lab" | `not-found.html` (a 404 page, NOT a Pricing page) |
| `https://cinderpresslab.example` | Cinder Press Lab Portal — Cinder Press Lab | `editor-portal.html` (separate subdomain, built as its own page) |
| Nav "Pricing" | points to `/membership` | — |
| Nav "For Editors" | points to the Cinder Press Lab Portal subdomain | — |
| Contact | NO Contact page exists | do not build one |

## 3. COLOUR PALETTE

- Main background: white.
- Main text: black / very dark grey.
- Sale banner: solid black with white text.
- Accent: the exact accent colour was not measured in the report (no hex values
  recorded); use a calm, restrained accent for buttons and highlights and note
  it as an assumption.
- Hero stat cards: light background, cards appear tilted/rotated (static tilt).

## 4. TYPOGRAPHY

- Hero H1: "THE PLACE for WRITERS" — heavy uppercase, with the word "for" in
  italic serif.
- Other page headings: bold sans-serif.
- Body: readable sans-serif.
- Exact font family names and px sizes were not recorded — use system font stacks
  (sans + serif for the italic accent).

## 5. GENERAL LAYOUT

- Header on top: "Cinder Press Lab" logo (seal illustration) on the left, nav in the
  centre/right, "Log in" and "Join" on the right.
- Nav: "Sub calls", "Jobs", "Funding", "Magazines", "Presses", "MFAs", "About",
  "Pricing", "Blog", "For Editors".
- Black sale banner directly under the header (above the hero), with a "Dismiss" (×) button.
- Homepage hero: H1, three stat cards, button "Browse opportunities →"
  (href `/browse/magazines`). NO subtext paragraph under the H1.
- NO footer was observed on any page — do NOT build a footer (see §12).
- Cookie banner appears on every page (see §7.9).

## 6. SECTION ORDER PER PAGE

### 6.1 Homepage (`/`)

1. Header (logo + nav + Log in / Join)
2. Black sale banner ("40% off Pro and Bundle" — "Dismiss" button)
3. Hero: H1 "THE PLACE for WRITERS", stat cards (100,676+ registered writers;
   404,678+ tracked submissions; 5,424 literary magazines), button
   "Browse opportunities →"
4. NO section below the hero was observed — scroll, PageDown, and End had no
   effect; the page fits in the viewport and the DOM contains only the header,
   the sale banner, and the hero.
5. NO footer was observed.

### 6.2 Membership (`/membership`)

1. Header + sale banner
2. H1 "Your writing life doesn't have to be so freaking exhausting"
3. Subtext: "Cinder Press Lab gives you the tools you need to submit, built by a team
   that's been there before."
4. "Free is forever — paid plans keep the free stuff free and unlock even more tools."
5. Billing toggle "Monthly" / "Yearly Save 20%"
6. Pricing cards: Free, Pro, Bundle ("Best value"), Inner Circle
   ("Limited – 38 spots left")
7. H2 "What upgrading gets you" + "Next cards" button (carousel control)
8. H2 "Compare every plan" + comparison table
9. Services: "Personalized Submissions List", "Private Publishing Consultation",
   Bundle add-on "Premium access ($10/mo value)"
10. Renewal note (truncated on screen): "Plans renew automatically until you
    cancel. Cancel anytime from your account — your access continues" — full
    ending: not recorded.

### 6.3 Submission Calls (`/submission-calls`)

1. Header + sale banner
2. H1 "Submission Calls", "4,356 calls"
3. "Search calls" field, "Filters" control, "Show: All", "Sort by: Last added" /
   "Deadline" / "A-Z", "Card view" / "List view"
4. Filters: "All", "Short form", "Books", "Contests"
5. Card list with "Showing 20 of 4,356 calls", "Scroll for more", and a "Loading"
   status at the end of the list (infinite-scroll sentinel)

### 6.4 Jobs (`/jobs`)

1. Header + sale banner
2. H1 "Jobs", "1,155 calls"
3. Subtext: "Paid work for writers and editors — staff jobs, internships and
   volunteer positions at magazines, presses and literary organisations, plus
   open pitch calls. Filter by employment type, setting and location, or by
   pitch topic."
4. Card list — visually each card shows a lock icon and "Upgrade to see details",
   even though the page text lists the details (see §12).

### 6.5 Funding (`/funding`)

1. Header + sale banner
2. H1 "Funding", "47 calls"
3. Subtext: "Money and time to write — grants, fellowships and residencies.
   Filter by funding type, eligibility and deadline."
4. Card list with the same lock / "Upgrade to see details" visual as Jobs.

### 6.6 Magazines (`/browse/magazines`)

1. Header + sale banner
2. H1 "Magazines", "5,424 magazines"
3. Subtext: "Submitting doesn't have to be the worst. Use our database filters
   to cut through the bad stuff—sort by type, vibe, fees, or genre. Still stuck?
   Try our Collections."
4. "Search" field, "Sort by: Deadline", magazine card list.

### 6.7 Presses (`/browse/presses`)

1. Header + sale banner
2. H1 "Presses", "711 presses"
3. Subtext: "Finding the right press for your manuscript is half publishing,
   half matchmaking, all exhausting. Filter by genre, then narrow by acceptance
   rate or response time."
4. "Search" field, presses card list.

### 6.8 MFA (`/mfa-partners`)

1. Header + sale banner
2. H1 "MFA Programs Database", "185 universities"
3. Buttons "FAQs", "Become an MFA Partner", "Subscribe to the MFA Newsletter"
4. Subtext: "Finding the right MFA program is a whole thing. Our database of MFA
   Programs helps writers compare creative writing programs—by genre, residency
   format, funding, deadlines, and more—without the usual research spiral. Come
   for the extra perks and tools. Stay for the community."
5. MFA program list + FAQ (all answers closed, never opened — not recorded).

### 6.9 About (`/about`)

1. Header + sale banner
2. H1 "About"
3. Four paragraphs starting: "There are too many opportunities out there, and
   that's pretty damn overwhelming. Where to submit my work? Which magazines
   should I trust? Where are the real opportunities? …" — the full text of
   paragraphs 2–4 was not recorded verbatim; use the verified opening paragraph
   and mark the rest as an honest summary (see §12).
4. Team list of 20 members, including: "Karina Co-founder & Developer",
   "Ben Co-founder & Operations", "Shelby Co-founder & Business",
   "Nikita Co-founder & Design", "David Director of Data & Product Development",
   "Shannan Editorial Director", "Karan Director of Community & Services",
   "Justine Director of Partnerships", "Kailey First Draft November".

### 6.10 Blog (`/blog`)

1. Header + sale banner
2. H1 "Blog"
3. Filters: "All", "Announcements", "For Editors", "For Everyone", "For Writers", "Archive"
4. Latest post: "Oct 21, 2026 2026 Winners of The Lit Mag Incubator Project"
   ("Six funded experiments from editors testing new ways to find readers, reach
   bookstores, spot AI, and clear the slush pile.").

### 6.11 Cinder Press Lab Portal (`cinderpresslab.example`)

1. H1 "Welcome to the Cinder Press Lab Portal"
2. Subtext: "Nearly 100,000 writers use Cinder Press Lab to find where to submit, so
   there's a good chance your magazine, press, or organization is already in our
   database."
3. H2 "Claim your page" — "Search for your page and manage what writers see
   about your next call for submissions." — textbox "Search pages", placeholder
   "Find your page...", "Search" button — "or add new page" — "It's free and
   comes with six months of our Pro membership."
4. H2 "What editors get" — five items: "Direct control of what writers see",
   "Unlimited submission calls, free", "Job openings and funding opportunities",
   "Your whole team", "Six months of Pro".
5. The cookie banner appears in the Cinder Press Lab Portal after scrolling (same
   "Cookie monster" heading).

### 6.12 404 page (`/pricing` → 404)

1. Title: "Page not found - Cinder Press Lab"
2. H1: "This URL is no longer... or doesn't yet exist"
3. Buttons "Get support" and "Go Home".
4. There is NO Pricing page — `/pricing` is a 404, so build this 404 page,
   not a Pricing page.

## 7. PER SECTION

### 7.1 Loader — NONE

No preloader, logo screen, percentage, or spinner overlay on the first load or
on two reloads (plus a third verification reload); header and hero appear
immediately. The only loading indicator is a plain "Loading" status element at
the end of the DOM on listing pages on some loads — that is a lazy/infinite-scroll
sentinel, NOT a preloader. Do NOT build a preloader. Loader duration: not recorded
(no stopwatch timing was taken).

### 7.2 Header / nav

- Logo "Cinder Press Lab" with a seal illustration (exact logo image unavailable —
  use a CSS/typographic seal badge).
- Nav: "Sub calls" → `/submission-calls`; "Jobs" → `/jobs`; "Funding" →
  `/funding`; "Magazines" → `/browse/magazines`; "Presses" → `/browse/presses`;
  "MFAs" → `/mfa-partners`; "About" → `/about`; "Pricing" → `/membership`;
  "Blog" → `/blog`; "For Editors" → Cinder Press Lab Portal.
- Right: "Log in" and "Join" — whatever lies behind them was not recorded
  (never opened); in the replica they are non-functional links marked honestly.

### 7.3 Sale banner (MUST be replicated)

- Black banner: "40% off Pro and Bundle" / "It's Not Even Black Friday Yet sales
  event." / "See the sale" (href `/membership`).
- "Dismiss" (×) button — behaviour after clicking was not recorded (never clicked
  during observation); in the replica the button hides the banner for the session.

### 7.4 Homepage hero

- H1: "THE PLACE for WRITERS" ("for" in italic serif).
- No subtext paragraph under the H1.
- Stat cards: "100,676+ registered writers", "404,678+ tracked submissions",
  "5,424 literary magazines". Cards look tilted/rotated — static tilt, no
  measured motion.
- Button: "Browse opportunities →" (href `/browse/magazines`).

### 7.5 Prices / currency

- The only currency symbol seen anywhere on the site is "$"; no ISO currency code
  (e.g. "USD") is stated anywhere — currency code: not recorded.
- Membership — Monthly:
  - "Free" "$0" "free forever"
  - "Pro" "$6" "per month", "billed monthly ($6 / month)", struck through "$10"
  - "Bundle" "$12" "per month", "billed monthly ($12 / month)", struck through "$20",
    "Best value"
  - "Inner Circle" "$90" "per month", "billed monthly ($90 / month)",
    "Limited – 38 spots left"
- Membership — Yearly ("Yearly Save 20%"):
  - Pro "$4.80" "per month", "billed yearly ($57.60 / year)", struck through "$8"
  - Bundle "$9.60" "per month", "billed yearly ($115.20 / year)", struck through "$16"
  - Inner Circle "$75" "per month", "billed yearly ($900 / year)"
- Comparison table header (monthly): "Free $0", "Pro $10/mo", "Bundle $20/mo",
  "Inner Circle $90/mo"; (yearly): "Pro $57.60/yr", "Bundle $115.20/yr",
  "Inner Circle $900/yr".
- Services: "Personalized Submissions List" "$100 / list", "$75 / list — member
  rate", "Included — 1 / month"; "Private Publishing Consultation" "$300 / session",
  "$200 — member rate", "Included — 1 / year"; Bundle add-on
  "Premium access ($10/mo value)".
- Other "$" figures on listing pages — submission fees: "Fee $7.99", "Fee $30",
  "Fee $12", "Fee $2.50", "Fee $4", "No fee"; "Pays $60 / piece".
- Jobs — "Pays $1 / word", "Pays $60,000 / year", "Pays $15-$18 / hour",
  "Pays $250 / week", "Pays $100-$400", "Pays $75,000-$90,000 / year",
  "Pays $52,000 / year", "Pays $20 / hour", "Pays $28 / hour",
  "Pays $300 / piece", "Pays $36.50-$40.80 / hour", "Pays $45 / hour",
  "Pays $50,000-$65,000 / year", "Pays $65,000-$75,000 / year",
  "Pays $58,095-$61,232 / year".
- Funding — "$4,600 one-time", "$35,000 one-time", "$1,400 / month",
  "$5,000 project-based", "$500 stipend", "$1,000 stipend",
  "$1,500 project-based", "$500 one-time", "$2,000"; fees "Fee $65", "Fee $15",
  "Fee $25", "Fee $35", "Fee $30", "Fee $40".
- Magazines — "a $100 prize", "Paid: $30 for one featured poem".
- Blog quote — "$5,000 to fund experiments".

### 7.6 Listing cards

- A submission-call card shows name, genre/deadline, and fee ("Fee $…" / "No fee").
- Jobs and Funding cards visually show a lock icon and "Upgrade to see details",
  even though the page text lists the details (the "Pays …" figures above) —
  replicate the lock + "Upgrade to see details" on top of the card with the
  details still listed, and record this anomaly in §12.
- Listings show "Showing 20 of 4,356 calls" (Sub calls),
  "Showing 20 of 1,155 calls" (Jobs), "Showing 20 of 47 calls" (Funding),
  with "Scroll for more" and a "Loading" status at the end of the list.

### 7.7 Forms and controls (seen, never filled in)

- Search fields: "Search calls" (Sub calls / Jobs / Funding), "Search"
  (Magazines / Presses), "Search MFA programs"; in the Cinder Press Lab Portal textbox
  "Search pages" with placeholder "Find your page..." and a "Search" button.
- Controls: "Filters", "Show: All", "Sort by: Last added" / "Deadline" / "A-Z",
  "Card view" / "List view", Membership billing toggle "Monthly" /
  "Yearly Save 20%".
- No sign-in, join, or payment form was opened.

### 7.8 Video — NONE

No video element, play button, autoplay, or duration on any page; a text search
for "video" on the homepage returned nothing. Replica: 0 `<video>` elements.

### 7.9 Cookie banner (MUST be replicated)

- Appears on every page of cinderpresslab.example (and in the Cinder Press Lab Portal after scrolling).
- Heading: "Cookie monster".
- Body: "We use cookies to optimize our website and improve your experience."
- Links: "Manage preferences" and "here" (privacy policy).
- Button: "Accept".
- The banner was not clicked during observation, so the contents of the
  "Manage preferences" modal were not recorded — in the replica, show the banner
  and make "Manage preferences" open an honest note that the modal contents were
  not verified, not invented content.
- No other pop-up or modal appeared.

### 7.10 Footer — NONE observed

No footer content, links, or copyright in the DOM of the homepage or any page
checked (Membership, About, and the Cinder Press Lab Portal were also scrolled to the end).
Do NOT build a footer.

## 8. COMPONENTS & INTERACTIONS

### §8A — Gerakan individual

Ringkasan §8A: Total: 19 movements. Terverifikasi (V): 5 movements. Belum teramati (B): 10 movements/elements. Tidak ada di situs (X): 4 elements.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loader / preloader | Load halaman | Tidak ada preloader, layar logo, persentase, atau overlay spinner; header dan hero langsung muncul | tidak tercatat | X |
| 2 | Gambar ter-decode bertahap setelah load | Load / reload halaman | Gambar dilaporkan loading/tidak tersedia segera setelah load/reload, lalu ter-decode di tampilan berikutnya | tidak tercatat | V |
| 3 | Infinite scroll listing | Scroll ke akhir daftar | Menampilkan "Showing 20 of … calls", "Scroll for more", dan status "Loading" polos di akhir daftar (sentinel lazy/infinite-scroll) | tidak tercatat | V |
| 4 | Tombol "Next cards" (Membership, "What upgrading gets you") | Klik | Kontrol carousel teramati di halaman; perilaku pergantian kartunya tidak diuji, jadi tidak tercatat | tidak tercatat | V |
| 5 | Kemiringan statis kartu statistik hero | — (statis) | Kartu tampak miring/terputar; ini kemiringan statis, tanpa gerakan yang diukur | tidak tercatat | V |
| 6 | Toggle penagihan Monthly / Yearly (Membership) | Klik toggle | Harga kartu dan header tabel perbandingan berganti antara tarif bulanan dan tahunan ("Yearly Save 20%") | tidak tercatat | V |
| 7 | Banner sale "Dismiss" (×) | Klik "Dismiss" | Banner sale hitam disembunyikan; perilaku persis setelah diklik tidak tercatat (tidak diklik saat observasi) | tidak tercatat | B |
| 8 | Cookie banner "Accept" | Klik "Accept" | Banner cookie ditutup; perilaku persis tidak tercatat (tidak diklik saat observasi) | tidak tercatat | B |
| 9 | Modal "Manage preferences" (cookie) | Klik "Manage preferences" | Modal tidak dibuka saat observasi; isinya tidak tercatat | tidak tercatat | B |
| 10 | Filter kategori listing (All / Short form / Books / Contests) | Klik filter | Daftar tersaring menurut kategori; perilaku persis tidak tercatat (tidak diuji saat observasi) | tidak tercatat | B |
| 11 | Sort by (Last added / Deadline / A-Z) | Pilih opsi sort | Urutan kartu berubah; perilaku persis tidak tercatat (tidak diuji saat observasi) | tidak tercatat | B |
| 12 | Card view / List view | Klik toggle tampilan | Tampilan kartu berubah antara grid kartu dan daftar; perilaku persis tidak tercatat (tidak diuji saat observasi) | tidak tercatat | B |
| 13 | Field pencarian (Search calls / Search / Search MFA programs) | Ketik + submit | Hasil tersaring menurut kata kunci; perilaku persis tidak tercatat (tidak diisi saat observasi) | tidak tercatat | B |
| 14 | Hover state (link, kartu, tombol) | Hover | Efek hover tidak tercatat (tidak diukur saat observasi) | tidak tercatat | B |
| 15 | Scroll-reveal / fade-in konten saat scroll | Scroll | Tidak ada scroll-reveal yang terukur; homepage muat dalam viewport dan scroll tidak berpengaruh | tidak tercatat | B |
| 16 | FAQ MFA mengembang / menutup | Klik pertanyaan FAQ | Semua jawaban FAQ MFA tertutup dan tidak dibuka saat observasi; perilaku expand tidak tercatat | 200ms ease-out (accordion-down/up, CSS) | B |
| 17 | Marquee | — | Tidak ada marquee yang teramati | tidak tercatat | X |
| 18 | Autoplay carousel | — | Tidak ada carousel, marquee, atau autoplay yang teramati | tidak tercatat | X |
| 19 | Video / pemutaran video | — | Tidak ada elemen video, tombol play, autoplay, atau durasi di halaman mana pun | tidak tercatat | X |

Note on §8A: V = documented (observed in the inspection report), B = not observed, X = not on the site. All durations are "tidak tercatat" because no animation duration was actually measured during observation. The §8A table above is IDENTICAL to the one in the specification (same rows, triggers, behaviour, durations, and statuses) — it was intentionally not translated. Row 4 is V because the "Next cards" control itself was observed on the page, even though its switching behaviour was not tested — that behaviour is honestly noted in the Behaviour column. Durations filled in the table come from terminal inspection on 27 Nov 2026 (measured CSS values); cells still reading "tidak tercatat" mean no value exists in the raw CSS/HTML.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://cinderpresslab.example — dicek terminal 27 Nov 2026, homepage 30.007 byte, CSS 4 file, total 450.590 karakter.
- Font: Inter (body), Fraunces (serif — termasuk kata "for" miring di H1), Source Serif 4, DynaPuff, Pirata One, Saira Stencil, Komplekt (800/900), Redaction, Tekst. File woff2 bernama: Komplekt060-ExtraBold.woff2, Komplekt050-Ultra.woff2, Redaction-Regular.woff2, TekstABold.woff2 (file lain bernama hash).
- Warna token: teks utama #171717 (28x), latar #fafafa (21x), #161616, #fff; nprogress bar #0f0f0f; sisanya palet Tailwind default (amber dll.).
- Prompt box / elemen utama: tidak tercatat — tidak ada inline style transition di HTML mentah; konten di-render JS (Next.js).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber (CSS/HTML) |
  | Default transition | 150ms | — | --default-transition-duration:.15s di CSS situs |
  | Accordion (down/up) | 200ms | ease-out | animation accordion-down/up, CSS |
  | Enter / exit (modal/banner) | 150ms | ease | animation enter/exit, CSS |
  | Pulse | 1.2s (shorthand) / 2s (var --animate-pulse) | ease-in-out / cubic-bezier(.4,0,.6,1) | CSS |
  | Bounce | 1s infinite | cubic-bezier(.8,0,1,1) / (0,0,.2,1) | --animate-bounce, CSS |
  | Spin | 1s linear infinite | linear | --animate-spin, CSS |
  | nprogress spinner | 0.4s linear infinite | linear | CSS |
  | Transisi umum | 200ms (7x), 150ms (4x), 300ms (4x), 500ms (3x), 250ms (2x), 100ms (1x) | ease tersering (67x) | transition-duration, CSS |
  | bannerShimmer | tidak tercatat (keyframes ada, tidak ada animation shorthand yang memakainya di CSS) | — | CSS |
  Catatan: accordion 200ms ease-out adalah animasi accordion generik situs (Radix); FAQ MFA tidak dibuka saat observasi, jadi pemakaian komponen ini di FAQ adalah dari CSS situs, bukan pengukuran per elemen.
- Layout & mobile: container max-w-[100vw] di HTML mentah; grid-cols tidak ada di HTML mentah (di-render JS); H1 "THE PLACE for WRITERS" tidak ada di HTML mentah (di-render JS) — ukuran H1 tidak tercatat di HTML mentah; breakpoint sm 640 / md 768 / lg 1024 / xl 1280 / 2xl 1536 (plus 1920, 821, 1160, 1360); radius tersering 20px, lalu 12px; font-size tersering 14px, 16px, 32px; prefers-reduced-motion: reduce ada (5 aturan).
- Yang BELUM TERAMATI: class H1, container, dan grid tidak ada di HTML mentah (di-render JS); durasi bannerShimmer; durasi spesifik infinite-scroll, carousel "Next cards", toggle Monthly/Yearly, dismiss banner sale, dan hover — tidak ada nilai spesifik di CSS/HTML.


## 9. FLOWS

- Visitor → homepage → click "Browse opportunities →" → Magazines.
- Visitor → nav "Pricing" → `/membership` (not a Pricing page).
- Visitor → types URL `/pricing` → 404 page ("This URL is no longer... or
  doesn't yet exist") with "Get support" and "Go Home" buttons.
- Visitor → nav "For Editors" → Cinder Press Lab Portal (separate subdomain).
- Visitor → Membership → toggle Monthly/Yearly → prices change →
  click "Next cards" → benefit cards shift.
- Visitor → listing → type in "Search calls" / pick a filter / sort / switch
  Card/List view → list filters; scroll → "Loading" sentinel loads the next
  20 cards.
- Cookie banner appears on every page until "Accept" is clicked.

## 10. RESPONSIVE

- Mobile layout: not recorded (desktop browser only was observed).
- The replica uses a standard responsive layout (card grid shrinks, nav folds on
  narrow screens) as a noted assumption — not an observation.

## 11. WHAT DOES NOT EXIST

- Loader / preloader (only the "Loading" infinite-scroll sentinel).
- Any section below the homepage hero, and any footer (not observed in the DOM).
- A Pricing page (the `/pricing` route is a 404).
- A Contact page (not in the nav and no footer links to it).
- Any video (0 `<video>` elements).
- Any pop-up or modal other than the cookie banner (the "Manage preferences"
  modal was never opened, so its contents are not recorded).
- Any sign-in, join, or payment form that was opened.

## 12. §12 — ANOMALY NOTES / UNVERIFIED ITEMS

1. The homepage DOM contains only the header, the sale banner, and the hero —
   NO section below the hero and NO footer were observed. Scroll, PageDown, and
   End had no effect. A lazy-load failure cannot be ruled out: a "Loading" status
   appeared on some loads. The replica follows the observed DOM (no sections below
   the hero, no footer) and does NOT invent sections or a footer.
2. The "Loading" status element at the end of the DOM is an infinite-scroll
   sentinel, NOT a preloader — do not build a preloader.
3. `/pricing` is a 404 ("This URL is no longer... or doesn't yet exist") — build
   that 404 page, not a Pricing page.
4. There is NO Contact page — do not build one.
5. Jobs/Funding listing cards visually show a lock "Upgrade to see details" even
   though the page text lists the details ("Pays …" figures and fees recorded in
   the report). Replicate this anomaly as-is and record it honestly.
6. The "Manage preferences" cookie modal was never opened — its contents are not
   recorded and must not be invented; in the replica its button opens an honest note.
7. The "Next cards" button (carousel "What upgrading gets you") was never tested
   for behaviour — the replica implements simple card switching and notes that the
   original behaviour is unverified.
8. The Membership renewal note was truncated on screen ("Plans renew automatically
   until you cancel. Cancel anytime from your account — your access continues" —
   full ending not recorded).
9. About: only the opening paragraph was recorded verbatim; the next three
   paragraphs were not recorded in full. The replica uses the verified opening
   paragraph and marks the rest as a summary.
10. Individual detail pages (magazine, press, call, job, funding, blog post),
    MFA FAQ answers, anything behind "Log in" / "Join" / "Sign Up" / "Get Pro" /
    "Get Bundle" / "Step inside" (including Pro-locked listing details and saved
    calls), and the destinations "Archive", "Get support", "Become an MFA Partner",
    "add new page", "Subscribe to the MFA Newsletter": never opened — not recorded.
11. Any duration (loader, animation, page load time), mobile layout, and hover
    states: not recorded.
12. Exact palette (hex values) and font family names: not recorded — the replica
    uses black-white + a calm accent and system font stacks as assumptions.
13. The sample cards on the replica listing pages (first 20 cards per page, matching
    "Showing 20 of …") use the names/fees/pays figures recorded in the report;
    individual magazine/press/job names beyond those recorded are labelled examples
    in the diff report, not observation claims.
14. No preview was made — per Jo's order of 25 Nov 2026, previews are no longer generated.
