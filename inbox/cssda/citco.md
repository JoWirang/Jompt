---
title: Aldermont Group
sourceUrl: https://www.citco.com
siteType: Finance
author: agot
tags: fund services, corporate homepage, mega menu, carousel, insights listing
---

# Aldermont Group

## Role

You are a front-end developer building a corporate homepage for a global fund-services group from this specification alone. Layout, palette, type, section order, navigation behaviour, and measured motion values are all given here. Use the exact millisecond durations and easing curves in the motion table. Where this specification says a behaviour was not observed, build the plain version and do not invent decoration for it.

## Goal

Build the complete homepage for Aldermont Group, a fictional independent provider of fund administration, banking, lending, and corporate services to alternative investment managers and asset owners. The page is a calm, navy-and-white corporate site: a utility header with mega-menu navigation, a full-height hero with a rotating set of five audience panels, a services grid of eleven offerings, a clients section, a heritage story block, an insights listing mixing podcast, publication, and news cards, a careers banner, a contact strip, and a legal footer. Motion is restrained and uniform: almost everything transitions over 300ms with the standard ease, mega-menu columns stagger in at 100ms intervals, and a cookie alert slides up once after a one-second delay.

## Rules

- Fictional content only. The company is Aldermont Group. Every person name, award, report title, figure, and date in your build is invented for this replica; do not use any real company, fund, award body, or executive name anywhere.
- No currency symbols and no amounts in figures. Write sums in words, for example "funds above thirty billion dollars", never with a symbol or a currency code.
- Any email address or external link uses a reserved example domain and sits mid-sentence, never as the final token of a sentence. Write, for example: "Reach the team at hello@aldermont.example for an introduction call."
- No real telephone numbers and no real street addresses. Office locations are city names only.
- Photographs of people are labelled placeholder boxes: a flat grey-blue rectangle with a small centred caption such as "Team photograph placeholder". Never hotlink a real photograph and never generate a face.
- The build is one self-contained page with embedded styles and script. No external font CDN is required; use local stacks matching the two type roles below. No analytics and no chat widget. The cookie alert described below is part of the design and is included, but it sets no real cookies.
- Motion values are measured. Keep them exact, including the places where the measured value is a plain default ease.
- Respect prefers-reduced-motion: under that setting the carousel stops auto-advancing, the cookie alert appears without sliding, and every transition becomes instant.

# Replica Specification

## §1 Palette and type

- Deep navy, the primary brand colour for header text, headings, and dark panels: #0c2340.
- White page background and text on navy: #ffffff.
- Pale grey section background: #f1f2f1.
- Body text grey: #343740.
- Steel blue accent for links, rules, and hover states: #579db8.
- Muted slate for captions and metadata: #969baa.
- Bronze accent for award markers and small rules: #aa8443, with a darker bronze #88672d for text on white.
- Hairline grey: #c7c9c7.
- Darker navy for footer and panel depth: #243953.
- Error red, form validation only: #e20505, with #dc3545 as the secondary danger tone.
- A single magenta #e30087 and a sage #7f9c90 appear in small chart and tag roles; use each at most once.
- Black #000000 appears only in icon strokes and the modal scrim.

Two type roles. The sans role is a humanist grotesque stack, Proxima Nova falling back to Open Sans, Helvetica Neue, Helvetica, Arial, sans-serif, used for navigation, body copy, buttons, and card titles. The serif role is a display serif stack, Baskerville Display falling back to Times New Roman, Georgia, serif, used for large hero and section headlines to give the navy corporate layout an editorial voice. Monospace appears only inside code-like metadata.

Measured type steps: micro 0.75rem, caption 0.875rem, small body 0.9375rem, body 1rem, lead 1.125rem at weight 300 for hero meta text, card title 1.25rem, subheading 1.5rem, heading 1.875rem, section headline 3rem to 3.125rem, hero headline up to 5.625rem on desktop and 50px at a 390px mobile viewport. Line-height is 1.6 for list and body text. Buttons and navigation labels are sentence case, not uppercase, except small eyebrow labels above section titles, which are uppercase with letter-spacing.

