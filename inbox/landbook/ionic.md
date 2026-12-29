---
title: Lumenfield — The Mobile SDK for the Web
sourceUrl: https://ionicframework.com
siteType: Landing Page
author: tole
tags: developer-tools, landing-page, mobile-sdk, blue, documentation
---

# Lumenfield — The Mobile SDK for the Web

## Role

You are a front-end developer building a single-page marketing homepage for Lumenfield, a fictional open-source mobile UI toolkit that lets web developers ship cross-platform apps from one codebase. Build one self-contained page with labelled placeholder media instead of real logos, screenshots, avatars, or code-brand assets.

## Goal

Recreate a bright, developer-focused product homepage: a slim dark announcement bar, a sticky white header, a huge centred hero statement with one rotating coloured framework word, a pill call to action beside a copyable install command, a four-column feature row, a company-logo strip, a dark ebook panel, interactive component and code-demo sections, framework / performance / native-plugin / theming sections, a wall of short community quote cards with headline statistics, a three-card "get started" row, and a multi-column footer. All names, quotes, statistics labels, and copy below are fictional.

## Rules

- Use only the fictional Lumenfield copy in this specification; do not add real product, framework, company, plugin, or person names anywhere.
- Every image, logo, avatar, phone screen, and book cover is a labelled placeholder box, for example "Placeholder: company logo", "Placeholder: phone UI — light mode", "Placeholder: avatar". Never hotlink real media.
- Links use in-page anchors or `.example` addresses only, for example `https://lumenfield.example/docs` and `hello@lumenfield.example`. Never use a real domain.
- No cookie banner, consent dialog, newsletter popup, chat widget, or marketing overlay anywhere on the page.
- Motion timings come only from the Motion Table in §8A. Where it says "not recorded", make the state change instant instead of inventing a duration.
- Respect `prefers-reduced-motion`: stop the rotating hero word, quote-wall movement, and reveal transforms, and show final states immediately.
- Keep the page fully usable with keyboard alone: visible focus rings, real buttons for tabs/toggles/copy, and a skip-to-content link in the header.

# Replica Specification

## §1 Palette and type

Measured palette, at most these seven hex values: primary blue `#176bff` for the main pill button, links, and active accents; brighter blue `#3880ff` for the button hover state and highlights; deep navy `#001a3a` for headings and the darkest panel gradient stop; slate navy `#2d4665` for body text, secondary headings, and hover text; pale blue-grey `#f6f8fc` for the page wash, dropdown hover, and soft section backgrounds; hairline blue-grey `#dee3ea` for card borders and dividers; white `#ffffff` for the page base, cards, and text on dark panels. The announcement bar is a near-black band with a deep red glow at both ends, described in words only. The ebook panel is a dark navy vertical gradient. The three rotating hero words are sky blue, green, and coral red respectively, each with a translucent underline bar in the same colour. Code panels are very dark navy with white and muted syntax colours described generically, never as extra hex values.

Type is a clean humanist sans (Inter-like) for everything editorial, with a monospace face (Roboto-Mono-like) for install commands, code samples, and small package labels. The hero headline is extra-bold, about 88px on desktop, line-height about 96%, letter-spacing about -0.05em, in deep navy. Section headings are bold, roughly 32–48px, tight letter-spacing around -0.02em, line-height about 1.12. Eyebrow labels above headings are small, semibold, blue. Body copy is about 16–18px slate navy with line-height near 1.6. Buttons are semibold 16px. Corners are generous: 16px on cards and code panels, 32px on the ebook panel, fully rounded pills (100px radius) on primary calls to action, and 6–8px on small controls and dropdown rows. Section rhythm is airy: major sections are separated by about 14rem of vertical space on desktop, inside a centred container with comfortable side gutters.

## §2 Announcement bar and header

At the very top, a slim full-width announcement bar, about 56px tall, near-black with a deep red gradient glow toward the left and right edges. Centred white medium-weight text reads "Important announcement: the future of our commercial products →", with the first phrase in a muted red accent that brightens on hover. The whole bar is one link to `https://lumenfield.example/announcement`. It is hidden on narrow screens.

