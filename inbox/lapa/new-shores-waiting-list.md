---
title: New Shores — Settling Overseas, Made Gentler
sourceUrl: https://www.relocatenow.io/
siteType: Landing Page
author: tole
tags: waitlist, expat services, hero, landing page, full capacity
---

# New Shores — Settling Overseas, Made Gentler

## Role

You are a front-end developer building a single-screen landing page for New Shores, a fictional advisory practice that helps households settle into life in a new country. The page is not a marketing site in the usual sense: the practice is fully booked, so the entire page exists to say so gracefully, route existing clients to their sign-in, and collect interest from prospective clients on a waiting list. Build exactly one viewport-tall hero screen — no navigation bar, no footer, no feature sections, no testimonials, no pricing. Restraint is the design.

## Goal

Recreate the reference page's composition and feel with entirely fictional branding and copy: a warm ivory-to-beige vertical gradient, a small illustrated logo mark centred near the top, a large three-line serif-style headline with its final word in orange-red, one centred paragraph explaining the full-capacity situation, and two identical orange-red pill buttons side by side ("Sign in" and "Waiting list"). The page should feel calm, editorial, and confident — a closed door with a polite note pinned to it, not an error page.

## Rules

- Fictionalise everything: the brand is "New Shores"; do not use any real company name, domain, person, place, or product name anywhere in the build.
- All media are labelled placeholder boxes. The logo is a placeholder box labelled "Illustrated logo placeholder"; do not hotlink or recreate any real artwork.
- Links use `.example` addresses only, for example `https://portal.newshores.example/sign-in` and `https://forms.newshores.example/waiting-list`. Never use a real external form or portal address.
- Do not add a cookie-consent banner, popup, modal, chat widget, or newsletter form. The two buttons are plain links.
- Do not invent extra sections to "complete" the page. If it is not specified below, it does not exist.
- Colours come only from the measured palette in §1. Do not introduce additional hues; tints and shades must be opacity variations of those colours.
- Type is specified by character, not by proprietary font name: a soft, high-contrast serif display face for the headline and a clean humanist sans for body and buttons.
- Motion values come only from §8A. Anything marked "not recorded" must be implemented without a fabricated duration — use an instant state change or the nearest measured value already listed, and do not claim a timing that was not observed.

# Replica Specification

## §1 Palette and type

Measured palette (five colours; use no others):

- Warm ivory `#FCF8EC` — the top of the background gradient and the button label colour.
- Pale sand beige `#F0E8D1` — the lower stop of the background gradient.
- Deep burgundy-plum `#620035` — the headline and body text colour.
- Orange-red `#FF4121` — the final headline word and both button backgrounds.
- Marigold yellow `#FFCA24` — a supporting accent present in the palette; use it only inside the logo placeholder's labelled artwork area if a third colour is needed there, never for text or buttons on this screen.

Background: a vertical linear gradient running from ivory at roughly the top tenth of the screen into sand beige by roughly the middle (measured stops: ivory at 10.31%, beige at 46.64%, 180deg direction), then continuing as beige to the bottom edge. The gradient is the whole backdrop — no photograph, pattern, or illustration behind the text.

Typography:

- Headline: a soft serif display face with bracketed serifs and moderate contrast, regular weight (400), 64px on desktop, tight line-height (approximately 1.05–1.15; the exact rendered line-height was not recorded), centred, burgundy-plum, with the last word coloured orange-red. Letter-spacing is effectively neutral.
- Body paragraph: a clean humanist sans, 18px, line-height 140%, centred, burgundy-plum. The opening sentence is bold; the rest is regular weight.
- Button labels: the same humanist sans, 18px, line-height 100%, ivory, centred inside the pill.
- No other text sizes appear on the page. There are no eyebrows, captions, footnotes, or small print.

## §2 Overall layout and page shell

The page is exactly one screen: the hero section fills the full height of the viewport (measured page height equalled the viewport height at both 1440×900 and 390×844, so there is no scrolling content). Overflow is hidden. There is no header, navigation, or footer chrome of any kind.

Inside the hero, a centred column container stacks its children vertically and centres them horizontally. The content column has a maximum width of 804px and a vertical gap of 50px between its three blocks: (1) the logo-plus-headline block, (2) the paragraph block, (3) the button row. The hero section itself uses generous top padding (measured 9.5rem on the base hero style) with no bottom padding in this variant, so the composition sits in the upper-middle of the screen with calm empty gradient below the buttons. Everything is centre-aligned; nothing touches the left or right edge on desktop.

