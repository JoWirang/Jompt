---
title: Northbeam Collective — One Team, Every Channel
sourceUrl: https://comm5.ch
siteType: Agency & Studio
author: tole
tags: agency, communications, dark-cream, lime, editorial
---

# Northbeam Collective — One Team, Every Channel

## Role

You are a front-end developer building a single-page homepage for a fictional integrated communications agency called Northbeam Collective. The agency combines strategy, storytelling, media, digital, social, commerce, reputation, and branding under one senior team. Build one self-contained page with labelled placeholder media instead of real photography, real logos, or real people.

## Goal

Recreate the feel of a confident, design-led agency homepage: a dark-green full-viewport hero with an enormous condensed statement, a floating glass navigation pill, arched section dividers, cream editorial sections, numbered service rows, partner and client card grids, a direct-contact team grid, and a large footer. Every name, headline, statistic, partner, client, and person below is invented for this build.

## Rules

- Use only the fictional copy and placeholder labels in this specification. Do not use real company names, real client logos, real portraits, real addresses, or real social accounts.
- Email links must use the `.example` domain only, for example `hello@northbeam.example`. Other links may be in-page anchors or `https://placeholder.example/...` placeholders.
- Media must be labelled placeholder boxes, for example `[Hero photo placeholder]`, `[Portrait placeholder]`, and `[Partner logo placeholder]`. Do not hotlink stock photography.
- Do not build a cookie banner, consent dialog, newsletter popup, chat widget, form, cart, checkout, login, search overlay, or pricing table; none of those belong in this page.
- Support a dark theme by default and a light theme toggle. Persist the chosen theme locally, expose the toggle as a switch with an accessible checked state, and update the browser theme colour from the visible surface.
- Respect `prefers-reduced-motion`: disable scroll-driven reveals, parallax, text-fill, and trail effects, and shorten the loader to a simple fade.
- Keep keyboard focus visible, provide a skip-to-content link, close the navigation with Escape, return focus sensibly, and keep inactive navigation content inert.

# Replica Specification

## §1 Palette and type

Measured palette, limited to the seven values used in this build: warm cream `#e9e5d3`, near-black warm ink `#140c05`, deep forest green `#00331f`, acid lime `#c3d700`, brighter lime for hover `#e1f700`, soft lilac `#d0c3ff`, and soft pink `#ffb3c8`. In the dark theme, the default surface is the warm ink, the brand surface is deep forest green, primary text is a pale warm off-white described in words, secondary text is that off-white at reduced opacity, and hairline borders are the same off-white at low opacity. In the light theme, the default surface becomes warm cream, the brand surface becomes a paler cream, primary text becomes warm ink, and borders become warm ink at low opacity. Primary buttons are acid lime with warm-ink text; hover moves to the brighter lime. News and client cards use soft lilac; partner logo boxes use soft pink. Describe any other colour in words rather than inventing additional measured values.

Typography pairs a condensed display face with a neutral grotesque body face. The measured display family is ABC Diatype Widths with Arial Narrow and Roboto Condensed fallbacks, used at medium and black weights with condensed stretch. The measured body family is Geist with system sans fallbacks, regular for body copy and medium for emphasis. Desktop display sizes scale fluidly: extra-large headings are about 120 units on a 100-unit line, large headings about 84 on 68, statement text about 76 on 88, medium headings about 36 on 40, and large lead text about 24 on 32. Body text is 16px on a 24px line, small body and labels are 14px on 20px, lead text is 18px on 24px, and eyebrows are 14px on 20px. Headings should feel tight, uppercase only where the copy calls for it, and large enough to dominate each section. The layout uses a 12-column desktop grid, 20px gutters, 40px page margins, and a maximum width of 2000px. Radii are 12px, 20px, and 32px for cards, with fully rounded pills for buttons and the theme switch.

## Header and floating navigation

