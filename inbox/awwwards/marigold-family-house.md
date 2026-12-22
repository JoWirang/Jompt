---
title: Marigold Family House
sourceUrl: https://babsvakwerkhuis.nl
siteType: Healthcare
author: tole
tags: family guidance, playful editorial, sticky cards, scroll motion, warm pink
---

# Marigold Family House

## Role

You are a senior front-end builder recreating a warm, playful, single-page website for a fictional family guidance practice. Build the complete page described below as a polished, responsive, accessible site. Every name, person, place, price, and sentence in this specification is fictional placeholder content: use it as written, and do not substitute real-world branding, real contact details, or stock copy from any existing practice.

## Goal

The page should feel like walking into a friendly house rather than a clinic. A parent who is tired, worried, or simply unsure should land on soft pink, see a big rounded house illustration, understand within seconds that guidance exists for children and parents together, recognise their own situation in one of three age bands, learn that the first step is a free fifteen-minute call, meet the practitioner, and reach a calm closing invitation. The whole page is one continuous scroll with generous rounded sections that tuck, expand, and settle into place, tilted sticker-like cards, hard offset shadows, and elastic, springy entrances. Nothing should feel corporate, clinical, or sales-driven.

## Rules

- Use only the fictional content in this specification. Contact details must use the `.example` domain exactly as given; never invent a real-looking address, phone number, or registration number.
- Media is represented by clearly labelled placeholder boxes with descriptive labels and fixed aspect ratios. Do not hotlink photographs, do not generate photographic imagery, and do not leave empty grey voids without labels.
- Do not build a cookie banner, consent dialog, age gate, newsletter pop-up, chat widget, or tracking notice of any kind.
- Motion must follow the motion table in section 8A. Where a duration is given, use it; where the table says "not recorded", choose a tasteful equivalent or omit the effect rather than presenting an invented figure as measured fact in code comments.
- Respect `prefers-reduced-motion`: disable elastic entrances, scroll-driven section movement, the rotating badge, and the travelling headline, and show all content in its final resting state immediately.
- Keep every interactive element keyboard reachable with a visible focus ring, keep heading order logical, and give the age-band tabs and any dialog correct roles and expanded states.
- The design is deliberately sticker-like: thick dark borders, hard offset shadows with no blur, small rotations on cards and badges, and pill shapes everywhere. Do not soften it into a generic pastel template with blurred drop shadows and straight, evenly aligned cards.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, used consistently across the whole page:

- Pale blush page wash: `#fdf1f4` — the lightest background, used for the page base and quiet sections.
- Soft pink: `#fbe4ec` — hero and large contained section backgrounds.
- Brick red: `#b9342d` — primary buttons, the footer field, active states, and emphatic headings.
- Deep brick: `#8e2520` — pressed and hover-darkened red states, and small red text where contrast matters.
- Marigold yellow: `#ffd23f` — badges, the rotating sticker, highlights, text selection, and one of the three path cards.
- Warm near-black: `#1e1a19` — all body text, borders, and the hard offset shadows.
- Warm grey: `#6b625f` — secondary text, captions, and form placeholders.

White is used plainly for card faces and reversed text on red; describe it in words rather than adding an eighth measured colour. Soft red and pale red tints for the third path card and the introduction band should be derived by mixing the brick red toward the soft pink, not by introducing new hues. Selection colour is marigold yellow. Scrollbars, where styled, use a warm near-black thumb on a transparent track.

Type character: one friendly grotesque sans family for both headings and body, with a slightly quirky, hand-finished feel — uneven, characterful letterforms rather than a neutral corporate grotesque. Headings are extra-bold to black weight, tightly leaded, and large; body text is medium weight with generous line height. Do not name or load a proprietary typeface; pick any openly available grotesque with that warm, slightly irregular character and weights from regular through black.

Measured type scale to follow: extra-small about 0.8125rem, small about 0.9375rem, base about 1.125rem with line height near 1.6, large about 1.3125rem, extra-large 1.5rem, then display steps at roughly 1.875rem, 2.25rem, 3rem, 3.75rem, 4.5rem, and 6rem, with display line heights tightening from about 1.3 down to 1.0 as size grows. The main page title is fluid, clamping from about 2.75rem on small screens to about 6.5rem on wide screens. Section headings clamp from about 2.25rem to about 3.75rem. Lead paragraphs sit near 1.5rem. The travelling introduction headline on desktop is set very large, around 170px, bold, in a soft red tint, and is decorative rather than a heading for assistive technology.

