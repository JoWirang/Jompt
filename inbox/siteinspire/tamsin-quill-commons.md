---
title: Tamsin Quill — Paintings of Worked Land
sourceUrl: https://www.danielfreytag.co.uk/
siteType: Art, Culture & Media
author: tole
tags: artist portfolio, abstract landscape, gallery grid, exhibitions, newsletter
---

# Tamsin Quill — Paintings of Worked Land

## Role

You are a front-end developer building a quiet, gallery-first artist portfolio homepage. The page belongs to a fictional contemporary painter, Tamsin Quill, whose abstract work reads worked land from above: field boundaries, harbour edges, tracks, burns, walls and the marks left by use over time. Build it as a single long scrolling page with a small set of linked destination pages named in the navigation, but only the homepage needs to be fully realised. Everything else can be a simple placeholder route with the same header and footer.

## Goal

The homepage should feel like walking into a white-walled room hung with large paintings. Text is sparse, widely spaced and secondary; the artwork carries the page. A visitor should understand within one screen who the artist is, what the work is about, and where to go next: read about the work, browse the full catalogue, check exhibition dates, ask about a commission, or join the studio mailing list. There is no shop grid, no price list and no cart behaviour on this page, even though a small cart count sits in the header furniture. Enquiries happen by email.

## Rules

- Fictional content only: the artist, artwork titles, galleries, towns, dates and email addresses in this specification are invented. Keep them, or replace them with equally fictional equivalents. Never use a real artist's name, real artwork titles or a real venue.
- Email and external links use the `.example` suffix only, for example `studio@tamsinquill.example` and `https://social.example/tamsinquill`.
- Every painting is a labelled placeholder box, not a generated or stock image. Each placeholder states the fictional title and a one-line description of the imagined surface, for example: `[Painting placeholder — "Saltings at Low Water": pale ochre and slate bands cut by a dark tidal channel, seen from directly above.]`
- Do not add a cookie banner, consent bar, pop-up, chat widget, testimonial carousel, pricing table or search box. None of these belong on the page.
- Motion is restrained. The only choreographed movement is the slide-in menu, the menu button morphing into a close mark, a slight header shrink on scroll, and fast colour or opacity changes on hover. Paintings do not fade, scale or parallax on scroll; they are simply there, like work on a wall.
- Respect `prefers-reduced-motion`: with it set, the menu appears without travelling and hover changes become instant.
- Keep corners square. Buttons, image frames, form fields and panels all use a 0px radius; the only circles allowed are the small social icon marks in the footer.

# Replica Specification

## §1 Palette and type

The palette is a warm gallery white with near-black ink. Measured colours to use, and the only hex values in the build:

- Page background and panel white: `#fff`, softened in large quiet areas toward `#fafafa` and `#f6f6f6` so sections separate by tone rather than by rules or shadows.
- Primary ink for headings, the wordmark and navigation: `#272727`.
- Body copy and secondary text: `#3e3e3e`.
- Muted captions, dates and meta lines: `#a9a9a9`.
- True black `#000` is reserved for the social icon marks and the strongest hairlines.

There is no accent colour. Links and buttons signal themselves by underline, outline and inversion to ink-on-white or white-on-ink, never by turning a brand colour. The colour inside the placeholder descriptions can be as earthy as you like — ochre, peat, slate, moss, rust — because that colour lives in the imagined paintings, not in the interface.

Type is a humanist sans throughout, one family doing every job, with weight and letterspacing creating the hierarchy. Headings are medium weight, sentence case, tightly leaded, never shouting. The largest heading size in the system is about 5.72rem, but on this homepage it is barely used; the working sizes are a section heading around 2.38rem, artwork titles and the introductory statement around 1.3rem, body copy around 0.9rem to 1rem, and meta text around 0.97rem. Navigation and the menu label sit at 15px with wide letterspacing of about 0.14em, rising to 0.22em for the word MENU itself, all in uppercase. The artist wordmark in the header is uppercase, letterspaced, and centred. Line length for prose stays short — a statement paragraph should never stretch wider than roughly sixty characters.

Layout is a fluid grid with generous side padding of about 2vw and a maximum content width near 2500px, so on very wide screens the paintings keep growing rather than the margins. Vertical rhythm is slow: large empty bands between sections, artwork blocks separated by more air than a typical portfolio would allow.

## §2 Announcement bar

A slim bar sits above the header, full width, in the soft off-white tone, carrying one centred line of small uppercase letterspaced text: "UPCOMING: Northlight Annual Exhibition, Port Ellery, 14 – 17 May 2027". The whole line is a single link to a signup placeholder page. It is the only promotional element on the site and it never rotates, counts down or dismisses. On scroll it compresses with the header rather than disappearing outright.

## §3 Header and slide-in menu

