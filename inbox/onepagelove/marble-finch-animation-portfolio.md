---
title: Marble Finch — Animation Portfolio
sourceUrl: https://butt-studio.com/
siteType: Portfolio
author: tole
tags: animation, portfolio, one-page, slideshow, video
---

# Marble Finch — Animation Portfolio

## Role

You are a front-end builder recreating a single-page animation and art-direction portfolio as a faithful structural replica with entirely fictional branding, people, clients, projects and copy. Build one long scrolling page: an oversized wordmark hero with a wandering pill label, a two-column information strip, then a long sequence of nineteen project blocks that alternate between split video-plus-slideshow layouts and full-width media layouts, ending in a single quiet credit line. Every visual asset is a labelled placeholder box.

## Goal

The finished page should feel like the working portfolio of one independent animation director: plain white ground, black hairlines, small neutral grotesque text, elegant serif project titles, and media that does almost all of the talking. A visitor should be able to scan who the director is, who they have worked for, where the work has been featured, and then scroll through project after project, playing films in place, stepping through stills with invisible side zones or thin marker bars, and reading a short paragraph and credits under each piece. Nothing should feel like a marketing landing page: no hero pitch, no call-to-action funnel, no navigation bar, no footer sitemap. The charm is scale contrast — a width-filling wordmark, a small coloured pill that keeps relocating, and generous empty space between projects.

## Rules

- One page only. Do not add routes, menus, search, filters, a contact form or a shop.
- All names, clients, projects, publications, places and copy are fictional, as specified below. Do not substitute real brands or real people.
- Use only the seven measured hex values listed in §1. Every other colour is described in words and should be rendered as plain black, plain white, or a neutral mid-grey.
- Type is specified by character, not by proprietary family name: a neutral grotesque sans for body text and small headings, and a refined old-style serif for large project titles.
- Media are labelled placeholder boxes with the exact labels given. Do not hotlink, embed or imitate any real film or image.
- Never build a cookie or consent banner of any kind.
- Motion timings come only from the §8A Motion Table. Where the table says "not recorded", do not invent a duration; use an instant change or a plainly labelled approximation in code comments only if unavoidable, and keep the visible behaviour simple.
- Keep the page usable with keyboard focus visible on links and controls, and respect reduced-motion preferences by pausing the automatic pill relocation.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum:

- Signal orange-red `#ff3d00` — the default fill of the wandering pill label in the hero and one of its rotating fills.
- Olive-khaki `#827b00` — a rotating fill for the pill label and for download-pill hover states.
- Deep ultramarine `#2e3192` — a rotating fill for the pill label and download-pill hover states.
- Moss green `#406619` — a rotating fill for the pill label and download-pill hover states.
- Pale warm grey `#e2e2e2` — the resting fill of the pill label in one rotation step and of every download pill.
- Near-black `#131313` — the ground behind contained still images inside slideshow frames.
- Soft black `#1a1a1a` — the ground behind a film frame while it is shown fullscreen.

Everything else is described in words: page ground plain white; body text, hairlines, link underlines, progress fill and resting marker bars plain black or neutral mid-grey; text and icons over film frames plain white; a film frame's resting ground light neutral grey. Pill text is plain black on any fill. No gradients in the interface chrome; colour appears only in media placeholders and pill fills.

Type character:

- Body and small headings: a neutral grotesque sans, regular weight only, tight letter-spacing of about minus two percent, line-height about 1.2. Base size 20px on wide screens, stepping down at narrower widths as described under Responsive.
- Large project titles: a refined old-style serif with moderate contrast, regular weight, about 42px on wide screens, line-height 1.0, letter-spacing about minus two percent. Client names beside them use the grotesque sans at about 40px, line-height 1.0, letter-spacing about minus three percent, so each project header reads as a sans client name followed inline by a serif work title.
- The hero wordmark is not live text: it is one very large drawn wordmark image spanning the full content width, rendered here as a labelled placeholder. The pill label over it is grotesque sans, sized in viewport units on wide screens (about 2.6vw) so it scales with the wordmark.
- Paragraphs have no indent, a bottom margin roughly equal to the page padding, and links inside them are plain black with a one-pixel black underline, no colour change.
- Lists have no bullets and no indent; each entry is one line of body text.