Layout breakpoints are min-width based: 576px, 768px, 1024px, and 1280px, with max-width companions at 575px, 767px, and 1023px. The desktop header and mega menu exist from 1024px up; below that, the mobile header pattern in the responsive section applies. Content sits in a centred container with generous side padding; sections alternate white and #f1f2f1 backgrounds, with navy reserved for the hero panels, the story block, and the footer.

## §2 Header and mega menu

A skip-to-content link is the first focusable element. The site header is sticky, white, and transitions all properties over 200ms linear when it condenses on scroll. The top row holds the Aldermont wordmark at the left in navy serif, and at the right a utility cluster: Search, a divider, Contact Us, a divider, Client Login. Below it, the primary navigation lists five items: Our Story, Our Services, Our Clients, Insights, Careers.

Four of the five items open a mega menu panel. Each panel has the same anatomy: a title, a one-paragraph description, a Learn more link, and a column of child links. Our Story children: Overview, Firm History, Industry Recognition. Our Services children: Overview, Fund Administration, Banking, Direct Lending and Capital Advisory, Loan Servicing Solutions, Middle Office Solutions, Tax and Regulatory, Corporate Secretarial and Management Services, Entity Incorporation and Liquidation Services, Registered Office and Agent, Global Entity Portfolio Management, Corporate Accounting and Bookkeeping. Our Clients children: Overview, Asset Owners, Alternative Asset Managers, Banking Clients, Investors, Corporates and Financial Institutions. Careers children: Overview, Openings, Careers FAQ. Insights is a direct link with no panel.

The panel columns stagger in with opacity only: the title fades over 300ms linear with no delay, the description over 300ms linear with a 100ms delay, and the menu column over 300ms linear with a 200ms delay. There is no slide or scale; the stagger is the whole effect. Closing is a plain fade of the panel. Keyboard behaviour: panels open on focus as well as hover, Escape closes and returns focus to the parent item, and aria-expanded reflects state. A search overlay is available from the utility cluster; its filter options use a checkbox chip whose background transitions over 150ms ease, and its filter header transitions all properties over 400ms ease. The search overlay content itself is a simple input with a short list of fictional suggested terms.

## §3 Hero carousel

The hero is a full-viewport navy stage with a carousel of five panels, one per audience story, matching the navigation themes: Our Story, Our Services, Our Clients, Careers, and a closing panel. Each panel carries an eyebrow label, a serif headline, a short paragraph, a Learn more link, and a row of child links mirroring the mega menu. Fictional copy in that shape, for example: eyebrow "Our Story", headline "The foundation the sector was built on", paragraph "Our business helped create modern fund administration, and every day we work to make alternative investments stronger." The services panel headline reads "Real success is never one-size-fits-all" with a paragraph about tailored solutions. The clients panel uses the three-beat headline "Grow. Thrive. Win." The careers panel speaks about independence and a flat structure.

The carousel viewport transitions height over 200ms ease when panels of different heights rotate; this was confirmed in rendered capture, twice, at exactly 200ms. Previous and next buttons transition all properties over 300ms ease, as does the autoplay toggle. A scroll prompt sits at the bottom of the hero, labelled "Scroll down", transitioning all properties over 300ms ease on hover; activating it smooth-scrolls to the next section. Below the rotating panels, a static hero block carries the main headline "Your foundation for growth", the line "Because growth is not optional, it is essential.", and a market-insights teaser: "Get the latest market insights", a supporting sentence about industry reports, and a "Browse our publications" link. Autoplay timing was not observed, so advance every six seconds, pause on hover and on focus within, and stop entirely under prefers-reduced-motion; label that interval as a build choice, not a measured value.

## §4 Services section

