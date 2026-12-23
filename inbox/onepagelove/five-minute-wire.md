---
title: The Five-Minute Wire
sourceUrl: https://readtldr.gg/
siteType: Editorial & Blog
author: tole
tags: editorial, newsletter, esports-news, newspaper, dark
---

# The Five-Minute Wire

## Role

You are a front-end developer building a single-page editorial homepage for a fictional twice-weekly newsletter that covers a fictional tactical-shooter league. The page should feel like a printed broadsheet that learned to behave like a live wire service: dense, ruled with hairlines, stamped with edition numbers and timestamps, and unapologetically text-first. Every name, headline, team, player, map, date, and number in your build is invented placeholder copy supplied in this brief or written by you in the same spirit. Do not use any real publication name, real game title, real team, real player, or real article text.

## Goal

Recreate the structure, rhythm, and visual character of the reference homepage as a fictional equivalent: a top navigation bar, a masthead strip announcing the current edition, a lead-story feed with one large photograph and two secondary stories, a short-hits wire list, a loud subscribe band with a hover-to-peek edition card, a partner slot, a numbered guides index of arena maps, a screening-room video block, a podcast desk block, a horizontal strip of short vertical clips, a print-magazine archive block, and a compact footer. The finished page must read as one continuous newspaper front page, not as a generic card dashboard.

## Rules

- One page only. In-page anchor links may point to section ids; other links use fictional `.example` destinations such as `https://wire.example/archive` or `mailto:desk@wire.example`. Never use a real domain.
- All media are labelled placeholder boxes: a flat rectangle with a centred caption such as "PHOTO — arena crowd, wide shot" or "VIDEO THUMBNAIL — studio desk, two hosts". No external images, no stock URLs, no embedded players.
- No cookie banner, no consent dialog, no pop-up, no newsletter modal. The subscribe form is inline in its band.
- Use only the seven measured colours listed in §1. Do not introduce additional hex values anywhere, including shadows and gradients; where a softer tone is needed, use opacity of a listed colour.
- Do not name or load any proprietary typeface. Use system stacks that match the character described in §1: a high-contrast serif display for headlines, a clean grotesque sans for UI and deks, and a monospace for timestamps, kickers, and index numbers.
- Motion must follow §8A exactly. Durations and easings given there are measured; anything marked "not recorded" must not be invented — either omit that animation or keep it instantaneous.
- Respect `prefers-reduced-motion`: disable the ticker, the hover-peek scroll, the pulse, and view-transition style fades, leaving content fully visible and static.
- Keep hairline rules, square corners, and tight letter-spacing as the default. Rounded corners appear only where §1 allows them (small pills and the edition card).
- The page must remain fully readable with JavaScript disabled: the ticker becomes a static row, the peek card shows its front face, and all stories are present in the DOM.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, used everywhere including text, rules, and placeholder fills:

- Paper — `#e8e6df` — the warm off-white page ground and light text on dark bands.
- Ink — `#111111` — primary text, dark bands, masthead block, footer ground.
- Signal yellow — `#f5d11a` — the single loud accent: highlighted word in the wordmark, subscribe band ground, kicker chips, hover underlines, index numbers on dark.
- Charcoal — `#08090a` — deepest ground for the screening-room and podcast sections.
- White — `#ffffff` — card faces (edition card, partner slot) and text on photographs.
- Rule grey — `#e0e0e0` — hairline dividers on paper and placeholder-box borders.
- Muted grey — `#9a9a9a` — timestamps, captions, secondary metadata, disabled-looking labels.

Type character, three voices only:

1. Display serif — a transitional serif with bracketed serifs and moderate contrast, used for the wordmark, lead headline, section titles, and pull quotes. Tight leading (about 1.02–1.08), slight negative tracking at large sizes. Sizes step roughly 80px / 64px / 56px / 48px / 44px / 42px on desktop for hero-to-section headlines, dropping to about 34px / 28px / 24px for secondary stories.
2. Grotesque sans — a neutral neo-grotesque for navigation, deks, body copy, buttons, and form fields. Body around 16–18px with 1.5 leading; deks around 18–22px; small UI text 14px.
3. Monospace — for kickers, timestamps, edition numbers, index codes (A01, B1), figure captions, and footer colophon. Mostly 11–14px, uppercase, letter-spacing around 0.04–0.08em.

