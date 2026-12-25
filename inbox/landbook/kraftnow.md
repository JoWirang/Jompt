---
title: Postmark Parlour — Email Templates, Quickly and Easily
sourceUrl: https://kraftnow.com/
siteType: Shopping & Retail
author: agot
tags: email templates, dark marketplace, product grid, rounded display type, subscribe form
---

# Postmark Parlour — Email Templates, Quickly and Easily

## Role

You are a front-end developer recreating a small, single-page marketplace for downloadable email templates. The whole experience is one quiet dark page: a wordmark and two menu links at the top, a large two-line headline with selected words lit in white, a two-by-two grid of template product cards, one wide statement sentence, an email subscribe form, and a tiny footer. There is no routing, no cart, no search, and no secondary page in this build. Everything is achieved with one stylesheet, a handful of hover transitions, and one small script that validates and submits the subscribe form.

Build it as a faithful structural and motion replica with entirely fictional branding, product names, and copy. The fictional shop is called Postmark Parlour. Its four fictional products are Fernpost for business, Velvet Cart for commerce, Kindred Notes for wellbeing, and Studio Ledger for agencies. All imagery is labelled placeholder artwork that you draw with CSS or inline SVG; never hotlink, trace, or approximate any real product screenshot, logo, or brand asset.

## Goal

Produce a self-contained page that a visitor can read top to bottom in under a minute and that feels like a calm, confident shop window rather than a dense store. The visitor should immediately understand three things: this is a small curated collection of email templates, each card leads out to a builder or product page, and leaving an email address earns a free template. The visual signature is restraint: a near-black background, one rounded display typeface used for absolutely everything, grey text with white emphasis words, generous vertical breathing room measured in hundreds of pixels, and a single uniform hover behaviour of two hundred milliseconds with an ease-in-out curve repeated everywhere motion exists.

Success means the proportions match the specification at desktop width, the grid collapses cleanly through the stated breakpoints, every hover state animates at the measured timing, the subscribe form validates an address and shows a fading confirmation, and nothing on the page invents features that the specification lists under what does not exist.

## Rules

- Use one rounded geometric display typeface for headings, body copy, tags, inputs, and buttons alike. A free rounded display face with a single regular weight is the right class of choice; fall back to Arial and then a generic sans-serif. Do not introduce a second family for body text, because the single-voice typography is the identity of the page.
- Keep the palette to near-black, white, and three greys, plus one translucent white fill. Do not add an accent colour, a gradient, a shadow, or a border anywhere except the card image radius and the tag and input radii named in the specification.
- Every interactive element is a plain link, a whole-card link overlay, or the subscribe form. Product cards are not buttons and must not open modals, quick views, or detail panels.
- Motion is hover colour and opacity change only, plus the subscribe confirmation fade. There is no entrance animation, no scroll reveal, no parallax, no marquee, no carousel, and no loader. Do not add any.
- All copy is fictional and written for Postmark Parlour. Product names, descriptions, tags, the headline, the statement sentence, and the footer line are invented for this build and must stay invented.
- Placeholder artwork for the logo and the four product covers must be labelled as placeholders in accessible text, for example with alternative text reading Placeholder cover artwork for Fernpost, and drawn as simple flat shapes: an envelope outline, stacked message rectangles, or abstract email modules in the page greys on a slightly lighter dark panel.
- The subscribe form must work without a page reload, must reject a malformed address by flagging the input, and must clear the field and show a confirmation message on success. In this replica the submission is simulated locally; do not post to any real endpoint.
- Keep the document semantic enough for a screen reader: one header region, one main region, product articles with headings, a labelled email input, and a footer. The headline is the top-level heading even though its visual size is modest.

# Replica Specification

## §1 Palette and type

Palette, measured from the stylesheet and to be used exactly:

- Page background and theme colour: #0A0A0A.
- Primary lit text and hover text: #FFFFFF.
- Soft heading and button resting fill: #DDDDDD.
- Mid grey for menu links, the subscribe title, and placeholder text: #AAAAAA.
- Quiet grey for body copy, unlit headline words, the statement sentence, and footer text: #666666.
- Link resting colour in the global rule: #616161, darkening to #212121 on hover and focus for ordinary inline links, although the menu and footer links override this with their own greys and white hover.
- Button text on its light fill: #000000.
- Translucent fill for tag chips and the email input: white at ten percent opacity over the near-black background, which reads as a very dark grey panel. Write it as an rgba white value with alpha 0.10 so it composites exactly like the measured design.
- There are no other colours. If a placeholder cover needs internal variation, use only #DDDDDD, #AAAAAA, #666666, and white at ten, twenty, or thirty percent opacity.

Typography:

- One family everywhere: a rounded display face in a single regular weight, then Arial, then sans-serif. Letter spacing is zero at the body level, with half a pixel of tracking added on headings and body copy, and one full pixel on tags, the input, and the button.
- Headline: 48px font size, 58px line height, 0.5px letter spacing, colour #666666, with emphasis words in #FFFFFF.
- Product card titles: 28px on a 38px line height, 0.5px tracking, #DDDDDD resting and #FFFFFF on card hover.
- Product descriptions: 20px on a 30px line height, 0.5px tracking, #666666.
- Tag chips: 11px on a 13px line height, 1px tracking, white text on the translucent fill, 5px vertical and 10px horizontal padding, 4px radius.
- Statement sentence: 38px on a 48px line height, 0.5px tracking, #666666 with emphasis phrases in #FFFFFF.
- Subscribe title: 38px on a 48px line height, 0.5px tracking, #AAAAAA.
- Input and button text: 16px on a 24px line height, 1px tracking. Input text is #FFFFFF with #AAAAAA placeholder text; button text is #000000.
- Menu links: 22px on a 30px line height, #AAAAAA resting and #FFFFFF on hover.
- Subscribe helper note: 18px on a 28px line height, #666666. Confirmation line: 16px on a 26px line height, #FFFFFF.
- Footer copyright: 18px on a 28px line height, #666666. Footer credit link beneath it: 14px on a 24px line height, #666666.
- Antialiased font smoothing on the body, horizontal overflow hidden, and a global reset that zeroes margin, padding, and border on all elements, with border-box sizing inherited everywhere.

## §2 Page shell and container

The page is a single centred column. The outer wrapper is a full-width block with centred text alignment. Inside it, the container is 1024px wide at the default desktop size, never wider than its own maximum of 1024px, centred with automatic side margins, and padded by 50px on all four sides. Text inside the container is centred by default, and each section then left-aligns its own content, which produces the characteristic pattern of left-aligned blocks floating in a centred column with even dark margins.

Sections stack in this order with no dividers, rules, or background changes between them: navigation, header headline, product grid, statement, subscribe, footer. Vertical rhythm comes entirely from section padding: the headline block carries 120px of padding above and below, the statement carries 120px above and 170px below, and the footer carries 170px of padding above itself. Nothing is sticky or fixed; the whole page scrolls as one document. At a 1600px wide viewport the document is roughly 2600px tall, so expect about two and a half screens of scroll, most of it deliberate empty dark space.

## §3 Navigation

The navigation is a full-width table-style row with two equal halves, top-aligned. The left half holds the logo link; the right half holds the menu and is right-aligned. The logo is a placeholder wordmark image 190px wide, drawn as simple rounded letterforms or an envelope mark beside the words Postmark Parlour in white on transparent ground, with alternative text reading Postmark Parlour home. The logo link points to the top of the page.

The menu contains exactly two links, each in its own inline block with 30px of left padding between them: Free Templates and Support. Both are 22px on a 30px line height in #AAAAAA, brightening to #FFFFFF on hover over 200ms with an ease-in-out curve. Free Templates may point to a placeholder destination and open in a new tab; Support points to a placeholder anchor. There is no hamburger, no dropdown, no search field, and no account link at any width; on narrow screens the menu simply stacks under the logo as described in the responsive section.

## §4 Header headline

