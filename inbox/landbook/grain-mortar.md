---
title: Kiln and Quill — Branding and Website Design Studio
sourceUrl: https://grainandmortar.com
siteType: Agency & Studio
author: tole
tags: branding, web-design, agency, portfolio, studio
---

# Kiln and Quill — Branding and Website Design Studio

## Role

You are a senior front-end engineer and brand designer building a polished, fictional branding and website design studio homepage. Work from this specification alone. Every studio name, client name, project, place, statistic, and contact detail must be the fictional sample content given here. Invent no real company, client, city claim, award, or accreditation.

## Goal

Build a single long-form studio homepage for "Kiln and Quill", a fictional independent studio that makes brands that work on the web and websites that work for the brand. The page should feel warm, editorial, and quietly playful: a cream ground, near-black ink, pale teal and deep green bands, a lime accent used sparingly, very large light serif display words, a clean grotesque sans for everything else, pill buttons, rounded project tiles, and one memorable hero in which small illustrated service icons orbit a large ampersand between the words "Branding" and "Websites". A visitor should understand the two offers in the first screen, browse a horizontal strip of recent work, read a short statement of character, see the kinds of clients and industries served, choose between the two service cards, and reach a dense footer with featured work, a newsletter field, and a contact invitation.

## Rules

- Use only the fictional studio name "Kiln and Quill" and the fictional client and project names in this brief. Do not use any real brand, domain, client, product, platform, or place name anywhere in copy, alt text, metadata, file names, or comments.
- All links must be in-page anchors or clearly fictional destinations ending in `.example`. The only email address allowed is `hello@kilnandquill.example`. Never use a real-looking address, phone number, or street address.
- Media must be labelled placeholder boxes or simple inline illustrations drawn in code, not external images or video files. Each placeholder states what the finished artwork should show, for example "[Placeholder image: theatre lobby with a new visual identity on posters]". Client logos in the marquee are fictional wordmarks typeset in text, never copied artwork.
- Never add a consent banner, consent wall, newsletter pop-up, chat widget, age gate, or promotional modal. The only form surfaces are the contact panel described in §2 and the footer newsletter field in §9.
- Colours are limited to the seven measured values in §1. Do not introduce additional hex colours; derive tints only with opacity of those colours over the cream ground or the deep green.
- Motion is limited to the measured rows in §8A. Anything listed as not recorded must stay still or use an instant state change; do not invent extra parallax, counters, cursor effects, or hover lifts with made-up timings.
- Keep the page fully responsive and keyboard accessible: visible focus states, semantic landmarks, a skip link, descriptive link text, sufficient contrast, a pause/play motion control, and a mobile menu and contact panel that open and close with buttons and the Escape key.
- Do not add pricing tables, checkout, login, search, blog cards, testimonials with named people, team biographies, or a FAQ accordion. The reference homepage does not present those as page sections.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum:

- Near-black ink `#030303` — primary text, the dark pill buttons, the ampersand, and outlines on the cream ground.
- Warm cream `#f7f5ee` — the page ground, the header ground at rest, and text on dark bands.
- Pale teal `#b3d6d3` — the anniversary badge disc, client wordmarks and industry text on deep green, and quiet card fills.
- Deep green `#242d29` — the work-strip band and other dark section grounds, with pale teal text on top.
- Lime `#dbe976` — the single bright accent: selected states, focus emphasis on dark grounds, and small highlights only; never body text on cream.
- Brass `#cab162` — secondary accents, rules, and small illustrated details in the orbiting icons.
- Soft orange `#ff8652` — sparing warm highlights in illustration placeholders and tiny markers only; never a full section background.

Type character, described without proprietary names: display words and large statements use a light, high-contrast serif with tight letter-spacing, set very large — the hero words reach roughly 120 pixels on desktop and never drop below about 48 pixels before the mobile layout takes over. Everything else uses a neutral grotesque sans at a comfortable reading size with relaxed line-height: navigation, descriptors under the hero words, project titles and tags, industry names, footer columns, and form labels. Small labels and tags are sans, modest size, sometimes uppercase with light tracking. Buttons are sentence case, medium weight, fully rounded pills. The ampersand between the hero words is a drawn glyph, larger than body text but far smaller than the display words, centred in the orbit.

Layout rhythm: a wide centred column close to the viewport edges with generous side gutters on desktop, sections separated by large vertical padding, and alternating cream, deep green, and pale teal grounds so the page reads as stacked colour bands. Cards and project tiles have generously rounded corners. The header is fixed and recolours itself to match the band passing beneath it.

## §2 Header, anniversary banner, and contact panel

A slim anniversary message bar sits at the very top, above or integrated with the header, carrying a short celebratory line in the spirit of "15 years! This year we celebrate millions of minutes in business — new brand, new website, same us." The message scrolls or rotates through two or three playful variants (see §8A) and links to a fictional anniversary page at an `.example` destination. Keep the wording fictional and do not state a real founding date.

