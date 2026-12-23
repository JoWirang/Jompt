---
title: Five-Minute Interface Lessons
sourceUrl: https://www.learnui.design/newsletter.html
siteType: Landing Page
author: tole
tags: newsletter, dark, education, landing-page, testimonials
---

# Five-Minute Interface Lessons

## Role

You are a front-end developer recreating a dark, single-page newsletter landing page for a fictional interface-design course business. Build one self-contained page that sells a free weekly email lesson through a bold stacked headline, a repeated signup form, short endorsements, a row of employer logos, and a dense wall of reader quotes. All copy, names, organisations, and imagery are invented placeholders; nothing on the page should identify a real brand, person, publication, or company.

## Goal

Produce a page whose only conversion goal is an email signup, repeated three times down the page so a convinced reader never has to scroll back. The visual argument is social proof: a very large reader count in the hero, three prominent quoted endorsements, a band of well-known-employer placeholder logos, and eleven smaller reader quotes in a masonry wall. The mood is confident, plain-spoken, and slightly irreverent — a working designer's newsletter, not a polished corporate product. The page is dark throughout, with one hot orange-red gradient reserved for calls to action and small accent rules.

## Rules

- One page only: header, hero, signup form, featured quotes, logo band, reader-quote wall, closing signup, footer. No routing, no extra pages, no modal, no popup, no exit-intent overlay.
- Every link points to a placeholder on the `.example` domain (for example `https://courses.example/interface`); never link to a real site.
- All portraits, the email mockup, and employer logos are neutral placeholder media: simple silhouettes, initials in circles, or grey rounded rectangles with a generic wordmark. Do not hotlink or imitate real photography or real company logos.
- All testimonial copy is invented in the same spirit — short, specific, enthusiastic — and attributed to invented first names with a last initial. Do not reuse real quotes or real people's names.
- The signup form is presentational: validate the email field lightly in the browser and show an inline thank-you state on submit, but send nothing anywhere.
- Do not add a cookie banner, consent bar, chat widget, countdown timer, pricing table, FAQ accordion, or blog index; none of those exist on this page.
- Keep corners essentially square. This design uses sharp rectangles, thin hairline dividers, and flat dark panels rather than rounded cards and soft shadows.
- Motion is restrained and functional only: hover fills, a dropdown reveal, and floating form labels. No scroll-triggered reveals, parallax, marquees, or entrance choreography.

# Replica Specification

## §1 Palette and type

The page sits on a near-black warm charcoal, `#232323`, with pure white text. Panels step up slightly from the background: the logo band is a touch darker at `#202020`, and the reader-quote tiles are a touch lighter at `#2e2e2e`. Form fields are darker than the page with a muted grey border, so they read as inset wells. The single accent is a vertical orange-to-red gradient running from `#fa632a` at the top to `#fb3b26` at the bottom, used for the submit buttons and the header call to action; on hover that gradient deepens slightly and gains a soft drop shadow. A second, warmer amber-to-orange gradient from `#ff9f2f` to `#ff6026` appears only in two small places: the 4px underline beneath the active navigation item and the short skewed rule under each footer column heading. A bright orange-red highlight swipe sits behind emphasised words inside the reader quotes, rotated a few degrees in alternating directions. Secondary text is white at reduced opacity — roughly 50% for affiliations, 70% for the first headline line and footer headings, 80–90% for footer links and the copyright line — rather than separate grey colours. Hairlines are white at about 5–10% opacity.

