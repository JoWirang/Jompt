# FINAL PROMPT — Replica of Northcare (https://northcare.example)

- Site URL: https://northcare.example
- SITE TYPE: Company profile / landing page with a health membership (blood + DNA testing), multi-page site.
- Observation date: 26 Nov 2026 (live observation by Agot).
- Note: hex values are visual estimates, not values from the stylesheet.
- Single source of fact: the visual inspection report of 26 Nov 2026. Build ONLY from this specification. Do not open the original site. Do not invent: anything unverified is written as "not recorded" / an honest placeholder.

## 1. IDENTITY

- Site name: Northcare
- URL: https://northcare.example
- Site type: Company profile / landing page with a health membership (blood + DNA tests), multi-page.
- Observation date: 26 Nov 2026.

## 2. SITEMAP

Multi-page site. Replica pages (11 files):

| Replica file | Original URL | Page title |
|---|---|---|
| index.html | https://northcare.example | Northcare |
| biomarkers.html | https://northcare.example | What we test - Northcare |
| reviews.html | https://northcare.example | Northcare is changing lives |
| faqs.html | https://northcare.example | Membership FAQs |
| organizations.html | https://northcare.example | Proactive health, modernized for all \| Northcare for Organizations |
| how-it-works.html | https://northcare.example | How Northcare works |
| gift.html | https://northcare.example | Give the Gift of Health \| Northcare |
| manifesto.html | https://northcare.example | About |
| blog.html | https://northcare.example | Northcare Blog |
| careers.html | https://northcare.example | Careers \| Northcare |
| not-found.html | https://northcare.example (404) | 404 Page Not Found |

- There is NO dedicated pricing page: https://northcare.example redirects to the homepage. Pricing is a homepage section ("Northcare health membership"); the "Pricing" link points to index.html#membership. Do NOT create pricing.html.
- There is NO dedicated contact page: https://northcare.example returns a 404. Contact is only the footer mailto link hello@northcare.example. Do NOT create contact.html — create not-found.html replicating the 404. The Contact link points to not-found.html.
- Behind login / checkout: https://northcare.example (Log in / Member Login) and https://northcare.example — contents unverified, links only.
- Hierarchy: homepage → What we test, Reviews, FAQs, For Employers, How it works, Gift, Manifesto (About), Blog, Careers, 404.

## 3. COLOUR PALETTE

Visual estimates from screenshots (hex values are visual estimates):

- Main background: white / off-white — #FFFFFF / #FAFAF7 (visual estimate).
- Main text: black / dark charcoal — #111111 / #1A1A1A (visual estimate).
- Secondary text: grey — #6B6B6B (visual estimate).
- Header pill: dark (charcoal / black) — #111111 (visual estimate), white text inside.
- Accent: dark teal / health green — #0E5A4A (visual estimate), used on buttons and accent links.
- Sale / marquee: dark background with light text; struck-through prices ($199, $498) use strikethrough.
- Divider lines: light grey — #E5E5E0 (visual estimate).
- Cards: white with a thin light-grey border and medium radius.

## 4. TYPOGRAPHY

- Display font (large headings / H1): grotesque sans-serif, medium–bold (as observed), large size, left-aligned (hero) / centred on some sections.
- Body font: sans-serif, regular, normal body size, relaxed line-height.
- Label / eyebrow font: sans-serif, small caps, wide tracking on some labels (e.g. "SOMETHING WENT WRONG" on the 404).
- Font weights: do not guess exact weights — medium (as observed) for headings, regular for body.
- Alignment: hero left-aligned; many sections centred; footer left-aligned.

## 5. GENERAL LAYOUT

- Centred container with a maximum width (visual estimate ~1200 px), side padding.
- Header is a dark pill (fully rounded) with the "Northcare" logo in the centre and menus left/right.
- Announcement bar above the header.
- Sections stacked top to bottom with generous spacing, thin divider lines in places.
- Corner radius: large on the header pill and buttons (pill), medium on cards.
- Footer with several link columns, a newsletter block, a QR code, and a legal bottom bar.

## 6. SECTION ORDER PER PAGE

