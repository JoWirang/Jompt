# Papertrail East — Web Design Studio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds photographic studio sites with a full-bleed hero slideshow, giant white sans headlines, a sticky scroll-driven work showcase and clear pricing cards.

## Goal
Build a 1:1 replica of the Papertrail East homepage (fictional studio, https://papertraileast.example): websites and digital identity, Europe based, working worldwide. One `index.html`, English copy verbatim.

## Rules
- Copy verbatim; prices only as shown ("From €4k", "€8k+", "€15k+"), no other money.
- Copy that was not captured verbatim in the source (hero intro, About text) is kept short and neutral; do not invent extra claims.
- Photography becomes labelled colour panels (terracotta, red-orange, olive, wood, blue). No `<video>`, no external resources, generic sans stacks.
- No cookie banner. The source showed a brief solid-blue screen on first load: a 0.6 s blue fade is acceptable.
- Palette: electric blue #2244FF, white #FFFFFF, dark navy #0A1230, terracotta #C96A3B, red-orange #E84A2F, olive #8A8A4A, wood #B08A5A.

---

# Replica Specification

## §1 Identity
Papertrail East, a studio for websites and digital identity. English with an NL toggle. Observed on desktop.

## §2 Header
"Papertrail East", "WEBSITES + DIGITAL IDENTITY", language pills "EN" / "NL", "MENU".

## §3 Hero
Full-width photographic slideshow with huge white text "Websites take form" (cropped at the right edge). Short intro beside a round thumbnail; pill "Europe based · Worldwide". Controls "Pause hero slideshow" and "Show next hero image: Warm tile and metal". Slides: bar interior, sheer vertical panels, red tiled bar.

## §4 About Papertrail East
"ABOUT Papertrail East" — short studio intro, a blue architectural interior image with a figure, then a line beginning "It's our signature…".

## §5 The Papertrail East Approach
"THE Papertrail East APPROACH" with small line icons: windmill, lightning bolt, hand.

## §6 Selected work (sticky, scroll-driven)
"Selected work" switching project by project as you scroll: "Heathland", "Moonrise", "Velvet Essence", "Studio KBC", "Pip Pals", each with a large photo and a round thumbnail.

## §7 Pricing
"Pricing" — "Good ideas. Great form." Cards: "Onepager" — "From €4k" — "4 weeks"; "Website" — "€8k+" — "4-6 weeks"; "Interactive" — "€15k+" — "4-8+ weeks". Each has "Start a project" and "What's included".

## §8 Closing
"Tell us about your project" — "Start a project" — "We usually reply within 2 hours".

## §9 Footer (dark navy, sky photo)
"Let's give your brand form.", "HAVE SOMETHING IN MIND?", "Start a conversation", "hello@papertraileast.example", "Based in Europe. Working worldwide.", links "Work", "Studio", "Pricing", "Back to top", "© 2026 Papertrail East", "Privacy Policy", "Terms of Service", "Local time 07:01 PM CET" (live clock).

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Auto | Hero slideshow | Images change without clicks; Pause and Next work | Verified | interval not timed; use 5 s, 0.8 s crossfade |
| 2 | Scroll | Selected work | Active project changes as you scroll (sticky) | Verified | scroll-linked |
| 3 | Scroll | Sections | Smooth transitions | Verified | not measured; use 0.6 s |
| 4 | Load | Solid blue screen | Brief, then content | Not verified | 0.6 s |

## Responsive
Desktop observed; cards stack below 900px.

## What Does Not Exist
Video, cookie banner, any price other than the three cards.

## Build
One `index.html`, inline CSS and JS: slideshow with Pause/Next, sticky work switcher, clock. `prefers-reduced-motion` stops autoplay and crossfades.

## Verify
Copy and prices match; no `<video>`, no external requests.
