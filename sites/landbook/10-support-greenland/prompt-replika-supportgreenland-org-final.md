# Meridian Studio 17 — Advocacy Campaign Site (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds campaign sites exactly as observed: text, numbers, colours, layout, components and behaviour, without adding, changing or "improving" anything.

## Goal
Build a 1:1 replica of the Meridian Studio 17 homepage (meridianstudio17.example), a fictional community advocacy campaign site with news, events, merch and a "Take Action" page. One self-contained `index.html` with inline CSS and JS, no external assets, no `<video>`.

## Rules
- Copy text verbatim: no paraphrasing, no case or punctuation changes, keep "800,000+" and "Sep 23, 2026" exactly.
- Add nothing: no extra sections, buttons, popups, cookie banner, eyebrow labels, marquee or arrows.
- Keep the interaction model: the header is sticky; the red "TAKE ACTION" tab is fixed to the right edge of the viewport; the hero wordmark is persistent, never a loader.
- The wordmark is a giant, very heavy condensed uppercase sans. Nav and labels are monospace uppercase. Generic font stacks only; never invent font names.
- Replace all photography with CSS gradients or inline SVG of similar composition (Arctic sea ice, sunset, fisherman silhouette).
- Do not beautify the design. Where a detail is uncertain, choose the closest version and do not invent copy.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Meridian Studio 17 — advocacy/community campaign site ("Meridian Studio 17's future belongs to Kalvikers") with a blog/media feed and a merch shop. Gallery tags: Big Type in Footer, Parallax, Charity, Sans Serif, Community. Multi-page; no login, paywall or subscription. English with an "EN | KA" language switch (KA = Kalvish). Light theme only.

## §2 Palette
Published palette (verbatim): #82A5C5, #A0999A, #343437, #7C7676, #575354, #6699C6, #A0B9D3, #667B9A, #27354A, #47566F. Visual estimates: background white #FFFFFF; wordmark black ~#111111; red half-sun and red tab ~#D21034; secondary grey text #7C7676 / #575354.

## §3 Hero wordmark (persistent)
Full viewport on load. Text "Meridian Studio 17" in giant black condensed uppercase, a red half-circle (the flag sun) at the top right. No other text or buttons. It stays visible; there is no loading screen.

## §4 Header (sticky, white)
Monospace uppercase menu in order: "NEWS" / "EVENTS" / "MERCH" / "TAKE ACTION" (paths /news/, /events/, /merchandise/, /take-action/). Language switch "EN | KA". No logo was recorded; do not invent one.

## §5 Headline
"Meridian Studio 17's future belongs to Kalvikers"
"Join 800,000+ people demanding respect for Meridian Studio 17's right to self-determination."

## §6 Full-bleed video band
Full-bleed Arctic imagery scrolling under the sticky header (in the source an autoplaying muted video cycles glacier, birds over misty water, a hooded man, aurora). Caption "VIDEO: VISIT Meridian Studio 17". Build as an animated CSS scene, never a `<video>` tag.

## §7 Latest Updates
Title "Latest Updates". Five dated items, Aug–Oct 2026. Only one is verbatim: "The agreement between Meridian Studio 17, Nordmark and Westland has been signed in Harbor City." — Sep 23, 2026. Also seen: "Democracy and self-determination must underpin the Meridian Studio 17 agreement", and dates OCT 9, 2026 and SEP 19, 2026. Mark the other items as not captured verbatim.

## §7B CTA
"Stand with Meridian Studio 17. Get involved today. TAKE ACTION" — "TAKE ACTION" links to /take-action/.

## §7C Newsletter
"Get notified about events and news…" Fields in order: name / email / country of residence dropdown. Button "JOIN THE MOVEMENT".

## §7D Footer
"SITE AND BRAND IDENTITY BY NORTHFOLD/STUDIO". Links: About / Contact / Organisations / Community Events / Privacy Policy. Social: Instagram, Facebook, YouTube (hrefs "#").

## §7E Floating tab
Vertical red tab "TAKE ACTION", fixed at the right edge at every scroll position; not part of the header, not a popup.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Hero video band | continuous | Scene cycles (glacier → birds → hooded figure → aurora) | Verified |
| 2 | No preloader | load | First paint white, then content | Verified |
| 3 | TAKE ACTION tab | scroll | Stays fixed at right edge | Verified |
| 4 | Sticky header | scroll | Content scrolls beneath | Verified |
| 5 | Persistent wordmark | load | Never disappears | Verified |
| 6 | Newsletter form | click | Submit result not recorded | Verified (no submit) |
| 7 | Parallax / fade-in | scroll | Not clearly captured | Not verified |
| 8 | EN \| KA switch | click | Behaviour not recorded | Not observed |

Durations and easings were not measured; choose calm natural values.

## Responsive
Viewport sizes were not recorded. Keep the desktop layout; under 760px stack the newsletter fields and shrink the wordmark with `vw` units. No hamburger menu was recorded.

## What Does Not Exist
No loader, no pricing, no dark toggle, no audio, map or 3D, no popup, modal or cookie banner, no CTA other than "TAKE ACTION" and "JOIN THE MOVEMENT", no login, cart, search, filters, pagination or infinite scroll.

## Build
One `index.html`: persistent wordmark hero, sticky header, fixed right tab, headline, animated Arctic band, Latest Updates, CTA, newsletter, footer. JS only for the scene cycling and a non-submitting form.

## Verify
- Wordmark persists; header sticks; red tab stays fixed on the right.
- Copy matches §5–§7 verbatim, including "800,000+" and "Sep 23, 2026".
- No `<video>`, no external requests, no cookie banner.
