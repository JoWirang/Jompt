---
title: Dayfold — Tasks, Notes and Calendar in One Desktop App
sourceUrl: https://www.woday.app/
siteType: Tech & SaaS
author: agot
tags: desktop planner, calendar tasks notes, dark landing page, bento features, lifetime pricing
---

# Dayfold — Tasks, Notes and Calendar in One Desktop App

## Role

You are a senior front-end engineer building a marketing landing page for Dayfold, a fictional desktop planner that combines calendar, tasks, reminders, contacts, and notes in one local-first application. Reproduce the structure, rhythm, palette, type scale, rounded bento cards, pricing block, frequently-asked-questions accordion, and footer described below. Every brand, product, integration, person, and organisation name in this specification is invented. App screenshots, icons, logos, and avatars are always labelled placeholder boxes; never fetch or hotlink real artwork.

## Goal

Build a long, confident product page on a black canvas with pale rounded panels. The visitor should understand the offer in the hero, see the connected-modules idea, scan a bento of capabilities, walk through calendar, assistant, tasks, notes, and quick-launcher features, reach one simple lifetime price, read answers to common questions, and finish at a large footer. Motion is quiet and springy: content rises 30px while fading in, the questions accordion expands over 500ms with a soft spring curve, and small controls ease over 200ms. Nothing loops except gentle ambient card movement, and nothing moves under reduced-motion preferences.

## Rules

- One page only, with in-page anchors for Features, Questions, Updates, and Pricing. Every other link is a placeholder on the reserved example domain, written so the address is never the final token of a sentence.
- No real company, product, operating system, cloud service, integration, person, or place name may appear. Refer to the platform generically as a desktop computer, to sync generically as the visitor's own cloud account, and to integrations with invented names.
- No currency symbols or currency codes anywhere. Prices are written in words, for example twenty-nine and thirty-nine.
- Media is always a labelled placeholder box with a visible caption such as "Placeholder: calendar week view" on a flat palette fill. Integration tiles show invented initial letters, not logos.
- All copy must be readable with JavaScript disabled; the accordion answers are present in the document and expandable through native disclosure behaviour as a fallback.
- Honour reduced-motion preferences as specified in the motion table.
- Keep the document semantic: one main heading for the hero statement, section headings in order, the pricing features as a list, and each question as a button controlling a region.

# Replica Specification

## §1 Palette and type

Palette, used exactly:

- Page background, pure black: #000000.
- Pale panel surface: #f5f5f5. Slightly lighter panel: #f7f7f7. Pure white cards and text on black: #ffffff.
- Primary text on pale surfaces: #000000. Secondary text on pale surfaces: #666666. Muted text and small print: #757575.
- Accent blue for links, focus rings, and small highlights: #0099ff.
- Warm amber for a single badge or rating accent: #ffa600.
- Hairlines on pale panels: black at 10 percent opacity. Hairlines on black: white at 16 percent opacity. Dimmed white text on black: white at 60 percent opacity; faint decorative white: white at 20 percent opacity.

Type system:

- One family throughout: a clean neo-grotesque display sans with tight spacing at large sizes and a matching text cut for body copy. Fall back to a system sans stack. No serif anywhere.
- Hero statement: 80px, line height 84px, weight 600, letter spacing about minus 0.03em, width about 730px at desktop.
- Section titles: 60px, line height 64.8px, weight 600, letter spacing about minus 0.025em, maximum width 700px, narrower feature titles about 400px.
- Pricing headline: 60px on black in white; the price figure itself 80px, line height 80px, weight 600, with the struck-through earlier figure at 30px.
- Card titles: 24px, line height 31.2px, weight 600. Featured strip title: 26px, line height 33.8px.
- Body copy: 17px to 18px, line height 1.5, colour #666666 on pale panels and white at 60 percent on black.
- Small labels, chips, and nav links: 16px. Micro labels and footnotes: 12px to 14px, colour #757575.
- Navigation wordmark: 20px, line height 20px, weight 600, white.
- Eyebrow labels above section titles: 16px, weight 600, colour #000000 on pale or white on black, often paired with a small square icon placeholder.

Shape language: very rounded. Large panels use 60px radius, medium cards 30px, inner cards 20px, small tiles 14px, pills and buttons fully round at 120px radius or 999px. Buttons are black pills with white text on pale surfaces and white pills with black text on black. Chips are pale grey pills with 16px text. Shadows are soft and wide, black at 8 to 12 percent opacity, never hard-edged. Page content column is about 1200px maximum, centred, with 24px side padding on desktop.

