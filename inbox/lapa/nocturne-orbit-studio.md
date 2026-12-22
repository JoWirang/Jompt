---
title: Nocturne Orbit — Design Studio for New Frontiers
sourceUrl: https://www.syncrely.com/
siteType: Agency & Studio
author: tole
tags: design-studio, dark-theme, branding, motion, portfolio
---

# Nocturne Orbit — Design Studio for New Frontiers

## Role

You are a front-end developer and visual designer building a single-page marketing site for Nocturne Orbit, a fictional two-person design studio that shapes brands, websites, and products for early-stage technology companies. The page is dark, cinematic, and confident: near-black plum-tinted grounds, oversized white grotesque headlines, a lavender accent paired with a sharp lime highlight, large rounded media panels, a slow horizontal project marquee, numbered process steps, an expandable-feeling capabilities list, three large selected-work case panels, a short studio-duo introduction, and two pricing cards above a generous footer. Everything on the page exists to move a founder toward one action — booking an introductory call — while proving, through scale and motion, that the studio's taste is the product.

## Goal

Recreate the structure, pacing, and interaction model of a premium design-studio homepage: a floating pill navigation, a full-viewport hero with a staggered entrance, a projects-at-a-glance marquee, a featured-by strip, a three-step process, five capability disciplines, three selected projects, a two-person team introduction, project-versus-subscription pricing, and a footer with social links and a working-worldwide line. All brand names, people, projects, clients, places, prices, and copy in this specification are invented placeholders; keep their shape and relative magnitudes, but never present them as real. The finished page should feel like a studio that works with a small number of ambitious clients at a time and is currently fully booked.

## Rules

- One page only. In-page anchor links scroll to sections; there is no routing, account area, checkout, or search, even where a "Client Login" label appears as a plain placeholder link.
- All links and contact addresses use the `.example` suffix, for example `hello@nocturne-orbit.example` and `https://nocturne-orbit.example/work`. Never link to a real service, social network, or booking tool.
- Media are labelled placeholder boxes with descriptive captions and fixed aspect ratios, not hot-linked photographs or videos. Where a panel implies motion, describe the implied loop in the caption and keep the box itself still unless the motion table says otherwise.
- Do not add a consent banner, newsletter modal, chat widget, paywall, preloader, or entry gate. None of these belong on the page.
- Keep the visual language dark and restrained: plum-black grounds, white type, one lavender accent, one lime highlight used sparingly, hairline borders at low opacity, and large corner radii on media. No decorative gradients except a soft radial glow behind the hero headline and gentle fades at marquee edges.
- Respect reduced-motion preferences: remove entrance, marquee, and hover transitions entirely under that setting and show every element in its final state.
- Text must remain readable with motion disabled and with placeholder boxes unfilled; no meaning may live only inside a media panel.
- Buttons and links are real interactive elements with visible focus rings in the lavender accent; hover states never move layout.

## Replica Specification

## §1 Palette and type

Use exactly these measured colours and no others:

- Deepest page ground, a plum-tinted near-black: `#0b070b`
- Raised panel and navigation ground, one step lighter: `#110e11`
- Card surface inside sections: `#0e0e0e`
- Primary text, headlines, and filled light buttons: `#ffffff`
- Muted body copy, captions, and secondary labels: `#b1b1b1`
- Lavender accent for links, focus rings, numerals, and glows: `#b0a3ff`
- Lime highlight for availability badges, small markers, and one call-to-action detail: `#d2ff85`

Type is a clean neutral grotesque sans with tight letter spacing on display sizes and a comfortable 1.5 line height on body copy. The hero headline is very large — roughly 90px to 120px on wide screens, stepping down through about 70px on tablet widths to near 40px on phones — set in a medium weight with a line height close to 1.02 so the three lines stack like a poster. Section headings run from about 60px down to 36px. Capability and project titles sit near 36px to 48px. Body copy is 16px to 20px, lead paragraphs 20px to 22px, small labels and navigation links 14px to 16px, and fine print 12px to 14px. Eyebrow labels are uppercase or small-caps in effect, letter-spaced, and muted or lavender. Corner radii are generous: about 20px on media panels, pricing cards, and capability rows; fully round pills on the navigation bar, buttons, badges, and tag chips; small radii only on focus outlines. Borders are hairlines in white at low opacity rather than a separate grey.

## Floating pill navigation

