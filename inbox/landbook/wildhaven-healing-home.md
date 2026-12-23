---
title: Wildhaven Healing Home
sourceUrl: https://vantara.in/
siteType: Nonprofit
author: tole
tags: wildlife, conservation, sanctuary, editorial, nonprofit
---

# Wildhaven Healing Home

## Role

You are a senior front-end developer building a single, polished marketing homepage for a fictional wildlife rescue, rehabilitation, and conservation centre. Recreate the layout, hierarchy, rhythm, and interaction patterns described below as a faithful design replica, with all names, copy, people, places, and media replaced by fictional placeholder content.

## Goal

Produce one long, immersive, editorial homepage that moves a visitor from a cinematic hero through core initiatives, founder voices, two large care centres, a milestone journey, a mission map, a resource hub, and a contact call to action, ending in a complete footer. The page should feel calm, warm, and monumental: cream and sand surfaces, deep forest green, dark brown ink, oversized display type, generous rounded media, and slow, soft entrance motion throughout.

## Rules

- Use fictional copy only. The organisation is "Wildhaven"; founders, locations, trusts, awards, and programmes are invented placeholders. Never use any real organisation, person, place, or brand name from the reference.
- Every email and web address uses the `.example` suffix only, for example `hello@wildhaven.example`. Never use a real domain for contact details.
- All photography and video are placeholder media boxes: soft gradient or solid blocks with a small centred label describing the intended subject, such as "Placeholder — elephants at a waterhole". Do not hotlink external media.
- Do not build any cookie banner, consent dialog, or privacy pop-up of any kind.
- Keep the palette to the seven measured colours in §1. Do not introduce additional hex colours; derive tints with opacity over those colours.
- Describe type by character only and use generic system or open font stacks that match that character. Do not name proprietary typefaces.
- Motion timings come only from the Motion Table in §8A. Where a timing is marked "not recorded", use a plain instant state change or a generic CSS transition without claiming a measured value.
- Respect reduced-motion preferences: disable entrance travel, autoplay progress, and looping media motion when the visitor prefers reduced motion.
- Every interactive control must be keyboard reachable, visibly focused, and labelled for assistive technology. Sliders expose previous/next buttons and a position indicator such as "1 / 4".

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum:

- Warm cream page background: `#fbf8f2`
- Pale sand section background: `#f8f2e7`
- Tan divider, chip, and card-edge tone: `#e5d6c2`
- Muted brown secondary text: `#453d32`
- Near-black brown primary ink: `#1e1916`
- Deep forest green for dark sections and primary buttons: `#013a2b`
- Mid forest green for accents, pins, and hover states: `#154d3d`

White text on green or over media is achieved with the cream colour at full opacity; dark scrims over media are the near-black brown at partial opacity. No other hex values appear anywhere in the build.

Typography character: display headlines use a high-contrast, soft-serif character with tight letter spacing and a line height near 0.87 at the largest sizes, giving an engraved, editorial feel. Body copy, navigation, buttons, and captions use a clean humanist sans-serif character with open apertures. Measured type scale: extra display 160px desktop / 120px tablet / 100px mobile; display 120px / 80px / 56px; section titles 72px / 64px / 40px; sub-titles 56px / 44px / 34px and 44px / 32px / 28px; card titles 32px / 28px / 24px and 24px / 22px / 18px; body large 20px / 18px / 18px; body 18px / 16px / 16px and 16px / 13px / 13px; small body 14px / 12px / 12px; captions 16px down to 10px across breakpoints; buttons 16px / 15px / 14px; small links 14px / 13px / 12px.

Shape and spacing: cards and media use a 12px corner radius most often, with 8px and 16px variants; pills, chips, and round buttons are fully rounded; circular icon buttons use a 50% radius. Layout breakpoints that dominate the measured styles are 1200px and 768px, with a secondary 1024px step. Content sits in a wide centred container with generous side padding that narrows on tablet and mobile.

## §2 Header and navigation

A slim header overlays the top of the hero, then remains available as the page scrolls. Left: a compact wordmark placeholder, "Wildhaven", in the display character. Centre or right: text links "Home", "Resources", "About", "Contact Us", and "Career", in small sans type with an underline or colour shift on hover. Far right: a small round media/sound toggle button. On mobile the links collapse behind a burger button at the top right that opens a full-screen menu panel listing the same links in large display type; the exact menu-panel timing is not recorded, so use a simple fade. The header background transitions from transparent over the hero to cream with a hairline tan divider once the visitor scrolls past the hero.

