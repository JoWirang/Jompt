---
title: Northbound Capital
sourceUrl: https://www.avenirgrowth.com/
siteType: Finance
author: tole
tags: growth-equity, venture-capital, canvas-hero, portfolio-grid, team-accordion
---

# Northbound Capital

## Role

You are a front-end developer building a one-page website for Northbound Capital, a fictional growth-equity firm that backs a small number of category-defining technology companies. The page is a single long scroll with five movements: a full-viewport dark hero whose headline assembles word by word over an animated canvas of concentric rings; a pale portfolio section built from twelve large company tiles; a dark team section made of eighteen expandable member rows; a short contact invitation with an oversized underlined call to action; and a monospace legal footer. A contact form lives in a full-screen overlay panel that slides in from the right when the header button is pressed, and the same button then reads as a close control.

Everything about the firm is invented for this build: the name, the headline, the twelve portfolio companies, the eighteen people, their biographies, the city line and the legal text. Use placeholder media everywhere a logo, portrait or canvas texture would appear. Do not fetch, hotlink or imitate any real company's logo, any real person's photograph, or any real firm's copy.

## Goal

Recreate the feeling of a confident, quiet, very expensive investment firm: enormous uppercase display type, a deep navy field lit by a soft radial glow, a steel-blue accent used sparingly, monospace micro-labels, hairline rules, and motion that is slow, eased and deliberate rather than playful. The visitor should understand in one screen that the firm is selective, then browse the portfolio tiles, open a few team biographies, and finish at a single contact action. There is no news feed, no insights blog, no careers page, no search, no filter bar beyond the portfolio's own sector behaviour described below, no newsletter signup, no social icon row, and no second page in this build. Every outbound link is an inert placeholder pointing at a `.example` address.

## Rules

- One page only. Header links scroll to the portfolio and team sections on the same page; the contact button opens the overlay form; portfolio tiles link to `https://company-one.example/` style placeholder addresses, numbered in words or digits, never to a real domain.
- All copy is fictional and written for this build. Invent twelve portfolio companies with one-line sector descriptions (for example "AI for legal drafting", "Corporate spend management", "Physical AI for warehouses", "Smart water systems", "Elder-care sensing", "Data intelligence platform") and eighteen team members with invented names, roles and two-to-three-sentence biographies.
- Placeholder media only: flat colour blocks, initials, simple geometric marks and CSS or canvas shapes stand in for logos and portraits. No external images, no stock photography, no embedded video.
- No cookie banner, no consent dialog, no privacy pop-up, no chat widget, no modal other than the contact overlay, and no preloader gate that blocks reading.
- Motion values come only from the motion table in section 8A. Where the table says "not recorded", use a plain instant state change or the nearest listed transition from the same component; never invent a millisecond figure and present it as measured.
- Colours come only from the palette in section 1. Do not introduce additional hues for hover states, errors or success messages; reuse the accent, the navy and white.
- Keep the page usable with JavaScript disabled for reading: headline, portfolio names, team names and footer text must exist in the initial markup, with animation layered on top.

# Replica Specification

## §1 Palette and type

The palette is a deep navy family with one steel-blue accent and one pale grey-blue ground. Measured values, and the only colours to use:

- Deep navy, the page ground and dark text on pale sections: `#0d2033`
- Steel blue, the accent for buttons, labels, squares and hover fills: `#5b90bc`
- Pale ground for the portfolio and contact sections: `#f2f4f8`
- White for text on navy and for button grounds: `#fff`
- Mid slate blue, a stop in the hero and team radial gradients: `#38546d`
- Darker slate, the next gradient stop: `#334551`
- Near-black navy, the final gradient stop at the hero corners: `#172a3d`

Translucent white hairlines on navy are white at low opacity, and muted body text on navy is white at roughly two-thirds opacity; do not add a separate grey. The hero background is a radial gradient, elliptical, centred slightly above the top edge (around 48% across and just above the viewport), passing through the mid slate and darker slate stops into the near-black navy at the corners, with a faint warm tint at the very centre of the glow described only as a soft highlight, not a new colour swatch. The team section uses a similar radial wash rising from the bottom centre. The portfolio and contact sections sit on the pale ground with navy text.

