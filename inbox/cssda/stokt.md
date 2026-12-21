---
title: Fervor Studio
sourceUrl: https://wearestokt.com/
siteType: Agency & Studio
author: agot
tags: motion design, dark studio, orange accent, marquee, video cards
---

# Fervor Studio

## Role

You are a senior front-end engineer and motion designer building a single-page homepage for a fictional creative and motion design studio. Reproduce the layout, section order, and measured motion character specified below as closely as possible, using entirely fictional brand, projects, people, testimonials, awards, and contact details. The page is dark, loud, and kinetic: near-black fields, warm cream type, a hot orange accent, oversized condensed-feeling headlines, looping video cards, tickers, and springy micro-interactions on almost every control.

## Goal

Build one long homepage in this order: fixed-feeling top navigation, a hero with a giant three-line headline and a video stack, a repeating marquee band, featured work with five large project cards, a services section with five expandable rows, an about section with statistics and a founder profile, a toolbox logo strip, a testimonial wall, an awards list, a huge closing call to action, and a footer. Motion is the product being sold, so every entrance, hover, and scroll behaviour must use the measured durations, delays, easings, and spring parameters in the motion table. Smooth scrolling with a lerp-based scroller is part of the feel.

## Rules

- Use only fictional content. The studio is Fervor Studio; every project, client, founder, testimonial author, and award entry is invented. Do not use any real company, person, place, or award-body name.
- No currency symbols and no prices. If an amount is ever needed, spell it out in words.
- Contact details are fictional: write to hello@fervorstudio.example for new projects, keeping that address mid-sentence exactly as shown here.
- Project media are looping muted video placeholders or labelled still placeholders. Never use photographs of real people; the founder portrait is a labelled placeholder panel.
- Buttons use a rolling-text hover: the label repeats three times in a clipped column and rolls upward on hover. Apply this to navigation links and calls to action.
- Honour prefers-reduced-motion by disabling the marquee, video autoplay, smooth scrolling, and entrance offsets, showing final states immediately, even though the reference build ships no reduced-motion stylesheet rules.
- Do not add pricing, a blog index, a contact form on this page, or a light theme. The page is one dark scroll with anchor navigation.

# Replica Specification

## §1 Palette and type

Measured design tokens, use these hex values exactly:

- Ink background: #0a0a0a, with pure black #000000 panels and raised surfaces #171717 and #262626.
- Warm paper: #f5f0e9 for light bands and primary text on dark, cream #ede7df for secondary surfaces, off-white #fafafa and #f5f5f5, hairline greys #e5e5e5 and #d4d4d4.
- Hot orange accent: #ff4d1d, with a lighter orange #ff6a37 for gradients and glows, and a deep red-orange scale #f02806, #c71907, #9e160e, #3e0a00 for the orange gradient band.
- Muted text greys: #a3a3a3, #737373, #525252, #404040.
- Warm neutrals for secondary bands: #fdfcfa, #ded7c5, #d1ccb9, #c3bead, #b2ae9e, #a4a191.
- Orange tints for chips and highlights: #fff3ed, #ffe5d4, #ffc6a8, #ff9e70.

Typography: display and body text use a neo-grotesque sans in the PP Neue Montreal family, regular and medium, with Inter as the supporting sans for interface text. Labels, eyebrows, statistics captions, and footer meta use a mono face in the PP Supply Mono family, with Noto Sans Mono as fallback. Measured sizes: hero headline up to 150px at line-height one hundred percent with letter-spacing -0.02em, section headlines 60px and 44px, sub-headlines 34px, body 14px to 16px, small labels 12px, micro labels 10px and 8px uppercase mono. Paragraph spacing in rich text is 20px. Headline words in the hero are letter-spaced apart as separate characters, and several headings mix uppercase display lines with a lowercase italic-feeling line for contrast. Border radii are small and consistent: 8px on media cards, 10px to 12px on panels and chips, full pill on buttons and tags. The overall grid is generous with side padding, full-bleed dark bands, and content capped near the viewport edges rather than a narrow column.

## §2 Navigation

The top bar sits over the hero, dark and transparent at rest. Left: the Fervor Studio wordmark with a small orange square mark. Centre or right: three rolling-text links, Work, Services, and About Us, anchoring to the featured work, services, and about sections, plus a language selector showing EN with a small globe or caret affordance. Far right: a pill call to action labelled Reach out, orange background #ff4d1d with dark text, or cream with dark text depending on band contrast, rolling-text hover, and a small arrow glyph. Each rolling label is three stacked copies of the same word inside an overflow-hidden mask one line tall; on hover the column translates up by one line, then the second line, over 400ms with a spring of bounce 0.2 and duration 400ms, so the word appears to roll through itself. On mobile the links collapse behind a compact menu button; the bar height shrinks, the wordmark and Reach out pill remain visible, and the hero headline renders near 35px at a 390px viewport with no horizontal overflow.

