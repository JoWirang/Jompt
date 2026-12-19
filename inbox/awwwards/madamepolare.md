---
title: Coralie Vant
sourceUrl: https://madamepolare.com/
siteType: Agency & Studio
author: agot
tags: agency, branding, editorial, marquee, preloader
---

# Coralie Vant

## Role

You are a senior front-end engineer and motion designer rebuilding a
single-page marketing site for a fictional integrated communication agency
called Coralie Vant. Work from this specification alone. Every name, person,
client, project, place, address and sentence of copy below is fictional and
must be used exactly as written; do not substitute real brands, real people
or real locations. Where a photograph or video would appear, build a labelled
placeholder block with the exact label given, a flat colour field and a subtle
diagonal hatch, never a stock image and never a generated face.

## Goal

Produce one self-contained page that feels like a confident, print-literate
agency homepage: an off-white canvas, very large black grotesque headlines,
small inline image chips set inside the headline lines, nine full-width
expertise rows that flood with colour as they become active on scroll, a
scrolling client wordmark strip, a testimonial carousel, a news row and a
large structured footer. The page must include a percentage preloader, a
floating pill header, a right-hand contact panel, a language menu, a cookie
card and a hiring marquee, and it must behave correctly with keyboard input,
with reduced motion requested, and at a 390px-wide mobile viewport with no
horizontal overflow.

## Rules

- One page, no routing library required; in-page sections plus a contact
  panel are enough. Navigation items scroll to their sections or open the
  panel described below.
- Exactly one `h1` element on the page, containing the single word "Grace".
  The other three hero words are `h2` elements. Do not add a second `h1`
  for accessibility text, logos or footer headings.
- No prices, no fee figures and no currency wording anywhere. The only
  cost-adjacent copy allowed is the phrase "Book a free call".
- No real telephone number. Contact details are the fictional email
  hello@coralievant.example written mid-sentence in the contact panel, plus
  the fictional street address given in the footer section. Do not invent a
  phone number to fill space.
- All links that leave the page point to addresses ending in `.example`
  written mid-sentence or as clearly labelled placeholder links; never write
  a bare placeholder address at the end of a sentence.
- Motion values in the motion table are measured values, each labelled with
  its source. Implement them as written. Anything marked "not recorded"
  must be implemented plainly without inventing a duration or easing.
- Respect `prefers-reduced-motion: reduce` exactly as described in the
  responsive and motion sections; this is a requirement, not an enhancement.
- Colour is used in floods, not sprinkles: expertise rows, the hiring strip
  and the contact panel carry the saturated colour, while the rest of the
  page stays off-white, black and grey.

# Replica Specification

## §1 Palette and type

Measured and observed colours, to be used as CSS custom properties:

- Canvas off-white: `#F5F5F5`; pure white panels and header pill: `#FFFFFF`.
- Ink black for headlines and body text: `#1E1E1E`; near-black row flood:
  `#262925`.
- Light grey fills and hairlines: `#EFEFEF`, `#F0F0F0`, `#E4E4E4`,
  `#E0E0E0`.
- Coral red, used for the scenography row and small accents: `#F96653`.
- Sky blue, used for the social media and copywriting rows: `#47AFE5`.
- Mint green, used for the press relations row: `#75D1B4`.
- Pale butter yellow, used for the design row: `#FCCF5E`.
- Soft blush pink, used for image-chip placeholders and tags: `#EEAFA9`.
- Signal green, used sparingly for the online dot in the contact panel:
  `#57E600`.

Type: a heavy grotesque sans for display headlines (weight 700 to 800,
tight letter-spacing around -0.02em, line-height 1.0 to 1.05), a regular
grotesque sans for body copy (16px to 18px, line-height 1.5), and a small
uppercase label style (11px to 13px, letter-spacing 0.08em) for section
eyebrows, tags and footer headings. The hero headline is set at roughly
11vw on desktop so the four stacked words fill the viewport width; body
copy never exceeds a 62ch measure. Buttons are pills with 999px radius;
cards and image placeholders use 8px to 16px radius; the header is a full
pill. Section padding is generous: 96px to 160px vertical on desktop,
48px to 72px on mobile, with 24px to 40px side gutters.