Fix the header to the top of the viewport with transparent glass treatment and a soft backdrop blur that fades at its edges. On the left, place a fictional wordmark made from simple geometric strokes; it should redraw or reveal on load without using a real logo. On the right, place a rounded glass navigation container about 360px wide on desktop. Collapsed, it shows a menu toggle, a primary pill button labelled “Let us help you!”, and a circular theme switch. Expanded, it grows downward into a panel with five numbered rows: “01 Who we are”, “02 What we do”, “03 How we work”, “04 Who we do it for”, and “05 Contact”. Each row has a small arrow at the right and a rolling label effect on hover. Selecting a row smooth-scrolls to the matching section and closes the panel. Clicking outside closes it. The theme switch is a 56px pill with a 24px knob and sun/moon glyphs that rotate and fade as the knob slides.

## Loader and hero

On first visit in a session, show a brief loader: a full-screen panel in the default surface colour with a huge semicircular arch cut from its lower edge, a centred geometric symbol, and a fill that wipes upward inside the symbol. Any pointer, wheel, touch, or navigation-key input speeds the loader up rather than trapping the visitor. The panel then lifts away to reveal the hero. Do not repeat the loader on every in-session navigation.

The hero fills at least one viewport height, uses the deep forest brand surface in dark theme, and aligns its content to the bottom. A tall labelled hero-photo placeholder sits toward the right or behind the lower content, clipped by an arch or rounded frame and revealed with an upward clip wipe. The headline reads “One team. Every channel. Communication that works.” in enormous condensed type, split into masked lines. Below it, place two pill actions: a lime primary button “Let us help you!” and an outline button “How we helped others”. Keep generous empty space above the headline so the fixed header floats over colour, not over text.

## Arched dividers

Between major colour blocks, insert full-width divider bands with a giant semicircular arch rising from the bottom edge, a small centred label, and a tiny downward arrow or geometric icon. The arch colour matches the next section while the band colour matches the previous section, so the page appears to pour from one surface into the next. Use three dividers in the page rhythm: after the hero, before the services/process transition, and before the client section. Labels are fictional and short, such as “Who we are”, “What we do”, and “Who we do it for”.

## Who we are and news

The first cream or ink editorial section opens with a small eyebrow “Who we are”, a large statement headline, and a lead paragraph explaining that strategy, storytelling, and execution are planned together across digital, media, social, reputation, and creation. A wide labelled photo placeholder with inner parallax sits below or beside the lead. Follow with a “News” block: one large lilac rounded card containing a fictional date, a headline about a fictional specialist team joining the agency, two paragraphs, and an outline pill button “Hear more about it”. The date and article sit in a subgrid, with the call to action anchored to the lower left on desktop.

## Approach

Title this section “Going above creative and beyond public relations.” Add a lead paragraph in the left-centre columns. Below, create three equal benefit columns separated by hairlines: “Strategy”, “Storytelling”, and “Execution”, each with two or three sentences of fictional copy. Add two labelled photo placeholders of different aspect ratios in the surrounding editorial flow, one portrait and one taller portrait, both with subtle inner parallax. Section headings use the masked line-reveal treatment; benefit columns fade and rise as a staggered group.

## Services

Title this section “Five areas. One plan.” with an eyebrow “What we do” and a short lead paragraph. List five numbered rows, each separated by a hairline: “01 Media and digital communication”, “02 Commerce and digital products”, “03 Social media and events”, “04 Reputation”, and “05 Strategy and branding”. On desktop the number occupies the first column, the service name spans the middle columns in large display type, and a bulleted offering list occupies the right columns in secondary text. Each service has three or four fictional offerings, such as media planning, performance marketing, customer journeys, content production, crisis communication, market research, and data-driven consultancy. Rows should not become cards; the hairline table is the visual device.

## How we work and partner network

Title the process section “Single point of contact. Network of specialists.” with supporting copy about one core team bringing in specialists when needed. Below, show four centred features in a row, each with a simple line-icon placeholder about 104px wide and 124px tall, a medium heading, and a short paragraph: senior people with modern tools, connected specialists, creative can-do attitude, and business people who measure outcomes. Then add a partner network block titled “One agency, backed by superior know-how”. Show four fictional partner cards in a row; each has a soft-pink rounded logo box with a centred `[Partner logo placeholder]`, a fictional partner name with an underline-grow link effect, a one-line specialism, and a small arrow. Partner names must be invented and must not resemble real domains.

## Experience and statistics