## §3 Hero

The hero fills the first viewport on ink #0a0a0a. Small mono details frame the composition: an established line reading est. in 2019 at one corner, a parenthesised studio line reading ( WE ARE FERVOR ) near the headline, and a Scroll for more cue with a down arrow at the bottom. The headline is three stacked lines of spaced capitals: MOVING, BRANDS, FORWARD, set at up to 150px, line-height one, letter-spacing -0.02em, warm paper #f5f0e9, with one word or an asterisk-like accent picked out in orange. Under it, a supporting sentence at 16px to 19px: Fervor builds motion-driven brand systems, unifying branding, web, and motion into a single evolving execution. Two calls to action follow: a primary orange pill View Projects anchoring to featured work, and a secondary outlined pill Reach out. Both use the rolling-text hover and a press state that scales to 0.97 on tap with a stiff spring.

A video stack anchors the hero composition: two or three overlapping rounded rectangles at 8px radius showing looping, muted, inline video placeholders with poster frames, object-fit contain, slight rotation offsets, and a soft orange glow behind them. The stack cards transition transform, opacity, width, and height over 450ms ease when the stack rearranges on hover or on a timer, and a full-bleed overlay layer fades opacity over 300ms ease. Entrance choreography is staggered and long: hero elements arrive with tweens of 975ms to 1200ms on cubic-bezier(0.16, 1, 0.3, 1), delays stepping through 120ms, 510ms, 690ms, 810ms, and 960ms, from opacity near zero and a vertical offset around 22px or more, settling without bounce. One ambient element runs a 10000ms linear cycle, and a background accent completes a 1950ms cubic-bezier(0.16, 1, 0.3, 1) entrance. A 500ms cubic-bezier(0.22, 1, 0.36, 1) tween with 100ms delay handles a secondary hero element. Keep these values; the slow, expensive ease is the signature.

## §4 Marquee band

Directly under the hero, a full-bleed marquee band repeats the phrase ( Moving Forward TOGETHER ) in large display type with orange parentheses or separators, scrolling horizontally in a seamless loop. The band may invert to orange #ff4d1d with dark text or stay ink with cream text and an orange rule above and below; keep the contrast loud either way. The loop is linear, constant speed, duplicated content translating minus fifty percent, pausing on hover is optional but the reference feel is continuous. Under reduced motion the band is static and shows one full phrase. A second smaller ticker of client names appears later in the page near the featured work, using the same linear loop at a slower speed with mono uppercase names separated by orange dots.

## §5 Featured work

The section opens with a mono eyebrow ( Featured work ), a 60px headline reading Good things in motion, and a See all work rolling-text link at the right. Five fictional project cards follow in a staggered editorial grid: alternating wide and narrower cards, generous gaps, each card a link. Invent five projects with invented names and disciplines, for example a fintech rebrand, a social events platform, a hospitality group identity, a beverage label system, and a media agency site, labelled with service lines such as Web Design and Development, Brand Identity and Web Design, or Motion Systems. Each card media area is a rounded 8px video or still placeholder, aspect ratios near square or four by three, with a poster frame and looping muted motion on hover or in view. Below the media, the project title at 24px to 34px and its service line in mono uppercase grey sit on one row with an arrow that slides diagonally on hover. Card hover: media scales to about 1.04 inside its clipped frame, an orange tag chip fades in, and the title shifts a few pixels, all on springs of stiffness 400, damping 30, mass 1, or 400ms bounce 0.2 springs for smaller elements. A closing line under the grid reads Featured projects coming soon in muted type, or a sixth teaser card with a blurred placeholder. Cards enter on scroll with while-in-view tweens: opacity from 0.001 and translateY(-22px) or a positive offset, 600ms cubic-bezier(0.22, 1, 0.36, 1) with delays near 80ms, staggering by roughly 10ms to 20ms per element in the small-element system described in the motion table.

## §6 Services