Shape language: cards use a 1rem radius, larger cards 1.5rem to 2rem, pills are fully rounded, and the big contained sections use an exaggerated radius of about 6rem on desktop, reducing to about 3rem on smaller screens. Borders are about 2px solid warm near-black on cards, buttons, and badges. Shadows are hard offsets of roughly 3px by 3px with zero blur in warm near-black. Spacing follows a 0.25rem unit; section padding is generous, commonly 6rem to 10rem vertically on desktop.

## §2 Header and top bar

At the very top sits a slim utility bar on the pale blush wash: on the left, a fictional phone number written as "01632 960 410" with a small phone glyph; on the right, three quiet text links — "Fees", "About Mara", and "How I work" — separated by small dots. This bar is small text, medium weight, and disappears or condenses gracefully on narrow screens rather than wrapping into two lines.

Below it, a sticky header bar carries three zones. Left: the house logo, a simple rounded house mark with a chimney and a heart-shaped window, drawn as a labelled placeholder illustration about 3.25rem square inside a 3.5rem touch target, beside or above the wordmark "Marigold Family House" in black-weight type. Centre: three pill-shaped navigation links — "Meet", "Grow", and "Discover" — each pill bordered, white-faced, and slightly rotated in alternating directions, straightening and lifting on hover. Right: a brick-red pill button, "Book a free call", with white bold text, a 2px dark border, and the hard offset shadow; on hover it lifts and its shadow grows, on press it settles back down.

When the page scrolls, the header sticks to the top, gains a bottom border in warm near-black and a soft pink background, and the logo shrinks slightly. On mobile the centre pills and the red button collapse behind a round menu button at the right; opening it reveals a full-height off-canvas panel in soft pink with the three path links large and staggered, the utility links below, the phone number, and the red call button pinned at the bottom. The panel items slide and fade in with a short stagger. A close control returns focus to the menu button.

## §3 Hero

The hero is a large contained section with the exaggerated section radius, soft pink background, inset from the viewport edges on desktop so the pale page wash frames it. Inside, the layout is a two-part composition. On the left, a small sticker badge rotated a few degrees reads "Free · No obligation · 15 minutes" in bold small text on marigold yellow with a dark border and hard shadow. Below it, the main title "Marigold Family House" in fluid black-weight type, followed by the lead line "Advice and guidance for children and their parents" in large medium type. Two actions follow: the brick-red pill "Book a free call" and a white pill with dark border, "See what I do", which scrolls to the three paths.

On the right, the visual centrepiece is a large labelled placeholder illustration of a friendly house with a rounded roof, round windows, a door, and small figures of a parent and child in the garden, roughly square in aspect. Around it float three small sticker chips — "Meet", "Grow", and "Discover" — each on a different palette colour, rotated alternately, with dark borders and hard shadows. A circular rotating badge overlaps the illustration's lower corner: a marigold disc with the words "Free call · No obligation · 15 minutes ·" set around its rim and a small phone glyph in the centre, turning slowly and continuously. A vertical side label along the hero edge reads "For children and parents · Ages 0 to 18", letterspaced, small, and quiet.

Entrance choreography: the title characters rise from below with a squash-and-stretch elastic settle, the lead words follow in a masked rise, the badge pops in from a rotated, scaled-down state, the illustration scales up gently, and the sticker chips drop in with alternating rotations. Nothing blocks reading: if scripts fail, all hero content is simply present.

## §4 The three paths

Directly under the hero, a marquee-like strip repeats "Meet × Grow × Discover ×" in bold display type, separated by multiplication crosses, travelling slowly sideways, or presented as a static centred row if reduced motion is preferred. It acts as a playful divider rather than navigation.

