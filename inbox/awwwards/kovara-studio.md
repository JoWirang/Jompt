---
title: Kovara Studio — Startup Growth Design, Under a Persistent Announcement
sourceUrl: https://nvgt.jp/
siteType: Agency & Studio
author: tole
tags: startup design, announcement overlay, dark studio, growth packages, branding
---

# Kovara Studio — Startup Growth Design, Under a Persistent Announcement

## Role

You are a senior front-end engineer and visual designer rebuilding a single-page homepage for a fictional startup growth design studio called Kovara Studio. You work from this specification alone. You do not fetch, copy, or imitate any real company's branding, studio name, parent-company name, logo, wordmark, founder, client, testimonial author, platform name, copy, photography, project imagery, partner logos, or legal text. Every name, person, place, quotation, price presentation, and contact detail in the build is invented for this fictional studio or is a generic placeholder. Where this specification gives a measured value, use that value exactly. Where it says a value was not recorded, do not invent a precise-looking substitute and present it as measured; choose a static treatment instead and leave the timing unclaimed.

## Goal

Build one self-contained homepage that is, deliberately and faithfully, covered by a persistent announcement. The underlying page is a black, white-text studio homepage: a slim top bar, a very large bold hero claim about helping young companies raise serious funding, four focus areas, six unnamed project panels, a partner-logo strip, seven services, three monthly growth packages, four testimonials, a contact section, five unanswered frequently-asked questions, and a small footer. Over the middle of that page, from the first moment and after every reload, sits a centred white announcement card on a dimmed backdrop, announcing that Kovara Studio is joining a larger fictional group called Brightmere. The card has no close button, no close icon, and no close label of any kind; pressing Escape does not dismiss it and clicking the dimmed backdrop does not dismiss it. That obstruction is the defining behaviour of the page and must be built as observed, not softened, not given an invented dismissal, and not hidden behind a settings toggle. The mood underneath is confident, minimal, and investor-facing: huge sans-serif type, grey secondary text, muted dark panels, fully rounded pill buttons, and one bright mint-green accent used in tiny doses.

## Rules

- Fictionalise everything: the studio is Kovara Studio and the group it joins is Brightmere. Do not name any real studio, parent company, founder, client, partner, social platform, website builder, city of operation, or publication as if it belonged to this page. Generic words such as "startup", "branding", "pitch materials", "social platform", and "short-form video" are fine.
- One page only: the studio homepage, with the announcement overlay on top of it. Every navigation item is an anchor to a section on this same page. Do not build a work-detail page, a pricing checkout, a booking flow, an account area, or a page for the parent group.
- The announcement overlay is persistent and has no close control. Do not add a close cross, a dismiss button, a "continue to site" link, a backdrop-click dismissal, an Escape-key dismissal, a timed auto-dismiss, or a cookie-style acceptance that removes it. Its only actions are two inert buttons described below, plus, on narrow screens, a "Read full note" expander that reveals more of the announcement text without ever removing the card.
- No cookie or consent banner of any kind, in any language. The announcement card is not a consent banner and must not be styled or worded as one.
- No real photography, project screenshots, partner logos, portrait photos, or wordmark artwork. Every image area is a labelled placeholder media box: a flat dark panel with a short caption such as "Placeholder: project image" or "Placeholder: partner logo". Never hotlink an image.
- All links are inert placeholders pointing at `.example` destinations such as `https://kovara.example/` paths or at anchors within the page. Contact details use `.example` domains only, for example `hello@kovara.example`. The two announcement buttons and the three package buttons must not leave the page, open a mail client, or submit anything.
- Use only the measured hex values listed in §1 for brand colour. Do not invent additional brand hexes; dimming, shadows, and secondary tones may be derived by transparency over the listed colours or described in words.
- Typography is described by character, not by proprietary family name: one clean modern sans-serif throughout, from a system or open font stack.
- Motion timings come only from the Motion Table in §8A. Anything marked "not recorded" stays static or uses an obviously generic treatment; do not fabricate millisecond values for it.
- Respect `prefers-reduced-motion`: with it set, the entrance movements and the drifting strips stop and content is simply visible and still. Reduced motion does not remove the announcement overlay; it only stills its arrival.
- Keep the page as accessible as the observed design allows: semantic landmarks, a logical heading order, visible focus states on the controls that exist, sufficient contrast for body text, captions on placeholder boxes, and an announcement card that is announced as a dialog-like region with its heading. Do not invent a dismissal in the name of accessibility; the absence of one is the specified behaviour.
- The build is a single self-contained HTML file with embedded CSS and, at most, a small amount of vanilla JavaScript for the narrow-screen announcement expander. No frameworks, no external requests, no analytics, no tracking pixels.

