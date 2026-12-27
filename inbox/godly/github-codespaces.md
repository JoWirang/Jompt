---
title: Cloudforge Workspaces
sourceUrl: https://github.com/features/codespaces
siteType: Landing Page
author: tole
tags: cloud-development, developer-tools, dark-theme, product-landing, accordion
---

# Cloudforge Workspaces

## Role

You are a front-end developer building a one-page product landing site for Cloudforge Workspaces, a fictional cloud development environment: fully configured, secure coding workspaces that live in the cloud and open from any device with a browser or a local editor. The page is a dark, grid-lined developer-platform marketing page, not a dashboard, not a documentation site, and not a pricing page. In order it contains: a slim global header with a wordmark, four dropdown navigation groups, search, sign-in and sign-up actions; a centred hero with a small monospace eyebrow label with a blinking text cursor, one large headline, one supporting sentence, two calls to action, and a wide editor placeholder panel; a three-card section about coding from any device, onboarding instantly, and fixing bugs from a review request; a feature section headed "Everything you need to code" built as a four-item expanding river accordion paired with a swapping visual panel, followed by a short customer quote; a closing call-to-action band; a ten-question frequently-asked-questions accordion; and a large footer with a newsletter signup, four link columns, legal links, social placeholders, and a language selector. That is the whole page.

The tone is confident, plain-spoken, and developer-direct. Sentences are short, claims are concrete ("start coding in seconds", "what used to be a fifteen-step process is just one step"), and the argument moves from speed, to security, to collaboration, to personal customisation. Keep that rhythm. Every product visual is a labelled placeholder panel built from boxes, lines, and small generic labels — an editor window with a file tree, a configuration file, a list of running workspaces — never a screenshot, never embedded media, never a real third-party logo or product name. All copy, names, and organisations on the page are fictional.

## Goal

One self-contained page on a near-black blue-tinted ground with off-white primary text, muted grey-blue secondary text, hairline slate borders, and restrained green and blue accents used for the cursor, status markers, links, and small highlights. The layout is a wide centred container with visible vertical gridlines framing the content column, generous section padding, and centred section introductions. Headlines are large, tight, and set in a neutral grotesque sans; eyebrows and small labels use a monospace face; body copy stays at a comfortable reading size with relaxed leading. Panels and cards are flat, dark, hairline-bordered, and modestly rounded, with no drop shadows and no gradients except inside the labelled placeholder artwork, where a green-to-blue wash may sit behind the editor mock. Motion is measured and quiet: a staggered hero entrance (headline reveal, then supporting text, then actions and hero panel), a blinking eyebrow cursor, short colour transitions on buttons and links, an accordion that expands by height, and a slow logo marquee in the footer area on narrow screens. Nothing bounces, parallaxes, auto-plays video, or loops decoratively beyond the marquee. Where a duration is not recorded in §8A, do not invent one; the element simply rests settled. Load nothing external and play no audio.

## Rules

- Fictionalise everything: the product is "Cloudforge Workspaces", the company is "Cloudforge", and no real brand, product, editor, company, or person name appears anywhere on the page.
- Every visual is a labelled placeholder box with a short caption inside it (for example "Placeholder: editor window with file tree and preview pane"). No external images, no screenshots, no embedded video, no icon fonts, and no real logos; draw simple geometric marks with CSS or inline SVG shapes only.
- All links point to fragment anchors on the page or to `.example` addresses (for example `https://cloudforge.example/start`); the newsletter field accepts an email address but submits nowhere, and any example address shown uses the `.example` suffix (for example `you@team.example`).
- Do not add a cookie banner, consent dialog, chat widget, pricing table, statistics band, blog index, or customer-logo wall beyond the small footer marquee described below; none of those belong on this page.
- Keep the page dark from top to bottom; do not add a light-mode toggle or alternating light sections.
- Respect `prefers-reduced-motion`: entrance animations, the cursor blink, and the marquee are disabled and all content rests fully visible.
- Interactive elements are real buttons or links with visible focus states; accordions expose expanded/collapsed state to assistive technology, and only one river-accordion item and one FAQ item need be open at a time.
- Motion timings come only from §8A. If a behaviour is listed there as "not recorded", implement it without a specified duration rather than inventing a number.

