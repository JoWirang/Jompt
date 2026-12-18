# Sora Takahashi One — Creative Director Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds calm, editorial, image-first portfolios: white page, one grotesque sans, wide-tracked hero statement, grey list rows that turn black on hover with a floating preview.

## Goal
Build a 1:1 replica of the Sora Takahashi One portfolio (soratakahashione.example), a fictional freelance creative director and designer based in the fictional city of Valmont. Title "Sora Takahashi One — Creative director & Designer". One `index.html` with hash views: home (Works / Index), `#/about` and the project page `#/works/chauvelle`. English copy verbatim.

## Rules
- Copy text verbatim, including the lowercase "Mckay's" spelling, "N°12", "240 years", "360˚ views".
- No hero CTA, no scroll cue, no hero subhead, no contact block with an e-mail address, no "Available for freelance" badge, no copyright line, no cookie banner. None exist.
- Works shows a hover preview; Index is the same list in compact form (a simple toggle). Only Chauvelle has a project page; the other 14 rows are inert.
- Colours are visual estimates: white #ffffff, preview grey #f4f4f4, ink #111111, secondary grey #8a8a8a, hairline #e5e5e5. No accent colour. Radius 0, no shadows. Font weight regular; generic grotesque stack.
- Project imagery is neutral gradient stand-ins. The reel thumbnail is a static stand-in (never a video).
- Open conflict: the home link reads "Chauvelle Digital experience (025)" while the case page header reads "Digital experience (021)". Keep both as observed.

---

# Replica Specification

## §1 Identity and nav
Top nav "Sora Takahashi One / Works / Index / About". Nav is not pinned; it scrolls away. No search, cart, CTA, language switch or theme toggle.

## §2 Hero
H1 with wide letter-spacing: "Freelance creative director and designer, working with leading brands across brand image, films, campaigns and digital experiences." First paint is a blank white page with only the nav; content fades in within five seconds. No preloader.

## §3 Client strip and reel
A slow left-moving client logo strip: "AIR VALMONT", "NINA RIVA", "DOLCE & GALLINI", "Searchly", "ZADEN & VOLTA", "Nixa". A small "Reel 17→25" thumbnail bottom right cycles frames (a face, then a bright green poster).

## §4 Works list (15 rows, in order)
Chauvelle (label "Chauvelle Digital experience (025)"), Hollet, La Roche-Paloma, Louvain Voss, Patrin Philippon, Vertexa, La Postale, Mckay's, Nomen, Soundly, Aesel, Air Valmont, Saint Lorien, Appleby, Lorevia. Rows are grey; the hovered row turns black and shows its preview (Chauvelle: a tiara on blue). Works below appear as a staggered image grid revealing on scroll. No disciplines or years.

## §5 About view
H1 "I'm a multi-disciplinary creative, leading & crafting digital experiences, brandings, social strategies, films & campaigns. Working as a freelancer with studios & clients worldwide." Paragraph "Hi, I'm Sora Takahashi One, a freelance creative director and designer based in Valmont, working worldwide." Nothing else.

## §6 Chauvelle project view
Header "Digital experience (021)" and "Close ×" (returns home at the same scroll position). H1 "Chauvelle, Ballade N°12 at Vendelle. Get lost in more than 240 years of beauty and history, and discover the story of the High Jewelry Maison." Subhead "Discover this magnificent place through 360˚ views, untold stories, and a symphonic ballad by Chopin". Role "Creative direction / Global concept / Film lead / Design". Credits "Maison Clos (Film), Chut on écoute (Sound + VO), 60FRAMES (Development), Goodkin (Agency)". Awards "Web Craft Award / Design Honors / Grand Luxury Award". Then a stand-in visual; the top band first renders as an empty light grey strip.

## §7 Footer (all views)
"Sitemap" — Works, Index, About. "Socials" — Instagram, LinkedIn, Pinterest, Bluesky. "Contacts" — E-mail. No addresses, URLs or copyright.

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Content fades in after blank first paint | load | verified |
| 2 | Client strip drifts left | continuous | verified |
| 3 | Reel thumbnail cycles frames | continuous | verified |
| 4 | Nav scrolls away (not pinned) | scroll | verified |
| 5 | Staggered works grid reveal | scroll | verified |
| 6 | Row hover: name black, preview shows | hover | verified |
| 7 | Chauvelle page and "Close ×" back | click | verified |
| 8 | Scramble hero, letter stagger, image scale, parallax | — | not verified, do not build |

## Responsive
Desktop only observed; let the hero wrap naturally under 768px and stack the grid; unverified.

## What Does Not Exist
Hero CTA or subhead, video/audio players, forms, search, cart, popups, cookie banner, newsletter, testimonials, copyright line, other project pages.

## Build
One `index.html`, inline CSS and JS, hash routing, a pointer-following hover preview, CSS marquee, IntersectionObserver reveals; `prefers-reduced-motion` stops the marquee, frame cycling and fades.

## Verify
- "Mckay's" spelling, "N°12", "240 years", "360˚" intact; both (025) and (021) labels present.
- Nav not sticky; no external requests or media tags.