# Replica Specification

## §1 Palette and type

Measured palette — use these values and no other brand hexes:

- Black `#000` — the page background and the darkest ink: the announcement pill label, button text on light surfaces, and the deepest panels.
- White `#fff` — primary text on the black page, the announcement card surface, and text on dark pill buttons.
- Dark grey `#2c2c2c` — muted panel fills, card borders, and divider lines on the dark page.
- Near-black blue-grey `#1b1b1f` — raised dark surfaces that sit just above the page background.
- Bright mint `#00ffc2` — the single vivid accent: the small dot in the announcement pill and the contact submit button's family of green. Used in pinpoints, never as a large field behind body text.
- Mid grey `#999` — secondary text, captions, muted labels, and footer lines on black.
- Soft black `#0e0e10` — text on the bright submit button and the softest dark surface tone.

Colour behaviour: the page is black with white primary text and grey secondary text throughout; there is no light section underneath. The announcement card inverts the scheme — a white surface with black text, a black pill label with white text and a mint dot, and dark hairline dividers. The backdrop behind the card is the black page dimmed further by a translucent dark layer derived from black at partial transparency, so the hero type remains faintly legible behind it but clearly inactive. Panels for projects, partners, packages, and testimonials are muted dark greys with hairline borders. Nothing is saturated except the mint accent, and it appears only as a dot and on the submit button.

Typography, by character:

- One clean, modern, neutral sans-serif for everything — headings, body, labels, and buttons — with no serif anywhere. Display headings are bold and tightly leaded; section headings are medium weight; body text is regular and small; pill and button labels are small, sometimes uppercase in spirit, with slight letter-spacing.
- Measured text sizes run from a 12px label size through 16px, 17px, and 20px body and lead sizes, a 34px section-heading size, and display sizes of 64px and 72px for the largest headings. Type scales fluidly with the viewport: the announcement heading sits in a fluid range roughly between 22px and 36px, and its body text between about 15px and 17px, with line-height around 1.2 for headings and 1.4 for body copy. Scale the hero fluidly between phone and desktop while keeping it unmistakably the largest text on the page.
- The wordmark "kovara" is set as simple lowercase sans-serif letterforms, treated as a quiet text logo at the left of the top bar rather than as artwork.

Layout rhythm: a wide content column with generous side margins on desktop, sections separated by large vertical padding, left-aligned text almost everywhere, and grids that collapse to a single column on narrow screens. Corners are moderately to very round: measured radii include 10px, 20px, 24px, and 40px, with fully rounded capsule pills for the announcement label, the contact submit button, and the main call-to-action buttons. The testimonial controls are circular. Contact fields are tall rounded rectangles.

## §2 The persistent announcement overlay

This is the first and most important element. On load, and again after reload, a centred white card covers the middle of the viewport over a dimmed backdrop, above every other element including the top bar. It is present at every width. It has no close control: no close button, no close icon, and no close label anywhere in the card or its backdrop. Pressing Escape does not dismiss it. Clicking or tapping the dimmed backdrop does not dismiss it. Hovering the navigation underneath is blocked by it. Do not add any mechanism that removes, minimises, or bypasses it.

Inside the card, top to bottom:

