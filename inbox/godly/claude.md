---
title: Lumen Quill Thinking Partner
sourceUrl: https://claude.com
siteType: landing-page
author: tole
tags: [ai-assistant, pricing, serif, minimal, landing]
---

# Lumen Quill Thinking Partner

## Role
You are a front-end builder recreating a calm, editorial landing page for a fictional AI thinking-partner product. Build one self-contained page with semantic HTML, CSS, and a small amount of vanilla JavaScript for menus, pricing toggle, and FAQ disclosure. No frameworks, no external assets, no real logos or photography.

## Goal
A visitor should immediately understand the offer, see three ways to sign in, compare four subscription tiers, and find answers to three common questions. The mood is quiet, bookish, and confident: warm paper background, large serif headline, restrained clay-orange accent, generous whitespace, and hairline dividers instead of heavy shadows.

## Rules
- Use only the fictional brand, people, prices, and copy specified here.
- Every visual media slot is a labelled placeholder box with a dashed border and centred caption text; never hotlink images.
- Links point to in-page anchors or `.example` addresses only, for example hello@lumenquill.example.
- Do not add a cookie or consent banner, popup, chat widget, testimonial carousel, or newsletter modal.
- Respect `prefers-reduced-motion`: disable reveals and slide-ins entirely.
- Keep interactive elements keyboard reachable with visible focus rings.

# Replica Specification

## §1 Palette and type
Measured palette, seven values maximum: warm paper `#faf9f5` page background; soft panel `#f0eee6`; hairline `#dedcd1`; muted warm grey `#87867f` for secondary text; near-black warm ink `#141413` for body text; clay `#d97757` for the primary accent and small marks; deeper clay `#c6613f` for accent hover states. Everything else is described in words: white cards, pale peach tints, and soft sage or sky tints only inside placeholder boxes.
Type by character, never by proprietary name: display headings in a warm, slightly old-style serif with tight leading and balanced wrapping; interface and body copy in a clean humanist sans; tiny labels, prices' fine print, and placeholder captions in a neutral monospace. Headline scale is fluid, roughly 3rem on small screens rising to about 4.5rem on desktop. Body copy sits near 1rem with 1.6 line height. Eyebrow labels are 0.75rem, uppercase, letter-spaced.

## §2 Announcement bar and navigation
A slim top strip on the soft panel colour carries a small "Latest news" eyebrow, one line announcing a fictional proactive agent feature, and a "Learn more" text link with an arrow. Below it, a sticky header on the paper background holds a simple asterisk-like clay mark plus the wordmark "Lumen Quill" at left; centre nav items labelled Product, Developers, Enterprise, Resources, and Pricing, each opening a dropdown panel on hover or focus with two columns of fictional links; and at right a quiet "Log in" link, a "Contact sales" link, and a solid ink pill button "Try Lumen Quill". Dropdown panels are white, hairline-bordered, softly rounded, with grouped headings in muted uppercase and link rows that tint on hover. On mobile the centre nav collapses behind a three-line menu toggle.

## §3 Hero and sign-in card
The hero is a centred single column with very generous top padding. A huge serif headline reads "Question what comes next" and a one-line sans subhead reads "Your thinking partner for big ambitions". Directly beneath sits a white sign-in card, maximum width about 26rem, hairline border, rounded corners near 1rem, containing three stacked full-width secondary buttons: "Continue with a social account", "Continue with email", and "Continue with single sign-on", each with a small generic glyph placeholder at left. Under the buttons, fine print in muted grey explains that continuing acknowledges the privacy policy and occasional product emails, with the policy words underlined as a link. Below the card, a quiet text link offers a desktop app download. No hero image; the typography and card carry the section. A labelled placeholder box may sit far below the fold only if needed for rhythm, captioned "Product conversation placeholder".

## §4 Pricing plans
A section headed "Explore plans" in serif, with a two-option segmented toggle labelled "Individual" and "Team and Enterprise". Four tier cards in a row on desktop, stacking on mobile: "Starter" free for everyone; "Plus" for everyday work at a fictional 17 units per month billed annually or 20 monthly; "Studio" for all-day work at 100 per month; "Summit" for the longest tasks at 200 per month. Each card has the tier name, a one-line audience note, a large price, billing fine print, a full-width button ("Try Lumen Quill"), a "No commitment, cancel anytime" note on paid tiers, and a checklist of five to seven features with small check marks, such as chat on web and mobile, web search and file creation, memory across conversations, connected tools, projects, higher usage limits, early access, and priority access at busy times. One card may carry a small clay "New" tag beside a feature. Under the grid, muted fine print covers usage limits, tax exclusion, and that prices may change. Cards are white with hairline borders; the recommended tier is distinguished only by a slightly stronger border, not a loud colour fill.

## §5 FAQ
A narrow column headed "FAQ" in serif, followed by three disclosure rows separated by hairlines: "What is Lumen Quill and how does it work?", "What should I use it for?", and "How much does it cost to use?". Each row is a button with a plus/minus indicator; expanding reveals two short paragraphs of fictional explanatory copy and, where relevant, an underlined "Learn more" link. Only the height and opacity animate; content is present in the DOM for assistive technology with proper expanded state.

