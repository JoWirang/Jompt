---
title: Tuckmark — Your Visual Bookmark Manager
sourceUrl: https://getcollect.io/
siteType: SaaS
author: tole
tags: bookmarks, open-source, landing-page, waitlist, illustration
---

# Tuckmark — Your Visual Bookmark Manager

## Role

You are a front-end developer and visual designer building a single-page marketing site for a fictional open-source web app that saves visual bookmarks: pictures, notes, links, and colour palettes. You care about bold display typography, large soft geometric illustration shapes, generous negative space, and a small set of precisely timed entrance animations. Everything on the page is invented for this build: the product name, the people, the copy, and the links.

## Goal

Build one long scrolling landing page that explains, in order, what the app saves, how it organises, who controls the hosting and storage, what values it stands for, how to self-host it, and how to join a launch notification list. The page should feel like a friendly illustrated product poster: a dark hero with oversized stacked headline lines and a pink pill call to action, then pale sections with small white cards, an interactive organising diagram, a two-column control section, a dark install panel, a second notification form, and a quiet footer. A visitor should understand the whole offer without ever leaving the page, and the only conversion action is entering an email address.

## Rules

- Build a single self-contained page; no routing, no real backend, no real accounts.
- Use only the fictional brand, people, and copy given in this specification. Do not add real company names, real social networks, real storage providers, or real people's names.
- Email fields are decorative front-end forms. On submit, prevent the default navigation, disable the field and button, and swap the button label to a thank-you message after a short pause; never send data anywhere.
- Every illustration is a labelled placeholder box or a simple inline geometric shape drawn with CSS or SVG. Do not hotlink external images and do not invent image URLs.
- Links that would leave the page point to placeholder addresses on a reserved example domain, for instance hello@tuckmark.example or https://tuckmark.example/press. Never use a real domain.
- Do not add a cookie banner, consent bar, newsletter modal, chat widget, pricing table, testimonial carousel, or navigation menu. None of those exist on this page.
- Motion must follow the motion table exactly. Where a duration is given in milliseconds, use that value; do not add extra looping, parallax, or scroll-jacking effects.
- Keep the page readable with animation disabled: no content may depend on an animation finishing in order to become visible in the final state.
- Respect reduced-motion preferences by removing the entrance travel while keeping the final layout identical.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum. Use exactly these values and no others as hex colours anywhere in the build:

- Ink near-black `#1d1f21` — hero and footer ground, dark input fields, primary text on pale sections.
- White `#fff` — hero text, card surfaces, button text, install panel button.
- Hot pink `#f72b86` — the primary pill button, its soft glow shadow, and link underline accents on hover.
- Periwinkle violet `#7b80de` — share-button hover ground, small card labels, arrow accents, and the version tag beside the logo.
- Soft rose `#f3a0a7` — the small uppercase section eyebrow labels and their short dash, plus the highlighted stroke in the organising diagram.
- Slate grey `#8598a5` — body copy on pale sections and input placeholder text.
- Muted footer grey `#656776` — footer text and the closing notification paragraph.

Supporting tints are described in words only: pale periwinkle washes behind the large illustration shapes, a very light blue-grey panel behind one control column, and a brighter pink for the primary button hover state. Derive those as translucent or lightened versions of the palette above rather than introducing new hex values.

Typography is described by character, not by named font files. Display headlines use a rounded, heavy, slightly condensed grotesque with tight, poster-like line spacing; it feels friendly and a little retro, never corporate. Body copy, buttons, eyebrows, and card labels use a clean geometric humanist sans with even stroke weight. Small menu descriptions use a plainer neutral sans at a smaller size. Headline sizes step up across breakpoints: the hero headline is about 40px on small screens, 60px from 600px wide, 70px from 1400px, and 80px from 1800px, with line height growing from 50px to 112px. Section titles are about 28px rising to 44px on wide screens. Body text is 16px with a relaxed 28px line height. Eyebrow labels are 13px uppercase, rising to 16px on wide screens. Buttons and card labels are 14px bold; footer and menu descriptions sit at 13–14px.

