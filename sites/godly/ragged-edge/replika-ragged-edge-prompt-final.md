# Final Prompt — Replica of Oakhaven Studio Collective

- **URL:** https://oakhavenstudiocollective.example
- **SITE TYPE:** Company profile / branding agency (case-study portfolio + editorial)
- **Observation date:** 26 Nov 2026 (live observation by Agot, desktop viewport 1919×998)
- **Note:** hex values are visual estimates.
- **Source:** Visual inspection report for Oakhaven Studio Collective (live observation by Agot, 26 Nov 2026, 2145-template project, site #86, Godly source). The original site was NOT opened during implementation; every fact below comes from that report. Anything unverified is written as "tidak tercatat" (not recorded).

## 1. IDENTITY

- **Site name:** Oakhaven Studio Collective
- **URL:** https://oakhavenstudiocollective.example
- **SITE TYPE:** Company profile / branding agency (case-study portfolio + editorial)
- **Observation date:** 26 Nov 2026
- **Homepage title:** "Oakhaven Studio Collective. A global branding agency proudly based in London."
- **Short description:** A global branding agency proudly based in London; it helps brands "commit to a different reality" — refusing to settle for average. Founded in 2007, 47 creative experts, Certified B Corp since April 2023.

## 2. SITEMAP

A MULTI-PAGE site. Pages to replicate:

| Page | Original URL | Replica file |
|---|---|---|
| Homepage | https://oakhavenstudiocollective.example | index.html |
| Approach (the About equivalent) | https://oakhavenstudiocollective.example (https://oakhavenstudiocollective.example redirects here; title "Oakhaven Studio Collective. A global brand agency.") | approach.html |
| Partnerships | https://oakhavenstudiocollective.example (title "Oakhaven Studio Collective. Featured partnerships with global brands.") | partnerships.html |
| Partnership detail — Granola | https://oakhavenstudiocollective.example (title "Granola rebrand and campaign by Oakhaven Studio Collective") | partnerships-granola.html |
| Happenings (the Blog equivalent) | https://oakhavenstudiocollective.example (title "Updates and opinions from the Oakhaven Studio Collective") | happenings.html |
| Happenings article — Optimizely | https://oakhavenstudiocollective.example (title "All the way up to eleven: Optimizely first look") | happenings-optimizely-launch.html |
| Join (the Careers equivalent) | https://oakhavenstudiocollective.example (title "Careers at Oakhaven Studio Collective") | join.html |
| Designer role | https://oakhavenstudiocollective.example (other roles at /join/&lt;role&gt;) | join-designer.html |
| Contact | https://oakhavenstudiocollective.example (title "Contact - Oakhaven Studio Collective - Global Branding Agency") | contact.html |
| Planet | https://oakhavenstudiocollective.example (title "Oakhaven Studio Collective's commitment to the planet") | planet.html |
| B Corp | https://oakhavenstudiocollective.example (title "Oakhaven Studio Collective is a B Corp") | b-corp.html |
| Privacy Policy | https://oakhavenstudiocollective.example redirects to https://oakhavenstudiocollective.example (title "Privacy Policy - Oakhaven Studio Collective - Global Branding Agency") | privacy.html |
| Not found (404) | https://oakhavenstudiocollective.example (also https://oakhavenstudiocollective.example and https://oakhavenstudiocollective.example) | not-found.html |

How pages are reached:

- Header: giant cropped "Oakhaven Studio Collective" wordmark at the top; pill navigation below it — left: Home, Partnerships, Approach, Happenings; right: Join, Contact. There is also a "Oakhaven Studio Collective Homepage" logo link and a "Skip to main content" link.
- Footer: Home, Partnerships, Approach, Happenings, Join, Contact, Planet, B Corp, Privacy Policy, a "Cookies" button, a "Join" pill, Instagram, LinkedIn, and a "Certified B Corporation" mark. One unnamed footer link was not followed; its destination is "tidak tercatat".
- Pages that return 404 on the original site (do NOT build them as their own pages): /pricing/ → not-found.html; /blog/ → 404 (equivalent: happenings.html); /careers/ → 404 (equivalent: join.html); /about/ → redirects to approach.html.
- Partnership details other than Granola and Happenings articles other than Optimizely were not opened during observation; only Granola and Optimizely are replicated as detail pages.

## 3. COLOUR PALETTE

Hex values are visual estimates (not values from the stylesheet).

| Colour | Estimated hex | Used for |
|---|---|---|
| Pale mint | #D8F0E4 | Homepage and Approach background; inactive nav pills |
| Black | #111111 | Current-page nav pill, "More" pill, main text, black "There's more happening" pill |
| White | #FFFFFF | "Oakhaven Studio Collective" text in the hero, Happenings background |
| Dark green/blue/black | #0B1F1A / #0A1A2E | Animated colour field in the hero (keeps changing, with yellow, green and purple rays radiating) |
| Yellow | #E8D44D | Radiating lines in the hero field |
| Purple | #7A5CFF | Radiating lines in the hero field |
| Pale turquoise | #CDEFE8 | Join page background |
| Olive / gold | #8A7B3A | Planet page background |
| Sage green | #A8BFA0 | B Corp page background |
| Pink | #F5D5DC | Designer role page background |
| Grey | #888888 | Card headings before they turn black on scroll |
| Dark (cookie banner) | #1A1A1A | Cookie banner, bottom right |

The block background colour changes per page (pale mint homepage/Approach, turquoise Join, olive Planet/Privacy, sage B Corp, pink Designer role, white Happenings) — a static background, not a movement.

## 4. TYPOGRAPHY

- Display font: bold grotesque sans-serif for the giant "Oakhaven Studio Collective" wordmark and large H1s ("Never be the same again", "It's time to commit to a different reality"). Observed weight: bold; very large size, left/centre aligned per section.
- Body font: regular sans-serif for paragraphs, card descriptions and footer text.
- Label/statistic font: sans-serif for large statistic figures ("$1.25 billion", "15 million", "25×", "70% ↑").
- Upper/lower case is copied verbatim from the report (e.g. H1 "Never be the same again" lower case except the sentence start; wordmark "Oakhaven Studio Collective" all capitals).
- Visual estimates only; the exact font name is "tidak tercatat".

## 5. GENERAL LAYOUT

- Full-bleed hero (full-screen animated colour field) on the homepage; content sections below in a wide container with side padding.
- Two-layer header: giant cropped wordmark on top, pill navigation below it.
- Large partnership cards (six on the homepage, ten on the Partnerships page), each a link.
- Happenings cards in a grid; 12 cards on first load.
- Corner radius: pill-shaped navigation and buttons (large radius); cards relatively sharp-cornered — visual estimate.
- Thin dividing lines between sections — visual estimate.

## 6. SECTION ORDER PER PAGE

### index.html (Homepage)
1. Header (giant cropped wordmark + pill nav + logo link + "Skip to main content")
2. Hero (full-screen animated colour field, large white "Oakhaven Studio Collective" in the centre, pill nav below it; no separate hero CTA)
3. Intro / H1 "Never be the same again" + subtext
4. Featured partnerships (six large cards + "All partnerships" link)
5. Happenings (black "There's more happening" pill + three cards)
6. Newsletter ("From the Oakhaven Studio Collective to your inbox" + form)
7. Footer contact block ("Time to commit?" + four rows + lamp photo)
8. Footer (links, social, B Corp, copyright)
9. Cookie banner (bottom right, on every page)

### approach.html
1. Header
2. H1 "It's time to commit to a different reality" + two intro paragraphs
3. "Our commitments" (three commitments)
4. "The journey to your different reality" (01 Define, 02 Create, 03 Commit, 04 Your different reality)
5. Team section "If you're not ready to compromise, you're one of us" ("47 creative experts"; 36 names listed, only 4 verified)
6. Awards section "We don't care about awards until we're winning them" / "Humbled and proud" (awards 2007–2025)
7. Newsletter + footer contact block + footer + cookie banner

### partnerships.html
1. Header
2. H1 "All our partners have what it takes"
3. Filter pills "Featured" (active) / "Everything" + "See everything" link
4. Ten featured cards (6 named + Omlet + 3 placeholders labelled "tidak tercatat")
5. Newsletter + footer contact block + footer + cookie banner

### partnerships-granola.html
1. Header
2. H2 "Granola" + H1 "Granola committed to human progress. With a viral rebrand and campaign that drove extraordinary growth."
3. Collapsed "Show Chapters" button (not clicked)
4. Overview / The Partnership
5. Define
6. The idea ("Granola is the AI notepad that helps you stay present so you can keep doing.")
7. Create (Logo, Typography, Granola Script, Verbal identity, Findings & Illustrations, Digital)
8. Commit
9. "The different reality" (quote from Jack Cully, Founding Marketer, Granola)
10. "Thank you to a noteworthy team..."
11. "This is not the end / Just the Oakhaven Studio Collective"
12. "All partnerships"
13. Newsletter + footer contact block + footer + cookie banner

### happenings.html
1. Header
2. H1 "Updates and opinions from the Oakhaven Studio Collective"
3. 12 cards (4 verified + 8 placeholders labelled "tidak tercatat") + "Load more" button
4. Newsletter + footer contact block + footer + cookie banner

### happenings-optimizely-launch.html
1. Header
2. Category "Work", H1 "All the way up to eleven: Optimizely first look", "Posted 29.06.26", author "Oakhaven Studio Collective", "Optimizely website" link
3. Article body — full body text is "tidak tercatat" (honest placeholder)
4. "Happenings / At the Oakhaven Studio Collective / Up next" (three articles — titles "tidak tercatat")
5. Newsletter + footer contact block + footer + cookie banner

### join.html
1. Header
2. H1 "Good at what you do? You'd be great here." + intro (summarised in the report)
3. "We're serious about benefits" ("As a Certified B Corp we put our people first…")
4. Ten role links (Designer, Senior Designer, Design Director, Creative Director, Senior Programme Manager, Senior Client Manager, Client Partner, Senior Client Partner, Freelancers, Internships) + unlabelled Previous/Next carousel buttons
5. Newsletter + footer contact block + footer + cookie banner

### join-designer.html
1. Header
2. Designer role: "Salary: From £35,000 depending on experience", "Location: London", "Type: Full time", "Team: Design"; "Apply now" button (link to https://oakhavenstudiocollective.example not opened — replicate as a link only)
3. Newsletter + footer contact block + footer + cookie banner

### contact.html
1. Header
2. NO H1; the only heading is H6 "Time to commit?"
3. Four contact rows + "Copy" buttons + lamp photo
4. Newsletter + footer + cookie banner
5. NO contact form on this page.

### planet.html
1. Header
2. H1 "Planet Commitment" (olive/gold background)
3. Net zero emissions (net zero by 2030; UNFCCC Race to Zero pledge)
4. Zero waste (Refuse, Reduce, Reuse, Recycle, Rot, Recovery)
5. Net single use plastic
6. Engagement
7. Newsletter + footer contact block + footer + cookie banner

### b-corp.html
1. Header
2. Eyebrow "Walking the walk", H1 "We're proud to be a B Corp" (sage-green background)
3. Text: B Corp since April 2023, an 18-month process, founded 2007; contact hello@oakhavenstudiocollective.example; "Impact Reports" links — "B Corp Impact report 2024" and "B Corp Impact report 2023" (report contents not opened — "tidak tercatat")
4. Newsletter + footer contact block + footer + cookie banner

### privacy.html
1. Header
2. H1 "Privacy Policy" (olive background — same as Planet, per the report: "olive Planet/Privacy")
3. Eleven sections as headings + honest placeholders (paragraph contents not verified verbatim): Who we are; How we collect your personal data; The personal data we collect; How we use your personal data; Sharing your personal data; International transfers; How long we keep your data; Your rights; Cookies; Changes to this Privacy Policy; Contact us. Contact: hello@oakhavenstudiocollective.example; mentions Campaign Monitor and ico.org.uk.
4. Newsletter + footer contact block + footer + cookie banner

### not-found.html
1. Header
2. Title "404 | Oakhaven Studio Collective", H2 "404 Page not found", H1 Hunter S Thompson quote: "The Oakhaven Studio Collective... there is no honest way to explain it because the only people who really know where it is are the ones who have gone over it.", attribution "Hunter S Thompson / Gonzo journalist & cartographer of the Oakhaven Studio Collective", black-and-white photo of Thompson (labelled placeholder)
3. Newsletter + footer contact block + footer + cookie banner

## 7. PER SECTION

### 7.1 Header (all pages)
- Giant cropped "Oakhaven Studio Collective" wordmark at the top.
- Pill navigation below it: left Home, Partnerships, Approach, Happenings; right Join, Contact. The current-page pill is black; the others are pale mint.
- "Oakhaven Studio Collective Homepage" logo link and "Skip to main content" link.

### 7.2 Homepage hero
- Full-screen dark animated colour field with large white "Oakhaven Studio Collective" in the centre and the pill nav below it.
- No separate hero CTA button was visible.
- H1: "Never be the same again".
- Subtext: "Oakhaven Studio Collective is a brand company for people who refuse to settle for average. It's time to commit to a different reality."

### 7.3 Featured partnerships (homepage)
- Six large cards, each a link, with the brand name as heading, a one-sentence description, and a result statistic. Order: Granola (05), Wise (04), Papier (02), Palmetto (07), Tilt (06), Marshmallow (01).
- Each card's one-sentence description is "tidak tercatat" verbatim — the replica uses an honest placeholder.
- Statistics (label them statistics, NOT prices):
  - Granola: "$1.25 billion — Valuation within three months of the rebrand, following a $125m investment." (NOTE: the Granola detail page shows "$1.5 billion" — a discrepancy, see §12.)
  - Wise: "15 million — Customers around the world"; rebrand "rolled out in 175 countries".
  - Papier: "2,500 — Target stores" ("The new brand helped Papier secure listings in every Target store").
  - Palmetto: "25× — Solar sales soared by 25×".
  - Tilt: "70% ↑ — Higher click through rates on Meta".
  - Marshmallow: "$2 billion — Valuation in 2025 after becoming profitable for the first time".
- Then the "All partnerships" link.
- Granola is also described as the "second-fastest-growing software brand in the world" (statistic).

### 7.4 Happenings (homepage)
- Black pill link "There's more happening" to /happenings/, followed by three cards (card titles "tidak tercatat" — honest placeholders).

### 7.5 Newsletter (all pages)
- H2: "From the Oakhaven Studio Collective to your inbox".
- Form: label/placeholder "Your email address" (required textbox), "Sign up" button.
- Notes: "We'll never share your details anywhere else." and "This site is protected by reCAPTCHA and the Google Privacy Policy and Terms of Service apply."
- The form was not filled in or submitted during observation — replicate as a non-functional form (submission prevented, honest note shown).

### 7.6 Footer contact block (all pages)
- H6: "Time to commit?"
- Four rows, each with a "Copy" button (not clicked during observation):
  - "New business — hello@oakhavenstudiocollective.example"
  - "Find us — The Bindery, 51–53 Hatton Garden, London EC1N 8HN"
  - "Call us — +44(0) 20 7836 4881"
  - "Email us — hello@oakhavenstudiocollective.example"
- To the right there is a photo of a lit lamp (labelled placeholder in the replica).

### 7.7 Footer (all pages)
- Links: Home, Partnerships, Approach, Happenings, Join, Contact, Planet, B Corp, Privacy Policy, "Cookies" button, "Join" pill, Instagram and LinkedIn, "Certified B Corporation" mark.
- Instagram: https://oakhavenstudiocollective.example
- LinkedIn: https://oakhavenstudiocollective.example
- Copyright: "© Oakhaven Studio Collective 2026".
- One unnamed footer link was not followed; its destination is "tidak tercatat" (replicated as a link labelled "tidak tercatat").

### 7.8 Approach
- Intro: "Average is easy. Most brands follow the path of least resistance. Dulled by consensus thinking. Destined to be ignored." and "We're not interested in average. Since 2007, we've been helping our partners use brand to define, create and commit to a different reality."
- "Our commitments": Quality comes before quantity; Strong opinions loosely held; A results business.
- "The journey to your different reality": 01 Define, 02 Create, 03 Commit, 04 Your different reality.
- Team: "If you're not ready to compromise, you're one of us" — the text mentions "47 creative experts"; 36 names are listed, only 4 verified: Janelle Alanguilan, Copywriter; Max Ottignon, Co-Founder; Matt Bland, Co-Founder; Matt Smith, Executive Creative Director. The other 32 names are "tidak tercatat" — do NOT invent names.
- Awards: "We don't care about awards until we're winning them" / "Humbled and proud" — awards 2007–2025: Brand Impact Awards, Awwwards, D&AD, Design Week, Dieline, Creative Review, Fast Company, Transform, The Lovie Awards, Masters of Marketing, The Guardian Travel Awards.

### 7.9 Partnerships (list page)
- H1: "All our partners have what it takes".
- Filter pills "Featured" (active) / "Everything", "See everything" link (not clicked).
- Ten featured cards: Granola, Wise, Papier, Palmetto, Tilt, Marshmallow, plus four more cards in the list including Omlet; the full "Everything" list was not opened, so its contents are "tidak tercatat" — replica: 10 cards (6 named + Omlet + 3 placeholders labelled "tidak tercatat").

### 7.10 Granola (partnership detail)
- H2 "Granola", H1 "Granola committed to human progress. With a viral rebrand and campaign that drove extraordinary growth."
- Collapsed "Show Chapters" button (not clicked).
- Sections: Overview / The Partnership, Define, The idea ("Granola is the AI notepad that helps you stay present so you can keep doing."), Create (Logo, Typography, Granola Script, Verbal identity, Findings & Illustrations, Digital), Commit, "The different reality" with a quote from Jack Cully, Founding Marketer, Granola (quote text "tidak tercatat"), "Thank you to a noteworthy team...", "This is not the end / Just the Oakhaven Studio Collective", "All partnerships".
- Detail-page statistic: "$1.5 billion — Valuation within three months of the rebrand, following a $125m investment." — DIFFERENT from the homepage card ("$1.25 billion"); reproduce both as observed, do not reconcile them (High anomaly, §12).

### 7.11 Happenings (list page)
- H1: "Updates and opinions from the Oakhaven Studio Collective".
- 12 cards on first load + "Load more" button (not clicked, further items "tidak tercatat").
- Verified cards:
  - Work — "All the way up to eleven: Optimizely first look"
  - Opinion — "The Granola rebrand shows the importance of humanity in an age of AI mediocrity" (Max Ottignon, published in The New Yorker)
  - Interview — "How Free Soul speaks to women while honouring the complexity of their lived experiences" (Eloise Pates for The Subtext)
  - Opinion — "Is the era of boring product design over? Why tech brands are betting on design to stand out." (Max Ottignon for Digital Frontier)
- One card links externally to https://oakhavenstudiocollective.example
- Other Happenings titles were cut off — replica: 4 verified cards + 8 honest placeholders "tidak tercatat", do not invent titles.

### 7.12 Join
- H1: "Good at what you do? You'd be great here." (pale turquoise background).
- Intro (summarised in the report): a place that cares less about what is and more about what could be, world-class creative without prima donnas.
- "We're serious about benefits" ("As a Certified B Corp we put our people first…").
- Ten role links, each to /join/&lt;role&gt;: Designer, Senior Designer, Design Director, Creative Director, Senior Programme Manager, Senior Client Manager, Client Partner, Senior Client Partner, Freelancers, Internships.
- Unlabelled Previous/Next carousel buttons (not clicked; their function is "tidak tercatat").
- Only join/designer.html is built as a role page; other roles are links to an honest "tidak tercatat" placeholder (do NOT build 10 role pages with invented content).

### 7.13 Designer role
- "Salary: From £35,000 depending on experience", "Location: London", "Type: Full time", "Team: Design".
- "Apply now" button to https://oakhavenstudiocollective.example (not opened — replicate as a link only).
- Other roles' salaries are "tidak tercatat".

### 7.14 Planet
- H1: "Planet Commitment" (olive/gold background).
- Net zero emissions: net zero by 2030; UNFCCC Race to Zero pledge.
- Zero waste: Refuse, Reduce, Reuse, Recycle, Rot, Recovery.
- Net single use plastic.
- Engagement.

### 7.15 B Corp
- Eyebrow "Walking the walk", H1 "We're proud to be a B Corp" (sage-green background).
- B Corp since April 2023, an 18-month process, founded 2007; contact hello@oakhavenstudiocollective.example; "Impact Reports" links — "B Corp Impact report 2024" and "B Corp Impact report 2023" (report contents not opened — "tidak tercatat").

### 7.16 Privacy
- H1: "Privacy Policy".
- Eleven sections (heading + honest placeholder, paragraph contents not verified verbatim): Who we are; How we collect your personal data; The personal data we collect; How we use your personal data; Sharing your personal data; International transfers; How long we keep your data; Your rights; Cookies; Changes to this Privacy Policy; Contact us.
- Contact: hello@oakhavenstudiocollective.example; mentions Campaign Monitor and ico.org.uk.

### 7.17 Not found (404)
- Title "404 | Oakhaven Studio Collective", H2 "404 Page not found", H1 Hunter S Thompson quote: "The Oakhaven Studio Collective... there is no honest way to explain it because the only people who really know where it is are the ones who have gone over it.", attribution "Hunter S Thompson / Gonzo journalist & cartographer of the Oakhaven Studio Collective", black-and-white photo of Thompson (labelled placeholder).

## 8. COMPONENTS & INTERACTIONS

- Pill navigation: the current-page pill is black, the others pale mint; clicking navigates between pages.
- Hero: animated CSS/JS colour field (moving gradient + follows the cursor), NOT a video.
- Partnership cards: hovering over a card image shows a small black "More" pill that follows the cursor (seen on Wise).
- Scroll reveal: partnership cards and headings appear/expand as they enter the viewport; card headings look grey before turning black on scroll.
- The giant cropped wordmark is cropped as the page scrolls.
- Filter pills "Featured" / "Everything" and the "See everything" link: not clicked — their behaviour is "tidak tercatat".
- "Load more" (Happenings): not clicked — further items are "tidak tercatat".
- "Show Chapters" (Granola): collapsed, not clicked — its contents are "tidak tercatat".
- Previous/Next carousel buttons (Join): unlabelled, not clicked — their function is "tidak tercatat".
- "Copy" buttons (contact block): not clicked during observation — replica: buttons that copy the text via JS.
- Cookie banner: heading "We use cookies"; close button "×"; buttons "Show Details", "Reject All non-essential" (shown visually as "Reject All") and "Accept All". No body text is visible in the banner. Not clicked; the detail panel is "tidak tercatat" — replica: buttons close the banner; "Show Details" opens a panel labelled "tidak tercatat".
- Newsletter form: the only form; required textbox "Your email address", "Sign up" button; submission prevented, honest note shown.
- Original photos are replaced with labelled placeholder panels on all pages.
- NO &lt;video&gt; element in any build file.

## §8A. ANIMATION MOVEMENTS

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Bidang warna animasi hero homepage | Load halaman, berlanjut terus; pusat mengikuti kursor | Bidang gelap hijau/biru/hitam terus berubah, garis kuning, hijau, dan ungu memancar, berbeda di setiap screenshot selang beberapa detik; pusatnya tampak mengikuti kursor | tidak tercatat | V |
| 2 | Pil "More" mengikuti kursor di kartu partnership | Hover di atas gambar kartu partnership | Pil "More" hitam kecil muncul dan mengikuti posisi kursor di atas gambar kartu (terlihat di Wise) | tidak tercatat | V |
| 3 | Kartu partnership dan heading muncul/mengembang saat masuk tampilan | Scroll — elemen masuk viewport | Kartu dan heading muncul/mengembang; heading kartu tampak abu-abu sebelum berubah hitam saat scroll | 300ms, cubic-bezier(.4, 0, .2, 1), delay 50ms | V |
| 4 | Wordmark raksasa terpotong saat scroll | Scroll halaman | Wordmark "Oakhaven Studio Collective" raksasa terpotong/bergerak saat halaman di-scroll | tidak tercatat | V |
| 5 | Filter "Featured" / "Everything" dan link "See everything" (Partnerships) | Klik — tidak diklik saat observasi | Perilaku setelah klik tidak teramati | tidak tercatat | B |
| 6 | Tombol "Load more" (Happenings) | Klik — tidak diklik saat observasi | Item selanjutnya tidak teramati | tidak tercatat | B |
| 7 | Tombol "Show Chapters" (Granola) | Klik — tidak diklik saat observasi | Panel terlipat tidak dibuka; isinya tidak teramati | tidak tercatat | B |
| 8 | Tombol carousel Previous/Next (Join) | Klik — tidak diklik saat observasi | Fungsi tombol tanpa label tidak teramati | tidak tercatat | B |
| 9 | Tombol "Copy" (blok kontak) | Klik — tidak diklik saat observasi | Aksi salin tidak teramati | tidak tercatat | B |
| 10 | Panel detail cookie ("Show Details") | Klik — tidak diklik saat observasi | Isi panel detail tidak teramati | tidak tercatat | B |
| 11 | Submit form newsletter | Submit — tidak diisi/dikirim saat observasi | Perilaku setelah submit tidak teramati | tidak tercatat | B |
| 12 | Preloader / loader | Load halaman | Tidak terlihat; paint pertama homepage adalah frame putih kosong, lalu bidang hero animasi | tidak tercatat | X |
| 13 | Counter animasi pada statistik | Scroll — tidak teramati | Statistik tampil statis; tidak ada angka menghitung naik yang teramati | tidak tercatat | X |
| 14 | Marquee, kata berputar, teks bergerak, autoplay carousel | — | Tidak ada marquee, kata berputar, counter animasi, autoplay carousel, atau teks bergerak lain yang teramati | tidak tercatat | X |
| 15 | Perubahan latar blok warna per halaman | Pindah halaman | Latar berubah per halaman (mint, turquoise, olive, sage, pink, putih) — latar statis, bukan gerakan | tidak tercatat | X |

§8A summary:

Documented: 4 movements. Not observed: 11 movements/elements.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://oakhavenstudiocollective.example — dicek terminal 27 Nov 2026, homepage 159.142 byte, CSS 2 file, total 234.428 karakter (app-CWVMov8N.css 192.471; formie-theme.css 41.955).
- Font: ABCDiatype-Regular (sans) + ABCDiatypeExpanded-Bold + Grit-Regular (serif). File: ABCDiatype-Regular.woff2, ABCDiatypeExpanded-Bold.woff2, Grit-Regular.woff2.
- Warna token: teks utama #181f1f; putih #fff; mint #96ebeb; latar pucat #ebf7f3; biru #516fea; merah gelap #771d1d.
- Prompt box / elemen utama: tidak ada prompt box. Form newsletter (Formie) — tombol transition 0.15s cubic-bezier(0.4, 0, 0.2, 1) (`--fui-btn-transition-duration: 0.15s` di formie-theme.css). Tidak ada inline style `transition` di HTML mentah (0 ditemukan).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber (CSS/HTML) |
  |---|---|---|---|
  | Scroll-reveal `[data-reveal]` (opacity) | 300ms, delay 50ms | cubic-bezier(.4, 0, .2, 1) | app-CWVMov8N.css |
  | Fade-in `[data-fade-in][data-delay]` | 800ms, delay 500ms | tidak tercatat | app-CWVMov8N.css |
  | Modal (keyframes mmfadeIn / mmfadeOut / mmslideIn / mmslideOut) | 300ms | cubic-bezier(0, 0, .2, 1) | app-CWVMov8N.css |
  | Loading spinner (keyframes loading) | 500ms, linear, infinite | linear | app-CWVMov8N.css |
  | Transisi umum situs | 150ms (27×) / 300ms (26×) / 500ms (4×) | cubic-bezier(.4, 0, .2, 1) tersering (52×) | app-CWVMov8N.css |
  | Tinggi elemen | 350ms | ease | app-CWVMov8N.css |
  | Tombol form (Formie) | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | formie-theme.css |
- Layout & mobile: container max-width 1800px (2300px pada ≥2300px); `.wrapper` padding 1rem HP / 2rem pada ≥768px; H1 `.text-h1`: 44px (base) / 48px ≥480px / 64px ≥768px / 82px ≥1200px / 106px ≥1800px / 144px ≥2300px, line-height 1.1; grid di HTML mentah: grid-cols-2 / md:grid-cols-2; breakpoint 480 / 768 / 1200 / 1800 / 2300 px; radius tersering 54px (14×), lalu .25rem, 50%; font-size tersering 20px, 30px, 16px.
- Yang BELUM TERAMATI: durasi bidang warna animasi hero (durasi file video tidak ada di HTML/CSS); durasi pil "More" mengikuti kursor; durasi wordmark terpotong saat scroll; tidak ada `--default-transition-duration` di CSS; tidak ada aturan `prefers-reduced-motion` di CSS.
- Catatan: HTML mentah berisi 1 video opening (`#video-opening-sequence`, autoplay, muted, loop, h-[100lvh]) + 13 video `data-inview` (autoplay, muted, loop) + 1 canvas WebGL (`#canvas`, hidden, fixed) — BERBEDA dari observasi browser batch 18 yang mencatat "TIDAK ada elemen <video>"; perlu verifikasi ulang.

## 9. FLOWS

- Newsletter: enter "Your email address" (required) → click "Sign up" → post-submit behaviour is "tidak tercatat" (replica: submission prevented, honest note shown).
- Copy contact: click "Copy" next to a contact row → copy action is "tidak tercatat" during observation (replica: copies the text via JS).
- Cookie: banner appears on every page → "Accept All" / "Reject All" closes the banner; "Show Details" opens a panel labelled "tidak tercatat"; "×" closes the banner.
- Apply for the Designer role: click "Apply now" → external link https://oakhavenstudiocollective.example (not opened).
- There is no cart/checkout/login flow on this site.

## 10. RESPONSIVE

- Only desktop was observed (viewport 1919×998).
- Mobile/tablet layout is "tidak tercatat" — do not guess; the replica uses a generic responsive layout (cards stack on narrow screens) and records this limitation in the difference report.

## 11. WHAT DOES NOT EXIST

- NO pricing page — no pricing link in the header/footer and no service prices anywhere; /pricing/ is a 404. Do not build pricing.html.
- NO standalone /about/ (redirects to /approach); do not build about.html.
- NO /blog/ (404; equivalent: Happenings); do not build blog.html.
- NO /careers/ (404; equivalent: Join); do not build careers.html.
- NO contact form on the Contact page — do not build a form in contact.html.
- NO separate hero CTA button on the homepage.
- NO preloader/loader.
- NO &lt;video&gt; element, play button, autoplay indicator, or duration on any page.
- NO marquee, rotating words, animated counter, or autoplay carousel.
- NO body text visible in the cookie banner.

## 12. WHAT IS NOT CERTAIN

- All animation/loader durations are "tidak tercatat".
- Mobile layout (desktop only, viewport 1919×998).
- Anything behind sign-in.
- Pages/links not opened: partnership details other than Granola; Happenings articles other than Optimizely; B Corp Impact report 2024/2023 contents; the Teamtailor "Apply now" page.
- Controls not clicked: "See everything", "Everything" filter, "Load more", "Show Chapters", Previous/Next buttons, "Copy" buttons, cookie "Show Details".
- Full text of truncated paragraphs (one-sentence partnership card descriptions, Optimizely article body, Jack Cully quote text, full Join intro, Privacy paragraph contents).
- The exact function of two unlabelled buttons on Approach and the unnamed footer link.
- Whether any unnamed partnership detail link is a video.
- The full Happenings list beyond the 4 verified titles; the full "Everything" Partnerships list beyond the 10 cards.
- 32 of the 36 team names on Approach are "tidak tercatat".
- **High anomaly — Granola:** the homepage card reads "$1.25 billion — Valuation within three months of the rebrand, following a $125m investment." while the Granola detail page reads "$1.5 billion — Valuation within three months of the rebrand, following a $125m investment." Reproduce both figures exactly where they appear; do not reconcile them.