1. A small black capsule pill label reading "Announcement", with a small bright mint dot at its left inside the pill.
2. A large heading along the lines of "Kovara Studio joins Brightmere", set in the bold sans at the fluid announcement-heading size, followed by a thin dark divider line under the heading.
3. Five short paragraphs of announcement text, written for this fictional studio in a calm, founder-letter tone. In paraphrase they should cover: the studio is joining a larger group; the reason is to give young companies deeper strategy, engineering, and marketing support under one roof; the same team keeps working with the same clients in the same way; existing projects, packages, and points of contact continue unchanged; and a closing line in the spirit of "Kovara continues. Same craft, a larger mission." Write the paragraphs fresh; do not reproduce any real announcement.
4. A signature block: an invented founder name, for example "Jonas Merrick", with a role line beneath it such as "Founder, Kovara Studio".
5. Two buttons side by side: a primary button along the lines of "Visit Brightmere" and a secondary button reading "Contact Us". Both are inert placeholders pointing at `.example` destinations; neither leaves the page, opens a mail client, or dismisses the card. Hovering them produces no obvious visible change beyond a focus outline for keyboard users; no hover timing was recorded, so keep any hover treatment instant or purely a focus state.

On narrow screens the announcement text may be shortened behind a "Read full note" expander with a small chevron; activating it reveals the full note in place and rotates the chevron half a turn (see §8A). Expanding is not dismissing: after expansion the card, its heading, its signature, and both buttons remain, and there is still no way to close it. On desktop the full note is simply shown.

The card arrives with the small fade recorded in §8A and then stays. The page beneath remains in the document in full — top bar, hero, and every section below — dimmed and inactive behind the backdrop. Do not delete the underlying page, replace it with a blank background, or turn the overlay into a separate landing page; the observed design is a complete homepage with an announcement it cannot shake off.

## §3 Top bar

Beneath the overlay sits a slim header on black: the lowercase wordmark "kovara" at the left, rendered as plain text, and a row of navigation links — "Focus", "Partners", "Services", "Packages", and "Contact" — plus a pill button reading "Get in Touch". Each link anchors to its section on the same page; note the quirk that the "Partners" link targets the work section rather than the partner strip, and reproduce that targeting. All links and the button render statically; because the overlay covers the page, no hover change on them was observed, so do not claim or invent a measured hover effect. On narrow screens the link row wraps or simplifies beneath the wordmark while keeping the "Get in Touch" pill reachable in the layout; the overlay covers it either way.

## §4 Hero — the funding claim

The hero is type only, with no hero image. A very large, bold, tightly leaded heading across roughly two lines at desktop width makes the studio's central claim, along the lines of: "We have helped young companies secure $1B+ in funding through design investors remember." The funding figure is set apart as its own element within the heading, so the amount reads as a distinct beat in the sentence. Beneath it, a quieter subline in grey explains in paraphrase that the studio turns young companies' visions into real products without a large-agency price. The hero sits on the black page with wide margins, left-aligned, and its entrance is part of the staggered arrival recorded in §8A; after that it is still. There is no hero button row, no client-logo wall inside the hero, and no photograph.

A thin invitation strip may run as a divider near the hero or between sections, repeating a short invitation to start a conversation in small sans type and drifting slowly sideways (see §8A). Keep its wording generic and fictional, for example a repeated "Let's talk about your next round" separated by dots or dashes. It is decoration, not a link, and it never pauses for a click.

## §5 Focus areas

A section labelled "Focus Areas" in the small-label style, holding four items in a grid — two by two on desktop, stacking on narrow screens. Each item has a short category title and a two-or-three-sentence description in grey body text. The four fictionalised categories, with paraphrased descriptions written fresh:

1. **Pre-Seed & Seed Stage** — helping very young brands win their first funding with a clear story and a confident look.
2. **Early Growth & Product Development** — building products people keep using, by mixing design and technology in one team.
3. **Expanding Market Presence** — widening a company's reach with joined-up campaigns and a consistent brand story.
4. **Fundraising & Exit Strategy** — preparing brands for major milestones with a strong image and complete supporting materials.

No icons, numbers, or images are required for these items; the typography and spacing carry the section. The items are not links and do not expand.