# Replica Specification

## §1 Palette and type

Measured colours (the only hex values to use; everything else is described in words):

- Page ground: `#0d1117` — near-black with a blue tint, used for the body and header.
- Primary text: `#f0f6fc` — off-white with a faint blue cast, used for headlines and primary copy.
- Muted panel fill: `#151b23` — a step lighter than the ground, used for cards, accordion rows, and placeholder panels.
- Hairline border: `#3d444d` — slate grey, used for gridlines, card borders, and dividers.
- Header theme tone: `#1e2327` — dark graphite, used for the header bar and footer ground.
- Green accent: `#5fed83` — bright mint green, used sparingly for the eyebrow cursor's final state, status dots, and small success markers.
- Link blue: `#0969da` — used for inline links inside FAQ answers and footer emphasis.

Secondary text is a muted grey-blue, noticeably dimmer than the primary text but still legible on the ground. The primary button is a light fill with dark text; the secondary button is transparent with a hairline border and light text. Placeholder artwork may use a green-to-blue gradient wash and soft purple and blue cursor tones described in words only. Syntax-highlight colours inside editor placeholders are muted greens, blues, purples, and warm ambers, kept desaturated so the panels read as diagrams, not screenshots.

Type: one neutral grotesque sans for headlines and body, with tight letter-spacing and balanced wrapping on headlines; one monospace face for the eyebrow label, small captions, file names, and code-like labels inside placeholders. The hero headline is the largest text on the page (roughly three to four times body size on desktop), section headlines are about half that, card and accordion headings sit just above body size, and the eyebrow is small, uppercase-feeling monospace in muted text. Body copy is regular weight; headings are semibold; button labels are medium weight. Line height is tight on headlines and relaxed on paragraphs.

## §2 Global header

A slim, full-width dark bar, roughly sixty-four pixels tall, with a bottom hairline border. Left: a simple geometric wordmark placeholder (a small circle-and-notch mark drawn with CSS or inline SVG, labelled "Cloudforge" in text). Centre-left: four dropdown navigation buttons labelled "Products", "Developers", "Businesses", and "Resources", each with a small downward triangle. Right: a search icon button, a plain "Sign in" text link, and a small outlined "Sign up" button. Opening a dropdown reveals a wide panel of grouped links: group titles in small muted monospace, each link a bold title over a one-line muted description, some groups paired with a small thumbnail placeholder card. The panel content is generic and fictional (for example "Platform — Repository hosting, code review, and collaboration", "Automation — Continuous integration and delivery", "Security — Vulnerability detection and remediation"). Only one panel is open at a time; choosing another button swaps the panel. On narrow screens the navigation collapses behind a hamburger toggle that opens a full-height sheet with the same groups stacked, a dimmed backdrop, and sign-in/sign-up actions at the foot.

## §3 Hero

A centred hero framed by vertical gridlines that run the height of the section, with the content column inset between them. At the top, a small monospace eyebrow reading "Cloudforge Workspaces" with a block text cursor after it; the label appears as if typed, the cursor blinking a few times and settling in the green accent. Below it, the single large headline "Cloudforge Workspaces" — short, bold, balanced across at most two lines. Under the headline, one muted supporting sentence: "Cloudforge Workspaces gets you up and coding faster with fully configured, secure cloud development environments, native to your repositories." Below that, two actions side by side: a primary light button "Get started for free" and a secondary outlined button "Contact sales". The entrance is staggered: the headline reveals upward first, the supporting sentence slides up next, and the action row and hero panel follow last (timings in §8A).

