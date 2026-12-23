---
title: Harbourline Printworks
sourceUrl: https://www.d-p-i.co.uk/
siteType: Business & Services
author: tole
tags: print shop, e-commerce, local business, services, same-day
---

# Harbourline Printworks

## Role

You are a front-end developer building a single-page marketing and shop site for a fictional family-run print company. Recreate the structure, rhythm, and motion described below with entirely invented branding and copy.

## Goal

A long, practical, conversion-led homepage: a slim notice bar, a clear header with a shop call to action, a confident hero, an eight-card services grid, a people-led advice section, proof points, a hospitality offer, a shop-by-product area with purchasable cards, a three-step same-day process, testimonials, and a detailed footer. The tone is warm, plain-spoken, and expert — speed without losing craft.

## Rules

- All brand names, people, places, prices, and copy are fictional; write fresh text in the spirit described, never copying real-world wording.
- Media are labelled placeholder boxes with descriptive captions, never external images.
- Contact details use `.example` addresses only, for example `hello@harbourline.example`.
- Do not build a consent banner of any kind.
- Keep the page fast and legible: generous white space, strong headings, obvious buttons, no decorative clutter that slows scanning.

# Replica Specification

## §1 Palette and type

Measured colours, seven at most: paper white `#ffffff`, ink black `#000000`, soft charcoal `#272727`, warm off-white `#fafafa`, pale panel grey `#f6f6f6`, muted mid-grey `#a9a9a9`, and a signal red `#f0523d` reserved for small numbered markers and tiny accents. Some full-width bands use a warm sand tone and one deep moss-green band for contrast; describe those in words and keep them muted so black text stays readable. Body text is charcoal on white; reversed sections use white text on the dark band.

Typography is a neutral grotesque sans-serif throughout — no display face, no serif. Headings are large, tight, and sentence-case, with the main headline around 3.8rem on desktop stepping down fluidly. Body copy sits near 1.1rem with comfortable line-height. Eyebrow labels and button text are smaller, around 0.8–0.9rem, with buttons in a clear, slightly tracked style. Corners are mostly square on cards and panels, with a few feature blocks using a large asymmetric radius (rounded top corners, one rounded bottom corner) and pill-shaped primary buttons.

## §2 Notice bar and header

A slim dark notice bar runs across the very top with one centred line of seasonal opening-hours text and a small close control at the right. Below it, a white header holds the wordmark at the left, a short navigation (Home, Get in Touch, Our Story, Services), a cart indicator showing zero, and a filled pill button labelled "Shop Now". The header stays calm and uncluttered; on small screens the navigation collapses behind a menu button while the shop action remains reachable.

## §3 Hero

A two-part hero: a large headline in two beats — a place-led first line, then a benefit line along the lines of "fast when you need it, expert when it matters" — followed by a short paragraph about a family-run team with decades of experience, same-day collection, and help getting any job right. Two buttons sit side by side: a primary "Talk to us about your project" and a secondary "Order Online". Beside or below the text, a wide labelled placeholder box shows the workshop: presses, paper stacks, and finished work. The hero feels bright and open, with the headline doing the heavy lifting.

## §4 Services grid

An "Our Services" heading with a short strapline about quality, speed, and locality introduces eight service cards in a responsive grid: same-day express printing, signage and graphics, fine-art printing, bespoke printing, online ordering, events, artwork correction, and document printing. Each card has a labelled image placeholder, a bold title, two or three lines of plain description, and a simple text link such as "Find out more". Cards are flat white or pale grey with square corners and even padding; the grid reads like a well-organised catalogue rather than a gallery.

## §5 Advice from the team

A warmer, editorial section on a sand-toned band: a heading about print advice from people who have done it for decades, a first-person paragraph from the fictional owner explaining that they oversee every job, that the team is local and family-run, and that customers can ask about paper, finish, or files before spending anything. A portrait placeholder box sits alongside, and a single button invites the visitor to talk to the owner by name. Three smaller offer blocks follow — events and urgent print, hospitality, and bespoke work — each with a short paragraph and its own call to action.

