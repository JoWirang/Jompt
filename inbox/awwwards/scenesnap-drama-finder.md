---
title: SceneSnap Drama Finder
sourceUrl: https://shorthunt.app
siteType: Tech & SaaS
author: tole
tags: screenshot-search, short-drama, discovery, dark-ui, card-pack
---

# SceneSnap Drama Finder

## Role

You are a senior front-end engineer building a single-page, dark, app-like discovery product for vertical short dramas. The page feels like a polished consumer mobile app stretched gracefully across a desktop browser: near-black surfaces, poster artwork everywhere, pill-shaped controls, dense but legible metadata, and a playful collectible-card layer sitting on top of a practical search tool. Build it as one self-contained page with semantic landmarks, real buttons and links, keyboard-visible focus, and no external assets. Every poster, avatar, app badge, and hero image is a labelled placeholder box with its intended aspect ratio and subject written inside it; never hotlink artwork and never invent image URLs.

## Goal

Recreate the structure, density, hierarchy, and motion character of the reference homepage under a fully fictional brand. A visitor should understand within five seconds that they can drop in a screenshot from a clipped scene, learn the name of the series it came from, see which fictional streaming apps carry it, compare how much it costs to finish, and otherwise browse a daily free card pack, recently added titles, ranked charts per app, popular titles, and genre shelves. The page is a discovery surface, not a video player: previews are represented by poster placeholders and play affordances only, and outbound watching is represented by fictional app links.

## Rules

- Use only the fictional brand, titles, apps, people, prices, view counts, and copy given in this specification. Do not reuse any real service name, real series title, real platform name, or real marketing copy.
- Use only the seven measured colours listed in §1. Do not introduce additional hex colours anywhere, including gradients, shadows, borders, and placeholder fills; derive tints with opacity of those seven.
- Do not replicate any cookie or consent banner, permission prompt, or tracking notice, even as decoration.
- All links point to fictional in-page anchors or addresses ending in .example. Contact addresses use the .example suffix as well. Never use a real domain.
- Media is always a labelled placeholder box: a bordered rectangle naming the intended artwork, its aspect ratio, and any overlay text. No stock photos, no generated images, no emoji as icons; draw icons as simple inline vector shapes or text glyphs.
- Motion timings come only from the Motion Table in §8A. Anything marked not recorded must be built without a claimed duration: either instant or left to the browser default, and never described with an invented millisecond value.
- Respect reduced-motion preferences: when the visitor prefers reduced motion, looping shimmer, holographic, and sweep effects stop, and entrance movement becomes a plain fade or no movement at all.
- Keep the layout usable at both a wide desktop width and a narrow phone width, with the bottom tab bar appearing only in the narrow layout.

# Replica Specification

## §1 Palette and type

The palette is a dark neutral stack with one hot accent and two supporting jewel tones, all measured from the reference stylesheet. Background and deepest surface: #171717. Primary text and brightest surface: #fafafa. Secondary text, captions, and muted metadata: #a3a3a3. Hairlines, card borders, and quiet dividers: #262626. Hot pink accent for the primary call to action, hot badges, and rarity highlights: #ff2d87. Emerald for free labels, success states, and the upload affordance: #34d399. Antique gold for top-rank numerals, premium rarity, and chart emphasis: #c5a253. That is the complete colour set: seven values. Translucent overlays on posters are the background colour at partial opacity; frosted panels are the primary text colour at very low opacity over the background; scrim gradients fade from the background colour to transparent. Never add an eighth colour for a hover state — shift opacity, scale, or border brightness instead.

Typography is a clean geometric-humanist sans throughout, with no serif anywhere in the interface chrome. Headings are tight: letter-spacing between -0.03em and -0.02em, weight 700 to 800, line-height near 1.2. The hero headline uses a fluid size clamped between 24px and 34px. Section headings sit around 18px to 24px at weight 700. Body copy is 14px to 16px at weight 500 with line-height near 24px. Metadata is deliberately small and dense: episode counts, view counts, and app names at 12px to 13px, micro-labels and rarity stamps at 10px to 12px with letter-spacing of 0.04em to 0.06em, often uppercase. Rank numerals in the chart are large, heavy, and gold. Buttons are 13px to 14px, weight 600 to 700. Poster-card titles may scale with their container using container-relative units, clamped roughly between 12px and 28px for feature cards and between 9px and 13px for small shelf cards, so a card looks composed at any shelf width.