Layout constants: content column is wide and fluid with generous side padding on desktop (the page breathes at the edges but stories sit in ruled columns); sections are separated by full-width hairlines or by a ground change (paper → yellow → charcoal → paper → ink). Corners are square by default; small radii of about 5px appear on chips and inputs, about 16px on the edition card, and full pill radius only on tiny status dots and badges. Shadows are essentially absent — depth comes from ground contrast and rules, not elevation.

## §2 Top navigation

A slim ink-dark bar pinned to the top of the viewport. Left: the wordmark in display serif, set as "FIVE;" in paper followed by "MINUTE" reversed out of a signal-yellow block with small horizontal padding, then a smaller sans qualifier "on the Arena League" at about 70% opacity, baseline-aligned. Centre or right: a row of sans links separated by middot characters — Home · News · Features · Archive · Podcast · Guides · Support us! — in paper at 14–15px. Far right: a "Search" label with a magnifier glyph, a "Sign in" label, and, on narrow screens, a "Menu" button. A thin progress hairline in signal yellow may sit at the very bottom edge of the bar and grow while the page loads or while navigating (see §8A); it is decorative and must never block content. Hovering the wordmark fades it slightly; hovering a nav link underlines it in yellow. On mobile the link row collapses behind the Menu button into a full-width ink panel listing the same links stacked with hairline separators; the wordmark, Search, Sign in, and Menu remain visible in one row.

## §3 Masthead strip and lead feed

Directly under the nav, a paper-ground strip ruled top and bottom. Left, in monospace uppercase: "FAST PASS TO LEAGUE NEWS · EDITION № 412 · WED 14 JAN 2027". Right, a compact stamp block: "ISSN 0000 · ~5 MIN READ" in monospace, with the edition number large in display serif. Below it, the section header row: "The Feed" in display serif at about 42–48px, with "Updated 13 Jan 2027, 20:56 GMT" in muted monospace aligned right.

The lead story occupies roughly two-thirds of the width. A large 16:9 placeholder photograph box (rule-grey border, muted caption centred: "PHOTO — arena crowd under yellow lights") carries a small monospace figure label "FIG. 1" and a credit line under it: "Image: Arena Press, Photographer: J. Example". Beneath, a kicker row: a yellow chip reading "NEWS" in ink monospace, then "13 Jan · 19:37" in muted monospace. The headline in display serif at about 44–56px, two to three lines, invented, for example: "A veteran rifler is rumoured to be joining a roster with no ranking points, and the step down says everything about this season". A one-sentence dek in sans at 18–20px. A byline row in monospace: "by A. Writer // awriter · 3 min read · Read →", the arrow link underlined in yellow on hover.

The remaining third is a ruled column of two secondary stories stacked with a hairline between them. Each has a kicker chip ("EDITORIAL"), timestamp, a serif headline around 24–28px, and a two-line dek. Invented examples: "What does every top-twenty roster want from the winter break?" and "Three giants are gifting a mid-table club a market opening every rival would beg for". No photographs on the secondary stories; type alone carries them.

## §4 The Wire — shorter hits

A full-width band on paper, headed "The Wire" in serif with the sub-label "shorter hits ↓" in monospace. Four rows, each ruled with a hairline, laid out as: monospace time ("09:00"), serif headline at about 20–22px taking the flexible middle, and a right-aligned uppercase monospace category ("EDITORIAL" / "NEWS"). Invented rows: "What to watch when you refuse to touch grass this winter", "A contender has found its replacement, and he is a familiar face", "A fallen giant needs to go back to square one, and this is the best roster it can hope to build", "A dark horse is preparing to lose its star, and the replacement is a hidden gem". Hovering a row shifts its headline colour to ink-on-yellow highlight or slides a yellow rule in from the left; the whole row is one link. On mobile the category drops under the headline and the time stays left.