Below the navigation sits the headline block: a full-width row whose inner container is left-aligned with 120px of vertical padding and 50px of horizontal padding. The headline itself is two lines with a hard line break after the first line, set at 48px on a 58px line height in #666666, with chosen words wrapped in spans coloured #FFFFFF. The fictional headline reads: Postmark Parlour design your, then on the second line, email quickly and easily, with the brand name, the word quickly, and the word easily lit in white and the connecting words left grey. Preserve that lit-and-unlit pattern exactly, because the alternating grey and white is the most recognisable typographic gesture on the page.

There is no subheading, no call-to-action button, no hero image, and no badge row in this block. The headline simply sits in dark space and hands over to the product grid.

## §5 Product grid

The product area is a full-width block holding four cards in two columns. Each card is an inline block 48 percent wide with a 4 percent right margin and a 50px bottom margin, top-aligned; every second card drops its right margin to zero, which yields two even columns with a gutter of roughly 4 percent of the container width. Each card is positioned relatively so that a single empty link overlay can cover the entire card, inset to all four edges, making the whole card clickable while keeping the visible content free of underlined links. Images inside cards ignore pointer events so the overlay receives every hover and click cleanly.

Each card contains, in order: a cover image at full card width with a 12px border radius; a title at 28px in #DDDDDD with 20px of top padding and 10px of left padding; a one-sentence description at 20px in #666666 with 10px of top padding and 10px of left padding; and a tag row with 20px of top padding and 10px of left padding holding three chips. The four fictional products are:

- Fernpost — Business. Description: Promote your brand with a beautifully designed email template. Tags: Premium, Business, Email.
- Velvet Cart — Commerce. Description: A fashion email bundle that covers the whole shop in one set. Tags: Premium, Fashion, One hundred plus emails.
- Kindred Notes — Wellbeing. Description: Free emails to send to the people you love about staying safe and well. Tags: Free, Wellbeing, Twelve plus emails.
- Studio Ledger — Agency. Description: Promote your clients with a beautifully designed email template. Tags: Premium, Business, Email.

Write the counts in words inside the chips, as above, so no numerals appear in the tag row. Cover artwork is placeholder only: flat email-module compositions, stacked rectangles with a header bar, a headline bar, two text lines, and a button pill, drawn in the page greys on a dark panel, each labelled in alternative text as placeholder cover artwork for that product. Keep the four covers visually distinct by arrangement, not by colour.

Hover behaviour is the only card motion. When the pointer is over a card, the cover image fades from full opacity to 0.95 opacity and the title brightens from #DDDDDD to #FFFFFF, both over 200ms with an ease-in-out curve, and both returning over the same timing when the pointer leaves. The card does not lift, scale, tilt, gain a shadow, or reveal extra controls.

## §6 Statement sentence

After the grid comes a full-width statement block whose inner container is left-aligned with 120px of top padding, 50px of side padding, and 170px of bottom padding. Inside is one sentence at 38px on a 48px line height in #666666 with emphasis phrases in #FFFFFF, mirroring the headline treatment at a slightly smaller size. The fictional sentence reads: An amazing collection of email templates lets you present your business in the best light with no effort and in no time. It is easy with our free email editor, with the phrases email templates and free email editor lit in white. There is no button, link, logo strip, testimonial, or statistic attached to this block; it is a typographic pause between the grid and the form.

## §7 Subscribe block

The subscribe block is a full-width, left-aligned section. Its title, Get your free email template, is set at 38px on a 48px line height in #AAAAAA with 20px of padding beneath it. The form below is a table-style row: the input cell takes 80 percent of the width with 4 percent right padding, and the button cell takes the remaining 20 percent, both top-aligned.

The email input is full width within its cell, set in the same rounded display face at 16px with 1px tracking, white text, #AAAAAA placeholder text reading Enter your email, a translucent white fill at ten percent opacity, 18px vertical and 24px horizontal padding, no border, an 8px radius, and no outline. The submit button fills its cell, uses the same face at 16px with 1px tracking, #000000 text on a #DDDDDD fill, the same 18px by 24px padding, no border, an 8px radius, and a pointer cursor. On hover the button fill brightens from #DDDDDD to #FFFFFF over 200ms with an ease-in-out curve. Its label is Subscribe.