Corner radii are soft and consistent: cards and panels use a small 6px radius, the primary button is a full pill at 50px radius, the email input is a deeper pill at 60px radius, the install button is a 100px pill, and the eyebrow dash is a 2px rounded bar. Shadows are large, soft, and tinted: the pink button carries a wide pink glow, white cards float on a pale violet shadow, and the install screenshot placeholder casts a broad dark shadow.

## Header

The header sits over the dark hero ground, full width, with 30px padding on small screens, 30px vertical and 50px horizontal from 600px, and 50px vertical with 185px horizontal from 1200px. On the left is a wordmark placeholder about 110px wide: the word "Tuckmark" in the rounded display face, with a tiny periwinkle version tag reading "v0.9" sitting just above and to the right of the wordmark. On the right, vertically centred against the logo, is a share cluster: a small "Share it" label that only appears from 600px wide, followed by two circular outline buttons, each containing a simple white social glyph placeholder (a bird-like silhouette and a lowercase f-like silhouette drawn as generic shapes, labelled in accessible text as "Share on social" and "Share with friends"). The circles are transparent at rest with a thin pale outline; on hover the ground fills with periwinkle violet. There is no navigation menu, no search field, and no sign-in button in the header.

## Hero

The hero is the dark opening poster. Its ground is ink near-black, and behind the text a huge pale periwinkle geometric illustration sweeps in from the lower right: overlapping rounded blobs, circles, and a soft diagonal shape, drawn as layered placeholder shapes. A second, lighter under-shape sits offset behind it, wider than the viewport on small screens and settling to a fixed wide shape anchored toward the right on desktop. The illustration is decorative, sits behind the copy, and is cropped by the section edge so the page never scrolls sideways.

The headline is three stacked lines, each line clipped by an overflow-hidden mask so it can rise into place: "Your visual", "bookmark", "manager". The words are white, left aligned, and set in the rounded display face. On wide screens the hero text column is about 700px wide with a deep left inset of 180px; on small screens it simply pads 25px from each edge.

Under the headline, a short paragraph of at most about 400px width reads: "Our open-source web app helps you gather your inspiration and resources. Store your bookmarks where it fits you." Below that, a one-line prompt reads "Be notified of the launch by entering your email", followed by the notification form. The form pairs a dark pill email input with the hot pink pill button labelled "Notify me" and a small right-pointing arrow glyph inside the button. The input is 60px tall, ink-coloured against the slightly different dark ground, with 70px of left padding making room for a small envelope icon, a 60px radius, slate placeholder text reading "Email", and no visible border. On desktop the input and button sit side by side in a row up to about 530px wide; on small screens they stack with the button full width below. The pink button has generous horizontal padding, bold white 14–16px text, and a wide soft pink glow shadow; on hover its ground brightens and the arrow slides right while fading slightly.

## Save everything section

The first pale section introduces what can be saved. It opens with a soft rose eyebrow, a short 16px dash followed by the uppercase words "Don't lose anything", then the section title "Save all your inspiration", then a paragraph: "Inspiration comes in many ways and you like to save everything from the Internet. Tuckmark helps you keep your inspiration in the same place, from pictures to links, texts and colours."

Beside or below the text is a cluster of four small white cards, each 6px radius with a pale violet floating shadow, about 185px wide on desktop, 216px from 1400px, and 238px from 1800px; on small screens each card is about 65vw wide and the row scrolls horizontally with touch momentum. Every card has a 30px icon placeholder, a periwinkle label, and two or three lines of small grey description:

- "Picture" — "Save your favourite pictures from all over the web. Static images, or animated assets like loops and video."
- "Note" — "Write your next article idea, create a to-do list, or just take some notes. Notes use lightweight markup to create a powerful document."
- "Link" — "Save the address of your new favourite website."
- "Colour Palette" — "Add the latest colour of the year, or just create a new palette that you just found."

