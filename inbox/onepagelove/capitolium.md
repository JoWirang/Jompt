---
title: Two Clubs, One Hall — A Shared Jersey Story
sourceUrl: https://www.collabcapitolium.fr
siteType: Landing Page
author: tole
tags: sports, storytelling, editorial, teamwork, jersey
---

# Two Clubs, One Hall — A Shared Jersey Story

## Role

You are a front-end developer and interaction designer rebuilding a long-form, cinematic campaign page. The page tells the story of two rival sports clubs from the same fictional river city who, for the first time, wear one identical jersey honouring the old civic hall at the centre of their town. Treat the page as a museum exhibition that happens to sell a shirt: slow, ceremonial, text-led, and built around scrolling through three chapters of local history before arriving at the collection, a match-weekend fixture block, a media gallery, and finally two shop doors, one per club.

## Goal

Produce a single-page site that feels like walking through a marble hall at dusk. A full-screen video gate opens the experience, a minimal chapter navigation follows the reader, and the story unfolds in three numbered chapters — a colonnade, a council room, and a hall of honours — each mixing oversized display type, letter-by-letter title tracks, marble-textured panels, archival-feeling imagery, and short essay fragments. The emotional arc moves from place, to heritage, to celebration, and ends in a simple commercial choice: buy the shared jersey from either club's shop. Every name, club, city, fixture, score, and line of copy in your build is invented; nothing may borrow the identity of any real club, city, building, or campaign.

## Rules

- Invent everything: the city is **Valbrune**, a fictional river city of rose brick; the football club is **Rivergate Athletic**; the rugby club is **Valbrune Union**; the building is the **Old Exchange Hall**. Do not use any real club, city, stadium, sponsor, player, or competition name anywhere.
- All copy is original and written by you in the spirit described here. Never reproduce text from any existing site.
- All imagery and video are labelled placeholder boxes (for example "Placeholder: colonnade arches at dusk, warm stone") with descriptive labels and alt text. Never hotlink, embed, or fetch external media.
- Links are fictional and use the `.example` domain only, for example `https://shop.rivergate.example` and `https://tickets.valbrune-union.example`. Never use a real domain.
- Use only the measured palette in §1, at most the seven colours listed. Do not add accent colours for either club; the restraint of gold, cream, and charcoal is the identity.
- Describe type by character only. Do not name any proprietary typeface; pick freely available equivalents with the same character.
- Motion must follow the measured timings in §8A. Where a behaviour is marked "not recorded", either omit it or implement it plainly without claiming a measured duration.
- Do not build a cookie banner, consent dialog, newsletter popup, age gate, or any marketing overlay. The only gate on the page is the cinematic intro described in §2.
- The page is one long scroll. Do not add extra pages, a cart, checkout, search, accounts, or a blog.

# Replica Specification

## §1 Palette and type

The measured palette is a warm, gilded neutral system — old gold on pale cream, with near-black and two greys for text and structure. Use exactly these seven values and no others:

- Dark gold `#c3a677` — the primary accent: rules, chapter numerals, logo-like marks, hover states, marquee text on dark panels.
- Light gold cream `#f0e3cf` — the default page background and the light panel surface; the whole page should feel bathed in this tone.
- Near-black `#0b090a` — deepest text and the darkest panel background.
- Charcoal `#3a3a3a` — call-to-action button background and secondary dark surface.
- Mid grey `#58595b` — body copy colour on light backgrounds.
- Pale grey `#a7a0a1` — hairlines, captions, disabled or quiet labels.
- White `#fff` — text and marks on dark or photographic panels only.

Surfaces alternate between light-gold cream panels and dark-grey or near-black panels, several of them carrying a subtle marble-vein texture (a labelled placeholder texture is fine). Gold is used sparingly and ceremonially, never as a large flat fill except for thin rules and small marks.

Typography has three voices, described by character:

1. **A high-contrast classical serif** for essay body text and sub-headings — bookish, slightly old-fashioned, set with generous line-height. Body sizes sit around 1rem to 1.25rem, scaling fluidly with viewport width.
2. **A flowing formal script** for single accent words and flourishes inside otherwise serif headlines — used like a signature across a printed page, never for paragraphs or buttons.
3. **A sturdy old-style display serif with bracketed serifs** for the giant chapter titles and numerals — monumental, engraved, almost architectural. Chapter titles scale fluidly from roughly 3.25rem up to 6.5rem, and the largest hero-scale display words can reach far beyond that, up to about 25rem on very wide screens.

Small labels (chapter tags, navigation items, button text) are set in a quiet sans or small serif at 0.75rem–0.875rem with wide letter-spacing and uppercase where they act as wayfinding. Fluid type is the norm: sizes are defined with viewport-relative clamps anchored around a 402px small-screen baseline, and above roughly 1512px the root font size itself grows gently so the whole composition scales up on large monitors instead of leaving empty margins. Layout is flex-driven with a 10px gutter rhythm and a maximum content width around 2560px; the page is very tall (tens of thousands of pixels at desktop size), so vertical pacing — tall panels, long pauses of empty cream, sticky chapter headers — matters more than density.

## §2 The intro gate and hero

The page opens behind a full-viewport intro gate. A muted, looping background video (labelled placeholder: slow aerial drift over rose-brick rooftops toward a domed civic hall at golden hour) fills the screen under a soft dark veil. Centred over it sits the campaign line in large serif, split across two lines, with one word rendered in the formal script voice: "Those who resemble each other, gather." Beneath the line is a single understated entry control labelled "Enter", duplicated in a mirrored arrangement so the word appears twice in the composition (a stacked pair, one slightly offset), inviting the click that dismisses the gate. Two small shop links, one per club, sit quietly in the corners of the gate for visitors who want to skip the story.

Clicking "Enter" fades and lifts the gate away to reveal the hero proper: another full-height video panel (placeholder: the two squads walking side by side through a colonnade, wearing the identical gold-trimmed jersey) with the campaign title set monumentally across it and a vertical "Scroll" indicator whose letters are spaced far apart, reading top to bottom, with a thin gold rule beneath. Directly under the hero, a short manifesto paragraph in the classical serif, centred and narrow, states the premise in two or three sentences: for the first time, the soul of one city unites its two legends in the place where its heart beats. A bold closing line follows — "More than a jersey, the symbol of our city." — set larger, as the thesis of everything below.

## §3 Chapter navigation

A fixed, minimal navigation follows the reader for the whole page. It is not a conventional top bar: a compact toggle (a small burger-like mark of three stacked lines that morphs as it opens) reveals a centred vertical stack of four large text buttons — "Genesis", "Collection", "Media", "Shops" — each jumping to its part of the page. Behind the stack, a soft follower panel glides vertically to sit behind the currently hovered or active item, moving with the measured transform and fade in §8A. The active item's label changes colour over 300ms. A separate small "story" toggle rides along the side of the viewport, translating slightly as chapters change, acting as a persistent progress companion; its exact labelling is quiet and secondary. On mobile the same stack simply centres in the narrower viewport with the same four destinations. The navigation never carries a logo lockup, search field, or account links — four words and a toggle are the entire chrome.

## §4 The three chapters

The heart of the page is a three-chapter essay. Each chapter follows the same ceremonial template, and the repetition is deliberate, like rooms in a gallery:

- A **chapter header**: a thin gold rule, the chapter numeral in the display serif ("Chapter I"), and a small uppercase tag naming the room.
- A **giant title track**: the room's name set in the monumental display serif, split letter by letter, repeated as a slow horizontal marquee separated by small gold diamond marks — for example "The Colonnade · The Colonnade · The Colonnade ·" — drifting continuously behind or above the content. Individual letters change colour as the reader scrolls or hovers, each letter transitioning over 300ms.
- **Alternating content panels**: light-cream and dark marble panels alternate. Each panel pairs a short essay fragment (a serif sub-heading plus two to four sentences of original copy) with a tall placeholder image (arches, gilded portraits, a balcony over a square). Some panels are text-only and centred; some images are interactive, subtly following the pointer. Images fade in over 600ms once loaded or revealed.
- A closing panel per chapter that lands the emotional point before the next header.

