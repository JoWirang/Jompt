---
title: Northlight Vital Health
sourceUrl: https://liver.ca
siteType: Landing Page
author: tole
tags: charity, health, nonprofit, donation, research
---
# Northlight Vital Health

## Role
You are a front-end builder recreating a warm, trustworthy health-charity homepage as a single self-contained page. Build exactly the structure, rhythm, colour blocking, rounded shapes and motion described below, using only the fictional copy supplied here. Every name, person, statistic, place and call to action in this specification is invented for the rebuild; do not substitute real organisations, real people or real contact details.

## Goal
The page should make a first-time visitor feel calm, hopeful and capable within seconds. It explains a little-known area of preventive health in plain language, shows three clear routes into the work (learn, give, research), states one memorable prevalence statistic, tells one human story about generosity, and ends with a newsletter invitation. The emotional arc moves from bright optimism in the hero, through practical guidance in the middle, to quiet gratitude at the foot of the page. Nothing on the page sells a product; every primary action is either learning more, donating, or staying in touch.

## Rules
- Use only the fictional copy, names and figures given in this document.
- Colours: use only the seven measured hex values listed in section 1; do not introduce additional hex colours anywhere.
- Type: describe and implement type by character only — a rounded, friendly geometric sans for display headings and a clean humanist sans for body text. Do not name or load a proprietary typeface.
- Media: every photograph or illustration is a labelled placeholder box with a short caption inside it, for example "[Placeholder: smiling volunteer portrait]". Do not hotlink images and do not generate photographic assets.
- Links and email addresses use the .example suffix only, for example hello@northlight.example and https://northlight.example/give. Never use a real domain.
- Do not add a cookie banner, consent bar, pop-up, chat widget, age gate or newsletter modal. The only form on the page is the inline newsletter field near the footer.
- Keep the page accessible: visible focus states, sufficient contrast on coloured panels, semantic headings in order, alt-style captions on every placeholder, and a reduced-motion mode that removes the decorative line drawing and pattern fades.
- The header navigation must work with keyboard alone: top-level items open their panels on focus as well as hover, and Escape closes an open panel and returns focus to its trigger.

# Replica Specification

## §1 Palette and type
Measured palette, seven values maximum, used exactly as written:
- Deep navy ink and primary text: #1E4467
- Pale ice-blue panel wash: #EAF5FB
- Bright sky blue accent: #369EDD
- Electric lime highlight for calls to action and small markers: #A0FF45
- Vivid violet accent for the story and announcement areas: #9850FF
- Pale lilac-pink wash: #FBEAFF
- White page ground and card surface: #fff

Assign colour by role, not decoration alone. Navy carries body text and the footer. Ice blue washes the hero and the statistic band. Sky blue marks links, icons and the learning card. Lime is reserved for the donate action, small circular markers and the matched-gift badge, so the eye learns that lime always means "act now". Violet carries the announcement strip and the story panel, signalling human warmth. Lilac-pink softens the newsletter area. White separates cards from coloured washes and keeps long text readable.

Typography by character: display headings use a rounded, slightly condensed geometric sans with heavy weight, tight line-height around 1.02 to 1.1, and lowercase sentence styling for the largest statements so the charity feels approachable rather than institutional. Body copy uses a clean humanist sans at a comfortable reading size with line-height near 1.55. Eyebrow labels are small, uppercase, letter-spaced and bold. The hero headline is very large, roughly 72 to 96 pixels on desktop, stepping down fluidly. Section headings sit near 40 to 56 pixels. Card titles sit near 28 to 34 pixels. The prevalence statistic uses an oversized numeral treatment, with the fraction set far larger than its supporting sentence. Buttons use bold 16 to 18 pixel text inside fully rounded pill shapes.