## §6 Work panels and partner strip

Next, a work section holding six large project panels with no names, no captions naming clients, and no visible text in the panels themselves beyond the placeholder caption. Each panel is a labelled placeholder media box — a flat dark-grey panel with a hairline border, moderately rounded corners, and a centred caption such as "Placeholder: project image". Arrange them as a generous grid of large tiles on desktop, collapsing to one column on narrow screens. The panels are not a working slider in this build: no arrow controls, no autoplay, and no project titles are invented for them. If a slow sideways drift is applied to a row of panels, it uses only the strip timings in §8A and never hides a panel permanently.

Directly after the work panels, a strip labelled "Select Partners" holds six partner-logo placeholder boxes in a row — small dark panels each captioned "Placeholder: partner logo", with no invented company names set as logos. The strip may drift slowly sideways as one of the continuous strips in §8A, looping seamlessly by repeating its contents; on narrow screens it simply overflows into the same slow drift or wraps, but it never becomes a set of links.

## §7 Intro lines and services

Two introductory lines in larger lead text open this part of the page. In paraphrase: the first says the studio teams up with young companies to shape striking, effective experiences that move them forward; the second says it offers full design and marketing support shaped specifically for young companies. Write both lines fresh in that spirit, set as prominent statements rather than body copy.

Beneath them, a section labelled "Services" lists seven capability names as large list items, each on its own row with hairline dividers, in this order: Branding; Pitch Materials; UI/UX Design; 3D & Motion Graphics; Front-End Development; Social Media Management; Marketing Materials. The list is typographic — no icons, no per-service descriptions, no prices, and no expandable rows. The rows are not links.

## §8 Growth packages

A label announces the new growth packages, followed by a heading along the lines of "New monthly plans to grow your social presence", and a paragraph introducing, in paraphrase, tailored plans that strengthen investor pitches alongside the studio's custom services, with extra options available to add. Then three pricing tiers as dark cards in a row on desktop, stacking on narrow screens. Each card shows a tier name, a monthly price, a one-line description of who it suits, a feature list under a small heading such as "What's inside" shown in full, and an inert pill button labelled "Start" pointing at an `.example` destination. The tiers, with feature lines paraphrased and written fresh:

1. **Essentials — $850/Month** — for small firms or young companies setting up an online presence. Features: an opening call; profile setup and tuning on one platform; search-friendly bios, keywords, and profile pictures; a rival review and content check; a weekly posting plan; four picked posts a week, sixteen a month; eight made-from-scratch still posts a month; hashtag and keyword research to widen reach; weekly numbers and reports.
2. **Growth — $1,999/Month** — for growing firms wanting a bigger social presence, more interaction, and planned content. Features: an opening call; profile setup and tuning on two platforms; search-friendly bios, keywords, and profile pictures; a rival review; a weekly posting plan; four picked posts per platform each week, thirty-two a month; ten made-from-scratch still posts a month; four swipe-through posts a month; four short clips a month, up to thirty seconds each.
3. **Premium — $3,999/Month** — for teams wanting to lead on social with number-led plans, top interaction, and lasting growth. Features: an opening call; profile setup and tuning on three platforms; deep rival and audience research; a weekly posting plan; monthly plan updates from results and new trends; four picked posts per platform each week, forty-eight a month; twelve made-from-scratch still posts a month; six swipe-through posts a month; six short clips a month, up to thirty seconds each.

Check marks may precede feature lines as simple drawn glyphs; keep them in the mint accent or grey, and do not use an icon font. No tier is highlighted as "most popular" unless the emphasis is purely typographic, no billing toggle exists, and the "Start" buttons submit nothing and open no mail client.

## §9 Testimonials

A section labelled "Testimonials" with a heading along the lines of "Clients who reached their goals and made a difference", followed by four testimonials. Each testimonial shows a portrait placeholder box captioned "Placeholder: portrait", an invented person's name and role, and a short quote written fresh for this fictional studio. Suitable invented attributions, for example: a founder and chief executive of a small capital firm; a co-founder and chief executive of a young software company; a design lead at a large technology company described generically; and a co-founder and chief design officer. Do not attach real people, real companies, or real quotations to these roles. The quotes praise, in paraphrase, clarity of story, speed, investor readiness, and design quality; keep each to two or three sentences.