### index.html (homepage)
1. Announcement bar: "Black Friday: Northcare membership now $179 $199" ($199 struck through)
2. Header (dark pill, "Northcare" logo in the centre)
3. Hero: H1 "Get your blood + genome done right", subtext, CTAs "Claim your discount" and "Explore the full biomarker list", line "Get $199 off the Blood + Genome Bundle", "HSA/FSA eligible", "4.6 on Trustpilot · 64,000+ members", tabs 01–04
4. Marquee: "Black Friday Sale • Blood + Genome Bundle $299 • Membership $179 $199 • Up to 40% off" (repeating)
5. "Built by the world's top doctors and scientists" — institution logos/names
6. "How it works" — 4 steps
7. Membership/protocol area: "Get a personalized health protocol" and "Every membership starts with 100+ biomarkers"
8. "Your membership includes so much more." / "What could cost $10,000 is now $179"
9. "Led by doctors with 40 years of clinical experience." — Medical Advisory Board
10. "Changing outcomes and lives across the nation" — testimonial carousel "1 / 5"
11. "Used by athletes, doctors, and members just like you" — social-style cards, "Open Video" buttons
12. Gallery "Northcare membership gallery" ("1 of 6", "Show image 1–7" buttons)
13. "Northcare health membership" — pricing (section, Bloodwork+Genome radio selected)
14. Statistics: "60% found something a doctor missed", "93% rated it more useful than their checkup", "77% found something new in their results"
15. Homepage FAQ accordion (5 questions, collapsed)
16. "Health is your Northcare" — "Cancel anytime", "HSA/FSA eligible", "Results within a week", buttons "Start testing" / "See what we test"
17. Footer (newsletter, columns, bottom bar)
18. Cookie banner, holiday pop-up, "Chat with us" button, hidden modal (see §8)

### biomarkers.html
1. Header + announcement bar (same)
2. Top marquee: "SEX HORMONES / METABOLIC HEALTH / HEART HEALTH / LIVER HEALTH / CANCER RISK / WEIGHT LOSS" (repeating ×3)
3. H1 "What we test"
4. Search field "Search biomarkers"; filter "Baseline (103)" selected
5. Categories with counts: Brain 4, DNA 2, Energy 5, Gut 5, Heart 27, Immune 15, Inflammation 15, Kidney 16, Liver 16, Metabolic 35, Nutrients 19, Sex hormones 9, Thyroid 9
6. "1.75M+ results" and "4.6/5 Trustpilot"
7. Footer

### reviews.html
1. Header; H1 "Northcare is changing lives"; "4.6/5" (exact review count not recorded)
2. Filters: All Stories, Hormones, Heart, Metabolism, Inflammation, Sleep & Energy, Aging
3. Outcome statistics 78% / 62% / 49% (counters 0→78, 0→62, 0→49)
4. Member story cards, some marked "Open Video", some audio-style cards with "0:36"
5. Footer

### faqs.html
1. Header; H1 "FAQs"
2. Categories: Membership (6), Lab Testing (4), Concierge Team (3), Payments (4), Marketplace (3), Privacy & Security (2) = 22 questions, all collapsed (answers not opened)
3. Footer

### organizations.html
1. Header; H1 "Give your team control over their health"
2. Subtext about giving employees "100+ biomarker testing, DNA insights and a personalized health plan"
3. Buttons "Book a demo" and "Get started"; no price visible
4. Footer

### how-it-works.html
1. Header; H1 "How it works"; subtext "Book your labs in 15 min, and test 100+ labs from one blood draw. Get your results within a week."
2. 3 steps: "Book your lab test", "Understand your results", "Take action"
3. Comparison table Standard physical vs Northcare membership
4. Outcome statistics 78% / 62% / 49%
5. Membership card "$199 /year*", "$0.55 / day", "Results in 10 days or less", "2,000+ labs nationwide"
6. FAQ accordion (9 questions)
7. Footer

### gift.html
1. Header (on this page the header CTA reads "Get started", not "Become a member")
2. H1 "Give the gift of health"; "Gift Northcare" buttons (repeated); "Digital gift membership delivered instantly"
3. "What Northcare offers"
4. "The complete picture of your biological health" (Heart/Liver/Kidney/Sex Hormones/Nutrients/Thyroid, 19 biomarkers each)
5. "Transforming 150,000+ lives and counting" (testimonial carousel "1 / 5")
6. "Designed by the world's leading physicians and scientists"
7. "The most meaningful gift you'll give"
8. No price amount visible on this page (not recorded)
9. Footer

