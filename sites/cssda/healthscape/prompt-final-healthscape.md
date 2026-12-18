# Haven Physio Advisors — Payer & Health Plan Consulting Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds corporate healthcare consulting sites: a fixed navy header, a full-bleed hero carousel with fading slides, a contemporary serif for headlines over a grotesque sans, and teal accents.

## Goal
Build a 1:1 replica of the Haven Physio Advisors site, a fictional payer and health plan consultancy ("A MERIDIAN COMPANY"). One `index.html`; /pricing, /about, /blog, /contact and /careers all redirect to the home page (route them to the top of home). Page title: "Payer & Health Plan Consulting | Haven Physio Advisors". English copy verbatim.

## Rules
- Copy every quoted string verbatim; paragraphs not recorded word for word are short summaries.
- No prices, no testimonials, no address, phone or email anywhere.
- A privacy banner "We value your privacy" with "MANAGE SETTINGS" and "CONTINUE" is fixed at the bottom of every view and covers the bottom strip of the footer. It shows on every load; its buttons hide it for the current view only.
- The hero carousel has 4 slides with one H1 each, dot controls and a Pause button. Slides fade (opacity 1s ease-in-out); the H1 rises with sliderTextFadeInUp 1s cubic-bezier(.25,.46,.45,.94), sub-text delayed .5s, button .75s. Autoplay is on but the interval was not recorded; use a moderate interval and stop it with Pause.
- The hero background video (autoplay, loop, muted) is drawn as a labelled gradient panel, no `<video>`. Image areas that stayed pending (article area, three card images, client logos, careers image 1904 × 770) are pale placeholders.
- Footer marquee scrolls at 96s linear infinite.
- Colours: navy #00294c, teal #43b1c3, deep blue #112542, violet #3f2ac9, pale blue #f1f7fe. Fonts: a contemporary serif for headings, a grotesque sans for body; generic stacks only. Header height 70px.

---

# Replica Specification

## §1 Header (fixed, navy)
- Logo "Haven Physio Advisors" with "A MERIDIAN COMPANY".
- Nav "INSIGHTS", "EXPERTISE", "WHO WE SERVE", "ABOUT"; button "CONTACT US"; search icon.

## §2 Hero carousel (4 slides)
1. "Every payer strives for better."
2. "Integrating pharmacy to advance total cost of care solutions"
3. "Medicare Advantage enrollment depicts industry at a crossroads"
4. "Future-proof your health plan"
- Summary text per slide: the firm partners with clients across the payer ecosystem, with integrated pharmacy (PlanBridge), a 2026 Medicare Advantage report and three focus areas for 2030 transformation.

## §3 Meaningful insights
- H2 "Meaningful insights" over an article area (placeholders).

## §4 We know payers inside and out
- H2 "We know payers inside and out"; cards H3 "Actionable expertise", "Focused experience", "Meaningful insights" (image placeholders).

## §5 Privileged to serve
- H2 "Privileged to serve" over an empty pale-blue logo area.

## §6 Careers
- Eyebrow "GROW YOUR EXPERTISE IN A PURPOSE-DRIVEN ORGANIZATION"; H2 "Join our team of payer specialists and help drive meaningful change."; link "JOIN OUR TEAM"; large image placeholder (1904 × 770).

## §7 Contact / About
- Eyebrow "GET IN TOUCH", H2 "Contact us".
- Eyebrow "Haven Physio ADVISORS", H2 "About us".

## §8 Footer
- "Stay Updated", "SUBSCRIBE"; family marquee "MERIDIAN", "HOLLOWAY", "BRANDT"; SOC 2 and HITRUST statements; "© 2026 Haven Physio. All Rights Reserved.", "Privacy Policy", "Terms of Use".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Hero carousel autoplay | interval not recorded | not recorded | Unverified |
| 2 | Fixed header | n/a | n/a | Verified |
| 3 | Privacy banner fixed bottom | not recorded | not recorded | Unverified |
| 4 | Hero H1 sliderTextFadeInUp | 1s | cubic-bezier(.25,.46,.45,.94) | Verified |
| 5 | Slide fade | 1s opacity | ease-in-out | Verified |
| 6 | Hero video | autoplay loop muted (drawn as panel) | n/a | Verified |
| 7 | Ken Burns on hero image | not recorded | not recorded | Unverified |
| 8 | Footer marquee scrollingFooter | 96s infinite | linear | Verified |
| 9 | General transitions | .25s | ease-in-out | Verified |
| 10 | prefers-reduced-motion | present | n/a | Verified |

## Responsive
Breakpoints 768, 800, 900, 1000, 1100, 1200px. Under 900px the nav collapses to a menu button and the cards stack.

## What Does Not Exist
Pricing, testimonials, contact details, sub-pages (all redirect home).

## Build
One self-contained `index.html`, inline CSS/JS, no external resources, hash routes for the redirecting paths, prefers-reduced-motion stops autoplay, fades and the marquee.

## Verify
- The privacy banner is visible on every load and every redirected path.
- Pause stops the carousel; dots switch slides.