Behind the cards, faint outline versions of feed, site, link, colour, and text tiles peek out at offsets, suggesting a larger pile of saved things. On desktop the whole section is pushed toward the right half of the page with a large bottom margin, so the card cluster overlaps the space left by the hero illustration; on mobile it simply follows the hero with a slight negative top margin. The section fades in slowly on load on wide screens only, as listed in the motion table.

## Organise section

The second pale section explains tidying. Eyebrow: "Keep it clean". Title: "Organize your resources". Paragraph: "Use shelves to group your inspiration and tag your files to keep them nice and tidy. Always find what you are looking for."

The interactive centrepiece is a diagram-plus-menu pairing. On one side is a large soft illustration placeholder, wider than its column on small screens and absolutely positioned to the right on larger ones, showing stacked rounded tiles: an empty tile, a chat tile, a media-player tile, a notification tile, and a text tile, plus a small tag chip. On the other side is a vertical menu of three large text buttons, each with a bold 16px heading, a 13px grey description, and a small arrow glyph at the left:

- "Tag manager" — "Use tags to organise your inspiration"
- "Multiple selection" — "Rapidly deal with multiple files"
- "Shelves" — "Organise your files through shelves"

One menu item is active at a time. A pale highlight block sits behind the active item and glides vertically to the newly chosen item when another is clicked, while the diagram changes state to match: the relevant tile's outline stroke draws in soft rose and its opacity rises from muted to full, in the staggered timing given in the motion table. Inactive menu text is a translucent periwinkle; the active heading is ink. Menu buttons are left aligned, borderless, and transparent, about 400–436px wide, with generous left padding for the arrow. Clicking a menu item must never navigate; it only switches the diagram state and the highlight position.

## Control section

The third pale section is centred on wide screens. Eyebrow: "Our purpose". Title, on two lines: "Take control" / "over your interface". Paragraph, centred and capped near 600px: "We wanted our users to have total control over their Tuckmark. You will be able to choose where you want to host it and what storage you want to use."

Below is a two-column layout capped near 1140px. The left column holds two stacked blocks, each with a small icon, a bold block title, and a paragraph. The first block, "Interface", reads: "We let you decide how autonomous you want to be. You can simply log in here and use our domain, or use your own." Under it, a dotted list shows two options with tiny arrow markers: "Personal domain" and "tuckmark.example". The second block, "Storage", reads: "Create an account and plug Tuckmark into your storage solution. You will have a 50 MB limitation if you don't use any cloud service." Its dotted list shows three fictional options: "Cloud drive", "Own server", and "Object storage".

The right column is a very light blue-grey rounded panel, 6px radius, titled "Our values", containing three short value blocks, each a bold heading plus two lines of text: "Autonomous" — "Our objective is to build a solution that relies on nobody. You will own your bookmarks and your interface."; "Flexible" — "We wanted Tuckmark to be database free. You can move your files to another storage, change server, and still have everything tidy."; "Mobile" — "Our web app works on all different devices. You will have access to your inspiration whenever you want." On small screens the columns stack, the values panel keeping its pale ground and rounded corners.

## Install section

A dark panel returns for the self-hosting pitch, shaped by another large pale illustration sweep behind it. On desktop a wide screenshot placeholder of the app interface, labelled "App interface preview", sits centred above the panel content, about 1522px wide at full size with a broad dark shadow, and it slides gently as the page scrolls into it; it is hidden entirely below 1200px. The panel text is white and centred: a 16–20px title "Install Tuckmark on your server", a paragraph "Download and install an instance of Tuckmark on your personal server. Never lose your files again!", and, on desktop only, a white pill button about 234px wide with ink text reading "Download" and a small arrow. The button's shadow deepens on hover and its arrow nudges right. On small screens the button is not shown and the panel is simply title plus paragraph over the dark ground.

## Closing notification section