Below it, a sticky header, 64px tall on desktop and 48px on mobile. At rest it is transparent over the pale hero wash; once scrolled ("stuck") it becomes near-opaque white with a saturated backdrop blur and a faint bottom hairline shadow. Left: a fictional wordmark placeholder, "Lumenfield", with a small geometric mark placeholder. Centre/right on desktop: "Docs" and "Components" and "Community" items that open dropdown panels, a search button with a magnifier icon and the label "Search", and a filled blue pill button "Enterprise". The Docs dropdown lists Guide, CLI, Native, Releases, Contributing, an upgrade guide, and two older-version doc links. The Community dropdown lists Blog, Forum, Community Hub, Developer Experts, chat, and code-hosting links, all pointing at `.example` addresses. Dropdown rows are 14px, rounded 6px, and fill with the pale blue-grey on hover while the text turns slate navy. A visually hidden "Skip to main content" link appears on keyboard focus at the left of the header. On mobile the nav collapses to the wordmark plus a menu button; opening it reveals a full-width white panel under the header with the same link groups stacked, a close button at the top-right, and a soft shadow. The mobile panel fades and slides down from slightly above when it opens (see §8A).

## §3 Hero

A centred hero on a pale blue-grey vertical gradient wash that fades into white. The single huge headline reads "The mobile SDK for the Web." Under it, a centred paragraph at most about 42rem wide: "An open-source mobile UI toolkit for building modern, high-quality cross-platform mobile apps from a single codebase in" followed by one rotating framework word and a full stop. The rotating word cycles through three fictional framework names — "Aster.", "Bramble.", "Cobalt." — each in its own colour (sky blue, green, coral red) with a 4px translucent underline bar of the same colour sitting just below the baseline. Only one word is visible at a time; the incoming word fades in while rising from 20px below, the outgoing word fades out while rising to 20px above, and the cycle advances every four seconds (see §8A). Each word is a link to its fictional guide at a `.example` address, and pausing on hover or keyboard focus is acceptable.

Below the paragraph, a centred row with two elements: a primary blue pill button "Get started →" (minimum height about 50px, horizontal padding about 20px, white semibold text, background shifting from primary blue to brighter blue on hover/focus) and a light monospace install chip reading `$ npm i -g @lumenfield/cli` with a copy icon button at its right end. Clicking the copy button copies the command text and swaps the icon to a check mark briefly; the exact confirmation timing is in §8A. On mobile the button and chip stack full-width.

## §4 Feature row, logo strip, and ebook panel

Directly under the hero, a four-column feature grid (two columns on tablet, one on phone) with 2rem column gaps and 4rem row gaps. Each item has a small rounded icon placeholder (about 48px), a bold title, and two lines of slate body copy. The four fictional items are: "Performant" — built to be fast by default, with hardware-accelerated transitions and touch-optimised gestures; "Cross-platform" — flexible interfaces for every major app platform from one shared codebase; "Aster, Bramble, or Cobalt" — built-in support for popular web frameworks, or no framework at all; "Light & dark mode" — theme choices so users can pick what is easiest on their eyes.

Next, a centred logo strip headed "Powering app experiences at well-known companies" in small semibold text, above a wrapping flex row of six monochrome company-logo placeholder boxes of varying widths, evenly spaced. Logos are grey placeholders labelled "Placeholder: company logo 1" through "6".

Then a wide dark ebook panel with 32px rounded corners and a navy vertical gradient, laid out as two columns. Left column: a small eyebrow "Free guide", a white heading "Hybrid versus native, without the myths", a paragraph of light copy, and a translucent white pill button "Read the free guide →" whose background lightens on hover. Right column: a tall book-cover placeholder box, slightly cropped by the panel's bottom edge so it appears to rise out of the panel. On mobile the panel stacks, text first, cover below.

## §5 Component showcase and code demo

