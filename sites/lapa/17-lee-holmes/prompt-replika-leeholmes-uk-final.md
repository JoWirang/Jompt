# Camille Laurent Nine — Freelance UI/UX Designer Portfolio (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer. You rebuild the portfolio of Camille Laurent Nine (camillelaurentnine.example), a fictional freelance designer for clothing and music brands, exactly 1:1, without adding, changing or "improving" anything.

## Goal
Build one long self-contained `index.html` with in-page anchors (Work, Services, About, Testimonials, FAQ, Contact). English copy verbatim. For learning and design reference only.

## Rules
- Copy text verbatim, all-caps stays all-caps. Truncated texts end with "…" exactly as captured; never complete them.
- Keep numbers: "9+ YEARS", "(EST. 2017)", "1 — 2", "50%", "25%", "3+ weeks", "6+ weeks".
- Add nothing beyond this spec: no forms, newsletter, extra pages, badges or tickers. The cookie dialog exists: include it bottom right.
- The FAQ is an accordion with the first item expanded. Testimonials use Prev/Next buttons (no autoplay). Process is four clickable steps, not a static list.
- Keep one page with anchors. Keep "(SCROLL)" and the experience badge below the hero.
- The display headline is a huge condensed caps face; do not swap it for an extra-bold sans. The load-in pixel effect ends as normal readable text.
- Replace photos with labelled gradient placeholders. Do not invent testimonial quotes beyond those observed.

---

# Replica Specification

## §1 Identity
Camille Laurent Nine — camillelaurentnine.example — portfolio of a freelance UI/UX designer for fashion and music brands. Categories: Design, Portfolio, Software. Colours: white, black. Description: "Designer with 8+ years of experience. I design websites, apps and internal tools for independent fashion and music brands, and can build them too." (live page says 9+). Colours (estimates): white #FFFFFF background, black #000000–#111111 text, black pill buttons with white text, faint light grey plus/cross marks #E5E5E5–#EEEEEE scattered over the background, black cookie dialog with white text. Type: huge tall condensed caps display, small uppercase sans for nav/labels, regular sans body, ornate serif wordmark (generic stacks). Full-pill buttons.

## §2 Header
Left: wordmark "Camille Laurent Nine" (ornate serif). Centre: "◆ (AVAILABLE FOR NEW PROJECTS)". Menu "WORK", "SERVICES", "ABOUT". Right: black pill "Start a project →".

## §3 Hero
Label "UI/UX DESIGN FOR CLOTHING BRANDS". Headline "Websites and apps that just feel right." (with "Design." / "Build." / "Ship." / "THEIR SETUP" around it). Subcopy: "I design and build custom shops, and the tools behind them, for clothing brands. One person from first call to launch, so what you sign off is what goes live." Button "Book a call with Cam →". Below: "(SCROLL)". Badge "DESIGNER & DEVELOPER — 9+ YEARS EXPERIENCE". Bottom-right showreel: empty bordered rectangle. Scrolling one screen lands on a mostly white interstitial with a giant "Camille Laurent Nine" logo.

## §4 "CLIENTS" and "(WORK)"
"CLIENTS" — "1 — 2" — Night Shift Clothing logo, "+ NIGHT SHIFT CLOTHING +", portrait placeholder, showreel placeholder.
"(WORK)" — "Send email →". Card 1 "NIGHT SHIFT CLOTHING" — "Every product used to go from concept to release inside one spreadsheet. That was fine for product m…" with a product-management app interface. Card 2 "WELLSPRING" — "Website design for a charity selling merch and art to fund clean water, energy and food for indigeno…". Hovering the Night Shift link shows a large pixelated app preview over the left half.

