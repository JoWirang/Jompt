---
title: Milo Ferran — Designer and Developer
sourceUrl: https://www.eduardbodak.com
siteType: Portfolio
author: tole
tags: portfolio, designer-developer, rolling-type, beige-and-pink, motion
---

# Milo Ferran — Designer and Developer

## Role

You are a senior front-end developer and interaction designer rebuilding a single-page portfolio for a fictional independent designer-developer. Treat this specification as the complete brief: every name, project, price, place, and line of copy below is invented for the replica and should be used exactly as written. Do not substitute real brands, real people, or real project titles anywhere in the finished page.

## Goal

Build one long, confident portfolio page that sells a single person rather than an agency. The page must feel warm, tactile, and slightly playful: a cream paper background, near-black ink, one electric pink accent, enormous tightly-tracked headlines, small monospace labels, and rolling text inside almost every pill-shaped button. A visitor should understand within the first screen that this person designs, builds, and animates websites end to end, then scroll through three featured projects, a dark services chapter, a “next chapter” bridge, a sitemap-style footer, and a connect panel carrying pricing, contact details, and answers to common questions.

## Rules

- One page only. Navigation scrolls to chapters on the same page or opens the connect panel; there are no separate project, about, or blog pages in this replica.
- Use only the fictional copy, names, prices, and contact details given here. The contact email is hello@miloferran.example and every outbound link points to a .example address.
- All imagery and video are labelled placeholder boxes with a short caption inside, for example “[Placeholder: project film still, 16:10]”. Never hotlink or invent a real image URL.
- No cookie banner, consent bar, newsletter pop-up, chat widget, or age gate of any kind.
- The pink accent is seasoning, not a fill colour for large areas: selection highlight, rolling hover text, small markers, and the custom cursor state. Large surfaces stay cream or near-black.
- Buttons roll their label vertically on hover (the same word stacked three times inside a clipped pill). This rolling label is the signature interaction and must appear in the header navigation, footer links, channel links, and accordion controls.
- Respect reduced-motion preferences: when reduced motion is requested, disable rolling labels, smooth scrolling, and entrance movement, and show all content in its final state.
- Keep the page fully usable with a keyboard: visible focus rings in the pink accent, logical tab order, and accordion and panel controls operable with Enter, Space, and Escape.

# Replica Specification

## §1 Palette and type

The palette is deliberately tiny — four measured values carry the whole page:

- Ink: #000000 — body text on cream, and the background of the dark chapters.
- Paper: #f9f4ec — the warm cream page background and text colour on dark chapters.
- Paper shade: #ede8de — card surfaces, media placeholder fills, and quiet panel backgrounds on the cream chapters.
- Accent pink: #ff47e7 — text selection, rolling hover labels, small rules and dots, focus rings, and the custom cursor pill. Use it sparingly so it stays electric.

Muted text is the ink or paper colour mixed toward transparency at roughly forty percent strength; do not introduce grey hex values of your own. Hairline dividers are the current text colour at low opacity.

Type uses two voices only. Headlines and body copy share one tight grotesque sans-serif with slightly condensed proportions, semibold weight almost everywhere, line-height locked at 1.0, and negative letter-spacing that tightens as size grows: about −0.08em on display and first-level headings, −0.07em on second-level headings, −0.05em on smaller headings and body text. The display size is fluid, scaling from roughly 4.5rem on small screens to 10rem on wide screens; first-level headings scale from about 3.5rem to 5.6rem, second-level from 2rem to 3.25rem. Body copy sits at 1.25rem, secondary copy at 0.875rem. The second voice is a monospace used only for micro-labels — eyebrows, numbers, timestamps, and captions — at about 0.69rem, medium weight, letter-spacing around −0.03em, usually uppercase. Tabular numerals are enabled so clocks, prices, and counters do not jitter. No other typeface, weight, or italic style appears anywhere.

Layout runs on a fluid grid: eight columns on narrow screens, twelve columns from 1000px upward, with side margins between 1rem and 1.5rem and gutters between 0.5rem and 1rem. Almost every chapter aligns its headline, labels, and media to this grid rather than centring content, which gives the page its editorial, poster-like rhythm.

## Fixed header

