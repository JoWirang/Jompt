---
title: Harbourlight Story Studio
sourceUrl: https://cultivatecommunications.com
siteType: Agency & Studio
author: tole
tags: storytelling-agency, serif-display, marquee, case-grid, testimonial-slider
---

# Harbourlight Story Studio

## Role

You are a front-end developer building a one-page homepage for Harbourlight, a fictional full-service storytelling agency for organisations working on food, water, climate, health, oceans and rural livelihoods. The page is editorial and calm: a pale sage ground, deep teal-green ink, one coral-red accent, very large centred serif display type in the hero, dotted hairlines, small uppercase labels, an asymmetric case-study grid, numbered services, a testimonial slider, repeating marquee lines and a dark footer. In live order the page contains: a fixed header with a wordmark, five uppercase links (Work, Services, Intelligence, About, Insights) and a pill Contact button, plus a full-screen pale blue-grey menu overlay; a centred hero statement; a topic marquee naming the fields the studio works across; a selected-work grid of six case studies; a services section with eight numbered rows and a strip of client-logo slides; an insights and client-voices section with a nine-quote slider; a repeating "anywhere in the world" marquee and a contact form with a newsletter subscribe row; and a dark footer with address, follow links and legal lines. That is the whole page.

Everything is fictional: the studio, every client, project, quote, person and address below is invented for this build. Photography and film are represented by labelled placeholder panels in the palette colours, never by embedded images, video files or external assets. The contact and subscribe forms are presentational: submitting them goes nowhere and sends nothing, beyond showing the in-page thank-you states described below. Outbound links point to .example addresses or in-page anchors, and the only email address shown is hello@harbourlight.example.

Add nothing beyond this specification: no pricing, no team grid, no careers list, no search, no account area, no chat widget and no second page. In particular, do not add any consent or cookie banner, and do not add a cookie-settings control.

## Goal

One self-contained page that reads like a confident editorial poster for a mission-driven agency: pale sage and white grounds, deep teal-green text, coral-red used sparingly for dotted circles, links and emphasis, a high-contrast serif for display lines and a clean grotesque sans for labels and body copy. The hero statement is the visual anchor at display scale; below it, dotted rules, numbered rows and the offset case grid carry the rhythm. Motion is gentle and measured — staggered letter and link entrances, slow rotating dotted circles, marquee drift and slider movement — with every timing in §8A taken from a measured rendered capture, and anything unobserved left at rest. Load nothing external and play no audio.

## Rules

- Single self-contained page; no external fonts, images, scripts or stylesheets. Approximate the two type families with local serif and sans stacks.
- Every name, client, project, quote and statistic is fictional; never reuse a real organisation, person or place name from any reference.
- Media are labelled placeholder panels in palette colours with a short caption of what the panel stands for.
- Forms are presentational only; the submit and subscribe actions only swap in the thank-you messages specified below.
- Links are in-page anchors or .example addresses. The only email shown is hello@harbourlight.example.
- No consent banner, no cookie-settings control, no popup, no chat widget, no analytics.
- Respect prefers-reduced-motion: marquees, rotating circles and entrance staggers rest settled.
- Keep the coral accent scarce: dotted circles, the contact email link, small markers and hover states, never large fills.

# Replica Specification

## §1 Palette and type

Measured palette, seven values only: deep teal-green ink #1E363E; coral-red accent #FC513F; pale sage ground #DAE3DE; pale blue-grey #CAD6DA; warm grey for placeholders and secondary text #A7AFB2; muted slate for dotted rules and captions #6B787F; soft cream #F6DFC6 for occasional panel fills. White is used for the header ground and card surfaces, described in words only.

Type: display lines in a high-contrast serif in the spirit of the measured "P22 Mackinac" family, medium weight, tight leading; labels, navigation and body copy in a grotesque sans in the spirit of the measured "Neue Montreal" family, light to medium weights. Hero display type measures 116px at full width, stepping to 82px, 64px and 40px at the narrower breakpoints in Responsive, line-height between 1.03 and 1.22. Section labels are small uppercase sans around 20px with generous letter spacing. Body copy sits around 18–24px with line-height near 1.4. Buttons are pill shaped with a 50px radius; cards and panels use 24–48px radii; dotted circles are fully round.

## §2 Header and menu

Fixed header, white ground, 8px vertical padding, wordmark left, navigation right occupying the width minus roughly 300px. Five uppercase links — Work, Services, Intelligence, About, Insights — spaced 48px apart (40px below the widest breakpoint), followed by a pill Contact button with a thin border. On load the wordmark and links start 30px low and transparent, then rise and fade in with the stagger in §8A. A menu button opens a full-screen pale blue-grey overlay with oversized navigation links, small superscript numerals and social links; the overlay fades in and out as one sheet. On dark sections the header can switch to a light variant with pale blue-grey links and an inverted wordmark.

## §3 Hero