Below it, three large path cards sit in a row on desktop, each slightly rotated, overlapping its neighbours by a small negative margin, with the middle card raised above the others. Card one, "Meet", on white with a marigold accent: "A parents' morning café and short talks, for example about sleep: a good hour with coffee or tea, one parenting theme, and room to share with each other." Card two, "Grow", on soft pink: "Personal guidance for children and parents, for example when development stalls, when a child does not feel at ease, or for sleep advice." Card three, "Discover", on a pale red tint: "A play and learning corner in the house, alone or with others, including a Saturday craft club. Building confidence through play." Each card carries a small round icon placeholder, a bold heading, body text, and a text link with an arrow. On hover a card straightens, lifts, and its shadow deepens; on mobile the cards stack, each nearly full width, still slightly rotated, and lift toward the reader as they pass through the viewport centre.

## §5 "Does this sound familiar?" — age-band sticky cards

This is the emotional centre of the page. A heading "Does this sound familiar?" with the supporting line "Sometimes things simply go differently than you had hoped. You are not the only one." Above the cards, three age-band tabs act as a segmented control with pill buttons: "Baby and toddler, 3 months to 4 years", "Primary school, 4 to 12 years", and "Teenager, 12 to 18 years". The active tab is brick red with white text; inactive tabs are white with dark borders. Switching tabs swaps the card set with a short fade and rise, and updates the progress dots.

Each age band shows four worry cards presented as a sticky stack: as the visitor scrolls, each card sticks near the top of the viewport and the next card slides over it, slightly rotated, so the four concerns accumulate like papers on a desk. A small counter reads "1 / 4" and advances with the stack, beside four progress dots. Each card has a bold heading, two or three sentences of recognition, a small icon placeholder, and a consistent footer line, "There is room here for whatever still needs attention.", with a red pill link "Book a free call".

Baby and toddler cards: "Sleep just will not come" — a baby who wakes often, sleeps only on a parent, or is hard to soothe, while the parent is exhausted. "Lots of crying, little rest" — a baby who is quickly unsettled or overstimulated, and a parent wondering what they need. "Not quite as expected" — development unfolding differently than expected or than other children, with a quiet worry about whether that is all right. "What would I get from this?" — wanting someone to look along and give confidence in your own approach, for yourself as much as for your child.

Primary school cards: "Stuck at school" — a child who comes home tense, struggles with learning, or feels unseen in class. "Unsure of themselves" — a child who says "I can't do it" or "I'm stupid" and dares to join in less and less. "Sleeping badly or quickly upset" — lying awake in the evening, dreading tomorrow, small worries growing larger. "Clumsy, or afraid to join in" — gym, cycling, playing outside, while the child prefers to stay on the sidelines.

Teenager cards: "Worrying and stress" — a teenager full of worries, dreading tests or exams, unable to find a way out alone. "Not feeling right" — withdrawing, irritable, or unable to say what is wrong. "Unsure among peers" — doubting themselves, feeling they do not belong, hardly daring to be themselves. "Talking at home has stopped" — a teenager who shares little, and a parent who worries and cannot find a way in.

On mobile the sticky stack still works but with shallower offsets, the counter and dots remain visible, and the tab labels shorten to the age ranges. The section background is the pale blush wash, and the whole block is contained with the large section radius where it meets its neighbours.

## §6 "How it works" — three steps

A contained soft pink section with the heading "How it works" and the line "We start simply, with a conversation." Three step cards stand in a row, connected by a vertical-or-horizontal timeline line that fills as the section scrolls through the viewport. Each step has a round numbered dot on the line — 1, 2, 3 — with a small icon inside, and a white card with a dark border, hard shadow, and a slight rotation.

Step 1, "Getting acquainted": "A free phone call of fifteen minutes. You tell me what is going on, I listen and think along with you. You decide for yourself whether we continue." Step 2, "Intake": "An hour to go through everything calmly, usually with you as a parent first. Sometimes your child joins already." Step 3, "Guidance that fits": "What we do depends on what you and your child need: conversations with your child, coaching for you as a parent, or both. Where needed we look back together and round things off."

When a step is reached during scrolling, its dot pops with a springy scale, its icon hops and tilts, and its label taps larger for a moment. Hovering a step lifts its card, straightens its rotation, and wiggles its dot. Below the steps, a closing card asks "Ready for step 1?" with the text "Book a free introduction of fifteen minutes. Simply hear what is going on, and you decide whether we continue." and the red pill button again.