### manifesto.html (About)
1. Header; H1 "The human story is one of progress, but the story has yet to see what happens when humans themselves progress."
2. Manifesto text including "We believe health is a story of progress.", "The average person lives 77 years, but only 65 of those are healthy.", "Our mission is to unlock the potential in all of us."
3. Founder/team content and "Get your baseline" / "Join our newsletter" elements (not interacted with)
4. Footer

### blog.html
1. Header; H1 "Expand your health intelligence"; label "Northcare library"
2. Categories: All, Longevity, Supplements, Nutrition, Exercise, Sleep, Lab Testing, DNA, Featured
3. Listed articles (8 verified): "What Is a Healthy Weight for a Woman?", "Why You Should Be Paying More Attention to Your Gut Microbiome", "Metabolism Explained: A Doctor's Guide…", "How to Live Longer…", "Understanding LDL Cholesterol…", "What Does C-Reactive Protein Mean?…", "The Definitive Guide to Lab Testing", "How to Live to 100:…" (exact article count not recorded; dates Aug–Nov 2025 visible)
4. Footer

### careers.html
1. Header; top heading is level 2: "Our mission is to extend & enhance human life." (No H1 was observed)
2. "Open roles (29)" with Department/Location filters
3. Roles in departments: Engineering, Growth, Product & Design, Data Science, Health, People, Clinical, Operations, Strategy & Finance, Support (role names not recorded — do not invent them)
4. Benefits including "2k health credits" and lab access; contact hello@northcare.example; office "140 New Montgomery St, San Francisco" (full postcode/state not recorded)
5. No salary visible (not recorded)
6. Footer

### not-found.html (404)
1. Header; eyebrow "SOMETHING WENT WRONG"; H1 "This page isn't available"; button "Back to main page"
2. Footer

## 7. PER SECTION

### 7.1 Homepage — announcement bar
- Exact text: "Black Friday: Northcare membership now $179 $199" — $199 struck through.

### 7.2 Header (all pages)
- Dark pill, "Northcare" logo in the centre.
- Menu: What we test (/biomarkers), Reviews (/reviews), FAQs (/faqs), For Employers (/organizations).
- "Log in" → https://northcare.example "Become a member" → https://northcare.example
- 9-dot menu button (destination not recorded — not clicked).
- On the Gift page, the header CTA reads "Get started", not "Become a member".

### 7.3 Hero homepage
- H1: "Get your blood + genome done right"
- Subtext: "Understand your body with 100+ biomarkers and DNA tests, a personalized protocol and doctor-led care — all in one membership."
- Line above the CTAs: "Get $199 off the Blood + Genome Bundle"
- CTAs: "Claim your discount" and "Explore the full biomarker list"
- "HSA/FSA eligible" and "4.6 on Trustpilot · 64,000+ members"
- Four tabs: "01 One plan, every answer", "02 All your health data", "03 Your personal health protocol", "04 Doctor-led care, on demand" (tab 01 active on first view, tab 02 on the next view).

### 7.4 Marquee homepage
- Repeating text: "Black Friday Sale • Blood + Genome Bundle $299 • Membership $179 $199 • Up to 40% off"

### 7.5 "Built by the world's top doctors and scientists"
- Logos/names: Stanford Medicine, Northwestern Medicine, Cleveland Clinic, Mayo Clinic, Mount Sinai, Harvard T.H. Chan, UCLA Health (plus a second Stanford wordmark).

### 7.6 "How it works" (homepage)
- 4 steps: "Book your lab test", "Get a clear picture of your health", "Know exactly what to do", "Track your progress" (with link "Explore the full biomarker list").

### 7.7 Membership / protocol area
- Headings: "Get a personalized health protocol" and "Every membership starts with 100+ biomarkers" (both visible in this area; exact relative order not recorded).
- Protocol links: "Test 100+ biomarkers", "Unlock 650+ DNA insights", "Get a protocol built for you", "Access your data anytime", "Take action", plus link "Book a free consultation".

