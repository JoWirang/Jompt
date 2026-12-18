# Bluebird — Real-Time Messaging Product and Sunset Notice

## Role
Rebuild the observed one-screen messaging product landing page and its linked sunset notice as a self-contained preview.

## Goal
Match the bold bright-blue hero, oversized three-line headline, small product claim, blue announcement card, social text link, and large friendly smartphone illustration. Provide a separate sunset notice view with readable copy and four collapsed questions.

## Rules
- Use this prompt and `replika-honk-me-spesifikasi.md` only. Do not browse, copy source code, fonts, assets, people or brand marks.
- Fictional product name `Bluebird`; no original product or parent-company names, logos, external URLs or social destination. The sunset notice remains clear that the fictional service is discontinued.
- Keep exact captured copy where specified, except identifiable names are replaced by fictional entities. The acquisition answer is generalized and no real company is named.
- No cookie banner, pop-up, audio, external asset, external font, video or network request. The phone game is drawn with inline CSS/text shapes; not a real game or playable control.
- One self-contained `index.html` with inline CSS/JS. First route is homepage. Announcement card opens the local sunset view; `Back to product page` returns home.
- Do not add motion to static phone/bubbles. Load reveal may use a conservative 1s stand-in (not measured); provide reduced-motion static fallback.
- Accessible color contrast, semantic headings, visible focus, keyboard-safe controls and responsive fallback.

---

# Replica Specification

## §1 Homepage hero
No header bar and no navigation menu. Solid bright-blue full-viewport background, small white speech-bubble smile mark at upper left. Left column: brand mark, headline lines `Really,` (yellow), `real-time`, `messaging.`; subheading `The best way to chat in real-time with friends.`; pale blue rounded announcement card with `Read Announcement ↗` / `Bluebird has been sunset`; small `Social` text link with no external target.

Right: large black-framed smartphone, vivid green screen and floating yellow flower bubble and pale-blue grey-heart bubble; small pale dots on blue backdrop. Phone screen includes `9:41`, fictional friends/avatar circles, `rach` (intentionally cropped fragment), confetti/game panel with `You Won!`, `Play Again`, `End Game`, and speaker/game/microphone icons as simple text/circle indicators. Keep all text inside an abstract non-interactive display. Desktop page is one viewport; mobile stack as a fallback, not claimed as source-observed.

## §2 Sunset page
White background, narrow centered text column, small black speech-bubble smile at top left and two decorative orange-yellow/pink speech bubbles near upper right. Heading `Sunset`. Copy:
- `To our community,`
- `Following the acquisition of our parent company in November 2023, Bluebird has been discontinued and will no longer receive updates.`
- `Since launching, Bluebird has held a special place in many people's hearts and provided new, exciting ways to communicate and make friends. We facilitated over 2.6 billion characters typed, 170 million honks made, and hundreds of millions of combined images, audio and videos sent. We worked hard to build a beautiful, unique experience and bring an element of delight into people's lives all around the world.`
- `We've had a blast creating Bluebird and want to thank all of you for giving us a chance and being such a kind, engaged community along the way. Thank you for all the honks.`
- `Special Thanks`; `Bluebird wouldn't have been possible without our incredible team, investors and friends. Thank you for all your help and support.`
- `Who acquired Bluebird?`; answer: `Bluebird was acquired by a technology company as part of its acquisition of a software engineering group.`
- `What will happen to my Bluebird account?`; `All Bluebird accounts are now inaccessible.`
- `Will I still be able to contact support with questions?`; `Since Bluebird has shut down, we're unfortunately unable to respond to individual requests.`
- `Will Bluebird ever be available again?`; `Currently, there are no plans to relaunch Bluebird. Any updates or changes will be reflected on this site.`
- Footer `© 2026`; `Social` (inert).

`Special Thanks` sits in a pale cream rounded card with three small pink/orange/yellow hearts. Four questions are collapsed initially with `+`; click/keyboard toggles captured answers. Homepage has no footer; sunset page has only its small footer.

## §3 Palette and type
Descriptive, no invented measured values: vivid bright blue background, white and black copy, yellow headline highlight, pale-blue announcement card and heart bubble, bright green screen, black phone frame, pale cream sunset thank-you card, tiny scattered pale dots. Generic sans-serif; bold large headlines.

## §4 Motion and unknowns
| Element | Trigger | Observed | Preview |
|---|---|---|---|
| Homepage and sunset content | Load | Slow opacity reveal; timing not measured | 1s stand-in reveal only; reduced motion shows immediately |
| Phone, bubbles, dots | — | Static in captured session | Static |
| Announcement card hover | Hover | No visible change recorded | No special effect; card navigates locally |
| `animation` control | Click, not tested | Destination/action unknown | Omit; no invented behavior |
| Social link | Click, not tested | Destination unknown | Non-link label only |
| Sunset FAQ | Click, not tested; answers captured in page text | Four collapsed rows in observation | Toggle the recorded answers accessibly |

## What Does Not Exist
No active messaging service, real game, playable phone controls, working social link, homepage footer, pricing, cookie banner, popup, audio, external media/fonts, real company/person identifiers, responsive source proof, or measured reveal timing.

## Build
Single `index.html`, inline CSS/JS only. Local route state for homepage and sunset notice. CSS-only phone, bubbles and dots. No network calls or media elements.

## Verify
Check three headline lines, announcement link to sunset view, phone copy including partial `rach`, static decorations, exact sunset metrics and four FAQs, no identifiable third-party names, no audio/video/external requests, and reduced-motion no-reveal behavior.