Shape language: the design is defined by generous rounding. Cards use large radii around 32 to 64 pixels. Several panels use asymmetric pill ends, with one short edge rounded into a half-capsule while the opposite edge stays straighter, giving sections a soft directional sweep. Circular badges, round icon chips and pill buttons repeat everywhere. Thin hand-drawn-feeling curved line artwork threads through the hero and section dividers, drawn as a single stroked path rather than a filled shape. A subtle repeating pattern of small outlined shapes fades in and out behind coloured panels at low opacity.

Layout grid: content is capped near 1620 pixels with wide inline padding, roughly 64 pixels on desktop and 24 pixels on small screens. Sections breathe with large vertical spacing, around 96 to 144 pixels between major bands on desktop. Cards sit in a three-column row on desktop with even gutters, collapsing to a single stacked column on narrow screens.

## Header and mega navigation
A white sticky header holds, from left to right: a circular logo mark placeholder beside the wordmark "Northlight Vital Health", a row of five top-level navigation items, a language toggle labelled "en / fr", a search icon button, and a lime pill button labelled "Donate". The five navigation groups are "Conditions", "Resources", "Get Involved", "About Us" and "For Professionals". Each group opens a wide mega panel beneath the header containing a short column of links and, for the first group, a longer list ending in a "View full list" link. Fictional link labels include "Understanding your metabolism", "Fatigue and recovery", "Inherited conditions", "Advanced care and comfort", "Recipes for everyday energy", "Information hub", "For patients", "For caregivers", "Transplant journeys", "Clinical trials", "Common myths", "Everyday tests", "Events", "Volunteer", "Give monthly", "Give in memory", "Corporate giving", "Fundraise with friends", "Legacy giving", "Our team", "News and stories", "Regional chapters", "Impact reports", "Media enquiries", "Partners", "Careers", "Funding opportunities" and "Research investment". On scroll the header compacts slightly, gaining a soft shadow; this change is animated as listed in the motion table. On mobile the navigation collapses behind a burger button with two lines that morph toward a close state, opening a full-height panel with accordion groups, the language toggle, search field and donate button stacked in that order.

## Hero
The hero sits on the pale ice-blue wash with a large asymmetric rounded corner sweeping in from one side. A small eyebrow reads "A national health charity". The headline, in lowercase heavy rounded type, reads "transforming the future of everyday vitality". Beneath it, one supporting paragraph reads: "By turning careful, evidence-based research into practical resources, we help you protect the quiet systems that keep you well — and understand them before small problems grow." Two actions follow: a lime pill button "Donate today" and a navy outline pill "Learn how it works". To the right, a tall rounded placeholder box captioned "[Placeholder: diverse group of neighbours walking in morning light]" is framed by the thin curved line artwork, which draws itself across the panel on load. Small circular lime and violet markers float near the placeholder corners. The hero must feel airy: at least half the panel is empty wash, and no text touches the curved edge.

## Announcement strip
Directly below the hero, a violet rounded panel announces a matched-giving campaign. A small lime badge reads "Announcement". The heading reads "Your seasonal gift is doubled!" and the copy reads: "Just as a healthy body can renew itself, hope can too. Give before the end of the month and a generous partner will match every donation, doubling your impact." A white pill button reads "Give now" and a plain text link reads "How matching works". The panel is wide and short, with the badge and heading left-aligned and the button aligned to the right on desktop, stacking on mobile.

## Three routes in
Three large white cards on a white ground, each with a coloured top area, a round icon chip, a heading, two lines of copy and a pill link. Card one, sky blue accent, heading "Learn about your health", copy "With small, steady lifestyle changes, many risks can be reduced — and some early damage can be reversed." Link: "Conditions and care". Card two, lime accent, heading "Contribute to the community", copy "Your generous gift helps people facing a difficult diagnosis right now, in towns large and small." Link: "Ways to give". Card three, violet accent, heading "For researchers", copy "We fund careful research and share open resources for better prevention, earlier detection and kinder treatment." Link: "Explore funding". Cards lift very slightly and their pill links fill with colour on hover, using the timings in the motion table. Each card's coloured area contains a labelled placeholder: "[Placeholder: simple line illustration of a leaf and heartbeat]", "[Placeholder: hands passing a seedling]" and "[Placeholder: microscope and notebook illustration]" respectively.