Semantic structure: one `main`, one `section`, one `h1`, one `p`, and two anchor elements styled as buttons. That is the entire document body content.

## §3 Logo mark

Above the headline, centred, sits a single illustrated logo image with a 40px bottom margin separating it from the headline text. In the replica this is a labelled placeholder box reading "Illustrated logo placeholder", sized as a modest horizontal mark (roughly 180–240px wide; the exact rendered dimensions were not recorded) with a transparent background so the gradient shows through. It is decorative branding, not a link — it has no hover state and is not clickable. Its alt text is "New Shores illustrated logo". Do not draw a substitute logo with shapes or emoji; the labelled box is the deliverable.

## §4 Headline

The headline is three lines with hard line breaks, centred, in the serif display face at 64px:

Line 1: "Making your"
Line 2: "new life in a"
Line 3: "new country gentler" — with the word "gentler" coloured orange-red and the rest burgundy-plum.

Keep that line structure: a short first line, a short second line, and a longer third line ending in the accent word. The accent word is an inline span, same size and weight as the rest of the headline; only its colour differs. There is no underline, highlight, italic, or animation on the accent word. The headline block has no maximum width constraint beyond the 804px content column, and its text is centre-aligned.

## §5 Full-capacity paragraph

Directly below the headline block, separated by the column's 50px gap, is a single centred paragraph at 18px/140% in burgundy-plum. Fictional copy:

"**Our practice is currently fully booked.** So that every household we already support keeps the attention it deserves, we are not taking on new clients for the moment. If you are already working with us, you can sign in below. If you would like to join us later, add your name to the waiting list and we will write to you as soon as a place opens."

The first sentence is bold, including its full stop. The paragraph spans the content column width and wraps naturally; there are no manual line breaks inside it and no links embedded in the text. The tone is apologetic but assured — the copy must not promise a date, a price, or a guaranteed place.

## §6 Button row

Below the paragraph, again after the 50px column gap, two identical pill buttons sit side by side in a centred horizontal flex row with a 30px gap between them.

Each button: 225px wide on desktop, vertical padding 21px, no horizontal padding (the fixed width centres the label), fully rounded ends (55px border-radius), orange-red background, ivory 18px label, centre-aligned, no border, no shadow, no icon. The two labels are "Sign in" (left) and "Waiting list" (right). Both buttons look exactly the same — neither is visually primary or secondary, despite their different destinations.

Links: "Sign in" points to `https://portal.newshores.example/sign-in`; "Waiting list" points to `https://forms.newshores.example/waiting-list`. They are ordinary anchors; no JavaScript intercepts them, no modal opens, and no form is embedded in the page.

Hover/focus behaviour: the button carries a measured `transition: all .2s` and its wrapping anchor a measured 250ms transition duration. The exact hover colour change was not recorded in rendered capture, so implement a subtle, honest state change within those timings — for example a slight darkening of the orange-red using an opacity overlay of burgundy-plum — and do not claim a specific measured hover colour. Keyboard focus must remain visible: use a clear outline in burgundy-plum offset from the pill rather than removing the outline.

## §8A Motion Table

Evidence priority used: rendered capture first, then measured stylesheet values, then script literals. The page is essentially still; the only rendered animation events observed were button outline transitions during hover passes.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Button anchor wrapper, hover pass (desktop 1440×900) | `outline-width` CSS transition, 3 events on the same element across repeated hovers | 250ms | ease | Rendered capture |
| Button anchor wrapper, hover pass (mobile 390×844) | `outline-width` CSS transition, 3 events on the same element | 250ms | ease | Rendered capture |
| Button pill, state change | `transition: all` on the pill | 200ms | not recorded (no easing declared) | Measured stylesheet |
| Button wrapper | transition duration declared on the wrapper | 250ms | not recorded in stylesheet; rendered as ease | Measured stylesheet + capture |
| Headline entrance | none observed; no split-text attributes on the heading, no entrance animation fired | not recorded | not recorded | Rendered capture (absence) |
| Paragraph / logo entrance | none observed | not recorded | not recorded | Rendered capture (absence) |
| Scroll behaviour | page height equals viewport height; nothing to scroll | not recorded | not recorded | Rendered capture |
| Smooth scrolling | `scroll-behavior: smooth` declared globally, but no in-page anchors exist to use it | not recorded | not recorded | Measured stylesheet |