A fixed navigation floats near the top of the viewport, inset from both edges, shaped as a long rounded pill on the raised panel colour with a hairline border and a soft shadow. On the left sits a compact wordmark placeholder box beside the studio name in white. The centre holds five text links — Process, Capabilities, Work, About, Pricing — plus a muted FAQs link, all in 14px to 16px white or muted text that brightens on hover. On the right, a quiet "Login" text link precedes a filled white pill button labelled "Book a Call" with dark text; a small sparkle glyph may precede the label inside the button. The bar enters on load by fading in while settling down from a slight upward offset, as recorded in the motion table. On narrow screens the centre links collapse behind a single menu button on the right; tapping it opens a dark drop-down panel under the pill listing the same links stacked full-width, with the booking button repeated at the bottom. The navigation never overlaps section headings when anchor links are used; give each section enough top scroll margin to clear the floating bar.

## Hero

The hero fills the first viewport on the deepest ground, with a soft lavender radial glow centred behind the headline and a faint oversized media panel or abstract shape placeholder occupying the lower portion. At the top of the content column, a small pill badge with a lime dot reads "Booking new projects for next quarter" or, in the fully booked state, "Currently fully booked — join the waitlist". Below it, the headline spans three lines at display size: "Design Studio Shaping" / "Decentralised Tech," / "Platforms & AI Horizons", with one word or phrase optionally tinted lavender. A lead paragraph of two lines in muted 20px type follows: the studio creates striking visuals, brands, websites, and products that help startups and innovative companies gain more exposure. Two actions sit beneath: a filled white pill button labelled "Get Started" and a quieter outlined pill labelled "Book Intro Call" with a sparkle glyph. A large rounded media placeholder box, roughly 16:9, anchors the bottom of the hero, captioned as an abstract three-dimensional brand film still; it rises and fades in last during the entrance sequence. The whole hero content is centre-aligned on wide screens and left-aligned or centre-aligned consistently on phones — pick one alignment and hold it through the section.

## Projects at a glance marquee

Directly under the hero, a section header row pairs the heading "Projects at a Glance" with a right-aligned muted line, "Can't get enough? Get ready to see more", and a small arrow glyph. Beneath it, a horizontal marquee of project thumbnail placeholder boxes scrolls continuously and seamlessly: each tile is a rounded rectangle, roughly 4:3, with a caption naming a fictional project and its disciplines, for example "Halcyon Ledger — Branding, CGI, Web Design". The track loops without a visible seam, fades at both edges into the page ground, and pauses or stills under reduced-motion preferences. Tiles are duplicated in the markup only as needed for the loop and the duplicates are hidden from assistive technology. The marquee speed differs by viewport width — slower and longer on desktop, faster on mobile — matching the measured loop durations in the motion table; implement it as a single linear infinite translation of the track.

## Featured-by strip

A quiet strip follows, introduced by the muted line "Our work has been featured by:" and a row of six fictional publication or platform wordmark placeholder boxes in muted grey, evenly spaced, wrapping to two rows on narrow screens. The wordmarks are flat and monochrome, never coloured, and carry no links. Generous vertical padding separates this strip from the marquee above and the process section below, so it reads as a breath rather than a banner.

## Process

The process section opens with a large two-part heading: "The world moves fast, we keep pace." followed, in muted or lavender type, by "Cut through the noise with our process." Below, three numbered steps sit in a row on wide screens and stack on narrow ones, each step a card on the card surface with a 20px radius, a hairline border, a large lavender numeral — 01, 02, 03 — a title, and two or three lines of muted body copy. Step one, "Book a Call", invites the visitor to choose a date and time for a discovery session to define objectives, timeline, and budget. Step two, "Receive a Proposal", promises a bespoke proposal with deliverables, roadmap, and a quote within one to two business days. Step three, "Kickoff the Project", describes signing the contract, sending the deposit, and being invited to a design review meeting within five to seven business days. Cards reveal with the shared spring-like rise recorded in the motion table as they enter the viewport, staggered slightly left to right.

## Capabilities

The capabilities section heading reads "Comprehensive ∞ Design Capabilities", keeping the infinity glyph as a typographic flourish, followed by a lead paragraph explaining that the studio crafts bold visuals, distinctive brand identities, innovative products, and immersive websites, whether the client wants to elevate a visual language, build a minimum viable product, or explore a new idea. Five discipline rows follow, each a wide rounded panel separated by hairlines, with a large title on the left and a dot-separated list of services on the right in muted type. "Branding" lists art direction, logo design, visual identity, brand style guide, two- and three-dimensional motion design, and collateral design. "3D & CGI" lists three-dimensional visual design, product visualisation, packaging visualisation, and motion design. "Website" lists landing page design, web design, interaction design, motion design, and no-code development. "Product" lists app design, mobile app design, prototyping, interaction design, and motion design. "Marketing" lists motion graphics, social media graphics, digital ads, pitch decks, marketing materials, email templates, slide decks, and infographics. On hover, a row's ground lightens slightly and its title shifts toward lavender; rows stack title-above-list on narrow screens. A sparkle glyph and the line "Selected Projects" close the section as a transition into the work below.