## §5 Subscribe band and edition peek card

The loudest band on the page: full-bleed signal yellow, ink text. Left column: monospace kicker "SUBSCRIBE", then a huge serif headline in three lines with a struck-through joke: "All league news," / "in 5 hours." (struck through) / "in 5 minutes." Beneath, sans copy: "Twice a week. Free snark included at no extra charge." Then an inline form: an email input (white ground, ink text, 5px radius, placeholder "you@wire.example") and an ink button with paper text reading "Subscribe →". Submitting shows an inline confirmation line in monospace; it never opens a dialog.

Right column: today's edition card, a white rectangle with about 16px radius and a hairline border, slightly rotated or straight — keep it straight if rotation harms readability. Card header in monospace: "TODAY'S EDITION № 412" and a fictional address line "wire.example/editions/412". A small caps hint reads "Hover to peek". Inside, a tall placeholder representing the edition's front page: serif headline "It is no longer just a slump", a dek "A full rebuild is needed, but there is no hope for greatness.", and a "Read in browser →" link. On hover or keyboard focus the inner front-page content gently scrolls up and back in a slow loop (measured timing in §8A); on touch devices the card is simply static and tappable. Under the card, a partner slot: a white ruled box labelled "PARTNER SLOT" in monospace, headline "Your brand could be here", copy "Put your brand in front of 30,000+ league fans.", and a link "Advertise with us!". A tiny muted "Advertisement" caption sits under the box.

## §6 Guides index

Paper ground. Header row: "Guides" in serif, right-aligned link "Nade lineups, 7 active-duty arenas →" in sans with yellow underline on hover. Below, a grid of map cells — seven named cells plus one summary cell. Each cell is ruled with hairlines on all sides (shared borders, like a table), contains a monospace code ("A01"), a small label "Map · DE", and the fictional arena name in serif at about 24px: invented names only, for example "Dustline", "Harbour", "Foundry", "Temple Steps", "Canal District", "Quarry", "Old Town". The eighth cell reads "+18 more" with a "View all guides →" link. A footer row under the grid: left "Index — All arenas", right "25 total" in monospace. Hovering a cell fills it ink and reverses the text to paper with the code in yellow. Desktop grid is four columns by two rows; tablet two columns; mobile one column with code and name on one line. A muted "Advertisement" caption and an empty ruled placeholder box may follow the grid, clearly labelled, to preserve the reference rhythm without imitating any real ad.

## §7 Screening room, podcast desk, and reels

Screening room: charcoal ground, paper text. Header: "Screening Room" in serif, right link "Subscribe on VideoTube →" (fictional platform name). A featured video block: a wide 16:9 placeholder ("VIDEO THUMBNAIL — two hosts at a studio desk") with a yellow "● New" badge, then metadata "Featured · Jan 9 · VideoTube", a serif headline in quotes around 28–34px, two short sans paragraphs of invented episode summary, a "hosted by the Wire desk" monospace line, and a "Watch on VideoTube →" link. Beside or below it, three smaller episode rows with date labels ("Video · Jan 2", "Video · Dec 26", "Video · Dec 19") and quoted serif headlines. A play triangle glyph sits centred on each thumbnail placeholder; clicking does nothing beyond a subtle opacity change — no real player is embedded.

Podcast desk: still on charcoal or transitioning back to paper with a hairline. Header "◇ The Desk · Podcast" with a right link "also from the Wire →". One latest-episode row: a musical-note glyph, "Latest episode" in monospace, the episode title in serif, metadata "Ep. 0 · Jan 9 · 02:22:45" in monospace, and a "Listen now →" link. A small pulsing dot may mark the latest episode (timing in §8A).