The final conversion block repeats the launch form in a calmer setting. A centred display-face title at 30px, rising to 54px on desktop, reads "Be notified". Under it, a centred muted paragraph capped near 410px: "Enter your email address to be notified of the launch". Then the same pill email input and pink "Notify me" button pairing as the hero, centred, with the same envelope icon, placeholder, glow, and hover behaviour. Submitting either form disables both forms' controls, shows the envelope icon as a success mark, and after a short pause replaces both button labels with "Thanks :)". If the address is empty or malformed, show a small error icon in place of the envelope and re-enable the controls; do not show a modal or an alert.

## Footer

The footer is quiet and small. On mobile it is a centred dark block with 100px top padding; on desktop it becomes transparent over the dark closing ground, left aligned with wide horizontal margins. It contains two column groups. The first is headed "Built by" and lists two fictional maker handles, "@mara-builds" and "@theo-draws", each a muted link that brightens to white on hover with its small glyph filling white. The second is headed "Follow us" and lists "Social" and "Code" links with the same hover treatment. A thin divider line separates the columns from a final small licence line reading "Released under an open licence. Made with care in a small studio." All footer links point to placeholder addresses on the reserved example domain. The wordmark placeholder appears once more, small, at the footer's edge.

## §8A Motion Table

Timings below are reconciled from rendered capture first, then measured stylesheet values. Entrance animations run once on load; hover and click transitions are reversible. The signature easing for entrances is a fast-out, long-settle curve, cubic-bezier(0, 0.69, 0.19, 1).

| Trigger | Element | Effect | Duration | Easing / notes |
| --- | --- | --- | --- | --- |
| Page load | Hero headline line 1 | Rises 110px into its clipped mask | 1500 ms | cubic-bezier(0, 0.69, 0.19, 1); holds at offset for the first 55% |
| Page load | Hero headline line 2 | Rises 110px into its clipped mask | 1800 ms | Same curve and hold |
| Page load | Hero headline line 3 | Rises 110px into its clipped mask | 2000 ms | Same curve and hold |
| Page load | Hero subtitle paragraph | Fades in while rising 70px | 1850 ms | Same curve; transparent for the first 55% |
| Page load | Hero form prompt line | Fades in while rising 70px | 1900 ms | Same curve |
| Page load | Hero notification form | Fades in while rising 70px | 1900 ms | Same curve |
| Page load | Hero under-shape illustration | Slides in from lower-left offset, fading in | 1200 ms | Same curve; transparent until 45%, fully opaque by 90% |
| Page load, wide screens only | Save-everything section | Whole section fades from transparent to opaque | 2500 ms | Default easing; transparent for the first 50%; not applied on small screens |
| Hover | Share circle buttons | Ground fills periwinkle violet | 300 ms | Background colour transition |
| Hover | Pink pill button | Ground brightens and glow shadow strengthens | 150 ms | Background colour and shadow transition |
| Hover | Pink button arrow | Slides right and fades to 60% opacity | 350 ms | cubic-bezier(0, 0.69, 0.19, 1) on position and opacity |
| Hover | Organise menu arrow spike | Fill turns periwinkle violet | 200 ms | Fill transition |
| Click | Organise menu highlight block | Glides vertically to the chosen item | 150 ms | Top and bottom transition |
| Click | Organise menu item text | Colour shifts between muted and active | 200 ms | Colour transition |
| Click | Diagram tile highlight (player, notification, chat states) | Rose stroke draws in and tile opacity rises from 40% to full | 750 ms | Staggered keyframes per state; stroke width grows to 4px |
| Scroll into view | Install screenshot placeholder | Image top margin eases from offset to rest | 500 ms | Margin transition, desktop only |
| Hover | Install white pill button | Shadow deepens | 350 ms | Shadow transition |
| Hover | Install button arrow | Slides right | 350 ms | cubic-bezier(0, 0.69, 0.19, 1) |
| Hover | Footer links and glyphs | Text and glyph fill brighten to white | 150 ms | Colour and fill transition |
| Submit success | Pink button label | Label colour fades out and back as the thank-you text swaps in | 1000 ms | Colour keyframes, transparent at midpoint; label swap after 500 ms |
| Focus / blur with text | Email input | Border and label state change for the filled field | 150 ms | Border colour transition |