Shape language: pills everywhere for controls, radius 999px on buttons, chips, tabs, and badges. Cards use 12px radius as the default, larger feature panels 16px, small thumbnails and inputs 8px to 10px, avatars and the draw orb fully round. Borders are one-pixel hairlines in the divider colour. Spacing follows a 4px-based scale: 4, 8, 12, 16, 24, 32, and 40px steps, with section gaps at the large end and metadata rows at the small end.

## §2 Top chrome and primary navigation

A slim sticky header spans the full width on the background colour with a hairline bottom border. On the left, a compact wordmark: a small rounded-square logo placeholder labelled "logo mark" beside the fictional name SceneSnap in bold 16px. In the centre or left-of-centre, primary navigation as quiet text links with small icons: Today, Discover, Top, Draw, Me. The active item, Today, is bright primary text with a small pink dot or underline; inactive items are secondary grey and brighten on hover. On the right, a pill announcing the daily offer, reading "Today's free pack · 5 cards" with the word Free in emerald, followed by a guest account pill showing a round avatar placeholder, the word Guest, and the caption "Not signed in". The guest pill is a real button. Below the header on wide screens, a thin breadcrumb-like strip reads "Today / 14 short-drama apps" in muted 12px, establishing scope without taking hero space. On narrow screens the header compresses to wordmark plus guest pill, and primary navigation moves to the fixed bottom tab bar described later.

## §3 Hero: screenshot identification

The hero is a two-part composition. Left or top: an eyebrow line in pink uppercase micro-type, then the headline "What drama is this? Find it by screenshot" in the fluid 24px to 34px bold style, then one supporting sentence: "Name the show in seconds and see which app has it." A second, quieter line explains the mechanic: "Upload, drop, or paste a clip frame to name the show and see which app has it." Below, two large pill buttons side by side. The primary button is pink with dark or bright text reading "Upload screenshot" with a small badge "1 free" in emerald; the secondary button is a hairline-outlined dark pill reading "Paste" with the keyboard hint "Ctrl / ⌘ V" in muted type. Under the buttons, three trust items in a row, each a small icon plus 12px label: "Instant match", "Where to watch", "Free to try". Right or below: a tall poster placeholder in portrait aspect, labelled "hero poster placeholder, portrait 3:4, dramatic couple artwork", with a scanning-line overlay element that can sweep vertically, a floating match-result card overlapping its lower corner showing a fictional matched title, an app badge placeholder, and the caption "Matched in seconds", plus a small price chip reading "Finish for 4.99 credits". The whole hero sits on the plain background; depth comes from the poster, the floating card, and hairlines, not from a coloured backdrop. Drag-and-drop is represented visually by a dashed hairline dropzone state on the hero panel with the label "Drop a frame anywhere"; the actual file handling may be stubbed, but the dropzone must be focusable and the upload button must open a file picker limited to images.

## §4 Binge finder band

Directly under the hero, a wide rounded panel at 16px radius with a very low-opacity bright fill and hairline border promotes personalised discovery. Eyebrow: "Your next binge". Heading: "Find your next short-drama binge". Copy: "Learns your taste. Swipe addictive clips tailored to your taste across 14 apps." A pink pill button reads "Start watching". To the right, a small stack of three tilted poster placeholders fanned like playing cards, each labelled with a fictional title, suggesting the swipe deck. On narrow screens the panel stacks, copy first, fanned posters below, button full width.

## §5 Daily pack and collectible cards

