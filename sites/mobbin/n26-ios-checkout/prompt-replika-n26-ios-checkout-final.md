# NightRun Nine — iOS Checkout "Review your plan" screen (1:1 Replica Prompt)

## Role
You are a front-end builder who recreates one captured iOS app screen 1:1 from a written specification — look, text, numbers, colours, layout, components and behaviour — without adding, changing or "improving" anything.

## Goal
Build one self-contained `index.html` showing the NightRun Nine iOS Checkout screen ("Review your plan") inside a rounded iPhone-style frame (390px wide portrait) centred on a white page. All UI text is English and copied verbatim. Do not build the full NightRun Nine app or its public homepage (owner decision, 23 Nov 2026: for Mobbin, the screen only).

## Rules
- Build only from this specification. Copy text verbatim. Do not change numbers. Do not invent unobserved content.
- Do not add sections, pages, text, buttons, forms, pop-ups, cookie banners or decoration not in the spec; no /pricing, /about, /blog, /contact or /careers pages.
- Colours in words (visual estimates): white screen and cards; deep teal for the "Standard" plan card and the "Confirm Standard" button; pale mint for the payment summary row; near-black main text; mid-grey secondary text; red/orange overlapping circles for the card-network mark. Use a generic system sans-serif stack (system-ui, -apple-system, sans-serif).
- Radii: rounded phone frame, rounded cards, fully rounded pill button.
- No images, video, audio, iframes, maps, 3D or embeds; no external resources. Draw icons and the card-network mark with CSS or inline SVG. Copyrighted imagery is replaced by drawn panels.
- Mobbin gallery chrome is not part of the screen and is not built.
- Links and buttons with no destination are marked `data-dead` and do nothing (taps were never tested).
- All in-screen motion is unobserved; build static and include a `prefers-reduced-motion` rule. Never invent durations.

---

# Replica Specification

## §1 Identity
- Product: NightRun Nine — iOS app. Screen: iOS Checkout. Mobbin page title "NightRun Nine iOS Screen | Mobbin"; heading "NightRun Nine Screen"; description "Checkout review screen — “Review your plan”."; breadcrumb "Explore > Mobile > Screens"; tags "Checkout", "Subscribing & Upgrading".
- Observed 26 Nov 2026 in a live cloud browser; page reloaded twice. Screen language: English. No login, no paywall.

## §2 Site map
A single static iOS screen captured in the Mobbin gallery. No other pages are replicated; in-app links were not observable. No video, audio, maps, 3D or embeds; no dark/light mode observed.

## §3 Palette (visual estimates)
| Colour | Approx. hex | Used on |
|---|---|---|
| White | #FFFFFF | Screen background and cards |
| Brand teal | #0F6B5C | "Standard" plan card and "Confirm Standard" button |
| Pale mint | #E6F4EF | Payment summary row |
| Black | #1A1A1A | Main text |
| Grey | #6E6E6E | Secondary text |
| Red/orange | #EB001B | Card-network mark |

## §4 Typography
One sans family (exact name not recorded) — use the system sans.
- "Review your plan": bold, large, dark, left-aligned; "Edit": medium, top right.
- "Standard": bold white on teal; "Beautifully simple, 100% mobile": regular white.
- "Virtual Cardnet": medium, dark.
- "Payment summary": bold, medium size, dark.
- "Membership fee" / "Free": regular, dark.
- "Confirm Standard": semibold white on teal.
- "Change or cancel anytime.": small, regular, grey.
Exact weights are visual estimates.

## §5 Layout
One portrait phone screen. iOS status bar inside the capture: "9:41" top left; cellular, Wi-Fi and battery top right. Single-column checkout review: header (back arrow, title, "Edit"), body (selected plan card, payment card, payment summary), footer (full-width confirm button plus "Change or cancel anytime.", then home indicator). No website header, footer or web navigation.