Beneath the actions, a wide placeholder panel showing an editor window: a top bar with three small window dots and a file tab, a left file-tree column of short muted lines, a central code area of indented coloured bars suggesting syntax, and a right preview pane. A soft green-to-blue gradient wash glows behind the panel, and a subtle dotted dither texture fades at its edges. The panel is labelled inside, in small monospace, "Placeholder: editor with file tree, code, and live preview". The panel has no border radius on its outer frame where it meets the gridlines, so it reads as part of the page grid rather than a floating card.

## §4 Code from any device

A section introduced by a centred headline, "Code from any device", with no eyebrow. Below it, three equal cards in a row, each a flat muted panel with hairline border, generous padding, a small geometric icon placeholder at the top, a heading, and two or three sentences of muted copy:

1. "Code from any device" — "Want to code on a tablet? Go for it. Spin up a workspace from any device with internet access. Don't worry whether your device is powerful enough — your workspace lives in the cloud."
2. "Onboard at the speed of thought" — "No more building your dev environment while you onboard. Workspaces launch instantly from any repository with pre-configured, secure environments."
3. "Fix bugs right from a review request" — "Got a review request detailing a bug or security issue? Open a workspace right from the request without waiting for your dev environment to load."

The cards have no buttons or links; they are read-only statements. On narrow screens they stack vertically in the same order.

## §5 Everything you need to code

A section introduced by a centred headline, "Everything you need to code". The body is a two-column river accordion: on the left, four stacked items separated by hairlines, each with a heading button and, when open, a paragraph of muted copy; on the right, a large placeholder visual panel that swaps to match the open item. The first item starts open. The four items are:

1. "Secure by design" — "Created with security in mind, Cloudforge provides a secure development environment through its built-in capabilities and native integration with your repositories." Visual: a placeholder panel of a configuration file, labelled "Placeholder: environment configuration file".
2. "Collaborate where you code" — "Cloudforge provides a shared development environment and removes the need for complex, time-consuming setups." Visual: a placeholder editor panel with two presence markers, labelled "Placeholder: shared editor session".
3. "Your space, your way" — "A workspace is a home away from home for your code that feels just like your usual machine, with your editor settings, extensions, and dotfiles carried over." Visual: a placeholder list of three running workspaces with branch names and sync indicators, labelled "Placeholder: running workspaces list".
4. "Onboard faster" — "Quickly spin up a workspace with only an editor or browser and an account. With a few configuration files, you can give your developers an instant, fully configured, and secure development environment so they can start coding immediately." Visual: the configuration placeholder again in a different arrangement, labelled "Placeholder: one-step workspace setup".

Opening an item closes the previously open one and cross-fades or swaps the visual panel; the exact visual-swap timing is not recorded (see §8A). On narrow screens the visual panel moves above the accordion items and still follows the open item.

Below the accordion, a centred customer quote in larger text: "What used to be a fifteen-step process is just one step: open a workspace and you're off and running." Attribution beneath in muted text: a fictional name and role, for example "Mara Ellison, Developer Lead, Northwind Studio", with a small green accent rule or quotation mark above the quote.

## §6 Closing call to action

A centred band, separated from the sections above and below by hairlines and the continuing gridlines, with the headline "Start coding in seconds with Cloudforge Workspaces" and the same pair of actions as the hero: primary "Get started for free" and secondary "Contact sales". No form, no pricing, no extra copy. The band is compact — headline, buttons, and breathing room only.

## §7 Frequently asked questions

A section headed "Frequently Asked Questions", left-aligned within the grid frame, followed by ten accordion rows, each a hairline-separated row with a question heading, a plus/minus or chevron toggle at the right, and an answer paragraph that expands by height when opened. The questions, in order, with fictionalised answers of two to four sentences each (inline links in link blue pointing to `.example` addresses):