A section headed by the eyebrow "Cross-platform mobile UI" and the heading "Modern UI patterns. Ready for mobile.", with a text link "Explore UI components →". Below, a grid of six component cards (three columns on desktop, stacking down on smaller screens), each card showing a live-looking miniature control built from plain HTML/CSS plus a title and one-line description: "Slider" (a range track with a thumb; keyboard and touch friendly), "Alert" (a small dialog mock with two buttons), "Chip" (a pill with avatar placeholder and label), "Checkbox" (a checked box with label), "Toggle" (an on/off switch that actually toggles), and "Input" (a labelled text field). Cards are white with hairline borders and 16px corners; the toggle, checkbox, slider, and input are genuinely operable, while the alert card's buttons are decorative. A small sun/moon mode toggle near the section header switches the card previews between light and dark styling.

Next, the developer-experience section: eyebrow "First-class DX", heading "Build and preview directly in your web browser." A tab row offers four demo names — "Action Sheet", "Calendar", "Modal", "Progress Bar" — plus a "See all →" link. Selecting a tab swaps the code sample in a dark navy code panel (16px corners, window-dot placeholders at the top-left, monospace syntax-coloured fictional code with a generic file-name comment) and the matching phone-frame placeholder beside it, which shows a labelled placeholder screen for that component with a small platform toggle "iOS / Android" above it. The code panel is offset downward slightly relative to the phone frame on desktop. Under the demo, three columns: "A powerful CLI", "Enhanced editor tooling", and "On-device hot refresh", each with a short paragraph containing one inline blue link to a `.example` address. On screens at or below about 1024px the side-by-side demo collapses and the phone frame is hidden or stacked below the code, per the Responsive section.

## §6 Framework, performance, native, and theming sections

Framework section: eyebrow "Framework agnostic", heading "Use the JavaScript tech you prefer.", a paragraph explaining that the toolkit integrates with the leading frontend frameworks or none at all, then the label "Get started:" above a wrapping row of three bordered link cards (16px corners, hairline border, icon placeholder above a monospace package label such as `@lumenfield/aster`). Hovering a card lifts it with a soft two-layer shadow. Beside or below the copy sits a large placeholder illustration labelled "Placeholder: three framework cubes".

Performance section: eyebrow "Performance obsessed", heading "Build apps that are fast by default.", a paragraph about small footprint, hardware-accelerated transitions, touch-optimised gestures, and pre-rendering, and a blue text link "Start building →". Opposite the copy, a wide placeholder graphic labelled "Placeholder: performance metrics chart".

Native section: eyebrow "Seamless native integration", heading "Connect to native when you need it.", and a paragraph about accessing device features through plugins. The upper half pairs a dark code panel with three selectable plugin tabs — "Filesystem", "Camera", "Share" — each tab showing a short fictional code snippet in the panel and a one-line description under its name; selecting a tab swaps the snippet. The lower half is a three-column grid: "Write once. Run anywhere." (deploy to both app stores through one bridge), "Custom plugin development" (a plugin API for native and web), and "Build & deploy in the cloud" (native builds, live updates, store publishing), each with an icon placeholder and one inline link.

Theming section: eyebrow "Infinitely customisable", heading "UIs that feel at home wherever they are deployed.", and a paragraph about adaptive platform themes and brand tailoring. Beside it, a phone-frame placeholder with a three-way segmented control "Android / iOS / Custom"; switching segments cross-fades the placeholder screen label between "Placeholder: phone UI — material theme", "Placeholder: phone UI — cupertino theme", and "Placeholder: phone UI — custom brand theme". Only the active screen is visible and interactive.

## §7 Community wall, statistics, and get-started cards

Community section: eyebrow "Feel the love", heading "Powered by a growing global contributor community." Below, two horizontal rows of short quote cards that drift slowly sideways in opposite directions and pause on hover (timing in §8A; if not recorded, render them as a static horizontally scrollable row). Each card is about 22rem wide, white, hairline border, 16px corners, 1.5rem padding, with an avatar placeholder, a fictional name, a fictional handle such as `@maker_one`, and two to four lines of praise for the toolkit. Use at least twelve invented quotes across the two rows; no real names or handles.