The services section carries a mono eyebrow ( Services and Expertise ), a 60px headline Digital Design Powerhouse, and an introductory paragraph explaining that over the last decade the studio refined digital design skills always driven by the purpose of motion. Below, five service rows stack as an accordion-like list with hairline dividers: Brand Identity, Web Design and Development, Motion Systems, Branding and Product Design, Web Development. Each row shows a mono index number, the service name at 34px to 44px, and a plus or arrow affordance at the right. A repeating tag ticker of the service names runs above or between rows in mono uppercase. Expanding a row reveals a description paragraph set with wide letter spacing on key phrases, plus a row of capability chips such as Identity Branding, UX Design and Research, UI Design, UX Copywriting, Art Direction, Creative Direction, and Interactive Design, and a Learn More rolling link. Only one row is open at a time; the first row starts open. Row expansion animates height and opacity with a spring of stiffness 500, damping 60, mass 1 for the panel and 400ms bounce 0.2 springs for the chips staggering in with delays stepping 10ms, 20ms, 30ms and so on up to about 210ms. Hovering a closed row slides its title right by about 12px and turns the index orange over 200ms cubic-bezier(0.27, 0, 0.51, 1). Write a distinct two-sentence fictional description for each of the five services.

## §7 About, statistics, and founder

The about section opens with a mono eyebrow ( About us ). Three statistics stand in a row at display size: thirteen plus years of experience, thirty-five plus awards and recognition, one hundred plus satisfied clients, each number in cream with an orange plus sign and a mono caption beneath. Numbers count or roll in on scroll over about 1200ms cubic-bezier(0.16, 1, 0.3, 1). Two credential badges follow as outlined cards: a platform partner badge and an interactive-tools expert badge, each with a Learn More rolling link, plus a location line reading Based in a northern river city, available worldwide, in mono uppercase with an availability dot in green or orange. The founder block pairs a labelled portrait placeholder panel, rounded 12px, with a name and role line, a mono label The Founder, and two paragraphs of fictional biography: the founder started the studio in 2019 after agency years, brings movement into static brand systems, blends art direction, motion, and web development, leads small projects personally and assembles tailored teams for larger ones, and stays involved so every decision is intentional. A Work with the founder rolling link closes the block. Invent the founder name; do not use any real person.

## §8 Toolbox strip

A compact band titled Everyday's Toolbox with the line Mastered for every project shows a grid or ticker of tool logo placeholders: design, prototyping, 3D, video, and development tools represented as labelled monochrome tiles at 8px radius on #171717, greyscale at rest, colourising or lifting on hover with 200ms to 300ms springs. Keep the tiles generic labelled placeholders rather than real product logos if licensing is a concern, but preserve the dense, badge-like rhythm: two rows on desktop, wrapping to three columns on mobile.

## §9 Testimonials

The testimonials section carries a mono eyebrow ( TESTIMONIALS ) and a two-part headline: Do not take our word for it, followed by an orange asterisk and the line Take theirs. Thirteen fictional testimonial cards fill a masonry or multi-column wall on ink, each card a raised #171717 panel at 12px radius with a quote at 14px to 16px, the author name in cream, and their fictional role and company in mono grey, for example Partner at a fictional events platform, Founder of a fictional beverage label, or Creative Director of a fictional production house. Quotes praise craft, speed, motion quality, communication, and launch support in varied lengths from one line to a full paragraph; write all thirteen fresh and fictional. Cards link outward to fictional profile pages using example addresses placed mid-sentence in the build notes only, never as visible fake URLs. Entrance is a staggered rise: 400ms springs with bounce 0.2 and per-card delays stepping from 0ms through about 210ms in 10ms increments, opacity from near zero and a small vertical offset. Hover lifts a card by a few pixels and brightens its border with a stiffness 400, damping 30 spring.

## §10 Awards list

The awards section carries a mono eyebrow ( AWARDS AND RECOGNITIONS ) and a headline pair: We do not chase awards, with an orange asterisk, and They find us. Below, a table-like list of about fourteen rows, each row a hairline-divided line with the fictional project name at the left, the honour in the middle such as Site of the Day, Honourable Mention, Site of the Month, or Interface and Innovation Award, the fictional award body, and the year 2026 at the right in mono. Rows repeat project names across multiple honours, giving a dense ledger feel. Hovering a row fills it with orange #ff4d1d, flips text to dark, and slides a small thumbnail placeholder or arrow in from the right over 300ms cubic-bezier(0.4, 0, 0.2, 1). On mobile each row stacks project, honour, and year in three lines with the body name muted.

## §11 Closing call to action and footer

The closing band is the loudest moment: a mono eyebrow ( SERIOUSLY ), then a giant headline across two lines reading LET'S CUT and THE NOISE, at up to 150px, cream on ink or dark on an orange gradient band built from #ff6a37 through #ff4d1d to #f02806, with an oversized Reach out rolling pill repeated or a single huge underlined link. The footer below is ink with hairline top border, arranged in columns: left, the studio location line in mono, an invented northern city and country, and the contact line Write to hello@fervorstudio.example for new projects with the address mid-sentence; centre, an Index column with Home, Work, Services, About Us; next, a Terms and Policies column with Licence Agreement, Privacy Policy, and Cookie Settings; right, a Socials column with four fictional social links. The bottom row carries the copyright line with the current year, Fervor Studio, and All rights reserved. Footer links use the rolling-text hover at small size or a simple orange colour shift over 200ms. The footer repeats its column structure cleanly at tablet and mobile widths without overlap.

