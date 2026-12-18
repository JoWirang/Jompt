# Kestrel Works 67 — Free Creative Software Product Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds bold software product sites exactly: black and white base, vivid purple accents, big serif display headings, labelled panels instead of media.

## Goal
Build a static replica of the Kestrel Works 67 site (fictional, https://kestrelworks67.example), a free professional creative suite by Palette Co. Six views in one `index.html`: Home, Pricing, About, Blog, Contact, Careers. Pricing, Contact and Careers are 404 pages on the source. Use only recorded copy; where something was not recorded, show a small note panel instead of inventing it.

## Rules
- Copy headings, labels and buttons verbatim. Body copy was only summarised in the source report: show the summary as a short labelled note, not as invented marketing copy.
- Palette: purple #8b3dff / #7630d7 / #a370fc, red #db142c, green #a7f175, black #000, white #fff. Radii 12px, 9999px, 20px, 6px.
- Fonts: a serif display face for headings, a sans for body (generic stacks only).
- No `<img>`, no `<video>`: every visual is a labelled panel. The hero media is a panel reading "Unable to play media."
- Do not build studio or creator names, testimonial quotes or 404 request IDs.
- No cookie banner; only a static green round "Manage Cookies" button bottom-right.

---

# Replica Specification

## §1 Identity
Kestrel Works 67 — professional creative software for photo, design and illustration on desktop and tablet; free, no subscription. Browser H1 "Kestrel Works 67" (raw HTML variant "Create freely" is recorded but not used).

## §2 Header (all views)
Logo "Kestrel Works 67" and button "Try it for free". Other navigation was not recorded.

## §3 Home
- Page title "Professional Creative Software | Kestrel Works 67". H1 "Kestrel Works 67".
- Hero summary note: a free professional creative suite for photo, design and illustration, usable across desktop and tablet, with no subscription and no ads. Media panel "Unable to play media." Buttons "Try it for free", "Try for free", "Get Kestrel Works 67 free".
- H2s in order: "No more app switching" (large blank grey demo panel, "Learn more"), "The new standard" (three large blank cards: grey, cream, pink), "A Brigade of creatives" ("Explore the collection"; creator names not recorded), "Made for the big screen" ("Browse all features"), "Pro power, zero price" ("Zero bucks. Forever.", "$0", "$0.00"), "Kestrel Works 67 Essentials" ("Explore the essentials"), "Inspired.zine" ("Read the stories", "Explore more"), "Free your files".
- Figures shown: "10x", "1000s", "1", "100%" (labels not recorded).
- Testimonial names only: Vera Fontaine, Oren Shai, with a note "quote text not verified".
- Footer: "Get Kestrel Works 67 free" above a huge "Kestrel Works 67" wordmark; columns "Product", "Discover", "Help", "Connect" (links not recorded); "by Palette Co", "©2026 Quill Europe Ltd. All rights reserved", "Cookies", "Privacy", "EULA", "Terms", "Terms of sale", "Manage Cookies".

## §4 404 views (Pricing, Contact, Careers)
Title "Error". H1 "Not found (404)". Text "Sorry, the page you are looking for does not exist." Link "Go back to the homepage". On Pricing only, a note: one 108×32 image was unavailable and the logo above the error looked distorted.

## §5 About
Title "The Kestrel Works 67 Manifesto – For Creatives, By Creatives". No H1. Main H2 "Creative freedom shouldn't come with a price tag. So we made sure it doesn't." Labels "The Kestrel Works 67 Manifesto", "Made in Quill", "We're with you", "Our mission", "Our history", "Our team", "We're hiring". Summary note: origin as a suite built by creatives, the move to free software, history from the 1980s to today, artwork credited to Scott Bramwell. Then "Inspired.zine", "Free your files", footer.

## §6 Blog
Title "Inspired.zine | Stories, Ideas & Creative Voices from Kestrel Works 67". H1 "inspired.zine". H2s "Inspiration", "Switching to Kestrel Works 67", "Pixel-perfect worlds", "Kestrel Works 67 Essentials for Desktop", "Kestrel Works 67 Essentials for tablet", "Stories", "Topics", "Browse all topics", "Community", "Product", "Create together.", "Free your files". Labels "Fresh Drops", "Latest", "Read article", "Read story", "Browse all stories". Summary note: articles on switching, a designer's pixel-art work, a V2.7 feature round-up, Essentials guides.

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration / easing |
|---|---|---|---|---|---|
| 1 | Load | Hero media | Did not play ("Unable to play media.") | Verified | — |
| 2 | Idle | Accent shape | Gentle wobble, alternate, infinite | CSS value only | 1.3s cubic-bezier(.95,-.1,.68,1.17) |
| 3 | Load | Hero heading | Rise in once | CSS value only | 2.6s cubic-bezier(0,.55,.45,1) forwards |
| 4 | Idle | Marquee-like strip | Linear loop | CSS value only | 8s linear infinite |
| 5 | Hover | Buttons | transform .2s, background-color .2s | CSS value only | ease-in-out |
| 6 | Scroll | Cards and logos | Appear as stills; no motion verified | Verified | — |

## Responsive
Breakpoints 600 / 900 / 1200 / 1650 px; cards stack under 900px.

## What Does Not Exist
Images, videos, iframes, cookie banner, loader, testimonial quotes, creator names, extra nav links, prices other than $0.

## Build
One `index.html`, inline CSS/JS. Hash views `#pricing`, `#about`, `#blog`, `#contact`, `#careers`. `prefers-reduced-motion` stops all animations.

## Verify
- Headings in the recorded order; summary notes are clearly labelled as notes.
- Three 404 views share the same copy; Pricing adds the logo note.
- No `<img>`/`<video>`, no external requests.