Below it, a fixed header about 70 to 80 pixels tall: on the left, a compact wordmark combining the words "Kiln", a drawn ampersand, and "Quill" in the sans with the ampersand as the visual hook; on the right, navigation links labelled "Work", "Brand", "Web", and "About", then a filled pill button labelled "Contact" or "Reach out". As the visitor scrolls, the header ground and text swap between the cream, deep green, and near-black treatments so it always matches the band beneath, and it may hide on downward scroll and return on upward scroll using only the measured timing in §8A. On mobile the links collapse behind a hamburger button labelled "Menu" that opens a full-height panel with the same links large, plus the contact pill.

Activating "Contact" or "Reach out" anywhere on the page opens a contact panel over the page, headed "How can we help?", with a close button. The panel contains a fictional enquiry form: first name, last name, email, location, company, a "What are you looking for?" checkbox group (Branding, Website, Other), a short project description area, a "How did you hear about us?" select with generic options (web search, social media, word of mouth, referral, other), a newsletter opt-in checkbox, and a pill "Submit" button. A short privacy line under the form links to a fictional privacy page. The form is a front-end replica only: submitting shows a polite fictional confirmation and sends nothing anywhere. Budget and timeline questions may appear as simple pill-choice groups in the spirit of the reference, with fictional ranges, but keep them optional.

A small "Pause motion / Play motion" toggle is available near the top of the page for visitors who want the orbiting icons and marquees stopped; it must actually stop every looping animation in §8A.

## §3 Orbit hero

The hero sits on the cream ground, centred, roughly 860 pixels wide at most with a wide aspect ratio, and generous space above and below. In the middle is a large drawn ampersand. Around it, an elliptical orbit ring carries a set of small illustrated service icons — simple line-and-shape drawings in the palette suggesting website design, brand strategy, content strategy, naming, illustration, photography direction, development, and accessibility — each in a small pale disc or unframed, evenly spaced along the ring. On the left of the ring, the display serif word "Branding" with the descriptor "We make brands that work on the web." beneath it; on the right, the word "Websites" with "and websites that work for your brand." beneath it, right-aligned. A soft cream radial fade sits behind each word block so the ring passes behind the text without hurting legibility. An accessible heading, visually hidden if needed, names the fictional studio and its two offers. There is no hero button, statistic, or client logo in this section; the two words and the orbit carry it. Entrance and orbit motion follow §8A only.

## §4 Work strip

A deep green band containing a horizontal strip of recent project tiles that the visitor can scroll or drag sideways, with the strip continuing past the right edge to invite movement. Each tile is a large rounded placeholder image or muted looping placeholder panel, with the fictional project name in pale teal beneath or overlaid and small tags such as "Brand", "Web", or both. Use seven fictional projects in this spirit: "Harbourlight Theatre — Web", "Fable and Fern — Brand, Web", "Juniper Social Club — Brand, Web", "Willow Creek Vineyard — Brand, Web", "Northbeam Streaming — Brand", "Elmwood Public Schools — Brand", and "Trailhead Cyber School — Web". Every tile links to a fictional `.example` case-study destination. Placeholder labels describe the intended artwork, for example "[Placeholder image: performing-arts homepage on a laptop in a theatre lobby]". No arrows, dots, autoplay timing, or captions beyond name and tags unless §8A records them.

## §5 Statement and anniversary badge

Back on cream, a large light-serif statement, balanced across lines and no wider than about 900 pixels, in the spirit of: "Great work gets us hired, but our process, character, and relationships keep us in business." Under it, a near-black pill button labelled "About us" linking to a fictional `.example` destination. Overlapping the boundary into the next band, at the right side, sits a round pale teal badge about 160 pixels across on mobile and 260 on desktop, with circular fictional text around a simple mark, in the spirit of "Fifteen years of making brands and websites", linking to the fictional anniversary page. The badge is a link with a clear accessible name. Its rotation or entrance, if any, follows §8A only.

## §6 Clients and industries

A deep green band. First, a heading pair: a serif line "We've helped folks" followed by a smaller sans phrase "big and small" on the same baseline. Beneath, two rows of fictional client wordmarks in pale teal, typeset as text in varied weights and cases, moving as a slow marquee (see §8A) with the rows offset from each other. Use clearly fictional names such as "Harbourlight", "Juniper Club", "Northbeam", "Elmwood Schools", "Willow Creek", "Trailhead", "Fable and Fern", and "Copperline". Each wordmark is decorative text with an accessible label naming it as a fictional client placeholder; do not imitate any real logo.