The header is a three-part row: an empty or near-empty left zone, the centred wordmark "TAMSIN QUILL" linking home, and on the right the word MENU in uppercase letterspaced text. There is no visible horizontal navigation and no hamburger icon graphic; the text label is the button, although the underlying control still contains the three-line mark that morphs when open. A small cart count of 0 may sit quietly in the header furniture; it does nothing.

Clicking MENU opens a panel that slides in from the right edge. On desktop the panel occupies the right half of the viewport; the page behind it stays visible on the left, dimmed only by the panel's own solid off-white background. Inside, navigation links stack vertically, left aligned, in large uppercase letterspaced type with a line height around 1.4:

- WORKED LAND (Series)
- WORKED LAND (Short Film)
- EVERY FIELD LEADS HOME (Series)
- ARTIST STATEMENT
- CONTACT

Below the links, separated by space, sits the same upcoming-exhibition line from the announcement bar, smaller, as a final link. The MENU label becomes a close control while the panel is open. Clicking it again, or pressing Escape, slides the panel back out to the right. Focus moves into the panel on open and returns to the MENU button on close. The panel must be fully keyboard navigable and announce itself as a dialog.

## §4 Opening statement

The first content section pairs a large painting placeholder with a short statement. The heading reads "Seeing From Above" at artwork-title size, followed by a paragraph in the larger text size: "I make paintings shaped by the marks left on the land. Tracks, boundaries and structures formed through movement, use and time. I am interested in what these traces reveal about purpose, history and our relationship with place." Two quiet outline buttons follow: "About the work" and "View full catalogue of work". Buttons are square-cornered, thin-outlined, 15px text, generous horizontal padding, and they invert on hover. Nothing in this section animates in; it is present on load.

## §5 Featured work grid

The heart of the page is a long, uneven grid of paintings, each a placeholder box with its title beneath or beside it at about 1.3rem, and the whole block linking to a placeholder artwork page. The rhythm alternates: one very wide piece, then two narrower pieces side by side, then a tall piece offset to one side with empty space opposite, so the scroll feels like moving along a gallery wall rather than scanning a catalogue. Titles, all fictional, in order:

- "Bracken Hollow"
- "Harbour Drydock"
- "Port Ellery Docklands"
- "Heather Beck"
- "Cold Water Reaches Inland"
- "Boatyard"
- "Kestrel Peninsula"
- "North Reach Crossing"
- "Winter Wood at Night"
- "Narrowlands"
- "Kestrel Basin"
- "Darkwood Slack"
- "Slackwater"
- "Beach Pier"
- "Neighbourhood Docks"
- "Shieling Field"
- "A Wind Moves Through This Place"

One cell in the grid is not a painting but a text announcement: "UPCOMING — Solo Exhibition (Spring 2028). Join the mailing list for updates." with a small link down to the newsletter section. After the grid, a single centred outline button repeats "View full catalogue of work". Hovering a painting does nothing visible to the image itself; at most the title underlines. There is no zoom, no overlay caption and no quick-view.

## §6 Selected exhibitions

A plain list under the heading "SELECTED EXHIBITIONS" in uppercase letterspaced type. Each entry is three quiet lines: exhibition name, venue and town, dates, and a small meta line reading "Group Exhibition" or "Solo Exhibition". Entries are separated by whitespace only, no rules, no cards. Fictional entries:

- Northlight Annual Exhibition 2027 — Northlight Gallery, Port Ellery — 14 – 17 May 2027 — Group Exhibition
- Hiding in Plain Sight — Passing Place Gallery, Kellan Bay — 12 June – 12 July 2027 — Solo Exhibition
- Custom Lane Gallery, Port Ellery — 8 May – 6 June 2027 — Solo Exhibition
- National Society Annual Exhibition — Royal Academy Rooms, Port Ellery — 11 January – 4 February 2027 — Group Exhibition
- Alder Gallery, Milltown — 1 June – 1 July 2026 — Solo Exhibition

## §7 Commissions and shipping

Two short prose blocks side by side on desktop, stacked on mobile, each with a small uppercase heading. "COMMISSIONS": "I accept commissions selectively, guided by briefs that resonate with my practice. Each piece is developed with care and intention, and approached with the same commitment as my independent work. If you would like to discuss a commission please email: studio@tamsinquill.example" — the address is a mailto link. "SHIPPING": "My work has found homes with collectors around the world. All artworks are carefully packaged and shipped via insured courier. Shipping costs depend on the artwork's size and weight, and are generally not excessive. If you are interested in a piece and would like to discuss shipping please drop me a line." No forms, no calculators, no delivery badges.

## §8 Newsletter

