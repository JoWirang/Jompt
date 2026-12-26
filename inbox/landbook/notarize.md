---
title: Sealpoint — Online Notary, Anywhere and Anytime
sourceUrl: https://www.notarize.com/
siteType: Business & Services
author: agot
tags: online notary, document signing, identity verification, pricing, faq
---

# Sealpoint — Online Notary, Anywhere and Anytime

## Role

You are a senior front-end engineer rebuilding a marketing homepage for Sealpoint, a fictional online notary service that connects signers with commissioned notaries over live video, around the clock. Work from this specification alone. Every brand, statistic, price, person and line of copy below is invented; use it verbatim where given. All photography, seals, badges and review widgets are labelled placeholders — never fetch or imitate real media, real review-platform marks or real government insignia.

## Goal

Ship one self-contained, conversion-focused page: a midnight-and-electric-blue hero with a live-availability indicator, transparent per-seal pricing stated in words, a four-step how-it-works, a document library teaser, audience split cards, a ratings band, an FAQ accordion and a deep footer. A visitor should grasp the offer in five seconds, find the price without scrolling far, and always have one obvious primary action within reach.

## Rules

1. One page, no routing, no backend, no real document upload. Upload buttons are decorative and must say so in their accessible name if they do nothing.
2. Fictional everything: the service is Sealpoint, the parent platform is Attestia, statistics and review counts are invented, and no real company, state seal, agency or person is named.
3. Prices are written in words only — for example "twenty-five credits for the first seal" — never with currency symbols, currency codes or numerals attached to money.
4. Media are labelled placeholders: "Placeholder photo — signer on a video call", "Placeholder badge — review platform". No real logos.
5. Motion values are exact measured values from the motion table; do not substitute a house style.
6. Contact email, if shown, uses a reserved example domain and never ends a sentence, for example "write to help@sealpoint.example for support".
7. Accessibility: visible focus rings, accordion buttons with expanded state, sufficient contrast of electric blue on paper and white on midnight, reduced-motion mode that stills the pulse and every transition.
8. Trust copy must stay honest: this is a fictional demo page, so include the footer disclaimer that Sealpoint is not a law firm and does not give legal advice.

# Replica Specification

## §1 Palette and type

Measured palette, use these hex values exactly:

- Midnight `#040919` — hero ground, headings on light, footer ground. The defining colour of the page.
- Electric blue `#0046FA` — primary buttons, links, active states.
- Deep blue `#0837B0` — button hover and pressed states, link hover.
- Paper `#E7E8DE` — warm off-white section wash, pricing card ground.
- Light heading `#F9F9F7` — text on midnight.
- Aqua `#AEEBFE` with pale wash `#EBFAFF` and mid tint `#D2F2FE` — highlight chips, step numbers, info panels.
- Body copy grey `#3A3A37`, remark grey `#73746F`, hairline `#E4E4DF`, light grey `#F4F4F4`.
- Signal green `#68E64F` — only the live-availability dot and its pulse.
- Amber `#FFB700` — only placeholder star ratings.

Typography: a neutral humanist sans throughout, measured stack in the Inter family; fallback `-apple-system, "Helvetica Neue", Arial, sans-serif`. No serif anywhere. Hero headline clamp 40px to 72px, weight 700, line-height 1.05, tracking -0.02em. Section headings 32px to 48px weight 700. Body 16px to 18px, line-height 1.55, colour `#3A3A37` on light and `#F9F9F7` at 85% opacity on midnight. Eyebrow labels 12px uppercase, letter-spacing 0.12em, electric blue. Buttons 16px weight 600, pill radius 999px, padding 14px 28px. Cards radius 20px, hairline border `#E4E4DF`, soft shadow only on the pricing card.

Layout: content max width 1200px, gutters 20px mobile and 40px desktop. Section padding 72px vertical mobile, 112px desktop. Breakpoints measured at 479px, 767px, 991px and 1440px.

## §2 Header

Sticky top bar on white with a hairline bottom border. Left: wordmark "Sealpoint" in midnight, weight 700, with a small blue seal-dot glyph. Centre-left navigation: Solutions (with a dropdown chevron), Pricing, Forms, Resources. Right: "Log in" text link and a primary pill button "Certify now". A secondary audience row appears inside the Solutions dropdown: For individuals, For notaries, For businesses, For real estate. On mobile, everything collapses behind a hamburger that opens a full-height white panel with stacked links and the primary button pinned at the bottom. The header gains a soft shadow after 8px of scroll.