## §2 Header

A floating header over the black background, height about 72px. Left: a small rounded-square app-icon placeholder, 36px, with the letter D, beside the wordmark "Dayfold" at 20px white. Centre or right: nav links Features, Questions, Updates, Pricing at 16px white at 80 percent opacity, brightening to full white on hover over 200ms. Far right: a white pill button labelled "Download" with black text. On scroll the header gains a black background at 80 percent opacity with a backdrop blur and a white hairline at 16 percent opacity underneath. Below 810px the links collapse behind a menu button that opens a black panel with the same links stacked at 24px.

## §3 Hero

The hero sits inside a large pale panel, background #f5f5f5, radius 60px, inset from the black page by about 16px on each side, padding about 96px top and 72px bottom. Centred text. Eyebrow chip: "Tasks, notes and calendar. One beautiful desktop app." in a white pill. Then the h1 "Your day, beautifully connected." at 80px black. Paragraph, maximum width 640px, 18px, #666666: "Meet Dayfold, your all-in-one planner. Bring your calendar, tasks, reminders, and notes together in one beautifully simple workspace. Plan your days, organise your life, and keep everything connected." A social-proof row: five small circular avatar placeholders overlapping, then "Used by more than two thousand desktop users" at 16px. A black pill button "Get Dayfold for desktop" with a small download arrow, followed by three reassurance items separated by dots: "One-time payment", "Local and private", "Current desktop system or later". Below, a wide app-window placeholder, aspect ratio about 16 by 10, radius 30px, white fill, captioned "Placeholder: Dayfold week view with tasks and notes", containing a drawn mock interface of columns, event blocks in pale grey and accent blue, and a sidebar list, all as flat shapes with text labels. The hero block rises and fades in on load; the window placeholder follows with a slight delay.

## §4 Connected modules strip

On black, centred, white text. Statement at 32px: "Dayfold connects your events, notes, tasks, contacts, and reminders in one clear, organised place." Beneath, a row of four module tiles, each a dark panel with 20px radius, an icon placeholder, and a label: Calendar, Notes, Reminders, Contacts. A line of 16px white at 60 percent: "Your data stays private, synced through your own cloud account." Then an integrations block: heading "Dayfold works with the apps you already use, so all your tasks and events finally live in one place." and a grid of twelve invented integration tiles with initial letters and names such as Tasklane, Linework, Fieldnotes, Tickpath, Notely, Calbridge, Clickfield, Thingsmith, Relaychat, Postbox, Taskbridge, Trackstack, and Wikifield. The last six tiles carry a small "soon" chip. Tiles are white at 6 percent opacity panels with 14px radius; hovering lifts a tile 4px over 200ms.

## §5 Everything together bento

Eyebrow "Everything you need, together." Section title "One app. Endless possibilities." at 60px, then a paragraph: "Your calendar, tasks, notes, and reminders finally work together. Everything you need to plan your days, stay organised, and get things done, all in one place." Below, a bento grid of pale cards on black: a wide card "Plan your day" with a placeholder morning-briefing panel; a card "Reminder" with a drawn reminder chip; a card "Connections" showing linked item rows; a card "Inbox" with a capture list; and a card "Repeat as habit" with a week of dots. Cards use #f5f5f5 fill, 30px radius, 32px padding, 24px card titles, and 16px #666666 copy. Grid gaps are 20px. Cards reveal on scroll rising 30px while fading in.

## §6 Calendar feature

Two-column feature row inside a pale panel. Left: eyebrow "Calendar and events", title "More than just a calendar." at 60px with width about 400px, paragraph "Your events are connected to everything that matters. Add tasks to events, link notes, organise with folders and tags, and sync with your system calendar. Join meetings right from Dayfold without missing a beat." Then a chip list: "Weekly and monthly view", "Two, three, and four day views", "Everything in your calendar", "Join meetings". Right: a placeholder panel captioned "Placeholder: month view with linked tasks", drawn as a calendar grid with event pills in #0099ff, #ffa600, and pale grey. The row alternates direction with the following feature rows.

## §7 Privacy, languages, companion apps, and assistant cards