### 7.8 "Your membership includes so much more."
- Sub-heading: "What could cost $10,000 is now $179"
- Includes: 100+ biomarker lab test, DNA test, biological age + 17 health scores, personalized action plan, Northcare AI + on-demand care team, 2,000+ labs nationwide.

### 7.9 "Led by doctors with 40 years of clinical experience."
- Medical Advisory Board: Dr. Leigh Erin Connealy, MD; Dr. Alex J. Tatem, MD; Dr. Robert Lufkin; Dr. Abe Malkin (with link "Learn more").

### 7.10 "Changing outcomes and lives across the nation"
- Testimonial carousel "1 / 5", cards duplicated ×3 (loop), e.g. "Camelia, 29", "Thach, 37", "Carissa, 38", "Teva, 28 and Cole, 29", "Joel, 55".

### 7.11 "Used by athletes, doctors, and members just like you"
- Social-style cards with "Open Video" buttons and handles "@healthwithjake", "@drwillcole", "@biohackingbrittany", "@andrewstevenwallace".

### 7.12 Gallery "Northcare membership gallery"
- "1 of 6", "Show image 1–7" buttons.

### 7.13 Pricing — "Northcare health membership" (homepage section, NOT a page)
- Radio choice (Bloodwork+Genome selected) with buttons "Claim your discount" and "Explore the full biomarker list", plus "Add DNA results to your membership for $120".
- Exact matrix (all "$"; currency code not recorded — the page only states the "$" symbol):
  - Bloodwork+Genome — $299/yr, was $498, "Save $199", $0.82/day
  - Membership only — $179/yr, was $199, "Save $20", $0.49/day
  - Full (non-sale) membership price — $199/year, $0.55/day (shown on the How it works page and as the struck-through $199 in the announcement bar)
- NO monthly price — do not invent one.
- Footnote: "*Pricing may vary for members in New York and New Jersey" (homepage and How it works page).

### 7.14 Homepage statistics
- "60% found something a doctor missed", "93% rated it more useful than their checkup", "77% found something new in their results" ("Northcare member survey, 90 days post action plan (n=143).")

### 7.15 Homepage FAQ accordion
- 5 questions, collapsed: "What's included in a Northcare membership?", "How does the Northcare membership work?", "Can I cancel anytime?", "How often should I test?", "When will I get my results?" (answers not opened — replica as a collapsed accordion with the honest placeholder answer "not recorded").

### 7.16 "Health is your Northcare"
- "Cancel anytime", "HSA/FSA eligible", "Results within a week" and buttons "Start testing" / "See what we test".