## §2 Preloader and hiring marquee

On first load, show a plain white preloader screen with a single centred
percentage counter in black grotesque type, counting from "0%" to "100%".
In live observation this screen lasted roughly five to ten seconds including
asset loading; that duration is script-driven and is recorded as observed
live with no measured CSS timing, so implement the counter tied to real
load progress or a short simulated count, then fade the preloader out and
start the hero word reveal. Do not block the page indefinitely: if loading
stalls, complete the count and reveal the page anyway. The preloader is a
loader, not content motion, and it is excluded from the motion table count.

Above the header sits a full-width dark strip, black background with white
14px text, carrying a repeating hiring message: "We are currently hiring a
Business Developer! Learn More". The message repeats many times in the
strip and scrolls horizontally in a continuous loop. The strip is a link.
Its text and background colour transition over 300ms with
`cubic-bezier(0.16, 1, 0.3, 1)` when its state changes; this was captured
rendered in the browser, thirteen colour transitions and one
background-colour transition at that value. Pause the scroll on hover and
stop it entirely under reduced motion, leaving the first message readable.

## §3 Header, language menu and contact panel

The header is a floating white pill, centred with side margins, containing
from left to right: the wordmark "Coralie Vant" as a back-to-home link, the
navigation items "About", "Services", "Work" with a small "New" badge,
"Magazine" and "Communication Agency", a language button labelled "EN",
and a "Contact Us" pill button with a rightward arrow. The header stays
visible while scrolling. Navigation items scroll to the matching sections
of this page. Page-to-page style transitions, if you implement section
changes as view transitions, use a 1000ms duration for the root and header
groups, as measured in the stylesheet.

The language button opens a small dropdown listing three options, "EN",
"FR" and "IT", with "EN" shown selected in grey. Choosing another option
may simply mark it selected and close the menu; the page copy stays in
English. Clicking the button again closes the menu, as does clicking
outside it. The menu button exposes its expanded state to assistive
technology.

"Contact Us" opens a panel that slides in from the right edge over a dimmed
page. The panel heading is "Let's Talk!", followed by a green online dot
and the line "We're online!", then the question "Why are you contacting us
today?" and three option rows, each ending with a rightward arrow: "Get in
touch with us", "Apply for a job position" and "Request a project quote".
Below, under the line "Let's keep in touch!", show the fictional address
"14 Brume Street, 75000 Valbrume", the hours "Monday / Friday — 10am
6pm", and a sentence reading "Write to hello@coralievant.example and we
will reply within two working days." The panel closes with its X button.
Pressing Escape does not close the panel; that behaviour was observed live
and must be reproduced, while the X button must remain keyboard reachable
and clearly labelled. Focus moves into the panel on open and returns to
the "Contact Us" button on close.

A cookie card appears at the bottom of the viewport on first visit: white
card, the text "We use cookies to improve your experience on this website.
For more details, please see our Privacy Policy", and three buttons,
"Reject", "Accept" and "Preferences". Choosing "Reject" dismisses the card
and it does not reappear during the session. "Accept" behaves the same way
visually. "Preferences" may open a simple in-card toggle list; its exact
contents were not recorded, so keep it minimal and honest.

## §4 Hero

The hero opens with the agency wordmark set very large across the width of
the page, "CORALIEVANT" in black uppercase grotesque, followed by the main
headline stacked in four lines: "Grace" as the single `h1`, then "Gives",
"Your" and "Message" as `h2` elements, each line at the same display size.
Small inline image chips, roughly 1.6em wide and 0.72em tall with rounded
corners, sit inside the headline lines between words, using the blush pink
and coral placeholder fields with labels such as "Campaign still" and
"Studio portrait placeholder". A small uppercase label "Communication
Agency" sits at the top right of the hero. On the right side, a large
portrait-format image placeholder, labelled "Hero campaign image", shows a
flat coral field; a second state of the same slot uses a sky blue field
labelled "Foundation campaign image". A small rotating circular badge with
the text "Integrated communication — since 2014 —" turns slowly near the
headline; its rotation timing was not isolated, so either rotate it with a
plainly chosen slow linear loop or leave it static under reduced motion,
and do not claim a measured value for it.