## §6 Section order (top to bottom)
1. Status bar: "9:41"; cellular, Wi-Fi, battery icons.
2. Back arrow (←); heading "Review your plan" with "Edit" at the top right.
3. Teal card: "Standard" / "Beautifully simple, 100% mobile".
4. White card with the card-network logo: "Virtual Cardnet".
5. Heading "Payment summary".
6. Pale mint row: "Membership fee" / "Free".
7. Teal button: "Confirm Standard".
8. Small grey text below: "Change or cancel anytime."
9. iPhone home-indicator bar at the bottom; no bottom tab bar.

## §7 Per section
- Back arrow and "Edit": taps not tested.
- White card: logo of overlapping red/orange circles inside a grey circle, label "Virtual Cardnet".
- "Membership fee" / "Free" is the only money-related value on screen; no currency symbol, amount, balance or other price appears.
- "Confirm Standard": tap not tested.
- The Mobbin "See similar" pill floated over the bottom of the frame and partly covered "Change or cancel anytime." — still readable after scrolling.
- No greeting, balance, other lists, or tab bar.
- Mobbin context (not built): header links "MCP", "Customers", "Pricing", "Log in", "Join for free"; "Save" and "Copy"; "Explore similar screens" carousel with Larder Lane, Echo Vault, Pivotly — "Checkout Summary", Ridebolt — "Payment confirmation", Threadline, Resello, Paylo — "Card Confirmation", Aurum Motors, Vestry, Stride Forge — "Checkout with Address", Cartwave, Edge Club, Gallerist, Tickermart, Coinpouch, Green Ladle, Console Hub — "Purchase Confirmation", Hartwell.

## §8 Components and interaction
All components are static parts of the captured image; no taps tested. Empty, loading, error, hover and disabled states were not observed. No form, cart or further checkout steps.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | "See similar" click (Mobbin) | Click | Not verified | not recorded |
| 2 | "Save" / "Copy" click (Mobbin) | Click | Not verified | not recorded |
| 3 | "Explore similar screens" card click | Click | Not verified | not recorded |
| 4 | Mobbin header links | Click | Not verified | not recorded |
| 5 | "Confirm Standard" and "Edit" buttons | Tap | Not verified | not recorded |
| 6 | Back arrow and "Virtual Cardnet" card | Tap | Not verified | not recorded |
| 7 | Hover effects (Mobbin default transition 150ms cubic-bezier(.4,0,.2,1)) | Hover | Not verified | 150ms (Mobbin page only) |
| 8 | Mobbin mobile layout | Resize | Not verified | not recorded |
| 9 | Loader / preloader | Page load | Absent | — |
| 10 | Video | Page load | Absent | — |
| 11 | Pop-up | Page load | Absent | — |
| 12 | Modal | Page load | Absent | — |
| 13 | Marquee | Page load | Absent | — |
| 14 | Animated counter | Scroll | Absent | — |
| 15 | Typing effect | Page load | Absent | — |
| 16 | Carousel motion on the screen | Page load | Absent | — |
| 17 | Entrance animation of plan card and summary | Page load | Absent | — |
| 18 | Autoplay | Page load | Absent | — |

Documented: 0 movements. Not observed: 18.

## Terminal inspection notes
The five downloaded CSS files belong to the Mobbin platform, not to the app screen; their values (font "saans", 150ms default transition, slide 300ms cubic-bezier(.87,0,.13,1), shimmer 2.5s, pulse 1.5s, spinners 0.8s and 5s, prefers-reduced-motion present) apply only to Mobbin's own controls and are not used for the screen.

## §9 Flow (implied, untested)
Choose the "Standard" plan → review ("Review your plan", "Membership fee" / "Free", "Virtual Cardnet") → tap "Confirm Standard".

## §11 Not present
No video, autoplay or audio; no cookie banner, pop-up, modal or form; no loader; no NightRun Nine site navigation, footer, copyright or contact; no pagination, "load more", map, 3D viewer or embed.

## §12 Uncertain
Behaviour of every button was untested; Mobbin footer not recorded; exact keyframes unavailable (no DevTools) so durations stay "not recorded".

## Responsive
Observed only as one portrait iOS screen; no desktop or tablet version exists. Exact iPhone model not recorded — use a 390px portrait frame centred on the page; on narrower viewports let it fill the width.