## §7 Introduction with travelling headline

A wide section introduces the practitioner. On desktop, the sentence "Let me introduce myself" is set in the very large soft-red display type along a gentle curved path that travels sideways as the visitor scrolls, passing behind and around a portrait placeholder. The portrait is a tall labelled placeholder box, roughly three-by-four aspect, with the large section radius on its top corners, showing a smiling practitioner in a bright room; as it scrolls into view the image inside scales slightly from smaller to larger, anchored at its bottom edge. On mobile the curved headline is replaced by the same sentence as a straight, slightly counter-rotated line that slides horizontally with scroll.

Beside or below the portrait, body text reads: "I am Mara Linden. For more than thirty years I have worked with children and parents, first as a children's movement therapist and children's coach, later as a psychologist. At Marigold Family House I bring that broad view together." A highlighted line follows: "Where attention and growth meet." Then a white pill link, "More about me". Two smaller labelled photo placeholders flank the text — a play corner with wooden toys, and a table set for a parents' morning — each rotated slightly, bordered, and shadowed like taped photographs.

## §8 Upcoming at the house

A contained section on a pale red tint, heading "Coming up at the house", with the line "Meeting other parents and children in a relaxed way. No obligation, and you can sign up per occasion." Because the fictional calendar is empty, the section honestly shows an empty state: a white dashed-border card reading "No activities are planned at the moment." with a small calendar icon placeholder, followed by a white pill link "See all activities". The empty state is part of the design, not an error: keep it cheerful, with a small marigold sticker reading "Soon". If activities existed, they would appear as a fan of tilted cards; that populated state is not part of this build.

## §8A Motion Table

Reconciled from rendered observation first, then measured styles, then script literals. Scroll-driven effects have no fixed millisecond duration; their progress is tied to scroll position.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Page load / section enters | Headline characters | Rise from 60% below, un-squash from 0.3 vertical scale, un-rotate from 17 degrees, fade in, 35ms stagger | 900ms | Elastic out, amplitude 1, period 0.4 |
| Page load / section enters | Lead paragraph words | Masked rise from 100% below, fade in, stagger spread over up to 600ms for lead text and 1200ms otherwise | 500ms lead, 600ms standard | Power-3 out |
| Section enters at 75% viewport | Path and activity cards | Rise from 60% below, alternating 8 degree rotation settles to 0, fade in, 120ms stagger | 1100ms | Elastic out, amplitude 1, period 0.65 |
| Section enters | Sticker badge | Scale from 0 and un-rotate by 120 degrees into its resting tilt | 900ms | Elastic out, amplitude 1, period 0.5 |
| Section enters | Call-to-action button in card groups | Rise from 80% below, scale from 0.8, fade in | 800ms | Elastic out, amplitude 1, period 0.5 |
| Continuous | Rotating circular badge | Full 360 degree rotation, linear, infinite | 20000ms per turn | Linear |
| Hover | House logo | Hop: squash, jump up 10% with a -4 degree tilt, land with overshoot | 600ms | Ease-out |
| Hover | Cards, pills, buttons | Straighten rotation, lift, shadow grows | 500ms to 600ms for rotate and translate; 300ms to 400ms for shadow and background | Spring cubic-bezier(0.34, 1.56, 0.64, 1) for movement; ease for colour and shadow |
| Hover | Price or sticker tag | Swing through 3, -6, 5, -2, back to 3 degrees | 900ms | Spring cubic-bezier(0.34, 1.56, 0.64, 1) |
| Scroll | Contained sections | Section tucks up from 8rem below as the next section arrives; contained sections clip inward to the large radius | Scroll-driven, duration not recorded | Linear with scroll |
| Scroll | Introduction headline | Travels horizontally along its curve; on mobile slides from 21% offset across the viewport, alternating direction when not scroll-linked | Scroll-driven on supported browsers; 30000ms ease-in-out infinite alternate as fallback | Linear with scroll; ease-in-out fallback |
| Scroll | Portrait placeholder image | Scales from 0.9 to 1.2, anchored at bottom centre | Scroll-driven, duration not recorded | Linear with scroll |
| Scroll, mobile only | Stacked path cards | Lift through the viewport: scale 0.94 to 1.08 and back, rise 0.75rem at midpoint, straighten | Scroll-driven, duration not recorded | Linear with scroll |
| Scroll | Timeline fill | Vertical line grows from scaleY 0 to 1 across the steps section | Scroll-driven, duration not recorded | Linear with scroll |
| Step reached | Timeline dot | Pop through scale 1, 1.35, 0.92, 1 | 600ms | Spring cubic-bezier(0.34, 1.56, 0.64, 1) |
| Step reached | Timeline icon | Hop up 0.375rem with -12 degree tilt, settle with 6 degree counter-tilt, 50ms delay | 700ms | Spring cubic-bezier(0.34, 1.56, 0.64, 1) |
| Step reached | Step label | Tap to scale 1.12 and back, 100ms delay | 500ms | Spring cubic-bezier(0.34, 1.56, 0.64, 1) |
| Hover | Timeline dot | Wiggle through -14 and 10 degrees | 500ms | Spring cubic-bezier(0.34, 1.56, 0.64, 1) |
| Section enters at 75% viewport | Closing call-to-action banner | Rise 80px, scale from 0.96, fade in; button follows at 700ms; reassurance list items slide from 12px left, 60ms stagger, 500ms each | 1000ms banner | Elastic out, amplitude 1, period 0.65 for banner; period 0.5 for button; power-3 out for list |
| Continuous, in view only | Closing banner blob shape | Organic outline points drift sinusoidally, amplitude about 40px horizontal and 70px vertical | Continuous, period not recorded | Sine drift |
| Click | Age-band tabs | Card set swaps with fade and rise; active pill recolours | 300ms colour; swap duration not recorded | Ease |
| Click | Sign-up dialog open | Pop in from scale 0.85 and -3 degree rotation, fade in | 500ms | Spring cubic-bezier(0.34, 1.56, 0.64, 1) |
| Click | Sign-up dialog close | Sink 1.5rem, rotate 3 degrees, scale to 0.9, fade out | 300ms | Ease-in |
| Click | Sign-up dialog backdrop | Fade in and out | 300ms | Ease-out in, ease-in reversed out |
| Page transition | Between pages | Circular reveal expanding from the click point to 150% radius, previous page dims | 800ms reveal; 700ms dim; 400ms root fade | Stepped spring-like linear curve for reveal; cubic-bezier(0.4, 0, 0.2, 1) for dim |
| Any | Generic transitions | Background and text colour changes | 300ms | Ease |
| Any | Small fades and nudges | Opacity with a 0.4s springy translate | 200ms opacity; 400ms translate | Ease; spring cubic-bezier(0.34, 1.56, 0.64, 1) |