Beneath the form sits an empty confirmation line at 16px on a 26px line height in white, followed by a helper note at 18px on a 28px line height in #666666 reading: No spam, notifications only about new products, updates and freebies. You can always unsubscribe, with a hard line break after the word products on wide screens. A contact address may appear in this note in the form hello@postmarkparlour.example, placed mid-sentence so the address is never the final token of a sentence.

Form behaviour, measured from the script: clicking Subscribe first validates the address against a simple pattern requiring text, an at sign, at least two characters, a dot, and at least two more characters. If validation fails, an error class is added to the input and nothing is sent; if it later passes, the class is removed. Note honestly in your build that the measured stylesheet defines no visual style for that error class, so in the replica you may add a subtle one, such as a one-pixel inset outline in #AAAAAA, but you must not invent a loud red error state that changes the palette. On success the field is cleared, the confirmation line is filled with a thank-you message, fades in slowly, waits four seconds, and fades out slowly. In script terms the slow fade is the classic library default of 600ms per fade with a 4000ms hold between them; implement it with the Web Animations API or a small library, easing with the library default swing curve, and honour reduced motion as specified in the motion table.

## §8 Footer

The footer is a full-width block with 170px of top padding and left-aligned text. It contains two lines: a copyright line at 18px on a 28px line height in #666666 reading Copyright Postmark Parlour 2026, and beneath it a credit link at 14px on a 24px line height in #666666 reading Powered by the Parlour Editor, pointing to a placeholder destination in a new tab. There are no footer columns, no social icons, no legal links, and no back-to-top control. The page simply ends in dark space below the credit line, inside the container's 50px bottom padding.

## §8A Motion Table

How to read this table: every row names its trigger, the element and property that move, the from and to values, the duration, delay, and stagger in milliseconds, the easing, the scroll behaviour, the library used in the measured build plus a free alternative, and the reduced-motion fallback. Source labels follow the trust order CDP rendered capture first, then CSS measurement, then JS literals. Rendered capture for this page recorded forty genuine animation events, all of them hover transitions at 200ms with ease-in-out, which matches the declared stylesheet values exactly, so declared and rendered easing agree and both are recorded as the same curve. Rows that could not be triggered during capture are labelled with their measurement source instead.