Three type voices, described by character only. First, a condensed, squared, technical sans in semibold with slight letter-spacing, always uppercase: this carries the navigation, buttons, labels, bylines, and the giant headline. Second, a humanist sans in regular and semibold for body copy, form fields, and the tagline, set around 16–18px with a 1.5 line-height. Third, an old-style serif in medium weight with tight 1.1 line-height, reserved exclusively for quoted speech — featured endorsements at about 30px on desktop and 22px on mobile, reader quotes at about 22px and 20px respectively. The contrast between the shouting condensed uppercase and the quiet serif quotes is the page's main typographic idea; preserve it. The hero headline stacks three lines at very different scales: a first line at about 42px desktop / 24px mobile in 70% white, a second line at about 70px desktop / 60px mobile in full white bold, and a third line rendered as a hand-lettered-style graphic roughly 428px wide and 65px tall (use styled text or an inline SVG wordmark in a marker-like treatment, in the accent gradient). Body text is 16px, rising to 18px at wider viewports. Small labels and bylines sit at 15–16px uppercase; the floating form labels shrink to 10px bold uppercase. Border radius is 0 on buttons and quote tiles, about 3px on inputs, and 50% only on portrait placeholders.

## Header and navigation

A slim top bar, about 48px tall, holds a wordmark placeholder on the left and a horizontal navigation on the right. The wordmark is a small geometric mark plus the fictional product name in the condensed uppercase sans. Navigation items, in order: "Interface Course", "Experience Course", "Landing Pages", "Blog", and "Tools". The first four are plain links; "Tools" is a dropdown parent. At the far right sits a compact accent-gradient button, about 30px tall, labelled "Join 60k+ readers", which scrolls to the hero form. Nav links are 16px condensed uppercase with 8px horizontal padding and a 48px line-height; hovering fills the link's background with white at 10% opacity. The active item carries the 4px amber-to-orange gradient underline inset 8px from each side. The "Tools" dropdown is a dark panel, at most about 382px wide, listing five fictional utilities — a data-visualisation colour picker, an accessible colour generator, a gradient generator, a mesh-gradient generator, and an interactive typography tutorial — each row 15px uppercase with a small square icon placeholder at its left, rows separated by 10%-white hairlines, and the same 10%-white hover fill. On narrow screens the navigation becomes a horizontally scrollable strip about 42px tall on a slightly lighter inset bar with an inner shadow, links at a 42px line-height, and the join button remains visible. A visually hidden "Skip to content" link is the first focusable element.

## Hero

The hero is a two-column splash inside a container capped at about 1180px with 16px side padding. The left column, at most about 580px wide, contains the three-line stacked headline described in §1 — fictional copy along the lines of a muted "Become a better designer", a huge "In five-minute", and a graphic third line reading "lessons" — followed by a one-sentence tagline in the humanist sans: an invitation to join 60,000-plus other readers of the free weekly email, with the reader count emphasised. Beneath the tagline sits the first signup form (see the next section). On desktop the headline is left-aligned with about 64px of space above it; on mobile everything centres, the headline drops to about 24px of top margin, and the graphic third line centres. The right column shows a placeholder mockup of an email issue — a tall, slightly angled rectangle suggesting a phone or email client filled with grey text lines and one accent block — and it is hidden entirely on small screens rather than stacked. There is no hero background image, gradient wash, or decorative shape; the flat charcoal and the type do all the work.

## Signup form

The same form appears three times: in the hero, again after the featured quotes and logo band, and once more in the closing section. Each instance is a grid with three fields — Email Address spanning the full width, then First Name and Last Name side by side — and a full-width submit button beneath, labelled with an invented imperative such as "Get the lessons". Fields are about 52–56px tall, dark inset wells with a muted border and 3px radius, 16–19px text, and floating labels: the placeholder-style label sits inside the field at rest, then shrinks to a 10px bold uppercase tag pinned to the top of the field once the field is focused or filled, while the input's top padding grows to make room. The submit button is about 56px tall, full width, square-cornered, in the orange-red gradient, with 20px condensed uppercase semibold white text; on hover the gradient deepens and a layered soft shadow appears. On submit with a valid email, replace the form contents with a short thank-you line; with an invalid email, show a brief inline error above the fields. The closing instance adds one reassurance line under the button in small muted text, along the lines of "No spam. Over 60,000 subscribed. Two-click unsubscribe."

## Featured endorsements