The reference design presents these as a slider with circular "Previous" and "Next" arrow controls and four pagination dots. No slider-change timing was recorded, so this build renders all four testimonials statically, one after another or in a two-by-two grid, with the arrow controls and dots present as inert labelled shapes that change nothing. Do not invent a slide duration, an autoplay interval, or a swipe behaviour and present it as measured.

## §10 Contact

A heading invites visitors, in paraphrase, to reach out about growing their young company. Beneath it sits a contact form area with three tall rounded fields — a name field labelled "Name", an email field labelled "Email address", and a message field labelled "Your message" — and a fully rounded submit pill labelled "Send" in the bright mint-green family with soft-black text. The fields may accept typing locally so the layout can be inspected, but nothing is submitted, sent, stored, or validated against a server; pressing "Send" does nothing observable. No focus or press timing was recorded, so focus states are instant outlines only. The overlay covers this section like everything else; the form exists in the page beneath it.

## §11 Frequently asked questions

A heading reading "Frequently asked" introduces five questions as a static list with hairline dividers. The questions are written fresh for this fictional studio, covering topics such as: how quickly a first project can start; whether the studio works with companies before they have raised money; what a typical branding engagement includes; whether packages can be combined with custom services; and how communication works across time zones. No answers are shown: the list is questions only, with no expandable rows, no chevrons that open anything, and no invented answer text. That absence is faithful to the reference and must not be "completed" with fabricated answers.

## §12 Footer

The footer is small and quiet on black: an email link showing `hello@kovara.example`, two location lines naming invented studio locations, for example "Port Ellery" and "Kestrel Bay", and a copyright line for the fictional studio, for example "Copyright © 2026 Kovara Studio Limited. All rights reserved." There are no navigation links, social icons, handles, or badges in the footer.

## §8A Motion Table

Motion is limited to the rows below. The entrance and strip timings are rendered, measured values; anything marked "not recorded" must not be given an invented millisecond value. The page's own stylesheets contain no keyframe, animation, or transition declarations at all — every movement below is driven by script at runtime, which is why the measured values come from the rendered page rather than from style rules.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Notes |
|---|---|---|---|---|---|---|---|
| 1 | Announcement card arrival | Page load | The white announcement card group | 460ms, with a companion 450ms spring-like settle | 300ms | Linear for the 460ms fade; a spring-like curve with a slight overshoot to about 1.028 for the 450ms companion | The card fades in over the dimmed page shortly after load and then stays permanently. It never animates out, because it never leaves. Still under reduced motion, where it is simply present. |
| 2 | Header and hero entrance groups | Page load | Top bar, hero heading group, and neighbouring hero elements | 1000ms, 1000ms, 1200ms, 800ms, and 1300ms across the groups | 0ms, 300ms, 0ms, 600ms, and 800ms respectively | cubic-bezier(0.44, 0, 0.56, 1) | Groups fade from transparent while settling from offsets: sideways shifts of about 150px, a rise of about 50px, and one group scaling from about 0.9 to full size. The whole arrival is finished within roughly the first two seconds and happens once. Duplicated copies for other breakpoints exist in the reference and are not rebuilt. |
| 3 | Continuous horizontal strips | Continuous, from load | The invitation strip, partner strip, and any drifting panel row, as unordered lists translating sideways | Desktop cycles of 68100ms, 224400ms, and 224400ms; phone cycles of 140800ms, 69600ms, and 69600ms | 0ms | Linear, infinite | Three strips drift sideways without pause at very slow speeds; the exact mapping of each cycle to each strip was not recorded, so assign the slower cycles to the longer strips and keep the movement barely perceptible. Loop seamlessly by repeating strip contents. Still under reduced motion. |
| 4 | Announcement expander chevron | Tap or click on "Read full note" | The expander chevron on narrow screens | 200ms | 0ms | Ease | The chevron rotates half a turn as the full note is revealed in place. The height change of the card itself was not recorded; reveal the text without claiming a measured duration. Expanding never dismisses the card. |
| 5 | Unmapped long fade | Page load | One hero-adjacent element | 10000ms | 0ms | Linear | A single ten-second linear animation was rendered on one element and cancelled partway; its purpose was not recorded. Do not build a loader, progress bar, or countdown from it. |
| 6 | Navigation and button hover | Hover | Top-bar links, "Get in Touch", and the two announcement buttons | Not recorded | Not recorded | Not recorded | Hovering the navigation underneath was blocked by the overlay, and hovering the announcement buttons showed no obvious visible change. Keep hovers static apart from keyboard focus outlines. |
| 7 | Work and testimonial slider changes | Click on arrows or pagination | Project panels and testimonial slider | Not recorded | Not recorded | Not recorded | No change timing was measured. This build renders panels and testimonials statically with inert controls; do not invent a slide duration. |
| 8 | Section reveal on scroll | Scroll | Page sections below the hero | Not recorded | Not recorded | Not recorded | Reveals were reported but no duration exists, and the overlay prevents ordinary scrolling inspection. Render every section at its final state; do not add a claimed reveal timing. |
| 9 | Contact field focus and Send press | Focus or click | Name, email, and message fields and the "Send" pill | Not recorded | Not recorded | Not recorded | Nothing was entered or submitted in the reference. Focus outlines are instant; "Send" does nothing. |
| 10 | Overlay dismissal | Escape key, backdrop click, or any close control | Announcement card and backdrop | Does not exist | Does not exist | Does not exist | There is no dismissal animation because there is no dismissal. Do not implement one. |