1. Menu link hover. Trigger: pointer enters or leaves a navigation menu link, or the link gains and loses keyboard focus. Element and property: the menu anchor, colour. From #AAAAAA to #FFFFFF and back. Duration 200ms, delay 0ms, no stagger. Easing ease-in-out, declared in CSS and confirmed rendered by CDP. Scroll behaviour: none, the navigation is not sticky and the transition is purely local. Library: plain CSS transition; free alternative is the same CSS transition, no library needed. Reduced motion: colour change applies instantly with no transition. Source: CDP rendered, thirteen colour transitions on anchors were recorded during hover passes.
2. Global link hover. Trigger: pointer over any ordinary inline link not covered by a more specific rule. Element and property: the anchor, all animatable properties, in practice colour. From #616161 to #212121 and back. Duration 200ms, delay 0ms, no stagger. Easing ease-in-out. Scroll behaviour: none. Library: plain CSS transition on the anchor rule; free alternative identical. Reduced motion: instant change. Source: CSS measured; specific menu, card, and footer rules override the colours but keep the same timing, and CDP recorded the resulting anchor colour transitions.
3. Product cover fade. Trigger: pointer enters or leaves a product card, received by the whole-card link overlay. Element and property: the cover image, opacity. From 1 to 0.95 and back. Duration 200ms, delay 0ms, no stagger between cards. Easing ease-in-out, declared and rendered identically. Scroll behaviour: none; cards do not reveal on scroll and are fully visible before any interaction. Library: plain CSS transition on the image, with the hover state driven by the card; free alternative identical. Reduced motion: opacity snaps between the two values. Source: CDP rendered, eleven image opacity transitions recorded.
4. Product title brightening. Trigger: same card hover as the cover fade, simultaneous with it. Element and property: the card title heading, colour. From #DDDDDD to #FFFFFF and back. Duration 200ms, delay 0ms, no stagger. Easing ease-in-out. Scroll behaviour: none. Library: plain CSS transition; free alternative identical. Reduced motion: instant colour swap. Source: CDP rendered, eleven heading colour transitions recorded alongside the image fades.
5. Subscribe button hover. Trigger: pointer enters or leaves the submit button. Element and property: the button input, background colour, with text colour held at #000000. From #DDDDDD to #FFFFFF and back. Duration 200ms, delay 0ms, no stagger. Easing ease-in-out. Scroll behaviour: none. Library: plain CSS transition; free alternative identical. Reduced motion: instant fill change. Source: CDP rendered, two background-colour transitions on the submit input recorded.
6. Confirmation message fade in. Trigger: a valid subscribe submission succeeds. Element and property: the confirmation line, opacity, with the message text inserted before the fade begins. From opacity 0 to opacity 1. Duration 600ms, delay 0ms, no stagger. Easing: the classic library swing curve, approximately a gentle ease-in-out. Scroll behaviour: none; the message appears in place under the form. Library: a small DOM library fade helper in the measured build; free alternative is the Web Animations API animating opacity over 600ms, or a CSS class toggle with a 600ms opacity transition. Reduced motion: message appears instantly at full opacity. Source: JS measured from the script literals; this row was not triggered during rendered capture because it needs a successful submission, so its timing rests on the script and the library default for the word slow.
7. Confirmation hold and fade out. Trigger: automatically, immediately after the fade in completes. Element and property: the same confirmation line, opacity. It holds at opacity 1 for a 4000ms delay, then fades from 1 to 0 over 600ms. Easing swing, as above. Scroll behaviour: none. Library: the same fade helper chained after a four-second delay call; free alternative is a timed Web Animations API sequence or a CSS animation with a 4000ms delay. Reduced motion: the message stays visible until the next interaction or is removed instantly after the hold, never fading. Source: JS measured, delay literal 4000ms read directly from the script; not triggered during capture.
8. Everything else is still. Trigger: page load, scrolling, resizing, and idle time. Element and property: the whole document. From and to are identical; there are no keyframe animations anywhere in the stylesheet, no entrance motion, no scroll-triggered reveal, and the script's scroll, resize, and load handlers are empty. Duration 0ms. Easing not applicable. Scroll behaviour: native scrolling only, with no smoothing library. Library: none; free alternative none needed. Reduced motion: identical, since nothing moves. Source: CSS and JS measured, zero keyframes found, and rendered capture produced no load or scroll events, only the hover transitions above.

A note on capture honesty: rendered capture reached the real page and recorded the hover transitions listed, but the load event itself timed out during capture, apparently held open by a third-party chat widget, and the mobile-viewport pass landed on an intermittent verification interstitial instead of the page. Mobile layout in this specification therefore comes from the stylesheet media queries, not from a rendered mobile capture. The chat widget and the verification interstitial are hosting artefacts, not part of the design, and must not be recreated.

## Responsive

The container width steps down through fixed sizes before going fluid. At viewport widths of 1400px and above, including 1920px and beyond, the container is 1199px wide. Between 1024px and 1199px it is 992px. Between 992px and 1023px it is 768px. At 991px and below the container becomes fluid at one hundred percent width, still with its 50px padding until the smaller breakpoints reduce it.

The product grid holds two columns down to 992px. From 991px downward, through the 768 to 991px band and every band below it, each card becomes one hundred percent wide with no right margin, so the four products stack in a single column with the same 50px bottom margin between them.

At 767px and below, in the 640 to 767px band, the headline drops to 36px on a 46px line height, and the statement sentence and subscribe title drop to 28px on a 38px line height. Navigation and form layout are unchanged in this band.

At 639px and below, covering the 480 to 639px, 360 to 479px, and 320 to 359px bands and everything under 320px, several changes land together. Container padding becomes 50px vertical and 25px horizontal. The logo and menu stop sitting side by side: both become full-width blocks, left-aligned, with the menu gaining 20px of top padding and its links switching from 30px left padding to 30px right padding. The headline block padding tightens to 80px vertical and 10px horizontal, the headline stays at 36px on 46px, and its hard line break is hidden so the sentence wraps naturally. The statement block padding becomes 80px top, 10px sides, and 120px bottom. The subscribe title and statement stay at 28px on 38px. The helper note drops to 16px on a 26px line height and its hard line break is hidden. Footer top padding drops from 170px to 120px.

