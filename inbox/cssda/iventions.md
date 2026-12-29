---
title: Spotline Live — International Event Agency
sourceUrl: https://iventions.com
siteType: Portfolio & Agency
author: tole
tags: event-agency, fullscreen-hero, highlight-projects, services-list, pastel-sections
---

# Spotline Live — International Event Agency

## Role

You are a front-end developer building the one-page homepage for Spotline Live, a fictional international event agency that designs corporate events, exhibition stands, congresses and sports hospitality spaces. The page feels like a spotlight sweeping across a dark stage: a full-screen photographic hero with an oversized two-line headline, a showreel with a mute toggle, a repeating manifesto line, a stack of five large highlight-project panels, a wall of client names, four numbered service rows on soft pastel grounds, a warm contact invitation, and a dense two-office footer. Everything is big, calm and editorial — generous whitespace, huge light-weight headlines, small uppercase labels, pill-shaped buttons and rounded imagery. Motion is smooth and unhurried: lines of text rise and fade in staggered groups, panels cross-fade, underlines sweep, and small controls ease between states over a few hundred milliseconds.

## Goal

Recreate the structure, rhythm and interaction feel of a premium event-agency homepage as a single self-contained page. A visitor should understand within one screen that this agency stages memorable live experiences, then scroll through proof (highlight projects and client names), capability (four numbered services) and finally a clear contact call to action. All copy, brand names, people, places and numbers below are fictional placeholders to be used as written; do not substitute real companies, events or venues.

## Rules

- One page only: header, hero, manifesto, highlight projects, client wall, services, contact invitation and footer, in that order.
- No cookie banner, consent bar, newsletter popup, chat widget or age gate of any kind.
- Every photograph or video is a labelled placeholder box (for example "Placeholder: stadium hospitality lounge at dusk, wide crop") with a soft neutral fill; never hotlink real imagery.
- Links are inert placeholders pointing to "#" or to addresses on the .example domain; the only email shown is hello@spotlinelive.example.
- Keep the palette to the measured colours in §1; do not introduce extra hues, gradients-as-decoration or drop shadows beyond a very soft card shadow.
- Type is described by character only; use a clean grotesque sans for most text and an elegant light serif-leaning display face for large headlines. Do not load proprietary fonts.
- Respect prefers-reduced-motion: disable rises, cross-fades and looping motion, showing all content in its final state.
- All interactive elements must be keyboard reachable with a visible focus ring, and the mute toggle and menu button must expose pressed/expanded states.

# Replica Specification

## §1 Palette and type

Measured colours (use only these seven): near-black ink #1e1e1e for text and dark grounds; warm off-white #f3efeb for light grounds and text on dark; soft violet #9c93e8 as the principal accent; pale lavender tint #ddd9ff, pale aqua tint #d1f3f5, pale peach tint #ffddc4 and pale lemon tint #f7ffdc as the four rotating pastel grounds for the service rows and project meta chips. White may be used inside placeholder boxes and for text over photography. Borders are hairlines of ink at low opacity.

Typography: headlines use a light-weight (300) elegant display face with tight letter-spacing (about -0.04em) and 100% line-height, scaling from roughly 2.2rem on small screens to very large display sizes (5rem and beyond) on desktop. Body copy and UI labels use a neutral grotesque sans at 1.4–1.8rem with comfortable line-height. Eyebrow labels ("Highlight projects", "contact", service numbers) are small, uppercase or small-caps in feel, letter-spaced, and quiet in colour. Buttons are pill-shaped with a 2.4rem radius; cards and image frames use a gentle 0.8–2rem radius. Layout breakpoints sit at 768px and 1200px (with a final refinement at 1440px); below 768px everything stacks in a single column.

## §2 Header and fullscreen menu

A slim fixed header sits over the hero: a small geometric logo mark at the left, and at the right a pill "menu" button. The header is transparent over the hero and gains the off-white ground with ink text once the visitor scrolls past the first screen; that change eases over 800ms. Activating "menu" opens a full-screen overlay in near-black with a large "CLOSE" control and a vertical stack of oversized navigation links — About, Events, Exhibits, Congresses, Sports, Projects, Insights, Contact — each line rising into place with a short stagger. Hovering a link sweeps an underline across it (see §8A). Closing returns focus to the menu button. On mobile the same overlay fills the viewport and the links remain thumb-sized.

