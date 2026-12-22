---
title: Rafael Quinto — Senior Visual Designer for Systems and Brands
sourceUrl: https://danilorodrigues.com
siteType: Portfolio
author: agot
tags: portfolio, visual-design, branding, dark-editorial, slideshow
---

# Rafael Quinto — Senior Visual Designer for Systems and Brands

## Role

You are a senior front-end engineer and visual designer building a single-page portfolio for a fictional senior visual designer. You care about restraint: one typeface, one dark ground, enormous quiet type, full-bleed imagery, and motion that is felt rather than announced. You build exactly what this specification describes and nothing decorative beyond it. Where a value is given in pixels, milliseconds, or hex, you use that value. Where a state is labelled untriggered or inferred, you still build it, but you keep it simple and robust rather than inventing extra choreography.

## Goal

Build a one-page, vertically scrolling portfolio that opens on a full-viewport image slideshow behind a large statement of practice, continues into a black biography section, and then presents selected work as alternating caption blocks and full-bleed image stacks. A slim pinned header row stays readable at the top. The page must feel like a printed annual report that happens to move: generous empty space created with line breaks and tall padding, left-aligned columns on a twelve-column-like grid, and captions split into a left title column and a right credits column. There is no navigation menu in normal use, no cards, no rounded corners, no shadows, and no call-to-action buttons. Contact is a single email line inside the biography.

## Rules

- Use only the fictional name, initials, clients, projects, and copy supplied in this specification. Do not add real brands, real people, real places, or real contact details.
- Every image is a labelled placeholder panel with a visible label such as Placeholder Image 01 — Campaign Key Visual. Do not hotlink photographs and do not generate photographic people.
- Keep the palette almost entirely black, charcoal, and off-white. Colour comes only from the placeholder imagery panels, which may use muted photographic tones as flat labelled blocks.
- One grotesque sans typeface carries the whole page. No serif, no mono, no display novelty face.
- Motion is limited to the slideshow crossfade, scroll-fade reveals, a page-slide transition for internal links, and small opacity states. No parallax, no magnetic cursor, no marquee, no hover scale on images.
- Respect prefers-reduced-motion by disabling the slideshow autoplay, the scroll-fade translation, and the page-slide translation, leaving instant state changes.
- The layout must work without JavaScript for reading: header, statement, biography, captions, and placeholder panels remain in document order.
- Accuracy note for the builder: this specification was measured from served markup, stylesheets, scripts, and rendered animation capture in a headless browser. No live human browsing session was used. States that could not be triggered in capture are labelled untriggered in the motion table and must be treated as stylesheet-measured, not observed.

# Replica Specification

## §1 Palette and type

Palette, measured from the stylesheet and rendered page:

- Page ground charcoal: #252525. This is the body background behind everything and the tone visible before imagery loads.
- Pure black section ground: #000000, used for the biography band and the quick-view background.
- White ground token: #FFFFFF, declared for the base body rule before the charcoal preset overrides it; keep it for any light fallback surface.
- Primary text on dark: rgba(255, 255, 255, 0.94), effectively #FFFFFF at ninety-four percent opacity.
- Secondary text on dark: rgba(248, 248, 248, 0.94), used in the pinned header row.
- Body copy grey on dark: #EAEAEA.
- Caption grey: rgba(0, 0, 0, 0.35) on light surfaces and the same thirty-five percent black logic inverted where captions sit on dark; in this replica captions sit on the charcoal ground, so use rgba(255, 255, 255, 0.55) for credit lines to preserve the same hierarchy. Label this as an adaptation in code comments only, not on the page.
- Hairline and outline: rgba(0, 0, 0, 0.12) for thumbnail outlines, rgba(127, 127, 127, 0.2) for rules.
- Menu surface, if the hidden menu is built: rgba(20, 20, 20, 0.95) with link text rgba(255, 255, 255, 0.75).
- Accent tokens present in the source stylesheet but not used in the visible composition: #698FFF and #0FCE83. Do not introduce them into the visible design; they are recorded here only so the builder does not invent a brand accent.
- Neutral scale also present: #222222, #333333, #555555, #666666, #999999, #CCCCCC. Use #999999 only for disabled or muted microcopy if needed.