Page frame: the body has uniform padding — 30px on wide screens — and no maximum content width; content stretches edge to edge inside that padding. The scrollbar is hidden in WebKit-style browsers while scrolling still works. Sections are full width, position relative, with about 20px of vertical padding. Hairlines are one pixel, plain black.

## §2 Title hero

The first section contains three layered elements and nothing else:

1. A full-width wordmark placeholder labelled `[Placeholder: oversized drawn wordmark "MARBLE FINCH" spanning the full content width]`. It is a block element, width 100 percent, height auto, preserving a very wide, short aspect ratio on desktop so the letters read as one monumental line.
2. A pill label, absolutely positioned over the wordmark, containing the single centred word "ANIMATION" in the grotesque sans. On wide screens the pill is about 14vw wide and 3.6vw tall with fully rounded ends (radius about 68px), starting translated to roughly 48vw across and 27vw down from the section's top-left, initially transparent and fading in once placed. Its fill is one of the five rotating colours: signal orange-red, pale warm grey, olive-khaki, deep ultramarine or moss green.
3. A decorative border placeholder labelled `[Placeholder: irregular stone-textured frame border overlaying the hero]`, absolutely positioned across the full width at the top of the section, pointer-events none, starting shifted up by about a fifth of its height and transparent, then settling at a randomised vertical offset with full opacity once loaded.

Behaviour: the pill relocates itself. On load it takes a random fill and the first of four preset positions. Hovering or touching the pill triggers a shuffle to a different preset position and a different fill; the same shuffle also fires automatically on a repeating timer, and again on window resize. Preset positions on wide screens, as translate offsets in viewport-width units, are approximately (48, 27), (31.5, 4), (7, 21.5) and (68, 10). A shuffle never repeats the current fill or the current horizontal position; if the random draw collides, it redraws. After a shuffle there is a short lockout before hover can trigger another, and a longer lockout before the automatic timer can. Exact timings are in §8A. There is no headline, strapline, scroll cue or navigation in this section.

## §3 Information strip

Directly under the hero, a section bounded above and below by one-pixel black hairlines, laid out as two half-width columns with a 10px gutter on each side of the centre line.

Left column: the director's fictional name on its own line, "Mara Finch", then a line reading "*new!*", then a link labelled "Marble Finch Films" pointing to `https://marblefinch.example/films`. Pinned to the bottom of the left column, a contact block with two lines: an envelope glyph followed by a mail link `hello@marblefinch.example`, and a link glyph followed by a social handle link `@marblefinch` pointing to `https://marblefinch.example/social`. Links in this strip have a transparent underline at rest that becomes black on hover, and they lift slightly on hover like all links on the page.

Right column: two lists side by side within the column. The first list is headed "Selected Clients" and then lists eight fictional clients, one per line: "Northwind Athletics", "Harbour Radio", "Maison Lumière", "Searchlight", "Picshare", "Strider Footwear", "Crown Records" and "Solstice Music". The second list, positioned at the top-right of the column, is headed "Features" and lists eight fictional feature entries, most of them links to `https://marblefinch.example/features`: "Tuesday Talks (live)", "Nice Work Annual (2024)", "Nice Work Annual (2023)", "Nice Work Annual (2022)", "Nice Work Annual (2020)", "Nice Work Annual (2019)", "Ember Magazine" and "Coeval Review". List headings are plain body text; hierarchy comes only from position.

## §4 Project system

Below the information strip, one projects section holds nineteen project blocks in a fixed order. Every block has a large bottom margin — about 20vh on wide screens — so each project breathes before the next. Media frames have 10px rounded corners and hidden overflow. There are two layout variants:

- Split layout (eleven of the nineteen): a content row split into two half-width floated columns with a 10px gutter each side. The left column holds a film block; the right column holds a slideshow of stills. Underneath, an information row: left half carries the client name in grotesque sans and the work title in serif, inline with a small gap, plus an optional download pill at the top-right of the row; right half carries one or two paragraphs of description and credits, with inline links.
- Full-width layout (eight of the nineteen): one media area spanning the whole content width — either a single film or a slideshow — followed by the same information row. One full-width project is film-only with no slideshow; the rest are slideshow-only with no film.