On a white background, an eyebrow "Our Services" and the serif headline "More than providers. True partners." open the section, followed by a paragraph about bespoke solutions and long-term relationships. Below, the eleven services from the navigation appear as a listing grid of linked tiles. Each tile has a title, a one-line description, and a rule or arrow affordance. Tile hover is uniform: the tile, its image area, and its before pseudo-element all transition over 300ms ease, producing a navy wash and a shifting rule. A collection listing variant scales its image slightly on hover, also 300ms ease, and a value listing variant grows its before rule over 300ms ease. The section closes with a "More about our services" link using the standard link style: label and underline transition together over 300ms ease. Invent a one-line description per service in fictional, generic terms; no client names, no figures with symbols, and any scale claim written in words.

## §5 Clients section

Eyebrow "Our Clients", serif headline "Conquering complexity", and a paragraph about clients facing complexity on every front and the firm acting as their compass. Five audience cards follow: Asset Owners, Alternative Asset Managers, Banking Clients, Investors, and Corporates and Financial Institutions. Each card has a labelled placeholder image area, a title, two lines of fictional copy, and a "More" link. Cards sit in a row on desktop and stack on mobile. Hover states reuse the 300ms ease listing transitions from the services section; no new motion is introduced here. The section closes with a "More about our clients" link.

## §6 Story section

A navy panel carries eyebrow "The Aldermont story" and a paragraph beginning with a founding year in the late nineteen-forties, written as a fictional claim: "Since nineteen forty-eight, we have shaped and pioneered the fund administration sector." The paragraph continues about becoming the operational backbone for clients while remaining independent and family-owned. A "Read more about us" link in white follows. A wide placeholder image band sits above or beside the text with the caption "Office photograph placeholder". No counters, no animated statistics, and no timeline widget were observed on the homepage; do not add them.

## §7 Insights section

Eyebrow "Our Insights" with three category tabs: Thoughts, Publications, News. Tab panes cross-fade: opacity transitions over 500ms ease. A publication tab control transitions all properties over 400ms ease between active and inactive states. The listing shows four cards mixing the categories. Each card has a category label, a title, a date, an excerpt, and a Read more link. Fictional examples in the observed shape: a podcast card titled "Podcast: a turbulent quarter start for hedge funds, with inflows holding strong", dated in December, with an excerpt naming a fictional head of hedge fund services; a monthly fund update publication card with performance figures written in words, for example "global macro strategies returned minus four and a half percent"; an award news card naming a fictional award for administrators serving funds above thirty billion dollars; and an attestation news card about completing a controls report for the twenty-third consecutive year. Dates are written out, for example "the third of December", or in a plain day month year form without inventing a real publication. A filters modal exists for the publications listing: its footer submit button transitions background-color and colour over 200ms ease.

## §8 Careers and contact

A careers banner with the serif headline "Join a company where culture counts" and a paragraph about being family-owned rather than faceless, developing people, and building a community. The call to action reads "Explore careers" and links to the careers overview. Beside the text, a labelled placeholder for a team photograph. Below it, a contact strip asks "Have a question or an inquiry?" with a Contact Us button. Buttons everywhere transition all properties over 300ms ease; the icon-button variant animates its before and after pseudo-elements over 300ms ease, and a play-button variant does the same for its triangle. Disabled buttons have transition all 0s and reduced opacity.

## §9 Footer, cookie alert, and modal pattern

The footer is navy #243953 with the wordmark, two social text links labelled LinkedIn and Instagram, a column of section links (Our Story, Our Services, Our Clients, Insights, Careers), and a legal row: Privacy, Terms of Use, Use of Cookies, Regulatory Disclosures, Public Statements, IT Support. The copyright line reads "Copyright the Aldermont Group Limited" with the current year. All footer links use the 300ms ease link transition and lighten toward #579db8 on hover.