Typography:

- Family: a Neue Haas Grotesk style grotesque. Use a licensed or free grotesque with similar proportions, for example Inter, Archivo, or Helvetica Now style stacks, followed by system sans fallbacks and an icon font fallback for arrow glyphs. In this replica name the stack in CSS as "Grotesk Replica", system-ui, "Segoe UI", Roboto, Helvetica, Arial, sans-serif.
- Weight: 400 throughout. Bold appears only for set-link labels in the hidden menu. The design relies on size, not weight contrast.
- Root rhythm: the source uses rem sizing where the pinned header renders at 28.8px, the hero statement at 79.2px, biography display copy at 34.56px, and caption copy near 25.92px at a 1920px viewport. Treat 14.4px as the effective rem at desktop for converting the rem values below, or set the pixel values directly at desktop and scale down proportionally on smaller screens. Pixel values in this specification are the rendered desktop values.
- Pinned header type: 28.8px, line-height 1.0, weight 400, colour rgba(248, 248, 248, 0.94).
- Hero statement: 79.2px, line-height 1.0, weight 400, colour rgba(255, 255, 255, 0.94), maximum width about 1066px, wrapping to four lines at desktop.
- Biography display copy: 34.56px, line-height 1.1 (38.016px rendered), weight 400, colour #EAEAEA, column width about 910px.
- Caption title and credits: about 25.92px (1.8rem in source terms), line-height 1.3, weight 400.
- Small scroll cue: 14.4px to 26px depending on position; the pinned scroll cue renders as small text at the right edge, line-height 0.5 in one local rule, so keep it visually one line with generous surrounding space.
- Gallery caption token: 21.6px (1.5rem), line-height 1.3, colour rgba(0, 0, 0, 0.35) on light, system sans stack. Use it only inside the quick-view overlay.
- Thumbnail title token, unused in the main flow: 27.36px (1.9rem), line-height 1.1, colour rgba(0, 0, 0, 0.85). Thumbnail tag token: 21.6px, line-height 1.2, colour rgba(0, 0, 0, 0.35).
- Letter-spacing: normal everywhere. No uppercase transformation except the initials mark and short labels such as the scroll cue, which is title case in the source composition.
- Arrow glyphs: a thin diagonal arrow character follows the scroll cue, the portfolio cue, and each caption title. Use a simple text arrow glyph in the icon fallback, sized to the surrounding text, never an emoji and never a coloured icon.

## §2 Global layout and grid

- The page is a single column of full-width sections stacked vertically. Total rendered height at 1920 by 1000 viewport is about 7098px to 7136px depending on image load state, roughly seven viewport heights.
- Horizontal margin: 36px on each side at desktop. Content width is therefore 1848px at a 1920px viewport. Section inner wrappers use padding-left 36px and padding-right 36px (2.5rem in source terms).
- Column logic: an invisible grid with a narrow first column about 313px wide starting at x 22px to 36px, a wide middle column starting at x 349px, and a right column starting near x 1273px to 1287px with width about 284px. Header items sit in these columns: initials left, role centre-left, selected-work label right, scroll cue far right.
- The hero statement and biography copy start at x 349px, aligned under the role column, not under the initials. Caption titles start at x 36px, breaking the indent, which creates the editorial tension of the page. Credits start near the horizontal centre, x 960px at desktop, width about 938px.
- Vertical rhythm is created with explicit empty lines and tall section padding rather than margins on headings. Headings have margin 0 and padding 0. Reproduce the effect with spacer heights: about 493px of empty space above the hero statement inside the first viewport, and about 104px to 160px of breathing room around caption blocks.
- No max-width container centres the page. At wider screens the margins stay 36px and columns stretch; at narrower screens columns compress before they stack.
- Overflow-x must be hidden. The slideshow track is wider than the viewport by design and must be clipped by its list wrapper.

## §3 Pinned header row