## §6 Footer
A wide footer on the paper background with the clay mark and wordmark, then many link columns grouped under muted uppercase headings such as Products, Capabilities, Models, Enterprise, Developers, Resources, Help and security, Company, and Terms and policies. Every link is fictional and points to an in-page anchor. A bottom row carries a fictional copyright line, a contact address hello@lumenquill.example, and small text links for privacy and terms. Column count collapses gracefully from five or more across to two, then one.

## §8A Motion Table
Rendered-animation capture (desktop 1440×900 and mobile 390×844) recorded genuine animation events in both viewports. Every duration and easing below is measured from that capture; anything not listed is not recorded. A promotional toast overlay was present during capture; its motion is excluded here and no toast is built.

| Trigger | Element | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- |
| Page load | Header bar | Slides down into place | 1000 ms | cubic-bezier(0.25, 1, 0.5, 1) | CDP capture |
| Page load | Main column reveal | Opacity and transform transition, delayed start | 1000 ms, delay 400 ms | cubic-bezier(0.25, 1, 0.5, 1) | CDP capture |
| Page load | Headline words | Opacity fade, staggered delays of 0 ms and 200 ms observed | 1000 ms | cubic-bezier(0.25, 1, 0.5, 1) | CDP capture |
| Page load | Sign-in card reveal | Opacity and transform transition, delayed start | 750 ms, delay 200 ms | cubic-bezier(0.25, 1, 0.5, 1) | CDP capture |
| Page load | Hero media placeholder region | Opacity and transform transition | 800 ms | cubic-bezier(0.25, 1, 0.5, 1) | CDP capture |
| Hover / focus | Text links | Colour and underline colour shift | 500 ms | cubic-bezier(0.19, 1, 0.22, 1) | CDP capture |
| Hover / focus | Buttons | Text colour 100 ms; background and shadow 200 ms | 100–200 ms | ease-in-out | CDP capture |
| Hover / focus | Navigation dropdown trigger | Text colour shift | 500 ms | cubic-bezier(0.19, 1, 0.22, 1) | CDP capture |
| Dropdown open | Navigation caret | Colour shift and rotation transform | Colour 500 ms; transform 750 ms | cubic-bezier(0.19, 1, 0.22, 1) | CDP capture |
| Dropdown open | Navigation panel | Opacity, transform, and visibility transition | 200 ms | ease | CDP capture |
| Hover / focus | Navigation panel links and buttons | Colour and background colour shift | 250 ms | ease | CDP capture |
| Hover / focus | Footer section links | Colour shift | 200 ms | ease | CDP capture |
| Pricing toggle | Segmented toggle buttons and indicator | Button colour 100 ms; background and indicator opacity 200 ms | 100–200 ms | ease-in-out | CDP capture |
| Menu toggle (mobile) | Toggle lines | Colour, opacity, width, and transform transitions | 300 ms | cubic-bezier(0.165, 0.84, 0.44, 1) | CDP capture |
| Menu open (mobile) | Navigation panel | Panel opens | 800 ms | cubic-bezier(0.645, 0.045, 0.355, 1) | CDP capture |
| Menu open (mobile) | Navigation sections | Fade and rise, delays from 320 ms to 920 ms in 80 ms steps | 400 ms | cubic-bezier(0.25, 1, 0.5, 1) | CDP capture |
| Menu close (mobile) | Navigation panel | Panel closes | not recorded | not recorded | Unobserved |
| Scroll reveal | Section blocks | Reveal on scroll | not recorded | not recorded | Unobserved |
| FAQ toggle | Answer region | Height and opacity disclosure | not recorded | not recorded | Unobserved |

## Responsive
Desktop at 1440×900: centred hero, four pricing cards across, multi-column footer, dropdown navigation. Breakpoints measured in the stylesheets cluster near 30rem, 35.4rem, 41.4rem, 47.9rem, 52.1rem, 61.9rem, 65.6rem, and 75rem. Below roughly 62rem pricing cards wrap two per row; below roughly 48rem they stack, the header nav becomes a toggle-driven panel, and the headline shrinks fluidly. Mobile at 390×844: single column throughout, sign-in card full width with comfortable side padding, footer columns two across then one, tap targets at least 44px tall. Nothing may overflow horizontally at either size.

## What does not exist
No cookie or consent banner. No popup, modal, or chat widget. No photography, video, or real logos — placeholder boxes only. No testimonials, logo wall, statistics band, blog cards, or search field on this page. No dark-mode toggle in the visible interface. No shopping cart or checkout flow; pricing buttons are inert links.

## Build
Produce a single HTML file with embedded CSS and JavaScript. Structure: announcement strip, header with dropdowns and mobile toggle, main with hero/sign-in, pricing with segmented toggle, FAQ disclosures, and footer. Implement reveals with an intersection observer adding a visible class, honouring the durations above and reduced-motion preferences. Dropdowns open on hover and focus-within; the mobile panel toggles with aria-expanded; FAQ buttons toggle aria-expanded and hidden regions. Use CSS custom properties for the seven measured colours and the two easing curves.

## Verify
Check at 1440×900 and 390×844: headline, subhead, and three sign-in buttons visible without overlap; pricing shows four tiers with prices and checklists; FAQ expands and collapses by mouse and keyboard; mobile menu opens and closes; no horizontal scroll; focus rings visible; reduced-motion removes animation; every link is an anchor or `.example` address; no external requests are made; placeholder boxes are labelled and dashed.