## §3 Hero — step into the spotlight

The first screen is a full-viewport photographic placeholder (labelled "Placeholder: arena hospitality suite, guests silhouetted against floodlights") darkened enough for off-white text. Near the lower third, an enormous two-line headline reads "Step into / the Spotlight", each line masked and rising in sequence on load. Beneath it, a supporting line in smaller display type: "We craft world-class spaces and events that create memories, initiate conversations and elevate ambitions." A pill "Showreel" button and a circular mute/unmute toggle sit at the hero's lower edge; the toggle shows three small vertical bars that gently wave while sound is on (see §8A) and settle still when muted, with the label switching between "MUTE" and "UNMUTE". A small award-badge placeholder may sit in a corner as a labelled box. Scrolling leaves the hero cleanly; no parallax amount was recorded, so keep any parallax subtle or omit it.

## §4 Manifesto strip

Directly after the hero, on the off-white ground, a short manifesto block: the line "Designed to be remembered." in large display type, followed by "We build experiences that audiences feel, not just attend." The two lines reveal as a staggered group when scrolled into view. The strip is mostly whitespace — it acts as a breath between the dark hero and the project panels — and it may repeat its wording as a faint oversized background echo, but the readable copy appears once.

## §5 Highlight projects

A section eyebrow reads "Highlight projects", followed by five large project panels stacked vertically. Each panel pairs a wide rounded image placeholder with a headline, a category-and-city meta line, and a two-to-three-line summary. The five fictional entries are:

1. "Continental Cup Final: Northport. Nine spaces. One night to remember." — Sports, Northport. "10,400 VIP guests. 9 distinct hospitality spaces. One city, one concept, one night that delivered it all." Placeholder: stadium lounge overlooking the pitch.
2. "Harbour City Basketball Final Four: from raw venue to premium hospitality" — Sports, Harbour City. "3,600 VIP guests. 7 transformed spaces. A challenging venue, transformed." Placeholder: courtside hospitality deck.
3. "Northwind Ignite: empowering connection and growth" — Events, Westfield. "Uniting a global team into one community through a corporate event designed to connect, engage and celebrate." Placeholder: plenary stage with audience.
4. "Aurora Audio at the Sound Expo: where six metres of LED sounds impeccable" — Exhibits, Westfield. "A bold exhibition environment designed to immerse, engage and stand out." Placeholder: exhibition stand with LED wall.
5. "Halloran Congress: shaping leadership experiences" — Congresses, Westfield. "For 120 senior leaders, the coast became the setting for a multi-day gathering of strategy and local luxury." Placeholder: coastal congress terrace.

Panels reveal with a soft rise and fade as they enter the viewport; hovering a panel image scales it very slightly inside its rounded frame. After the fifth panel, a centred pill button reads "View our work". Exact scroll-trigger thresholds were not recorded; trigger each reveal once, when roughly a fifth of the panel is visible.

## §6 Client wall

A quiet section headed "We are proud to have worked with" presents a grid or flowing list of fictional client names in muted ink — for example Northwind, Halloran, Aurora Audio, Continental Cup, Harbour Basketball, Westfield Expo, Meridian Air, Cobalt Bank, Fernway Pharma, Atlas Freight, Lumen Retail and Civic Forum. Names are set in the grotesque sans at a modest size, evenly spaced, with no logos and no links. The wall fades in as one group; no marquee movement was recorded, so keep it static.

## §7 Numbered services

Four full-width service rows, each on one of the pastel tints from §1 (lavender, aqua, peach, lemon in rotation), each row containing a large index number (01–04), a title, a one-line list of sub-services, a short paragraph, and a pill link reading "See what we create":