## §5 "(PROCESS)" and "(SERVICES)"
Four clickable steps:
1. "1 We'll talk through your brand, your customers and what's not working. Then I'll send a quote and boo…"
2. "2 Design is the core of what I do. I'll research, map out the user flows and design the screens, then…"
3. "3 If you want me to build it, I will, so nothing gets lost in translation. If you've already got a dev…"
4. "4 Whoever builds it, I'll check it against the design before launch and stick around afterwards so y…"
Then "Sound good?" and "Book a call →".
Services: "WEBSITES AND STOREFRONTS" — "Shop and site design built around your brand rather than a theme you've had to bend to fit, with you…" / "APPS AND PRODUCT DESIGN" — "User flows, screens and design systems for apps that people actually find easy to use." / "THE TOOLS BEHIND THE SCENES" — "Sampling, approvals, release calendars and internal tools your team uses every day, redesigned so th…". Includes a Night Shift Product Management app visual.

## §6 "(TESTIMONIALS)" and "(ABOUT)"
Portrait of Rory Vale, "Night Shift Clothing", buttons "Previous testimonial" / "Next testimonial". "Next" advances to Tess Marlow, Founder of Brightfield Minds: "It's hard to articulate how fantastic my experience was working with Cam..."
About: "(EST. 2017)" — "Hey, I'm Camille Laurent Nine, a designer with 9+ years of experience." — "Mx. Camille Laurent Nine (Cam)" — "I got into alternative fashion around 2010 through a metalcore band, then found Night Shift, and I…" — "In my spare time I go to gigs and festivals, watch films, play video games, get tattooed (I'm still…"

## §7 "(FAQ)", contact, footer, cookie dialog
"Got more questions?" — "Book a call with Cam →". Eight questions, first expanded:
1. "How long does a project take?" — "Design projects usually take around 3+ weeks, and design and build is 6+ weeks. The exact timeline d…"
2. "Do you build it too, or just design?" — "Both. I can design and build it, or design it and work alongside your developer…"
3. "Do you use Shopfront?" — "Most clothing brands I work with are on Shopfront, so yes…"
4. "How involved will I be in the process?" — "Very. You'll review and sign off the design before anything gets built…"
5. "What do I need to provide?" — "Your brand assets (logo, fonts, colours) and a few references…"
6. "How does payment work?" — "A 50% deposit is required upfront before any work begins. For design and build, 25% is due when the…"
7. "Do you provide ongoing support?" — "Yes. Every project includes one week of free support after launch or handover…"
8. "Do you work with clients outside the UK?" — "Yes, I'm happy to work with clients from anywhere…"
Opening an item flips + to − and shows a floating "Collaboration" image with a "Close" button.
"(CONTACT) Outgrown your setup? Let's talk (CONTACT)". Footer "(NAVIGATION)": Home, Work, About, Services, Testimonials; "(SOCIALS)": YouTube, Instagram, LinkedIn, X/Twitter, TikTok; "(LET'S CHAT)": Book a call, Send email, WhatsApp. "©2026 Camille Laurent Nine", "Back to top". Cookie dialog bottom right: "This website uses Cookies" + "Accept".

## §8A Motion Table
| # | Motion | Trigger | Behaviour |
|---|---|---|---|
| 1 | Floating pixel plus/cross marks | continuous | Faint intermittent drift |
| 2 | Hero headline pixel dissolve | load | No preloader; resolves to readable text |
| 3 | Logo interstitial | scroll | Giant centred wordmark between hero and Work |
| 4 | Work hover preview | hover | Large pixelated app preview |
| 5 | Testimonial "Next" | click | Advances the quote |
| 6 | FAQ item | click | Expands, + becomes −, floating image appears |

## Responsive
Viewport not recorded; tablet/mobile unverified. Under 800px stack header items, scale the headline with viewport width, stack cards.

## What Does Not Exist
No fixed price list, no forms of any kind, no popups other than the cookie dialog, no newsletter, login, cart, pagination, filters, maps, 3D, language switcher or dark mode. Unknown: link destinations (use "#"), header scroll behaviour, other testimonial quotes.

## Build
One self-contained `index.html` (inline CSS + JS, no external requests). Labelled gradient placeholders for portraits, logos and app interfaces. Respect prefers-reduced-motion.

## Verify
Compare side by side, section by section. Report: No. | Page | Section | Source | Replica | Fix needed | Priority (Critical/High/Medium/Low), ordered from wrong architecture/type/interaction, to missing or invented elements, to paraphrased copy or completed truncations, to small details.