General motion character: a soft, staggered, roughly two-second arrival of header and hero groups behind an announcement card that fades in at 300ms and then refuses to leave, plus three almost imperceptibly slow sideways strips. Nothing bounces except the announcement's slight spring settle, nothing parallaxes, and there is no scroll-jacking beyond the practical fact that the overlay covers the page.

## Responsive

The layout was verified at two sizes: a desktop viewport of 1440×900 and a phone viewport of 390×844, and the reference styles define three width bands — narrow up to about 810px, a middle band from about 810px to about 1440px, and wide from about 1440px. Design fluidly between and beyond those sizes, but do not claim other sizes were checked.

- At 1440×900: the announcement card is centred over the dimmed hero with comfortable margins; the top bar is a single row; the hero heading spans roughly two lines; focus areas form a two-by-two grid; work panels form a large-tile grid; the three package cards sit in a row; testimonials sit in a grid or a single column beneath their heading.
- At 390×844: the announcement card fills most of the width with small side margins, its heading and body text at the small ends of their fluid ranges, and the "Read full note" expander appears so the card does not swallow the whole screen; everything underneath stacks in one column — navigation wraps, focus items stack, work panels stack, package cards stack, and contact fields go full width. The overlay is present and undismissable at this size too.
- Between those sizes, use the measured bands as guidance: simplify grids below about 810px and let the wide layout breathe from about 1440px, treating intermediate behaviour as an engineering choice rather than a verified observation.
- Touch targets on the phone layout are at least 44px tall, including the announcement buttons and the expander. No horizontal scrollbar at either verified size; the drifting strips are clipped by the page.

## What does not exist

- No close button, close icon, close label, backdrop dismissal, Escape dismissal, timed dismissal, or "continue" bypass for the announcement overlay, at any width, ever.
- No cookie, consent, or privacy banner, in any language, at any point.
- No second page: no work-detail pages, no parent-group page, no checkout, no booking flow, no account area.
- No working contact submission, mail link, external link, or package purchase; every button is inert and every destination is an `.example` placeholder or an in-page anchor.
- No real logos, partner names set as logos, project names, project screenshots, portrait photographs, or wordmark artwork; placeholder media boxes and plain text only.
- No FAQ answers, expandable FAQ rows, or invented answer text.
- No working testimonial or work slider timing, autoplay, or swipe behaviour; panels and testimonials are static with inert controls.
- No chat widget, support bubble, newsletter pop-up, or second overlay competing with the announcement.
- No parallax, pinned scroll sequences, animated gradient backgrounds, intro loader, splash screen, or percentage counter.
- No real studio, parent company, founder, client, platform, builder, or city names; no real legal text.
- No external fonts from a proprietary foundry, no icon font, no third-party scripts, analytics, or tracking.

