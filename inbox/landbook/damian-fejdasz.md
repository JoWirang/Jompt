---
title: Marek Voss — Product Designer Portfolio
sourceUrl: https://damianfejdasz.pl
siteType: Portfolio
author: tole
tags: portfolio, product-design, minimal, orange-accent, scroll-motion
---

# Marek Voss — Product Designer Portfolio

## Role

You are a front-end developer building a single-page portfolio for a fictional senior product designer. Reproduce the structure, proportions, rhythm, and interaction character described below with entirely fictional copy, people, clients, and projects. Do not copy any real name, client, employer, project, logo, or contact detail from the reference.

## Goal

Create a calm, editorial, judgment-led portfolio that sells clarity rather than decoration. The page should feel like a precise product surface: warm off-white paper, near-black ink, hairline rules, small mono labels, very large tight sans-serif headlines, one saturated orange accent used sparingly, and a floating dock navigation that stays present while the visitor scrolls through mission, selected work, working method, services, biography, trusted-by logos, and contact.

## Rules

- Use only the fictional names and copy invented for this build; every project, company, statistic, and person is illustrative.
- Keep the layout single-column and section-numbered, with generous white space and hairline dividers instead of heavy cards everywhere.
- Use labelled placeholder boxes for all photography, project imagery, avatars, and logos; never hotlink real media.
- Contact actions use a fictional address such as hello@marekvoss.example and placeholder booking links ending in .example.
- Respect reduced-motion preferences: content must never stay hidden if motion is disabled or scripts fail.
- Do not add a cookie or consent banner, a newsletter popup, a chat widget, pricing tables, a blog, or an e-commerce cart; none belong on this page.
- Keep hover effects subtle and keyboard focus visible; interactive elements must remain usable by touch.

# Replica Specification

## §1 Palette and type

Measured palette, limited to seven values: warm paper #fbfbf9, near-black ink #101010, deep blue-black #02060a, hairline grey #e9e9e9, mid neutral #f4f4f4, muted text grey #757575, and saturated orange accent #ff5900. The page is overwhelmingly paper and ink; orange appears as a small glowing icon tile, status dots, and tiny highlights rather than large fields. Dark sections invert to deep blue-black with off-white text and translucent white hairlines. Shadows are soft and diffuse, never hard offset blocks. Corners are gently rounded on surfaces and controls, roughly in the 6–16px range, with larger framing radii on major panels.

Typography pairs a clean neo-grotesque sans-serif for headlines and body with a technical monospace for eyebrow labels, section numbers, tags, metadata, and counters. Headlines are large, medium weight, tightly tracked, and set with short line-height; body copy is quiet 15–17px text with comfortable leading. Mono labels are small, uppercase or sentence-case, and widely spaced. Numbers and percentages are treated as graphic elements, set large beside their explanations.

## §2 Floating dock navigation

A compact floating dock sits fixed near the bottom centre of the viewport, like an operating-system dock translated into a website menu. It contains a small avatar placeholder, short text links labelled Hello, Mission, Projects, How I work, Skills, and Me, a progress percentage in mono type, and a dark pill button reading Get in touch. The active section is indicated by a small tick or highlighted item that moves as the visitor scrolls. On narrow screens the dock condenses, keeping the avatar, fewer labels or abbreviated labels, and the contact action reachable without covering the headline. A small sound toggle may sit beside the dock, labelled in mono type, but it must start silent and never autoplay.

## §3 Hero

The hero opens on warm paper with a small identity row at the top: a round avatar placeholder, the fictional designer's name, and the role line AI-native product designer. The main headline is very large across several lines, reading in spirit: I create designs that, followed by a rotating final phrase inside a pill. The pill contains a glowing orange square icon tile with a white geometric glyph and one of three rotating phrases: guide users, achieve goals, ship faster. Only one phrase is visible at a time; the icon glyph changes with the phrase. Beneath the headline sits a short thesis paragraph arguing that anyone can produce a screen now, so the real work is judgment — what to keep, what to cut, and what good looks like — followed by a dark Get in touch button with a small square icon. To one side, a compact audience switcher lists User, Developer, and Stakeholder, implying the same work read from three points of view. Below, a career strip summarises fictional roles with years, a note about leading and mentoring while staying hands-on, and a small expandable history listing earlier roles. A short panel explains prototyping in code with AI tools, ending with a contrast between tools and human judgment. Keep all of this airy; the hero is typography first, imagery second.

## §4 Mission

Section 01 is labelled Mission in mono type. A large statement argues that stakeholders do not want design, they want the doubt gone, and that most design problems are alignment problems in disguise. Three supporting columns follow, each with a small heading and two or three sentences: Vision, about unclear decisions slowing a team; Collaboration, about a team moving at the speed of its vaguest decision; and Use, about people scanning for the next move rather than reading. A closing line ties the three together: the work bridges vision, collaboration, and use. The section may use a filled or dark panel treatment to separate it from the hero, with hairline dividers between columns.

## §5 Selected work