## §3 Hero

Midnight ground, two columns on desktop. Left column: eyebrow "Online notary — live now"; headline exactly "Certify online. Anywhere. Anytime."; supporting paragraph: "Trusted by millions of signers. Upload your document, verify your identity, and connect with a notary online in minutes. No waiting in line, available around the clock."; primary button "Certify a document now" in electric blue; beneath it the live indicator — a green dot with a pulsing ring beside the text "Notaries online now". Right column: a rounded placeholder panel labelled "Placeholder photo — signer and notary on a video call", with two floating stat chips: "Six million plus sessions completed" and "Accepted in every state". Below the columns, a three-item trust row with small glyphs: "Around-the-clock access to notaries", "Accepted in every state", "Sessions completed in under ten minutes on average". The pulse on the green dot is the page's signature motion: a ring scaling from 1 to 0 and back in the measured keyframe shape, 2500ms, linear, infinite, confirmed in rendered capture on the green indicator element.

## §4 Pricing

Paper wash section. Heading "Pricing". Lead line: "Signers complete their session in less than ten minutes on average." One centred pricing card, white, radius 20px: eyebrow "For individuals"; title "Get personal documents certified with the Sealpoint network"; the price block in words — "twenty-five credits for the first notary seal", then three smaller lines: "fifteen credits per additional seal", "fifteen credits for each on-demand witness", "ten credits for each additional signer". Primary button "Certify a document now". A checklist with blue tick glyphs: around-the-clock access to on-demand notaries; compliant certification and electronic signature process; complete your session in minutes; connect with a notary in less than a second; unlimited document uploads; access and share your complete document immediately. A small note under the card: "Credits are fictional demo units on this page."

## §5 How it works

White section, heading "How it works", subheading "Connect with the network and certify online around the clock". Four numbered steps in a row on desktop, stacked on mobile, each with an aqua number chip: (1) "Upload or scan your document" — "Upload the full document as a portable document file." (2) "Verify your identity" — "Answer a few questions and have a photo of your unexpired identification ready." (3) "Connect with a notary on a video call" — "Commissioned notaries can certify documents for signers in every state." (4) "Download or send your document" — "Share your certified document with anyone, immediately." Beside the steps, a phone-shaped placeholder panel with a QR-style placeholder square and the caption "Only have a paper copy? Scan the code to photograph your document with your phone." Steps reveal staggered on scroll.

## §6 Document library teaser

Light grey wash. Heading "Popular documents to certify". Lead: "Looking for a specific document or template? Our document library has you covered." Six pill links with document glyphs: Affidavit of Identity, Power of Attorney, Postal Form P-S fifteen eighty-three, Travel Consent Form, Minor Travel Consent, Bill of Sale. Pills are white with hairline borders; hover fills aqua wash and lifts 2px. A trailing text link "Browse all forms" with an arrow.

## §7 Audience split

Two large cards side by side. Card one, midnight ground: eyebrow "For notaries", heading "Grow your business by joining the largest network of online notaries", body "You choose when and where to work. We do the rest by connecting you to signers around the clock.", link "Learn more". Card two, aqua wash ground: eyebrow "For businesses", heading "Online certification provides immediate time and cost savings", body "Business continuity gains and a differentiated customer experience, backed by millions of completed sessions.", link "Learn more". Both cards have a labelled placeholder image area at the top.

## §8 Ratings band

White section. Heading "Top rated online notary service". Body: "Trusted by thousands for life's most important transactions, our notaries deliver exceptional service every day." A placeholder review panel: five amber star glyphs, the line "Rated four point seven out of five based on twenty thousand invented reviews", and the label "Placeholder badge — review platform". Three short invented testimonial cards with fictional first names and cities, for example "Maya from Austin" and "Daniel from Reno", each two sentences maximum, no surnames, no photos of people — initial-letter avatars only.

## §9 FAQ accordion