### 7.17 Footer (all pages)
- Newsletter block: "Not sure where to start? Sign up to receive the Northcare Code: a free guide to understanding your health and the systems that matter most." Field "Your email", button "Sign up" (not filled in).
- QR code and badge "Download on the App Store" (Google Play not recorded).
- "Ask AI about Northcare" — on the homepage five icon buttons without labels; on other pages the same links are named "Ask Claude", "Ask Gemini", "Ask Grok", "Ask ChatGPT", "Ask Perplexity" (destinations not recorded — not opened; replica as labelled links with href "#").
- Footer columns: Northcare — How it works (/how-it-works), What we test, Member Login (northcare.example), Gift Northcare (/gift), Reviews; Company — Our Why (/manifesto), Northcare Labs (https://northcare.example external), Contact Us (mailto:hello@northcare.example), Careers (/careers), Blog (/blog), FAQs; Compare — Function Health (/biomarker-testing-companies/superpower-vs-function-health), Mito Health, InsideTracker; Partnerships — For Creators, For Partners, For Employers; Connect — Twitter / X, Instagram, LinkedIn; Clinical & Research — "Rethinking Prostate Cancer Screening", "The Tanning Iceberg", "Thyroid Biomarkers", "DNA Biomarkers", "Body Composition Biomarkers", "Liver Health Biomarkers", "Energy Biomarkers", "Immune System Biomarker", "The Complete Guide to Biomarker Testing".
- Bottom bar: Terms, Privacy policy, Membership Agreement, Cookie preferences; "We are LegitScript Certified"; copyright "2026 Northcare Health, Inc. All rights reserved".
- Contact detail: hello@northcare.example only — no phone number, no postal address on the homepage (not recorded).

### 7.18 Prices / currency (all pages)
- All amounts use "$" (currency code not recorded).
- Labelled prices: homepage — $179 (membership, sale), $199 (struck-through full price), $299/yr (Blood + Genome Bundle), $498 (struck through), saving $199, $179/yr, $199 struck through, saving $20, $120 (Add DNA), $0.82/day, $0.49/day, $0.55/day; announcement bar $179 / $199; holiday pop-up "Get $199 off the Blood + Genome Bundle" (a discount, not a price); How it works — $199/year, $0.55/day; modal strip on every page — "$0.55/day" and "Get a complimentary follow-up test ($99)" ($99 is a stated free-benefit value, not a charge).
- STATISTICS / EXAMPLES (not prices charged): "$10,000" in "What could cost $10,000 is now $179" and "$10k – $100k" for concierge clinics (How it works FAQ); Careers "2k health credits" (employee benefit).
- No amounts visible on: Biomarkers, Reviews, FAQs, Organizations, Blog, Manifesto, Gift, Careers (other than the 2k credits benefit), or the 404 page.

## 8. COMPONENTS & INTERACTIONS

- Hero tabs 01–04: automatic rotation (active tab changed 01→02 without a click) + manual click.
- Marquees: two marquees (homepage bottom, Biomarkers top), repeating.
- Testimonial carousel: indicator "1 / 5", cards duplicated ×3 (loop).
- Gallery: "1 of 6", "Show image 1–7" buttons.
- Reviews counters: 0→78, 0→62, 0→49 (stated in the page's own accessibility text); the same numbers appear as static text on How it works.
- Fade-in on load: headings on Manifesto, Reviews, How it works first appear very light grey, then full contrast.
- FAQ accordions: homepage 5, How it works 9, FAQs 22 — all collapsed on first load; homepage FAQ and FAQs answers were not opened during observation.
- Pricing radio: Bloodwork+Genome selected.
- Cookie banner (bottom left, every page): body "By clicking "Accept", you agree to the storing of cookies on your device to enhance site navigation, analyze site usage, and assist in our marketing efforts. View our Privacy Policy for more information." Buttons "Accept" and "More information" (link "Privacy Policy"). Replica banner with a button that closes the banner (do not auto-accept).
- Holiday pop-up (bottom right, homepage): label "Holiday offer"; heading "Get $199 off the Blood + Genome Bundle"; body "Discover 200+ insights about your health and a clear plan for what to do next"; button "Claim my discount"; close "×". Replica as a closable pop-up.
- Modal "New member benefit": present in the page structure of every page (two copies in the DOM, with slightly different option lists) — heading "Get a complimentary follow-up test ($99)", body "To claim, tell us what brings you here", options "Low energy or ongoing fatigue", "Weight or metabolism concerns", "Sleep, mood, or trouble focusing", "Disease prevention or longevity" / "Family history or future health risks", "Other, or just exploring" / "Something else", plus "Results in 5-10 days", "$0.55/day", "HSA/FSA eligible" and button "Close modal". The modal was NOT seen open as an overlay in any screenshot, so its trigger/timing is not recorded — replica as a modal that does NOT auto-appear (hidden markup only + an honest note in the specification).
- "Chat with us" button (bottom right, every page, notification badge "1") — not clicked; contents not recorded; replica as a static labelled button.
- "Open Video": generic buttons (8 on homepage, 1 on How it works, 18 on Reviews); none clicked; playback, autoplay, and duration not recorded — replica buttons as labelled panels (not video). On Reviews, some cards are audio-style cards with a waveform and the text "0:36" — "0:36" is text visible on the card, not a verified video duration.
- "Ask AI about Northcare": five icon buttons without labels (homepage); on other pages named "Ask Claude", "Ask Gemini", "Ask Grok", "Ask ChatGPT", "Ask Perplexity" (destinations not recorded — not opened; replica as labelled links with href "#").
- Forms (none filled in or submitted): footer "Email Form" — field "Your email" (required), button "Sign up"; Biomarkers search — field "Search biomarkers"; Careers Department/Location filters (not used).

### §8A: Animasi / gerakan

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Marquee bawah homepage — "Black Friday Sale • Blood + Genome Bundle $299 • Membership $179 $199 • Up to 40% off" berulang | Otomatis saat halaman dimuat | Teks berjalan berulang secara horizontal | 45 detik, linear, infinite | V |
| 2 | Marquee atas halaman Biomarkers — kategori biomarker ("SEX HORMONES / METABOLIC HEALTH / HEART HEALTH / LIVER HEALTH / CANCER RISK / WEIGHT LOSS") berulang ×3 | Otomatis saat halaman dimuat | Teks berjalan berulang secara horizontal | tidak tercatat | V |
| 3 | Rotasi otomatis tab hero 01–04 | Otomatis, tanpa klik | Tab aktif berubah dari 01 ke 02 antar tampilan; replika memakai interval 5 detik sebagai pilihan build yang diungkap | tidak tercatat | V |
| 4 | Carousel testimoni (homepage, Gift, Reviews) — kartu digandakan ×3 dalam loop, indikator "1 / 5" | Otomatis | Kartu bergeser dalam loop; replika memakai interval 6 detik sebagai pilihan build yang diungkap | 8000ms per slide, transisi 750ms | V |
| 5 | Galeri "Northcare membership gallery" — "1 of 6", tombol "Show image 1–7" | Otomatis / klik tombol "Show image" | Gambar galeri berganti, penanda "1 of 6" berubah | tidak tercatat | V |
| 6 | Counter halaman Reviews — angka menghitung dari 0 ke 78, 0 ke 62, 0 ke 49 (dinyatakan di teks aksesibilitas halaman sendiri) | Saat masuk viewport / load | Angka naik dari 0 ke 78 / 62 / 49 | tidak tercatat | V |
| 7 | Fade-in saat load — heading di Manifesto, Reviews, dan How it works pertama muncul abu-abu sangat terang lalu kontras penuh | Load halaman | Heading memudar dari abu-abu sangat terang ke kontras penuh | tidak tercatat | V |
| 8 | Tab hero 01–04 — klik tab | Klik tab | Tab yang diklik menjadi aktif dan konten hero berganti | tidak tercatat | B |
| 9 | Carousel testimoni — navigasi manual | Klik kontrol carousel | Kartu testimoni bergeser ke kartu berikutnya / sebelumnya | tidak tercatat | B |
| 10 | Galeri — tombol "Show image 1–7" | Klik tombol | Menampilkan gambar galeri yang dipilih | tidak tercatat | B |
| 11 | Accordion FAQ homepage (5 pertanyaan) | Klik pertanyaan | Pertanyaan terbuka / tertutup; semua terlipat saat pertama dimuat | tidak tercatat | B |
| 12 | Accordion FAQ halaman How it works (9 pertanyaan) | Klik pertanyaan | Pertanyaan terbuka / tertutup | tidak tercatat | B |
| 13 | Accordion halaman FAQs (22 pertanyaan, 6 kategori) | Klik pertanyaan | Pertanyaan terbuka / tertutup; semua terlipat saat pertama dimuat | tidak tercatat | B |
| 14 | Pilihan radio pricing — Bloodwork+Genome terpilih | Klik opsi radio | Opsi yang diklik menjadi terpilih | tidak tercatat | B |
| 15 | Cookie banner (kiri bawah, setiap halaman) — tombol "Accept" dan "More information" | Klik "Accept" | Banner tertutup (tidak auto-terima) | tidak tercatat | B |
| 16 | Pop-up holiday (kanan bawah, homepage) — tombol "Claim my discount" dan tutup "×" | Klik "×" | Pop-up tertutup | tidak tercatat | B |
| 17 | Tombol "Open Video" (8 di homepage, 1 di How it works, 18 di Reviews) | Klik tombol | Membuka panel berlabel (bukan video); playback, autoplay, dan durasi tidak tercatat | tidak tercatat | B |
| 18 | Filter / pencarian — "Search biomarkers", filter kategori Reviews, kategori Blog, filter Department/Location Careers | Ketik / klik filter | Isi daftar berubah mengikuti filter (tidak diisi / tidak dipakai saat observasi) | tidak tercatat | B |
| 19 | Tombol "Chat with us" (kanan bawah, setiap halaman, badge notifikasi "1") | Klik tombol | Replika sebagai tombol statis berlabel; isi chat tidak tercatat | tidak tercatat | B |
| 20 | Modal "New member benefit" — "Get a complimentary follow-up test ($99)" | Pemicu tidak tercatat | Modal TIDAK terlihat terbuka sebagai overlay di screenshot mana pun; replika hanya markup tersembunyi, tidak auto-muncul | tidak tercatat | X |
| 21 | Loader / preloader | Load halaman | TIDAK terlihat di 12 halaman yang dibuka; setiap halaman langsung memuat ke kontennya; tidak ada preloader | tidak tercatat | X |
| 22 | Video autoplay / elemen `<video>` | Load halaman / klik play | TIDAK ada elemen `<video>` yang terlihat di konten halaman mana pun, dan tidak ada video yang autoplay | tidak tercatat | X |

Terdokumentasi: 7 gerakan. Belum teramati: 15 gerakan/elemen.

Documented: 7 movements. Not observed: 15 movements/elements.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://northcare.example — dicek terminal 27 Nov 2026, homepage 725.021 byte, CSS 3 file, total 2.032.313 karakter (superpower-health.shared.7340c330a.min.css 1.990.413; plyr.css 32.612; plyr-video-card-11.css 9.315).
- Font: NB International Pro (+ NB International Pro Mono); "Generalsans variable" juga muncul di CSS. File woff2 tidak ditemukan di HTML mentah.
- Warna token: teks utama #18181b; putih #fff; latar #fafafa; aksen #fc5f2b; abu #71717a; garis #e4e4e7.
- Prompt box / elemen utama: tidak ada prompt box. Tidak ada inline style `transition` di HTML mentah (0 ditemukan).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber (CSS/HTML) |
  |---|---|---|---|
  | Marquee Black Friday (`.bf26-marquee_track`) | 45 detik, linear, infinite (pause saat hover; mati bila prefers-reduced-motion) | linear | inline `<style>` di homepage.html |
  | Carousel testimoni (sp2-testimonials2) | 8000ms per slide, transisi 750ms | tidak tercatat | skrip inline di homepage.html (`var duration = 8000; var transitionMs = 750`) |
  | Counter carousel (angka "1 / 5") | 250ms masuk / 250ms keluar | ease-in / ease-out | skrip inline di homepage.html |
  | Hero image reveal (`[data-hero-image-reveal]`) | 800ms | cubic-bezier(0.25, 0.1, 0.25, 1) | inline `<style>` di homepage.html |
  | Langkah How-it-works (hiws) | 5000ms per langkah | tidak tercatat | skrip inline di homepage.html (`const dur = 5000`) |
  | Blur modal (sp2BlurIn / sp2BlurOut) | 320ms masuk / 280ms keluar | tidak tercatat | inline `<style>` di homepage.html |
  | Transisi umum situs | 200ms (tersering) / 300ms / 150ms | ease tersering (198×), lalu cubic-bezier(.4, 0, .2, 1) (72×) | superpower-health.shared.7340c330a.min.css |
  | Spinner (keyframes spin) | 800ms, linear, infinite | linear | plyr.css / shared CSS |
- Layout & mobile: container max-width 80em, padding kiri/kanan 2rem; H1 saat ini `.bf26-hero_title`: 3.75rem (60px) default, 3rem (48px) dan 2rem (32px) pada breakpoint kecil; breakpoint Webflow: max-width 991px / 767px / 479px (min-width 1440px / 1920px); radius tersering .75rem (305×), 1rem, .5rem, 999px; font-size tersering .875rem, 1rem, 1.125rem; `prefers-reduced-motion: reduce` ada (24 kemunculan di HTML, 1 di CSS).
- Yang BELUM TERAMATI: durasi marquee halaman Biomarkers (tidak ada di CSS homepage); interval rotasi tab hero 01–04 (hero lama `.section_hh-hero` saat ini `display: none` — interval tidak ada di CSS/HTML mentah); durasi counter halaman Reviews (0→78/62/49); durasi fade-in heading Manifesto/Reviews/How it works; durasi galeri, accordion, radio pricing, cookie banner, pop-up holiday; file font woff2 tidak ditemukan di HTML mentah.
- Catatan: homepage SAAT INI adalah takeover Black Friday 2026 (`.section_bf26-hero`, H1 "A clearer picture of your health for $179 $199") — BERBEDA dari observasi batch 18 (H1 "Get your blood + genome done right"; hero lama `.section_hh-hero` kini `display: none !important`); isi marquee bawah homepage sama seperti yang diobservasi, jadi durasi 45 detik dicatat untuk marquee itu.

## 9. FLOWS

- Site navigation: header/footer → homepage / What we test / Reviews / FAQs / For Employers / How it works / Gift / Manifesto / Blog / Careers / 404.
- Membership: hero "Claim your discount" → checkout (https://northcare.example) — checkout not opened, contents not replicated.
- Log in: "Log in" / "Member Login" → https://northcare.example — behind login, contents not replicated.
- Pricing: choose a radio option (Bloodwork+Genome selected) → "Claim your discount"; "Add DNA results to your membership for $120".
- Footer newsletter: fill "Your email" → click "Sign up" — not filled in or submitted during observation; the replica does not submit it.
- Biomarkers search: type in "Search biomarkers" — not filled in during observation.
- Cookie banner: click "Accept" to close (do not auto-accept). Holiday pop-up: click "×" to close.
- No cart/checkout/purchase flow was completed; no real transaction.

## 10. RESPONSIVE

- Only desktop was observed. Mobile (and tablet) layout is unverified — do not guess; the replica uses a basic responsive layout (container narrows, grids collapse to one column) without claiming it matches the original mobile layout.
- Unverified: all mobile/tablet behaviour.

## 11. WHAT DOES NOT EXIST

- NO preloader / loader (12 pages load straight to content).
- NO `<video>` element and no autoplaying video on any page.
- NO dedicated pricing page (redirects to homepage) — do not create pricing.html.
- NO dedicated contact page (404) — do not create contact.html.
- NO monthly price.
- NO phone number or postal address on the homepage.
- NO Google Play badge in the footer (only "Download on the App Store" is recorded).
- NO salary visible on Careers.
- NO price amounts visible on Biomarkers, Reviews, FAQs, Organizations, Blog, Manifesto, Gift, Careers (other than the 2k credits benefit), or the 404 page.

## 12. WHAT IS NOT CERTAIN

- Duration of all animations, marquees, carousels, and hero tab rotation.
- Mobile layout (only desktop was observed).
- Anything behind sign-in (northcare.example) or checkout (/checkout).
- All links that were not opened; all controls that were not clicked (9-dot menu button, "Open Video" buttons, FAQ accordions, pricing radio options, "Claim my discount", chat widget, cookie buttons, "Ask AI" links).
- Clipped text; the exact mapping of each daily rate to its pricing card beyond the closeness reported.
- Trigger/timing for the "$99 follow-up test" modal.
- Full office address beyond "140 New Montgomery St, San Francisco".
- Exact blog article count (not recorded); exact review count on Reviews (not recorded); role names on Careers (not recorded); the 22 FAQ question titles one by one (not recorded); FAQ answers (not opened).
- Exact relative order of "Get a personalized health protocol" vs "Every membership starts with 100+ biomarkers".
- Original photos are replaced by labelled placeholder panels in the replica (copyrighted photos are not copied).

## BUILD RULES (from guide v2)

- Copy text VERBATIM. Do not paraphrase, summarise, or change capitalisation or punctuation.
- Do NOT "fix" typos in the original. Do NOT change numbers, prices, or dates.
- Do NOT add anything: no extra section, page, text, button, form, pop-up, cookie banner, newsletter, badge, eyebrow label, marquee, arrow icon, or decoration that is not in the specification.
- Do NOT change the interaction model. If the original shows all rows at once, do not make an accordion. If the original is scroll-pinned, do not make a clickable carousel.
- Do NOT move elements. Do NOT change font weight. Do NOT freeze transient animation as final text.
- If a detail is uncertain, choose the version closest to the original, do NOT invent, and write it in WHAT IS NOT CERTAIN.
- Original photos are replaced by labelled placeholder panels; record that as a difference in the difference report.
- No preview images are generated. No `<video>` element in the build. "Open Video" is replicated as a labelled panel.