- 01 Events — "Global events, brand activations, experience content." Paragraph: "From corporate summits to viral moments, we create experiences that fuel alignment and connection between audiences and business goals."
- 02 Exhibits — "Exhibitions, trade shows, roadshows, ephemeral builds." Paragraph: "Presence is not enough. We design modular brand spaces that speak, perform and stick, with strategy and flair built into every wall."
- 03 Congresses — "Congresses, internal meetings, destination management." Paragraph: "We turn high-stakes gatherings into high-impact experiences, designed to align minds, move decisions and maximise clarity."
- 04 Sports — "Sponsorship, activations, venue transformation." Paragraph: "We build emotional power into every play. From VIP lounges to brand arenas, we help you win over fans and leave a lasting mark."

Rows stack on mobile with the number above the title; on desktop the number sits in its own column. Each row's text reveals in a staggered group on scroll, and the pill link's background eases to ink with off-white text on hover.

## §8 Contact invitation and footer

A warm closing block: a small eyebrow "contact", a large headline "Your spotlight's waiting.", a line "Got questions? A wild idea? We'll get you started or help you dream bigger.", and a pill "Contact us" button. A wide photographic placeholder (labelled "Placeholder: team preparing an event space, golden hour") may sit beside or behind the text. The footer follows on near-black: the agency name and "International Events" strapline, two fictional office blocks (for example "14 Meridian Avenue, Westfield" and "8 Harbour Terrace, Northport", each with a fictional phone number), an "Explore" column (Home, About, Events, Exhibits, Congresses, Sports, Work, Insights, Contact), a "Connect" column (LinkedIn, Instagram as inert links), and a legal row with Cookie Policy, Legal Notice and Terms of Use, Privacy Policy, and a copyright line for Spotline Live. Footer links use the sweeping underline on hover.

## §8A Motion Table

Evidence below comes from measured stylesheet transitions/keyframes and script duration literals; rendered per-element timings beyond these were not recorded, and no duration should be invented where the table says "not recorded".

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load | Hero headline lines | Masked rise + fade, staggered per line | 1200ms, stagger 120ms | ease-out quart, cubic-bezier(0.165, 0.84, 0.44, 1) |
| Page load | Hero supporting line and controls | Rise + fade after headline | 800ms, delay 800ms | ease-out quart |
| Scroll into view | Manifesto, project panels, service rows | Group rise + fade, staggered children | 1200ms, stagger 50–120ms | ease-out quart |
| Scroll into view | Client wall | Single group fade | 600ms | ease-out quart |
| Menu open/close | Fullscreen overlay and links | Overlay fade/slide; links rise staggered | 600–700ms; link stagger not recorded | ease-in-out quart, cubic-bezier(0.76, 0, 0.24, 1) |
| Hover | Nav and footer links | Underline sweeps out one side, returns from the other | 1000ms | linear |
| Hover | Project image inside frame | Slight scale-up | 600ms | ease-out quart |
| Hover | Pill buttons | Background/colour swap | 400ms | ease-out quart |
| Scroll past hero | Header ground | Transparent to off-white | 800ms | ease-out quart |
| Sound on (loop) | Mute toggle bars (three) | Vertical wave, translateY 0 → -10px → 0, delays 0/100/200ms | 1500ms, infinite | ease-in-out |
| Any | Small icon/control state changes | Transform/opacity ease | 300–400ms | ease-in-out quart |
| Page transitions / route changes | Whole page | Not recorded | not recorded | not recorded |