A cookie alert bar is fixed to the bottom of the viewport. It slides up once: keyframes translateY from 100 percent to 0, duration 400ms, delay 1000ms, linear easing, confirmed in rendered capture at exactly those values. Its text explains cookie use with a "click here" link written mid-sentence, and an OK button dismisses it; dismissal is a plain hide with no measured exit animation, so do not invent one. A Close control also exists in the alert region.

One modal pattern serves search filters and similar dialogs. The overlay fades in over 300ms with cubic-bezier(0, 0, 0.2, 1) while the container slides in over 300ms on the same curve; closing reverses both with matching fade-out and slide-out keyframes at 300ms on the same curve. Focus is trapped inside while open and returned on close. An accordion pattern also exists in the design system: its open and close icons and its body children transition all properties over 300ms ease; use it for the careers FAQ if that block is included. A podcast player block exists with a play button transitioning transform and background-color, play and pause icons cross-fading opacity, a speed control, and a transcription toggle whose icon rotates, all at 300ms ease; include a static version of that player on the podcast card only if space allows, with the toggle expanding a fictional transcript paragraph.

## §8A Motion Table

| Trigger | Element / property | From → To | Duration / delay / stagger (ms) | Easing | Source |
|---|---|---|---|---|---|
| Page load, once | Cookie alert bar, transform translateY | 100% → 0 | 400 / 1000 delay | linear | CDP rendered and CSS keyframes |
| Carousel rotate | Carousel viewport, height | old panel height → new panel height | 200 / 0 | ease | CDP rendered, twice, and CSS measured |
| Scroll | Site header condense, all properties | tall → compact | 200 / 0 | linear | CSS measured |
| Hover / focus | Mega menu title, opacity | 0 → 1 | 300 / 0 | linear | CSS measured |
| Hover / focus | Mega menu description, opacity | 0 → 1 | 300 / 100 delay | linear | CSS measured |
| Hover / focus | Mega menu link column, opacity | 0 → 1 | 300 / 200 delay | linear | CSS measured |
| Hover | Links and link labels, all properties | navy → steel blue with rule shift | 300 / 0 | ease | CSS measured |
| Hover | Buttons, all properties | rest → hover fill | 300 / 0 | ease | CSS measured |
| Hover | Icon and play button pseudo-elements | rest → shifted | 300 / 0 | ease | CSS measured |
| Hover | Service and collection tiles, image and before rule | rest → navy wash, image scale | 300 / 0 | ease | CSS measured |
| Hover | Carousel prev/next and autoplay toggle | rest → highlighted | 300 / 0 | ease | CSS measured |
| Hover | Hero scroll prompt, all properties | rest → highlighted | 300 / 0 | ease | CSS measured |
| Click tab | Insights tab pane, opacity | 0 → 1 | 500 / 0 | ease | CSS measured |
| Click tab | Publication tab control, all properties | inactive → active | 400 / 0 | ease | CSS measured |
| Open modal | Modal overlay, opacity | 0 → 1 | 300 / 0 | cubic-bezier(0, 0, 0.2, 1) | CSS measured keyframes |
| Open modal | Modal container, transform | offset → resting | 300 / 0 | cubic-bezier(0, 0, 0.2, 1) | CSS measured keyframes |
| Close modal | Modal overlay and container | shown → hidden | 300 / 0 | cubic-bezier(0, 0, 0.2, 1) | CSS measured keyframes |
| Toggle | Accordion icons and body children | closed → open | 300 / 0 | ease | CSS measured |
| Toggle | Search filter checkbox chip, background-color | white → navy | 150 / 0 | ease | CSS measured |
| Toggle | Search filter header, all properties | collapsed → expanded | 400 / 0 | ease | CSS measured |
| Hover | Filter submit button, background-color and colour | rest → hover | 200 / 0 | ease | CSS measured |
| Filter change | Chooser and filter list, opacity | 0 → 1 | 300 / 0 | linear | CSS measured |
| Play / pause | Podcast play button and icons | play → pause cross-fade | 300 / 0 | ease | CSS measured |
| Reveal | Visually shown helper class, opacity | 0 → 1 | 300 / 0 | ease | CSS measured |