Under the wall, a four-column statistics row with large bold numerals and small labels: "15M monthly package installs", "49k stars on the code host", "123k social followers", "100+ community meetups". Beneath, a row of four text links — "Follow along", "Star the project", "Join the forum", "Say hi in chat" — and a centred line "Lumenfield has a vibrant, growing community. Join us →" with the last phrase as a blue link.

Get-started section: centred heading "Ready to dive in?" and subline "Here is how to get started building apps with Lumenfield." Three equal cards in a row (stacking on mobile), each a full-card link with an icon placeholder, title, and paragraph: "Install" (the command-line tool is the preferred installation method), "Guides" (documentation from zero to a running app in minutes), and "Components" (over one hundred UI components for polished interfaces). Cards lift with a soft shadow on hover.

## §8 Footer

A white footer with about 5rem of vertical padding and a top hairline. The top area is a five-column grid: a wide first column with the wordmark placeholder, a line "© 2026 · MIT License", and "A project by Lumenfield" with a `.example` link; then four link columns headed "Docs" (Installation, Guides, Components, Theming, Native), "Resources" (Blog, Forum, Community, Help Center, Events), "Enterprise" (Enterprise SDK, Support, Advisory Services, Contact Sales), and "Connect" (Contact, Chat, Code host). Column headings are small and semibold; links are slate navy and turn primary blue on hover. On tablet the grid becomes three columns; on phone, two columns with the brand column spanning full width.

## §8A Motion Table

Only the timings below were measured (CDP capture first, then homepage CSS, then homepage JavaScript literals). Anything not listed here is "not recorded" and must be an instant state change.

| Trigger | Element | Effect | Duration | Easing / delay | Source |
|---|---|---|---|---|---|
| Timer, every 4000ms | Rotating hero framework word | Incoming word fades opacity 0→1 and rises translateY(20px)→0; outgoing word fades 1→0 and rises 0→translateY(-20px); third word waits hidden at translateY(20px) | 400ms | ease-out, no delay; interval 4000ms | CDP desktop+mobile, CSS, JS literal |
| Hover / focus | Primary pill button, ebook pill button, secondary buttons | Background colour shifts to the brighter / lighter state | 200ms | ease-out | CDP, CSS |
| Hover | Announcement bar strong phrase | Accent colour brightens | 200ms | ease-out | CDP, CSS |
| Hover / focus | Header dropdown rows and nav links | Text colour and background fill change | 200ms | ease-in-out | CDP, CSS |
| Hover (open) | Header dropdown panel | Fades opacity 0→1 and settles from translateY(-16px) to 0 | opacity 400ms, transform 500ms | cubic-bezier(0.36, 0.66, 0.04, 1), 100ms delay on open, no delay on close | CDP desktop |
| Scroll | Mobile sticky header | Background colour and shadow appear when stuck | background 100ms, shadow 200ms | cubic-bezier(0.36, 0.66, 0.04, 1) | CDP mobile, CSS |
| Tap menu button | Mobile menu panel | Fades opacity 0→1 and slides translateY(-16px)→0 | 400ms | cubic-bezier(0.36, 0.66, 0.04, 1), forwards | CDP mobile, CSS keyframes |
| Click copy chip | Install command copy icon | Check-mark confirmation shows, then reverts | holds 2000ms | icon swap transition not recorded | JS literal |
| Hover | Framework link cards | Soft two-layer shadow appears | 200ms | ease-out | CDP, CSS |
| Hover | Get-started cards | Card lifts slightly (transform) and shadow deepens | 150ms | ease | CDP |
| Hover | Community link cards | Shadow changes | 100ms | ease-out | CDP |
| Hover | Footer and inline text links | Opacity dips toward 0.8, or colour shifts to primary blue | 200ms | ease-out | CDP, CSS |
| Segment switch | Theming phone placeholder (Android / iOS / Custom) | Active screen swaps with no fade; stacking order flips after a short delay | opacity 0ms | ease-out; z-index delay 200ms | CSS |
| Continuous | Community quote rows | Two rows drift sideways in opposite directions (right-to-left, then left-to-right) with 32px spacing between cards; a speed parameter of 30 was measured in the page script, but its unit was not recorded, so do not invent a px-per-second value — either match the parameter in a marquee helper or render a static scrollable row | not recorded | not recorded | JS literal |
| Tab / toggle / slider / input interaction | Code-demo tabs, plugin tabs, component previews, sun/moon mode toggle | Content or control state swaps | not recorded | not recorded | not observed in capture |
| Scroll into view | Section headings, feature items, logo strip, statistics | No reveal animation was measured | not recorded | not recorded | not observed in capture |