Paper wash. Heading "Frequently asked questions". Six questions with expanding answers, one open at a time, chevron rotating: What is Sealpoint? What is an Attestia account? How do I sign up my business? I am a notary — how do I join? Which documents can be certified online? What do I need before my session? Answers are two to four sentences of invented copy, honest about the fictional demo. Height animates at the measured 500ms; the chevron rotates over 300ms.

## §10 Footer

Midnight ground. Top: "Stay connected" with four placeholder social glyphs. Link columns: About (Company, Press, Legislation, Careers, Partner with Sealpoint), Product (Pricing, For individuals, For notaries, For businesses, For real estate), Resources (Blog, Help centre, Local, International), Forms (Affidavit of Identity, Power of Attorney, Postal Form, Travel Consent, Browse all forms). A paragraph: "Sealpoint is the leader in online certification, simpler, smarter and safer than certifying documents on paper. Powered by Attestia, the Sealpoint network is the largest network of on-demand notaries." Disclaimer: "We are not lawyers and do not give legal advice, so always check with your own attorneys, advisors or document recipients if you have unanswered questions." Bottom row: copyright line "2026 Sealpoint, a fictional demo", plus Accessibility, General terms, Privacy and Your privacy choices links.

## §8A Motion Table

Source labels: CDP means rendered capture of the reference page (highest trust), CSS means measured in served stylesheets, JS means measured in served scripts. Untriggered states are labelled CSS-measured or JS-measured and must be built as specified even though capture did not fire them.

| # | Trigger | Element / property | From → To | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load, always running | Live indicator ring, transform scale | scale 1 → scale 0 → scale 1 loop | 2500ms, delay 0ms, infinite | linear | Independent of scroll | CSS keyframes; free alternative: none needed | Static green dot, no ring | CDP |
| 2 | Hover | Primary button background | electric blue #0046FA → deep blue #0837B0 | 300ms | cubic-bezier(0.645, 0.045, 0.355, 1) | None | CSS transition | Instant swap | CSS-measured |
| 3 | Hover | Nav and footer links, colour + background | resting → hover tint | 200ms colour, 200ms background | ease (default) | None | CSS transition | Instant | CSS-measured |
| 4 | Click | FAQ panel height | 0 → content height | 500ms | ease (default) | Page reflows below | CSS grid-rows or max-height transition; free alternative: native details element styled | Instant open | CSS-measured |
| 5 | Click | FAQ chevron rotate | 0deg → 180deg | 300ms | ease (default) | None | CSS transition | Instant flip | CSS-measured |
| 6 | Hover | Document pills, background + translateY | white, y 0 → aqua wash, y -2px | 200ms | ease (default) | None | CSS transition | Colour change only | CSS-measured |
| 7 | Scroll into view | Section headings and cards, opacity + translateY | opacity 0, y 24px → opacity 1, y 0 | 600ms, stagger 80ms | ease (default) | Trigger at 15% visibility, once | IntersectionObserver plus CSS; free alternative: none needed | Visible immediately | CSS-measured |
| 8 | Scroll into view | How-it-works steps, opacity + translateY | opacity 0, y 20px → opacity 1, y 0 | 500ms, stagger 100ms | ease (default) | Once | IntersectionObserver plus CSS | Visible immediately | JS-measured |
| 9 | Click | Solutions dropdown panel, opacity + translateY | opacity 0, y 8px → opacity 1, y 0 | 200ms | ease (default) | Closes on outside click and Escape | CSS transitions; free alternative: none needed | Instant show | JS-measured |
| 10 | Click (mobile) | Menu panel slide | translateX 100% → 0 | 400ms | ease (default) | Locks body scroll | CSS transition | Instant | JS-measured |
| 11 | Scroll past 8px | Header shadow | none → soft shadow | 200ms | ease (default) | Threshold tied | CSS class toggle | Instant | CSS-measured |
| 12 | Loading state (decorative buttons) | Spinner rotate | 0deg → 360deg loop | 800ms, infinite | linear | None | CSS keyframes | Static label "Working" | CSS-measured |
| 13 | Hover | Audience card link arrow | x 0 → x 4px | 150ms | ease | None | CSS transition | No movement | CSS-measured |
| 14 | Focus | Input and button focus ring | transparent → electric blue ring | 100ms | ease (default) | None | CSS transition | Instant ring | CSS-measured |