Three type voices, all described by character rather than by name. Display type is a tight, uppercase grotesque with very small letter-spacing (about -0.06em) and a line-height near 0.9, used for the hero headline, section titles and the contact call to action. Text type is a neutral neo-grotesque for paragraphs, biographies and form fields, around 1.1rem with 1.3 line-height at the base size. Label type is a monospace, uppercase, used for header links, buttons, portfolio labels, the footer and other microcopy. The root size scales fluidly with viewport width on desktop so the rem-based layout grows and shrinks as one piece; on small screens the root size steps up proportionally so type stays legible. Hero display size reaches roughly 14 to 16rem on wide screens and about 5.2rem on phones. Section titles sit near 6rem on desktop and 3.2rem on phones. Team member names are about 2.4rem. Buttons are monospace at about 1.1rem, uppercase, pill-shaped with a very large corner radius (2.5rem), generous padding, white ground and navy text by default, flipping to the steel-blue ground with white text on hover. Small square markers, a few pixels across, appear beside portfolio links and team rows; they are the accent blue or white depending on ground, and they blink, as described in section 8A.

## §2 Header

A fixed header spans the top of the viewport above everything else, with large horizontal padding (about 6rem on desktop, about 4.17vw on phones) and vertical padding near 4.1rem on desktop, 2rem on phones. It does not have its own background; it floats over whichever section is beneath, and its text colour adapts: white over the dark hero and team sections, navy over the pale portfolio and contact sections. Pointer events are disabled on the header bar itself and re-enabled on its controls, so the gaps between controls never block the page.

Left: a wordmark button, the fictional firm name set as a compact logotype, which scrolls back to the top. Centre-right: two monospace uppercase anchor links, "Portfolio" and "Team", each with an underline that draws in on hover. Right: the contact pill button. The button contains two stacked labels, "Contact Us" and "Close", inside an overflow-hidden wrapper, plus a small square icon; when the overlay opens, the labels roll vertically so "Close" replaces "Contact Us", and the button ground shifts to steel blue with white text. On scroll down the whole header translates up out of view; on scroll up it returns. During the hero intro the header controls are hidden and only appear once the intro has played. On phones the anchor links are dropped and only the wordmark and contact button remain.

## §3 Hero