1. "How does Cloudforge Workspaces work?" — a workspace is a development environment hosted in the cloud; configuration files in the repository create a repeatable setup for every user; compute options range from small two-core machines to large thirty-two-core machines; connect from the browser or a local editor.
2. "How do I use workspaces?" — entry points include a template, your repository for new feature work, an open review request, a past commit, or your local editor.
3. "Is it available for individual developers?" — yes; personal accounts include a monthly quota of free usage.
4. "Is it available for teams and companies?" — yes, once enabled in organisation settings, with controls over which repositories and users have access.
5. "How much does it cost?" — free for individual use up to a monthly hour allowance, then simple pay-as-you-go pricing; organisations get pay-as-you-go with spending controls.
6. "Can I self-host it?" — no; workspaces cannot be self-hosted.
7. "How do I access it through online courses?" — selected course providers integrate workspaces directly into their lessons.
8. "How do I enable it on my account?" — it is on by default for free accounts; organisation policy may restrict it.
9. "Is it available for students?" — yes, free for students through a student developer programme.
10. "Is it available for open-source maintainers?" — yes, with generous free monthly usage for maintainers and contributors.

Only one answer needs to be open at a time. Answers may contain short inline lists where the question implies one.

## §8 Footer

A large dark footer on the graphite tone, top hairline border. Upper area: a left column with the wordmark placeholder, a heading "The developer newsletter", one muted sentence ("Get tips, technical guides, and best practices. Twice a month. Right in your inbox."), and an email field with a "Subscribe" button; the field placeholder reads "you@team.example" and submitting shows a brief inline confirmation without navigating. To the right, four link columns headed "Product", "Developers", "Support", and "Company", each with five to seven plain text links (for example Features, Pricing, Documentation, Community, Status, About, Careers, Press). Below, a bottom bar with a fictional copyright line ("© 2026 Cloudforge, Inc."), legal links (Terms, Privacy, Manage cookies, Do not share my personal information), a row of small social placeholder squares labelled with generic network names in text, and a language selector button reading "English" with a downward triangle. On narrow screens a slow horizontal marquee of small placeholder wordmarks may run above the bottom bar; on desktop it rests static or is omitted. No cookie banner is attached to the "Manage cookies" link; it is a plain footer link like the others.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals, then live impression. Anything not observed is "not recorded" — do not invent a duration for it.

| Trigger | Element | Effect | Duration / delay / easing |
| --- | --- | --- | --- |
| Page load | Hero headline | Reveal upward: translates up into place while a clip inset opens | 1000 ms, delay 0 ms, cubic-bezier(0.16, 1, 0.3, 1) |
| Page load | Hero supporting sentence | Slide up a short distance (about fifteen pixels) while fading in | 1000 ms, delay 500 ms, cubic-bezier(0.16, 1, 0.3, 1) |
| Page load | Hero action row | Slide up a short distance while fading in | 1000 ms, delay 750 ms, cubic-bezier(0.16, 1, 0.3, 1) |
| Page load | Hero editor placeholder panel | Slide up while fading in | 1000 ms, delay 0 ms, cubic-bezier(0.16, 1, 0.3, 1) |
| Page load | Eyebrow text cursor | Block cursor blinks (visible, then hidden near the end of each cycle), three cycles, settling in the green accent | 833 ms per cycle, delay 250 ms, steps(1, end), 3 iterations, forwards |
| Hover / focus | Primary and secondary buttons | Background and border colour shift | 200 ms, delay 0 ms, ease |
| Hover / focus | Text links with underline treatment | Underline bar (pseudo-element) grows/shifts and changes colour | 300 ms, delay 0 ms, cubic-bezier(0.33, 1, 0.68, 1) |
| Click | FAQ accordion row | Answer region expands/collapses by max-height | 300 ms, delay 0 ms, cubic-bezier(0.33, 1, 0.68, 1) |
| Click | Header dropdown buttons | Panel opens/swaps; panel content itself | not recorded |
| Click | River accordion item (§5) | Item opens, previous closes, visual panel swaps | not recorded |
| Scroll into view | Section headlines and cards below the hero | Entrance treatment, if any | not recorded |
| Idle, narrow screens | Footer wordmark marquee | Continuous horizontal scroll of the marquee group, linear, infinite | 30000 ms per loop, delay 0 ms, linear, infinite |
| Any | Page scrolling | Smooth-scroll behaviour | not recorded (do not add scroll-jacking) |