A fixed header floats over every chapter with pointer events only on its controls, so it never blocks scrolling content beneath it. On the left, three pill navigation buttons read “Services”, “Work”, and “Connect”. Each pill contains its label stacked three times inside a clipped, fully rounded outline; on hover the stack rolls upward so an accent-pink copy of the word takes the place of the ink copy, with a slight rotation as it travels. “Services” and “Work” smooth-scroll to their chapters; “Connect” opens the connect panel described later. A thin vertical hairline drops from the header at roughly the quarter-width mark, acting as a quiet alignment marker; it hides when it would collide with chapter content.

On the right of the header sit two small language pills, “EN” and “FR”, in the same rolling style, with the active language filled. Switching language is decorative in this replica: it swaps the active pill state but does not translate the page, and this limitation should be honest in the code rather than faked with machine-translated copy. On narrow screens the header compresses: the three navigation pills shrink to secondary text size, the language pills move closer, and the alignment hairline disappears.

## Hero

The hero fills the first viewport on the cream background. A monospace eyebrow near the top reads “Milo Ferran · Designer and Developer”. Below it, the display headline spans most of the grid in three tight lines: “Crafting websites that feel good.” The word “feel” may carry the pink accent on hover of the headline, but at rest the headline is pure ink. Under the headline, a short row pairs a location label, “Port Sable — working remotely, worldwide”, with a one-line promise: “For brands that believe every detail matters.”

Behind or beside the headline sits a large outlined globe drawn with thin strokes: a circle, several meridian ellipses, and one equator line, all in ink at low opacity. It is decorative, slowly present rather than spinning, and it must never reduce headline legibility. A custom cursor replaces the default pointer on fine-pointer devices: a small ink dot that expands into a pink pill labelled “View” over project media and “Open” over accordion rows, shrinking back elsewhere. Touch devices keep the native behaviour with no custom cursor.

The lower half of the hero is a three-item work strip. Each item is a media placeholder box (labelled, for example, “[Placeholder: Lantern Reel — looping product film]”) with the project name beneath it in second-level heading size and a small circular arrow button at its corner. The three fictional projects are “Lantern Reel”, “Harbour & Vale Equity”, and “Paper Finch”. Hovering an item lifts its media slightly, reveals the pink “View” cursor pill, and rolls the arrow button’s icon. Clicking an item does not navigate anywhere in this replica; it briefly emphasises the item and returns focus to it, because no project detail pages exist.

## Services chapter

The services chapter inverts to the dark theme: near-black background, cream text, pink reserved for rolling hover labels and small markers. It opens with a second-level headline, “Every project includes strategy, design, development and motion.”, set across the grid with the final word followed by a pink full stop. A monospace eyebrow above it reads “What I do”.

Three service rows follow, each a full-width band separated by hairlines. Each row has a large title button on the left — “Website Design”, “Website Development”, “Website Motion” — a one-sentence description in the middle, and a small stack of micro-cards on the right. The descriptions read: “Thoughtful interfaces people enjoy using. Quality first.” for design; “From first sketch to the real thing, without losing the details along the way.” for development; and “Animation and micro-detail that make a website feel a little more alive.” for motion. The micro-cards are small paper-shade tiles with monospace captions such as “Layout”, “Type”, “Build”, “CMS”, “Easing”, and “Timing”, arranged in a slightly fanned stack.

Interacting with a service row — hovering it on desktop, tapping it on touch — highlights that row: its title colour shifts toward the accent, the micro-cards fan out with a small stagger, and a thin progress line under the row fills. Only one row is highlighted at a time. The rows are buttons for accessibility, but activating one does not open a new page; it simply pins the highlight until another row is chosen.

## Manifesto interlude

Between services and the footer bridge, a short cream interlude carries one oversized statement across the grid: “When everything looks the same, details make the difference. Always.” Two oversized initial letters from the fictional monogram, “M” and “F”, sit at opposite edges of the statement in display size, partially cropped by the viewport on narrow screens. This chapter has no buttons and no media; its job is rhythm and conviction, and it should be given generous vertical padding so the page breathes before the dark footer.

## Next-chapter bridge

A dark band follows, labelled with a monospace eyebrow “Next chapter” and a huge rolling headline that reads “Explore the interactions behind the work” twice in a stacked, clipped arrangement, rolling on hover like the navigation pills but at display scale. A row of four thin vertical lines punctuates the band, echoing the header hairline. Activating the headline scrolls back up to the hero work strip, closing the loop of the page rather than leaving it. Beneath the headline, a horizontal strip of six small media placeholder tiles scrolls or steps sideways with a “Show next media” button; each tile is labelled “[Placeholder: interaction study]” with a number. The button advances the strip by one tile and wraps around at the end.

