---
title: Meridian Clinician Wealth
sourceUrl: https://www.iwcglobal.net
siteType: Finance
author: tole
tags: wealth-management, medical, serif, pale-blue, scroll-story
---
# Meridian Clinician Wealth

## Role
You are a front-end builder recreating a single-page wealth-management homepage for medical professionals as a faithful structural replica with entirely fictional branding and copy. Build one self-contained page: a brief preloader with an oversized split headline and a moving pulse line, a full-viewport hero whose giant two-line serif wordmark sits over a pale-blue photographic wash, a scroll-driven "approach" chapter with a 1/3-style counter and concentric circles, five numbered service chapters, a family-first story section, five career-stage solution cards, a large contact section with a long enquiry form, and a dense legal footer. The mood is calm, clinical, and premium: glassy pale blue, deep navy text, huge uppercase serif display type, small uppercase captions, hairline rules, and almost no hard shadows.

## Goal
Reproduce the layout, hierarchy, spacing rhythm, interaction states, and motion of the reference homepage while replacing every brand name, person, number, and sentence with the invented equivalents below. The visitor should understand, in order: this fictional firm plans wealth collaboratively for clinicians; comprehensive planning is one connected system; five services cover retirement, investments, tax, insurance, and legacy; the plan starts from the visitor's story and career stage; and the next step is a contact form. It is a brochure and lead-generation page: there is no pricing table, no checkout, no live account dashboard, and no working portal login.

## Rules
- Use only the fictional brand, copy, and contact details in this specification. Never copy any real firm, adviser, portal, or product name into the build.
- Every link is a placeholder on an invented `.example` domain, for example `https://meridian-clinician.example/solutions`. Email uses the same invented domain, for example `hello@meridian-clinician.example`, and the phone number is the fictional `+1 (555) 014-2200`.
- All photography and artwork is a labelled placeholder: a pale-blue panel with a hairline edge and a small uppercase caption naming what would live there, such as `[Placeholder: clinicians with family, soft daylight]`. Decorative pulse lines, circles, and contour rings may be drawn with inline SVG/CSS because the motion is the point there.
- Do not build any cookie banner, consent dialog, privacy popup, chat widget, newsletter modal, or scheduling embed, even as decoration.
- Keep corners mostly square with only small radii on cards, inputs, and the menu button. No drop-shadow card stacks, no gradients except the one pale radial wash specified in §1, and no stock-icon grids.
- Motion timings must match the Motion Table exactly where a duration is given. Where the table says "not recorded", use an instant state change or a plainly labelled approximation of your own, but never present an invented timing as measured fact.
- Respect `prefers-reduced-motion`: skip the preloader sequence, stop the pulse runner and scroll-linked transforms, and show every chapter statically in its final state.
- The form is front-end only: submitting shows the fictional thank-you state in place and sends nothing anywhere.

# Replica Specification

## §1 Palette and type
Measured palette, and the only hex values permitted in the build (seven maximum):
- Glassy white / page wash: `#EDF6FD`
- Glassy blue / panels and hairlines at low opacity: `#D5E8F0`
- Very light blue / card fills: `#D1E4F7`
- Light blue / secondary fills: `#BCD3E9`
- Mid blue / accents and the pulse line: `#6E9BD1`
- Blob blue / saturated accent moments: `#5295E6`
- Deep navy / text and dark panels: `#204287`
White and black may be used only as translucent overlays derived from these, not as extra flat brand colours. The approach chapter background is one radial gradient from the glassy white to the glassy blue, brightest toward the upper right.
Type: display headings in an elegant high-contrast serif (Instrument Serif or a close freely available serif), always uppercase, weight 400, line-height about 0.85, letter-spacing tight. Hero display size is roughly 8.75em at desktop; section display about 6.875em. Body and UI in a tight grotesque sans (Inter Tight or similar), weight 500, body copy about 1.4em with line-height 1.15 and slight negative tracking. Captions and labels are small uppercase sans, about 0.8125em, letter-spacing about 0.04em. Numbers for the service chapters use the serif at display scale. Antialiased rendering throughout.

## §2 Preloader
A full-screen pale wash with a faint photographic placeholder and grain, centred oversized serif headline reading "HEALTHCARE STARTS HERE." with the initial letter enlarged as a drop-cap-like glyph, and a thin electrocardiogram-style pulse line running horizontally beneath it, its bright segment travelling continuously. The preloader dismisses itself once the hero is ready and never blocks scrolling afterwards; a reduced-motion visitor goes straight to the hero. No percentage counter, no logo lockup, no skip button.