## §6 Why choose us

A proof strip with four bold claims in a row: same-day printing with a late-morning order cut-off, printed in house at the local workshop, collect or deliver, and decades serving local businesses and artists. Each claim pairs a large uppercase label with one supporting line. Below, a paragraph names the kinds of customers served — businesses, agencies, retailers, event organisers, and artists — and a hospitality sub-section explains fast menu reprints when prices or specials change, with a short checklist and a link to explore hospitality print.

## §7 Shop by product

A "Shop by product" section presents purchasable product cards — small flyers, posters, fine-art prints, and similar staples — each with a labelled placeholder image, a title, a "from" price in fictional currency amounts, and a quick-view affordance. One featured product area expands into detail: what the product suits, file-setup guidance (trim size, bleed, colour mode, safe margins), paper and finish options, turnaround notes, and selectors for material, quantity, size, and sides with an "Add to cart" button. Keep this practical and specification-led, like a real print counter translated to the web, but with invented figures throughout.

## §8 Same-day process and testimonials

A "Need it today? Here's how" section lays out three numbered steps with red circular markers: choose the product and options online; upload artwork by the late-morning cut-off or email it for a check; collect the same day from the shop or arrange local delivery. A note covers Friday availability and opening hours, with a primary button to start a same-day order. Below, three short customer testimonials with invented names and dates sit in a simple row, followed by a service-area paragraph and a footer with policy links, opening hours, a fictional address, phone-style contact line, and the `.example` email.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Scroll into view / load | Product and content cards | Fade in while settling from a slight offset (opacity + transform) | 1000ms | ease |
| Scroll into view / load | Card and grid images | Opacity fade-in | 1000ms | ease |
| Hover | Buttons and add-to-cart controls | Background-colour and text-colour swap | 100ms | linear |
| Hover | Text links | Opacity shift | 100ms | linear |
| Focus / hover | Form field outline frame | Border width grows on all four sides | 75ms | cubic-bezier(0.33, 1, 0.68, 1) |
| Focus / hover | Form field outline frame | Border colour transitions | 200ms | cubic-bezier(0.33, 1, 0.68, 1) |
| Load | Hero slideshow track | Opacity fade-in | 300ms | ease |

Anything not listed here — menu opening, cart drawer, quick-view overlay, testimonial rotation — was not recorded; keep those interactions simple and instant rather than inventing timings.

## Responsive

The layout is built around a main breakpoint near 767–768px, with secondary steps around 1024px and smaller adjustments near 432–640px. Desktop shows multi-column service and product grids, a side-by-side hero, and the four proof claims in one row. Below the main breakpoint, grids collapse to one or two columns, the hero stacks with full-width buttons, navigation moves behind a menu control, and the proof strip wraps. Honest limit: the small-viewport observation was partial, so treat exact mobile spacing and ordering as inferred from the breakpoints rather than verified pixel-for-pixel; prioritise legibility, tap-target size, and keeping the shop and same-day actions prominent.

## What does not exist

No consent banner, no pop-up discount modal, no live-chat widget, no video hero, no parallax scrolling, no animated counters, no dark-mode toggle, and no blog feed on the homepage. There is no account dashboard in scope — only the cart indicator and product selectors.

## Build

Build one self-contained page with semantic sections in the order above, placeholder boxes with visible labels for every image, working in-page anchors for the navigation, selectable product options that update a summary line, and a cart count that increments when "Add to cart" is pressed. Implement the motion table exactly: one-second ease fades with a gentle transform settle for cards and images as they enter the viewport, 100ms linear colour swaps on buttons and links, and the two-stage form-outline transition. Respect reduced-motion preferences by disabling the fades.

## Verify

Check that the headline hierarchy reads clearly at desktop and mobile widths, all eight service cards and the product selectors are usable by keyboard, buttons show the 100ms colour change on hover and focus, cards fade in once at 1000ms without replaying on every scroll, the notice bar can be dismissed, no consent banner exists anywhere, every contact detail uses `.example`, and no real brand, place, or person is named anywhere on the page.