At 479px and below, the subscribe form stacks: the input cell and button cell each become full-width blocks with no right padding, and the button gains 20px of top padding, so the button sits full width beneath the input. This stacking persists through the smallest band under 320px with no further changes. No element is hidden at any width except the two hard line breaks named above, and there is no horizontal scrolling at any width because the body hides horizontal overflow.

## What does not exist

- No hero image, hero video, canvas scene, or background artwork of any kind; the background is flat #0A0A0A everywhere.
- No prices, currency amounts, discount badges, ratings, review counts, or sales figures on the cards or anywhere else.
- No cart, checkout, account, login, search, filtering, sorting, or category navigation.
- No product detail page, modal, quick view, or image gallery inside this build; cards link outward only.
- No testimonials, client logos, statistics, feature list, pricing table, or frequently asked questions section.
- No blog, newsletter archive, or secondary page; the subscribe form is the only conversion element besides the card links.
- No sticky or fixed header, no mobile hamburger menu, no footer columns, and no social icons.
- No entrance animation, scroll reveal, parallax, marquee, carousel, loader, or skeleton screen.
- No chat widget, cookie banner, or verification interstitial; those are hosting artefacts observed during capture and are excluded from the design.
- No second typeface, no accent colour, no gradients, no shadows, and no decorative borders beyond the stated radii.

## Build

Build one static page with one stylesheet and one small script, or the equivalent in any framework, keeping the output self-contained. Structure the document as a header containing the navigation, a main containing the headline section, the product grid section with four article cards, the statement section, and the subscribe section with its form, and a footer with the two footer lines. Use the exact pixel values, percentages, colours, and breakpoints from this specification; where the specification gives a table-style row, a flex row with the same proportions is an acceptable modern equivalent as long as the measured widths, paddings, and stacking behaviour are preserved.

Draw the logo and four covers as inline SVG placeholder artwork in the page greys, labelled in alternative text, sized by the layout rules rather than fixed heights, with the cover radius clipping the artwork corners. Load the rounded display face with font-display swap so text paints immediately in the fallback and swaps when the face arrives. Implement hover states with the single shared transition declaration of all properties over 200ms ease-in-out, applied to anchors, menu links, card images, card titles, and the button, so the timing cannot drift between elements. Implement the subscribe flow in vanilla script: validate on click, toggle the error class, simulate success locally, clear the field, insert the confirmation text, fade it in over 600ms, hold 4000ms, and fade it out over 600ms, with a reduced-motion check that swaps fades for instant show and hide. Guard the whole page against horizontal overflow and keep every link destination a placeholder.

## Verify

- At a 1600px viewport, confirm the container measures 1199px, the headline is 48px with grey and white words on two lines, the grid shows two columns of two cards, and the document scrolls roughly two and a half screens with no horizontal scrollbar.
- Hover each menu link, each card, and the subscribe button, and confirm every change completes in about 200ms with a smooth ease-in-out feel, the cover reaching 0.95 opacity, titles and links reaching pure white, and the button fill reaching pure white, with no lift, scale, or shadow anywhere.
- Submit the form with a malformed address and confirm nothing is sent and the input is flagged; submit with a valid address and confirm the field clears, the confirmation fades in over about 600ms, holds for about four seconds, and fades out over about 600ms.
- Resize through 1400px, 1199px, 1024px, 992px, 991px, 768px, 767px, 640px, 639px, 480px, 479px, 360px, and 320px, confirming the container widths, the single-column grid from 991px down, the smaller headline from 767px down, the stacked navigation and tightened padding from 639px down, and the stacked form from 479px down.
- Enable reduced motion in the operating system or browser and confirm hover changes and the confirmation message become instant, with no fading.
- Read the page with a screen reader or accessibility tree and confirm one top-level heading, four product articles with headings, a labelled email input, labelled placeholder artwork, and a footer, in that order.
- Search the finished files and confirm the fictional brand is used throughout, no real product or company names remain, no prices or currency amounts appear, and no external assets are loaded beyond the typeface.