## §3 Hero

A full-viewport cinematic hero. A placeholder video box fills the screen edge to edge, labelled "Placeholder video — rescued wildlife at dawn", with a soft dark-brown scrim rising from the bottom. Bottom-left, an eyebrow-free oversized display headline across two or three lines: "Advancing the Frontier of Rescue, Rehabilitation, and Conservation", in cream, set at the extra display size, each line revealing with a staggered rise-and-fade as the page loads. Beneath it, a pill outline button "Learn More" in cream. Bottom-right, small round media controls for play/pause and sound, which fade in after the headline. The hero media cover fades away to reveal the moving placeholder beneath. Keep the headline clear of the header at every width; on mobile it drops to the 56px display step and the controls shrink to the corners.

## §4 Core initiatives

On the cream background, a section title "Core Initiatives" in the 72px display step. Below it, four initiative rows or accordion panels: "Rescue and Recovery", "Treatment and Care", "Rehabilitation & Support", and "Conservation, Breeding & Rewilding". Each row is a full-width button with its title in card-title type and a small round arrow icon; the active row expands to show a wide rounded placeholder image box and one short paragraph describing that programme, while inactive rows stay as quiet title bars separated by hairline tan dividers. Only one panel is open at a time. Expansion animates height, opacity, and a slight image scale; the width and filter transitions measured for these panels are listed in §8A. On mobile the image stacks above the paragraph.

## §5 Founder voices

A sand-background quote section presenting two founder profiles in sequence, as a slow auto-advancing slider. Each slide pairs a portrait placeholder box with a role eyebrow ("Founder of the Wildhaven Foundation", then "Our Founder"), the founder's fictional name in display type — for example "Mara Ellison" and "Dev Arora" — and a two-to-three-sentence quote in large body type about dignity, healing, and coexistence, written as invented placeholder copy. A thin progress bar under the slider fills linearly over the slide interval and resets on change; small previous/next round buttons sit beside it. Hovering or focusing the slider pauses the progress. The measured progress interval is in §8A.

## §6 Where healing begins, and the scale figure

A two-column editorial block on cream: left, the display title "Where Healing Begins"; right, a paragraph describing a tranquil sanctuary landscape where rescued animals rediscover trust and safety, followed by a pill button "About Us". Below, a full-width statement line "Expanding across acres of" leading into an enormous display numeral "3,500+" at the extra display size, with a small "See Area" pill button beside it. Two toggle chips labelled with fictional centre initials, for example "ECC" and "WRC", let the visitor switch which centre the following sections emphasise; the active chip is filled deep green with cream text, the inactive chip is outlined tan. The numeral counts or rises into view on scroll; any count-up duration beyond the entrance values in §8A is not recorded.

## §7 The two care centres

Two large slider sections, one per centre, each with the same anatomy. First: "Elephant Care Centre", introduced by a paragraph about hundreds of rescued elephants across roughly a thousand acres of protected land. Second: "Wild Animals Rescue Centre", introduced by a paragraph about a safe haven for rescued, injured, and orphaned wildlife with an on-site hospital. Each section shows a wide rounded placeholder media stage with a slide counter "1 / 4", previous/next round buttons, and four slides. Elephant slides: "Hydrotherapy for Gentle Giants", "Advanced Elephant Surgery Care", "Ayurvedic Healing Oil Therapy", and "Food Enrichment for Elephants". Rescue-centre slides: "Advanced Wildlife Ambulance Care", "Cooperative Care Through Training", "Science-Led Nutrition Programs", and "Healing Through Social Bonds". Every slide has a card title, two sentences of placeholder copy, and a "Read more" text button with an arrow. Slides cross-fade and drift horizontally; an autoplay progress ring or bar on the next button fills over the measured interval in §8A and pauses on hover or focus. Alternate the media side between the two sections for rhythm.

## §8 Journey of growth

A milestone rail titled "Journey of Growth" with a counter "1 / 12". Twelve milestone cards scroll or slide horizontally, each with a rounded placeholder image, a short title, and one sentence of invented copy. Example fictional milestones: "Our First Rescue", "Foundation Day", "Global Humanitarian Honour", "Largest Elephant Hospital", "National Welfare Award", "Rewilding Spotted Deer", "Humane Conservation Certification", "National Referral Centre", "Largest Wildlife Hospital", "Regional Zoo Network Membership", "Rewilding River Turtles", and "Continental Association Membership". Cards peek at the edge of the viewport to signal more content; drag, wheel, arrow buttons, and keyboard arrows all move the rail. Card entrance uses the staggered rise-and-fade in §8A; the rail's own glide timing is not recorded beyond the slider speeds listed there.