CDP re-capture rows (1440×900 desktop and 390×844 mobile; load, stepwise scroll, hover pass and menu-button click pass; consent/popup controls were not clicked or hovered): the timings below are the clean nominal durations actually started in the browser. Interrupted transitions reporting fractional remaining durations are not listed as separate timings, and any motion not started in that pass remains "not recorded".

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| CDP observed (load/scroll) | Image placeholders as they finish loading | Opacity fade-in | 400ms | cubic-bezier(0.76, 0, 0.24, 1) |
| CDP observed (scroll/hover) | Client-wall / brand labels becoming active | Colour change | 600ms | cubic-bezier(0.165, 0.84, 0.44, 1) |
| CDP observed (scroll/hover, desktop) | Large text lines | Colour change | 800ms | cubic-bezier(0.165, 0.84, 0.44, 1) |
| CDP observed (hover/scroll, desktop) | Underline / panel pseudo-element | Transform and background-colour sweep | 800ms | cubic-bezier(0.165, 0.84, 0.44, 1) |
| CDP observed (scroll, desktop) | Highlight panel core | Transform, width and height settle | 800ms | cubic-bezier(0.165, 0.84, 0.44, 1) |
| CDP observed (scroll, desktop) | Highlight panel wrapper | Opacity fade | 1200ms | cubic-bezier(0.165, 0.84, 0.44, 1) |
| CDP observed (scroll) | Active slide / panel | Opacity fade | 800ms | cubic-bezier(0.165, 0.84, 0.44, 1) |
| CDP observed (click pass) | Fullscreen menu overlay | Opacity fade | 800ms | cubic-bezier(0.76, 0, 0.24, 1) |
| CDP observed (desktop) | Mute-toggle icon | Transform state change | 300ms | cubic-bezier(0.76, 0, 0.24, 1) |
| CDP observed (desktop) | Play icon | Transform and opacity state change | 600ms | cubic-bezier(0.165, 0.84, 0.44, 1) |
| CDP observed (mobile) | Staggered pseudo-element bars/lines | Transform, delays 0ms / 100ms / 200ms / 300ms | 400ms | cubic-bezier(0.895, 0.03, 0.685, 0.22) |
| CDP observed (desktop) | Small control container | Transform and opacity state change | 200ms | ease |

Longer script literals of 1600ms exist for a small number of hero-scale reveals; apply 1600ms only to the hero image settling, not to text. Opacity-only fades measured at 400ms, 600ms, 800ms and 1200ms are all in use; match the table rather than unifying them.

## Responsive

Desktop (1200px and up): hero headline at full display size, project panels use a wide image with text overlaid or beside it, service rows use a number column plus text column, footer spreads into multiple columns. Tablet (768–1199px): headline steps down, panels stack image above text, footer columns wrap two-up. Mobile (below 768px, designed at 390×844): single column throughout, hero headline around 2.2–3rem, menu overlay links remain large, mute toggle stays reachable at the hero's lower edge, service numbers sit above titles, and the client wall becomes a two-column list. Honest limits: exact intermediate type sizes between breakpoints were not recorded, so interpolate smoothly with clamp(); the precise mobile ordering of project meta versus headline was not recorded beyond the stacked arrangement described; no horizontal scrolling should occur at any width.

## What does not exist

No cookie or consent banner; no newsletter signup; no pricing, packages or booking form; no search; no blog or insights article list on this page (Insights is only a menu/footer link); no testimonials carousel; no team portraits or staff directory; no map; no language switcher; no dark-mode toggle; no live chat; no autoplaying sound (the showreel starts muted). Do not add any of these.

## Build

Build as a single HTML page with embedded CSS and vanilla JavaScript (a component framework is acceptable if the output is equivalent). Use semantic landmarks (header, nav, main, section, footer), one h1 in the hero, h2 for section headlines and h3 for project titles. Implement reveals with IntersectionObserver adding a visible class; CSS transitions carry the durations and easings from §8A. The menu overlay must trap focus while open and close on Escape. The mute toggle is a button with aria-pressed; its bars animate only while sound is on and stop under prefers-reduced-motion. Placeholder boxes carry their label as visible text and an appropriate role/aria-label. Keep the seven-colour palette in CSS custom properties.

## Verify

Check at 1440×900 and 390×844: hero fills the first screen with both headline lines visible; menu opens, traps focus and closes; mute toggle switches label and bar motion; all five project panels, the client wall, four pastel service rows, contact block and footer appear in order; reveals fire once per section; underlines sweep on hover; no horizontal scrollbar; no cookie banner or popup appears; every link is inert or .example; with reduced motion enabled, all content is visible without animation; keyboard-only navigation reaches every control with a visible focus ring.