A section headed "Daily pack" with a "5 cards" count and a Free label in emerald, plus a "For you" tag. Five portrait collectible cards in a row on desktop, horizontally scrollable on mobile. Each card is a poster placeholder at roughly 3:4 with: a rarity stamp in the top corner using fictional tiers such as R, SR, and SSR, with SSR in gold and SR in pink; the fictional title in bold over a bottom scrim; and a metadata row reading "EP 76" and "VIEWS 81.1M" in uppercase micro-type. Example fictional titles for the five cards: "The Lighthouse Keeper's Secret Bride", "My Rival Is a Werewolf Prince", "Accidental Heir to the Glass Empire", "The Chef Who Ruled the Night Market", and "Married to the Man I Sued". Cards rest at a slight fan rotation on desktop, each rotated a few degrees around the centre card, and straighten and lift on hover. The rarest card carries a holographic sheen treatment: a moving glow around its border cycling pink, emerald, and gold. A caption under the row explains the mechanic in one muted line: "Open today's pack, keep the cards you love, and jump straight to the app that has each show."

## §6 Recently added shelf

Section heading "Recently added" with a quiet "See all" link on the right. A horizontal shelf of smaller portrait poster cards, each with title, "EP" count, and a small rarity or new badge. Ten fictional entries are enough to overflow the viewport and imply scrolling: "The Florist Who Saved a Duke", "Seducing My Rival's Older Brother", "Fell for My Bodyguard", "The Marble Cage", "The Gardener's Borrowed Bride", "Mistook Me for the Intern? I Own the Company", "Frostbitten Hearts of the North", "I Ran from My Wedding to Marry My Enemy", "My Neighbour's Secret Empire", and "The Stolen Crown of Bramble Bay". Shelf cards use 12px radius, 13px titles truncated to two lines, and metadata at 12px in secondary grey. The shelf scrolls horizontally with hidden scrollbar and snap points; on desktop, edge fade masks hint at more content.

## §7 Hot right now: ranked charts

Section eyebrow "Hot right now", heading "Top charts", and a "See top dramas" link. Beneath, a row of filter chips: All, then fictional app names — LanternPlay, PocketStage, EmberClips, Moonlit Shorts, HarborPlay, Figment TV, Velvet Minute, Northlight, PebbleReels, Starling TV, and YourStage. The All chip is filled bright with dark text; the rest are hairline pills in secondary grey. The chart itself is a ranked list, two columns on wide screens and one on narrow. Each row: a large gold rank numeral, a small portrait poster placeholder, the fictional title in 14px bold, a pink HOT badge on the top entries, the app name in muted type, and a metadata line "EP 60 · 788.5M views" with invented figures. Seven rows are shown, with view counts descending irregularly to feel organic rather than sorted by views alone. Rows are separated by hairlines, brighten on hover, and the whole row is one link. Fictional chart titles: "The Double Life of My Billionaire Landlord", "My Stepbrother's Secret Recipe", "Swallowed by the Tide", "Mr. Hartley! Madame Is Leaving", "Mic Drop Heiress", "The President's Shy Wife", and "How to Tame a Silver Fox of the Highlands".

## §8 Popular titles and platform charts

Two quieter link-driven sections follow, designed for search visitors rather than app users. "Popular dramas" is a wrapping row of pill links to fictional titles: "The Veteran's Promise of Spring", "The Mafia Boss's Unexpected Florist", "Oops, I Had the President's Wolf Twins", "The Group Game at Blackwood Hall", "The Prisoner of Love: Surviving His Revenge Plot", and "Vicious Little Lies". "Platform charts" repeats the fictional app list as text links under the subheading "Top short dramas by app", each link pairing the app name with a small badge placeholder. These sections use plain typography, generous line spacing, and no cards, deliberately calmer than the shelves above.

## §9 Browse by genre

Heading "Browse by genre" with an "All genres" link. A grid or wrapping row of genre chips, larger than the chart filters, each a hairline pill with a small icon placeholder and label: Billionaire, Mafia, Werewolf, Revenge, Hidden Identity, Romance, Fantasy, Family, Campus, Mystery, Action, Sci-Fi, Sports, and LGBTQ+. Chips brighten and lift slightly on hover; on mobile they wrap into a compact two-or-three-per-row flow. No chip is pre-selected.

## §10 How it works

Heading "How to find a drama from a screenshot". Two numbered steps in side-by-side panels on desktop, stacked on mobile. Step one, with a large gold numeral: "Take a screenshot of the clip, or pause on a clear scene with faces." Step two: "Open the match to see the drama's name, which app has it, and the price to finish." Each panel includes a small labelled placeholder diagram: step one a phone-frame placeholder with a paused scene, step two a match-card placeholder with title, app badge, and price chip. Keep the copy exactly this short; the section sells speed, not detail.