## Footer

The footer stays dark and is organised like a sitemap. A monospace heading reads “Sitemap”, followed by the same three rolling pill links as the header: “Services”, “Work”, “Connect”. A second column headed “Channels” lists four rolling links — “Portfolio Index”, “Professional Network”, “Short Posts”, “Photo Feed” — each pointing to a .example address and opening in a new tab with appropriate rel attributes. A third column shows the local time in Port Sable as a live clock in tabular numerals, labelled “Port Sable”, updating once per minute, plus the line “Remote, worldwide”.

The bottom row of the footer carries “© 2027 Milo Ferran”, rolling links labelled “Imprint” and “Privacy” (both pointing to .example addresses and opening nothing in this replica beyond their href), and the credit line “Crafted by Milo”. Footer text is secondary size; headings are monospace micro-labels. On narrow screens the columns stack in sitemap, channels, clock order, and the bottom row wraps into two lines.

## Connect panel

Activating any “Connect” control opens a full-screen panel over the page, cream background, ink text, with a rolling “Close” pill fixed at the top right and Escape-to-close behaviour. Focus moves into the panel on open and returns to the invoking control on close; the page behind does not scroll while the panel is open. The panel headline reads “Pricing, contact details and answers to common questions.”

The pricing block, headed “Pricing” in third-level size, explains “Every project includes strategy, design, development and motion, tailored to your goals.” Two package cards sit side by side on desktop and stack on mobile. The first, “One Pager”, is described as “For focused stories.”, runs “6–8 weeks”, and is priced “From €6,400”, with a sample strip of three small media placeholders. The second, “Full Site”, is described as “For growing brands.”, runs “10–14 weeks”, and is priced “From €12,800”, also with three sample placeholders. Prices are fictional and must be shown exactly as written; there is no currency switcher, discount, or checkout.

The contact block, headed “Contact”, says “The easiest way to reach me is directly. You can also find me across different channels.” The email hello@miloferran.example appears in large type as a copy-to-clipboard button: activating it copies the address and swaps its helper label from “Click to copy” to “Copied” for a few seconds, with a polite live-region announcement. Below it, the same four channel links from the footer repeat as rolling pills, followed by the Port Sable clock and “Remote, worldwide”.

The answers block, headed “Answers”, is an accordion of three numbered questions. Each row shows a monospace number, the question in heading size, and a rolling “Open”/“Close” pill. The questions and answers are: “01 — Do you offer development only?” answered “Yes. One Pager starts from €4,200 and Full Site from €8,600 when design is supplied.”; “02 — Do you work internationally?” answered “Yes — most projects are remote, with calls scheduled across time zones.”; and “03 — Can I edit the website myself?” answered “Yes. You will be able to manage and update the content yourself; we choose the editing setup together before build begins.” Only one answer is open at a time, opening one closes the others, and the open row’s pill rolls from “Open” to “Close”. The panel ends with the line “© 2027 Milo Ferran · Crafting websites that feel good.”

## §8A Motion Table

Motion is small, fast, and physical: rolling labels, fanning cards, and colour shifts, all on one shared expo-style ease. Durations below are the measured values for each behaviour; anything not listed with a duration was not observed precisely enough to state one and must be implemented without inventing a number — use the shared ease and a duration in the same family as its neighbours, or leave it effectively instant under reduced motion.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Hover / focus | Header, footer, and channel pill labels | Label stack rolls upward (translate) with a slight rotate; accent copy replaces ink copy | 400 ms | cubic-bezier(0.5, 0.6, 0, 1) |
| Hover / focus | Pill label accent layer | Clip-path wipe reveals the pink copy as the stack rolls | 400 ms | cubic-bezier(0.5, 0.6, 0, 1) |
| Hover | Circular arrow buttons on work items | Icon rolls/translates inside its clipped circle | 400 ms | cubic-bezier(0.5, 0.6, 0, 1) |
| Hover / tap | Service row title | Title colour shifts toward the accent | 250 ms | cubic-bezier(0.5, 0.6, 0, 1) |
| Hover / tap | Service micro-cards | Cards fan out with a small translate stagger | 250 ms | cubic-bezier(0.5, 0.6, 0, 1) |
| Hover / tap | Service row progress line | Progress custom property fills under the active row | 150 ms | cubic-bezier(0.5, 0.6, 0, 1) |
| Hover | Work media placeholders | Media lifts slightly; custom cursor expands to a labelled pink pill | not recorded | not recorded |
| Scroll | Chapter headlines and media | Entrance movement as chapters enter the viewport | not recorded | not recorded |
| Click | Connect panel open/close | Panel covers the viewport; focus moves in and back | not recorded | not recorded |
| Click | Accordion rows | Answer expands; Open/Close pill rolls | not recorded | not recorded |
| Click | “Show next media” button | Placeholder strip advances by one tile and wraps | not recorded | not recorded |
| Always | Globe outline in hero | Decorative presence only; no continuous spin | not recorded | not recorded |

