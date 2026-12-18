# Bramble Labs 37 — Brand & Digital Design Agency Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds bold agency sites exactly as observed, without redesigning or inventing copy.

## Goal
Build a 1:1 replica of Bramble Labs 37 Studio (bramblelabs37.example), a fictional brand strategy and digital design agency: the home page plus sub-pages. /pricing, /about, /blog and /careers are one identical 404 page; /contact exists. Write ALL copy from `spesifikasi-fairground.md`; do not invent any text.

## Rules
- Copy text verbatim, including the misspelling "Opportunites" on the contact page.
- No video, no images: the hero `<video>` in the raw HTML is NOT built as a video; build the hero scene as a CSS/SVG panel.
- Do NOT add an H1 to the 404 page (it has none).
- Do NOT invent testimonials, prices or menu contents (the menu was never opened).
- The intro headline differed between loads: build the first-pass version plus an honest annotation panel describing the second-load variant.
- Colours: black #101010, lime #ceff00, grey #666666, off-white #f0eded; dark olive sticky header. Use a generic geometric sans-serif stack.
- The source has a first-load lime loader and a cookie dialog; both are part of the replica.

---

# Replica Specification

## §1 Identity
Name "Bramble Labs 37 Studio"; logo "Br*mble" (an asterisk replaces the "a"). Meta description: "Bramble Labs 37 Studio is a digital design agency in Greater London and Surrey crafting and elevating brands today for tomorrow." Site type: agency & studio.

## §2 Header and loader
- Transparent header over the black hero: logo left, "III" menu icon right (menu not opened, no items built). On scroll it becomes a sticky dark olive pill bar.
- Loader: full-screen lime overlay with a black asterisk in the centre that disappears to reveal the hero on first load.
- Cookie dialog fixed bottom right: black box, text "We use cookies to give you the best experience on our site. By continuing, we will assume that you are happy with this. To find out more please refer to our privacy and cookie policy." ("privacy" and "cookie" are underlined links), lime pill button "Accept". No Reject, no X.

## §3 Hero
Lime eyebrow "Preparing brands today for tomorrow"; H1 "Brand strategy & digital design agency for ambitious brands."; 3D scene of black pillars/blocks with a lime cube; text ring "NO HALF MEASURES" on the left edge; lime circular down-arrow button at bottom centre; link "See our work".

## §4 Intro — "What we do" (first pass)
Label "What we do"; headline "Building brands is our business, making yours better is what we live for."; summary paragraph: Bramble Labs 37 is a digital design agency working across a brand's whole customer journey; button "Find out more". Annotation panel: a second load showed "Designed to function, crafted for beauty", steps "01 Kick-off discovery", "02 Build the foundations", "03 Brand-to-life" and the link "Start a project".

## §5 Services pill marquee
Two rows of white pills on black, moving horizontally: "Brand Development", "3D Visualisation", "Illustration", "Typography", "Animation", "Copywriting", "Iconography", "App Development", "Social Media", "UI/UX", "Brand Gu…" (cut off).

## §6 Work
Large outlined display text "Work"; tabs "Work" (lime, active) and "News"; counter "1/10"; horizontal carousel of 10 project cards (name — tagline):
"TALLHOUSE" — "Don't get grounded by clunky tech"; "OPEN MEADOW" — "A haven for your furry friends"; "WANDER OR WAIT" — "Are we mad or just nomads?"; "THE HOPWORKS" — "Great beer will always shine brightest"; "SMOOTHLINE" — "Hair today, gone tomorrow."; "GREYBIRCH HOMES" — "Helping you discover hidden gems"; "THE QUIET SHIFT" — "Illuminating a path for future generations"; "RISELAB SKIN" — "The home of science-led beauty"; "HIVEWELL®" — "Eco-friendly hive products"; "FRAMESPOT" — "Creative style, fresh approach".

## §7 Footer CTA and footer
- H3 "Where do you want to take your brand experience?" with link "Get in touch".
- White footer, black text: email "hello@bramblelabs37.example"; links "Instagram", "Linkedin", "Behance", "T&C's", "Privacy", "Cookies", "Sitemap"; "LDN -00:11"; "© Copyright Bramble Labs 37 2026 | design + build"; circular text "NO HALF MEASURES NO HALF MEASURES" with a large asterisk; lime back-to-top circle bottom right. No postal address or phone.

## §8 Sub-pages
- 404 (pricing, about, blog, careers): large "Oooops!" and "Page not found"; "In the words of Gus from Cretaceous Cove. Ah ah ah, you didn't say the magic word!"; button "Return to safety"; two toy dinosaurs as an illustrated panel; same header and cookie dialog. No H1.
- Contact: lime background, black text. H1 "Ready to shape your future with us?" ("with us" underlined); "Send us a message or jump on a call? Whatever is best for you, we would love to hear from you 😊"; "General Enquiries" — hello@bramblelabs37.example; "New Business" — hello@bramblelabs37.example; "Call us" — +00 (0)555 0100 137; link "Contact form"; H2 "Social" — Instagram, LinkedIn, Behance; H2 "Join us" — "Opportunites".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Hero H1 + 3D scene slideUp | 1.2s, delay 0.6s (in CSS; target unverified) | ease | not verified |
| 2 | Lime loader + asterisk | not recorded | — | observed |
| 3 | Services pill marquee | not recorded | linear | observed |
| 4 | Work carousel slides horizontally, counter stays "1/10" | not recorded | — | observed |
| 5 | Header turns into sticky olive pill | not recorded | — | verified |
| 6 | Cookie dialog fixed bottom right | — | — | observed |
| 7 | Buttons / hover | .4s–1s | ease-in / ease-out / ease-in-out | verified |
| 8 | Spin keyframe | 2s infinite | ease-in-out | in CSS |

## Responsive
Breakpoints min-width 768/1024/1200/1400/1800 and max-width 1024/768/600/450. Radii 50%, 0.9rem, 0.8rem. Common text sizes 1.6rem, 1.4rem, 1.8rem, 3rem. On mobile the hero stacks and the carousel scrolls by touch.

## What Does Not Exist
Prices, testimonials, opened menu items, a Reject button, a visible video player, a postal address in the footer, an H1 on the 404 page.

## Build
One `index.html` with inline CSS and JS, hash views for home, 404 and contact, CSS/SVG scene instead of the video, JS marquee and carousel, respect `prefers-reduced-motion`.

## Verify
- Home order: hero → intro → pill marquee → work → footer CTA → footer.
- 404 has no H1; contact shows "Opportunites" as spelled.
- No external requests, no `<video>`/`<audio>`.