The hero fills the viewport height on desktop (slightly less than full height on phones, leaving a strip of the next section's colour visible). Its ground is the radial gradient from section 1, and a full-bleed canvas sits inside it carrying the ring animation: many concentric elliptical outlines, drawn in translucent white and steel blue, expanding and drifting from a centre-right origin, like ripples or contour lines on water. The canvas fades in from transparent as the rings multiply and their centre travels across the field during the intro, then the whole composition parallaxes gently as the visitor scrolls away: the text block drifts down at half speed, the two headline lines slide sideways by different amounts, and the ring field offsets in the opposite sense, all scrubbed directly to scroll position with no easing of its own.

The headline sits left-aligned, vertically centred, inset by the same 6rem margin as the header, and reads across two lines in the display face, mixed weight: the firm name in regular weight, the verb phrase in a heavier weight, for example "Northbound **backs** / **the** unavoidable". Each word is wrapped in its own overflow-hidden mask and rises from below its mask into place during the intro, word by word with small staggers, the second line's words starting from further below on desktop. There is no subheading, no paragraph, no button and no scroll indicator in the hero; the headline and the rings are the entire first screen. The intro plays once on load; it does not replay on scroll back to the top.

## §4 Portfolio

The portfolio section is pale, with navy text, generous bottom padding (about 12rem desktop, 6rem phone), and a section title in the display face: a two-line statement such as "We partner with **extraordinary founders** building **category-defining companies**", with the emphasised phrases in the heavier weight. Beneath it, a short paragraph in the text face explains the fictional firm's approach in three or four sentences: first-principles thinking, inevitable change in large markets, concentrated portfolios, companies early in their growth curve. A steel-blue pill button labelled "Our portfolio" sits with the title block; in this build it is an inert placeholder or scrolls to the tile list.

The twelve companies form a grid of large tiles on desktop. Each tile is a link containing: a background panel that fills with navy on hover; a centred placeholder logo mark (a simple geometric glyph or the company's initials, about 180 by 60 units in proportion); a label chip in monospace naming the sector, on a faint blue tint that becomes translucent white on hover; a one-line description; and a bottom link row with a small blinking square marker and the placeholder domain written out, for example `company-one.example (External)`. At rest the description and link row are translated down and partly hidden; on hover the background panel floods navy, the logo and text turn white, the description and link row slide up into place, and the square marker stretches from a wide thin bar into a small square while blinking. The label and description text scramble through random characters before settling whenever the tile state changes, a monospace decode effect. Tiles are duplicated once in the markup for a seamless loop or marquee arrangement in the original layout; in this build a single set of twelve is acceptable provided the grid reads as a continuous wall, but the hover behaviour per tile must match.

On phones the grid becomes a horizontal swipeable slider, one tile mostly filling the width with the next peeking in, and a row of dot indicators beneath: the selected dot stretches wider than the others, and non-selected tiles sit at half opacity while the selected tile is fully opaque. Swiping or scrolling the slider updates the dots and opacities.

## §5 Team

The team section returns to the dark radial ground with white text. Its title is another display statement, for example "We dedicate the time and energy to deliver **high impact** to our partners", followed by a short muted paragraph of supporting copy, about 36rem wide on desktop. Below, the eighteen members form a single column of rows separated by translucent white hairlines, inset by the standard page margin. Each row shows, left to right: a small square marker that appears on hover and turns steel blue when the row is open; the member's name in the display face at about 2.4rem; their role in monospace or small text beside or beneath the name; and an arrow indicator at the right that flips direction when the row opens. Name and role text use the same character-scramble decode effect when the row is first revealed or hovered.

Rows are accordions. Clicking a closed row opens it: the biography panel expands in height, the biography text fades in, a placeholder portrait block slides into place beside the text on desktop, and the page smooth-scrolls so the opened row sits near the top of the viewport. Only one row is open at a time; opening another closes the previous. Clicking the open row closes it. Initially only the first portion of the list is shown; a "Load more" pill button below the list reveals the remaining members, each fading and rising in with a small stagger, after which the button disappears. The button has a translucent white border and navy ground, flipping to steel blue on hover. Biographies are two to three sentences of invented career history plus a line about education, ending with a placeholder "Profile" link to a `.example` address. No real schools, firms or people may be named; invent plausible-sounding fictional institutions or keep them generic ("a leading business school", "a global investment bank").

## §6 Contact invitation and overlay

After the team section, a contact invitation block sits on the dark ground with its own canvas of rings echoing the hero, and one enormous display-face button reading "Contact Us" with an animated underline: a background-size underline that sweeps in from the left on hover and out again on leave. Pressing it, or the header contact button, opens the contact overlay.

The overlay is a fixed full-screen panel that slides in from the right edge, covering the page, on the pale ground with navy and muted text. Inside, a form column about 54rem wide on desktop holds a display title "Contact Us" and four fields in order: First name, Last name, Email address, and a taller Your message textarea. Labels float: at rest each label sits inside its field like a placeholder; when the field is focused or filled, the label shrinks and rises above the field. Fields are separated by hairlines rather than boxed. A steel-blue pill button "Send your message" sits below, flipping to navy on hover. Beside the form on desktop is a tall canvas panel, roughly half the overlay width with a portrait aspect ratio, filled with the steel-blue ground and a ring drawing; on phones this panel is hidden and the form takes the full width. Submitting the form in this build does not send anything: validate that the required fields are non-empty and the email looks like an email, mark invalid fields by turning their label and placeholder to the accent colour treatment described in section 1 (no new hue), and on success replace the fields with a short fictional thank-you line while keeping the title. The header button, now reading "Close", slides the panel back out to the right. While the overlay is open the page behind does not scroll.

## §7 Footer

The footer is monospace, uppercase, very small (about 0.8rem with a floor of 8px), on the dark ground in its default state and on the pale ground in its light state when it follows the contact overlay content. Its top row spreads three items apart: a copyright line for the fictional firm with the current year, a city line such as "New York —" followed by a fictional studio credit link, and the credit link itself, right-aligned. The credit link blinks on hover, its opacity stepping between two values at a fast interval. A translucent hairline rule separates the top row from several paragraphs of small-print legal disclaimer text, set in the same monospace at low opacity, covering the usual fictional ground: past performance, no assurance of profit, diversification, and a note that articles or links do not constitute advice. All of it is invented placeholder legal copy, written generically, naming no real regulator, fund or firm. On phones the top row wraps and the credit moves to its own full-width line.

## §8A Motion Table

Evidence order: CDP capture first (desktop 1440 by 900 and mobile 390 by 844, genuine started events only, consent and spinner artefacts excluded; none were present), then measured CSS transitions and keyframes from the homepage and its own linked stylesheets, then JavaScript tween literals from the homepage bundles. Anything not in one of those three sources is marked not recorded. Durations below are milliseconds unless a scrub or loop is stated.

| Trigger | Element and effect | Duration | Easing | Source |
|---|---|---|---|---|
| Page load | Portfolio tile square markers blink, opacity stepping 0.5 to 1 at the midpoint, looping forever | 100 | linear | CDP, both viewports |
| Hover tile (desktop) | Tile background panel floods to navy, background-color | 200 | cubic-bezier(0.16, 1.08, 0.38, 0.98) | CDP desktop |
| Hover tile (desktop) | Tile description and link row slide up, transform | 500 | cubic-bezier(0.16, 1.08, 0.38, 0.98) | CDP desktop |
| Hover tile (desktop) | Square marker contracts from stretched bar to square, transform | 400 | cubic-bezier(0.16, 1.08, 0.38, 0.98) | CDP desktop |
| Hover button | Pill button ground and text colour flip in | 10 | ease-out | CDP desktop |
| Leave button | Pill button ground and text colour return | 200 | ease-out | CDP desktop |
| Scroll down / up | Fixed header translates out of view and returns, transform | 1000 | cubic-bezier(0.16, 1.08, 0.38, 0.98) | CDP, both viewports |
| Open / close contact | Header button labels roll vertically, transform and opacity | 300 | cubic-bezier(0.48, 0.04, 0.52, 0.96) | CDP, both viewports |
| Hover contact invitation | Oversized underline sweeps, background-size | 600 | cubic-bezier(0.77, 0, 0.175, 1) | CDP, both viewports |
| Hover footer credit | Credit link opacity blink, 0.5 to 0.6 step, looping while hovered | 100 | linear | CDP, both viewports |
| Slider change (mobile) | Selected dot stretches, width | 400 | ease-out | CDP mobile |
| Slider change (mobile) | Tile opacity between selected and unselected | 300 | ease | CDP mobile |
| Page load intro | Hero canvas fades in | 1500 | power4.inOut | JS literal |
| Page load intro | Ring count grows and ring field expands | 2500 | power4.inOut | JS literal |
| Page load intro | Ring centre and radii travel across the field | 2375 to 2500 | expo.inOut | JS literal |
| Page load intro | Headline words rise from their masks, staggered starts at 750, 900, 950 and 1050 | 2000 each | expo.inOut | JS literal |
| Scroll hero away | Headline block, lines and ring field parallax, scrubbed to scroll | scrub | linear | JS literal |
| Hover tile logo | Logo scale settles to full size | 1200 | expo.out | JS literal |
| Leave tile | Logo rises back and rescales, overlapping tweens | 600 and 1000 | expo.out / expo.inOut | JS literal |
| Tile state change | Label, description and domain text scramble-decode | 600 | not recorded | JS literal |
| Team row reveal | Name scramble-decodes; role follows after a 200 delay | 500 | not recorded | JS literal |
| Open team row | Biography panel height expands | 1000 | expo.out | JS literal |
| Open team row | Biography text fades in | 900 | power2.out | JS literal |
| Open team row | Placeholder portrait slides into place | 1000 | expo.out | JS literal |
| Close team row | Biography panel height collapses | 1000 | expo.out | JS literal |
| Close team row | Biography text fades out | 800 | power2.out | JS literal |
| Load more | Each newly revealed member fades and rises, staggered by 100 per row | 500 | expo.out | JS literal |
| Dropdown open / close | Option list height and option positions | 500 | power4.inOut | JS literal |
| Focus / fill field | Floating form label rises and shrinks, all properties | 500 | cubic-bezier(0.16, 1.08, 0.38, 0.98) | CSS |
| Hover header link | Underline draw | not recorded | not recorded | unobserved |
| Contact overlay slide | Panel translate from right edge | not recorded | not recorded | unobserved |
| Form submit success | Fields replaced by thank-you line | not recorded | not recorded | unobserved |
| Reduced motion | Any reduced-motion variant | not recorded | not recorded | unobserved |

Notes for the builder: the blink keyframes are hard steps, not fades — opacity holds at the lower value until 49% of the cycle, then steps to the higher value at 50%. The tile square marker at rest is scaled ten times wider than tall and shifted left, which is why it reads as a thin bar before hover. The scramble-decode effect replaces characters with random glyphs that resolve left to right over the stated duration; the exact glyph set is not recorded, so use plain uppercase letters, digits and a few symbols. Smooth scrolling for anchor jumps and the team-row scroll-into-place is present in the original behaviour; its duration is not recorded except where the team open tween above applies, so keep it gentle and do not present a figure as measured.

## Responsive

One main breakpoint governs the layout: at 600px and below the phone layout applies; above 601px the desktop layout applies, with a narrow tablet adjustment between 601px and 1023px for a small number of components. Hover effects are gated behind a hover-capable pointer query, so touch devices never get stuck hover states; on touch, tile information must be reachable without hover, which the slider's selected-tile opacity and always-visible labels provide.

On phones: the hero is slightly shorter than the full viewport; the headline stacks into a column at about 5.2rem with page-margin insets of about 4.17vw; header padding shrinks and the anchor links disappear; section titles drop to about 3.2rem and span the full width with the same vw insets; the portfolio becomes the swipeable slider with dots described in section 4, each tile about 85% of the width; the team title, supporting paragraph and member rows go full width with vw insets, member names shrink, and the load-more button centres; the contact overlay form goes full width and its canvas panel is hidden; the footer top row wraps. Desktop keeps the 6rem page margin, the multi-column tile grid, the side-by-side contact form and canvas, and the full header.

## What does not exist

No cookie or consent banner. No preloader or age gate. No search, filter tabs or sector menu beyond the portfolio behaviour described. No news, insights or articles section. No careers or jobs listing. No newsletter form, social links or share buttons. No map, office address block or phone number. No pricing, fund performance figures, charts or tables. No video, audio or embedded third-party widgets. No login, investor portal or password field. No second page: portfolio, team and contact all live on this one page or its overlay, and every external-looking link is an inert `.example` placeholder.

## Build

Build as a single static page with semantic landmarks: header, main with hero, portfolio, team and contact-invitation sections, footer, and the contact overlay as a dialog-like panel. Use CSS custom properties for the seven palette colours and the three type voices, fluid root sizing on desktop, and the 600px breakpoint for the phone layout. Draw the hero and contact ring fields on canvas with requestAnimationFrame, respecting the intro timings in section 8A and pausing when off-screen. Implement the headline word masks, tile hover flood, scramble-decode text, team accordion with load-more, mobile slider with dots, header hide-on-scroll with colour adaptation per section, and the sliding contact overlay with floating labels and client-side validation only. Keep all content in the initial markup so the page reads correctly before scripts run. Placeholder logos are inline SVG geometric marks or initials; placeholder portraits are flat navy or steel-blue blocks with initials. No external requests of any kind: no webfonts from a CDN, no images, no analytics; use local system font stacks that match the described character (a tight grotesque for display, a neutral sans for text, a monospace for labels).

## Verify

Check the finished page against this list before calling it done. Header: fixed, transparent, colour adapts per section, hides on scroll down and returns on scroll up over 1000ms, contact labels roll over 300ms. Hero: full viewport, radial navy gradient, ring canvas fades in over 1500ms, headline words rise with the recorded staggers, parallax scrubs on scroll, no button or subheading. Portfolio: twelve fictional tiles, hover floods navy over 200ms, description and link row rise over 500ms, square marker contracts over 400ms and blinks at 100ms linear forever, scramble-decode on state change, phone slider with stretching selected dot over 400ms and tile opacity over 300ms. Team: eighteen fictional rows, one open at a time, panel height 1000ms expo.out, text fade 900ms in and 800ms out, load-more reveals the rest with 500ms rises staggered by 100ms. Contact: oversized underlined invitation with a 600ms background-size sweep, overlay slides from the right, floating labels move over 500ms, validation uses only palette colours, success replaces the fields, header button closes it. Footer: monospace uppercase small print, hairline rule, credit link blinks on hover at 100ms. Globally: only the seven palette colours appear, every link is a `.example` placeholder or an on-page anchor, no banner or pop-up exists, the 600px breakpoint produces the phone layout, and nothing on the page names a real firm, person, school or company.