A grid of four cards. Privacy card: eyebrow "Privacy and security", title "Your data stays on your computer.", copy "Dayfold is local-first. We do not store any of your data: everything lives on your device and syncs only through your own cloud account." Chips: "Local-first", "Cloud sync", "No servers". Languages card: eyebrow "Languages", title "Speaks your language.", copy "Use Dayfold in English, French, German, Spanish, or Chinese, with the whole app translated." Language names are listed as plain text chips in English only, to keep the page single-language. Companion card: eyebrow "Coming soon", title "Phone, tablet, and watch.", copy "The companion apps are on their way, so your tasks, notes, and calendar will follow you everywhere." Chips: "Phone", "Tablet", "Watch". Assistant card, wider: eyebrow "Assistant chat and agent tools", title "Your planning partner", paragraph "Foldy, the built-in assistant, sees your whole Dayfold, sums up your morning, plans your day, and prepares you for meetings. Bring your own model key, or connect any compatible agent client." Chips: "Agent mode", "Daily summary and planning", "Bring your own key", "Tool protocol support". Four small model tiles carry invented names: Clarity, Chatfield, Gemline, and Swiftmind. Assistant card artwork is a placeholder chat panel with message bubbles.

## §8 Tasks and habits

Feature row, pale panel, reversed columns. Eyebrow "Tasks and habits", title "To-dos that do so much more." at 60px, paragraph "Break big ideas into subtasks, set reminders, add rich notes, and connect tasks to events or other notes. Turn recurring tasks into habits, organise with priorities, statuses, and tags, and switch between list, board, and calendar views. Keep track of everything with Inbox and Upcoming." Chips: "List view", "Board view", "Habits", "Set reminder", "Subtasks", "Due date", "Date range", "Priority". Artwork placeholder captioned "Placeholder: task board with habit streaks", drawn as three columns of task cards with checkboxes and priority dots.

## §9 Notes and documents

Feature row, pale panel. Eyebrow "Notes and documents", title "A place for every thought." at 60px, width about 400px, paragraph "Capture ideas in a beautiful, intuitive block-based editor. Create tasks, subtasks, events, and even other notes directly inside your pages. Keep everything organised with folders, tags, custom icons, and beautiful covers." Chips: "Block editor", "Beautiful notes", "Assistant summary", "Assistant rewriter", "Add events and tasks", "Tags and folders". Artwork placeholder captioned "Placeholder: note page with embedded task blocks", drawn as a document column with heading bars, text lines, and an embedded checklist.

## §10 Quick launcher

Feature row, pale panel, reversed. Eyebrow "Quick launcher", title "A shortcut to everything." at 60px, paragraph "Search anything, create tasks, schedule events, or capture notes in seconds. Just press a keyboard shortcut, type, and you are done. No interruptions, no switching windows." Chips: "Quick access", "Quick search", "Create tasks, events, and notes". Artwork placeholder captioned "Placeholder: launcher search overlay", drawn as a floating rounded search box with result rows. Pressing the slash key while on the page may open a decorative replica of this overlay with a search field that filters a short invented list; Escape closes it.

## §11 Pricing

On black. Eyebrow "One price. Lifetime access." Title "One-time payment. No subscription." at 60px white, paragraph in white at 60 percent: "Get lifetime access to Dayfold on your computer. Try it risk-free. If Dayfold does not fit your workflow, write to us within fourteen days and we will refund your purchase." A white pricing card, radius 30px, maximum width about 520px, centred or right-aligned beside the copy. Card contents: title "Dayfold app for desktop" at 24px; the price figure written in words as a large "twenty-nine" at 80px with the earlier figure "thirty-nine" struck through at 30px beside it; a line "Twenty-nine for a limited time. The price will rise to thirty-nine soon."; a feature list with check marks: "One-time payment", "Fourteen-day money-back guarantee", "Lifetime access and updates", "All features unlocked from day one", "Native desktop app", "Companion apps coming soon", "Two device licences". A black pill button "Get Dayfold for desktop" full width. Small print at 12px #757575: "Secure checkout through our payment partner. Prices exclude local taxes and may vary by location." No currency symbol or code appears anywhere in this section.

## §12 Closing call to action

A pale panel, radius 60px, centred. Title "Make room for a better day." at 60px, paragraph "One beautiful place for everything on your mind and everything on your schedule. Meet your new favourite desktop app." and a black pill button "Get Dayfold for desktop". Behind the text, faint oversized calendar grid lines at 10 percent opacity. The panel reveals on scroll like other sections.

## §13 Frequently asked questions