## Selected projects

Three large case panels present the selected work, each a full-width rounded media placeholder box, roughly 16:10, with a caption block beneath or overlaid at the lower left: project name in large white type and a muted discipline line. The first, "Halcyon Ledger", is a payments brand shown across branding, CGI, three-dimensional motion, and web design, its placeholder captioned as a chrome card render on a plum ground. The second, "Orbifold", is a governance platform with the same discipline mix, captioned as an abstract orbiting interface visual. The third, "Nimbus Vault", covers CGI, landing page design, and social media graphics, captioned as a soft cloud-form product render. Panels reveal on scroll with the shared spring-like motion, and on hover the media box scales its inner placeholder very slightly while a small "View case" pill appears; the pill is a placeholder link using the `.example` suffix. Spacing between panels is large and even, so each project feels like its own chapter.

## Studio duo

The about section opens with a parenthetical eyebrow, "( Who stands behind your designs? )", in muted type, then the heading "Design driven power duo with over 20 years of combined experience". Two portrait placeholder boxes sit side by side, each captioned with a fictional name and role: "Mara Venn — Design Director, Web and UI/UX Digital Designer" and "Tomas Ilves — Art Director, Multidisciplinary Visual & Brand Designer, 3D Artist". Below, two paragraphs of body copy explain that the pair have always been passionate about learning new things and keeping up with cutting-edge technology and design trends, that partnering with them grants effortless access to diverse design services and an unmatched standard of quality, and that they have helped create brand identities, products, and websites for numerous startups around the globe, collaborating with well-known companies in fictionalised form — a search giant, a collectibles studio, a staking platform, a beauty retailer, and a toy maker, described generically rather than named. Portraits stack on narrow screens with captions kept attached to their images.

## Pricing

The pricing section heading is simply "Pricing", followed by a muted lead line explaining that to deliver top-tier quality on time, the studio works with a limited number of clients. Two cards sit side by side on wide screens and stack on narrow ones, each on the card surface with a 20px radius, hairline border, and generous padding. The first card, "Design Project", suits entrepreneurs seeking a cohesive approach across branding, web design, app, three-dimensional, and motion projects; its price line reads "Custom", with notes on a flexible payment schedule and a fifty percent down-payment, and a lime "Fully Booked" badge. Its feature list covers a bespoke project proposal, fixed scope of work, a project timeline delivered in milestones, weekly design syncs, project management via chat and boards, and inviting the client's team to collaborate. The second card, "Design Subscription", is presented as a straightforward solution for growing companies wanting ongoing design support and seamless integration; its price line reads a fictional "$8,400/m", paid monthly, pause or cancel anytime, also carrying a "Fully Booked" badge. Its list covers one request at a time, unlimited design requests, unlimited revisions, unlimited products and brands, average two-to-three business day delivery, management via chat and boards, inviting the team to submit requests, and pausing or cancelling anytime. Each card ends with a full-width pill button — filled white on one card, outlined on the other — labelled "Book a Call" or "Join the Waitlist", pointing to an `.example` address. Feature list items use small lavender or lime check markers.

## Footer

The footer sits on the deepest ground with a hairline top border. Its upper area pairs a large closing line — "Working ✲ worldwide. Based in Port Sable." — with columns of links: Approach, Capabilities, Work, Pricing, Client Login, and Contact, plus Terms & Conditions and Privacy Policy in smaller muted type. A social row lists four placeholder text links separated by vertical bars — for example "Microblog | Photo Feed | Portfolio Feed | Professional Network" — all pointing to `.example` addresses. The bottom bar carries a muted copyright line for the fictional studio and a small "Back to top" link. Footer links brighten on hover with the same gentle timing as navigation links; no newsletter form, chat bubble, or badge row appears anywhere in the footer.

## §8A Motion Table

Rendered capture evidence covers both the desktop viewport (1440×900) and the mobile viewport (390×844); both passes completed and produced genuine started animation events. One zero-duration no-op event on desktop was excluded from the genuine count. No consent, loader, preloader, spinner, skeleton, or progress artifacts were observed or counted. Durations and delays are milliseconds. Entrance elements begin from near-zero opacity with a vertical offset — the navigation from about −20px, hero text from about 80px — under a slight perspective, and settle into place.