The information row always has a one-pixel black top hairline, about 20px of top margin and 15px of top padding. The download pill, where present (twelve of the nineteen projects), is absolutely positioned at the top-right of the information row, labelled "Download", with pale warm grey fill, fully rounded ends, padding about 5px by 20px, no border. On hover its fill jumps to a random one of the rotating colours except pale warm grey, and returns to pale warm grey when the pointer leaves; the pill itself does not move on hover. Download links point to `https://marblefinch.example/downloads`. Links inside project descriptions open in a new tab.

Slideshow stills sit in fixed-aspect frames: film frames are 0.5625 times the relevant width tall; still containers are 0.7 times the relevant column width tall. Each still either covers its frame or is contained with generous padding (about 70px full-width, 30px in a split column) over the near-black ground. Every still is a labelled placeholder matching the kind of image described for that project, for example `[Placeholder: looping animated still, cover frame]` or `[Placeholder: record sleeve artwork, contained frame]`.

## §5 Project sequence

Build the nineteen projects in this order, with these fictional clients, titles, layouts and placeholder media. Descriptions are short fictional paragraphs in the same register: first person, plain, specific about technique, with credits listed after the description where noted.

1. Split. Client "Harbour Channel", title "Low Frequencies". Film placeholder `[Placeholder: film frame, sound-healing animation episode]`; slideshow of four looping animated stills. Description: direction and animation for a four-part series of sound-healing sessions remixing songs by four fictional musicians into meditations, each episode guided by research into how visual movement affects state of mind. Download pill present.
2. Split. Client "Quickbite", title "This Is Your Brain on Lunch". Film placeholder `[Placeholder: film frame, mixed-technique food identity film]`; slideshow of five looping animated stills. Description: a mixed-technique identity series for a food-delivery app, nine short films about the sensations of a first bite, from spicy noodles to bubble tea to sushi, with a link to a fictional write-up. No download pill.
3. Split. Client "Strider × Blockworld", title "Air Garden". Film placeholder `[Placeholder: film frame, inflated virtual-world trailer]`; slideshow of five stills mixing contained screenshots and looping animations. Description: an inflated, airy virtual world inside a block-building game, with looping animations on in-world billboards and a promotion trailer. No download pill.
4. Split. Client "Fernstep", title "Trailflyer". Film placeholder `[Placeholder: film frame, natural-material running shoe campaign]`; slideshow of five looping animated stills. Description: direction of a campaign for a running shoe made from natural materials, computer-generated imagery by a fictional partner. No download pill.
5. Full-width, film only. Client "Velvet Coast", title "Breathe Slowly". One film placeholder `[Placeholder: film frame, music video]`. Description is a full credit block: director, production company, executive producer, producer, computer-graphics team of five fictional names, two-dimensional animation team of three, sound design, grade, special thanks of five names, and a line noting a screening at a fictional short-film festival highlights programme. No download pill.
6. Split. Client "Strider", title "Kidvision Campaign". Film placeholder `[Placeholder: film frame, children's shoe campaign film]`; slideshow of eleven stills mixing looping animations and photographs. Description: three short films and multiple stills for an easy-on children's shoe, a link to a fictional process article, then a long credit block covering production company, direction, producers, modelling team, animation, effects, special thanks, client credits and styling team — all fictional names. Download pill present.
7. Split. Client "Han River Media", title "Cinematic Trailer". Film placeholder `[Placeholder: film frame, cinematic intro trailer]`; slideshow of three looping animated stills. Description: a cinematic intro trailer for a fictional entertainment company, with director, production company, producer, sound design and agency credits. Download pill present.
8. Split. Client "Strider", title "You're It". Film placeholder `[Placeholder: film frame, back-to-school tag campaign]`; slideshow of three stills. Description: animation and stills for a children's back-to-school campaign built around an infinite game of tag, art direction and animation over footage of a young dancer, sound design credit. Download pill present.
9. Split. Client "Bright Dreams Come True", title "Planningtorock Tribute". Film placeholder `[Placeholder: film frame, music video]`; slideshow of eight still photographs. Description: one line, directed with a fictional co-director. Download pill present.
10. Full-width slideshow. Client "Timedrift", title "Sharpen, Moving". Six contained sleeve-artwork placeholders. Description: sleeve artwork and centre discs for a double-vinyl compilation. Download pill present.
11. Full-width slideshow. Client "Timedrift", title "Art Direction and Record Covers". Nine contained record-cover placeholders. Description: art direction for a record label over several years, experimental electronic music paired with abstract digital art. Download pill present.
12. Full-width slideshow. Client "En Masse Festival", title "Identity". Five placeholders mixing illustration and looping animation. Description: identity and illustrations for a sustainable rural music festival, logo developed by a fictional collaborator. Download pill present.
13. Split. Client "Threadway", title "Sneakernet". Film placeholder `[Placeholder: film frame, fashion campaign in a built 3D world]`; slideshow of seven campaign stills, the first repeated at the end of the loop. Description: a campaign for a fashion retailer, a designed three-dimensional world with photographed models placed inside it, running on a homepage for four weeks; photographer, effects and agency credits. No download pill.
14. Full-width slideshow. Client "Timedrift", title "Five Years". Four contained poster placeholders, two of them repeated. Description: artwork for a record label's anniversary world tour. No download pill.
15. Full-width slideshow. Client "Bandfield", title "Experimental Feature". Four contained illustration placeholders. Description: four illustrations for a music platform's experimental feature page, temple spaces with impossible architecture, commissioned by a fictional editor. Download pill present.
16. Full-width slideshow. Client "Ember Magazine", title "Poster". Four contained poster placeholders. Description: a centre-page poster asking what it looks like when machine learning becomes human. Download pill present.
17. Split. Client "Maison Lumière", title "Spring Show, Harbour City". Film placeholder `[Placeholder: film frame, runway projection visuals]`; slideshow of six stills mixing looping animations and photographs. Description: projection visuals for a spring fashion show in a museum, themed on classic cinema and shown alongside the runway and afterparty; agency, event production and effects credits. Download pill present.
18. Full-width slideshow. Client "Fractals", title "Algorithm Images". Seven contained algorithm-image placeholders, the first repeated. Description: stills from developing algorithms in old visualisation software, where any numbers create unique forms. Download pill present.
19. Split. Client "Strider", title "Tech Collective". Film placeholder `[Placeholder: film frame, technology clothing animation]`; slideshow of four cover stills. Description: a short animation responding to a technical clothing range, using high-resolution scanning, formula-based image making and three-dimensional animation, shown in a store exhibition; sound design credit. No download pill.