Do not add entrance fades, letter-by-letter reveals, parallax, marquees, or looping decoration. Libraries for sliders and scroll animations may be present in the reference's asset list, but none of them act on this screen, and the replica must not include them. The stillness is faithful.

## Responsive

Two rendered sizes were verified: 1440×900 (desktop) and 390×844 (mobile). At both sizes the page is a single non-scrolling screen with the same centred column, the same order of blocks, and the two buttons remaining side by side in one row (on mobile their centres sat roughly 150px apart, so the pills shrink below their 225px desktop width rather than stacking; the exact mobile button width was not recorded — implement them as flexible equal-width pills that fit the row with the 30px gap reduced if needed, and state this as an approximation).

Measured breakpoint behaviour: at viewport widths of 991px and below, the hero section gains 2rem left and right padding so the column never touches the screen edges. The exact mobile headline font size was not recorded; scale the 64px desktop headline down fluidly (for example with a clamp) so the three hard-broken lines fit a 390px screen without wrapping mid-line, and note in code comments that this size is an approximation, not a measured value. The paragraph stays 18px and centred. No elements are hidden, reordered, or replaced at mobile sizes, and no mobile menu exists because there is no navigation at any size. Intermediate widths between 390px and 1440px were not separately rendered; the fluid column (max-width 804px, centred) covers them without additional breakpoints.

## What does not exist

- No navigation bar, menu, hamburger, or footer.
- No hero photograph, video, illustration scene, or background pattern — only the gradient and the logo placeholder.
- No feature list, services grid, country list, pricing, testimonials, team section, FAQ, blog cards, or call-to-action band.
- No embedded form, input field, select, or checkbox anywhere on the page; the waiting list itself lives behind the button link.
- No modal, popup, drawer, toast, chat bubble, or cookie-consent banner.
- No social icons, contact details, address, or legal small print.
- No scrollable content below the fold; the document ends at the bottom of the first screen.
- No dark mode variant was observed.

## Build

Build a single static page (one HTML file with embedded or linked CSS is enough; no JavaScript is required). Structure:

1. `main` containing one full-height `section` with the ivory-to-beige gradient background and hidden overflow.
2. Inside, a centred column (max-width 804px, flex column, align-items center, gap 50px, horizontal padding 2rem at widths ≤991px).
3. Logo placeholder box with its label and 40px bottom margin, inside the same block as the headline.
4. `h1` with the three hard-broken lines and the orange-red accent span on the final word.
5. The full-capacity paragraph with its bold first sentence.
6. A flex row (gap 30px, centred) with the two pill anchors, each 225px wide on desktop, 21px vertical padding, 55px radius, orange-red background, ivory label, 200ms `all` transition on the pill and 250ms transition duration on the anchor wrapper.
7. Visible keyboard focus outline in burgundy-plum; `scroll-behavior: smooth` may be declared but nothing depends on it.

Use semantic elements, real anchor hrefs with the `.example` addresses above, and alt text on the logo placeholder. Do not load slider, scroll-animation, or text-splitting libraries. Do not add analytics, consent, or chat scripts.

## Verify

- At 1440×900 and 390×844 the page fills exactly one screen with no vertical scrollbar and no content below the buttons.
- Background is the ivory-to-beige vertical gradient; text is burgundy-plum; only the final headline word and the two pills are orange-red; button labels are ivory.
- Headline shows three lines with hard breaks, serif display character, 64px on desktop, accent word in orange-red.
- Paragraph is 18px/140%, centred, first sentence bold, and contains no links, dates, prices, or promises.
- Two identical pills sit side by side with a 30px gap, 225px wide on desktop, fully rounded, labelled "Sign in" and "Waiting list", pointing to the `.example` addresses.
- Hovering a button produces only a subtle state change within 200–250ms; no entrance animation plays on load; nothing moves on its own.
- No navigation, footer, form, modal, consent banner, or extra section exists in the DOM.
- Every brand, name, and address on the page is fictional; the only real-world reference is the source attribution in the file header.
- Keyboard tabbing reaches both buttons with a visible focus outline.