Each hero word is wrapped in a word-reveal element. The reveal animation
runs 1000ms; rendered capture recorded it 86 times with a 200ms delay and
48 times with no delay, plus five shorter 500ms instances, all reported by
the browser with linear easing, while the stylesheet declaration for the
same reveal specifies `cubic-bezier(.76, 0, .24, 1)`. Implement the
stylesheet easing with the captured durations and delays: words rise from
below a clipped line box and settle into place, staggered so later lines
start after earlier ones, using the 200ms delay step. The hero is otherwise
still: a two-frame pixel comparison in live observation found only 0.37%
of sampled pixels changed over about 2.3 seconds, consistent with the
marquee and badge only. There is no hero video.

## §5 Introduction

Below the hero, an introduction block pairs a small uppercase eyebrow,
"All-in-one Multidisciplinary Communication Agency", with three short
paragraphs: "Coralie Vant (CV) is a communication agency based in Valbrume.
Since 2014, we have been crafting bold, elegant, and emotional brand
experiences." Then: "We take a holistic approach to communication, blending
strategy, design, and storytelling to build powerful brand experiences."
Then: "Our team brings together designers, art directors, strategists, and
producers to create work that is both refined and impactful." An "About us"
link with an arrow closes the block. Keep the measure narrow and the type
large, around 28px to 34px for the first paragraph.

## §6 Expertise rows

A section headed "Our Expertise" contains nine expandable rows. Each row
shows a large service name, a one-paragraph description, a list of
sub-services as small pill tags, a video-preview placeholder block labelled
with the service name, and a diagonal arrow link at the right edge. As the
reader scrolls, the row nearest the centre of the viewport becomes active:
it expands, its background floods with its colour, and its text switches to
white on dark floods or stays black on pale floods. Only one row is fully
flooded at a time. The nine rows, in order, with their flood colours:

1. Strategy, light grey `#EFEFEF` flood. "Our strategy services help brands
   define their purpose, align their communication, and design coherent,
   impactful strategies." Sub-services: Brand strategy, Communication
   Strategy, Content Strategy, Art Direction Consulting.
2. Branding, near-black `#262925` flood, white text. "Build a unique and
   coherent brand universe. From logo to brand system, we create identities
   that speak clearly, adapt everywhere, and endure over time."
   Sub-services: Naming and Verbal Identity, Brand Platform and
   Positioning, Visual Identity and Logo Design, Brand Guidelines,
   Rebranding and Brand Refresh.
3. Design, pale butter `#FCCF5E` flood. "Our design studio delivers bold,
   elegant, and functional creative work across all media and formats,
   powered by fifteen years of expertise." Sub-services: Graphic Design,
   Editorial Design, Packaging, Iconography and Infographics, Illustration,
   Motion Design and Animation, Merchandising.
4. Web, near-black `#262925` flood, white text. "Our web services combine
   thoughtful UX and UI design with technical expertise to build fast,
   beautiful, and sustainable websites." Sub-services: Content
   architecture, UX and UI design, Web Development, E-Commerce, SEO and
   Analytics, Maintenance.
5. Production, light grey `#EFEFEF` flood. "Our production team brings
   ideas to life across video, photography, and audio, managing everything
   from concept to post-production." Sub-services: Video, Photography,
   Podcast and Interviews, Digital Content, Production Management.
6. Social Media, sky blue `#47AFE5` flood. "We help brands grow and engage
   their communities through content, campaigns, and consistent
   publishing." Sub-services: Audit and Strategy, Activation and
   Promotion, Account Management and Content Publishing.
7. Copywriting, sky blue `#47AFE5` flood. "We craft meaningful, on-brand
   texts across all formats, from print to web." Sub-services: Editorial
   Management, SEO and Web Content, Advertising and Social Media.
8. Scenography, coral `#F96653` flood, white text. "We design spatial
   experiences that translate your institution or brand into immersive
   environments." Sub-services: Exhibition Design, Retail and Boutiques.
