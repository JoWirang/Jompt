# Henrik Solberg 14 — Hand-Painted Branding Studio Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds tactile, retro studio portfolios: warm off-white canvas, plain grotesque type with signature-style lettering, an expressive photo collage with scroll parallax, and small line illustrations.

## Goal
Build a 1:1 replica of the Henrik Solberg 14 portfolio (henriksolberg14.example) — Henrik Solberg 14 & Sign Co., a Riverton-based branding, illustration and sign painting studio. One `index.html` with the homepage plus two hash views: Rates (`#/rates`) and the Kaleo case study (`#/case-studies/kaleo`).

## Rules
- Copy text verbatim, keep the source typo "that give it character", keep "READ ABOUT IT" uppercase and prices exactly ("from $6,000", "$125/h").
- No top navigation menu: navigation is a bottom anchor nav (Work, Info, Services, Contact). Header holds only an EN/FR toggle (EN active; FR does nothing).
- No captions under collage photos, no contact form, no testimonials, no footer columns, no cookie banner.
- The "Join the mailing list" dialog exists but is closed; it never submits anything.
- Colours (visual estimates): canvas #f6f1e6, ink #1a1a18, beige #ddd2b8. Font: a plain condensed grotesque (generic stack), regular/medium weight, plus a cursive accent for signature lettering.
- All project photos become labelled CSS-drawn tiles. No video, no images.

---

# Replica Specification

## §1 Identity
Henrik Solberg 14 & Sign Co. — Riverton-based branding, illustration and sign painting studio; tactile, human, retro.

## §2 Header
EN/FR toggle only (EN active). No logo text, menu, CTA, search or cart.

## §3 Hero
Three-column collage (key tag top left, Kaleo window left, Twin Pines centre, Reverie centre, mural right) with masthead "Henrik Solberg 14", subhead "RIVERTON-BASED DESIGN STUDIO" and button "Let's chat".

## §4 Intro
"We are a Riverton-based branding, illustration and sign painting studio. We make bold, playful visuals for brands that want to stand out — with a focus on traditional craft and quality over everything."

## §5 Portfolio collage
17 project tiles, no captions: Kaleo coffee and ice cream window illustration; Twin Pines Lakeside Resort logo; Twin Pines motel-style key tag; Reverie window lettering; Reverie logotype on a mirrored wall; Studio Le Lynx leaping-lynx identity; hand-lettered address number 122 on a transom; Feather restaurant doors; Gentlewood circular lockup "Gentle for you, kind to the planet"; Gentlewood Rosehip Ritual Cream jar; Gentlewood Restorative Facial Oil carton; Kaleo Café & Glaces storefront; Hostal Sol T-shirt with pink jaguar and palm; Gentlewood Fine Botanicals logo suite; Mellow Brasserie A-frame sign with gnomes; Mellow Brasserie "Bière Froide" A-frame; one unnamed tile.

## §6 Manifesto
"We combine design rationale with human artistry to create signs that have character and longevity."

## §7 Case study teaser
"Kaleo Café & Glaces" — "A playful visual identity and a full hand-painted storefront for a new Riverton café and ice cream shop." Link "READ ABOUT IT".

## §8 Philosophy
"Henrik Solberg 14 is guided by two main principles: that good design is straightforward and that the best designs feel human. We believe every element should have a reason for being there, favouring clarity over complexity and ideas over decoration. Tactile methods of production, such as hand-lettering, drawing and painting, are inseparable from our process. Working by hand leaves evidence of the maker in the work that give it character, create a stronger emotional connection, and ultimately make it more memorable." Small line illustrations (bow, canoe, gardener).

## §9 Our process
"We work collaboratively, keeping you involved without burdening you with the nitty-gritty. We begin by understanding your needs, defining the problem and establishing clear goals, then use these as the foundation for our creative decisions. We handle all painting in-house, carrying the work from concept to completion and ensuring the character of the design is preserved along the way."

## §10 Who we work with
"We work with businesses with a strong sense of place, where signage and the physical environment are central to the brand experience. We tend to work with clients in industries related to the outdoors, hospitality, recreation and wellness. We take particular pride in partnering with brands that value environmental sustainability and foster community."

## §11 Services
Branding, Illustration, Sign Painting. Link "Click here to see our rates →".

## §12 Get in touch
"Get in touch" / "Tell us about your project." / "Have a project in mind? Email us at hello@henriksolberg14.example" / "Or say hello" / "Business: Henrik Solberg 14 & Sign Co." / "Phone: +1-000-000-0000" / "We are based in Riverton. We work with clients across North America and beyond." Then "© 2026 Henrik Solberg 14".

## §13 Bottom nav
Work, Info, Services, Contact (underlined, in-page anchors).

## §14 Rates view
H1 "Rates & services" / "Here's a look at what we charge and how we like to work." Branding from $6,000; Illustration from $1,000; Sign Painting from $2,000; Hourly rate $125/h.

## §15 Kaleo case study view
"Kaleo Café & Glaces — Visual identity & sign painting". Client: Kaleo Café & Glaces. What we did: Visual identity, Illustration, Signage. Overview: "The most memorable brands communicate their values beyond visual identity through the physical space they inhabit. With Kaleo, we were faced with the challenge of bringing an inviting, artisanal, human character into their very modern space."

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Load reveal: collage tiles rise from the bottom at staggered heights | not recorded | not recorded | verified |
| 2 | Scroll parallax: three collage columns move at different speeds | scroll-linked | linear | verified |
| 3 | Bottom nav anchor scroll | not recorded | not recorded | verified |
| 4 | Newsletter dialog | appears, closed without submit | none | verified |
| 5 | Hover on work tiles / nav | none (pointer only) | none | verified no motion |
| 6 | Tilt, draw-in, word-by-word reveal, drift | none | none | not present |

## Responsive
Observed on desktop only. Fallback: collage becomes two columns, text blocks full width, bottom nav stays.

## What Does Not Exist
Top nav, footer columns, testimonials, contact form, cookie banner, video, audio, maps, dark mode, the other nine case studies, French content.

## Build
One `index.html`, inline CSS/JS, rise-in on load, rAF scroll parallax on three columns, hash views for Rates and Kaleo. prefers-reduced-motion disables rise-in and parallax.

## Verify
- Hero masthead, 17 uncaptioned tiles, all copy blocks verbatim.
- Rates shows four prices; Kaleo view shows client and overview.
- No external requests, no media tags.