On black. Title "Frequently Asked Questions" at 60px white, width about 440px, with an intro line "Meet Dayfold, your all-in-one planner. Bring your schedule, tasks, and notes together and make every day feel effortless." and a white pill link "Have a question?" Then an accordion of thirteen questions, each row separated by a white hairline at 16 percent opacity, question text 20px white, a plus icon at the right that rotates to a cross when open. Questions: What is Dayfold? Which system version do I need, and is there a phone app? Where is my data stored, and is it private? Does it sync across my computers? Does it work with my system calendar, reminders, and other services? What can the assistant do, and is it private? How much does it cost? How many computers can I use it on? Is there a free trial? Which languages is Dayfold available in? Which models can the assistant use? Does Dayfold support agent tool protocols? How do I get help? Each answer is two or three sentences of invented, consistent copy: local-first storage, sync through the visitor's own cloud account, lifetime price written in words, fourteen-day refund, two device licences, five languages, bring-your-own-key assistant, and support by writing to support at the reserved example domain, phrased mid-sentence. Only one answer open at a time; opening animates height and opacity over 500ms with the spring curve in the motion table.

## §14 Featured strip and footer

A centred strip on black: title "Featured on" at 26px white, then a row of six invented publication wordmarks as text placeholders: Productfield, Appdaily, Toolstack, Launchpad Weekly, Indie Apps, and Desktop Digest, in white at 40 percent opacity. Footer on black with a top hairline. Left column: app-icon placeholder, "Dayfold" wordmark, tagline "Your day, beautifully connected." and "Tasks, notes and calendar. One beautiful desktop app." plus a white pill "Download Dayfold desktop app". Link columns: Menu (Home, Features, Questions, Pricing, Docs, Updates), Navigation (Contact, Help and docs, Share feedback, Roadmap, Privacy policy, Terms of service, Customer portal), and More products with invented names (Yard Site, Desktop Supply, Pastefield, Dockfield, Runfield, Revfield, Iconfield, Selectedfield, Framefield, Blockfield). Bottom row: "©2026 Dayfold. All rights reserved" and "Built with care by the Dayfold studio" in 14px white at 60 percent. No real person is named.

## §8A Motion Table

Source labels: CDP means measured in a rendered browser session; CSS means read from the stylesheet or inline initial states; JS means read from script constants. Rows marked untriggered were present in code but not fired during measurement and are labelled honestly as such. Scroll-reveal rows use a script-driven animation loop, so no browser animation event is emitted for them; their initial states are measured and their timing is taken from script constants, which is stated per row.

| # | Trigger | Element / property | From to | Duration / delay / stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Question row click | Accordion answer region, height and opacity | Height 0 and opacity 0 to natural height and opacity 1; closing reverses | 500ms, delay 0, no stagger | Spring sampled as a multi-stop easing curve, approximately cubic-bezier(0.22, 1, 0.36, 1) with a soft settle | None; page does not jump | Motion library spring; free alternative is a CSS grid-template-rows transition | Instant open and close | CDP |
| 2 | Question row click | Plus icon, transform rotate | 0deg to 45deg forming a cross | 500ms, delay 0 | Same spring curve as row 1 | None | Motion library; free alternative is a CSS transform transition | Instant rotation | CDP |
| 3 | Scroll into view | Section titles, cards, and panels, opacity and transform translateY | Opacity 0 and translateY 30px to opacity 1 and translateY 0 | About 600ms, delay 0, stagger about 80ms between siblings | cubic-bezier(0.44, 0, 0.56, 1) | Triggered once when the element enters the viewport; initial state is opacity 0 with a 30px downward offset | Motion library while-in-view; free alternative is IntersectionObserver plus CSS transitions | Elements visible immediately, no offset | CSS initial state plus JS easing; no CDP event emitted |
| 4 | Page load | Hero eyebrow, title, paragraph, and button, opacity and translateY | Opacity 0 and translateY minus 30px for the top cluster to opacity 1 and translateY 0 | About 600ms, stagger about 80ms | cubic-bezier(0.44, 0, 0.56, 1) | None | Motion library; free alternative is CSS keyframes on load | Visible immediately | CSS initial state plus JS easing |
| 5 | Hover on nav links and footer links | Link colour and opacity | White at 60 to 80 percent opacity to full white | 200ms, delay 0 | cubic-bezier(0.27, 0, 0.51, 1) | None | CSS transition | Instant colour change | JS transition constant |
| 6 | Hover on buttons and integration tiles | Transform translateY and background colour | translateY 0 to minus 4px for tiles; button background lightens one step | 200ms, delay 0 | cubic-bezier(0.27, 0, 0.51, 1) | None | CSS transition | No lift; colour change only | JS transition constant, untriggered |
| 7 | Scroll past hero | Header background and hairline, background colour and opacity | Transparent to black at 80 percent opacity with blur | 200ms, delay 0 | cubic-bezier(0.27, 0, 0.51, 1) | Tied to scroll position | Hand-written scroll listener plus CSS transition | Header always solid black | CSS, untriggered |
| 8 | Slash key or launcher chip click | Quick-launcher overlay, opacity and scale | Opacity 0 and scale 0.96 to opacity 1 and scale 1 | 200ms, delay 0 | cubic-bezier(0.27, 0, 0.51, 1) | Locks background scroll while open | Motion library; free alternative is a CSS transition on a dialog element | Instant appearance | JS, untriggered |
| 9 | Mobile menu button click | Mobile nav panel, opacity and translateY | Opacity 0 and translateY minus 12px to opacity 1 and translateY 0 | 300ms, delay 0 | cubic-bezier(0.44, 0, 0.56, 1) | Locks body scroll while open | Motion library; free alternative is CSS transition | Instant appearance | JS, untriggered |
| 10 | Ambient, while pricing card visible | Pricing card highlight sheen, background position | Sheen sweeps left to right across the card top edge | About 2400ms, repeating with a long pause | ease-in-out | Pauses off-screen | CSS keyframes; hand-written equivalent | No sheen movement | CSS, untriggered |

