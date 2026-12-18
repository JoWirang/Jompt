# Harbor Craft 64 Business — iOS "Choose a plan" subscription paywall (1:1 Replica Prompt)

## Role
You are a front-end builder who recreates a single mobile app screen pixel-for-pixel as a static web page.

## Goal
Build one self-contained index.html showing the Harbor Craft 64 Business iOS subscription paywall ("Choose a plan") inside an iPhone-sized frame (390px wide, rounded corners) centred on a white page. All English UI text must appear verbatim.

## Rules
- Only the screen content is built; Mobbin page chrome (title, breadcrumb "Explore > Mobile > Screens", "Save"/"Copy" buttons, tags, the "See similar" pill, "Explore similar screens") is NOT built.
- No external resources of any kind: no fonts, images, scripts or stylesheets from the network. Use a generic system sans-serif stack (system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif).
- 0 `<video>`, 0 `<img>`, 0 `<iframe>`; all pictures, logos and icons are drawn with CSS shapes or inline SVG.
- Buttons and links with no real target carry `data-dead` and do nothing.
- Colours below are estimated from the screenshot, not measured from source files.
- No screen motion was observed; every animation in §8A is marked unverified. Include a `prefers-reduced-motion` rule.
- Source inspection note: the downloaded CSS (5 files) belongs to the Mobbin page, not to this screen (font "saans", Mobbin animations such as slide-down/up .3s, shimmer 2.5s, pulse 1.5s, spinner .8s); none of it is used for this screen.
- The 3D illustration on the Enterprise card is a CSS panel.
- Prices and percentages are statistic text, NOT durations.
- The Exchange description is built truncated exactly at "1% fee for" — do NOT complete it.
- The "Features for you" accordion is closed; its content is NOT built.
- Do NOT build a tab bar, bottom navigation, home indicator, search field, back arrow, profile, balance summary, other plan cards, toggles, checkboxes, trial text, terms/privacy links, "Restore purchase" or dates.

---

# Replica Specification

## §1 Screen structure
- Tall portrait screenshot with a dark background — near black/charcoal with a slightly lighter dark teal tint at the very top. One column: close button, heading, Enterprise card, two accordion rows, expanded feature group, two full-width buttons. Dark grey cards on the darker background, white headings, light grey body text.

## §2 Status bar
- "9:41" in white at the left (with a colon); right: cellular bars, Wi-Fi, horizontal battery, all white. No notch, no Dynamic Island. No home indicator.

## §3 Header
- Dark circular close button with a white "×" at top left.
- H1, large bold white: "Choose a plan".

## §4 Enterprise card
- Dark grey rounded rectangle with a 3D illustration on the right (dark grey/blue cube blocks with orange edges and two reflective silver spheres).
- "Enterprise" (large bold white); below it "From S$416.66/month" (smaller blue text).

## §5 Accordions
- Row 1: dark grey rounded row, sparkle/star icon in a white circle on the left, chevron pointing down on the right: "Features for you" — closed, no body text.
- Group 2: dark grey rounded container, globe icon in a white circle on the left, chevron pointing up on the right: "Business without borders" — expanded, with two items:
  - Bank/columns icon in a dark circle, "Multi-currency accounts" (bold white), below it "Set up as many accounts as you need to hold all your currencies" (smaller light grey, two lines).
  - Circular arrows/exchange icon in a dark circle, "Exchange S$250k at the interbank rate" (bold white, wrapping as "Exchange S$250k at the interbank" / "rate"), below it "A monthly allowance for exchange at wholesale prices. 0.6% fee for exchange over this monthly allowance. 1% fee for" (smaller light grey, three lines, cut at "1% fee for").

## §6 Buttons
- Primary: full-width white pill, black text: "Get Enterprise from S$416.66".
- Secondary: full-width dark grey pill, white/light grey text: "Discuss a custom plan".
- A short strip of plain dark background below, then the rounded bottom corners.

## §7 Text in reading order
- "9:41", "×", "Choose a plan", "Enterprise", "From S$416.66/month", "Features for you", "Business without borders", "Multi-currency accounts", "Set up as many accounts as you need to hold all your currencies", "Exchange S$250k at the interbank rate", "A monthly allowance for exchange at wholesale prices. 0.6% fee for exchange over this monthly allowance. 1% fee for", "Get Enterprise from S$416.66", "Discuss a custom plan". No forms, no testimonials; literal "USD" appears 0 times.

## §7B Notes
- Mobbin page title: "Harbor Craft 64 Business iOS Subscription & Paywall Screen"; tags "Subscription & Paywall", "Select", "Accordion" — not built.
- The bottom of the phone looked faded in a scrolled screenshot (cause unclear); build it at full dark contrast.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Status bar "9:41" (static) | none | Unverified | not recorded |
| 2 | Close button "×" + H1 "Choose a plan" (static) | none | Unverified | not recorded |
| 3 | Enterprise card "From S$416.66/month" (static) | none | Unverified | not recorded |
| 4 | Accordion "Features for you" (closed; expand motion not observed) | none | Unverified | not recorded |
| 5 | "Business without borders" group + two items (static) | none | Unverified | not recorded |
| 6 | Button "Get Enterprise from S$416.66" (static) | none | Unverified | not recorded |
| 7 | Button "Discuss a custom plan" + bottom strip (static) | none | Unverified | not recorded |
| 8 | 0 `<video>` in the built HTML (no video on screen) | n/a | Verified | n/a |
| 9 | prefers-reduced-motion rule in the replica (present; no animation to reduce) | n/a | Verified | n/a |
| 10 | Loader (no loader on screen) | n/a | Verified | n/a |

§8A counts: V=3, B=7, X=0.

## Responsive
- The phone frame is 390px wide with rounded corners, centred on a neutral page; below 430px viewport width the frame fills the width and drops its outer shadow and radius.