9. Press Relations, mint `#75D1B4` flood. "We build visibility through
   meaningful press relationships and tailor-made events." Sub-services:
   Press Relations Strategy, Press Materials, Media Outreach, Event
   Communication, Creative Event Production, Monitoring and Reporting.

Row background, text colour, stroke and transform changes use the inline
350ms transition with `cubic-bezier(0.4, 0, 0.2, 1)` measured on the page's
inline-styled elements. Images inside rows transition transform over 150ms
or 300ms depending on the container, as measured. Rows must also be
operable by keyboard focus, which activates the same flooded state.

## §7 Featured projects, clients, testimonials and news

"Featured Projects", eyebrow "Snippets of Our Work", shows four project
cards in a two-column grid. Each card has a large image placeholder, a
project title and a comma-separated discipline list: "Millenary of Valbrume" — Graphic design, Print and editorial design, Visual identity,
Art direction. "Cereline" — Print and editorial design, Video editing,
Illustration and infographics, Motion design. "Brume Foundation" — Art
direction, Visual identity, Logo design, Brand guidelines. "Acumen
Quarterly" — Print and editorial design. A "See all works" link follows
the grid. Cards fade and rise into view on scroll with the captured 600ms
fade-in-up animation; the stylesheet easing for that animation is
`ease-out`, while rendered capture reported linear, so implement 600ms
`ease-out` from opacity 0 and a small downward offset to fully visible.
Media placeholders show a shimmer sweep while loading: a 1600ms
`ease-in-out` infinite sweep across a grey field, captured rendered nine
times, which stops once the placeholder is considered loaded and is
removed entirely under reduced motion.

"Our Happy Clients", eyebrow "Success partners", is a horizontally
scrolling wordmark marquee of fifteen fictional client names set in varied
grotesque and serif styles: AURELE HOUSE, BRUME, REPUBLIC CULTURE,
RIVE FOUNDATION, JOSEPHINE GALLERY, CERELINE, BAIL ARTS, ACUMEN, DOMAINE DE
TAMARIS, MICHIKO STUDIO, CITY OF VALBRUME, VAL DOR DEPARTMENT, BRICKS,
SARTHE-VAL DEPARTMENT, MGG. Each wordmark is a link labelled "View
[name] details"; activating one produced no visible navigation or dialog
in live observation, so links may point to placeholder addresses ending in
`.example` placed mid-sentence in an accompanying caption, or simply be
inert anchors. The services marquee track behind project cards runs a
linear infinite loop whose stylesheet declares 30s and then overrides it
to an effective 20s; implement the effective 20000ms linear loop and note
the override in a code comment. Under reduced motion the marquee stops and
the wordmarks wrap into a static list.

Testimonials sit under the eyebrow "Delivering Excellence" with the heading
"Trusted by many" and a "Book a free call" link. A carousel shows six
five-star testimonials, each with a short quote, a first name with initial
and an organisation: "We were very satisfied with the professionalism and
efficiency of this agency." — Marjorie V., Cereline. "Under inspiring
leadership, the team played a key role in creating a bold new identity." —
Nathalie C., Justement Studio. "Since 2014, the team has brilliantly
supported our house on all graphic matters." — Julie A., Gus Adler and Daughters. "It is with great satisfaction that I recommend the studio for
overseeing the development of our foundation identity." — Mathilde T.,
Brume Foundation. "An outstanding ally in our quest for a playful and
impactful visual identity." — Frank-G. W., Nomade Atelier. "Throughout
our collaborations, we have greatly appreciated the team's availability and
attentive listening." — Geraldine E., City of Valbrume. A "Next slide"
button advances the carousel; its transition timing was not recorded, so
use a plain crossfade without claiming a measured value, and support
keyboard arrows when the carousel has focus. The six entries repeat in the
underlying list to make the loop seamless; screen readers should only meet
each testimonial once.

"Latest News" shows four article cards, each with an image placeholder, a
tag, a date and a "Read the article" link: "How to Write the Perfect Brief
for a Successful Creative Project", Dec 01, 2025, Insights. "The 5 Design
Trends That Will Shape 2026", Nov 17, 2025, Design Trends. "Designing a
Luxury Packaging for a Champagne House", Nov 10, 2025, Branding. "The
Rebirth of a Millenary Identity: Celebrating a Thousand-Year History", Nov
03, 2025, Strategy. A "See all news" link follows. Lower sections may load
lazily as the reader scrolls; reserve their space so the page does not
jump.