Centred hero on the pale sage ground, top padding 196px (208px, 152px and 80px at narrower widths), bottom padding 104px (64px on small screens), overflow hidden. The statement reads, in fictional form: "We are a storytelling agency for organisations shaping a better future for people and the planet." Set it as several centred serif lines at display scale with individual words or letter groups able to rise in sequence; a small circular badge or dotted ring may sit inline within the lines. Below, a supporting sentence at about 32px in a column roughly 30% wide: "Our strategists and creatives turn big ideas into clear, compelling stories." A small "About us" pill link closes the hero.

## §4 Topic marquee

A tall marquee band, 180px vertical padding (120px on small screens), repeating the label "We work across" followed by topic words: Water, Agriculture, Food systems, Nutrition, Environment, Oceans, International development, Health, Aquatic foods. Each item is separated by a 48px dotted coral circle (32px on small screens) with a small centre mark. Rows drift horizontally in alternating directions and loop seamlessly; the band ends with a large centred pill button reading "About us" with wide horizontal padding. Keep the drift slow and constant; exact marquee speed was not recorded, so choose a calm pace and note it as unmeasured in code comments if needed.

## §5 Selected work

Section label "SELECTED WORK" above a dotted hairline. Six case studies in an asymmetric grid: 18 columns at full width with 128px row gaps and 32px column gaps, items spanning varied column ranges in a repeating seven-item pattern, the first item widest. Each item is a placeholder panel at a 2:1 ratio, a small client label, a category line (for example "Video" or "Web, Design") and a serif project title. Fictional entries: a heart-health foundation film about a school feeding programme; a drylands research institute digital annual report; a research network film inspiring future agricultural leaders; a university climate-leadership positioning project; a food-culture and health film; and a traditional-foods resilience film. A "See more" pill link sits below the grid. Hovering an item may reveal a short hidden caption line; keep any reveal gentle.

## §6 Services

Label "SERVICES", then a headline: "We are curious storytellers who always begin with understanding you and your needs." A supporting line explains the studio is full-service, from strategic planning through implementation to measuring success. Eight numbered rows, each with a dotted top rule, a two-digit number (01/ to 08/), a serif service name — Strategy, Content, Social, Design, Video, Web, Events, Training — and a small uppercase "SEE SERVICE" link at the right. Above or below the rows, a horizontally scrolling strip of client-logo placeholder slides, each slide about 325×244px at full width stepping down to 144×100px on small screens, separated by dotted rules. Section padding 128px top and 180px bottom, 80px each on small screens.

## §7 Client voices and contact

An insights teaser line, "News and industry insights from our team", then the heading "Our clients are changing the world" and a "What our clients say" slider of nine fictional quotes. Each slide shows a large serif quote, the speaker's fictional name, role and organisation, with a counter in the form "01 / 09" and previous/next controls whose arrow icons clip-slide on hover. Below, a marquee repeating "anywhere in the world — we work with clients of all sizes" and "Ready to get started?" lines. The contact block, 180px vertical padding, centres the line "Interested in working together?" with "Send us a message below or to hello@harbourlight.example", the email in coral. Fields for name, email, organisation and message use dotted bottom borders only, with inline validation messages ("Invalid name", "Invalid email address", "Invalid organisation") and a pill submit button reading "LET'S GO!". On submit, swap to "Thanks for reaching out! We'll be in touch soon." A subscribe row, "Subscribe for industry insights and latest news.", with a Subscribe button, a success line "Success! Thanks for subscribing!" and an error line "Oops! Looks like your email is wrong."

## §8 Footer

Dark deep teal-green footer, overflow hidden, bottom padding 64px. A wordmark block near the top (max width about 216px), then columns: a land-acknowledgement style paragraph written generically for the fictional studio; "CONTACT US" with a fictional street address in a coastal town, hello@harbourlight.example and a fictional phone number; "FOLLOW US" with social links to .example addresses and a Vacancies link. Bottom row: a fictional copyright line, a registered-trademark style line for the fictional studio, and Privacy Policy and Cookie Policy text links (plain links only, no banner or settings control). A repeated sitemap row (Work, Services, Intelligence, About, Insights, Contact us, Explore) may close the footer.

## §8A Motion Table

Evidence note: rendered CDP re-capture on 26 December 2026 (desktop 1440px and mobile 390px passes, page heights 9,922px and 8,119px, no load errors) recorded 809 genuine started animation events on desktop and 550 on mobile, after excluding canceled events, three preloader artifacts per pass and two consent-button underline artifacts per pass. Every duration and easing below is measured from that capture; anything not listed was not recorded and rests settled. No consent or popup control was clicked or hovered during capture.