Reels strip: paper ground. Header "Reels" in serif, right link "Shorts on VideoTube →". A horizontally scrollable row of tall 9:16 placeholder cards, each with a "▶ Short" label, a date, and a two-line invented title such as "Star-player derangement syndrome", "The underdogs cannot improve further", "Is it over for the fallen giant?", "Too early for the rookie?", "The greatest redemption arc", "The one change the rich club needs". Cards are ruled, square-cornered, and snap-scroll on touch; on desktop a thin scrollbar or drag is acceptable, but all titles must also be reachable by keyboard tabbing through the cards as links.

## §8 Magazine archive and footer

Magazine archive: paper ground. Header "The Magazine" in serif, right link "print archive →". Left block: monospace label "B1 · Magazine archive", serif headline "Read the printed specials", copy "Browse every printed league special from the Wire desk, collected in one archive.", and an "Open archive →" link. Right: two issue cards side by side, each a tall placeholder cover ("COVER — Issue № 2, arena illustration") with a caption beneath: "Issue № 2 — Harbour Major 2026" and "Issue № 1 — Old Town Major 2024". A closing ruled line reads "END · page 1 of 1" in monospace, followed by a colophon line: "set in a serif display, a grotesque sans, and a mono" — describe the type character, never name a real typeface.

Footer: ink ground, paper text, four loose columns of sans links with monospace group labels: Newsletter (Subscribe, Latest edition, Archive, Print Magazine), Guides (Free pro play course, Simple Radar, Download), The Wire (Podcast, Authors, Advertise), and legal (Terms of Service, Privacy Policy). Bottom row: "© 2027 The Five-Minute Wire, All Rights Reserved." in small sans, and a contact line "desk@wire.example". No social icons are required; if added, use text labels only.

## §8A Motion Table

Measured motion only. "Not recorded" means the behaviour was not observed with a trustworthy duration and must not be given an invented one.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load / route change | Whole page root | Fade in from transparent | 200ms | ease-out |
| Page load | Story image and story title (shared-element style) | Cross-fade / morph between list and article states | 420ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Navigation in progress | Yellow progress hairline under nav | Scale X from about 0.08 toward 0.9, holding | 8000ms | cubic-bezier(0.1, 0.7, 0.2, 1) |
| Hover / focus-within | Edition peek card inner page | Gentle scroll up to about -22% and back, looping while hovered | 4000ms per loop | ease-in-out |
| Hover ends | Edition peek card inner page | Transform returns to rest | 250ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Ambient | Latest-episode status dot | Opacity pulse to 0.5 at midpoint, infinite | 2000ms per cycle | cubic-bezier(0.4, 0, 0.6, 1) |
| Ambient | Headline ticker row (if present) | Translate X from 0 to -50%, infinite linear loop | 30000ms default per loop | linear |
| Mount | Fading-in blocks (menus, panels) | Opacity 0 to 1 | 300ms | ease-in-out |
| Hover | Nav links, wordmark, buttons, cards (colour/opacity/transform) | Colour, background, border, opacity, or transform change | 150ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Slow image or card treatments | Transform / opacity change | 500ms or 700ms where a slower treatment is wanted | cubic-bezier(0.4, 0, 0.2, 1) |
| Staggered reveal | List items entering | Transition delay steps | 200ms and 300ms delays | not recorded |
| Scroll | Sections entering viewport | Reveal treatment | not recorded | not recorded |
| Click | Menu button opening mobile nav | Panel appearance | not recorded | not recorded |
| Click | Search toggle | Search field appearance | not recorded | not recorded |
| Hover | Guides grid cell fill | Ground/text reversal | 150ms (shared hover timing above) | cubic-bezier(0.4, 0, 0.2, 1) |