## §11 Questions

Heading "Questions". Six question-and-answer pairs in an accordion or simple stacked list with hairline dividers. Questions: "What drama is this?", "Which app has this short drama?", "Is it free to watch?", "How do I find a drama without the name?", "Does SceneSnap play the episode?", and "Which microdrama apps does SceneSnap cover?" Answers are two or three sentences each, written in plain language, explaining that a screenshot or paused scene is enough, that a match lists every fictional app carrying the title with the listed price to finish, that many apps leave early episodes free before charging to unlock the rest, that matching works even when a clip used a different headline, that free preview episodes play on the title page when available, and that coverage spans fourteen fictional microdrama apps. Only one answer needs to be open by default; the rest expand on click with the fade timing from the Motion Table.

## §12 Footer and mobile tab bar

The footer opens with the line "Find the short drama, then where to watch it." in bold, followed by four link columns. Product: Today, Discover, Top, Genres, Draw. Apps: six fictional app names. Company: About, Blog, How it works, Contact, Recommend a drama. Legal: Privacy, Cookies, Terms, Affiliate notice, Copyright. All footer links point to .example addresses or in-page anchors. A bottom row carries a fictional copyright line with the current year and a "hello@scenesnap.example" contact address. On narrow screens a fixed bottom tab bar appears with five tabs — Today, Discover, Top, Draw, Me — each an icon placeholder over a 10px label, the active tab in pink, the bar frosted dark with a hairline top border, and page content padded so nothing hides beneath it. An "Add to home screen" prompt may appear as a small dismissible pill above the tab bar; it must be dismissible and must never block the hero actions.

## §8A Motion Table

Motion is quick, small, and app-like: nothing drifts, everything snaps with a short ease-out, and loops are reserved for loading shimmer, the scanning sweep, and the holographic rarity glow. Timings below are reconciled with rendered capture first, then measured stylesheet values, then script literals; where none of those observed a value, the entry says not recorded and no duration may be claimed.

| Element / trigger | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- |
| Page and panel entrance | Fade from transparent to opaque | 240ms | ease per keyframe | rendered capture, both viewports |
| Guest account sheet entrance | Fade from transparent to opaque | 240ms | ease per keyframe | rendered capture, both viewports |
| Poster placeholder while artwork loads | Background shimmer sweep, looping | 1150ms | ease-in-out | measured stylesheet |
| Hero scanning line | Vertical sweep down the poster, looping while matching | 1150ms | ease-in-out | measured stylesheet |
| Rarest card border glow | Holographic colour cycle pink to emerald to gold, looping | 900ms | linear | measured stylesheet |
| Collectible card rarity pulse | Scale pulse within the fan rotation | 450ms | default ease | measured stylesheet |
| Header chrome dismiss | Fade out, then visibility hidden | 480ms | default ease | measured stylesheet |
| Share sheet backdrop | Fade in | 160ms | default ease | measured stylesheet |
| Share sheet panel | Rise 18px while fading in | 200ms | cubic-bezier(.2,.85,.25,1) | measured stylesheet |
| Share dialog | Scale from 0.96 to 1 while fading in | 170ms | cubic-bezier(.2,.85,.25,1) | measured stylesheet |
| Primary button hover and press | Shadow and filter shift | 150ms | ease | rendered capture, desktop |
| Secondary button hover and press | Background colour shift | 200ms | cubic-bezier(.4,0,.2,1) | rendered capture, both viewports |
| Other buttons and chips, hover and press | Colour, background, and transform shift | 120ms to 200ms | cubic-bezier(.4,0,.2,1) | measured stylesheet |
| Cards and shelf items, hover | Lift and brighten | 150ms to 320ms | cubic-bezier(.22,1,.36,1) | measured stylesheet |
| Large panel and fan-card settle | Transform settle with fade | 400ms to 700ms | cubic-bezier(.22,1,.36,1) | measured stylesheet |
| Accordion answer expand | Height and fade | not recorded | not recorded | not observed |
| Shelf scroll snap settle | Scroll snapping | not recorded | not recorded | not observed |
| Match result arrival | Result card entrance | not recorded | not recorded | not observed |
| Bottom tab switch | Active tab colour change | not recorded | not recorded | not observed |