| Trigger | Element | Effect | Duration |
| --- | --- | --- | --- |
| Page load | Header wordmark and links | Transform and opacity entrance, ease, staggered delays 300–900ms (contact pill delay 400ms) | 600ms |
| Page load | Hero letters | Transform rise (with opacity on desktop), ease, stagger steps of 15ms with delays running to 1,170ms | 700ms desktop, 600ms mobile |
| Scroll / reveal | Supporting and section text | Opacity fade, ease, delay 100ms on desktop | 800ms |
| Page load / scroll | Decorative SVG paths | Transform and opacity entrance, ease, delays 100–2,000ms | 800ms |
| Scroll / reveal | Icon wrappers | Transform movement, ease, delays 0–1,300ms | 1,000ms |
| Scroll / theme change | Menu overlay ground | Background-colour transition, ease, repeated as sections pass | 500ms |
| Hover | Underlined links | Underline traces in and out, keyframe easing cubic-bezier(0.3, 0.45, 0.5, 1) | 250ms |
| Hover | Button and arrow pseudo-elements | Transform and background-colour shift, ease-in-out | 250ms |
| Hover / reveal | Card and panel pseudo-elements | Opacity fade, ease | 800ms |
| Scroll / hover | Service rows | Opacity fade, linear | 400ms |
| Hover | Service row outline | Outline-colour transition, linear | 100ms |
| Hover | Service counter and title | Opacity and colour transition, ease-in-out | 300ms |
| Hover | Service dotted circle | Opacity fade, ease; corner-radius morph, cubic-bezier(0.42, 0, 1, 1) | 400ms |
| Ambient | Cursor circle badge | Opacity fade, ease; continuous reverse rotation, linear, infinite | 400ms fade; 10,000ms rotation |
| Ambient | Dotted circles | Continuous rotation, linear, infinite | 20,000ms |
| Ambient | Footer dotted circles | Continuous rotation and reverse rotation, linear, infinite (desktop pass) | 60,000ms and 90,000ms |
| Reveal | Photograph placeholder images | Opacity fade, ease | 200ms |
| Ambient | Topic and footer marquees | Horizontal loop drift; no rendered timing recorded | not recorded |
| Slider | Testimonial and logo sliders | Slide movement; no slider-specific rendered timing recorded | not recorded |
| Ambient | Grain overlay | Stepped jitter; not recorded in capture | not recorded |

## Responsive

Measured breakpoints: 1919px, 1400px, 1230px, 1080px, 992px, 766px, 640px and 576px. Hero display type steps 116px → 82px (≤1919px) → 64px (≤1080px) → 40px (≤640px); hero padding steps 196px → 208px → 152px → 80px top. The work grid goes 18 columns → 12 (≤1919px) → 8 (≤1080px) → a single column (≤640px), row gaps 128px → 61px → 80px → 40px. Marquee circles shrink 48px → 32px and logo slides 325×244px → 244×180px → 216×164px → 144×100px. Services headline stacks vertically at ≤640px; the client-voices group stacks at ≤640px; contact and marquee section padding drops from 180px to 80–120px on small screens. Header link spacing tightens from 48px to 40px below 1919px. Limits: the re-capture loaded the full page on both passes (9,922px desktop, 8,119px mobile), but exact stacking order inside the hero and header at phone width is not recorded, so small-screen behaviour above follows the measured stylesheet rules.

## What does not exist

No pricing, no team grid, no blog index, no careers list beyond a single Vacancies text link, no search, no account area, no chat widget, no popup, no second page, and no consent or cookie banner or cookie-settings control of any kind. No real client names, project titles, quotes, people, addresses or contact details appear anywhere; every such detail is fictional and every outbound link is an anchor or a .example address.

## Build

Build one self-contained HTML page with inline styles and script, no external requests. Structure it in the live order: fixed header and menu overlay, hero, topic marquee, selected work, services with logo strip, client voices slider, marquee and contact block with subscribe row, dark footer. Use CSS custom properties for the seven palette values, local serif and sans stacks, dotted borders for rules and inputs, and pill radii for buttons. Implement the menu overlay toggle, the testimonial slider with counter and prev/next controls, the logo strip drift, seamless marquee loops, staggered hero and header entrances, rotating dotted circles, and the presentational form states with their validation, thank-you, success and error messages. Honour prefers-reduced-motion by settling all ambient and entrance motion. Keep every placeholder panel labelled with what it stands for.

## Verify

Check at desktop and phone widths: the header is fixed with five links and a pill contact button; the menu overlay opens and closes as one fading sheet; the hero statement is centred at display scale with the supporting column beneath; the topic marquee loops without a visible seam and its dotted circles rotate slowly; the work grid shows six items in the asymmetric pattern and collapses to one column on small screens; services list eight numbered rows with dotted rules; the testimonial slider advances through nine quotes with a correct counter; the contact form shows validation messages, the thank-you state, and the subscribe success and error lines; the footer is dark with address, follow and legal lines; no consent banner, popup or external request appears; and reduced-motion settles all animation. Capture status: promoted after re-capture — 809 genuine desktop and 550 genuine mobile animation events measured, with the timings in §8A taken from that capture.
