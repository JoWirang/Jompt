# Alder Systems 254 — Interior Construction Company Landing Page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who builds disciplined, grid-based company sites: white pages, black heavy uppercase headlines, a solid red manifesto block, a scroll-driven services list with one changing photo, a horizontal projects strip and a black contact block.

## Goal
Build a 1:1 replica of the Alder Systems 254 site (Alder Systems 254 Construction), a fictional New York-based interior construction company for architects, developers and homeowners. One `index.html`, a single long page; header links are in-page anchors only. English copy verbatim.

## Rules
- Copy text verbatim; keep uppercase where the source is uppercase; do not fix spelling or punctuation, including "1 team · 10 trades" and "Since 2017".
- Do not change numbers: "Since 2017", "48 hours", "+1 (347) 555-0111", "77 Yarrow Place, New York, NY 10027", "© 2026", the numbers 01–05 and 01–10, and the 26 project addresses in their exact order.
- Add nothing: no extra sections, pages, buttons, popups, cookie banner, newsletter, badges, eyebrow labels, marquees or arrow icons.
- Do not change the interaction model: all 10 services are visible at once and the red highlight (plus the photo beside the list) advances with scroll — NOT an accordion, NOT click-to-switch (clicking or hovering a service changes nothing). Projects are a horizontally scrollable strip — not a static grid and not a button carousel.
- "Since 2017" stays in the hero label row; the copyright stays in the footer.
- Headlines are heavy and tight; never light or regular.
- The header is NOT pinned: it scrolls away and is visible again only at the top. No preloader; the hero is static (no video, drift or counter).
- Replace all photos with CSS gradient / silhouette placeholders of the same composition and mood; no external images, no `<video>`.
- Colours (visual estimates): white `#FFFFFF`, black `#000000` text and buttons, bright red `#E30613` for the active service, manifesto block, labels and the "Chat on WhatsApp" / "Send Request" buttons; contact block on black. Font names unknown — use generic sans stacks.
- WhatsApp, Instagram and LinkedIn links are unverified: use "#".

---

# Replica Specification

## §1 Identity
- Name: Alder Systems 254 (Alder Systems 254 Construction). Type: company profile / one-page landing page.
- English only; static content; no login, paywall, video, audio, map, 3D, embeds, language switcher or dark mode.
- Section order: Header → Hero → Manifesto (red block) → Services → Projects → Contact (black block) → Footer (white).

## §2 Header
Left wordmark "Alder Systems 254". Menu in order: "Why Alder Systems 254", "Services", "Projects", "Contact" (anchors; no hover change). Right: black button "Let's build". Not sticky.

## §3 Hero
- Giant two-line headline, uppercase, heavy: "Alder Systems 254" / "A stronger interior starts here".
- Large photo: a dark interior with a worker on a ladder (placeholder).
- Label row: "NYC · LONDON", "Since 2017", "1 team · 10 trades", "Licensed & Insured", "Alder Systems 254".
- Intro: "We provide construction, joinery and fit-out services for interior projects in NYC and London."
- No CTA button in the hero.

## §4 Manifesto (solid red block, white text)
Label "WHY Alder Systems 254"; headline "What sets us apart"; five numbered statements:
- "01 / In-house expertise. We keep everything in-house — design, engineering, and execution — for unmatched quality and control."
- "02 / One team. One contract. We manage all trades under one roof, so you deal with one point of responsibility."
- "03 / Transparent process. You always know where your project stands — costs, timelines, and next steps."
- "04 / Quality you can feel. We hold ourselves to a standard where every detail is finished, tested, and inspected."
- "05 / Support after handover. Our job isn't done at delivery — we stay available long after move-in."
The block is revealed as you scroll to it.

## §5 Services
Label "SERVICES"; headline "Crafted down to the last detail."
Numbered list: 01 Framing, 02 Drywall, 03 Carpentry, 04 Painting, 05 Window Installation, 06 Tiling, 07 Doors, 08 Flooring, 09 Stairs, 10 Millwork.
Beside the list: one large photo that follows the active service (e.g. a worker framing a wall; a worker installing a window). One service name is red at a time; the highlight steps forward with scroll (an intermediate pink tint was seen on "Painting").