Default scripted tweens run 800ms with a power-3-out ease where no other value is specified, and several section timelines play at 1.4 times speed, so their felt duration is shorter than the nominal figures above. Entrance animations fire once when their section reaches roughly three-quarters of the viewport height, or 85% for smaller list items. Under reduced motion, all of the above collapses to instant final states.

## §9 Closing invitation

The final content section is a brick-red contained panel with the large radius, white text, and an organic blob shape in a slightly deeper red drifting slowly behind the content. A heading reads "There is room here for whatever still needs attention." Body text: "No obligations, no sales talk: just fifteen minutes to hear briefly what is going on, and whether I can mean something for you." A reassurance list with small check glyphs repeats "Free", "No obligation", and "15 minutes". The action row holds a marigold pill button with dark text, "Book a free call", and a quieter white-outline pill, "Or send a message", linking to `hello@marigold-family-house.example`. Clicking the main button opens the sign-up dialog described in the motion table: a white rounded card, slightly rotated as it pops in, with a short fictional form — parent name, email address, child's age band as a select, and a message field — plus a red submit pill "Request my free call" and a close control. Submitting shows a thank-you state inside the dialog; it must not send data anywhere.

## §10 Footer

The footer is a full-width brick-red field with white text, tucking up under the closing panel as it scrolls into view. Top row: the house logo placeholder and "Marigold Family House" in large black-weight type, with two round social icon placeholders labelled "WhatsApp" and "Instagram" as text-labelled circles. Contact block: "14 Willow Lane", "1234 AB Exampletown", `hello@marigold-family-house.example`, and "01632 960 410". Two link columns follow: "Offer" with Meet, Grow, Discover; and "Practical" with About Mara, How I work, Fees, Contact, Privacy statement, and Terms. A partner badge placeholder, a small white rounded rectangle labelled "Partner network logo", sits near the contact block. The bottom row carries "© Marigold Family House 2026" and a quiet credit line "Website by Studio Example". All footer links are inert placeholders pointing to `#` or to the `.example` address above; none may point to a real site.