Add an experience section titled “Experience that moves us forward.” with two paragraphs about combined expertise and long client relationships. Below, present three large statistics in a row: “26 years in the market”, “10+ years with our longest partnerships”, and “B2B / B2C across industries”. The numerals use display type at statement scale; labels use small secondary text. A scroll-driven text-fill effect may be applied to one statement paragraph: characters begin in disabled-text colour and fill to primary colour as the paragraph crosses the viewport.

## Clients

Title this section “Brands that count on us” with an eyebrow “Who we do it for” and a short line about client trust. Show six lilac rounded cards in a grid, each with a centred `[Client logo placeholder]` about 160px by 52px and a caption such as “Client since 2024”. Vary the fictional years between 2019 and 2025. Cards have generous vertical padding, no shadow, and no hover lift beyond a subtle background or logo opacity change if needed. Do not invent recognisable brand marks.

## Contact team and footer

Title the contact section “Let's talk results” with an eyebrow “How can we help you” and copy stating that there are no forms and visitors talk directly to a person. Show five fictional team members in a grid. Each member has a portrait placeholder with an aspect ratio near 298 by 360 and 20px radius, a fictional name, a role such as “Managing Partner”, and two small pill actions labelled “Email” and “Call”. Email actions use `.example` addresses; call actions may use `tel:+41000000000` style placeholder numbers or in-page anchors. Do not include a contact form.

The footer uses the brand surface, a giant arched top edge or repeated arch motif, a large line “Integrated communication, one team.”, contact details with a fictional street address and `hello@northbeam.example`, social links labelled Instagram, LinkedIn, and Facebook pointing to `https://placeholder.example/` placeholders, language links EN, DE, and FR, a fictional copyright line, and a “Privacy and imprint” link. Footer text links use an underline that grows from right to left on hover and focus.

## §8A Motion Table

Only timings measured from the page styles, scripts, and a live CDP re-capture (desktop and mobile) are listed. The CDP-verified rows at the end of the table were observed directly in that capture; any motion not listed here is `not recorded` and must not be given invented millisecond values.

| Trigger | Element | Effect | Duration | Easing / notes |
| --- | --- | --- | --- | --- |
| First load | Loader symbol | Fade in and unblur from 16px blur | 900ms | power2.out |
| First load | Loader fill | Clip-path wipe upward inside symbol, starting at 700ms | 550ms | power2.inOut |
| First load | Loader panel | Lift up by full height from the 1300ms label | 1000ms | power3.inOut |
| Loader lift + 250ms | Hero visual | Clip-path reveal from fully clipped bottom | 1000ms | expo.inOut |
| Loader lift + 450ms | Hero headline lines | Rise from 83% offset inside masks and fade in, 100ms stagger | 1000ms | expo.out |
| Loader lift + 650ms | Hero actions | Rise 20px and fade in | 800ms | expo.out |
| Reduced-motion load | Loader | Fade out after 500ms delay | 300ms | Simple fade, then remove |
| Scroll into view, top at 90% | Section headings | Masked lines rise from 83% offset and fade in, 100ms stagger, once | 1000ms | expo.out |
| Scroll into view, top at 88% | Fading blocks and group children | Rise 12px and fade in, 60ms stagger, once | 600ms | power3.out |
| Scroll scrub, top 75% to top 15% | Statement characters | Fill variable animates per character, 50ms stagger | 100ms per character | Linear scrub |
| Scroll scrub | Parallax blocks and inner images | Vertical travel proportional to viewport plus element height; inner range 10% of frame height | Scrubbed, no fixed duration | Linear; halved on small screens for outer parallax |
| Scroll velocity | Headings with trail treatment | Up to four offset outline trails appear above or below depending on scroll direction, fading by velocity | Velocity-driven, not recorded as fixed ms | Canvas-drawn from heading shape |
| Click menu toggle | Navigation panel | Expand or collapse rows, opacity, and visibility | 450ms open, 200ms close | Open cubic-bezier(0.16, 1, 0.3, 1); close cubic-bezier(0.2, 0, 0, 1) |
| Hover or focus | Navigation row labels | Rolling label translate, 40ms stagger by row | 400ms | cubic-bezier(1, 0.06, 0.37, 0.82) |
| Hover or focus | Buttons and text links | Label roll or underline background-size growth | 400ms | cubic-bezier(1, 0.06, 0.37, 0.82) |
| Click theme switch | Theme knob and glyphs | Knob slides; glyphs fade and rotate | 300ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Scroll | Header backdrop | Backdrop opacity and visibility change | 250ms | cubic-bezier(0.2, 0, 0, 1) |
| Internal page transition | Arch panel and page content | Content shifts up 8% of viewport height and fades while arch panel covers, then reveals | 700ms cover, 1000ms reveal | power3.inOut; content reveal 1300ms power2.inOut |
| CDP-observed load / hover | Wordmark strokes | Stroke redraw reveal, six stroke paths | 1000ms | Linear overall; one keyframe segment cubic-bezier(0.333, 0.322, 0.667, 0.633) |
| CDP-observed hover (desktop) | Button label | Rolling label translate | 400ms | cubic-bezier(1, 0.06, 0.37, 0.82) |
| CDP-observed hover / scroll | Navigation top bar | Background-colour transition | 200ms | cubic-bezier(0.2, 0, 0, 1) |
| CDP-observed click menu toggle | Navigation panel | Opacity fade, with visibility switching after a 200ms delay on close | 200ms | cubic-bezier(0.2, 0, 0, 1); visibility 0ms after 200ms delay |
| CDP-observed scroll | Header backdrop | Visibility switching after a 250ms delay, alongside the 250ms opacity row above | 0ms | Linear, 250ms delay |
| Any other interaction | Unlisted elements | Not specified | not recorded | Do not invent timing |