## Build

Deliver one self-contained HTML file. Structure it semantically: a header with the wordmark and navigation, a main element containing the hero, invitation strip, focus areas, work panels, partner strip, intro and services, growth packages, testimonials, contact, and frequently-asked sections with labelled headings, a footer, and finally the announcement overlay as the last element in the document, rendered above everything with a dimmed backdrop layer and a centred white card. Style with embedded CSS using custom properties for the seven measured hex values from §1. Implement the arrival with CSS keyframes or the Web Animations API using only the §8A values: the announcement fade at 460ms after a 300ms delay with its 450ms spring-like companion, and the header and hero groups at their recorded durations, delays, offsets, and cubic-bezier(0.44, 0, 0.56, 1) easing, fill forwards, once. Implement the three strips as seamlessly repeating horizontal lists translating linearly on the recorded desktop cycles, switching to the recorded phone cycles at narrow widths, clipped by their containers. Implement the narrow-screen "Read full note" expander with a real button, an expanded state announced to assistive technology, and the 200ms ease chevron rotation; expanding reveals the full announcement text and never removes the card. Add no JavaScript for dismissal, because there is none: no Escape handler, no backdrop click handler, no close control in the markup at all. All placeholder media boxes are divs with a flat dark fill, a hairline border, and a centred caption. All links point to in-page anchors or `https://kovara.example/` paths; the only email shown is `hello@kovara.example`. Disable entrances and strip drift under `prefers-reduced-motion`, leaving the overlay present and still. No external requests of any kind.

## Verify

Before finishing, check the build against this list:

- On load and after reload, the white announcement card sits centred over a dimmed homepage at both 1440×900 and 390×844, arriving with the 460ms fade after a 300ms delay.
- There is no close control anywhere in the card or backdrop; Escape does nothing; clicking the backdrop does nothing; no timer removes the card; the underlying navigation cannot be hovered or clicked through it.
- The card shows the mint-dotted "Announcement" pill, the joining heading, five fresh paragraphs, the invented signature block, and the two inert buttons; on the phone layout "Read full note" expands the text with a 200ms chevron rotation and still leaves the card in place.
- Beneath the overlay, the full homepage exists: top bar with the "Partners" link targeting the work section, type-only hero with the funding figure set apart, four focus areas, six unnamed project placeholder panels, six partner-logo placeholders, two intro lines, seven services, three package cards with full feature lists and inert "Start" buttons, four static testimonials with inert arrows and dots, three contact fields with a mint "Send" pill that submits nothing, five unanswered questions, and the quiet footer.
- Header and hero groups arrive once with the recorded durations, delays, offsets, and easing; the three strips drift linearly and infinitely on the recorded cycles; nothing else claims a measured timing.
- Only the seven measured hex values from §1 appear as brand colours; dimming and shadows are transparency derivations of them.
- One clean sans-serif is used throughout, with display sizes near the measured 64px to 72px range, section headings near 34px, and body text near 16px to 17px, scaling fluidly.
- Every image area is a captioned placeholder box; there are no external image, font, script, or stylesheet requests.
- No real studio, parent company, founder, client, platform, builder, or city names appear anywhere; the fictional studio is Kovara Studio, the group is Brightmere, and contacts use `.example`.
- At 1440×900 the grids and package row hold; at 390×844 everything stacks in one column with no horizontal scrolling and touch targets of at least 44px, and the overlay remains.
- There is no cookie banner, second overlay, loader, form submission, FAQ answer, or working slider anywhere in the build.