## §9 Mission map and 360 experience

A deep-green section titled "Mission" in cream display type. Four mission tabs — "A Healing Home", "Nutrition enhanced with Science", "Holistic Animal Welfare", and "Sustaining Wildlife Futures" — switch a large illustrated map placeholder: a soft sand-toned landmass shape on green, dotted with round location pins. Pin labels include "Nutrition Centre", "Elephant Hospital", "Ranging Forest", "Snow Leopard", "Multispecialty Hospital", "Socialisation Space", "Wild Herds", "Zebras and Elands", "Graceful Giraffes", and "Kingdom of Elephants". Selecting a pin highlights it in mid green, shows its label in a small cream tooltip card, and updates a side panel with one sentence of placeholder copy. A prominent pill button "360° experience" opens a modal placeholder panorama box labelled "Placeholder — drag to look around", with an "Exit 360° experience" button; the panorama drag physics are not recorded, so implement a simple pointer-drag pan of the placeholder. On mobile the map stacks above the panel and pins remain tappable at a minimum 40px target.

## §10 Resource hub

Back on cream, a section header "Resource Hub" with a "View all" pill button at the right. A grid of article cards: one featured wide card and four standard cards. Each card has a rounded placeholder image, a category eyebrow ("General Articles" or "Media"), a headline in card-title type, a two-line excerpt, and a "View Article" text button. Invent all headlines as neutral placeholder conservation stories; do not reference real court cases, governments, named officials, or real events. Cards lift slightly and their images scale a touch on hover, using the hover timings in §8A. The grid is two columns on desktop with the featured card spanning both, collapsing to one column on mobile.

## §11 Get in touch

A closing call-to-action on sand: the display title "Get in Touch." at the 120px step, one sentence inviting questions and help, and a filled deep-green pill button "Contact Us". A wide rounded placeholder image band sits beneath or behind the text with a soft scrim. Keep this section short and quiet so the footer follows naturally.

## §12 Footer

A deep-green footer in cream type. Top row: the wordmark placeholder and the line "United for Protection" with a one-sentence description of the fictional initiative and its supporting foundation. Link columns: "Pages" (Home, Resources, About, Contact Us, Careers); "For General Inquiries" with a fictional phone number and `hello@wildhaven.example`; "For Media" with a fictional phone number and `press@wildhaven.example`; "For Career Opportunities" with `careers@wildhaven.example`. Bottom row: a copyright line with the current year, "Financially Supported by the Wildhaven Foundation", and text links "Privacy policy" and "Terms & conditions". All footer links are placeholder anchors. No newsletter form, no social feed, and no consent controls appear in the footer.

## §8A Motion Table

Timings below reconcile rendered evidence first, then measured stylesheet values, then script literals. Anything not listed here is not recorded and must not be given an invented duration.

| Trigger | Element | Effect | Duration | Easing / delay |
| --- | --- | --- | --- | --- |
| Page load | Hero section | Opacity fade-in | 670ms | cubic-bezier(0.2, 0, 0, 1) |
| Page load | Hero media cover | Fade away over video placeholder | 1000ms | ease-out |
| Page load | Hero video placeholder and media controls | Fade/scale in, controls appear | 1000ms | ease |
| Page load | Sound toggle button | Opacity fade-in | 670ms | cubic-bezier(0.2, 0, 0, 1) |
| Scroll into view | Headline lines and text blocks | Rise and fade, staggered per line | 670ms opacity, 1000ms transform | cubic-bezier(0.04, 0.56, 0, 1) entrance; delays step 50ms, 100ms, 150ms, 170ms, 200ms, 250ms, 340ms, up to 510ms |
| Scroll into view | Cards, images, and content blocks | Rise, fade, and de-blur | 670ms–1000ms | cubic-bezier(0.2, 0, 0, 1); same staggered delays |
| Hover / focus | Buttons and links | Colour and background-colour shift | 125ms colour, 250ms background | linear colour; cubic-bezier(0.2, 0, 0, 1) background |
| Hover / focus | Bordered controls and chips | Border colour shift on all four sides | 125ms | linear |
| Hover | Cards and media | Transform lift / image scale | 500ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Click | Initiative accordion panels | Width, filter, opacity, and transform change | 500ms–900ms | cubic-bezier(0.2, 0, 0, 1) and cubic-bezier(0.4, 0, 0.2, 1) |
| Click | Tabs and centre toggle chips | Background and colour swap | 170ms–250ms | cubic-bezier(0.2, 0, 0, 1) |
| Autoplay | Founder quote slider progress bar | Linear fill, loops per slide | 8000ms | linear, infinite while active |
| Autoplay | Care-centre slider progress indicator | Linear fill, loops per slide | 5000ms | linear, infinite while active |
| Autoplay | About/centre slider progress | Linear fill | 5000ms | linear |
| Slide change | Slider track and slides | Horizontal glide with fade | 500ms–800ms | script slider speed literals; easing not recorded |
| Scroll | Header background | Transparent to cream with divider | 340ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Click | Map pins and tooltip card | Highlight and tooltip fade | 250ms | cubic-bezier(0.2, 0, 0, 1) |
| Click | 360 modal open/close | Fade and scale | not recorded | not recorded |
| Drag | 360 panorama pan | Pointer-follow pan | not recorded | not recorded |
| Click | Mobile menu panel | Fade in | not recorded | not recorded |
| Scroll | Scale numeral count-up | Count or rise | not recorded | not recorded |