Below the hero, three large endorsements sit in a row on desktop (stacked on mobile), each at most about 350–400px wide, with about 64px of space beneath the row. Each endorsement is a serif quote at about 30px with a hanging opening quotation mark positioned just outside the text's left edge, followed by an attribution row: a square portrait placeholder about 64px wide, then the invented person's name in condensed uppercase with a dash before it, and their fictional affiliation beneath at 50% opacity. The quotes are short and punchy — one to six words of praise each, in the spirit of "Opened it instantly, again", "Dense, funny, genuinely useful", and "The rare newsletter I finish" — written fresh for invented people. On mobile the portrait sits absolutely at the left, the quote indents about 90px to clear it, and the attribution indents further, about 112px. There are no star ratings, logos, or card backgrounds in this section; the quotes float directly on the charcoal.

## Logo band

A full-bleed band in the darker `#202020` with about 48px of vertical padding (80px at the bottom on wide screens) and about 60–80px of margin below it. Inside the 1180px container, a centred small uppercase label reads "Read by pros at", followed by eight placeholder employer logos in a wrapping flex row: three per row on mobile, four per row on desktop, each cell about 80px tall on mobile and 120px on desktop, logos centred and scaled to about three-quarters size on small screens and full size on larger ones. The placeholders are generic wordmarks — invented company names in neutral grey lettering with simple geometric marks — standing in for the idea of famous employers without reproducing any real logo. Immediately after the band, centred, sits the second instance of the signup form at a comfortable reading width.

## Reader-quote wall

A section headed by a centred condensed-uppercase label along the lines of "Readers are saying", then a masonry wall of eleven quote tiles built with CSS columns: one column on mobile, two from roughly tablet width, three on desktop, with narrow 4–10px gutters and about 120–160px of space beneath the wall. Each tile is a flat `#2e2e2e` rectangle with square corners, about 24px of side padding, 30px top padding, and 12px bottom padding, kept intact across column breaks. Inside, the quote is serif at about 20–22px with the same hanging opening quotation mark, and one key phrase per quote is wrapped in the rotated orange-red highlight swipe — a solid accent block behind the words, tilted between about -6 and +4 degrees, alternating direction from tile to tile, with the text still white on top. Below each quote, a byline row pairs a 40px portrait placeholder with the reader's invented name in 16px condensed uppercase. The quotes vary in length from one line to five, mixing gratitude, humour, and specific praise for practical advice and writing style; write eleven fresh ones in that register, including one that mentions a cat and one from a long-time freelancer. Tiles have no hover effect, no shadow, and no link.

## Closing call to action

After the quote wall, a centred closing block repeats the pitch in one line — a heading at about 32–42px in the condensed uppercase sans, along the lines of "Become a better designer in five-minute lessons" — followed by the third instance of the signup form and the reassurance line about no spam, the subscriber count, and easy unsubscribing. This is the last content before the footer; there is no pricing, guarantee badge, or secondary offer.

## Footer

The footer is separated by a 5%-white hairline and centred as a whole, with the wordmark placeholder near the top. Below it, four link columns — "Courses", "Free Tools", "Blog", and "Other" — arranged as two columns on mobile and four on desktop, left-aligned within the container. Each column heading is 16px condensed uppercase at about 80% opacity with the short 20px-wide, 3px-tall skewed amber-to-orange gradient rule beneath it. Column links are 16px humanist sans at about 90% opacity with 6–8px of vertical padding, gaining an underline and full opacity on hover. The columns list the same fictional courses, tools, and blog categories named in the header, plus social links labelled "𝕏" and "LinkedIn" pointing at `.example` placeholders. A final copyright line at 13px and 80% opacity names an invented company, the current year, and a playful "Made in" city line with a weather emoji. Nothing in the footer is a form, and there is no back-to-top button.

## §8A Motion Table