The three chapters, with invented copy you write yourself:

**Chapter I — The Colonnade.** The birthplace chapter, told from the football club's side. Essay fragments cover: the colonnade as the place where the city's history is made rather than merely housed; its popular soul — belonging to everyone and no one; the decision to honour the hall through a jersey; and a closing fragment about a story born under the arches now taking shape again in a single shared line. Imagery placeholders: rose-brick arches, shadow and light across a vaulted walkway, an old team photograph aesthetic.

**Chapter II — The Council Room.** The heritage chapter, told from the rugby club's side. Fragments cover: the gilded council chamber at the hall's heart; the legacy of the city's historic magistrates and the red-and-black ceremonial dress they inspired (describe the colours in words only — do not add them to the palette); the room where the city's memory is written; and the soul of those colours as solemnity and ardour combined. Imagery placeholders: gilded panelling, ancestral portraits, a long council table.

**Chapter III — The Hall of Honours.** The celebration chapter, told for both clubs together. Fragments cover: trophies leaving the dressing room for the hall; the balcony from which champions greet the square; the square below as a gathering place where differences dissolve; the two clubs converging on the same finishing line; and a final fragment restating the campaign line — those who resemble each other, gather — as the promise the identical jerseys prove. Imagery placeholders: a frescoed hall, tall windows, a balcony over a packed square at night.

Between and after the chapters, the campaign line reappears as a typographic refrain, sometimes with the script voice carrying one word, so the reader meets it at the gate, mid-story, and again near the end.

## §5 The shared jersey and the collection

After the chapters, the page turns commercial without changing tone. A shirts block presents the two identical jerseys side by side — one labelled for Rivergate Athletic, one for Valbrune Union — as large placeholder product images on cream, each with its club name in serif beneath. The point, stated in copy, is that the shirts are the same garment: same cut, same gold trim, same hall-inspired detailing; only the crest differs.

A short film block follows: a wide video placeholder (the two captains exchanging the jersey in the council room) with a custom circular cursor that fades in over the video area on hover, inviting a click to play. The cursor's fade is measured in §8A; the playback behaviour itself is not recorded, so a simple play/pause toggle on the placeholder is acceptable.

Then the collection block: a centred heading split across two lines, "Discover / the whole collection", repeated in a mirrored arrangement, flanked by a gallery of placeholder product shots arranged in left and right columns that drift at slightly different rates as the reader scrolls (parallax speed difference not recorded — keep it gentle). Each product tile is a labelled placeholder (jersey front, jersey back, scarf, cap, training top) with a quiet caption. A primary button in charcoal with a small arrow icon, labelled "Discover the collection", sits beneath; its label and icon shift subtly on hover using the padding and letter-spacing transition in §8A.

## §6 The match weekend and the media wall

A fixture block titled around "The Valbrune weekend" presents the two clubs' upcoming home matches as a pair of ticket-style cards. Each card is styled like a paper ticket: club names in serif on facing rows, small crest placeholders, a date line, and — for matches already played — an invented score (for example "Rivergate Athletic 2 : 2 Northfield Rovers" and "Valbrune Union 24 : 27 Portside RFC"). A heading pairing "See you / at the ground" introduces the cards. All opponents, dates, and scores are fictional.

The media block is a dense gallery wall of around thirty placeholder images — matchday crowds, the colonnade, jersey details, the balcony celebrations — under a marquee title track reading "Media · Media ·". On desktop the tiles form an irregular masonry-like field; on mobile each tile slides in from alternating left and right offsets with the measured transform and fade in §8A as it enters the viewport, becoming visible in a staggered procession. Tiles are not links; the wall is for looking, not clicking through.