General measured values behind the table: the design system's default animation duration is 600 ms with easing cubic-bezier(0.16, 1, 0.3, 1), its fast duration is 300 ms, its extended duration is 700 ms, its glide easing is cubic-bezier(0.33, 1, 0.68, 1), and its control transition duration is 80 ms; the hero elements override the default duration to 1000 ms inline, which is the value recorded above. The slide-up distance measured in the stylesheet is 0.9375 rem. Under `prefers-reduced-motion`, the cursor blink and entrance animations are removed in the source styles; mirror that.

## Responsive

Desktop (around 1440 × 900): wide centred container, header navigation inline, hero centred with the editor panel spanning most of the container width, three cards in a row in §4, river accordion and visual side by side in §5, FAQ rows full container width, footer newsletter column beside four link columns. The page is long — roughly six viewport heights — and scrolls normally.

Mobile (around 390 × 844): header collapses to wordmark, sign-in, and hamburger toggle opening a full-height sheet over a dimmed backdrop; hero headline wraps to two or three lines, actions stack or sit side by side at reduced width, and the editor placeholder scales down keeping its file-tree/code/preview structure legible as shapes; §4 cards stack vertically; §5 visual panel sits above the accordion items; FAQ rows remain full width with comfortable tap targets; footer columns stack, newsletter field and button go full width, and the wordmark marquee runs. The page grows taller — roughly eight viewport heights. Breakpoints in the source styles cluster around 544 px, 768 px, 1012 px, and 1280 px; use those neighbourhoods rather than inventing unrelated ones. Nothing is hidden on mobile that exists on desktop except the inline header navigation, which moves into the sheet.

## What does not exist

No light theme or theme toggle. No pricing table or plan comparison. No statistics band, customer-logo wall (beyond the small footer marquee), or testimonial carousel — one quote only. No video, autoplay media, or audio. No chat widget, cookie banner, consent dialog, or popup of any kind. No blog index, changelog feed, or documentation content. No search results page — the header search button is decorative or opens a simple input. No sign-in form, account dashboard, or workspace UI beyond labelled placeholder panels. No parallax, scroll-jacking, pinned sequences, or cursor-following effects. No real brand names, real logos, real people, or real organisations anywhere in copy or placeholders.

## Build

Build one self-contained page (single HTML file with embedded CSS and a small amount of vanilla JavaScript for the header dropdowns, mobile sheet, river accordion, FAQ accordion, and newsletter confirmation). Use semantic landmarks: header, main, section, footer, with one h1 (the hero headline), h2 for section headlines, and h3 for card and accordion headings. Draw the gridlines with borders or background gradients on the container; draw placeholder panels with nested boxes, muted bars for text lines, and small labels. Implement the hero entrance with CSS transitions triggered on load using the §8A timings, the cursor blink with a keyframe animation, accordions with max-height transitions, and the marquee with a translating keyframe loop on narrow screens only. Gate all animation behind a `prefers-reduced-motion: no-preference` media query. Keep every link a fragment or `.example` address, keep the newsletter submit handler local, and load no external fonts, images, scripts, or stylesheets.

## Verify

Check the finished page against this list: the header shows four dropdown groups plus search, sign-in, and sign-up, and only one dropdown panel opens at a time; the hero eyebrow cursor blinks three times and settles green, the headline reveals first, the sentence follows, then the actions and panel, all within about two seconds; §4 shows exactly three cards; §5 shows four river items with the first open and the visual panel matching the open item, followed by one quote; the closing band repeats the two hero actions; the FAQ shows ten questions that expand and collapse smoothly with one open at a time; the footer has the newsletter field, four link columns, legal links, social placeholders, and language selector; no real brand or person name appears anywhere; no cookie banner, popup, video, or external resource exists; at mobile width the navigation moves into a sheet, cards and footer stack, the §5 visual sits above its accordion, and the marquee runs; with reduced motion enabled, everything rests visible and still. If any duration you used is not in §8A, remove it.
