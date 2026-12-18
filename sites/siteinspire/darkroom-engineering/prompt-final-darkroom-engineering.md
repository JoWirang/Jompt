# Kestrel Works 57 — Creative development studio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds bold black-and-red creative-dev studio sites with oversized uppercase type, scroll-scaled project titles and a striped giant wordmark footer.

## Goal
Build a 1:1 static replica of the Kestrel Works 57 homepage (kestrelworks57.example) plus its sub-pages (/about, /contact live; /pricing, /blog, /careers 404) as one `index.html` with hash views.

## Rules
- English copy only, taken verbatim from the report. Unrecorded items are written as note panels, never invented. Do not rewrite testimonial text (only role attributions were recorded).
- Project imagery and videos become labelled panels (no `<video>`, no `<img>`).
- No cookie banner (none was shown).
- Fonts: generic stacks only (display sans for headings, monospace for labels).

---

# Replica Specification

## §1 Identity
- Kestrel Works 57 — "A GLOBAL CREATIVE DEV STUDIO". Pitch black #000, white #fff text, red accent theme (oklch red), translucent #000000b3. Measured fonts Vector Module, Vector Therma, Vector Therma Ampersand, Ledger Mono (replaced by generic stacks). Grid repeat(3,1fr)/repeat(4,1fr); breakpoint 800px.

## §2 Header (sticky)
Logo "Kestrel Works 57"; links Home, About, Blog, Contact, Careers.

## §3 Hero
H1 "WHERE THINGS GET DEVELOPED." (one span per word) + "[ Kestrel Works 57 ], noun" + "A GLOBAL CREATIVE DEV STUDIO" + "SCROLL TO DEVELOP".

## §4 Intro
H2 "WE BUILD AND LAUNCH PRODUCTS THAT DRIVE REAL RESULTS".

## §5 What we do
H2 "WHAT WE DO": Web development, Web design, SEO, CMS, Ecommerce, Motion & 3D, AI integration, Brand identity, Product strategy, Analytics.

## §6 What we build
H2 "WHAT WE BUILD":
- "CRUMBLE. A STICKY BRAND EXPERIENCE, WITH ROOM TO PLAY." + blank black panel + note "Note: the CRUMBLE visual area appeared as a large black/blank block in the views where it was in frame, with no spinner or error text visible."
- "DOCKYARD. A LIVE MARKETPLACE WHERE THE CARS SELL THEMSELVES." + panel "DOCKYARD project visual — blurred motion image".
- "COINMERE. WHERE CASH MEETS CRYPTO." + panel "COINMERE project video — “Unable to play media.”" + note that the video failed after reload and is shown as a labelled panel.
- "STATIQ" + panel "STATIQ project visual — red-squares image" + note that no HTML images were decoded; imagery shown as labelled panels.
Project titles scale with scroll.

## §7 Clients talking
H2 "CLIENTS TALKING. WE'RE LISTENING." + roles "PAST CLIENT", "WEB3 PARTNER", "DESIGN & DEVELOPMENT PARTNER" + note: roles only, quote text not verified (clients praise delivery, partnership and shipping under pressure).

## §8 Tools
H2 "OUR Kestrel Works 57 TOOLS": NEXTFRAME, REACTOR, SHIPHOST, WINDCSS, CLEARCMS, FLOWBUILD, STOREFRONT, BASEPAD, PAYLANE, SKETCHPAD, GATEKEEP, NODE.

## §9 Statement + clients
H2 "WE BRING BRANDS AND INTERFACES TO LIFE WITH CODE THAT RUNS SMOOTH AND SCALES RIGHT." Then H2 "THE WORK WE DO" with client logos CRUMBLE, DOCKYARD, ZYPHA, ORBITAL, KEENLINE, COINMERE, BANDWAVE, STRIDE & CO, CROCLINE.

## §10 Where we're moving
H2 "WHERE WE'RE MOVING" + activity log entry "Kestrel Works 57 3.0 is live!" (red highlight) + note: entries dated Jun–Dec 2026; only this one was recorded.

## §11 Let's talk + footer
H2 "LET'S TALK". Footer: giant red striped "Kestrel Works 57" wordmark (div, not a heading) + "©2026 kestrelworks57.example".

## §12 Sub-pages
- About — title "About — A Global Creative Dev Studio - kestrelworks57.example". Marquee "ABOUT:// WHAT WE STAND ON, AND WHA…" (truncated). H1 "BRING US THE CHALLENGE. AMBITIOUS PRODUCT, TANGLED ROADMAP, TIGHT DEADLINE. WE'LL HELP TURN IT INTO SOMETHING WORTH SHIPPING — WORK THAT MOVES." Summary "A studio born of frustration with slow agencies, focused on shipping work." H2s "WHERE THINGS GET DEVELOPED.", "BUILD SOFTWARE THAT WORKS.", "WE BRING BRANDS AND INTERFACES TO LIFE WITH CODE THAT RUNS SMOOTH AND SCALES RIGHT.", "LET'S TALK".
- Contact — title "Contact - Build Something That Lasts - kestrelworks57.example". Marquee "CONTACT:// IF YOU'VE GOT A VISION, WE…". H1 "GOT SOMETHING WORTH BUILDING? SKIP THE SMALL TALK." Disabled form: Name, Email, Company, Website, Project details, Budget ($35,000; $50,000; $70,000; "LET'S TALK"; "UNLIMITED"), "HOW DID YOU HEAR ABOUT US?" + note that the form was read only.
- /pricing, /blog, /careers — 404, no redirect. Title "404 - Page Not Found". H1 "404", "PAGE NOT FOUND", "The page you’re looking for doesn’t exist or has been moved.", links HOME, SITEMAP, AGENT GUIDE, DEVELOPER RESOURCES + a note panel naming the path.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Marquee route-banner | 28s | linear infinite | Verified |
| 2 | glyph-strip-cycle | 1.4s | steps(14,end) infinite | Verified |
| 3 | route-main-enter / exit | 1.2s / 1s | route-quartic | Verified |
| 4 | route-reveal / route-cover | 1.1s / 1.2s | route-quartic | Verified |
| 5 | route-header-hide / show | .6s / .7s | route-quartic | Verified |
| 6 | reveal-menu-item + delay | .5s, delay 75ms–.55s | cubic-bezier(.3333,1,.6667,1) | Verified |
| 7 | backrooms-fade | 1.2s | cubic-bezier(.77,0,.175,1) | Verified |
| 8 | Transform transitions | .15s / .35s | cubic-bezier(.23,1,.32,1) | Verified |
| 9 | Project titles scale with scroll | scroll-linked | not recorded | Verified |
| 10 | COINMERE video "Unable to play media." | fails after reload | not recorded | Verified |

## Responsive
Below 800px grids collapse to one column; the hero type scales with viewport width.

## What Does Not Exist
Cookie banner, pricing content, blog content, careers content, testimonial prose, personal names, `<video>`/`<img>` in the build.

## Build
One `index.html`, inline CSS/JS, hash views (#about, #contact, #pricing, #blog, #careers). No external resources. Respect `prefers-reduced-motion` (marquee and scroll scaling off).

## Verify
All recorded copy present verbatim; one H1 per view; marquee 28s linear; 404 views for pricing/blog/careers; no external URL.