A left-aligned block headed "NEWSLETTER" with the line: "About once a month, I share updates on new pieces, exhibitions, and a little from the studio. Sign up if you would like to be included." Below it, an email field labelled "Email Address" and a square "Sign Up" button on the same row on desktop, stacked on mobile. The field is an outline with a bottom-weighted border, square corners, and a clear focus state. On submit, replace the form with the message: "Thank you. You will receive studio updates no more than once per month. For more frequent updates see my social profile." — with the final phrase linking to `https://social.example/tamsinquill`. Validate the address inline with a plain text error under the field; no shake animation.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Click MENU | Menu panel | Slides in from off-canvas right (translateX 100% to 0) while fading opacity 0 to 1 and toggling visibility | 400ms | ease |
| Click MENU | Menu link list | Settles upward from a 20px vertical offset to rest as the panel arrives | 600ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Click MENU | Menu button lines | Outer lines rotate into a close cross, middle line collapses; width and transform transition together | 250ms | cubic-bezier(0.2, 0.6, 0.3, 1) |
| Scroll | Header | Slight shrink: header transform and announcement-bar padding compress as scrolling begins, then release at the top | 140ms | ease-in-out |
| Hover | Outline buttons and Sign Up button | Background colour and text colour invert | 100ms | linear |
| Hover | Footer social icon | Opacity dips from 1 to 0.8 and returns on leave | 170ms | ease-in-out |
| Scroll into view | Newsletter block | Opacity settles to full; a plain fade with no travel | 200ms | ease-out |
| Page load | Headings, statement, paintings | No entrance animation; content is present immediately | not recorded | not recorded |
| Scroll | Painting placeholders | No reveal, parallax, scale or fade observed | not recorded | not recorded |
| Hover | Painting placeholders | No image movement or overlay observed; title underline only | not recorded | not recorded |
| Hover | Navigation links in menu | Underline behaviour not recorded | not recorded | not recorded |

The menu timings are the signature of the site: a 400ms panel travel with the link list still settling for a further 200ms gives the opening a calm, two-stage feel. Everything else is deliberately faster and smaller. Do not add scroll-triggered reveals to "improve" it; the stillness is the design.

## §9 Footer

The footer is minimal: a single large social icon mark, left aligned, linking to `https://social.example/tamsinquill`, with generous empty space around it. No footer navigation, no copyright paragraph, no back-to-top button. The page simply ends, the way a gallery wall ends.

## Responsive

The single meaningful breakpoint is 768px. At and above it, the menu panel takes the right half of the screen, the commissions and shipping blocks sit side by side, the newsletter field and button share a row, and the artwork grid uses its alternating wide and paired rhythm. Below 768px, in portrait phones especially, everything stacks into one column: paintings go full width in the same order, the menu panel covers the full viewport width, the MENU label drops to 13px with a slightly heavier weight, and the announcement line wraps to two lines. The header keeps its centred wordmark and right-hand MENU label at every width; there is no separate mobile navigation pattern. Checked behaviour at a desktop width around 1440px and a phone width around 390px supports this description; intermediate tablet widths follow the same 768px rule but were not separately verified, so treat the exact grid pairing between 768px and 1024px as a judgement call that preserves the alternating rhythm.

## What does not exist

No shop, prices, sizes or edition information on the homepage. No artist portrait photograph. No testimonials, press logos, awards strip or statistics. No blog, journal or news feed beyond the exhibition list. No search, filtering or sorting of the artwork grid. No lightbox on the homepage grid. No cookie or consent banner. No dark mode. No language switcher. No breadcrumb trail. If a component is not described above, leave it out.

## Build

Build a single-page site with semantic landmarks: announcement bar, header with dialog menu, main with one section per numbered part above, and footer. Use plain CSS custom properties for the seven palette values and the type scale; no component library is needed. The menu is the only stateful piece: one boolean, a class toggle, Escape-to-close, focus trap while open, and `aria-expanded` on the MENU button. The newsletter form needs client-side email validation and a success swap only. Artwork placeholders are figures with a bordered box, an aspect ratio that varies by grid cell, and a figcaption carrying the title; the placeholder description text sits inside the box in muted meta type so the layout reads correctly before any real imagery exists. Keep total JavaScript to the menu, the header shrink on scroll, and the form.

## Verify

- Open the page at desktop width: announcement line, centred wordmark, MENU label, statement and first painting visible without scrolling; nothing animates in.
- Click MENU: panel travels in from the right over 400ms, links settle over 600ms, button lines morph over 250ms; Escape and the close control reverse it.
- Scroll the full page: header compresses slightly at 140ms ease-in-out, paintings never move, fade or scale.
- Hover every button: inversion completes in 100ms linear; hover the footer icon: opacity dips to 0.8 over 170ms.
- Submit the newsletter with a bad address, then a good one: inline error first, thank-you message after.
- Resize to a phone width near 390px: single column, full-width menu, 13px MENU label, no horizontal scrolling.
- Enable reduced motion and repeat the menu test: panel appears without travel.
- Tab through the whole page: skip link first, visible focus everywhere, menu traps focus while open.
- Confirm no cookie banner, pop-up, price, or non-fictional name appears anywhere.