## §6 Film controls

Every film block (thirteen control overlays in total, since one split project carries two film blocks) has a custom control overlay covering the whole frame, plain white icons and text over the media, pointer cursor. Elements:

- A centred play glyph placeholder `[Placeholder: play triangle icon]`, about 60px wide, shown when paused; a centred pause glyph placeholder `[Placeholder: pause bars icon]`, same size, shown while playing and fading in on hover or while controls are open. Exactly one of the two is visible at a time; the hidden one is fully transparent and ignores pointer events.
- A progress track near the bottom: a two-pixel white line spanning the width minus margins, with a black progress fill whose width is the played percentage, updated on a fast repeating timer while playing. Hovering the track thickens both lines from two pixels to ten. Pressing on the track seeks: the position within the track maps to a time, dragging updates the fill live, releasing commits the seek. While seeking, the cursor becomes a wait cursor; while a film is loading after a play press, the cursor is also a wait cursor.
- A fullscreen glyph placeholder `[Placeholder: fullscreen expand icon]` at the bottom-right, transparent at rest, fading in on hover, scaling up slightly on its own hover, and scaling down slightly on hover while fullscreen is active. In fullscreen the film frame ground becomes soft black and the glyph fill turns white.

On non-touch devices, pressing anywhere on the overlay except the track and fullscreen glyph toggles play/pause; pointer movement reveals the pause glyph, track and fullscreen glyph, and pointer stillness fades them out again (idle) even while playing. On touch devices, tapping toggles an "open" state revealing controls for a few seconds; tapping play starts, tapping pause while open pauses, tapping the track seeks. Films never autoplay; each starts paused. Exact fade/timer values are in §8A.