Excluded from the table as non-motion artefacts: a zero-duration web animation fired by the accordion machinery on first interaction, and third-party tracking and chat-widget scripts, which are not part of the design and must not be rebuilt. No loading spinner, skeleton screen, or consent banner belongs to this design.

## Responsive

- Breakpoints at 1200px and 810px. Between 810px and 1199px the content column narrows, section titles drop to about 48px, feature rows keep two columns with smaller artwork, and the bento grid becomes two columns.
- At and below 809px: hero title about 44px, section titles about 36px, hero panel radius 30px, feature rows stack with artwork below copy, bento and card grids become one column, integration tiles become three per row, pricing card full width, accordion question text 18px, footer columns stack, and the header uses the menu button.
- No horizontal scroll at any width; the app-window placeholder scales by aspect ratio; touch targets are at least 44px; hover lifts are disabled on coarse pointers while focus styles remain visible with a 2px #0099ff outline.

## What does not exist

- No subscription plans, tiers, or comparison table; one lifetime price only.
- No sign-up form, login, account page, or checkout flow on the page; download and purchase buttons are placeholders.
- No blog, changelog list beyond an Updates anchor, testimonials carousel, or star-rating widget.
- No video element and no autoplaying media; all artwork is labelled placeholder drawing.
- No dark-mode toggle; black page with pale panels is the fixed design.
- No chat widget, cookie banner, newsletter form, or search box in the header.

## Build

Build as one static page with semantic HTML, a stylesheet using custom properties for the palette, radii, and the two easing curves, and a small script for the accordion, header state, scroll reveals, mobile menu, and the decorative launcher overlay. A motion library is acceptable for springs and in-view reveals; the free alternatives named in the motion table are equally acceptable and preferred for weight. Draw all app artwork as inline flat shapes with captions; use no external images, fonts, or scripts. Buttons and links point to in-page anchors or placeholder addresses on the reserved example domain. The accordion must be fully keyboard operable with arrow keys between questions, and the launcher overlay must trap focus and close on Escape.

## Verify

- Palette audit: only the hex values and opacity variants in section 1 appear; accent blue #0099ff and amber #ffa600 are used sparingly.
- Type audit: hero 80px over 84px line height, section titles 60px over 64.8px, price figure 80px, card titles 24px, wordmark 20px at desktop width; reduced sizes at the 810px breakpoint with no horizontal scroll.
- Motion audit: accordion opens and closes in 500ms with the spring curve and the plus icon rotates 45 degrees in the same time; reveals start at opacity 0 offset 30px and settle with cubic-bezier(0.44, 0, 0.56, 1); small controls ease over 200ms with cubic-bezier(0.27, 0, 0.51, 1).
- Content audit: prices appear only in words with no currency symbol or code; no real product, system, service, integration, publication, or person is named; every screenshot and logo area is a labelled placeholder; placeholder addresses use the reserved example domain and never end a sentence.
- Accessibility audit: one main heading, ordered section headings, accordion buttons expose expanded state, focus outlines are visible, contrast of #666666 on #f5f5f5 and white at 60 percent on black is checked for body text, and reduced-motion removes rise, spring, and sheen while keeping all content visible.