Rendered capture confirmed three events: the cookie alert slide at 400ms linear after a 1000ms delay, and the carousel viewport height transition at 200ms ease observed twice. Every other row is CSS-measured. The script bundle contains a carousel library and a modal library and no scroll-animation framework, no spring parameters, and no stagger literals beyond the mega-menu delays already listed; do not add scroll-triggered reveals that are not in this table. Form autofill styling uses a five-thousand-second background transition, a browser workaround rather than motion; it is excluded from the table and from the build. No reduced-motion stylesheet was measured in the reference; the reduced-motion rules in this specification are build requirements.

## Responsive

Below 1024px the desktop navigation is replaced by a mobile header: wordmark, a search toggle, and a menu toggle whose icon fades opacity over 200ms linear between open and close states. The opened mobile menu staggers its regions with opacity: the search row over 300ms linear with no delay, the primary links over 300ms linear with a 100ms delay, and the secondary links over 300ms linear with a 200ms delay, mirroring the desktop mega menu rhythm. Submenu parents show a chevron that rotates transform over 200ms ease, and submenu lists fade opacity over 300ms linear. At 390px wide the hero headline measures 50px and the document has no horizontal overflow; the full page is long, roughly seventy-eight hundred pixels of scroll height in the reference, so keep section spacing generous rather than compressing. Services and client grids collapse to one column below 768px and two columns between 768px and 1023px. The cookie alert spans the full width on mobile with the OK button below the text. Tap targets are at least 44px.

## What does not exist

- No animated statistics, counters, or charts on the homepage.
- No scroll-triggered reveal animations beyond the measured transitions; sections are simply present.
- No video hero and no background video anywhere on the page.
- No live chat, no newsletter form, no stock ticker, and no client portal content behind the Client Login link, which is a plain link.
- No dark-mode toggle; navy panels are fixed design, not a theme.
- No prices, fees, or product purchase flow of any kind.
- No map widget; office locations, if listed, are text city names only.
- No observed autoplay interval for the hero carousel; the six-second interval in this specification is a build choice.
- No exit animation on the cookie alert; dismissal is an instant hide.

## Build

Build one HTML file with embedded CSS and script. Semantic landmarks: header, nav with aria-expanded on mega-menu parents, main with one section per numbered block above, footer. The script has five jobs: mega-menu open and close with the three-step opacity stagger, mobile menu toggle with its matching stagger, hero carousel rotation with height transition and pause on hover or focus, insights tab switching, and the cookie alert show-after-delay plus dismiss. The modal pattern is implemented once and reused for the publications filters. Keep two easing tokens as custom properties: the standard ease used almost everywhere, and cubic-bezier(0, 0, 0.2, 1) for modal motion. Placeholder image areas are divs with fixed aspect ratios and centred captions so the layout never shifts while loading. Headlines use the serif stack, everything else the sans stack, and the navy #0c2340 carries headings, hero, story, and footer while #f1f2f1 alternates section backgrounds.

## Verify

Check the finished page against this list. The cookie alert slides up once, 400ms linear, starting one second after load, and dismisses instantly. Mega-menu title, description, and links fade in at 0, 100, and 200ms delays over 300ms linear each, with no sliding. The carousel viewport animates height over 200ms ease between panels and pauses on hover. Every link, button, and tile hover resolves in 300ms ease. Insights panes cross-fade over 500ms ease. The modal overlay and container run 300ms on cubic-bezier(0, 0, 0.2, 1) in both directions with focus trapped. At 390px wide the hero headline is 50px, the mobile menu staggers search, primary, and secondary regions at 0, 100, and 200ms, and there is no horizontal overflow. With prefers-reduced-motion enabled, the carousel stops, the alert appears without sliding, and transitions are instant. Finally, search the build for any real company or person name, currency symbol, currency code, real telephone number, or sentence-final example domain; there must be none.