- A pinned top row, height about 58px to 107px including its internal spacing, sits over the hero. It contains four items in one line: initials RQ at left (x 36px, width 284px), the words Senior Visual Designer in the middle column (x 349px, width 910px), Select Work with a year range on two lines at right (x 1287px, width 284px, height 58px), and a Scroll cue with a diagonal arrow at the far right (small text, width about 87px).
- The year range copy is: Select Work, line break, 18 — 25. Keep the em dash and spaces exactly in spirit; the years are fictionalised as a range label, not a claim.
- The header row background is transparent. Text colour is rgba(248, 248, 248, 0.94) at 28.8px, line-height 1.0.
- The row is pinned, meaning it remains at the top while the page scrolls beneath it, or at minimum it is positioned as an overlay for the first viewport and then scrolls away cleanly without overlapping caption text. Rendered capture shows the header text present in the document at the top; treat fixed positioning with mix-blend or a subtle dark backing on scroll as an acceptable robust implementation, and label the exact pin behaviour as partially observed.
- There is no logo image, no hamburger in the visible composition, and no navigation list. A hidden site-menu button exists in the source markup at 28px icon size, fixed top 28.8px and right 28.8px, colour rgba(0, 0, 0, 0.75), but it renders at zero size in capture. Do not show a hamburger in the replica; the menu state is documented in section 9 as untriggered.
- The scroll cue is not a button. It is a label. Clicking it does nothing in the replica.

## §4 Hero slideshow and statement

- The first viewport is a full-bleed backdrop slideshow: width 1920px, height 1000px to 1003px at desktop, positioned absolute behind the statement, clipped to the viewport height.
- Six slide panels cycle. Each slide is a labelled placeholder panel filling the viewport, object-fit cover behaviour, centre-centre alignment, margin 0, no border radius. Placeholder labels read Placeholder Slide 01 through Placeholder Slide 06 with a short tonal description such as warm studio light, dark product still life, or bright campaign crop. Flat muted tones are acceptable; do not use real photography.
- Slideshow configuration measured from embedded data: cycle images true, autoplay true, transition style fade, arrow navigation false, randomize false, overlay colour transparent, background colour transparent, backdrop viewport lock false. The embedded timeout value is 1 and duration value is 0 in source units, which does not map cleanly to milliseconds; therefore implement a calm crossfade of 1200ms every 4500ms and label the timing as adapted, not measured, in the motion table.
- Over the slideshow, after about 493px of empty space, the statement begins at x 349px: Rafael Quinto. Senior Visual Designer focused on Design Systems and Branding. It renders at 79.2px, line-height 1.0, width about 1066px, height about 317px across four lines.
- Below the statement, after roughly five empty lines, a smaller cue line reads: Scroll down to see the portfolio, followed by a diagonal arrow glyph. This cue sits inside the first viewport near its bottom.
- A dark overlay at low opacity may be used only if placeholder tones reduce text contrast; the source overlay is transparent, so keep any scrim at or below rgba(0, 0, 0, 0.25) and only behind the text block.
- The slideshow pauses when the tab is hidden and when prefers-reduced-motion is set, showing the first slide statically.
- No headline animation was captured on load. The statement is present immediately. Do not add a staggered line reveal.

## §5 Biography section

- The second section is a black band, background #000000, minimum height about 977px at desktop, starting immediately after the hero at about y 1092px.
- Section padding: top about 93.6px (6.5rem), bottom about 92.16px (6.4rem), left and right 36px.
- Copy column starts at x 349px, width about 910px, type 34.56px, line-height 1.1, colour #EAEAEA. The copy is one continuous display paragraph with line breaks, not small body text. Fictional copy to use verbatim in spirit:
- Paragraph one: Rafael Quinto. Over sixteen years of experience in creative projects, working for clients across sport, technology, automotive, music, and entertainment. I like to describe myself as a multidisciplinary, hands-on visual designer focused on design systems, key visuals, and branding.
- Paragraph two: Currently working at a fictional motion studio. Based in Porto Alba. For more information say hello at hello@rafaelquinto.example, and a reply will follow within a few working days.
- The studio name in paragraph two is a link. Link style inside display copy: colour rgba(0, 0, 0, 0.85) in the source token, which on black would be unreadable, so in the replica use the same #EAEAEA with a 1px underline offset by 0.1em, no border-bottom decoration beyond that underline. Active state opacity 0.7. This adaptation must be noted in code comments.
- The email address is plain text or a mailto link with the same style. It must not be the final token of a sentence; the supplied sentence continues after it, as written above.
- Client names are deliberately generic categories. Do not list real companies. If a client list is desired for density, use fictional labels such as a global sportswear label, a streaming platform, and a car manufacturer, written as categories, not names.
- Empty lines before and after the paragraph create the tall black field. Keep at least 104px of black space above the first line inside the section and at least 92px below the last line.