Then a second heading in the spirit of "Industries we've served", with the word "disrupted" shown struck through or swapped for "served" as a playful editorial joke, followed by a wrapping list or slow marquee of eight industry links in pale teal: "Arts and entertainment", "Conferences and events", "Food and beverage", "Nonprofit and education", "Professional services", "Real estate and development", "Retail and consumer goods", and "Software and technology". Each links to a fictional `.example` filtered-work destination. Keep the list readable when motion is paused.

## §7 Services

On cream or pale teal, a serif heading "Our services" above two very large square cards side by side on desktop, stacked on mobile, with a clear gap between them. The left card is a rounded placeholder artwork panel labelled "[Placeholder image: brand identity boards, stationery, and signage in cream, brass, and near-black]" with the single word "Brand" set huge in near-black across its centre; the right card is a contrasting placeholder panel labelled "[Placeholder image: website screens in deep green and pale teal]" with the word "Web" set huge in pale teal. Each whole card is one link, to fictional `.example` branding and websites destinations respectively, with an accessible name such as "Branding" and "Websites". Any cascading or repeating-letter hover treatment follows §8A only; without motion evidence the word simply sits centred and still.

## §8A Motion Table

Rendered evidence was captured on desktop (1440×900) and mobile (390×844). Only the measured rows below may move; anything marked not recorded must stay still or change instantly. Durations, delays, and easings are the values reported by the rendered capture; no timing has been inferred for unobserved behaviour.

| Trigger | Element | Effect | Duration | Delay | Easing | Evidence |
|---|---|---|---|---|---|---|
| Page load | Hero display word "Branding" | Masked rise into place | 900ms | 300ms on desktop and mobile | cubic-bezier(0.22, 1, 0.36, 1) | Rendered capture, both viewports |
| Page load | Hero display word "Websites" | Same masked rise, staggered after the first word | 900ms | 600ms desktop; 950ms mobile | cubic-bezier(0.22, 1, 0.36, 1) | Rendered capture, both viewports |
| Page load | Central ampersand | Fades and scales in with a slight overshoot | 500ms | 1000ms desktop; 800ms mobile | cubic-bezier(0.34, 1.56, 0.64, 1) | Rendered capture, both viewports |
| Page load | Hero descriptors | Fade and settle in after the words | 600ms | 1200ms and 1300ms desktop; 600ms and 1250ms mobile | ease-out | Rendered capture, both viewports |
| Page load, then idle | Orbiting service icons on the ring | Travel around the elliptical ring | not recorded | not recorded | not recorded | No distinct rendered event for the orbit period was captured; keep the ring still unless a period is supplied |
| Idle loop | Anniversary message bar | Messages scroll through their variants in a continuous loop | 30000ms | 0ms | linear, infinite | Rendered capture, both viewports |
| Idle loop | Work strip track | Slow horizontal marquee | 60000ms | 0ms | linear, infinite | Rendered capture, both viewports |
| Idle loop | Client wordmark rows | Slow horizontal marquee | 40000ms at capture start on both viewports; the desktop track later reported 62633ms, so treat the period as width-dependent rather than fixed | 0ms | linear, infinite | Rendered capture, both viewports |
| Idle loop | Industry list | Slow horizontal marquee | 40000ms | 0ms | linear, infinite | Rendered capture, desktop; not recorded on mobile |
| Idle loop | Mobile contact pill beacon | Soft pulse behind the pill | 2000ms | 0ms | ease-out, infinite | Rendered capture, mobile |
| Scroll / hover | Header and navigation links | Link colour cross-fades as bands pass beneath and on hover | 400ms desktop; 300ms mobile | 0ms | ease | Rendered capture, both viewports |
| Hover | Links | Small vertical transform transition | 300ms | 0ms | ease-in-out | Rendered capture, both viewports |
| Click | Pause motion / Play motion toggle | Background-colour and colour cross-fade | 300ms | 0ms | ease | Rendered capture, both viewports |
| Scroll into view | Work strip cards | Opacity fade | 300ms | 0ms | ease | Rendered capture, mobile |
| Scroll into view | Portfolio tile imagery | Transform settle on the tile image | 700ms | 0ms | cubic-bezier(0.22, 1, 0.36, 1) | Rendered capture, mobile |
| Scroll into view | Portfolio tile video panels | Transform settle | 350ms | 0ms | ease | Rendered capture, mobile |
| Hover | Pill buttons | Background-colour cross-fade | 300ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture, mobile |
| Click "Contact" or "Reach out" | Contact panel | Panel and backdrop entrance | not recorded | not recorded | not recorded | Not opened during capture |
| Scroll into view | Statement heading, section headings, service cards | Split-text or fade-up reveals | not recorded | not recorded | not recorded | No distinct rendered event captured |
| Hover | Service cards "Brand" and "Web" | Cascading repeated-letter treatment | not recorded | not recorded | not recorded | No rendered event captured |
| Idle loop | Anniversary badge | Rotation or pulse | not recorded | not recorded | not recorded | No rendered event captured |