| Trigger | Element | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- |
| Page load, after 1400 delay | Floating pill navigation | Fade in and settle down from a −20px offset | 500 | cubic-bezier(0.44, 0, 0.56, 1) | Rendered, both viewports |
| Page load, after 200 delay | Hero headline block | Fade in and rise from an 80px offset | 1200 | cubic-bezier(0.44, 0, 0.56, 1) | Rendered, both viewports |
| Page load, after 600 delay | Hero lead paragraph and actions | Fade in and rise into place | 800 | cubic-bezier(0.44, 0, 0.56, 1) | Rendered, both viewports |
| Page load, after 1400 delay | Hero media panel | Fade in and rise into place | 1700 | cubic-bezier(0.44, 0, 0.56, 1) | Rendered, both viewports |
| Continuous loop, desktop | Projects-at-a-glance marquee track | Seamless horizontal translation, infinite iterations | 52040 | linear | Rendered, desktop |
| Continuous loop, mobile | Projects-at-a-glance marquee track | Seamless horizontal translation, infinite iterations | 21620 | linear | Rendered, mobile |
| Scroll into view and hover, desktop | Section cards, rows, and panels | Spring-like rise and settle, sampled easing curve | 650 | spring-sampled linear() curve | Rendered, desktop |
| Hover | Navigation, footer, and capability rows | Colour and ground brighten | not recorded | not recorded | Observed behaviour only |
| Menu button tap, narrow screens | Mobile menu panel | Shows and hides | not recorded | not recorded | State change only |
| Reduced-motion preference | Entrances, marquee, hover transitions | Removed entirely; final states shown | 0 | none | Required behaviour |

The desktop pass recorded several hundred genuine started events, dominated by the 650ms spring-like reveal applied across many section elements during scrolling and hovering; the mobile pass recorded the entrance sequence and marquee without the desktop hover-driven reveals. No other looping keyframe animations, parallax layers, or scroll-scrubbed sequences were observed.

## Responsive

Both a desktop viewport (1440×900) and a mobile viewport (390×844) were captured, so responsive behaviour below is grounded in those two widths plus the measured breakpoint bands: up to about 810px, 810px to 1200px, 1200px to 1512px, 1512px to 1800px, and above 1800px. Display type steps down across these bands — the hero headline from its largest sizes through roughly 90px and 70px to about 40px on phones, section headings similarly — rather than scaling fluidly without limit. The floating navigation collapses to a menu button on narrow screens. Process cards, pricing cards, and duo portraits move from rows to a single stacked column; capability rows stack title above service list; the featured-by wordmarks wrap; the marquee keeps looping with its shorter mobile duration. Media panels keep their aspect ratios and 20px radii at every width, and page margins narrow on phones while section spacing stays generous. Widths between the two captured viewports, and very wide screens above 1800px, follow the breakpoint bands but were not individually captured, so treat exact intermediate layouts as interpolation rather than observation.

## What does not exist

There is no consent banner, no newsletter signup, no chat widget, no preloader or entry gate, no search, no blog or article index, no individual case-study pages, no real booking calendar, no account dashboard behind the login label, no pricing calculator, no testimonial carousel, no logo links to real publications, and no social embeds. The FAQ label in the navigation is an anchor placeholder only; no accordion of questions is part of this page. Nothing autoplays with sound, and no element requires interaction before the hero content is readable.

## Build

Build one self-contained page with semantic landmarks: a header containing the floating navigation, a main element with one section per part above in order — hero, marquee, featured-by, process, capabilities, selected projects, duo, pricing — and a footer. Use the palette and type scale from §1 exactly, placeholder boxes with captions and fixed aspect ratios for all media, and `.example` addresses for every link and email. Implement the entrance sequence with the delays, durations, offsets, and easing in the motion table, triggering once on load; implement scroll reveals with an intersection observer applying the 650ms spring-like rise once per element; implement the marquee as a duplicated track translating linearly and infinitely with the desktop and mobile loop durations. Anchor links scroll smoothly to their sections with scroll margin clearing the floating navigation. Under reduced-motion preferences, disable all of the above motion and present final states immediately. Keep the page usable with scripting disabled: content visible, marquee tiles readable as a static row, and the mobile menu links reachable.

## Verify

Check that the page contains exactly the sections specified, in order, with no consent banner, modal, or extra widgets; that only the seven palette colours appear; that every link and email uses the `.example` suffix; that the navigation, hero headline, lead, and media panel enter with the recorded delays and durations; that the marquee loops seamlessly at the desktop and mobile durations and stills under reduced motion; that process, capability, project, duo, and pricing content matches the fictional names, figures, and lists given; that both pricing cards show the fully booked state; that layout holds at 1440×900 and 390×844 without overlap or horizontal scrolling; and that keyboard focus is visible on every interactive element.