## §6 Selected work captions and image stacks

- After the biography, the work presentation alternates caption blocks and image stacks. Two caption blocks were present in the rendered document, with four full-bleed images in the main flow. Build exactly that density: caption, image stack, caption, and a closing image stack if needed to reach the same page height, labelled as continuation placeholders.
- Caption block structure: a full-width section, height about 341px, padding top 144px (10rem), bottom 28.8px (2rem), left and right 36px. Inside, two columns: left column width about 938px starting at x 36px containing the project title and arrow; right column width about 938px starting near x 960px containing credits.
- Caption title type: about 25.92px, line-height 1.3. Fictional project one title: Key visuals for a trail-boot launch campaign, followed by a diagonal arrow glyph on the next line or trailing the title.
- Credits type: same size, colour muted. Fictional credits one: Made at a fictional studio. Creative direction and art direction by a fictional lead. Design by Rafael Quinto. Photography by a fictional photographer. Write credits as one flowing line with slash separators, matching the source rhythm without naming real people.
- Fictional project two title: Creative pitch for a basketball-shoe launch, followed by a diagonal arrow glyph. Credits two: Made at a fictional motion studio. Creative direction by a fictional lead. Design by Rafael Quinto.
- Image stack: each image panel is full content width, 1848px at desktop, height about 1040px, aspect ratio near 16 by 9, margin-bottom about 50px between panels (rendered tops at y 2397px, 3487px, 4577px, 5667px, a pitch of about 1090px). Panels are labelled Placeholder Image 01 to Placeholder Image 04 with tonal descriptions. Outline: 1px solid rgba(0, 0, 0, 0.12) with outline-offset minus 1px, visible only against light tones.
- Images have no captions beneath them in the main flow, no titles overlaying them, and no hover zoom. Cursor over a slideshow-style image may be pointer in the source stylesheet, but in the replica keep the default cursor except where the quick-view is implemented.
- The page ends after the second caption and its associated imagery without a conventional footer. Add a quiet closing line only if needed for completeness: a small line at 21.6px reading Selected work archive available on request, placed with the same 36px margins and at least 144px of space above it. Label this closing line as an addition for completeness, not a measured element, in code comments.

## §7 Quick-view and gallery states

- A quick-view overlay exists in the stylesheet: width 51 percent of the viewport on desktop, height 100 percent, padding 0, background rgb(0, 0, 0), positioned to the right with margin-right 0. On mobile it becomes width 100 percent, height 100 percent, margin 0.
- Quick-view caption: centred, position absolute, bottom 0, left 0, right 0, margin 28.8px vertical, font-size 25.92px (1.8rem), system sans stack. Caption text sits on a span with padding 7.2px by 14.4px, background rgba(0, 0, 0, 0.4), colour white.
- Quick-view navigation arrows and close button: 36px by 36px, arrows inset 10px from left and right edges, close inset 10px from top and right. Icon strokes: inner colour #FFFFFF at 1.5px, outer colour #000000 at 2.5px with opacity 0.6.
- Gallery arrows in a slideshow context share the same 36px geometry and stroke treatment.
- These states were not triggered in rendered capture; clicking images in capture did not open a verified overlay. Implement the quick-view as a simple accessible dialog opened by clicking an image panel, closed by the close button or Escape, with left and right arrow keys moving between the four panels. Label it untriggered in the motion table.
- A lightbox-style zoom wrap also exists in the stylesheet with transform-origin left top. If implemented, keep it minimal: background fade and zoom-wrap transform only, values in the motion table.