Timing census behind the table, for calibration: served CSS is deliberately quiet — 16 transition declarations dominated by 300ms background-colour changes on the measured cubic-bezier(0.645, 0.045, 0.355, 1) curve, 200ms colour pairs and 500ms height, plus two keyframe sets: the 2500ms pulse and an 800ms linear spin. Served JS carries many 200ms, 300ms, 400ms and 500ms duration literals from its interaction layer, consistent with the dropdown, menu and accordion timings above. The single rendered-capture event was the 2500ms linear pulse on the green live indicator; every other row is measured-but-untriggered and must still be built. There is no scroll-jacking, no parallax and no page-load choreography beyond the pulse.

## Responsive

Breakpoints measured at 479px, 767px, 991px and 1440px. Under 479px: hero stacks, headline 40px, trust row becomes a vertical list, pricing card full width, steps stacked with left number chips. 480px to 767px: two-column document pills, audience cards stacked. 768px to 991px: hero two columns with narrower media panel, steps two by two, footer columns two by two. 992px and up: full layout as specified, steps four across. 1440px and up: content stays capped at 1200px, section padding grows, midnight hero ground bleeds full width. The sticky header and primary button remain reachable at every width; at 390px wide there must be no horizontal scrollbar and the live indicator text must not wrap under the dot.

## What does not exist

No real upload flow, no identity-check form, no video-call interface, no account dashboard, no checkout, no state-by-state landing pages, no blog index, no search, no chat widget, no cookie banner of your own design, no language switcher, no dark-mode toggle, no map. Do not invent individual document pages; the pills are decorative. There are no real review widgets and no real trust badges — placeholders only.

## Build

Semantic HTML with header, main, section and footer landmarks; one stylesheet with custom properties for the palette; one small script for header shadow, dropdown, mobile menu, accordion and reveal observer. Placeholder media as labelled panels with CSS gradients and glyphs, zero external assets. Any static framework is acceptable provided output is one page with identical structure and motion values. Fonts from the system stack or a self-hosted neutral sans of similar character; never hotlink from the reference site.

## Verify

Check, in order: the green indicator pulses at 2500ms linear and stills under reduced motion; primary buttons hover over 300ms on the measured cubic-bezier curve; FAQ opens one panel at a time over 500ms with rotating chevron and correct expanded state; dropdown and mobile menu open, close on Escape and lock scroll where specified; steps and cards reveal once on scroll; pricing is stated in words with no currency symbol or code anywhere; at 390px wide there is no horizontal scrollbar; keyboard order reaches nav, buttons, pills, accordion and footer with visible focus; no real brand, person, seal or review mark appears; the only email uses the example domain mid-sentence; the legal disclaimer is present in the footer.

## Implementation notes

Visual rhythm: alternate midnight, paper, white and light-grey grounds so each section reads as its own chapter, and never place two paper sections adjacent. The pricing card is the only elevated element on the page; everything else sits flat with hairlines. Buttons are always pills; cards are always 20px radius; chips are always fully rounded. The aqua family is for information and numbering only, never for primary actions, and the green is reserved for the live indicator so its meaning stays unambiguous. Star glyphs are amber and appear only inside the placeholder review panel.

Copy guardrails: statistics stay invented and rounded in words, state coverage is described generically as every state rather than listing real jurisdictions, and no government form number is reproduced exactly — the postal form is described in words. Testimonials use first names and invented pairings only, with initial-letter avatars. The disclaimer about legal advice is not optional footer filler; it is part of the design's honesty and must remain legible at 14px or larger.

State details: the Solutions dropdown closes on Escape and on outside click, returns focus to its button, and its chevron rotates 180 degrees over 200ms. The mobile menu pins the primary button at the panel bottom and traps focus while open. Accordion buttons expose expanded state and control their panels by id. Decorative upload and certify buttons announce that they are demo controls. Selection colour is aqua with midnight text. Form-like elements, if any are added later, inherit the 100ms electric-blue focus ring from the motion table.

Extension guardrails: new document pills follow the same white-to-aqua hover, new audience cards reuse the midnight and aqua pairing, and any future pricing change stays in words with the fictional-credits note intact. If a real review source is ever connected, the placeholder panel is replaced wholesale rather than decorated with real marks inside this fictional frame.