Not recorded: any animation inside the illustration artwork itself, any motion on the values panel or control blocks, and any exit animation when leaving the page. Do not invent timings for those; keep them static. Interrupted hover reversals that produce fractional durations are capture artifacts, not design values, and must not be reproduced.

## Responsive

Breakpoints are min-width steps at 600px, 750px, 900px, 1200px, 1400px, and 1800px. Below 600px everything stacks in one column with 20–25px side padding: the share label hides, the hero illustration is oversized and cropped, the save-everything cards form a horizontally scrolling row of 65vw cards, the organise diagram sits above its menu, the control columns stack, the install screenshot and download button disappear, and the footer centres on a dark block. From 600px, header and section padding widen to 50px and the share label appears. From 750–900px the organise diagram moves beside its menu and the control section centres its heading. From 1200px the layout becomes the full desktop composition: deep 180px hero inset, absolutely positioned card cluster and diagram, two-column control area, visible install screenshot and button, transparent left-aligned footer, and the slow section fade-in. From 1400px and 1800px, type sizes, card widths, and side margins keep growing so the composition stays airy on very wide monitors rather than stretching text lines.

Both a desktop viewport (1440×900) and a mobile viewport (390×844) were captured for this specification, and the entrance timings above were confirmed in the desktop capture; the mobile capture confirmed the hover and tap transitions but the hero entrance had already finished before sampling, so mobile entrance timing is taken from the shared stylesheet values rather than observed directly. Intermediate widths between those two viewports were not individually captured; follow the breakpoint rules above and keep every section free of horizontal scrolling at all widths.

## What does not exist

There is no top navigation menu, no pricing section, no feature comparison table, no testimonial or logo wall, no blog, no FAQ accordion, no search, no sign-in or sign-up page, no dashboard preview beyond the single labelled screenshot placeholder, no video, no carousel, no modal, no toast system, no cookie or consent banner, and no back-to-top button. The only interactive elements are the two email forms, the three organise menu buttons, the share circles, the install download button on desktop, and the footer links. Do not add any of the missing pieces, even as decoration.

## Build

Build the page as semantic HTML with one stylesheet and a small script. Use a header, a main element containing hero, save-everything, organise, control, install, and closing sections in that order, and a footer. Draw illustration shapes as inline SVG or CSS shapes with the palette tints described in words; label every placeholder region with accessible text such as "Illustration placeholder: stacked saved tiles". Implement the organise menu with three real buttons that move the highlight block, toggle the active class, and switch the diagram state attribute; implement both email forms with one shared submit handler that validates non-empty input, disables controls, swaps icons, and updates both button labels. Entrance animations are pure CSS keyframes with the durations and curve from the motion table; the scroll-triggered install image uses a class toggled when the section approaches the viewport. Keep all copy exactly as written in this specification, keep hex colours limited to the seven listed values, and keep every external-looking link on the reserved example domain.

## Verify

Check the finished page against this list before calling it done. The headline rises line by line with staggered 1500, 1800, and 2000 ms timings and never overlaps the form. The subtitle, prompt, and form fade-rise at 1850–1900 ms. The under-shape slides in over 1200 ms without causing horizontal scroll. On a wide screen the save-everything section fades in over 2500 ms; on a narrow screen it is simply present. Hovering share circles, pink buttons, menu arrows, install button, and footer links produces exactly the transitions in the table and nothing else moves. Clicking each organise menu item glides the highlight in 150 ms and redraws the diagram stroke over 750 ms. Submitting an empty email shows the error icon and keeps the form usable; submitting a valid-looking address disables both forms and swaps both labels to the thank-you text. At 390px wide nothing overlaps, the card row scrolls sideways by touch, and the install screenshot is absent; at 1440px wide the hero inset, card cluster, diagram, and footer match the desktop composition. Finally, search the build output: no real brand or provider names, no real domains, no more than seven distinct hex colours, and no consent banner markup anywhere.