## §8A Motion Table

Each row gives trigger, element, from-to, duration, delay, stagger, easing, scroll behaviour, library plus free alternative, reduced-motion fallback, and source label. Source order of trust is rendered capture first, then stylesheet measurement, then script literals. Easing reported as linear by the capture layer for CSS animations is the capture default; where the stylesheet declares a cubic-bezier, the stylesheet easing governs and is listed.

| # | Trigger | Element | From to | Duration / delay / stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Internal link activation | Whole page body | translateX 0 to translateX minus 400px | 450ms, delay 0ms, no stagger | cubic-bezier(0.24, 1, 0.29, 1) | Page slides left while incoming frame slides in; scroll position of outgoing page preserved | Native CSS animation; free alternative is the Web Animations API with the same keyframes | Instant swap, no translation | Rendered capture: following-open 450ms on body, plus stylesheet keyframes |
| 2 | Internal link activation | Incoming frame container | translateX 400px to translateX 0, inverse variant | 450ms, delay 0ms, no stagger | cubic-bezier(0.24, 1, 0.29, 1) | Incoming content enters from the right over the outgoing page | Native CSS animation; free alternative is WAAPI | Instant appearance | Rendered capture: following-close-inverse 450ms, plus stylesheet |
| 3 | Internal link activation | Incoming frame element | translateX 0 to translateX minus 400px, close variant | 450ms, delay 0ms, no stagger | cubic-bezier(0.24, 1, 0.29, 1) | Frame settles into place as body exits | Native CSS animation; free alternative is WAAPI | Instant appearance | Rendered capture: following-close 450ms, plus stylesheet |
| 4 | Page load and interval | Hero backdrop slides, six panels | Opacity 0 to 1 crossfade between slides, centre-cover panels | Adapted 1200ms fade every 4500ms, delay 0ms, no stagger; source config timeout 1 and duration 0 in unclear units | Ease-in-out for the adapted fade; source transition style named fade | Fixed behind first viewport; stops mattering once scrolled past | A slider library in the source; free alternative is a small vanilla interval toggling opacity classes | No autoplay; first slide static | Script config and rendered slide structure; timing adapted and labelled |
| 5 | Scroll into view | Scroll-fade content blocks | Opacity 0 and translateY 40px to opacity 1 and translateY 0 | Transform 1000ms, opacity 800ms, delay 0ms, no stagger | ease-in-out for both properties | Triggered when block enters viewport; below-viewport class holds the from state | Native CSS transition with IntersectionObserver; free alternative is scroll-driven CSS where supported | No translation; opacity instant or 1ms | Stylesheet measured; not captured as an animation event, untriggered in capture |
| 6 | Quick-view open or close | Quick-view navigation chrome | Opacity 0 to 1 | 333ms, delay 0ms, no stagger | cubic-bezier(0.4, 0, 0.22, 1) | Overlay fixed; page scroll locked while open | Native CSS transition; free alternative is WAAPI | Instant | Stylesheet measured, untriggered |
| 7 | Slideshow arrow hover or focus | Slideshow arrows | Opacity 0 to 1 | 333ms, delay 0ms, no stagger | cubic-bezier(0.4, 0, 0.22, 1) | Arrows absolute over gallery; no page scroll effect | Native CSS transition | Instant | Stylesheet measured, untriggered; arrow navigation disabled in hero config |
| 8 | Lightbox open | Lightbox background | Opacity 0.001 to 1 | 222ms, delay 0ms, no stagger | cubic-bezier(0.4, 0, 0.22, 1) | Fixed overlay; scroll locked | Native CSS transition | Instant | Stylesheet measured, untriggered |
| 9 | Lightbox zoom | Zoom wrap | Transform scale from fitted to zoomed, origin left top | 222ms, delay 0ms, no stagger | cubic-bezier(0.4, 0, 0.22, 1) | Pan inside overlay only | Native CSS transition | Instant, no scale animation | Stylesheet measured, untriggered |
| 10 | Quick-view caption change | Caption bar | Opacity 0 to 1 | 100ms, delay 0ms, no stagger | ease-in-out | Absolute at overlay bottom | Native CSS transition | Instant | Stylesheet measured, untriggered |
| 11 | Gallery caption change | Slideshow gallery caption | Opacity 1 to 0 during transition, back to 1 after | 300ms, delay 0ms, no stagger | Default ease, not declared | Caption below gallery; no scroll effect | Native CSS transition | Instant | Stylesheet measured, untriggered |
| 12 | Link press | Any link active state | Opacity 1 to 0.7 | Instant, no transition declared | Not applicable | None | Native CSS | Same instant state | Stylesheet measured |
| 13 | Current page link | Active page link | Opacity 1 to 0.4 | Instant | Not applicable | None | Native CSS | Same | Stylesheet measured, untriggered |
| 14 | Image press in content | Zoomable image active state | Opacity 1 to 0.7 | Instant | Not applicable | None | Native CSS | Same | Stylesheet measured, untriggered |