## §6 Projects
Label "PROJECTS"; headline "Projects". Horizontal card strip (photo + address), in order:
111 Larkspur Street, New York; 1 Quillon Avenue, New York; 111 Wrenfield Place, New York; 443 Ashgrove Street, New York; 30 Bellmere Avenue, New York; 15 Corbel Place, New York; 56 Dovecote Street, New York; 122 Elmstead Avenue, New York; 20 Fernhollow Place, New York; 100 Garnet Street, New York; 50 Hartwell Avenue, New York; 200 Ivybridge Place, New York; 75 Juniper Street, New York; 125 Kestrel Avenue, New York; 70 Linden Place, New York; 33 Marlow Street, New York; 111 Nettle Avenue, New York; 151 Oakhurst Place, New York; 121 Pembury Street, New York; 1010 Quarry Avenue, New York; 1110 Rowan Place, New York; 520 Saltmarsh Street, New York; 220 Thistle Avenue, New York; 435 Underhill Place, New York; 1 Vale Street, New York; 2 Willowby Avenue, New York.

## §7 Contact (black block)
- Headline "Let's talk about your project."
- Text "Get a tailored quote in 48 hours. We'll discuss scope, timeline and budget."
- Details: "+1 (347) 555-0111", "hello@aldersystems254.example", "77 Yarrow Place, New York, NY 10027"; red button "Chat on WhatsApp".
- Form (display only, never submitted): "Name", "Email", "Project type" (dropdown: Full renovation, Partial renovation, New build, Commercial fit-out, Other), "Budget", "Message", red button "Send Request".

## §8 Footer (white)
- "Alder Systems 254 — A stronger interior starts here."
- Column "Services": Framing, Drywall, Carpentry, Painting, Window Installation, Tiling, Doors, Flooring, Stairs, Millwork.
- Column "Company": Why Alder Systems 254, Projects, Contact.
- Column "Contact": phone, email, "77 Yarrow Place, New York, NY 10027".
- "© 2026 Alder Systems 254 Construction. All rights reserved." "Instagram", "LinkedIn".

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing | Status |
|---|---|---|---|---|---|
| 1 | Hero appears without preloader | load | Straight to the usable hero | not recorded | Verified |
| 2 | Continuous hero motion | rest | None — static photo | — | Verified (none) |
| 3 | Header scrolls away, returns at top | scroll | Not pinned | not recorded | Verified |
| 4 | Step-wise scrolling | scroll | Scroll felt step-wise, not smooth | not recorded | Verified |
| 5 | Red manifesto reveal | scroll | Block revealed on scroll | not recorded | Verified (research) |
| 6 | Active service + photo tied to scroll | scroll | Highlight and photo advance in list order | not recorded | Verified |
| 7 | Click on a service | click | No change (click-to-switch disproved) | — | Verified |
| 8 | Hover on a service / nav | hover | No visible change | — | Verified |
| 9 | Project strip | scroll | Scrolls horizontally | not recorded | Verified (research) |
| 10 | Form success/error, quote button, project card details | click | Not tested | — | Not observed |

## Responsive
Viewport size and tablet/mobile layouts were not verified. Keep the desktop structure; on narrow screens stack the services list above the photo and let the project strip scroll by touch.

## What Does Not Exist
Separate pages, login, paywall, video, audio, map, embeds, language switcher, dark mode, popups, modals, cookie banner, newsletter, cart, pagination, filters, search, any hero CTA other than "Let's build" in the header.

## Uncertain
A later observation recorded a different nav ("HOME ABOUT SERVICES PROJECTS CONTACT" + "REQUEST A QUOTE") and only six services (Framing, Fire Stopping, Insulation, Drywall, Painting, Window Installation); the site may have changed. This prompt keeps the first live observation until confirmed. Earlier notes said "founded 2016"; the live label reads "Since 2017". Project photos were partly still loading.

## Build
One self-contained `index.html` with inline CSS and JS: scroll-driven active service (IntersectionObserver or scroll position, never click), horizontal overflow strip for projects, display-only form, gradient placeholders. Respect `prefers-reduced-motion`. No external requests.

## Verify
- Header scrolls away; hero has no CTA; label row includes "Since 2017".
- Ten services visible at once; the red highlight and photo change only on scroll.
- 26 project cards in order in a horizontal strip; contact block black with red buttons; no `<video>`, no external requests.