## §3 Navigation and menu
A fixed top bar: fictional wordmark at left, a pill-shaped "Menu" button with a circular burger glyph at right. Opening the menu reveals a full-width glassy panel (deep navy text on pale blue) with large serif links — Home, Solutions, About, Contact — plus two smaller utility links, "Personalized Web Portal" and "Members Area", both placeholder `.example` links, and a contact strip with the fictional email, phone, and a LinkedIn-style social placeholder. The burger glyph morphs into a close cross as the panel opens. The bar stays visible over every chapter; over dark panels its text inverts to pale.

## §4 Hero
Full viewport height. A two-column grid: giant stacked serif wordmark "MERIDIAN" over "CLINICIAN WEALTH" filling most of the width with a soft overlay blend over a pale photographic placeholder of clinicians, a tagline block at lower left reading "Collaborative wealth management for the medical community", a small "scroll down" caption with a down-arrow glyph, and a contour-ring logo placeholder with a soft shadow echo at right. A small tip card near the bottom carries a partner-logo placeholder. Nothing else competes: no buttons row, no stats strip, no search field.

## §5 Approach chapter
A tall scroll-driven chapter on the pale radial wash. Sticky stage with three concentric hairline circles and two large ovals (top and bottom) that scale and drift as the visitor scrolls, a step counter at the side showing "1/3" advancing through three steps with a thin progress line filling beside it, and three text entries that cross-fade in sequence: first, comprehensive planning as one connected system; second, the clinician who cares for everyone else; third, fiduciary care, education, and long-term partnership. It closes on the line "You have taken care of countless others. It is time someone returned the favour." in large serif. Keep the copy fictional and close in length to those beats.

## §6 Services
Five numbered chapters, 01 to 05, each a full-width band: oversized serif number, uppercase serif title with a colon subtitle, two short paragraphs, and a photographic placeholder panel. In order: "Retirement Planning: The Long Game for Lifesavers", "Investment Management: A Systematic Approach to Wealth", "Tax Planning: Precision to Minimize the Pain", "Insurance: Helping You Build Immunity to Uncertainty", and "Legacy and Estate Planning: From Your Future to Theirs". Titles sit slightly overlapping the imagery with an overlay blend and reduced opacity, as if printed on glass. Between chapters, hairline rules in translucent glassy blue. A closing statement band follows: risk cannot be eliminated but can be understood and aligned with purpose, ending "Family first. Always."

## §7 Story section
A split section: large serif heading "YOUR STORY SHAPES THE STRATEGY" beside three short paragraphs about understanding schedule, stressors, and values rather than only a balance sheet, with a paired photographic placeholder (two overlapping frames of a clinician family). Calm, generous whitespace, no bullet list, no testimonial carousel.

## §8 Solutions by career stage
Heading "SOLUTIONS FOR EVERY CAREER STAGE" over five cards in a staggered grid: Practice Owners and Trustees; Attending Physicians; Residents and Fellows; Program Coordinators; Medical Students. Each card has a photographic placeholder, the stage name in serif, and a "learn more" caption link to a placeholder `.example` address. Cards lift or brighten subtly on hover. An "explore" caption with an arrow closes the section. No pricing, no comparison table.

## §8A Motion Table
| Trigger | Element | Effect | Duration | Delay / stagger | Easing | Source |
|---|---|---|---|---|---|---|
| Page load (preloader) | Pulse-line runner | Horizontal travel loop, translateX 0% to -12.25% | 1000 ms, infinite | 0 ms | linear | CDP + inline CSS |
| Page load | Hero fixed element, logo link, menu button | Opacity / transform / filter settle-in | 1600 ms | 0 ms (one element 200 ms) | ease | CDP |
| Page load | Hero tip card | Opacity fade-in | 1600 ms | 2000 ms | ease | CDP |
| Page load, looping | Hero tip icon (and its duplicate) | Looping icon animation | 1600 ms, infinite | 0 ms | linear | CDP / WAAPI |
| Scroll into view | Body-copy words (word-by-word unblur) | Opacity reveal per word | 1000 ms | 5 ms stagger steps, accumulating per word | ease | CDP |
| Scroll into view | Display heading lines | Transform line reveal | 1000 ms | 0 / 150 / 300 ms per line (up to 600 ms observed on mobile) | ease | CDP |
| Scroll (approach chapter) | Concentric circles 1–3 | Opacity + transform entrance | 1400 ms | 1000 / 1400 / 1800 ms respectively | ease | CDP |
| Scroll (approach chapter) | Ovals, counter progress fill, fixed elements | Opacity / transform | 1400 ms | 0 ms | ease | CDP |
| Scroll (approach chapter) | Step counter | Opacity cross-fade between steps | 600 ms | 0 ms | ease | CDP |
| Hover | Career-stage card imagery (base and hover layer) | Opacity + transform cross-fade / drift | 800 ms | 0 ms | ease | CDP |
| Hover / scroll | Captions | Opacity | 400 ms | 0 ms | ease | CDP |
| Scroll | Glowing hairlines | Transform sweep | 400 ms | 0 ms | ease | CDP |
| Scroll / theme change | Fixed logo | Colour change | 250 ms | 0 ms | ease | CDP |
| Page load | Background gradient image | Opacity fade | 500 ms | 0 ms | linear | CDP (desktop) |
| Menu open/close | Burger glyph lines and circle | Clip-path / radius morph with rotation | 800 ms | 0 ms | ease | App CSS (not separately captured as a click) |
| Form submit, select/radio/checkbox states, menu panel slide | — | — | not recorded | not recorded | not recorded | Not observed in capture |