Hover states must never move layout: lifts are transforms, brightening is opacity or border change. Pressed states scale down very slightly within the same short timing. Focus rings appear instantly with no transition claim. Reduced-motion visitors get no looping shimmer, sweep, or holographic cycle, and entrances collapse to opacity only.

## Responsive

The reference stylesheet switches layout at a main breakpoint of 1024px: at or above it, the desktop chrome, multi-column chart, and fanned daily-pack row apply; below it, the compact header, single-column chart, scrollable shelves, and bottom tab bar apply. A wider tier at 1500px and above only loosens maximum content width and spacing. Intermediate tiers exist at 480px, 700px, 768px, and 1200px for shelf density and panel padding, and very narrow tiers at 360px and 380px shrink micro-type so metadata never wraps mid-token. Hover-only affordances are gated behind hover-capable pointers; touch devices get press states instead. Build mobile-first in effect: hero stacks with actions full width, daily-pack and recently-added shelves scroll horizontally with snap, genre chips wrap, how-it-works panels stack, footer columns collapse to two then one, and the bottom tab bar is fixed with safe-area padding. The chart filter chip row scrolls horizontally on narrow screens rather than wrapping. Nothing may overflow horizontally except the intentional shelves and chip row.

## What does not exist

There is no video player, no episode playback surface, and no scrubber on this page; previews are poster placeholders with play affordances only. There is no sign-in form, password field, or account dashboard; the guest pill is a button that may open a stub dialog, nothing more. There is no checkout, payment form, or credit purchase flow; prices are informational chips. There is no comment section, review score, star rating, or social feed. There is no light theme or theme toggle. There is no cookie or consent banner. There are no real app-store badges, real platform logos, or real series artwork; every badge and poster is a labelled placeholder. There is no search text input in the hero; identification is by image upload or paste only. There is no map, no location content, and no editorial blog listing on the homepage beyond a footer link.

## Build

Build one page with semantic landmarks: header with navigation, main containing hero, binge band, daily pack, recently added, charts, popular titles, platform charts, genres, how it works, and questions as labelled sections, then footer, then the mobile tab bar as a navigation landmark. Use CSS custom properties for the seven colours, the spacing scale, the three radii, and the shared easing curve so the whole page stays consistent. Poster placeholders are aspect-ratio boxes with dashed or hairline borders, centred labels, and metadata overlaid on a bottom scrim made from the background colour at partial opacity. Implement the fan rotation of the daily pack with per-card custom properties for index and count so rotation, horizontal offset, and vertical dip compute from position. Implement shelves with scroll-snap and hidden scrollbars. The upload control is a real file input restricted to images, visually hidden behind the pink pill, with drag-over state on the hero panel and paste handling that accepts an image from the clipboard and shows a local preview thumbnail with a scanning sweep; no network request is made. Filter chips and genre chips are buttons with pressed state; selecting a chart chip filters the ranked rows by fictional app with a fade. The accordion uses buttons with expanded state. All interactive elements are reachable by keyboard with a visible focus ring in pink or emerald. Keep the page dependency-free: no frameworks, no webfonts, no external requests of any kind.

## Verify

Check that exactly seven hex colours appear in the finished code and that they match §1. Check that no real brand, platform, series title, or domain appears anywhere, and that every link and address ends in .example or points to an in-page anchor. Check that every image-like element is a labelled placeholder with an aspect ratio. At desktop width, confirm the sticky header, two-part hero, fanned five-card pack, two-column chart, and four-column footer. At phone width, confirm the compact header, stacked hero with full-width actions, horizontally snapping shelves, single-column chart, wrapping genre chips, and fixed bottom tab bar that never covers footer content. Hover and press every button, chip, card, and chart row and confirm timings feel within the Motion Table ranges, with no layout shift. Enable reduced motion and confirm shimmer, sweep, and holographic loops stop. Tab through the page and confirm focus is always visible and order follows reading order. Finally, confirm there is no consent banner, no player, no sign-in form, and no checkout anywhere on the page.