## Prevalence statistic band
A full-width ice-blue band with one enormous statement: the fraction "1 in 4" set at display size, followed by "adults in our community live with a condition they may not know about." Supporting copy reads: "Our passion is improving that statistic. Through investment in lifesaving research we keep making progress in prevention, diagnosis, treatment and cures — while helping everyone understand how to stay well." A navy pill link reads "Get to know us". The decorative pattern of small outlined shapes fades gently behind the text, and the curved line artwork reappears along the lower edge of the band, drawing itself as the band enters the viewport.

## Human story
A two-column story section on white. Left: a tall rounded placeholder captioned "[Placeholder: portrait of a young nurse smiling in a hospital corridor]". Right: an eyebrow "Meet Mara", a heading "a two-time living donor", and copy: "Meet Mara. Inspired at a young age by living donation, she sees every day as a chance to help. As a nurse she has seen firsthand how illness touches whole families. After two living donations before her twenty-fifth birthday, she became one of a small group of double donors in the country — and she still volunteers at our weekend clinics." A violet pill link reads "Read the full story". Keep the tone factual and warm; do not add medical claims, dates or institutional names beyond this fictional copy.

## Newsletter invitation
A lilac-pink rounded panel with the heading "stay in the loop", set in lowercase heavy type, and copy: "Join the Northlight newsletter for clear health information, learning opportunities, research updates, inspiring storytellers and ways to get involved." An inline form holds one email field with the placeholder "you@northlight.example" and a navy pill submit button labelled "Subscribe". Below the field, one small line reads "One thoughtful email a month. Unsubscribe any time." Submitting shows an inline thank-you message in place of the form; it must not open a modal or navigate away.

## Footer
A deep navy footer with white text. The top row repeats the five navigation groups as link columns with the same fictional labels as the header, in smaller type. A second row holds accessibility and policy links: "Accessibility", "High contrast", "Text size", "Privacy policy", "Linking policy", "Anti-racism policy", "Editorial policy", "Medical disclaimer" and "Land acknowledgement". The bottom row reads "© 2026 Northlight Vital Health. Registered charity number 00000 0000 RR0000." alongside "Toll-free help line 1-800-000-0000" and "Contact us" linking to hello@northlight.example. The high-contrast and text-size items are real toggles: high contrast swaps coloured washes for white and navy text to black-on-white equivalents using only the palette above, and text size steps the base font size up in two increments. Both preferences persist for the session only.

## §8A Motion Table
Motion is gentle, rounded and unhurried. Durations below are the reconciled values to implement; anything marked "not recorded" must not be invented — leave that behaviour static or use the nearest listed pattern without claiming a measured value.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load | Hero curved line artwork | Stroke draws itself along the path, fill held at the end state | 4000 ms, after a 500 ms delay | ease-in-out on the final keyframe |
| Scroll into view | Section curved line artwork | Same stroke-draw treatment as the hero line | 4000 ms, after a 500 ms delay | ease-in-out |
| Ambient, behind coloured panels | Repeating outlined pattern groups | Opacity fades in and out in a slow, staggered cycle | 1000 ms per fade | ease |
| Ambient, hero and band imagery | Placeholder image areas | Opacity cross-fade as pattern layers change | 1000 ms, occasionally 1500 ms | ease |
| Hover or focus | Top-level navigation item | Sub-menu panel fades and slides a short distance into place; visibility toggles with the fade | 300 ms | ease |
| Hover or focus | Navigation links | Colour and slight transform shift | 400 ms | ease |
| Scroll | Sticky header | Background, shadow and vertical padding compact | 300 to 400 ms | ease |
| Click | Burger button lines | Lines rotate and recolour toward a close state | 400 ms | ease |
| Hover | Card pill links | Background colour and text colour fill | 500 ms | ease |
| Hover | Logo mark paths | Fill and visibility shift | 400 ms | ease |
| Language toggle | Logo label | Opacity and visibility swap | 200 ms | ease |
| General interactive elements | Buttons and small controls | All-property transitions, including a springy overshoot variant for playful elements | 200 to 600 ms; overshoot variant 400 ms | ease, ease-out, or cubic-bezier(0.34, 1.56, 0.64, 1) for the overshoot variant |
| Panel opening | Mega navigation container | Padding and opacity settle as the panel opens | 400 ms | cubic-bezier(0.85, 0, 0.15, 1) where a strong ease is needed |
| Page load sequencing | Hero text entrance | not recorded | not recorded | not recorded |
| Statistic band | Numeral count-up | not recorded — present the final figure statically | not recorded | not recorded |

