# Final Replica Prompt — Cinder Works House

- **URL:** https://cinderworkshouse.example
- **SITE TYPE:** Inspiration gallery
- **Observation date:** 26 Nov 2026 (Thursday, 09:44–09:54 +03 Asia/Riyadh, desktop viewport 1919×998, live observation by Agot)
- **Note:** hex values are visual estimates.
- **Source:** ~/workspace/replika-website-270/inspeksi-visual-batch17-2026-11-26.md, Cinder Works House section (Godly #85, 2145-template project).
- **Language note:** the inspection report was written in British English; page strings quoted below are verbatim, and "tidak tercatat" is used where the report requires it.

## Role

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends — analysing and rebuilding a website to match the original exactly 1:1.

## Goal

Rebuild Cinder Works House (https://cinderworkshouse.example) so it matches the original site EXACTLY 1:1 — appearance, text, numbers, colours, layout, components, animation, and behaviour — without adding, changing, or "improving" anything.

## Ground rules

1. The audit prompt is NOT the replica prompt. Record facts, then rebuild from those notes.
2. Work in 5 phases in order: KNOW THE SITE TYPE → OBSERVE → SPECIFY → BUILD → VERIFY. Do not build before observation is complete and the specification is written.
3. Copy text VERBATIM. Do not paraphrase, summarise, or change capitalisation or punctuation. Do not "fix" typos in the original. Do not change numbers, prices, or dates.
4. Do NOT add anything: no extra section, page, text, button, form, pop-up, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or other decoration not in the specification.
5. Do NOT change the interaction model. If the original shows all rows at once, do not make an accordion. If the original is a carousel, do not make it scroll-pinned.
6. Do NOT change page architecture. A multi-page site stays multi-page.
7. Do NOT move elements. A date that belongs to a section stays in that section, not in the footer.
8. Do NOT change font weight. If the original is medium, do not make it extra-bold.
9. If a detail is uncertain, pick the version closest to the original, do NOT invent, and write it in the NOT YET CERTAIN section.
10. Copyrighted photos: describe them and use labelled placeholder panels instead, and record that as a difference in the verification report.

## 1. IDENTITY

- **Site name:** Cinder Works House
- **URL:** https://cinderworkshouse.example
- **SITE TYPE:** Inspiration gallery
- **Observation date:** 26 Nov 2026
- **Homepage title:** "Cinder Works House"
- **Short description:** A place to save and share visual inspiration — references curated by designers, saved in one click and sorted into boards; also a template Cinder Works House, Design Masterclass, Portfolio, Teams, and Cinder Works House MCP.

## 2. SITE MAP

A MULTI-PAGE site. Pages to replicate:

| Page | Original URL | Replica file |
|---|---|---|
| Homepage | https://cinderworkshouse.example | index.html |
| Pricing / Upgrade | https://cinderworkshouse.example and https://cinderworkshouse.example (load the same page; title "Plans and pricing – Cinder Works House"; the header "Pricing" link points to /upgrade/?source=nav_bar) | pricing.html |
| Contact | https://cinderworkshouse.example (title "Contact us – Cinder Works House") | contact.html |
| Blog | https://cinderworkshouse.example (title "Cinder Works House Blog") | blog.html |
| About ("How it started") | https://cinderworkshouse.example — opens as an article OVERLAY above the blog list, with a "Close article" button | Overlay section in blog.html (not a separate page) |
| Cinder Works House | https://cinderworkshouse.example redirects to https://cinderworkshouse.example (title "Cinder Works House") | marketplace.html |
| Not found (black 404) | https://cinderworkshouse.example and https://cinderworkshouse.example — both show the black "Not found" page | not-found.html |

How each page is reached:

- Homepage header: logo "Cinder Works House", "Features", "Teams", "Pricing" (href /upgrade/?source=nav_bar), Instagram and X icons, "Log in", black pill button "Join for free".
- Homepage footer: columns "About us" (How it started, Features, Pricing, Keyboard Shortcuts, Students Discount, Blog, FAQ, Contact us); "Downloads" (iOS App, Android App, Figma Plugin, Chrome Extension, Safari Extension, Firefox Extension, Edge Extension); "Features" (Create your site, For Teams, Cinder Works House, Design Workshop, Cinder Works House MCP); "Social" (Instagram, X, Threads, YouTube, plus three icon-only links). Bottom: "Terms", "Privacy", "Copyright", "Made with love by Immigrants." There is NO "Careers" link in any footer.
- Contact header (dark page): "Cinder Works House", "Features", "Cinder Works House", "MCP", "Log in", "Join for free".
- Blog header: "Blog", "Inspiration" (link to https://cinderworkshouse.example), "Cinder Works House" (link to https://cinderworkshouse.example), logo "Cinder Works House" in the centre, "cinderworkshouse.example ↗".
- Cinder Works House header: H1 "Cinder Works House"; "Search" box; links "Favorites", "Log in", "Cart".
- Behind sign-in: an individual Save detail page (e.g. https://cinderworkshouse.example linked from the homepage gallery) returns the black "Page not found" page ("Back to Home") when opened signed out — the gallery item itself cannot be viewed publicly without sign-in. The "Log in" / "Join for free" flows were not opened.
- /about/ and /careers/ = BLACK 404 ("This may have been deleted, or it's private.", "Back to Home") — there is no linked "About us" page; the footer link "How it started" is the About equivalent. No Careers link was found in any header or footer that was opened.

## 3. COLOUR PALETTE

Hex values are visual estimates (not values from a stylesheet).

| Colour | Estimated hex | Used for |
|---|---|---|
| White | #FFFFFF | Main background of Homepage, Pricing, Blog, Cinder Works House |
| Black | #000000 | "Join for free" / "Get Pro" pill buttons, main text, 404 page, Contact page |
| Near-black / charcoal | #111111 | Contact page (dark/black), dark pill header on Contact, 404 page |
| Very light grey | #F5F5F5 | Placeholder panels / card backgrounds |
| Light grey | #E5E5E5 | Dividers, card borders |
| Medium grey | #888888 | Secondary text, labels |
| Dark grey | #333333 | Secondary body text |

No bright accent colour was recorded as dominant; the site is dominated by black and white, with coloured photos/thumbnails as the visual accent. Original photos are replaced by labelled placeholder panels in the replica.

## 4. TYPOGRAPHY

- **Display / headings:** grotesque sans-serif, medium–bold weight (as observed), large H1/H2, left-aligned (hero) and centre-aligned on some closing sections — exact weight was not recorded, do not make it extra-bold.
- **Body:** sans-serif, regular weight, relatively smaller than headings, comfortable line-height.
- **Mono / label font:** no prominent mono font was recorded.
- **Alignment:** hero left-aligned; pricing cards left-aligned; closing H2 centre-aligned (as observed on "Your library, without limits.").
- **Capitalisation:** copy verbatim — e.g. "Go Pro. Save without limits.", "The best place to save and share inspiration", "Cinder Works House — Made for visual minds".

## 5. GENERAL LAYOUT

- Centred container with a maximum width (observed on desktop 1919×998); side padding; generous spacing between sections.
- One-row header; light header on the homepage, dark pill header on Contact over a dark background.
- Cards with rounded corners (medium–large radius on pill buttons and cards); thin dividers between sections.
- Card grids: Pricing 3-column plan cards; Cinder Works House product grid; Blog article list in a single column / list.
- No preloader, no cookie banner.

## 6. SECTION ORDER PER PAGE

### 6.1 Homepage (index.html)

1. Header
2. Hero — H1 "The best place to save and share inspiration" + subtext + "Join for free" and "See plans" buttons + "Trusted by designers at" logo row
3. Reviews carousel (tablist "Reviews", 8 tabs)
4. H2 "Finding the right reference took hours. Now it's one search." + 6 gallery "Save" links
5. H2 "Give your AI agents taste." + Claude / ChatGPT / Cursor / Figma / Flora logos
6. H2 "More than a place to save." — Cinder Works House + Design Masterclass cards
7. H2 "Turn your saves into your portfolio." + H3 "Get hired as a designer on Cinder Works House."
8. H2 "One library for the whole team." + 4 H3s + "Sound on" button beside a portrait photo
9. H2 "Go Pro. Save without limits." — 3 summary plan cards + "Compare all plans" link
10. Footer "Cinder Works House — Made for visual minds"
11. Floating "Get the app" card (bottom right)

### 6.2 Pricing (pricing.html)

1. Header
2. H1 "Go Pro. Save without limits." + subtext + "Yearly, save 25%" (default) / "Monthly" toggle
3. 3 plan cards (Pro / Portfolio / Team)
4. "Trusted by designers at" logo row (same, rotating)
5. Reviews carousel (same 8 reviewers)
6. "Sound on" media
7. H2 "Join a community built and maintained by designers who love inspiration. No ads. No algorithms. Your membership keeps it that way."
8. H2 "Every plan, side by side." — comparison table
9. FAQ heading "Frequently asked questions" (8 collapsed questions) + "Still have questions? Contact us."
10. Closing H2 "Your library, without limits." + "Get Pro" button
11. Footer

### 6.3 Contact (contact.html)

1. Dark pill header
2. H1 "Contact us"
3. H2 "We'll get back to you as soon as we're ready for you!"
4. Tip box
5. Form (name / email / Message + reCAPTCHA + "Contact us" button)
6. Text below the form
7. Footer (dark)

### 6.4 Blog (blog.html)

1. Blog header
2. H1 "Design, taste & new features" + subtext
3. Featured carousel, 3 articles (dot navigation)
4. List of 20 articles
5. Blog footer
6. "How it started" article overlay (opened from the article list; "Close article" button)

### 6.5 Cinder Works House (marketplace.html)

1. Cinder Works House header + H1 "Cinder Works House" + "Search" box + "Favorites", "Log in", "Cart"
2. Categories All / Figma / After Effects / Collections / Bundles + "Filter" button
3. Product grid (video cards on the original site — labelled panels in the replica)
4. "Figma", "Jitter", "Collections" sections
5. H2 "All templates bundle" ("Best value") + H2 "Choose a bundle size"
6. H2 "Used by designers at the world's leading studios and brands." + statistics
7. Cinder Works House footer
8. Top-centre "All templates bundle" toast

### 6.6 Not found (not-found.html)

1. Black page: "Not found" / "This may have been deleted, or it's private." + "Back to Home" (for /about/ and /careers/; signed-out Save detail variant: "Page not found" + "Back to Home")

## 7. PER SECTION

### 7.1 Homepage — Header

Logo "Cinder Works House"; "Features", "Teams", "Pricing" (href /upgrade/?source=nav_bar); Instagram and X icons; "Log in"; black pill button "Join for free".

### 7.2 Homepage — Hero

- H1: "The best place to save and share inspiration" — with three small image thumbnails embedded in the headline, each with a "Show another save" button (3×). The buttons were NOT clicked during observation.
- Subtext verbatim: "References curated by designers, saved in one click and sorted into boards."
- Buttons: "Join for free" and "See plans".
- Photos/thumbnails: original photos are replaced by labelled placeholder panels in the replica.

### 7.3 Homepage — "Trusted by designers at"

Logo row ROTATES AUTOMATICALLY: sets of 8 logos change between observations. 5 sets were observed in the report:

- Set 1: Samsung, Disney, Microsoft, TikTok, Intuit, Atlassian, Square, Revolut
- Set 2: Nubank, L'Oréal, Puma, Wix, Squarespace, Wieden+Kennedy, Ogilvy, AKQA
- Set 3: R/GA, Frog, Mucho, Pentagram, Base, Monks, Instrument, &Walsh
- Set 4: Apple, Google, Porto Rocha, Nike, Adobe, Pentagram, Airbnb, Plaid
- Set 5: Red Antler, Meta, Instagram, Shopify, Amazon, Spotify, Netflix, Adidas

The rotation interval was not recorded on the original site. The replica cycles through all five sets every 5 seconds as a disclosed build choice (see §8A and the difference report).

### 7.4 Homepage — Reviews carousel

Tablist "Reviews", 8 tabs: Andre Souza, Ashley Gaunt-Seo, James Casey, Fabio Sasso, Mily McClelland, Michael Lashford, Ray Sison, Manvydas Kūgis.

Quotes observed (3):

- Fabio Sasso, "Founder of Abduzeedo" — "A visual feast curated by one of the most talented communities of designers, photographers and artists…" [terpotong — tidak tercatat]
- Andre Souza, "Product Designer at Apple" — "Rare to see an idea executed with this much restraint. Finding inspiration used to mean ads, noise a…" [terpotong — tidak tercatat]
- Ashley Gaunt-Seo, "Staff Product Designer at Monarch Money" — "Say goodbye to Pinterest. Cinder Works House is a game-changer for design inspiration, and with the templates and…" [terpotong — tidak tercatat]

The other 5 reviewers (James Casey, Mily McClelland, Michael Lashford, Ray Sison, Manvydas Kūgis): name only + "kutipan tidak tercatat" — their roles and quotes were not recorded in the report.

The carousel ROTATES AUTOMATICALLY (Fabio Sasso → Andre Souza → Ashley Gaunt-Seo between page loads); the interval was not recorded. The replica uses a 6-second interval as a disclosed build choice.

### 7.5 Homepage — "Finding the right reference took hours. Now it's one search."

- H2 verbatim: "Finding the right reference took hours. Now it's one search."
- Text (truncated on screen): "Every designer has a folder of screenshots nobody can find anything in. Cinder Works House turns it into a librar…" [terpotong — tidak tercatat]
- Six gallery "Save" links. Homepage gallery links point to not-found.html with an honest note (an individual Save detail page = 404 when signed out).

### 7.6 Homepage — "Give your AI agents taste."

- H2: "Give your AI agents taste."
- Text: "Cinder Works House MCP connects Claude, Cursor and any MCP-compatible tool to your library and to 6M+ curated ref…" [terpotong — tidak tercatat]
- Link "Connect MCP"; "Available on Pro & Team plans"; Claude, ChatGPT, Cursor, Figma, Flora logos.

### 7.7 Homepage — "More than a place to save."

- H2: "More than a place to save."
- Text: "Templates to start from and a masterclass to sharpen your eye, made by the people who curate Cinder Works House."
- Card "Cinder Works House" — "150+ motion and design templates made by Cinder Works House, ready to drop into your own work."
- Card "Design Masterclass" — "Nine episodes on visual design and craft, taught through real projects. Included with Pro."

### 7.8 Homepage — "Turn your saves into your portfolio."

- H2: "Turn your saves into your portfolio."
- Text: "Pick a template in Cinder Works House's easy-to-use portfolio editor, put your work next to the references that s…" [terpotong — tidak tercatat]
- Link "Create your site"; "Included in Portfolio".
- H3: "Get hired as a designer on Cinder Works House."
- H3 text: "Turn on Available for work and the studios looking at your saves and your site can reach you from yo…" [terpotong — tidak tercatat]

### 7.9 Homepage — "One library for the whole team."

- H2: "One library for the whole team."
- Text: "Shared boards everyone saves to, comments where the reference is, and a space that stays the team's…" [terpotong — tidak tercatat]
- Link "Create a team"; "Starts with 2 seats"; "Sound on" button beside a portrait photo (the "Sound on" media — no <video> element was verified: the replica is a labelled panel with a "Sound on" button, duration not recorded).
- H3 "Shared boards" — "Everyone saves into the team's boards, from the site, the extension or the app, and it's there for t…" [terpotong — tidak tercatat]
- H3 "Comments on saves" — "Talk about a reference where it sits: what works, which project it's for, what to try next."
- H3 "A team feed" — "A feed curated by your own people: what the team is saving, next to your own library."
- H3 "Seats and roles" — "Start with two seats and add one at a time. Admins invite members and manage roles; the team's name…" [terpotong — tidak tercatat]

### 7.10 Homepage — "Go Pro. Save without limits." (summary cards)

Summary cards on the homepage, 4 features each — shorter than the Pricing page:

- Pro "$9 /mo, Billed yearly" — "Unlimited saves and boards", "Private saves and boards", "Comments", "Right click save to desktop", "Get Pro" button
- Portfolio "$15 /mo, Billed yearly" — "All Pro features", "Create your site in minutes", "Made for creatives", "Exclusive templates", "Get Portfolio" button
- Team "$12 /seat/mo, Billed yearly" — "Starts with 2 seats", "+$12 / month per extra seat", "Admin roles", "Team customization", "Create team" button
- Link "Compare all plans".

### 7.11 Homepage — Footer

"Cinder Works House — Made for visual minds". Columns: "About us" (How it started, Features, Pricing, Keyboard Shortcuts, Students Discount, Blog, FAQ, Contact us); "Downloads" (iOS App, Android App, Figma Plugin, Chrome Extension, Safari Extension, Firefox Extension, Edge Extension); "Features" (Create your site, For Teams, Cinder Works House, Design Workshop, Cinder Works House MCP); "Social" (Instagram, X, Threads, YouTube, plus three icon-only links). Bottom: "Terms", "Privacy", "Copyright", "Made with love by Immigrants." There is NO "Careers" link in any footer.

### 7.12 Homepage — Floating "Get the app" card

Floating card, bottom right: "Get the app" / "Scan with your phone." with a QR code and a "Close" button. The close button was not clicked during observation; in the replica the card can be closed, and the QR code is a labelled placeholder panel.

### 7.13 Pricing — H1 and toggle

- H1: "Go Pro. Save without limits."
- Subtext verbatim: "Unlimited saves and boards, private collections, search by color or image, right-click saving from anywhere and MCP for your AI tools. Portfolio adds a site built from your saves; Team gives a studio one library."
- Billing toggle: "Yearly, save 25%" (default, selected) / "Monthly" (clicked once to record the monthly prices; no purchase was made).
- All prices are in "$" only in the build (do not write the three-letter currency code in any HTML/CSS/JS file).

### 7.14 Pricing — Prices

YEARLY (billed yearly):

- Pro "$9 /mo" ("Popular", "For individual creatives") — Unlimited saves and boards, Private saves and boards, Comments, Right click save to desktop, Figma plugin access. "Get Pro" button.
- Portfolio "$15 /mo" ("For creatives who need a site") — All Pro features, Create your site in minutes, Made for creatives, Exclusive templates, Connect your own domain. "Get Portfolio" button.
- Team "$12 /seat/mo" ("For studios & agencies") — Starts with 2 seats, "+$12 / month per extra seat", Admin roles, Team customization, All Pro features. "Create team" button.

MONTHLY (billed monthly):

- Pro "$12 /mo", Portfolio "$19 /mo", Team "$16 /seat/mo" ("+$16 / month per extra seat"). Monthly features are the same as yearly (no separate monthly feature list was recorded).

No €, £, or other currency was shown on any page that was opened.

### 7.15 Pricing — Comparison table "Every plan, side by side."

H2: "Every plan, side by side."

- "Browsing and saving": Saves "Unlimited" (all plans), Boards "Unlimited" (all plans), "Private saves and boards", "Right click save to desktop", "Dropbox backup".
- "Collaboration": "Comments", "Collaborative boards" ("Up to 4 people" Pro/Portfolio, "Whole team" Team), "Seats" ("1", "1", "From 2"), "Admin roles" (— / — / included), "Team customization" (— / — / included).
- "Site and tools": "Portfolio site with your own domain" (— / included / —), "Figma plugin", links "API and MCP access" and "Design course".
- The per-plan tick allocation for Private saves, Right click save, Dropbox backup, Comments, Figma plugin, API/MCP, and Design course was NOT spelled out in the page text — not recorded. In the replica write "tidak tercatat"; do not invent it.

### 7.16 Pricing — FAQ and closing

- FAQ heading: "Frequently asked questions" with 8 collapsed questions: "What is Cinder Works House?", "How often does inspiration get updated?", "Do you offer discounts for students or educators?", "What forms of payment do you accept?", "Can I cancel my subscription?", "How do I switch my plan?", "What's the difference between the Team plan and the Enterprise plan?" (the Enterprise plan is only mentioned here; no Enterprise price was seen — do not create an Enterprise page), "What is your refund policy?"; "Still have questions? Contact us."
- FAQ answers were not opened — not verified. In the replica write the question only + "jawaban tidak terverifikasi".
- Closing H2: "Your library, without limits." — "Every save stays yours, and you can change plans or cancel anytime." "Get Pro" button.
- Other Pricing sections: "Trusted by designers at" (the same rotating logo row); reviews carousel (the same 8 reviewers); "Sound on" media; H2 "Join a community built and maintained by designers who love inspiration. No ads. No algorithms. Your membership keeps it that way."

### 7.17 Contact

- DARK/BLACK page; dark pill header: "Cinder Works House", "Features", "Cinder Works House", "MCP", "Log in", "Join for free".
- H1: "Contact us"
- H2: "We'll get back to you as soon as we're ready for you!"
- Tip box: "Tip: As you describe your question, we'll suggest relevant help articles that might solve your issue instantly."
- Form (seen only, NOT filled in): "What's your name?" (textbox "name", required), "What's your email address?" (textbox "email", required), "Message" (textbox, placeholder "Describe your question or issue. We'll suggest relevant help articles as you type..."), reCAPTCHA widget "I'm not a robot", submit button "Contact us".
- The reCAPTCHA in the replica is a STATIC labelled PLACEHOLDER, NOT a solvable challenge. The form is not submitted in the replica.
- Below: "You can also browse our complete FAQ or check out our community guidelines."
- No prices.

### 7.18 Blog

- Header: "Blog", "Inspiration" (link to https://cinderworkshouse.example), "Cinder Works House" (link to https://cinderworkshouse.example), logo "Cinder Works House" in the centre, "cinderworkshouse.example ↗".
- H1: "Design, taste & new features"; subtext: "This is where we share the latest with our community."
- Featured carousel, 3 articles with dot navigation (first: "Give your agent taste" by Andre; second: "Built by immigrants in America" by Andre; the third was not named in the report — in the replica the third slide uses "The making of the new Cinder Works House app", a title recorded in the list, with an honest note that the third featured order was not verified).
- Article list (title — date), 20 articles:
  1. "Give your agent taste — Aug 26, 2026"
  2. "Built by immigrants in America — Aug 21, 2026"
  3. "The making of the new Cinder Works House app — Jul 20, 2026"
  4. "Cinder Works House MCP — Aug 26, 2026"
  5. "Cinder Works House on iOS 26 — Jul 18, 2026"
  6. "Behind the Design Workshop — Jul 14, 2026"
  7. "10 Years of Cinder Works House — May 2, 2026"
  8. "A brand new Cinder Works House app is here — Apr 28, 2026"
  9. "One more thing… — Apr 27, 2026"
  10. "The making of the Cinder Works House brand — Apr 21, 2026"
  11. "An early look at Cinder Works House's new app — Apr 4, 2026"
  12. "Cinder Works House at Adobe MAX 2025 — Oct 29, 2025"
  13. "Make it move — Oct 24, 2025"
  14. "Inspiration, not algorithms — Oct 10, 2025"
  15. "Introducing Cinder Works House MCP — Oct 6, 2025"
  16. "Say hello to Cinder Works House's new app — Sep 29, 2025"
  17. "Cinder Works House at Figma Config 2025 — May 7, 2025"
  18. "The story behind how we built Cinder Works House — Mar 24, 2018"
  19. "How to build a better moodboard — Mar 16, 2018"
  20. "How we use Cinder Works House internally — Jan 23, 2018"
- Blog footer: "© Cinder Works House, Inc. 2026", "Don't forget to have fun.", "Made with love by Immigrants".
- No prices, no form, no video element was seen on the Blog.

### 7.19 About — "How it started" (article overlay)

- URL: https://cinderworkshouse.example (title: "The story behind how we built Cinder Works House — Cinder Works House Blog"). Opens as an article overlay above the blog list, with a "Close article" button.
- H1: "The story behind how we built Cinder Works House", "Mar 24, 2018", "How we started our product in December 2015 and launched it in 18 months."
- Sections (all level-1 headings): "The Idea", "Execution", "The future".
- Verbatim statistics: "close to 11,000 active users, 1.2M images", "probably spending around 3000+ hours in the past 18 months", "around 80 beta testers", "these guys are nuts" / "…and honestly, we probably are."
- Signed: "Cheers, Andre and Ramon".
- Links: "Join Cinder Works House", "Download Extension", "Download Mobile App".
- "Read next": "Give your agent taste — Aug 26, 2026", "Built by immigrants in America — Aug 21, 2026", "The making of the new Cinder Works House app — Jul 20, 2026".
- Article content beyond the headings/statistics was NOT recorded: in the replica write the headings + statistics + an honest note that the paragraph content was not recorded.
- No prices on this page.
- The About story has a YouTube iframe embed, "Cinder Works House - The best way for you to save and share inspiration." — not played; duration not recorded. In the replica the embed is replaced by a labelled panel (no YouTube iframe is loaded).

### 7.20 Cinder Works House

- URL: https://cinderworkshouse.example redirects to https://cinderworkshouse.example (title "Cinder Works House").
- H1: "Cinder Works House"; "Search" box; links "Favorites", "Log in", "Cart".
- Categories: "All", "Figma", "After Effects", "Collections", "Bundles"; "Filter" button.
- The product grid is video cards on the original site — in the replica as LABELLED PANELS (NO <video> tag), with name + price:
  - Figma Motion: "Stack", "Feel the Scroll", "Scale", "Swipe", "Mask", "Grid", "Cards", "Backdrop", "Browse Stack", "Zoom", "Carousel" — each "$39" with "$59" struck through.
  - After Effects items: "$49"–"$69" (struck through "$59"–"$99"). Individual After Effects item names were not recorded in the report (only the video names "Resize", "Gate" are mentioned in the Video section).
  - Figma items: "$19" (struck through "$29").
  - Collections/Bundles: "$99"–"$1,499" (struck through "$119"–"$3,599").
- Bundle section: H2 "All templates bundle" ("Best value") — "Get every After Effects and Figma template, plus exclusive soundtracks." "$3,599" struck through, "$1,499", "Save $2,100", link "Get the bundle".
- H2 "Choose a bundle size" — "15 Templates Bundle $399 $459, $27 each", "30 templates Bundle $799 $999, $27 each", "40 templates Bundle $899 $1,099, $22 each", "50 templates Bundle $999 $1,099, $20 each", "All templates bundle $1,499 $3,599, $10 each". (The first price is the sale price, the second is the struck-through price, per the report.)
- Sections "Figma", "Jitter", "Collections" (the detail of these sections was not recorded in the report — write the section names only).
- H2: "Used by designers at the world's leading studios and brands."
- Statistics: "1.4M+ Cinder Works House users", "100+ Templates", "Lifetime Access", "Instant Delivery".
- Cinder Works House footer: "Beauty for everyone by Cinder Works House.", Links (About us, Licenses, Blog, Refunds Policy, Contact us, Privacy Policy, Terms of Services), Social (Instagram, TikTok, X, Facebook, Threads, YouTube), app/extension links, "Terms", "Privacy", "Refunds", "© 2026 Cinder Works House".
- Top-centre toast: "All templates bundle" / "Every template for $1,499 · Save $2,100" with a "Close the bundle offer" button — closable in the replica.
- All prices are in "$"; no €/£ was seen.

### 7.21 Not found (black 404)

- /about/: black page "Not found", "This may have been deleted, or it's private." with "Back to Home".
- /careers/: the same black "Not found" page ("This may have been deleted, or it's private.", "Back to Home").
- Signed-out Save detail: black page "Page not found" ("Back to Home").
- No prices.

## 8. COMPONENTS & INTERACTIONS

- **Pricing billing toggle:** "Yearly, save 25%" (default) / "Monthly" — changes plan prices (Pro $9 ↔ $12, Portfolio $15 ↔ $19, Team $12 ↔ $16 per seat; Team "+$12 / month per extra seat" ↔ "+$16 / month per extra seat").
- **Reviews carousel:** 8 tabs; clicking a tab changes the quote; auto-rotation between page loads (interval not recorded).
- **"Trusted by designers at" logo row:** sets of 8 logos change automatically between observations (interval not recorded).
- **Blog featured carousel:** 3 articles, dot navigation; auto-advance NOT verified — replica is manual only.
- **"Show another save" buttons (hero, 3×):** swap the headline thumbnail; NOT clicked — the replica is a button that swaps the placeholder thumbnail, and the swap animation was not observed.
- **"Sound on" button:** beside a portrait photo in the "Why upgrade?" media (Homepage and Pricing); no <video> element, play button, autoplay status, or duration was verified.
- **Pricing FAQ:** 8 collapsed questions (accordion); answers were NOT opened during observation.
- **Cinder Works House categories + "Filter":** categories All / Figma / After Effects / Collections / Bundles; the "Filter" button was not clicked during observation.
- **Cinder Works House toast:** "Close the bundle offer" closes the toast (not clicked during observation; closable in the replica).
- **"Get the app" card:** "Close" button closes the card (not clicked during observation; closable in the replica).
- **About article overlay:** "Close article" button closes the overlay.
- **Contact form:** not filled in / not submitted; reCAPTCHA is a static placeholder in the replica.
- **Cinder Works House search:** "Search" box was not filled in / submitted during observation.
- **Hover/scroll:** scroll/fade effects were not measured — not recorded.

### §8A: Gerakan animasi yang teramati/disebut di laporan

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Rotasi baris logo "Trusted by designers at" (set 8 logo berganti) | Otomatis, tanpa klik | Set logo berganti antar observasi (5 set teramati) | tidak tercatat | B |
| 2 | Rotasi otomatis carousel review (8 tab) | Otomatis antar load, tanpa klik | Review terpilih berubah (Fabio Sasso → Andre Souza → Ashley Gaunt-Seo) | tidak tercatat | B |
| 3 | Auto-advance carousel unggulan Blog (3 artikel, navigasi dot) | Otomatis (diduga) | Tidak terverifikasi apakah maju otomatis | tidak tercatat | B |
| 4 | Autoplay video kartu produk Cinder Works House (frame berubah antar screenshot) | Otomatis saat halaman dimuat | Frame video berubah terus-menerus, tanpa tombol play/kontrol | tidak tercatat | V |
| 5 | Penukaran thumbnail headline hero ("Show another save", 3×) | Klik tombol "Show another save" | Thumbnail ditukar; tombol tidak diklik saat observasi, animasi penukaran tidak teramati | 300ms cubic-bezier(.16,1,.3,1) (image-swap-in) | B |
| 6 | Media "Sound on" di samping foto potret (Homepage & Pricing) | Tombol "Sound on" (tidak diklik) | Menunjukkan klip video/audio; tidak ada elemen <video>, status autoplay, atau durasi yang terverifikasi | tidak tercatat | B |
| 7 | Pemutaran embed YouTube cerita About ("Cinder Works House - The best way for you to save and share inspiration.") | Klik play (tidak diputar) | Embed iframe YouTube, tidak diputar saat observasi | tidak tercatat | B |
| 8 | Loader / preloader | Load halaman | Tidak ada loader yang terlihat di halaman mana pun | tidak tercatat | X |

Documented: 1 movements. Not observed: 7 movements/elements.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://cinderworkshouse.example — dicek terminal 27 Nov 2026, homepage 176.069 byte, CSS 1 file, total 296.127 karakter.
- Font: saveeFont (Cinder Works House, var(--font-savee)) + saveeFontItalic + Roboto Mono (monospace). File woff2 ter-hash (nama file hanya terbaca "p.woff2" — nama font tidak terbaca dari nama file).
- Warna token: aksen #3E2DFF, hijau #22c55e, latar terang #F3F3F3; teks --color-foreground var(--color-base-gray-700) (terang) / var(--color-base-gray-300) (gelap); --color-accent var(--color-gray-800), --color-muted var(--color-gray-900).
- Prompt box / elemen utama: tidak ada form prompt box di homepage; 79 inline style transition di HTML mentah — transition-duration 300ms / 450ms / 600ms dengan transition-delay 0–665ms (stagger reveal). H1: class "text-[clamp(2.85rem,6.65vw,8.1rem)] leading-none font-medium", ukuran fluid 45,6–129,6px, max-w-7xl (1280px), rata tengah; landing reveal "transition-[opacity,translate] duration-1000 ease-out-expo" (1000ms, --ease-out-expo cubic-bezier(.16,1,.3,1)).
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber |
| Default transition | 150ms | ease | --default-transition-duration:.15s (CSS situs) |
| Title in | 300ms | cubic-bezier(.32,.72,0,1) | title-in / --animate-title-in (CSS) |
| Image swap in (thumbnail hero) | 300ms | cubic-bezier(.16,1,.3,1) | image-swap-in / --animate-image-swap-in (CSS + HTML: 3× di <img> thumbnail hero) |
| Image entrance | 1.5s | cubic-bezier(.16,1,.3,1) | image-entrance / --animate-image-entrance (CSS) |
| Chip in | 500ms | cubic-bezier(.32,.72,0,1) | chip-in / --animate-chip-in (CSS) |
| Color pop | 400ms | cubic-bezier(.34,1.8,.64,1) | color-pop / --animate-color-pop (CSS) |
| Color out / field dot out | 250ms | cubic-bezier(.4,0,1,1) | color-out / field-dot-out (CSS) |
| Float drift | 6s | ease-in-out, infinite | float-drift / --animate-float-drift (CSS) |
| Shimmer | 2.5s | linear, infinite | shimmer (CSS) |
| Slide in | 350ms | ease-in-out | slideIn (CSS) |
| Rail popup in | 400ms | cubic-bezier(.2,.9,.3,1.15) | railPopupIn (CSS) |
| Animated CTA in / out | 520ms / 420ms | cubic-bezier(.22,.86,0,1) / cubic-bezier(.32,.72,0,1) | animatedCtaIn / animatedCtaOut (CSS) |
| Scroll (strip template Cinder Works House) | 35s (CSS) / 36s (inline di HTML) | linear, infinite | --animate-scroll + style="animation-duration:36s" (CSS + HTML) |
| Caret | 1s | steps(2, jump-none), infinite | caret / --animate-caret (CSS) |
| Loading indicator grow | 1.3s | alternate, infinite, cubic-bezier(.7,0,.3,1) | loading-indicator-grow (CSS) |
| Spin / ping | 1s | linear / cubic-bezier(0,0,.2,1), infinite | spin / ping (CSS) |
| Pulse | 2s | cubic-bezier(.4,0,.6,1), infinite | pulse (CSS) |
| Duration classes | 0 / 75 / 100 / 150 / 200 / 300 / 350 / 450 / 500 / 700 / 1000ms | — | .duration-* (CSS) |
| Easing tersering: ease (83×), ease-out (21×), ease-in-out (7×), cubic-bezier(.32,.72,0,1) (5×).
- Layout & mobile: container hero max-w-7xl (1280px), pt calc(var(--nav-height)+7rem) HP / +4rem / +2.5rem (max-md / max-sm); grid 2 / 3 / 4 / 5 kolom, md:1–2, sm:1–2; breakpoint max-width 599 / 979 / 1024 / 1279 / 1599 px, min-width 600 / 980 / 1025 / 1600 / 2200 px; radius tersering 14px dan 28px (masing-masing 2×); prefers-reduced-motion: reduce ada (2 aturan + motion-reduce:animate-none di elemen).
- Yang BELUM TERAMATI: interval rotasi baris logo "Trusted by designers at" dan carousel review (tidak ada di CSS — digerakkan JS); auto-advance carousel unggulan Blog; durasi video kartu produk Cinder Works House; durasi media "Sound on" dan embed YouTube cerita About. Catatan: --animate-scroll 35s/36s adalah strip template Cinder Works House, BUKAN baris logo — jangan dipakai untuk baris logo.

## 9. FLOWS

- **Join / upgrade:** header "Join for free" / plan buttons "Get Pro" / "Get Portfolio" / "Create team" — the flow behind the click was not opened (no sign-up was performed).
- **Pricing toggle:** Yearly (default) → Monthly → plan prices change; back to Yearly → prices return.
- **Contact:** Fill in name → email → Message → reCAPTCHA "I'm not a robot" → "Contact us" button — the form was NOT filled in / submitted during observation; in the replica the form is not submitted.
- **Cinder Works House:** Search / pick a category / Filter → product cards → bundle → "Get the bundle" — no purchase was made; individual products were not opened.
- **Blog → About:** Click the article "The story behind how we built Cinder Works House" → article overlay opens → "Close article" button closes the overlay back to the blog list.
- **Homepage gallery → Save detail:** Click a gallery "Save" link → black "Page not found" page when signed out.

## 10. RESPONSIVE

- Only desktop was observed (viewport 1919×998). Mobile/tablet layout was NOT verified — not recorded, do not guess.
- The replica uses a basic responsive layout (grids fold on narrow screens) as a build choice, not as an observation claim.

## 11. WHAT DOES NOT EXIST

- Loader / preloader: does NOT exist on any page.
- Cookie banner / consent: does NOT exist on any page that was opened; no cookie/consent button was clicked.
- Enterprise page: does NOT exist (the Enterprise plan is only mentioned in the Pricing FAQ, with no price).
- Careers link: does NOT exist in any header or footer that was opened; /careers/ = black 404.
- Separate About page: does NOT exist (/about/ = black 404); its equivalent is the "How it started" article on the Blog.
- <video> elements on Homepage, Pricing, Blog, Contact: none appeared in the page content.
- Newsletter / subscription form: NOT recorded on the pages that were opened.
- Prices in €/£ or other currency codes: none on any page that was opened.

## 12. NOT YET CERTAIN

- Any duration (loader, logo rotation, review rotation, video length, any animation timing): not recorded.
- Mobile/tablet layout: only desktop was observed.
- Anything behind sign-in (individual Save pages, the "Log in" / "Join for free" flows): not opened.
- Pages/links not opened: Features, Teams, Keyboard Shortcuts, Students Discount, FAQ, Terms, Privacy, Copyright, app/extension download links, individual Cinder Works House products, "Design Workshop", "Cinder Works House MCP", "Create your site".
- Controls not clicked: hero "Show another save" buttons, FAQ accordion answers, "Sound on", Cinder Works House "Filter", blog carousel dots, "Get the app" close button, Cinder Works House toast close button.
- Truncated text wherever marked "[terpotong — tidak tercatat]" above.
- Per-plan tick allocation for Private saves, Right click save, Dropbox backup, Comments, Figma plugin, API/MCP, and Design course in the comparison table.
- The exact content of the "How it started" article beyond the headings and statistics quoted.
- The name of the third Blog featured carousel article.
- Individual After Effects item names in the Cinder Works House (only the price range was recorded).
- The detail of the Cinder Works House "Figma", "Jitter", "Collections" sections.
- The roles of the 5 reviewers whose quotes were not recorded (James Casey, Mily McClelland, Michael Lashford, Ray Sison, Manvydas Kūgis).
- Autoplay/muted/loop status and duration of Cinder Works House product videos.

## Build instructions

Build ONLY from this specification. Do not open the original site again to add anything beyond it.

- Build 6 pages: index.html, pricing.html, contact.html, blog.html, marketplace.html, not-found.html, plus one external style.css and one external script.js. NO inline <script>. NO preview files. NO <video> tag anywhere — Cinder Works House video cards are replicated as labelled panels.
- Replace original photos with labelled placeholder panels.
- Prices: write "$" only. Do NOT write the three-letter currency code in any HTML/CSS/JS file.
- No preloader (none was seen). No cookie banner (none was seen).
- Do not invent truncated text — mark it "[terpotong — tidak tercatat]".
- The "Trusted by designers at" logo row cycles through all five recorded sets every 5 seconds as a disclosed build choice; the reviews carousel auto-rotates every 6 seconds as a disclosed build choice; the Blog featured carousel is manual only.
- The Contact reCAPTCHA is a static labelled placeholder, NOT a solvable challenge; the Contact form is not submitted.
- The Cinder Works House toast ("Close the bundle offer") and the "Get the app" card ("Close") are closable.
- Gallery links on the homepage point to not-found.html with an honest note.
- Do NOT create an Enterprise page.