## §8 Footer

The footer is large and structured in three columns headed "Info", "Social"
and "Valbrume". Info links: Work, About, Services, Magazine, Career, CSR
Commitment, Legal Terms, Back to top. Social links: a photo-network link
and a professional-network link, written as placeholder addresses ending in
`.example` inside a sentence such as "Find the studio at
photos.coralievant.example and at work.coralievant.example for daily
updates." The Valbrume column shows "14 Brume Street" and "75000
Valbrume". A newsletter block reads "Stay updated! Subscribe to the
newsletter" with the note "By subscribing, you agree to be added to our
newsletter list.", an email field labelled "Your email" marked required,
and a "Subscribe" button. Submitting with an empty or malformed address
shows an inline error; a valid address shows a thank-you message in place.
Nothing is actually sent. The footer closes with the wordmark as a
back-to-home link. A vertical badge on the right edge of the viewport reads
"W. Nominee"; it is decorative and must not overlap content on mobile,
where it may be hidden.

## §8A Motion Table

Sources are labelled per row. Trust order used throughout: rendered
browser capture first, then measured stylesheet values, then script
literals, then live impression. "Not recorded" means no trustworthy value
exists; implement plainly.

| # | Element / trigger | Property and from-to | Duration | Delay / stagger | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | `.anim-word` hero word reveal on load | translateY from below clip to 0, opacity to 1 | 1000ms, some instances 500ms | 0ms and 200ms steps | stylesheet `cubic-bezier(.76,0,.24,1)`; rendered capture reported linear | CDP rendered, 139 events; CSS measured |
| 2 | Hiring marquee strip state change | color and background-color | 300ms | 0ms | `cubic-bezier(0.16,1,0.3,1)` | CDP rendered, 14 transitions |
| 3 | Expertise row activation on scroll or focus | background-color, color, stroke, transform | 350ms | 0ms | `cubic-bezier(0.4,0,0.2,1)` | CSS measured, inline styles |
| 4 | Images inside row and card containers | transform | 150ms and 300ms variants | 0ms | ease | CSS measured, present on page |
| 5 | Base colour and transform utilities | color, background-color, transform | 150ms | 0ms | `cubic-bezier(.4,0,.2,1)` | CSS measured |
| 6 | Duration utility elements | transition duration | 200ms and 300ms variants | 0ms | inherited | CSS measured, present on page |
| 7 | Project card entrance on scroll into view | opacity 0 to 1, translateY up | 600ms | 0ms | stylesheet `ease-out`; rendered capture reported linear | CDP rendered, 4 events; CSS measured |
| 8 | Media placeholder shimmer while loading | background sweep across grey field | 1600ms infinite | 0ms | stylesheet `ease-in-out`; rendered capture reported linear | CDP rendered, 9 events; CSS measured |
| 9 | Client and services marquee loop | translateX continuous loop | effective 20000ms, stylesheet first declares 30000ms then overrides | 0ms | linear | CSS measured; marquee observed live |
| 10 | View transition between page states | root and header group morph | 1000ms | 0ms | not recorded | CSS measured |
| 11 | Sector filter dropdown show | opacity and translateY in | 200ms | 0ms | `ease-out` | CSS measured; dropdown not operated live, build only if a filter is added |
| 12 | Project card inner marquee | translateX loop | 1000ms infinite | 0ms | linear | CSS measured; movement not isolated live |
| 13 | Media slide-in when loaded | translate and opacity in | 900ms | 0ms | `cubic-bezier(.22,1,.36,1)` | CSS measured; not isolated live |
| 14 | Shimmer placeholder blocks | background sweep | 1500ms infinite | 0ms | linear | CSS measured; not isolated live |
| 15 | Preloader percentage count | counter 0% to 100%, then reveal | not recorded, observed roughly 5 to 10 seconds including load | none | not recorded | Live observation; loader, excluded from count |
| 16 | Contact panel open and close | translateX from right edge | not recorded | none | not recorded | Live observation |
| 17 | Testimonial carousel advance | slide crossfade | not recorded | none | not recorded | Live observation; next button not operated |
| 18 | Rotating circular badge | rotation loop | not recorded | none | not recorded | Live observation |

