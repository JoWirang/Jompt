# Stillwater Commons — Student Residence Replica Prompt

## Role
Rebuild the observed student apartment website as a self-contained homepage and a second local floor-plan view, preserving the light editorial layout, apartment prices, amenity list, distance summary, gallery heading, shortened testimonials, FAQ, and footer.

## Goal
Show the source's spacious white page, lilac accents, dark pill navigation, serif display headings and apartment photo placeholders without copying original image assets, address, real contacts, resident identities or maker details.

## Rules
- Use this prompt and `replika-21oaks-org-spesifikasi.md` only; do not browse or copy original source/assets.
- Fictional residence `Stillwater Commons`, fictional campus `Stillwater Institute`, fictional city `Pinehaven`. Do not use the original operator, campus, city, stadium, street, phone, email, owner/developer or named reviewers.
- Preserve recorded prices, unit sizes, counts and commute minutes. Recast exact original plan names as `D1`, `D1 Premium`, `D2`, `D2 Premium`, `C1`, `C1 Premium` (generic unit codes). Preserve inconsistencies: `$0.00` minimum vs cheapest $695 plan; 1,108 ft²; `Sep. 26` without year.
- No real apartment photos: use labelled neutral placeholders, never drawings that imitate a real property. Gallery has no image content or captions because none was recorded.
- Keep homepage and second floor-plan view in one file. No form, rental application, login, working availability, or pricing filter behavior. Buttons that were not tested remain inert; local links may navigate between these two views and page sections.
- No cookie banner, external badges/iframe, social links, network requests or audio/video. Do not invent animation; day/night slider stays static at 65.
- Four FAQ answers must remain paired as recorded only; sentences cut off in the source stay truncated. No customer identity: remove the three real reviewer names.
- Self-contained `index.html`, inline CSS/JS, accessible labels, keyboard controls and responsive fallback.

---

# Replica Specification

## §1 Identity and visual direction
Fictional `Stillwater Commons`, student residences near `Stillwater Institute` in fictional `Pinehaven`. White background, dark text, pale lilac controls and hand-drawn-style underline as a simple CSS line. Headings generic serif, body generic sans-serif; no named fonts or invented source color codes. Spacious, static sections.

## §2 Header and hero
Header: `Stillwater Commons`; central black pill `Menu` and lilac `Schedule a Tour`; right lilac `Apply Now` and circular moon glyph. Buttons are inert. Omit the third-party vertical awards iframe/badge.

Hero image placeholder labelled `Apartment interior photo placeholder`. Headline `YOUR SPACE.` / `STILL ON.`; retain underline below `ON.`. Copy: `Freshly renovated and upgraded. Minutes from Stillwater Institute. Designed for focused mornings, long nights, and balanced student living.` Price `Starting at $695/month`; `Scroll ↓`; static vertical sun/track/handle slider at `65`; three small neutral thumbnails (no invented descriptions).

## §3 Routine and apartment plans
`Designed around your routine`; copy `From quiet study corners to shared spaces that bring people together, every detail at Stillwater Commons is designed for the way students actually live.` Four cards:
- `Study` — `Quiet, focused spaces designed for deep work.`
- `Gym` — `A modern fitness space to keep your routine on track.`
- `Pool` — `A resort-style pool for sunny afternoons and downtime.`
- `Lounge` — `Comfortable shared spaces to relax and connect.`

`Stillwater Commons`; `Choose the layout that fits your life.` Six plan cards, each label `Available` and inert `Explore Details`:
- `D1 / 4 Bed / 2 Baths / 1,108 ft² / $695.00 /month`
- `D1 Premium / 4 Bed / 2 Baths / 1,108 ft² / $730.00 /month`
- `D2 / 4 Bed / 4 Baths / 1,372 ft² / $760.00 /month`
- `D2 Premium / 4 Bed / 4 Baths / 1,372 ft² / $820.00 /month`
- `C1 / 3 Bed / 3 Baths / 1,107 ft² / $815.00 /month`
- `C1 Premium / 3 Bed / 3 Baths / 1,107 ft² / $865.00 /month`

## §4 Amenities, location, gallery
`Amenities`, lead `Everything you need, right here.` Ten labels: `Study Lounge`, `Fitness Center`, `Resort-Style Pool`, `Outdoor Grill Area`, `Community Events`, `High-Speed Internet`, `In-Unit Laundry`, `Pet Friendly`, `Parking Available`, `24/7 Maintenance`.

`Location`; lead `Minutes from campus, close to everything.` Fictionalized location sentence: `Located in Pinehaven — just minutes from Stillwater Institute and Commons Field.` Distances: `Stillwater Institute — 5 min`, `Commons Field — 5 min`, `Pinehaven Regional Airport — 15 min`, `Pinehaven Downtown — 10 min`.