A secondary overshoot ease, cubic-bezier(0.55, -0.4, 0.4, 1), exists in the design system for playful elements such as the cursor pill and arrow buttons; apply it where a slight overshoot feels right, but do not attach invented durations to it. Smooth scrolling between chapters uses an eased, slightly damped feel rather than a native jump, and is disabled entirely under reduced-motion preferences. No parallax depth, scroll-jacking, pinned sequences, or autoplaying carousels are part of this design.

## Responsive

The layout is specified and verified at a wide desktop width around 1440px and a narrow phone width around 390px; intermediate widths follow from the breakpoints below rather than from separate designs, so treat tablet behaviour as a faithful interpolation, not a separately verified layout. From 1000px upward the grid has twelve columns, the hero work strip shows three items in a row, service rows lay out title, description, and micro-cards side by side, pricing cards sit in two columns, and the footer uses three columns. Below 1000px the grid drops to eight columns, the header compresses, and service rows stack their description under the title with micro-cards below. Below 700px the hero headline wraps to more lines at its minimum fluid size, work items stack full-width, pricing cards stack, the footer columns stack, and the manifesto monogram letters crop at the viewport edges. Below 390px the root font size scales down proportionally so the display headline never overflows. Hover-only effects (rolling labels, cursor pill, media lift) must have tap and focus equivalents, and no information may be available on hover alone. The custom cursor appears only on devices with a fine pointer and hover capability.

## What does not exist

There are no project detail pages, case-study pages, about page, blog, shop, booking calendar, contact form, newsletter signup, search, login, or language-translated version of the copy in this replica — the language pills switch state only. There is no real photography or video; every visual is a labelled placeholder box. There is no cookie or consent banner, no analytics prompt, no chat widget, and no loading screen beyond the browser’s own. Social channels are fictional labels pointing to .example addresses, not real profiles. Prices, timelines, the city, the clock label, and every project name are invented; nothing on the page should be presented as a real offer.

## Build

Build a single static page with semantic landmarks: header, main with one section per chapter, footer, and a dialog-like connect panel with correct focus handling. Use CSS custom properties for the four palette values, the type scale, grid margins and gutters, and the two easing curves so the whole design can be retuned from one place. Implement rolling labels as a clipped inline-flex column containing three copies of the label, translated on hover and focus-visible. Implement the accordion with real buttons and aria-expanded, the copy-email control with the clipboard API plus a fallback that selects the text, and the clock with a one-minute interval using tabular numerals. Keep JavaScript small and dependency-light: smooth scrolling, panel and accordion state, cursor pill, media strip stepping, clock, and copy feedback are the only behaviours needed. All placeholder media are divs with the paper-shade fill, a hairline border, and a centred monospace caption. Ensure the page works with JavaScript disabled as far as possible: all copy visible, accordion answers reachable, and the connect content present in the document rather than injected.

## Verify

Check the finished page against this list before calling it done. The headline, project names, prices, email, and footer lines match the fictional copy exactly, and no real brand, person, city, or project name appears anywhere. Only the four palette values are used, with pink confined to accents. Every pill label rolls on hover and keyboard focus within the stated timing, service rows highlight one at a time with fanning micro-cards and a filling progress line, and the connect panel opens from every Connect control, traps focus sensibly, closes with Escape or its Close pill, and returns focus to where it came from. The accordion opens one answer at a time, the email button copies hello@miloferran.example and announces it, the clock shows Port Sable time and updates, and the media strip advances and wraps. At phone width nothing overflows horizontally, tap targets are comfortable, and hover-only information is reachable by tap. With reduced motion enabled, rolling, smooth scrolling, and entrance movement stop while all content remains visible. Finally, confirm there is no consent banner, no external image or font request to a real brand asset, and no link that leaves the .example set.