## Responsive

Breakpoints follow the measured set: small at 40rem, medium at 48rem, large at 64rem, extra-large at 80rem, and wide at 96rem, with hover-only effects gated behind hover-capable pointers. Desktop composition was verified at 1440 by 900 and mobile at 390 by 844; intermediate widths between those points were not individually verified, so treat the tablet range as a sensible interpolation rather than a measured fact.

At desktop widths the hero is two columns, the three path cards overlap in a row, the steps sit side by side with a horizontal timeline, and contained sections are inset with the 6rem radius. Below the large breakpoint the path cards un-overlap into a looser grid and then a single stack; the hero stacks with the illustration under the text and the rotating badge overlapping its corner; the steps become a vertical timeline with the fill line on the left. Below the medium breakpoint the section radius reduces to about 3rem, the travelling headline switches from the curved path to the straight sliding line, the header collapses to logo, call button, and menu button, and the age-band tabs scroll horizontally if needed. Type scales down through the clamp values in section 1; body text never drops below about 1rem. Touch targets stay at least 44px. The sticky worry-card stack keeps working on mobile with reduced rotation so text never clips.

## What does not exist

- No cookie or consent banner, and no privacy pop-up of any kind.
- No real photographs, real logo artwork, or real partner branding; every visual is a labelled placeholder.
- No prices, fee tables, or booking calendar on this page; the fees link is a placeholder.
- No testimonials, reviews, star ratings, or client logos.
- No blog, news list, search box, or language switcher.
- No populated activities list; the upcoming section shows its empty state only.
- No chat widget, newsletter form, or social media feed embed.
- No dark mode; the page is always the warm pink and red scheme described.
- No account, login, or checkout flow; the sign-up dialog is a front-end demonstration only.

## Build

Build a single self-contained page with semantic landmarks: header, main with one section per numbered block above, and footer. Use modern CSS with custom properties for the seven palette colours, the type scale, radii, and the spring easing curve, so the whole sticker system stays consistent. Implement scroll-driven section tucking, clipping, headline travel, portrait scaling, and mobile card lift with scroll-linked animations where supported, with the timed fallbacks from the motion table where they are not. Implement entrances with an intersection observer firing once per section, splitting headlines into characters and lead paragraphs into words while preserving an accessible full-text label. The age-band tabs must be real tab semantics with arrow-key support; the sticky card stack must update its counter and dots from scroll position; the sign-up dialog must trap focus, close on escape, and return focus to its opener. All placeholder media boxes carry visible labels and reserved aspect ratios so layout never shifts. No external requests are needed beyond a single openly licensed grotesque font; the page must remain fully readable with scripts disabled.

## Verify

Check the finished page against this list before calling it done:

- Header, hero, three paths, age-band sticky cards, three steps, introduction, upcoming empty state, closing invitation with dialog, and footer all present in order, with the fictional copy as specified.
- Only the seven measured colours appear as hex values anywhere in the build, plus plain white described or used without extra measured tints beyond mixes of the palette.
- Every card, pill, and badge has the dark border, hard offset shadow, and slight rotation system; nothing uses blurred shadows.
- Motion matches the table: 900ms elastic headline characters with 35ms stagger, 1100ms elastic cards, 20000ms rotating badge, 600ms logo hop, spring timeline pops, 500ms dialog pop, and scroll-driven sections with no invented millisecond figures.
- Age tabs switch all three card sets, the counter advances 1 / 4 through 4 / 4, and dots track the stack.
- At 390 by 844 the menu opens and closes with focus management, cards stack without clipping, and the straight sliding headline replaces the curved one.
- With reduced motion enabled, all content is visible immediately and nothing rotates, travels, or elastically overshoots.
- No consent banner, no real contact details, no external links except the `.example` address, and no unlabelled media boxes anywhere on the page.