Respect `prefers-reduced-motion` and the pause/play toggle by removing every loop, marquee, orbit, and entrance above, leaving all content fully visible and readable in its final position.

## §9 Footer

A dense footer on a dark ground — near-black or deep green — with pale teal and cream text. At the top, three navigation columns: "Work" (All work, then a few industry links), "Services" (Branding, Custom websites, What a website costs, Nonprofit and arts websites, Accessible websites, Website maintenance), and "Studio" (About us, Our first fifteen years, Reach out). Beside or below them, a "Featured work" block with a "See all work" link and four small square tiles with fictional project names and one-line descriptions, for example a performing-arts website, a media-software brand and website, a social-club brand and website, and a vineyard brand and website, each linking to `.example` destinations.

The lower footer carries the fictional email `hello@kilnandquill.example`, three generic social links labelled by type only (photo sharing, design portfolio, professional network) pointing to `.example` destinations, and a newsletter block headed "Newsletter" with an email field and a subscribe button that confirms fictionally and sends nothing. A legal row finishes the page: a copyright line naming the fictional studio as a branding and custom website studio, plus generic links labelled "Privacy policy", "Terms and conditions", "Accessibility", and "For humans", all to `.example` destinations or in-page anchors. A "Back to top" control may sit at the footer's edge.

## Responsive

Breakpoints measured in the stylesheet cluster around 1279, 1023, 1000, 950, 768, 750, 650, and 640 pixels; honour that rhythm rather than inventing new widths. Above roughly 950 pixels, the header shows its full navigation, the hero words sit left and right of the orbit ring, the work strip runs horizontally, the two service cards sit side by side, and the footer columns run across. At and below roughly 950 pixels, the hero stacks: "Branding" with its descriptor first, then the ampersand, then "Websites" with its descriptor, with the orbit ring behind or between them and fewer icons visible. At and below roughly 768 pixels, the header collapses to the hamburger pattern, service cards stack full width, industry links wrap into a readable list, the anniversary badge shrinks toward 160 pixels, and footer columns wrap two by two before stacking at small phone widths around 640 pixels and below. Headline sizes step down at each breakpoint so no display word overflows. Rendered page height was measured at 4280 pixels on desktop (1440×900) and 5989 pixels on mobile (390×844); tablet behaviour is not recorded, so verify manually at 1440, 1024, 950, 768, 640, and 390 pixel widths before shipping.

## What does not exist

There is no pricing table, no testimonial carousel, no named real client logos, no blog or news grid, no FAQ accordion, no search box, no login, no live chat, no newsletter pop-up, no consent banner to replicate, no map, and no social-media feed. The contact panel and the footer newsletter field are the only forms. Client wordmarks, projects, the anniversary claim, and all statistics are fictional samples, and no real company, client, place, address, or platform appears anywhere. If a component is not described in this specification, leave it out rather than inventing it.

## Build

Build one self-contained page with semantic landmarks: a skip link, header with nav, main with one section per numbered part above, and footer. Use CSS custom properties for the seven palette values and reuse them everywhere; no other hex values may appear in the stylesheet. Placeholder artwork is a rounded box with a palette fill, a dashed inner border, and centred label text describing the intended image; give each `role="img"` and an `aria-label` matching its label. The orbiting icons and the ampersand are inline SVG drawings using `currentColor` and the palette. The mobile menu button and the contact panel toggle `aria-expanded`, move focus sensibly, close on Escape, and animate only with the §8A timings. The pause/play motion toggle stops and resumes every looping animation and remembers nothing beyond the visit. All interactive elements show a clear focus ring, lime on dark grounds and near-black on cream. Keep total page weight light: no external fonts, images, scripts, or trackers are required; system serif and sans stacks approximating the described light serif and grotesque characters are acceptable.

## Verify

Check the finished page against this list before calling it done. One: search the source for any real brand, domain, client, platform, person, or place name from outside this brief — there must be none, and every external-looking link ends in `.example`. Two: count distinct hex colours in the stylesheet — seven or fewer, exactly the §1 set. Three: confirm every image is a labelled placeholder, every client wordmark is fictional text, and every icon has an accessible name or is hidden from assistive technology. Four: resize through desktop, tablet, and phone widths; no horizontal scrolling except inside the work strip, the hero words stack cleanly on mobile, service cards stack, and footer columns wrap. Five: open and close the mobile menu and contact panel by keyboard alone, submit the fictional form, and confirm the pause/play toggle and reduced-motion setting stop all loops and marquees. Six: compare every animation on the page against §8A — durations and easings must match the measured rows, and nothing listed as not recorded may move. Seven: read the page top to bottom and confirm the section order — banner, header, orbit hero, work strip, statement and badge, clients and industries, services, footer — with no pricing, testimonial, FAQ, banner, or pop-up added.