Motion is limited to hover fills, one dropdown, and the floating form labels. Durations below are the measured values; anything not listed was not observed and should not be invented.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Hover / focus | Navigation link | Background fills with white at 10% opacity | 100ms | ease |
| Hover / focus-within | "Tools" dropdown panel | Visibility flips to visible after a short delay; no fade or slide | 0ms, 100ms delay | ease |
| Hover | Dropdown menu row | Background fills with white at 10% opacity | 200ms | ease |
| Hover | Dropdown row icon | Soft dark shadow appears around the icon | 100ms | ease-in-out |
| Hover / focus | Submit and header buttons | Gradient deepens; layered drop shadow appears | 100ms | ease |
| Focus / filled | Form input | Border and shadow transition as the field activates | 200ms | ease-out |
| Focus / filled | Floating field label | Label shrinks, rises to the top of the field, and changes colour | 200ms | ease-out |
| Page load | Hero and headline | No entrance animation recorded | not recorded | not recorded |
| Scroll | Sections and quote tiles | No scroll-triggered reveal recorded | not recorded | not recorded |
| Hover | Quote tiles, logos, portraits | No hover effect recorded | not recorded | not recorded |

Do not add a loading spinner, skeleton screen, or page-transition effect; the page is static apart from the interactions above.

## Responsive

The layout is built mobile-first with the main structural shifts at roughly 569px, 769px, 800px, and 1024px. Below about 569px: the navigation is a scrollable 42px strip, the hero centres with the smaller headline sizes, the email mockup is hidden, endorsements stack with indented quotes, logos sit three per row in 80px cells, the quote wall is a single column, and the footer is two columns. From about 769px the hero becomes two columns with the mockup visible and left-aligned type, endorsements form a row, and the quote wall gains its second column. From about 1024px the endorsements spread to three even columns, logos go four per row in 120px cells, the quote wall reaches three columns, and the footer becomes four columns. The content container never exceeds about 1180px and always keeps 16px of side padding. The full page is long — roughly 3,300px tall on a desktop viewport and 4,400px on a phone — because the quote wall stacks. Honest limits: intermediate widths between the named breakpoints, landscape phones, and very wide monitors were not separately verified, so interpolate sensibly using the same column counts and container cap rather than inventing new layouts. The first/last name fields stay side by side even on narrow screens; if they become unusably cramped below about 360px, stacking them is an acceptable deviation.

## What does not exist

There is no light mode or theme toggle, no search, no pricing or checkout, no course curriculum or lesson list, no author biography section, no sample-issue archive or preview reader, no comment section, no social feed embed, no video, no carousel, no accordion, no tabs, no modal or popup, no sticky header (the header scrolls away), no sticky call-to-action bar, no progress indicator, no cookie or consent banner, and no chat widget. The only interactive elements are the navigation links, the Tools dropdown, the three signup forms, and the footer links. If an element is not described in this specification, leave it out.

## Build

Build a single static page with semantic landmarks: a header with navigation, a main containing the hero, endorsements, logo band, quote wall, and closing sections, and a footer. Use CSS custom properties for the palette and the two gradients so the accent is defined once. Implement the quote wall with CSS columns and `break-inside: avoid` on tiles, the highlight swipe with a rotated pseudo-element behind an inline span, and the floating labels with a small script or pure CSS `:placeholder-shown` logic. The dropdown must open on hover and on keyboard focus-within, and close when focus leaves. All placeholder imagery should be inline SVG or CSS shapes so the page has no external dependencies. Keep the three form instances as one reusable component with unique field ids. Ensure visible focus outlines on links, buttons, and inputs, sufficient contrast for the muted text, and alt text or `aria-hidden` on decorative placeholders as appropriate.

## Verify

Check that the page is dark charcoal from top to bottom with white text and exactly one accent family; that the headline stacks three lines at clearly different scales with the third line as a graphic treatment; that the signup form appears exactly three times with floating labels and a full-width gradient button; that there are three large serif endorsements, eight placeholder logos under a "Read by pros at" label, and eleven quote tiles with rotated highlight swipes; that the footer has four columns with skewed gradient rules; and that hover states match the motion table's durations. Resize through phone, tablet, and desktop widths and confirm the column counts, the hidden mobile mockup, and the scrollable mobile nav. Finally, confirm every link points to a `.example` placeholder, no real names, quotes, logos, or brand words appear anywhere, and no banner, popup, or extra section has crept in.
