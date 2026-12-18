# Meridian Studio 73 — Private Boutique Residence (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds quiet, editorial hospitality sites with ivory backgrounds, serif display type and gold accents.

## Goal
Build a 1:1 replica of the Meridian Studio 73 site (meridianstudio73.example), tab title "Meridian Studio 73 | Private boutique residence". One `index.html`, a long single page. The sub-paths /pricing, /about, /blog, /contact and /careers all show the same branded 404 (§16), tab title "404 | Meridian Studio 73".

## Rules
- Short strings (headlines, buttons, stats, distances) are verbatim. Long copy is summarised: a private residence on Lake Veloro for one couple at a time, a private garden and spa, gentle mornings, slow days, discreet service.
- Exactly one H1: "A Meridian Studio 73 where elegance is measured in silence".
- No prices, no testimonials, no street address, no phone number anywhere.
- No cookie banner, loader or pop-up.
- Colours: ivory #f4efe6, panel #fffaf1, espresso #1c0d08, cocoa #2a160f, bark #3b2418, gold #b49a62, hero gold #c9a24f, moss #263a28, sage #8f9a87, terracotta #792c18.
- Fonts: a high-contrast display serif for headings, a geometric sans for small uppercase labels, a neutral sans for body, a script for accents (generic stacks).
- Photos are drawn as labelled gradient panels; no video, no iframe.

---

# Replica Specification

## §1 Identity
Meridian Studio 73 — private boutique residence on Lake Veloro, created for one couple at a time.

## §2 Header
Logo "Meridian Studio 73"; nav "The Residence" / "Accommodations" / "Location" / "Experiences" / "Contact" / "Reserve"; language switch "EN" / "DE".

## §3 Hero
Full-height villa-and-garden photo panel (pool, lake, mountains) with a slow crossfade slideshow. Large "Meridian Studio 73", label "BOUTIQUE HOTEL", "DI Meridian Studio 73", and "Scroll to residence".

## §4 Intro
H1 "A Meridian Studio 73 where elegance is measured in silence"; H3 "Where elegance meets exclusivity"; stats "2 Guests" / "1 Residence" / "4 Bedrooms" / "1 Bathroom" / "1 Meridian Studio 73" / "2 Spa"; buttons "RESERVE YOUR STAY" / "DISCOVER THE RESIDENCE".

## §5 One couple at a time
H2 "Meridian Studio 73 — a residence created for one couple at a time"; H3 "A residence created to be lived in slowly".

## §6 Calm by design
H2 "A private, elegant boutique residence — calm by design"; H3 "Gentle mornings" / "An intimate spa" / "Private Meridian Studio 73".

## §7 Exclusively yours
H2 "Residence, Meridian Studio 73 and private SPA, exclusively yours"; H3 "Your residence" / "Your SPA" / "Your Meridian Studio 73".

## §8 Spaces
H2 "A calm residence — privacy, elegance and attention to detail"; cards H3 "Kitchen" (with photo panel), "Large double bed", "Bathroom". The source shows an empty cream strip below the kitchen photo.

## §9 Interlude
H2 "The art of doing nothing, beautifully".

## §10 Stay
H2 "Stay in your private residence in Meridian Studio 73"; nine H3: "Accommodation" / "The residence" / "Your Meridian Studio 73" / "Your SPA" / "Privacy" / "Your stay" / "The experience" / "The town" / "Your next step"; button "CONTACT THE RESIDENCE".

## §11 Your private residence
H2 "Your private residence"; H3 "Residence" / "SPA" / "Meridian Studio 73".

## §12 Location
H2 "Meridian Studio 73, Lake Veloro"; H2 "Valmora, at your pace"; H3 "Days around the lake" / "Days into the mountains" / "Days along the coast"; distances "5 min to the centre of Meridian Studio 73" / "10 min to the Meridian Studio 73 ferry terminal" / "2 h 30 min to Northgate Airport" / "5 min to the Meridian Studio 73 railway station".

## §13 A day here
H2 "Quiet mornings, soft light, and time that belongs to you"; H3 "The mornings" / "The daylight" / "The afternoons" / "The evenings" / "The night".

## §14 Reservation
H2 "Choose dates & details"; calendar with "Check-in" / "Check-out", months "August 2026" / "September 2026", weekday row "Mon Tue Wed Thu Fri Sat Sun", "Arrival — 15:00", "Departure — 11:00", "Guests", "2 Guests", "Total guests"; buttons "SEE ALL DATES" / "FIND YOUR DATES" / "SEND REQUEST".

## §15 Contact and footer
H2 "Contact"; H3 "Direct contact"; "You can reach us directly by email or phone" (no number shown). Footer: H2 "Meridian Studio 73", "hello@meridianstudio73.example", "@meridianstudio73", links "IMPRESSUM" / "PRIVACY POLICY" / "BOOKING TERMS".

## §16 404 page
Large "404", "PRIVATE BOUTIQUE RESIDENCE · Meridian Studio 73", H1 "This path is not in our Meridian Studio 73", buttons "RETURN HOME" / "CONTACT US", short note that the page may have moved or no longer exists. Not part of the single-file build.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Hero slideshow crossfade | 1.4s | ease | verified |
| 2 | Open space card image zoom | 700ms | ease | verified |
| 3 | General transitions (buttons, menu) | 220ms | ease | verified |
| 4 | Background / border transitions | 180ms | ease | verified |
| 5 | Thumbnail hover zoom | 260ms | ease | verified |
| 6 | Reservation calendar | not measured | not recorded | not observed |

## Responsive
Breakpoints at 980px, 640px and 380px: multi-column grids collapse to one column, nav becomes a compact row, hero display type scales with clamp(3.6rem, 9.4vw, 8.25rem); H1 clamp(2rem, 4.2vw, 3.8rem). One prefers-reduced-motion rule in the source.

## What Does Not Exist
Prices, currency, testimonials, street address, phone number, video, iframe, cookie banner, newsletter.

## Build
One `index.html`, inline CSS/JS, generic font stacks, gradient photo panels, hero crossfade between three panels every few seconds (1.4s ease). Calendar rendered statically. Respect prefers-reduced-motion.

## Verify
- One H1 with the exact text above; all listed H2/H3 present.
- Six stats and four distances present.
- No prices, no phone, no external resources.