## §8A Motion Table

Source labels: CDP means rendered capture, CSS means measured stylesheet or inline style, JS means script literal from the motion code. Where they conflict, CDP wins, then CSS, then JS. Springs have no fixed duration; the duration given is the spring duration parameter where one exists.

| Trigger | Element / property | From to | Duration / delay / stagger | Easing | Source |
|---|---|---|---|---|---|
| Page load | Hero headline block, opacity and transform | opacity 0.001, offset about 22px to opacity 1, none | 1200ms, no delay | cubic-bezier(0.16, 1, 0.3, 1) | CDP, JS |
| Page load | Hero supporting elements, opacity and transform | Hidden offset to settled | 975ms, delays 120ms, 690ms, 810ms | cubic-bezier(0.16, 1, 0.3, 1) | CDP |
| Page load | Hero media element, opacity and transform | Hidden offset to settled | 1125ms, delay 510ms | cubic-bezier(0.16, 1, 0.3, 1) | CDP |
| Page load | Hero accents, opacity and transform | Hidden to settled | 1050ms, delay 960ms, two elements | cubic-bezier(0.16, 1, 0.3, 1) | CDP |
| Page load | Secondary hero element | Hidden to settled | 500ms, delay 100ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP, JS |
| Page load | Background accent | Hidden to settled | 1950ms | cubic-bezier(0.16, 1, 0.3, 1) | CDP |
| Ambient | Hero ambient element | One slow cycle | 10000ms linear | linear | CDP |
| Hover | Rolling-text label column, transform | Line one to line two to line three | 400ms | spring, bounce 0.2, duration 400ms | JS, CDP linear 400ms pairs |
| Hover or timer | Video stack cards, transform, opacity, width, height | Stacked offsets to rearranged stack | 450ms | ease | CSS inline |
| Overlay change | Full-bleed overlay, opacity | 0 to 1 or reverse | 300ms | ease | CSS inline |
| Scroll into view | Section blocks, opacity and transform | opacity 0.001, translateY(-22px) to settled | 600ms, delay 80ms | cubic-bezier(0.22, 1, 0.36, 1) | JS, CSS inline |
| Scroll into view | Small elements and chips, opacity and transform | Hidden offset to settled | 400ms, delays stepping 10ms to 210ms | spring, bounce 0.2 | JS |
| Accordion open | Service panel, height and opacity | Collapsed to expanded | Spring settle, no fixed duration | spring stiffness 500, damping 60, mass 1 | JS |
| Accordion open | Capability chips | Hidden to settled, staggered | 400ms, 10ms steps | spring, bounce 0.2 | JS |
| Row hover | Service title, transform and colour | Rest to shifted about 12px, orange index | 200ms | cubic-bezier(0.27, 0, 0.51, 1) | JS |
| Card hover | Project media, transform | scale 1 to about 1.04 in clipped frame | Spring settle | spring stiffness 400, damping 30, mass 1 | JS |
| Button press | Primary pills, transform | scale 1 to 0.97 and back | Spring settle | spring stiffness 500, damping 60, mass 1 | JS |
| Statistics in view | Numbers, count or roll | Zero to thirteen, thirty-five, one hundred plus | 1200ms | cubic-bezier(0.16, 1, 0.3, 1) | JS |
| Marquee | Ticker track, transform | 0 to -50 percent, duplicated content | Continuous loop | linear | JS, CSS |
| Awards row hover | Row background, text, thumbnail | Ink to orange fill, dark text, thumbnail slides in | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | CSS |
| Loading spinner, if shown | Spinner rotation | 0deg to 360deg | 1000ms infinite | linear | CSS |
| Smooth scroll | Page scroll position | Native wheel input to eased scroll | Continuous lerp | lerp-based smooth wheel | JS, CSS |
| Reduced motion | All entrances, marquee, video, smooth scroll | Final states immediately | 0ms | none | Build requirement |