Rendered-capture reconciliation: a scripted capture at desktop 1440×900 and mobile 390×844 (load, stepwise scroll, hover pass, and clicks on non-anchor buttons only) recorded genuine started animations in both viewports — desktop 229 genuine started events (239 started of 466 raw events, excluding 10 browser-internal view-transition helpers) and mobile 10 genuine started events (42 started of 84 raw events, excluding 32 browser-internal view-transition helpers). The dominant rendered motion is the 150ms cubic-bezier(0.4, 0, 0.2, 1) colour transition on links during hover (many events show fractional remaining durations because hover moved on mid-transition; the authored duration is 150ms), plus 150ms opacity transitions on the wordmark and cards, one 300ms opacity transition, the 200ms page fade-in, the 420ms shared-element story-title transition on mobile, and the 4000ms hover-peek scroll loop confirmed running on desktop. No loader, spinner, or consent-banner motion was part of the genuine count. Click targets exercised were the subscribe button and the "Hover to peek" button on desktop, and the Menu button and a search submit button on mobile; no consent control was clicked.

## Responsive

Breakpoints follow the measured set: 640px, 768px, 1024px, 1280px, 1440px, 1536px, and 1920px, with the meaningful layout changes at 768px and 1024px. Desktop (1024px and up): lead story two-thirds plus secondary column one-third; subscribe band two columns; guides grid four columns; screening-room featured video beside episode rows; footer four columns. Tablet (768–1023px): lead story full width with secondary stories side by side beneath; subscribe band stacks with the edition card below the form; guides grid two columns. Mobile (below 768px, designed at 390px wide): single column throughout; nav collapses to wordmark, Search, and Menu; masthead strip wraps with the stamp block under the edition line; wire rows keep time left and move category under the headline; guides become a one-column ruled list; reels remain a horizontal snap-scroll strip; magazine issue cards sit side by side at half width each or stack if space is tight; footer columns stack two by two. Headline sizes step down at 768px (lead about 34px, section titles about 28–32px). The hover-peek loop does not run on touch; the card is static. Both a desktop 1440×900 and a mobile 390×844 rendering were captured and inform this section; intermediate widths between the named breakpoints were not individually verified, so keep fluid grids and avoid fixed pixel column widths that could break between breakpoints.

## What does not exist

- No cookie or consent banner, and no dismissible overlay of any kind.
- No real photographs, logos, video embeds, audio players, or external media files — labelled placeholders only.
- No comments, no user accounts, no paywall, no checkout, no shopping cart.
- No dark-mode toggle; the paper/charcoal alternation is fixed by section.
- No infinite scroll; the page ends at the footer with an explicit "END · page 1 of 1" line.
- No carousel auto-advance; the reels strip moves only by user scroll.
- No search results page; Search is a toggle that reveals an input and nothing more.
- No article pages; every story link is a fictional `.example` destination.

## Build

Build one self-contained page (semantic HTML with embedded CSS, plus a small script only for the mobile menu toggle, search toggle, subscribe confirmation, and the nav progress hairline). Use header, nav, main, section, article, and footer landmarks; one h1 (the wordmark), section titles as h2, story headlines as h3. Placeholder media are divs with role="img" and an aria-label matching their visible caption. The subscribe form validates an email shape client-side and swaps in a monospace confirmation line without navigation. Keep every colour within the seven listed hex values; use opacity for tints. Implement the ticker, if included, as a duplicated list translating -50% so the loop is seamless, paused on hover and disabled under reduced motion. Ensure focus states are visible: a 2px signal-yellow outline offset by 2px on paper, and a paper outline on dark grounds.

## Verify

- Check the page at 1440×900 and 390×844: no horizontal scrolling except inside the reels strip; nav, masthead, feed, wire, subscribe band, guides, screening room, podcast, reels, magazine, and footer all present in order.
- Confirm only the seven §1 hex values appear in the stylesheet.
- Hover the edition card: inner page scrolls gently in a 4000ms ease-in-out loop and settles back over 250ms on leave; with reduced motion enabled it stays still.
- Confirm hover colour/opacity changes feel near-instant at 150ms, and the page fade on load is 200ms ease-out.
- Tab through the whole page: every link, the menu and search toggles, the email input, and each reel card is reachable with a visible focus outline.
- Disable JavaScript and reload: all copy and placeholder boxes remain, the ticker is static, and the subscribe form still presents its fields.
- Search the built file for any real brand, team, player, game, or domain name: there must be none; every link is an anchor or a `.example` address.