`Gallery`; lead `Take a look around.` No thumbnails, captions or invented gallery items.

## §5 Testimonials and FAQ
Heading `Real Stillwater Commons experiences`. Three quotes stay truncated and identities removed:
- `I can't say enough about how great all of the improvements are going. The entire leasing team went…`
- `I wasn’t sure what to expect at first, but everything turned out way better than I thought. The apa…`
- `Living here has been easy from day one. Everything you need is already set up, and the layout just…`

`Frequently asked questions`; intro `Everything you might want to know before moving in. Didn’t find what you were looking for?` inert `Explore FAQ`.
1. `How do I apply for an apartment? Click “Apply Now,” choose your lease term and floor plan, and compl…` Answer `Click “Apply Now,” choose your lease term and floor plan, and complete the online application. If ap…`
2. `What does by-the-bed leasing mean? Each resident signs an individual lease and is only responsible f…` Answer `Each resident signs an individual lease and is only responsible for their portion of the rent.`
3. `What do I need to apply? To guarantee your bed space, you’ll need a signed lease agreement. Leases a…` Answer `To guarantee your bed space, you’ll need a signed lease agreement. Leases are generated once your ap…`
4. `Do I need a guarantor? Most applicants require a guarantor to meet the income requirement and ensure…` Answer `Most applicants require a guarantor to meet the income requirement and ensure monthly installment pa…`
5. `How long does approval take? Typically 24–48 hours, depending on how quickly your guarantor submits…` Answer `Typically 24–48 hours, depending on how quickly your guarantor submits their application.`
6. `Can I apply if I’m not a Stillwater Institute student?` Answer `Yes. All applicants who meet the qualifying criteria are welcome.`
7. `How is rent paid? Rent is divided into 12 equal installments and is due on the 1st of each month. Ad…` Answer `Rent is divided into 12 equal installments and is due on the 1st of each month. Additional fees, suc…`

## §6 Closing and footer
Closing: `Find your place.` / `Make it yours.` inert `Schedule a Tour`; two labelled visual placeholders with descriptions `Black outline of a curved crescent moon with a small circular eye.` and `Modern lounge area with four green armchairs around an oval coffee table, a large flat screen TV on…` (keep trailing cut marker).

Footer: `Stillwater Commons`, `Your space.`, `Still on.`; Discover links `Stillwater Commons`, `Amenities`, `Location`, `Gallery`, `How to apply`, `Contact`. Fictional location only, no street address or phone. Email `hello@stillwater.example`. Hours exactly `Mon - Fri:10am - 6pm`, `Sat:10am - 5pm`, `Sun:1pm - 5pm`. Legals `Privacy Policy`, `Accessibility Policy`, `Equal Housing`, `Disclosures`. `Back to top`, social service names as inert labels only. Copyright `© Stillwater Commons Living`; `All Rights Reserved 2026`; maker credit removed.

## §7 Second local floor-plan view
Heading `Stillwater Commons near Stillwater Institute`. Static filters: `Type` — `All`, `General`, `Premium`; `Bedrooms` — `3BR`, `4BR`; `Price` inputs `$0.00` and `$865.00`, range label `$0 – $865`; `Move-in` — `Now`, `Later`. These controls do not filter.

Six plan cards repeat with inert static placeholder `Photo 1 of 7`, `Previous photo`, `Photo 1 – Photo 7`, `Next photo`, and `Explore Details`. Do not simulate a carousel. Follow with same three truncated anonymous testimonials, seven FAQ items, closing and footer.

## §8 Interaction and not observed
Day/night control is static at 65; no response is claimed. Tour/apply/details/carousel/filter controls do nothing. Header section anchors scroll normally. Homepage-to-floor-plan local navigation works. All motion remains absent; no entrance, scroll reveal, parallax, autoplay or ticker. Only desktop was observed; narrow layout is a preview adaptation.

## What Does Not Exist
No real place/operator/campus/stadium/address/phone, named customer reviews, actual property photos, gallery content, functioning tour/application/filters/carousels, real badge iframe, cookie banner, media, external fonts, or interaction beyond local navigation. No source animation was verified.

## Build
Single inline `index.html`; local homepage/floor-plan state. Static visual placeholders, no external requests or media.

## Verify
Check section order, six exact prices/sizes, amenities count 10, distance values 5/5/15/10, all FAQ/truncation text, anonymous quotes, static slider 65, second view filter inconsistencies, fictionalized contacts, no real names or location, no external resources and no animation.
