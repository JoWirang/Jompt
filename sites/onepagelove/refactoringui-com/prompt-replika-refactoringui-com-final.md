# Dispatch Press Works — UI Design Book Sales Page (1:1 Replica Prompt)

## Role
Rebuild the Dispatch Press Works sales page (recorded as https://dispatchpressworks.example, observed 30 Nov 2026 on a 1919 × 998 desktop viewport) as a faithful, self-contained replica. This is a reconstruction, not a redesign.

## Goal
One `index.html`: a long, very dark single-column sales page for a UI design book plus video tutorials — hero with book cover, testimonials, problem/solution sections, "What we've put together", two pale pricing cards, FAQ and copyright footer, plus the free-chapters modal.

## Rules
- Copy text verbatim; invent nothing.
- Inline CSS and JS only; no video, audio, iframes, external images, fonts, scripts or network requests. Book cover, mock-ups, video thumbnails and palettes are CSS / inline SVG placeholders. Video cards are static cards showing the duration text.
- Generic sans-serif and monospace stacks only.
- Button hovers change colour instantly (no transition). The only timed motion is the modal (300 ms open / 200 ms close).
- The free-chapters dialog shows its text but its form does nothing. No cookie banner.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Dispatch Press Works — a book + video course teaching developers UI design. Page language English; tab title not recorded.

## §2 Colours and type
Near-black page (`#020509`) with dark navy panels (`#0b1627`, `#142133`, `#1d2b41`); white headings; pale blue-grey body copy; bright blue buttons (`#4d78ef`, `#709df7`); light cyan accent (`#7ed4fd`). Dark book cover with a pale blue spine. Two pale pricing cards. Large bold sans for headings (up to 4rem in the hero, 3.5rem and 2.5rem below), regular sans body. Breakpoints 40 / 48 / 64 / 80 rem.

## §3 Hero
- Eyebrow: `FROM THE CREATORS OF BREEZE CSS · OVER 30,000 COPIES SOLD · ★★★★★ 4.68 ON READSHELF`
- Headline: `Make your ideas look awesome, without relying on a designer.`
- Subhead: `Learn how to design beautiful user interfaces by yourself using specific tactics explained from a developer's point-of-view.`
- Buttons: `Get two free chapters`, `Buy now`
- `Dispatch Press Works` / `Alden Ward | Stefan Shore`
- Large dark book cover with pale blue spine on the right.

## §4 Testimonials
1. `This is the survival kit I wish I had when I was starting out building apps.`
2. `This book should be required reading for any developer who has to deal with UI.`
3. `Dispatch Press Works is an absolute must read.`
4. `Fantastic book, well structured, easy to read and really practical. I can't recommend it enough. It helped me to produce designs which look professional and modern, with a clear and efficient process.`
5. `This book provides the practical design tactics that every developer needs.`

## §5 Middle sections (each a large white heading with small component mock-ups)
`Most design courses are missing the mark.` → `Start with a feature, not a layout` → `Don't settle for bad design` → `You don't have to be a designer to make a product look good.`

## §6 What we've put together
- `The Book` — `Over 290 pages of practical tactics and design systems, for use in all the projects you build.`
- `Video tutorials` — `The book will teach you a ton, but sometimes it's easier to learn by watching. Watch over our shoulders as we apply the same tactics from the book in real time.`
- Video cards: `Designing a complex form interface` `11:13`; `Building a data-focused dashboard` `17:20`; `Styling a text-focused landing page` `12:08`
- `The Component Gallery`, `Color Palettes`, `Font Suggestions`, `Custom illustrated icons`

## §7 Pricing
`Get Dispatch Press Works today.` — `Book + Videos` `$149`; `Book Only` `$99`. `Over 20,000 people have used this book to learn how to design better interfaces.`

## §8 FAQ and footer
`Frequently asked questions`: `Is the book available in any other languages?`; `Who is this book for?`; `What if I'm not happy with the book?`; `Do you offer refunds?`; `Do you offer team pricing?`; `Who wrote the book?`; `What if I want to use the book with my team?`; `I have a different question`. Answers were not recorded — render the questions as collapsible rows with a neutral placeholder answer.
Footer: `Copyright © 2026 Dispatch Press Inc.`

## §8B Free-chapters dialog
Opens after clicking `Get two free chapters`, centred over a dimmed, blurred backdrop; closed with an X button. Text: `Get the sample chapters`; `Sign up to get two free chapter previews on building color palettes and designing without labels.`; field `Email address`; button `Get free chapters`; `We'll also send you a couple of emails about Dispatch Press Works. Unsubscribe anytime.` After closing, the trigger button shows a white focus ring.

## §8A Motion Table

| # | Trigger | Element | Effect | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Hero | Identical on both loads; no fade | Not observed | not recorded |
| 2 | Hover buttons / rating row | Buttons | Instant colour change only | Not observed | none |
| 3 | Click `Get two free chapters` | Modal | Backdrop fades in; panel fades and scales 95→100 | Verified | open 300 ms ease-out / close 200 ms ease-in |
| 4 | Focus after close | Button | White focus ring (static state) | Not observed | — |
| 5 | Scroll | Page | Plain scroll, no animation | Not observed | — |

## Responsive
Only desktop was observed. On narrow screens stack the hero (cover below copy), make pricing cards and video cards a single column.

## What Does Not Exist
No cookie banner, no second page, no hover animation, no load or scroll animation, no playing video (hover-play exists on the source cards but is not built).

## Build
Single `index.html` with the sections in order, placeholder imagery, accessible modal (focus trap-lite, Esc to close, returns focus to trigger) and a FAQ accordion.

## Verify
Copy matches verbatim; prices `$149` and `$99`; modal timings 300 / 200 ms; no external requests; reduced motion removes the modal transition.