## §7 The two shop doors and footer

The page ends with a choice presented as symmetry. Two large panels sit side by side (stacked on mobile), one per club, each carrying the club name in the display serif, the campaign line split between them — one panel reading "Those who resemble each other," and the other "gather." — and three quiet text links: "Discover the shop", "Tickets", and "Official site", all pointing to `.example` addresses. Beneath each panel, a row of small social icons (generic glyphs, linking to `.example` profiles) and a support line such as "Back the Athletic" or "Back the Union". A final centred pair of shop buttons repeats the two doors for anyone who scrolled past. The footer itself is nearly empty: a single legal-notice link ("Legal notice", `.example`) on cream, and nothing else — no sitemap, no newsletter form, no payment badges.

## §8A Motion Table

Measured motion only. Rendered capture evidence takes priority, then measured stylesheet transitions, then script literals. Anything not listed here is not recorded.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Image load / reveal | Story and gallery images | Opacity fade-in | 600ms | ease |
| Scroll / hover across title track | Individual letters of chapter and marquee titles | Colour change per letter | 300ms | ease |
| Hover / active change in chapter navigation | Follower panel behind nav items | Vertical glide (transform) | 600ms | cubic-bezier(0.22, 0.31, 0, 1) |
| Hover / active change in chapter navigation | Follower panel behind nav items | Opacity fade | 300ms | ease |
| Chapter change | Side story toggle | Transform shift | 400ms | ease |
| Navigation item becomes active | Nav button label | Colour change | 300ms | ease |
| Tile enters viewport (mobile) | Media-wall tiles, alternating sides | Slide-in transform from left or right offset | 600ms | cubic-bezier(0.165, 0.84, 0.44, 1) |
| Tile enters viewport (mobile) | Media-wall tiles, alternating sides | Opacity fade-in | 600ms | cubic-bezier(0.165, 0.84, 0.44, 1) |
| Pointer enters film block (mobile capture) | Custom video cursor | Opacity fade-in | 600ms | ease |
| Panel or image reveal | Clipped panels and media frames | Clip-path reveal | 600ms | cubic-bezier(0.22, 0.31, 0, 1) |
| Hover on primary buttons | Button label and icon | Padding-left and letter-spacing shift | 400ms | cubic-bezier(0.76, 0, 0.24, 1) |
| Hover / state change | Interactive panels and toggles | Transform shift | 400ms | cubic-bezier(0.76, 0, 0.24, 1) |
| State change | Overlay and panel visibility | Visibility plus opacity | 600ms | cubic-bezier(0.645, 0.045, 0.355, 1) |
| Reveal | Staggered content groups | Transform with delayed opacity | 500ms transform, 200ms opacity | cubic-bezier(0.22, 0.31, 0, 1) / ease |

Supporting measured facts: stylesheet transitions cluster at 300ms, 400ms, and 600ms with the easings above; script-driven animation literals use durations of 300ms, 400ms, and 600ms with power-style in/out easings, though their exact element mapping is not recorded. The marquee title tracks drift continuously; their loop duration is not recorded. Smooth scrolling is present; its exact parameters are not recorded. Parallax rates for marble backgrounds and collection columns are not recorded. No keyframe animations were measured in the stylesheet. The intro gate dismissal timing is not recorded — implement a plain fade consistent with the 600ms family.

## Responsive

The layout has one dominant breakpoint at 960px: at or below it, the composition becomes the mobile version; above it, the desktop version. A secondary adjustment exists around 768px, a small-screen type anchor at 402px, and above 1512px the root font size scales up fluidly so large monitors get a proportionally larger composition rather than wider empty margins. A landscape short-viewport case (landscape, height under 700px, width under 1024px) also exists; its exact adjustments are not recorded beyond its presence.