## §9 Contact
Heading "LET'S TALK ABOUT YOUR FUTURE" with a "contact us" caption, the fictional email and phone as large links, and a long form on a pale panel: full name, email, career-stage select (Practice Trustee; Attending Physician; Resident and Fellow; Healthcare Professional; Medical Student; Other), graduation date, a radio group "What services are you most interested in?" (Financial planning; Insurance; Retirement planning; Estate planning; Tax services; The total package), a radio group "How did you hear about us?" (Current client; Web search; Social media; Speaking event; Another website; Other), a free-text "Tell us a little about your story", a checkbox "I would like to schedule a collaboration session", a privacy-policy agreement checkbox linking to a placeholder `.example` page, and a "Send message" button. Required fields are marked with an asterisk. On submit, replace the form with "Thank you for reaching out to us! Our team will contact you in 3–5 business days." — and, if the scheduling box was ticked, a second line saying a scheduling form would open shortly, with a placeholder link. An error state line exists in the markup but is not shown in normal use.

## §10 Footer
A dense legal footer on pale blue: several paragraphs of fictional small-print disclaimer (information not tax or legal advice; opinions not a solicitation; privacy and data-deletion request route via the fictional email; advisory services offered through the fictional firm, a registered investment adviser), a "legal disclaimer" caption, document links labelled "ADV Part 2A", "ADV Part 2B", "Form CRS", and "Privacy Policy" (all placeholder `.example` links), a copyright line for the fictional firm with the current year, a "website by" credit to a fictional studio, then a sitemap column repeating Solutions with its five career stages, About, Contact, Personalized Web Portal, and Members Area, and the social placeholder again. Small type, hairline separators, no newsletter field.

## Responsive
Desktop is a wide grid with a 1.25em gutter; hero wordmark and section display type scale down fluidly. At tablet width (around 991px and below) the hero and contact grids collapse toward one column, the solutions grid goes two-up then one-up, and the approach circles shrink behind the text. At phone width (390px class, breakpoints near 767px and 479px) the menu button remains fixed, the wordmark stacks in two lines without horizontal scrolling, service titles sit above their imagery instead of overlapping, the counter moves above the approach text, form fields and radio groups stack full-width, and the footer columns become a single column. Touch targets stay at least 44px. Verified in capture at 1440x900 (page height about 15613px) and 390x844 (about 13528px) with the same chapters, counter, cards, and form present at both sizes; word-by-word and line reveals, the approach circles, and the looping tip icon fire on mobile as on desktop.

## What does not exist
No cookie or consent banner, no chat widget, no pricing or fee table, no performance charts or calculators, no blog or news index, no testimonial slider, no team directory with real people, no working client login or portal, no scheduling embed, no newsletter signup, no search, and no dark-mode toggle. The two portal links and every document link are inert placeholders.

## Build
One self-contained HTML file with inline CSS and JS; no build step and no external assets beyond a serif and a sans webfont (with system fallbacks). Draw pulse lines, circles, ovals, contour rings, and the burger glyph as inline SVG. Use IntersectionObserver or a small scroll handler for the approach counter, chapter reveals, and sticky stages; keep every animation transform/opacity-only. All placeholders are labelled panels as described in the Rules. The page must work with JavaScript disabled except for the menu, preloader dismissal, and form thank-you state, which degrade to visible content.

## Verify
Check at 1440x900 and 390x844: preloader dismisses and never traps scroll; hero wordmark fits without horizontal overflow; menu opens, closes, and its links are all `.example` placeholders; approach counter advances 1/3 through 3/3 while scrolling; all five services, five career-stage cards, and the full form render in order; form submit shows the thank-you state and sends nothing; footer disclaimers and document links are present; no real brand, domain, email, or phone number appears anywhere; no cookie banner exists; reduced-motion shows a static, complete page; and every timed animation matches the Motion Table, with "not recorded" items left as instant or clearly approximate.