Excluded from the table as non-design artefacts: a loading spinner animation of 12000ms ease-out infinite and a loading fade-pulse of 500ms, both captured on a template loading element at 20px by 20px near the top-left. Do not reproduce a spinner. If a loading state is needed, show the charcoal ground and header text only. Also excluded: audio-player progress transitions of 300ms linear, because no audio player exists in the composition.

## §9 Hidden menu and other untriggered states

- Site menu surface, stylesheet-measured only: background rgba(20, 20, 20, 0.95), font-size 20px, padding 20px 30px 90px 30px, max-width 400px, min-width 300px, text-align left, display flex, justify-content flex-start. On mobile width 100 percent.
- Menu links: colour rgba(255, 255, 255, 0.75); set links bold; active link opacity 0.4; pressed link opacity 0.7. Break spacer height 28px; indent margin-left 28px. Close glyph font-size 45px, line-height 0.85em, colour rgba(255, 255, 255, 0.4), shown only on mobile at 50px.
- Menu button token: font-size 28px, padding 2px, fixed top 28.8px, right 28.8px, colour rgba(0, 0, 0, 0.75); mobile margin minus 6px, font-size 34px. In the replica this menu is optional. If built, it must not alter the visible composition by default; provide it behind a discreet text button labelled Menu in the header only on small screens, and label the whole state untriggered.
- Shop button and shop product styles exist in the stylesheet but no shop exists in the composition. Do not build a shop, cart, price, or checkout.
- Thumbnail grid styles exist but no thumbnail grid is in the main flow. Do not add a grid index page.

## Responsive

- Desktop reference viewport: 1920 by 1000. Header 28.8px, hero statement 79.2px, biography 34.56px, content margin 36px, image panels 1848px by about 1040px.
- Mobile reference viewport: 390 by 844. Rendered capture shows no horizontal overflow, scroll width equals inner width at 390px, page height about 2338px, and the first heading rendering at about 9.984px in the pinned row because rem scaling collapses. Do not reproduce that collapse literally; instead set readable mobile sizes: header items 16px, hero statement clamp between 34px and 44px, biography 20px with line-height 1.25, captions 17px.
- At or below 760px: stack caption columns vertically with credits below the title, margin-top 24px; reduce section side padding to 20px; hero statement starts at the left margin instead of x 349px; biography column starts at the left margin; image panels keep full width with aspect ratio 16 by 9 and height auto.
- Between 761px and 1200px: keep the indent column but reduce it proportionally, statement size clamp between 48px and 64px, biography 26px, caption padding-top 96px.
- The pinned header row on mobile shows initials and scroll cue only; role and selected-work labels may wrap below or hide. Keep the initials visible at all sizes.
- Quick-view on mobile is full width and full height, as measured.
- Touch targets for quick-view arrows and close remain 36px visual size with at least 44px hit area via padding.
- Images must not cause layout shift: reserve aspect-ratio boxes for every placeholder panel before any media loads.