Implementation notes: the stroke-draw uses a dash-offset keyframe ending at zero offset, held with a forwards fill. Pattern fades repeat with staggered starts so the surface feels alive but never busy; pause them when the tab is hidden and remove them entirely under reduced-motion preferences. No spinner, skeleton screen or progress bar exists anywhere in this design, and none should be added. Hover effects must also trigger on keyboard focus with identical timing.

## Responsive
Desktop layout was verified at a wide viewport and mobile layout at a narrow phone viewport; both rendered the full page, with the mobile page considerably taller because every multi-column row stacks. Breakpoints to implement, from widest to narrowest: near 1700, 1600, 1400, 1300, 1100, 1000, 960, 800, 680, 500, 375 and 360 pixels. The most important structural changes: below roughly 1100 pixels the header navigation gives way to the burger panel and the hero stacks with the placeholder below the headline; below roughly 960 pixels the three route cards stack vertically and the story section becomes a single column with the portrait first; below roughly 800 and 500 pixels type steps down through fluid clamp sizes, inline padding tightens, card radii shrink, and the announcement panel stacks its button under the copy. Fluid type uses clamp expressions so headings scale smoothly between breakpoints rather than jumping. Touch targets stay at least 44 pixels tall on mobile. The mega navigation panel never appears on touch layouts; accordion groups replace it. Verify at 1440 by 900 and 390 by 844 at minimum, and check that no horizontal scrolling occurs at 360 pixels wide.

## What does not exist
There is no cookie or consent banner, no pop-up, no chat widget, no video player, no carousel, no testimonial slider, no pricing table, no shopping cart, no account login, no search results page (the search field is a visual element that filters nothing), no map, no countdown timer, no social-media feed and no comment section. There are no real photographs, no real logos, no real charity registration details and no real contact information; every such element is a labelled placeholder or an invented .example detail. Do not add any of these, even if they seem conventional for a charity homepage.

## Build
Build one self-contained page with semantic landmarks: header, nav, main, section elements with labelled headings, and footer. Use CSS custom properties for the seven palette values and the fluid type scale. Implement the curved line artwork as inline SVG paths with dash-offset animation, the pattern as a repeating inline SVG group with opacity transitions, and the mega navigation with buttons controlling panels via aria-expanded. The newsletter form validates the email shape client-side and swaps in the thank-you message. The accessibility toggles adjust a class on the root element. Keep all copy exactly as supplied, including lowercase display headings. Placeholder boxes use a dashed outline, centred caption text and the section's accent wash, so the layout reads correctly before real media exists.

## Verify
Check the finished page against this list before calling it done. One: only the seven listed hex values appear anywhere in the styles. Two: no real brand, person, place or domain name appears; every link and email uses .example. Three: headings descend in order with one top-level heading. Four: the header compacts on scroll, mega panels open on hover and focus, Escape closes them, and the burger panel works at phone width. Five: the hero line draws over about four seconds after a short delay, pattern fades cycle near one second, and reduced-motion mode stills both. Six: at 390 pixels wide nothing overlaps, the cards and story stack, and the donate button remains reachable. Seven: the newsletter form accepts a valid .example address and shows the inline thank-you. Eight: no banner, modal, spinner or other excluded element from the "What does not exist" list has crept in.