## §7 Slideshows

Eighteen of the nineteen projects have a slideshow. Each slideshow shows one still at a time, loops infinitely, and does not autoplay and is not draggable. Navigation:

- Invisible side zones: the leftmost and rightmost thirty percent of the slideshow area are clickable zones for previous and next, layered above the stills, with west-resize and east-resize cursors respectively. The zones have no visible chrome.
- Marker bars: a row of thin bars centred at the bottom of the slideshow, one per still, each about 40px wide and two pixels tall with small margins, neutral mid-grey at rest and plain white for the current still. Hovering the marker row thickens every bar to ten pixels tall. Pressing a marker jumps directly to that still, and the selected marker updates before the slide change completes.
- Slide changes animate over a measured duration listed in §8A; the frame height does not adapt between stills.

## §8 Footer credit

After the last project there is a single credit line, separated by a one-pixel black top hairline with about 10px of top padding: the text "Design and Development:" followed by a link labelled "Doubleframe" pointing to `https://doubleframe.example/`. On wide screens the credit text block starts at the horizontal centre of the page and occupies the right half, with the link positioned at the far right; at narrower widths it spans the full width from the left. No other footer content exists.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals, then live impression. Anything not observed is "not recorded" and must not be given an invented duration.

| Trigger | Element | Effect | Duration / timing | Evidence |
|---|---|---|---|---|
| Page load | Pill label | Fades from transparent to opaque at its first preset position with a random fill | Transition of all properties, 500ms, cubic-bezier(0.17, 0.67, 0.3, 1); 1000ms at narrow widths | Rendered capture and measured stylesheet |
| Hover or touch on pill; automatic timer; window resize | Pill label | Translates to a different preset position and changes fill colour | 500ms, cubic-bezier(0.17, 0.67, 0.3, 1); 1000ms at narrow widths. Automatic shuffle interval 3000ms; hover lockout after a shuffle 250ms; automatic-shuffle lockout 3000ms | Rendered capture, measured stylesheet and script literals |
| Hero border image load | Decorative border overlay | Fades to opaque at a randomised vertical offset | Opacity transition 500ms, default easing | Rendered capture and measured stylesheet |
| Link hover | Any text link | Lifts by 3px; underline border colour animates where applicable | Padding, border and transform transitions, 250ms each, default easing | Rendered capture and measured stylesheet |
| Download pill hover | Download pill | Fill changes to a random rotating colour, returns to pale warm grey on leave | Background transition 500ms, cubic-bezier(0.17, 0.67, 0.3, 1) | Rendered capture, measured stylesheet and script literals |
| Slideshow previous/next zone press or marker press | Slideshow track | Slides to the adjacent or chosen still, looping infinitely | 500ms slide speed | Script literal |
| Marker row hover | Marker bars | Bars thicken from 2px to 10px tall | Height transition 250ms | Rendered capture and measured stylesheet |
| Marker selection change | Marker bars | Selected bar fill changes between mid-grey and white | Background transition 250ms (note: a second height transition declaration overrides the background one in the source, so the fill change may be instant; reproduce the height transition and treat fill timing as not recorded) | Measured stylesheet |
| Film overlay hover / pointer stillness | Pause glyph, progress track, fullscreen glyph | Fade in on hover; fade out after 2000ms of pointer stillness (idle) | Opacity transitions 250ms; idle timer 2000ms | Rendered capture, measured stylesheet and script literal |
| Touch tap on film overlay | Film controls | Controls open, then close automatically | Open duration 2000ms; opacity transitions 250ms; play/pause glyph swap itself is instant, duration not recorded | Script literal and measured stylesheet |
| Film playing | Progress fill | Width updates to played percentage | Update interval 30ms; no transition on width | Script literal |
| Progress track drag | Progress fill | Fill follows pointer, throttled | Throttle interval 30ms; seek commits on release | Script literal |
| Progress track hover | Track and progress lines | Thicken from 2px to 10px | Height transition 250ms | Rendered capture and measured stylesheet |
| Fullscreen glyph hover | Fullscreen glyph | Scales to 1.1, or 0.9 while fullscreen; glyph fill transitions | Opacity and transform transitions 250ms; fill transition 250ms | Measured stylesheet |
| Scroll | Project blocks | No scroll-triggered reveal observed; blocks are simply present | Not recorded — do not add reveal animations | Rendered capture and stylesheet (no keyframe animations exist in the measured stylesheet) |
| Page load | Wordmark, information strip, projects | No entrance animation observed | Not recorded — render statically | Rendered capture |