## What does not exist

- No navigation bar with page links in the visible composition.
- No hero call-to-action button, no booking form, no newsletter field, no search.
- No cards, no rounded corners, no drop shadows, no gradients in the interface chrome.
- No client logo wall, no testimonial carousel, no awards list, no statistics counters.
- No footer with columns, social icons row, or legal links in the measured composition.
- No video element in the served markup and no video file references. Do not add a showreel video.
- No custom cursor, no preloader percentage, no page-transition curtain beyond the 450ms slide described.
- No light mode toggle. The page is dark throughout, with the biography band pure black against charcoal.
- No prices, currency amounts, or commerce of any kind.

## Build

- Build as a single static page with semantic sections: header, main, hero section, biography section, work sections, and a dialog element for quick-view.
- Use CSS custom properties for the palette tokens in section 1 and for the following-slide width minus 400px and duration 450ms.
- Implement the slideshow with six absolutely positioned panels, opacity transitions, an interval that pauses on hidden tab, on hover over the hero, and under reduced motion. Provide aria-hidden on inactive slides and a visually hidden description of the slideshow.
- Implement scroll-fade with IntersectionObserver adding and removing the below-viewport class, threshold about 0.15, unobserving after first reveal if the design should reveal once; the source class name suggests reversible behaviour, so allow re-hiding when scrolled far above, but never leave content invisible if JavaScript fails. Default state without JavaScript is visible.
- Implement the internal-link slide only for same-page fictional project links if they are added; otherwise keep the keyframes defined and unused rather than forcing navigation. If used, animate body and incoming frame together for 450ms with cubic-bezier(0.24, 1, 0.29, 1) and fill mode both.
- Placeholder panels: flat muted background tones with a centred label in 21.6px system sans, colour rgba(255, 255, 255, 0.85) on dark tones or rgba(0, 0, 0, 0.55) on light tones, plus a thin outline. Labels must say Placeholder so no viewer mistakes them for final photography.
- Fonts: use a free grotesque with weights 400 and 700 only. Preload the 400 weight. Font-display swap.
- Accessibility: heading order with one h1 for the statement, h2 for biography and project titles in the replica even though the source uses repeated h1 elements; visible focus outlines of 2px solid #FFFFFF offset 3px on dark; email link with descriptive text; slideshow region labelled; dialog with focus trap and Escape handling.
- Performance: no external requests beyond fonts. Placeholder panels are CSS only. Total JavaScript should stay under a few kilobytes for slideshow, observer, and dialog.

## Verify

- At 1920 by 1000, check header items at x near 36px, 349px, 1287px; hero statement near x 349px, y 571px, font-size 79.2px; biography copy near x 349px, font-size 34.56px; image panels 1848px wide and about 1040px tall with 36px side margins.
- Check colours by sampling: body ground #252525, biography band #000000, header text rgba(248, 248, 248, 0.94), statement rgba(255, 255, 255, 0.94), biography text #EAEAEA.
- Check the slideshow crossfades six panels, pauses when hidden, and is static under reduced motion.
- Check scroll-fade blocks start at opacity 0 with translateY 40px only when JavaScript is active, and settle at opacity 1 with no translation over 800ms opacity and 1000ms transform, ease-in-out.
- If internal-link slide is implemented, check body and frame translate by 400px over 450ms with cubic-bezier(0.24, 1, 0.29, 1), and that reduced motion removes translation.
- Check quick-view opens at 51 percent width on desktop and 100 percent on mobile, caption bar fades in 100ms, navigation chrome fades in 333ms, Escape closes, and focus returns to the opened panel.
- At 390 by 844, check no horizontal overflow, captions stack, statement and biography start at the left margin, and all text remains readable without the rem collapse seen in capture.
- Search the finished page text for any real brand, person, place, or email domain other than the fictional example address, and remove anything found. Confirm no currency symbols or codes appear anywhere.
- Confirm no video element, no spinner, no shop, and no menu button is visible in the default desktop composition.