Wider measured census for components not listed: tween durations cluster at 400ms, 600ms, 200ms, 300ms, 450ms, 975ms, and 500ms, with long hero tweens at 1125ms, 1200ms, 1350ms, and 1725ms; delays cluster at 0ms with steps of 80ms, 100ms, 120ms, 150ms, and 350ms; easings are dominated by cubic-bezier(0.16, 1, 0.3, 1), cubic-bezier(0.8, 0, 0.2, 1), and cubic-bezier(0.22, 1, 0.36, 1), with cubic-bezier(0.44, 0, 0.56, 1) for symmetric moves. Spring stiffness values in use: 500, 400, 220, 200, 150, and 110, paired with damping 60, 50, 40, 32, 30, 28, and 25, mass always 1, and duration-based springs at bounce 0.2 or 0.25 over 400ms or 450ms. Use a motion library with spring and while-in-view support, such as Motion, or GSAP with ScrollTrigger as the free alternative, plus a lerp smooth-scroll library; do not substitute default easings.

## Responsive

Breakpoints measured in the stylesheet: large desktop at 1440px and above, desktop 1200px to 1439px, tablet 810px to 1199px with an inner step at 1198px, and mobile at 809px and below, with a small-phone step at 390px. At tablet widths the hero headline steps down from 150px toward 100px, project cards move to a two-column or single-column stagger, services rows keep full width with smaller titles, statistics stay three across with reduced size, and the testimonial wall drops to two columns. At mobile widths the navigation collapses, the hero headline renders near 35px at 390px with the spaced-capital treatment preserved, hero calls to action stack full width, the video stack becomes a single card with peeking edges, project cards stack in one column, service rows show index and name with the description below when open, statistics stack or sit two plus one, the founder block stacks portrait above biography, toolbox tiles form three columns, testimonials form one column, awards rows stack into three lines, the closing headline scales to fit two lines, and the footer columns stack with the copyright last. At a 390px viewport there must be no horizontal overflow and the page height is long, roughly seven thousand pixels in the reference capture, so keep section spacing generous rather than compressing. Touch targets stay at least 44px, hover-only reveals gain tap equivalents, and videos remain muted, inline, and poster-first on mobile data settings.

## What does not exist

There is no light theme, no pricing table, no blog list, no contact form on the homepage, no search, no cart, no login, and no newsletter field. The marquee does not pause for reading by default and there is no carousel with arrows anywhere; project cards are a scrolling grid, not a slider. Testimonials do not auto-rotate. The awards list has no filters or sorting. The language selector does not translate the page content in this build; it is a visual affordance showing EN. There is no custom cursor, no preloader percentage counter, and no page-transition wipe between anchors; navigation is smooth-scrolled anchors. Videos have no sound, no controls, and no captions track. Nothing uses scroll-jacking sections that pin for multiple viewports beyond ordinary smooth scrolling.

## Build

Build a single page with semantic landmarks and anchor ids for work, services, and about. Structure the code as small components: rolling-text link, pill button, section eyebrow, project card, service row, statistic, testimonial card, awards row, and footer column, driven by fictional data arrays for projects, services, testimonials, and awards so counts stay exact: five projects, five services, thirteen testimonials, about fourteen award rows. Implement entrance animations with while-in-view triggers using the table values, springs for interactive elements, the staggered 10ms-step system for chips and cards, the accordion with one open row, the marquee with duplicated content translating minus fifty percent, looping muted inline video placeholders with poster frames and object-fit contain, count-up statistics, and lerp smooth scrolling that disables under reduced motion and on touch if it harms native feel. Keep every name, quote, project, and honour fictional, keep the email address mid-sentence, and label every placeholder. Verify heading hierarchy: one hero headline, section headlines as second level, card titles as third level.

## Verify

Check the following before delivery. The hero entrance plays the long staggered sequence with 975ms to 1200ms tweens on cubic-bezier(0.16, 1, 0.3, 1) and the specified delays, not a quick fade. Rolling-text links roll through three copies on hover over 400ms with a slight bounce and buttons press to 0.97. The marquee loops seamlessly with no jump and no horizontal scrollbar. Five project cards show fictional titles and disciplines, media scales inside its frame on hover, and arrows slide. The services accordion opens one row at a time with the stiffness 500, damping 60 spring and chips staggering in 10ms steps. Statistics land on thirteen plus, thirty-five plus, and one hundred plus. Thirteen testimonial cards and about fourteen award rows are present, all fictional, and award rows fill orange on hover over 300ms. The closing headline and footer render with the email address mid-sentence. Smooth scrolling feels lerped on desktop and native where reduced motion or touch requires it. At 390px wide there is no horizontal overflow, the hero headline sits near 35px, and every section stacks legibly. With prefers-reduced-motion enabled, entrances are instant, the marquee is static, videos show posters, and scrolling is native. Finally, search the build for any real brand, project, person, place, award body, currency symbol, or non-fictional contact detail and confirm there are none.