There are no keyframe animations in the measured stylesheet at all; every motion above is a transition or a scripted timer. Looping animated stills inside placeholders are media content, not interface motion, and their internal timing is not recorded.

## Responsive

Three measured breakpoints structure the layout. State these limits honestly in the build; do not claim intermediate widths were verified beyond these rules.

- Up to 1000px: body padding drops to 20px and base font size to 18px; serif titles 38px, sans headings 36px. The information strip's left column keeps half width with more right padding, contacts move to sit beside it, and client/feature lists each take half of the right column. Project split columns stack full width, film above slideshow, with 15px between them; film frames use the full content width at the 0.5625 ratio; still containers use the 0.7 ratio of the full width; project bottom margin drops to 15vh. Marker bars narrow to 30px, play/pause glyphs to 50px, and the credit line spans full width from the left.
- Up to 600px: body padding 15px, base font 16px, serif titles 30px, sans headings 28px. The hero transforms: the wordmark rotates ninety degrees to read bottom-to-top, the section becomes very tall (roughly 2.859 times content width), the border rotates with it, and the pill becomes 40vw by 40px with 28px text, shuffling between positions computed from the rotated wordmark, with a slower 1000ms transition. Contacts return to normal flow, the information left column goes full width, download pills are hidden, film hover reveal is disabled (controls only in touch "open" state), play/pause glyphs shrink to 30px and become directly tappable, marker bars narrow to 20px.
- Up to 340px: base font 14px, serif titles 25px, sans headings 24px; no layout changes beyond type size.

The pill's automatic shuffle and the slideshows behave the same at every width; only positions, sizes and the pill transition duration change. Touch behaviour for film controls is decided by touch capability, not width alone.

## What does not exist

- No navigation bar, menu, logo link or breadcrumb.
- No search, filter, category index or project detail pages; everything is on the one page.
- No contact form, newsletter signup, shop, pricing or call-to-action section.
- No autoplay film, no background video hero, no sound-on-load.
- No scroll-triggered reveals, parallax, marquees or keyframe animation in the interface.
- No cookie or consent banner, and none should be added.
- No footer beyond the single design-and-development credit line.
- No dark mode; the page is white with black text at every width.
- No real client logos, real film embeds or real photography; media are placeholders only.

## Build

Build one static page: hero, information, nineteen project blocks, credit line. Plain CSS with breakpoints at 1000px, 600px and 340px, plus a small script for the pill shuffle (preset positions, rotating fills, hover/touch, 3000ms automatic interval, 250ms hover lockout, resize, narrow-width maths), slideshows (generated marker bars, side zones, marker jump, 500ms change, infinite loop, no drag/autoplay), film overlays (toggle, 30ms progress, seek/drag with 30ms throttle, 2000ms idle fade and touch-open state, fullscreen), and download-pill hover colours. Placeholder media are labelled boxes at the specified aspect ratios, cover or contain as noted. Keep fictional copy as in §3/§5, `.example` addresses only. Honour reduced motion by disabling automatic pill shuffle and slide animation.

## Verify

- Count nineteen project blocks in order, eleven split and eight full-width, eighteen with slideshows and thirteen film control overlays.
- Check the hero pill shuffles on hover and automatically about every three seconds, never repeating its fill or horizontal position, and relocates on resize.
- Check each slideshow loops, responds to both side zones and marker presses, and shows the correct selected marker.
- Check each film overlay toggles play/pause, updates progress, seeks by press and drag, fades controls after about two seconds of stillness, and toggles fullscreen.
- Check download pills appear on exactly twelve projects, change colour on hover, and disappear at 600px and below.
- Check the three breakpoints: stacked project columns at 1000px, rotated hero wordmark at 600px, smaller type at 340px.
- Confirm no real brand, person, client or publication name appears anywhere, no consent banner exists, and every link or email uses an `.example` address.