Section 02, Projects, is headed Selected work. Three large fictional case studies stack vertically, each with mono tags for funding stage, sector, and category, a project name, a one-line outcome headline, a short paragraph describing the designer's role, a date range, a Coming soon marker, and a large metric such as a five-times efficiency gain, hundreds of thousands of monthly users, or a two-week branding sprint. Each case study has a wide placeholder image box labelled with the project name and a short description of the intended screenshot. Below the three main cases, a row of smaller tiles shows additional fictional projects with tiny placeholder artwork, plus an inviting empty tile reading Place for your project with a plus sign that links to contact. Metrics count up when they enter the viewport. Cards lift or brighten slightly on hover; nothing opens a modal.

## §6 How I work

Section 03, How I work, is headed The part you are actually hiring for. Four numbered or titled principles appear in a grid or alternating rows: Product fluency, about learning the domain before drawing; Ownership during the full cycle, about carrying a problem from unclear to shipped; AI-native, about exploring in code first while keeping taste and final calls human; and Shipped continuously, about small pieces released often instead of big reveals. Each principle has a short supporting sentence in a quieter tone, almost like a margin note. Keep the section text-led with hairlines, small index numbers, and no stock illustration.

## §7 Services, about, trusted-by, and contact

Section 04, Services, is headed One designer, the whole product. Three service groups appear as columns or stacked panels: Product design, Websites, and Brand identity. Each group has a one-line promise, a short paragraph, and a list of mono tags such as flows and systems, responsive interface design, design audits, front-end build, content management, search readiness, logo, visual language, and pitch decks. Section 05, Me, introduces the fictional designer with a large statement about solving problems rather than making cool things, a paragraph about working as the only designer or inside a mature team, and two large counters for years of experience and completed projects. A trusted-by band follows, with the words Enterprises, Startups, and Locals in outlined tags and an endless horizontal marquee of fictional logo placeholder boxes. Section 06, Contact, closes on a dark panel with a huge three-line headline in the spirit of Great design begins with a conversation, start one today. Two status cards show availability for full-time roles and freelance work, one open and one closed, each with a pulsing status dot. Action cards offer a twenty-five-minute introductory call and an email link to hello@marekvoss.example. The footer carries a copyright line with the fictional name, a location line, a live local clock, and a privacy policy link.

## §8A Motion Table

| Trigger | Element | Effect | Duration |
|---|---|---|---|
| Scroll into view | Statement headline and outline tags | Text and border colour settle into their highlighted state | 500ms |
| Scroll into view | Illustrated panel layers and guide lines | Layers translate while guide lines scale and clip open | 700ms |
| Scroll into view | Line-art strokes | Strokes draw themselves in | 1100ms |
| Hero rotation | Rotating phrase variant | Phrase crossfades to the next variant | 400ms |
| Hero audience switcher interaction | Cursor label and arrow | Label background and colour shift while the arrow fades | 700ms |
| Hover on contact cards | Card background, shadow, and mail address | Gentle colour and elevation shift | 300ms |
| Hover on light buttons and method cards | Button borders and card surface | Border and surface colour settle | 400ms |
| Hover on project tiles | Tile artwork | Artwork translates and scales slightly | 450ms |
| Dock item state change | Active tick | Tick offset slides to the active item | 250ms |
| Dock progress expansion | Dock panel height, padding, and bottom offset | Panel expands smoothly | 550ms |
| Dock menu open and close | Menu panel opacity and translation | Panel fades and slides into place | 250ms |
| Trusted-by marquee | Logo track | Continuous horizontal loop translating one full track width | 60000ms |
| Contact status dot | Pulse ring | Ring expands and fades in a repeating pulse | 3200ms |
| Scramble labels on interaction | Mono eyebrow and tag characters | Individual characters fade through the scramble | 140ms |
| Metric enters viewport | Large counters | Numbers count up to their final values | not recorded |

Easing character is a soft exponential ease-out for entrances, a balanced ease-in-out for panel expansion, and a slight spring overshoot reserved for small playful elements. Reduced-motion settings disable the marquee, pulse, scramble, and reveal offsets.

## Responsive

The design is fluid up to a wide maximum page width with generous side gutters that step down at tablet and phone widths. Multi-column mission, services, and principles grids collapse to a single column on narrow screens; project metrics move below their descriptions; the hero headline scales down while keeping the rotating pill inline; and the floating dock condenses so it never covers the contact actions. Breakpoint behaviour was inferred from measured style rules at several widths rather than verified on physical devices, so exact intermediate layouts should be checked at tablet and small-phone sizes during the build.

## What does not exist

There is no pricing section, no checkout, no blog index, no testimonial carousel, no team grid, no newsletter form, no search, no language switcher, and no cookie or consent banner. Case studies are presented as coming soon rather than opening full case-study pages from this homepage. Do not invent awards, client logos, or press mentions beyond the fictional trusted-by placeholders.

## Build

Build a single static page with semantic sections in the order described, a fixed dock navigation with scroll-spy progress, scroll-triggered reveals, a rotating hero phrase, count-up metrics, a logo marquee, and a live footer clock. Use placeholder boxes with visible labels for every image, avatar, and logo. Keep the orange accent rare, the mono labels consistent, and the dark contact panel as the visual full stop. All copy must be fictional and self-contained.

## Verify

Check that the hero pill cycles through all three phrases, the dock progress updates while scrolling and its links jump to the right sections, reveals never strand hidden content with scripts disabled or reduced motion on, counters reach their final values, the marquee loops without a visible jump, the contact cards and email link work, and the layout holds at desktop, tablet, and small-phone widths without overlap from the floating dock.
