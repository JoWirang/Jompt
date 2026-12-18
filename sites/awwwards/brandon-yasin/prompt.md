# Kestrel Studio Two — Scroll Gallery Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds restrained creative-director portfolios: one dark screen, a five-zone header and an endless horizontal gallery.

## Goal
Build a 1:1 replica of the home page of Kestrel Studio Two, a fictional creative director. One `index.html` with the gallery, a menu overlay and a contact overlay.

## Rules
- No hero headline, intro copy or footer. Do not build About, Archive or case pages: their contents were not observed.
- Titles clip when their card leaves the screen; never reflow them to fit.
- No auto-play, card hover effect, designed preloader or video playback.
- "TIME TRAVEL ✕" only changes the clock label and stays on; invent no effect or off switch.
- Project images are labelled placeholders. Build the night state; colours in words; generic sans and one script; no external requests. Nothing is sent.

---

# Replica Specification

## §1 Header (fixed, five zones)
"Kestrel Studio Two" with "Kestrel Studio Two" below it; a thin script signature "By."; "MENU" above "CONTACT"; "LOCAL TIME" above the live time with wide spacing ("23 . 58"); a thin ring about 55px with a small dot near its top. Dark olive-brown ground, pale beige text, small light wide-spaced capitals.

## §2 Gallery
An empty dark band, then one strip of six tall portrait cards, title above each, narrow gaps, first card partly off-screen:
1. "GALLERIA OF THE CRESCENT" — phone leaning on a terracotta object, red below
2. "FIRSTCHOICE 50 FESTIVAL" — castle at dusk with a projected "50"
3. "HAVNBY FASHION WEEK" — black-and-white fashion portrait
4. "DRIZZLE" — person in balaclava and brown puffer before snowy mountains (static poster)
5. "SEVEN FURNITURE" — lime poster "by SEVEN" "Not everything needs to be beige"
6. "MAISON QUILLARD" — woman in a long black dress at blue dusk (static poster)
The set repeats seamlessly.

## §3 Menu overlay
Near-black with three panels "cases", "archive", "about". "cases": "HAVNBY FASHION WEEK", "DRIZZLE". "archive": "FIRSTCHOICE", "HVNFW", "havnby fashion week locations". "about": seated portrait in a black suit with a plant. Escape closes.

## §4 Contact overlay
Sage-green panel over the dimmed page. "let's build" "together". Tabs "Client" (active), "Talent", "Email". "Tell me about your project" "and I'll get in touch"; "Now booking December" "I reply within 48 hours". "01. Scope": "Creative direction", "Brand design", "Digital & UI design", "3D & motion design", "E-commerce", "Campaign & AI content", "Spatial design", "Not sure yet"; "02. Format"; "03. Budget": "€ 20k — 40k", "€ 40k — 80k", "€ 80k+", "To discuss"; "04. Name"; "05. Email"; "06. Company"; "07. Timeline"; "08. Note"; "Send". A "Close" button.

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Vertical scroll glides the strip sideways, endless, reversible | scroll | verified |
| 2 | Cards go from dark boxes to images | load | verified |
| 3 | Live clock | time | verified |
| 4 | Overlays open and close | click, Escape | verified (transition unknown) |
| 5 | Clock label switches to "TIME TRAVEL ✕" | click | verified |

With `prefers-reduced-motion`: the strip moves without gliding.

## Responsive
Only desktop was observed. On narrow screens scale the cards to the height, allow touch swiping and wrap the header.

## What Does Not Exist
Footer, hero, services or testimonials, pagination, social links, auto-play.

## Build
One `index.html`, requestAnimationFrame glide with wrap-around.

## Verify
- Scrolling never reaches an end; idle strip stays still.
- No external requests, no video.
