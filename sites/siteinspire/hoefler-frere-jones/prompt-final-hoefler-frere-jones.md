# Pebble Craft 32 — Type Foundry Store (1:1 Replica Prompt)

## Role
You are a senior UI designer and front-end developer who rebuilds type-foundry storefronts with exact fidelity: verbatim copy, black-and-white editorial layout, honest empty and 404 states.

## Goal
Build a 1:1 replica of Pebble Craft 32 (pebblecraft32.example), a fictional type foundry that licenses fonts for print, web, office and mobile, as one `index.html` with hash routes for: home, `#/fonts` (Latest Releases), `#/fonts/archer` (font overview with tabs), `#/fonts/archer/packages`, `#/blog`, `#/faq`, `#/about`, `#/contact`, and a shared 404 view for `#/pricing` and `#/careers`. Home tab title: "Pebble Craft 32 by Pebble Craft 32." Observed live on desktop, 26 Nov 2026; CSS checked by terminal on 27 Nov 2026.

## Rules
- Copy text verbatim; do not paraphrase, recapitalise or fix typos. Add nothing that is not listed here.
- No footer exists on any page: every page ends with the newsletter prompt and the fixed cookie banner.
- No loader. The source renders a blank white page for about 30 seconds before content appears (no indicator); the replica renders immediately and notes this as a difference.
- No video element. The one embedded video on the blog becomes a labelled grey panel.
- Imagery becomes labelled light-grey panels (#F2F2F2). Square corners, no shadows.
- Fonts: the source uses its own proprietary families; use a generic serif stack for display and a generic sans stack for body.
- Support `prefers-reduced-motion` (the source has no transitions; add it as a safe default).

---

# Replica Specification

## §1 Identity
- Brand: "Pebble Craft 32." (logo with trailing period). Short form in copy: "PC32".
- Palette (measured tokens): text #4b4c4e, black #111111, white #ffffff, grey #aaaaaa, light divider #e5e5e5, panel #f2f2f2, one orange-red accent #eb5132 (used sparingly).
- Type: serif display headings in regular-medium weight, sans body at 14px; small labels 12px; section headings 22px, scaled up for the hero.
- Layout: container with side padding, generous white space between sections, thin light-grey dividers, radius 0 (one 6px radius in CSS), no shadows. Breakpoints min-width 768px, 1024px, 1220px.

## §2 Header (all pages)
One row: logo "Pebble Craft 32." left; links "Fonts", "News", "Help", "About", "Sign In"; icon buttons right with labels "Search pebblecraft32.example", "View your favorites", "Your cart", "View your account". "Fonts" goes to Latest Releases, "Help" to the FAQ, "About" to About.

## §3 Home hero
- H1 "pebblecraft32.example" (left-aligned, the largest text on the page).
- Small date below: "26 November 2026". No sub-paragraph.

## §4 Newsletter prompt (home top and bottom, About, Blog, Contact, Fonts list, FAQ)
Link "Sign up for the newsletter"; button "Be the first to hear about new fonts!"; email text box (field `email_address`); a submit button with no visible label. Sends nowhere.

## §5 Home feature sections (in order, heading + text)
1. "New from PC32: Archer" — "A typeface for beauty, wellness, and galactic conquest." Panel labelled "Archer - animated waterfall - triple B".
2. "Six Crisp Display Faces" — "Meet Folio Hairline, a set of typefaces born of the fashion editorial, designed for all kinds of dramatic visual storytelling."
3. "Compact Meets Chic" — "A family of stylish condensed typefaces, Colonnade is designed to restore the effortless chic of the high-contrast sans."
4. "Plays Well With Others" — "A distinctive and companionable typeface, Wayfarer can be approachable, earnest, bright, or cultivated, but always at home wherever it goes."
5. "A Font for Developers" — "The screen-optimized Console Mono ScreenSharp is designed for developers, to make code both easier to parse and more satisfying to write."
6. "Italics Examined" — "Often the most expressive part of a type family, italics come in countless different species."
7. "Newly Expanded" — "Is any typeface more in-the-know than a Slab Serif? Our newly expanded Watchman family includes twelve weights, small caps, and two sets of ornaments."
8. "Sans Serif Symbols" — "In each of its ten weights, our Tenths family includes a set of 111 symbols for both annotating and illustrating text."
9. "A fond farewell to TheQuickBrownFox" — "Why 26-letter ‘pangrams’ make every typeface look dreadful — and how to explore new fonts instead."
10. "Metropole" — "What letters look like" / "Every designer has admired the no-nonsense lettering of the urban world." / "Metropole, a typeface for the ages."

## §6 Deep Dive row
Heading "The Deep Dive:" / "Fonts for Cartography". A horizontally scrollable row (visible scrollbar) of map panels: "Tenths", "Plotter", "Metropole Narrow", "Quillpot", "Console", "Fairway Sans SSm", "Brookline", "Ringcorner", "Quillpot" (repeated). Recorded descriptions: Tenths "has wide proportions that make it especially clear at small sizes"; Plotter "is a large family of typefaces modeled on the unique style of lettering from nineteenth century engraved maps". A heart button "Add to favorites" under each item.

## §7 Fonts — Latest Releases
List in order, each with "See more": "archer", "watchman pro", "watchman ornaments", "caesura", "type capsules", "tenths", "isobar", "colonnade", "colonnade stencil", "quillpot", "ringcorner", "brookline condensed", "folio hairline", "brookline narrow", "console". Paragraph: "type capsules are $99 font collections from PC32, each including five font styles chosen for both compatibility and versatility. And since each comes with $125 in discounts toward larger font families, they’re a practical way to build your own font library." These are the only money figures on the site.

## §8 Archer font page and Packages
Title "Archer" with tabs "Overview", "How to Use", "Packages", "Design Notes", "Characters". Packages: "Show prices for:" with "No Computers", "Websites...", "Apps...", package "Archer", button "Show prices". With the default selection no prices appear.

## §9 News (blog)
H1 "News from PC32". Articles: "Fonts for City Pride", "Introducing Archer" ("4 Feb 21"), "Best News of the Week" ("12 Aug 20"), "Type Goes to the Awards!" ("3 Aug 20"), "Introducing Watchman Pro" ("15 Jul 20"), "Fonts for the Mayoral Campaign" ("7 Jul 20"), "Text for Proofing Fonts" ("19 May 20"), "Introducing Caesura" ("29 Apr 20"), "Recommended Reading" ("16 Apr 20"), "Fonts for the Senate Run" ("5 Mar 20"). Font spotlight: "Tenths", "Quire Semibold", "Metropole Bold", "Fine Didone", "Caesura", "Ringcorner Wide", "Vesper", "Colonnade", "Watchman", "Pebble Titling", "Isobar", "Citadel", "Herald Text". "Previous" (disabled) / "Next". The awards article holds a labelled panel "A collection of motion graphics from the television series ‘Letterforms in Motion’".

## §10 FAQ
Title "How do I use the fonts I’ve just bought for my computer?"; H1 "FAQ"; that one article; a closed "Open Chat Messenger" button.

## §11 About
H1 "Meet Pebble Craft 32." Summary: the foundry makes fonts for institutions, publications, events and brands; "With a library of 1,500 fonts designed for print, web, office and mobile". Clients (stand-ins): two national election campaigns, a downtown skyscraper, a smartphone maker, a national airline, a jewellery house, a fashion monthly, a daily newspaper, a modern art museum, a public theatre, a city university, an environmental defence council, a civil-rights law centre and a coastal land trust. "Now, as a part of the Northfold family, Pebble Craft 32 have joined the Northfold Library, offering creative professionals access to more than 30,000 individual typefaces", packages "available on northfoldfonts.example".

## §12 Contact
H1 "Get in touch!", subtext "Please select the department below." No form. Departments, each with hello@pebblecraft32.example: "Sales & Licensing", "Technical Support", "Web Fonts", "Fonts for Apps", "Press Inquiries", "Other". Address: "Pebble Craft 32. / A Northfold Company / 40 Quarry Lane / Millbrook, ST 00000". No phone number.

## §13 404 (#/pricing, #/careers)
Title "404 | Pebble Craft 32 by Pebble Craft 32." H1 displayed large as "404 Page / Not Found". No plans, prices or vacancies.

## §14 Cookie banner (fixed, every page)
"We use cookies to enable an improved browsing experience, and to share information with our marketing partners. By continuing to access the website, you agree that we will store data in a cookie as outlined in our Privacy Policy." Buttons "Cookies Settings", "Accept Cookies", and "×" (Close) top right. Buttons may close the banner (replica choice).

## §8A Motion Table
| # | Movement | Trigger | Behaviour | Duration / Easing | Status |
|---|---|---|---|---|---|
| 1 | Archer "animated waterfall" panel | Page load | Labelled item; motion not measured | not recorded | Unverified |
| 2 | Deep Dive row | User scroll/drag | Horizontal scroll with visible scrollbar | not recorded | Unverified |
| 3 | Blog Previous/Next | Click | Present, Previous disabled; not clicked | not recorded | Unverified |
| 4 | Cookie banner | Page load | Shown at bottom; entrance not measured | not recorded | Unverified |
| 5 | Error-boundary fade (CSS) | Error state | opacity 0→1 | 0.2s, delay 0.5s | Measured |
| 6 | Carousel, marquee, counters, scroll reveal, autoplay video, loader | — | None observed | — | Not present |

The source CSS has no `transition` at all.

## Responsive
Only desktop was observed. Breakpoints in CSS: 768px, 1024px, 1220px. Stack columns and wrap the nav below 768px as a replica choice.

## What Does Not Exist
Footer, pricing page or plans, careers page, contact form, phone number, loader, video element, hero sub-paragraph, carousel, marquee, counters, any modal other than the cookie banner.

## Build
One `index.html`, inline CSS and JS, hash routing between all listed views, labelled CSS panels in place of photos, generic font stacks, no external requests or URLs, `prefers-reduced-motion` respected.

## Verify
Every listed string appears verbatim; the 404 view reads "404 Page / Not Found"; the cookie banner shows on every view; no footer; the only prices are $99 and $125; no http URLs in the file.