General motion character: entrances are slow and soft, never bouncy; hover feedback is quick; autoplay progress is strictly linear. Measured duration tokens behind the table are 125ms, 170ms, 250ms, 340ms, 450ms, 500ms, 670ms, 900ms, and 1000ms, with easing curves cubic-bezier(0.2, 0, 0, 1), cubic-bezier(0.04, 0.56, 0, 1), and cubic-bezier(0.4, 0, 0.2, 1) doing most of the work.

## Responsive

- Above 1200px: full desktop layout, extra display type at 160px, two-column editorial blocks, wide slider stages, article grid with a spanning featured card.
- Between 768px and 1200px: tablet type steps apply (display 80px, section titles 64px), columns narrow but mostly persist, slider media shortens, map panel moves below the map.
- At and below 768px: mobile type steps apply (display 56px, section titles 40px, body 13px–16px), navigation collapses to the burger menu, every multi-column block stacks, accordion images sit above their copy, milestone cards show one at a time with a peek, and tap targets stay at least 40px.
- The hero always fills the viewport height; headline lines wrap without overlapping the header or media controls at 390px width.
- Sliders keep their counters and buttons visible at every width; autoplay pauses when the section is off-screen.

## What does not exist

- No cookie banner, consent dialog, or privacy pop-up.
- No real organisation, founder, place, trust, award, or government names; no real contact details; no real domains.
- No external photography, video, fonts, or embeds; media are labelled placeholder boxes only.
- No donation checkout, shop, ticket booking, login, account area, search, or newsletter form.
- No live map service; the mission map is a static illustrated placeholder with pins.
- No chat widget, social feed, comment section, or share counters.
- No additional pages: every link is a placeholder anchor on this single homepage.

## Build

Build a single self-contained page with semantic landmarks: header, main with one section per numbered block above, and footer. Use CSS custom properties for the seven palette colours, the type scale steps, the 12px/8px/16px radii, and the measured duration tokens. Implement entrance motion with an intersection observer that adds a visible class once per element, applying the staggered delays from §8A. Implement sliders with buttons, counters, keyboard support, pause-on-hover/focus, and linear progress indicators driven by the measured autoplay intervals. The accordion allows one open panel; tabs and chips are real buttons with pressed/selected states; the 360 modal traps focus and closes on Escape. Placeholder media boxes keep fixed aspect ratios so layout never shifts while "loading". The page must work with JavaScript disabled as a readable stacked document, with all copy visible.

## Verify

- Palette audit: search the build output and confirm only the seven §1 hex colours appear.
- Copy audit: confirm no real names or domains appear, and every email ends in `.example`.
- Check the hero at desktop and 390px mobile widths: headline, button, and controls never overlap the header.
- Tab through the whole page: every link, accordion row, slider button, chip, pin, and modal control is reachable with a visible focus ring.
- Open each accordion panel, switch both centre chips, advance both care-centre sliders to "4 / 4", page the milestone rail to "12 / 12", select several map pins, and open and exit the 360 modal.
- Confirm autoplay progress fills linearly over 8000ms on the quote slider and 5000ms on the care-centre sliders, and pauses on hover.
- Confirm entrance animations match §8A durations and delays, and that reduced-motion mode removes travel and autoplay.
- Confirm there is no cookie or consent element anywhere in the page.