Desktop (1440×900 capture): the page is extremely tall, roughly 32,000px, with wide marble panels, side-by-side shop doors, left/right collection columns, and the navigation stack centred with its gliding follower. Mobile (390×844 capture): the page grows taller still, roughly 39,000px, as panels stack; chapter titles remain monumental and letter-split; the media wall becomes a single procession of tiles sliding in from alternating sides; shop doors stack vertically. In the mobile capture the initial page-load event timed out at 60 seconds even though the page rendered and the full scroll capture completed with genuine motion recorded, so treat mobile load performance as heavy — large video and image payloads — and budget placeholder media accordingly. The desktop capture completed without errors. Hover-only behaviours (nav follower, video cursor, button shifts) have no touch equivalent recorded; on touch devices, rely on the scroll-triggered reveals and active-state colour changes.

## What does not exist

- No cookie banner, consent dialog, newsletter popup, or marketing overlay of any kind.
- No cart, checkout, product pages, size picker, search, filters, or account system; commerce is two outbound shop doors only.
- No blog, news list, league table, player profiles, or match centre beyond the two ticket cards.
- No comments, forms, contact page, or social feed embeds; social presence is a row of icon links.
- No light/dark theme toggle; the cream-and-gold scheme is fixed, with dark panels as part of the composition.
- No club-colour theming per panel; both clubs share one palette throughout.
- No footer sitemap, payment badges, or app-store buttons; the footer is a single legal link.

## Build

Build a single static page (semantic HTML, one stylesheet, and a small script for the gate, navigation follower, marquee tracks, scroll reveals, and smooth scrolling). Structure it as: intro gate, hero, manifesto, three chapter sections, shirts block, film block, collection block, weekend fixtures, media wall, shop doors, minimal footer. Use the seven-colour palette and three type voices from §1, fluid clamp-based sizing anchored at 402px, the 960px breakpoint, and root scaling above 1512px. Every image and video is a labelled placeholder box with descriptive alt text and a warm cream or charcoal fill so the layout reads correctly without real media. Implement motion exactly as tabled in §8A: 600ms image fades, 300ms per-letter colour changes, the 600ms navigation follower glide, 400ms toggle and button shifts, and 600ms alternating media-tile slide-ins on mobile. Respect reduced-motion preferences by disabling marquee drift, parallax, and slide-ins while keeping content fully visible. All links point to `.example` addresses. All copy, names, fixtures, and scores are invented as specified in the Rules.

## Verify

- The intro gate shows the campaign line, the doubled "Enter" control, and two corner shop links; entering reveals the hero video placeholder, monumental title, and spaced "Scroll" indicator.
- The navigation toggle opens a centred stack of exactly four destinations — Genesis, Collection, Media, Shops — with a follower panel gliding behind the active item in 600ms.
- Three chapters appear in order (Colonnade, Council Room, Hall of Honours), each with numeral header, letter-split marquee title track, alternating cream and dark marble panels, and original essay fragments.
- Only the seven measured hex values appear anywhere in the build; no club colours are introduced.
- The shirts block shows two identical jerseys differing only by crest label; the film block shows a fading custom cursor; the collection heading, drifting columns, and charcoal button are present.
- The weekend block shows two ticket cards with invented opponents and scores; the media wall shows roughly thirty placeholder tiles that slide in from alternating sides on mobile in 600ms.
- The ending presents two symmetric shop doors with shop, tickets, and official-site links on `.example` domains, social icon rows, and a footer containing only a legal-notice link.
- No cookie banner, popup, cart, search, form, or real brand, city, club, or domain name appears anywhere; every media element is a labelled placeholder.
- At 390px wide the page stacks cleanly with monumental titles intact; at 1440px wide panels spread with side-by-side doors; above 1512px the whole composition scales up gently.
- Motion timings match §8A, and nothing claims a measured duration that the table marks as not recorded.