## Responsive

At 1000px and above, use the 12-column grid, subgrid section heads with a small arrow in column one, eyebrow starting at column two, and service names and offerings in separate column bands. Between 768px and 999px, keep an intermediate grid, reduce partner and client columns, stack process features two by two, and let contact members wrap to three columns then two. At 767px and below, switch to a 4-column grid with 16px gutters and 20px margins; extra-large headings become 56px on a 48px line, large headings 44px on 40px, statement text 36px on 40px, medium headings 28px on 32px, large lead 20px on 28px, and eyebrows 12px on 16px. The navigation container narrows to about 230px, service rows stack number, name, and offerings vertically, partner and client cards become one or two columns, team members stack or pair, and the hero headline remains the dominant element without horizontal scrolling. Test at 1440 by 900 and 390 by 844.

## What does not exist

There is no cookie or consent banner to replicate, no contact form, no newsletter signup, no pricing, no e-commerce catalogue or cart, no login or account area, no search, no blog index beyond the single news card, no video hero, no carousel, no testimonial slider, no map, and no chat widget. Do not add those features. The only interactive controls are the navigation toggle, theme switch, anchor buttons, partner and footer links, and team email/call actions.

## Build

Build a single page with semantic landmarks: skip link, header, nav, main, labelled sections, and footer. Define colour, spacing, radius, and type tokens once, then theme overrides for light mode. Use CSS grid and subgrid where supported, with flex fallbacks for header, buttons, cards, and team actions. Implement the loader, masked line reveals, fade groups, text-fill, parallax, and heading trails with a small animation library or equivalent requestAnimationFrame code, gated by reduced-motion preference. Split headings into lines and statement text into words and characters only in ways that preserve accessible names. Keep placeholder media as labelled boxes with the specified aspect ratios so layout does not shift. No external images, fonts, or logos are required; system fallbacks are acceptable if the named families are unavailable.

## Verify

Check that the dark theme loads first for a new visitor, the light theme persists after reload, and the switch reports its state. Open and close navigation by pointer, keyboard, Escape, and outside click. Confirm every anchor lands on the correct section with the fixed header not covering its heading. Scroll the full page and confirm headings reveal once, fade groups stagger, statement text fills, parallax stays inside its frames, and reduced-motion mode removes those effects. Confirm there is no cookie banner, form, popup, real logo, real portrait, real address, or non-`.example` email anywhere. Finally, check 1440 by 900 and 390 by 844 for overlap, horizontal scrolling, readable contrast in both themes, and visible focus on every interactive element.