## Responsive

Breakpoints measured in the stylesheet cluster at 1216px, 1024px, 900px, 768px, 576px, and 480px; the dominant switch is 768px, with 1024px for the demo and footer grids and 576px for small-phone tightening. At or below 1024px: the code-demo grid loses its side-by-side phone frame (the frame is hidden and the code panel takes the full width), and the footer grid drops from five columns to three. At or below 768px: the announcement bar disappears; the desktop header is replaced by the 48px mobile header with menu button; the hero headline scales down fluidly and the call-to-action row stacks; the feature grid goes from four columns to two, then one at phone width; the ebook panel stacks vertically; the native top area and performance row stack with copy first; the get-started cards stack. At or below 576px: gutters tighten, quote cards shrink toward the viewport width, and statistics wrap two per row. Nothing may overflow horizontally at 390px wide; the quote wall is the only intentionally sideways-moving element and it is clipped by its section.

## What does not exist

- No cookie banner, consent manager, privacy dialog, or "accept" control of any kind.
- No newsletter popup, exit-intent modal, chat widget, or floating help button.
- No real logos, screenshots, avatars, book covers, or brand marks; placeholders only.
- No pricing table, checkout, sign-up form, or account dashboard; "Get started" is a link, not a form.
- No blog index, article pages, documentation pages, or search-results page; search is a header button only and need not open a working index.
- No video, audio, canvas animation, or WebGL anywhere on the page.
- No dark-mode version of the whole page; only the component-card previews and phone placeholders have light/dark states.

## Build

Build a single self-contained HTML page (inline CSS and JavaScript, no external requests, no webfonts — use a system sans stack resembling Inter and a system monospace stack). Structure it as: announcement bar, sticky header with dropdowns and mobile menu, main with hero, features, logo strip, ebook panel, component showcase, code demo, framework, performance, native, theming, community wall with statistics, get-started cards, then footer. Implement the rotating hero word with a four-second interval and the fade/rise states from §8A, the copy-to-clipboard chip, working toggle/checkbox/slider/input previews, tabbed code demo and plugin tabs, the three-way theme segment control, dropdowns that open on hover and keyboard focus, and the mobile menu. All links point to in-page anchors or `.example` addresses. Placeholder media are styled boxes with centred labels and the aspect ratios implied above. Honour `prefers-reduced-motion` throughout.

## Verify

- At 1440×900: announcement bar visible, sticky header gains its blurred white background after scrolling, hero headline about 88px, rotating word cycles sky blue → green → coral red roughly every four seconds with fade/rise, feature grid shows four columns, ebook panel shows two columns with the cover cropped at the bottom, code demo shows code panel beside phone frame, footer shows five columns.
- At 390×844: no announcement bar, mobile header with menu button opens and closes the stacked panel, hero stacks with full-width button and install chip, grids collapse to one or two columns, no horizontal scrollbar, footer wraps to two columns.
- Interactions: copy button copies the install command and shows its confirmation state; toggle, checkbox, slider, and input previews work; demo tabs and plugin tabs swap code samples; theme segments swap the phone placeholder; dropdowns open by hover and by keyboard; skip link appears on focus.
- Content audit: the only hex values in the stylesheet are the seven listed in §1; every link is an anchor or `.example` address; no real brand, person, or company name appears; no cookie or consent UI exists; every media box carries a "Placeholder:" label.
- Motion audit: every duration and easing in the code matches a row of the §8A table; anything marked "not recorded" is an instant state change; with reduced motion enabled, the hero word is static and nothing drifts or transforms.