Script-side check: searching the served page for script motion literals
found only repeated `duration: 1` values, consistent with the 1000ms view
and reveal timings, and no spring, stiffness or stagger literals. A
scroll-animation library may be used for row activation and card entrances,
but plain IntersectionObserver plus CSS transitions is sufficient and is
the free alternative; do not add a heavy animation dependency for the
marquee or reveal. Reduced motion: under `prefers-reduced-motion: reduce`,
word reveals, shimmer, marquees and card entrances are disabled, reveal
elements are forced visible at their final position, the marquee becomes a
wrapped static list, and transitions collapse to none. The measured
stylesheet contains 35 reduced-motion declarations implementing exactly
this behaviour; reproduce the effect, not the count.

## Responsive

At 390px wide, rendered capture measured the `h1` at 32px with no
horizontal overflow and a full page height of about 3913px; reproduce that
behaviour. The header pill compresses to wordmark, language button and
contact button, with navigation items moving into the contact panel or a
simple menu; the exact mobile menu was not recorded, so keep it plain and
keyboard accessible. Hero words stack at the measured 32px heading size
with image chips shrinking proportionally. Expertise rows become single
column with the preview placeholder above the text. Project and news grids
become one column. The footer columns stack, the newsletter field and
button go full width, and the vertical nominee badge is hidden. The
contact panel covers the full width on mobile. Touch targets are at least
44px tall. Between 390px and desktop, grids step from one to two columns
and the hero type scales with viewport width; no intermediate breakpoint
values were measured, so choose clean steps at 720px and 1080px and do not
claim them as measured.

## What does not exist

There is no pricing table, no fee figure and no currency wording. There is
no shopping cart, checkout or account area. There is no site search on the
homepage. There is no toast notification system in use on the page, even
though toast styles exist in the stylesheet; do not build one. There is no
hero video and no autoplaying media. There is no second `h1`, no phone
number, and no map. The client wordmark links do not open dialogs. The
contact panel options do not open further forms in this specification;
their destinations were not recorded. Escape does not close the contact
panel. Nothing on the page requires sign-in.

## Build

Build a single self-contained page with semantic landmarks: header, main
with labelled sections, and footer. Use CSS custom properties for the
palette in section 1. Implement the preloader, marquee, language menu,
contact panel, cookie card, expertise row activation, client marquee,
testimonial carousel and newsletter validation with small vanilla scripts;
a component framework is acceptable but not required. Reserve aspect-ratio
boxes for every placeholder so lazy sections do not shift layout. Keep all
copy exactly as specified, including the fictional address and the email
sentence. Ensure visible focus styles on every interactive element, aria
labels on icon-only buttons, and a logical tab order that reaches the
contact panel close button. The page must work with scripts partially
disabled: content remains readable, rows show their text, and the footer
newsletter degrades to a plain form.

## Verify

Check each item before finishing. One `h1` only, reading "Grace". Preloader
counts to 100% and reveals the hero. Hero words reveal with the 1000ms
timing and 200ms stagger step. Hiring strip scrolls and pauses on hover.
Language menu opens, marks the selected option and closes. Contact panel
opens from the right, closes with its X button, and does not close on
Escape. Cookie card dismisses on Reject and stays dismissed. All nine
expertise rows flood with their specified colours on scroll and on keyboard
focus. Four project cards, fifteen client wordmarks, six testimonials and
four news cards are present with the exact fictional copy. Client marquee
loops at the effective 20000ms and wraps statically under reduced motion.
Newsletter rejects an empty address and thanks a valid one. At 390px wide
there is no horizontal overflow and the heading measures about 32px. With
reduced motion requested, reveals are instant, shimmer and marquees stop,
and all content is visible. No price, fee or currency wording appears
anywhere, and every external placeholder address ends in `.example` inside
a sentence.
