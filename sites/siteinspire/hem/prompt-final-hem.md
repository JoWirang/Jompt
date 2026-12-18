# Bramble Labs 546 — Furniture Store, Region Modal State (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds modern furniture e-commerce sites exactly as observed, including blocking modals.

## Goal
Build a 1:1 replica of Bramble Labs 546 (bramblelabs546.example), a fictional design-furniture store, as one `index.html`. Every page (home, `/pricing`, `/about`, `/blog`, `/contact`, `/careers`, as hash routes) shows the same state: a full-screen region/customer modal over a blurred living-room photo, plus a privacy banner at the bottom. Tab title on all pages: "Imaginative designs of obsessive quality — Bramble Labs 546". Observed 28 Nov 2026. MODAL-BLOCKED: most content was never observed.

## Rules
- Use only observed text; invent no products, prices, testimonials or footer contacts.
- The modal is never closed and blocks scrolling on every page. Its heading "Bramble Labs 546" is plain text, not an H1 (level unverified). No verified headings exist anywhere.
- The nav items exist only in the page listing (not visible): build them hidden behind the overlay with a note.
- Privacy banner has only a "×" close and a link; no Accept/Reject/Manage buttons.
- The background photo is drawn with CSS shapes and blur (no `<img>`). Brand sans font: use a generic sans stack. Support `prefers-reduced-motion` (the source has a reduce rule).

---

# Replica Specification

## §1 Identity
Fictional brand "Bramble Labs 546", tagline in the tab title "Imaginative designs of obsessive quality". Clean white modal, black text, pill buttons; colourful playful furniture in the background.

## §2 Hidden navigation (listed only)
"Furniture", "Lighting", "Accessories", "Outdoor", "Inspiration", "Bramble Labs 546 x", "Trade", "About us".

## §3 Background (blurred, dimmed)
Bright living room: cream bouclé armchair and footstool, dark sofa with a pastel throw, yellow cylindrical shelving unit, green side unit, pink doughnut-shaped chair/ottoman in front, rug, books and plants. No legible names or prices.

## §4 Region / customer modal (full screen)
- "Bramble Labs 546"
- "Are you a private or trade customer?" — buttons "Private", "Business"
- "Please choose your region below" — buttons "Canada", "Europe", "United Kingdom", "United States"
- "Confirm selection" — grey, disabled (observed state; in the replica it may enable once both choices are made, but it never closes the modal)
- "None of the above?"

## §5 Privacy banner (bottom, every page)
Heading "We value your privacy". Text: "This website or its third-party tools process personal data. You can opt out of the sale of your personal information by clicking on the “Do Not Sell My Personal Information” link." Link "Do Not Sell My Personal Information". Close "×".

## §6 Sub-pages
`/pricing`, `/about`, `/blog`, `/contact`, `/careers`: identical modal + background + banner; no other content.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | overlay-show / content-show | 0.15s (measured) | cubic-bezier(.16,1,.3,1) | Verified |
| 2 | slide-up-and-fade | 0.4s (measured) | cubic-bezier(.16,1,.3,1) | Verified |
| 3 | accordion-down / up | 0.2s (measured) | ease-out | Verified |
| 4 | Most common transition | all 0.2s (measured) | ease | Verified |
| 5 | Modal locks scroll | observed | — | Verified |
| 6 | Other motion on home | none observed | — | Verified |

## Responsive
Breakpoints: min-width 425, 768, 1024, 1400, 1500px. Region buttons wrap to two per row under 768px; banner stacks.

## What Does Not Exist
Products, prices, testimonials, footer contacts, H1, any sub-page content, Accept/Reject buttons.

## Build
One `index.html`, inline CSS/JS, hash routing that keeps the same state, CSS-drawn background, no external requests.

## Verify
- Modal is visible and body scroll locked on every route; no `<h1>`.
- "Confirm selection" starts disabled; banner "×" closes only the banner.
