---
title: Fernpeak Timber Homes
sourceUrl: https://basehabitation.com/en/
siteType: Real Estate & Architecture
author: tole
tags: modular-cabins, mountain-homes, timber-architecture, cabin-configurator, single-page
---

# Fernpeak Timber Homes

## Role

You are a front-end developer building a one-page marketing site for Fernpeak Timber Homes, a fictional maker of modular timber cabins for mountain and forest plots. The page is a single long scrolling document in this order: a slim top navigation bar with section links, a language toggle and a register-interest button; a full-screen mountain-and-cabin hero; an introductory statement about the fictional company; paired summer and winter base-camp imagery; two cabin models, each with colour, floor-plan, customisation and pricing controls; a side-by-side comparison of the two models; a recharge and wellness section; an accordion of reasons to choose the cabins; an interior-and-kitchen toggle section; a values carousel; a sleep-beneath-the-night-sky section; a partners row; a deck-upgrade section; a simpler-way-of-living section; a newsletter signup prompt; a frequently-asked-questions accordion; a founder biography; a register-interest form; and a footer with contact, social and privacy links. Every brand, person, partner, place, model name, figure and price in this prompt is invented. Forms are static and inert: they show fields and buttons but submit nothing and store nothing. Add nothing beyond this specification: no shop, no checkout, no booking calendar, no blog, no account area and no second page.

## Goal

One self-contained page that feels like standing in clean mountain air: white and warm off-white grounds, deep charcoal text, soft beige panels, earthy greens and browns carried by the photography placeholders, and one strong red accent reserved for calls to action. Large light-weight headlines and small uppercase labels give the page its quiet, architectural rhythm. The persuasion runs from landscape to logic: hero and seasonal imagery first, then the two models with their controls and fictional prices, then comparison, wellness, reasons, interiors, values, partners and practical answers, closing with the founder and the interest form. Motion is restrained and exact only where measured stylesheet values were mapped to observed elements: the header fades in over 350 ms, navigation underlines grow over 500 ms, call-to-action colours shift over 300 ms, and accordion plus icons rotate over 500 ms. Photograph reveals on scroll and carousel or slider movement were observed in character but their timing was not recorded, so they rest settled or change plainly with no invented duration. All photography and video are labelled placeholder panels, never embedded media. Load nothing external and play no audio.

## Rules

- Use only the fictional company, models, partners, founder, places, figures, prices and copy written in this prompt. Every name and number is invented; do not substitute real ones.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders and placeholder fills. White, black and photographic greens and browns are described in words or mixed from the measured colours at partial opacity.
- Motion must follow the measured values in the motion table. Rendered capture recorded 1722 started animations on desktop and 1105 on mobile; rendered timings take priority, then measured stylesheet values mapped to observed elements. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, show the header fully opaque at once, underlines and button colours in their final state, accordion icons settled, and every photograph, carousel panel and section in its final readable state, with no fade, slide or reveal.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@fernpeak-timber.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: full-screen photograph of a timber cabin below snowy peaks".
- No promotional modal, popup, award badge or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.
- The model configurator controls, carousels, accordions, toggles and forms are visual only: they may show a selected state plainly, but nothing is priced live, submitted, sent or stored, and no confirmation message is generated.
- The newsletter prompt and register-interest form collect nothing; their fields are inert and their buttons do nothing beyond at most a plain pressed state.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Warm paper #f5f5e7: the warm off-white ground of alternating sections and large panels.
- Soft beige #efeece: quieter panel fills behind model details, wellness copy and form areas.
- Sand #cfc8b8: muted warm tone for placeholder panels, deck and timber-adjacent surfaces, and soft dividers.
- Signal red #ff3b36: the single strong accent, reserved for calls to action, selected states and small emphasis marks.
- Charcoal #141414: headings and the strongest text.
- Mid grey #828282: secondary lines, captions, labels and footer text.
- Pale grey #e4e1e1: hairline dividers, accordion rules, input borders and unselected control outlines.

Section grounds alternate between plain white, described in words, and the warm paper tone; the hero and night-sky sections are carried by full-bleed placeholder imagery in deep forest green, slate and earthy brown tones, also described in words and mixed from the measured colours rather than added as hex values. Borders are the pale grey or translucent charcoal at low opacity. Shadows, where a panel lifts at all, are translucent charcoal at very low opacity. The red accent is never used for large grounds; it stays a signal.

Typography by character only, never by name. Two type characters share the page: a clean geometric sans-serif for navigation, labels, body text, controls and figures, and an elegant high-contrast display serif character for the largest editorial headlines, used sparingly so the contrast feels deliberate. Headlines are large and light in weight with generous line height, closer to statements than billboards. Section labels are small, uppercase and letter-spaced. Body text sits at a comfortable reading size on a relaxed line height. Prices and model figures are set in the sans at medium weight so they read as data. Buttons use small uppercase or sentence-case labels with wide padding and fully rounded or softly rounded corners. The layout is a full-width single column: a slim header, a viewport-height hero, then alternating light sections with wide side margins on desktop, large model panels with control rows beneath the imagery, accordion rows separated by hairlines with a plus icon at the right edge, and a compact multi-column footer.

## Header

A slim navigation bar sits at the top of the page and stays visually light over the hero. At the left is the fictional wordmark "Fernpeak" in the sans, set plainly with no emblem beyond at most a small red square or peak mark. Across the centre or right are quiet section links along the lines of "Models", "Why Fernpeak", "Interiors", "Values" and "Questions", each pointing at its in-page anchor section. Beside them sit a small two-letter language toggle showing a fictional pair such as "EN / DE", with the active language emphasised, and a filled red pill button labelled "Register interest" that anchors down to the interest form. Nothing else stands in the header: no search, no account link, no basket, no social icons.

On load, the header elements — wordmark, language toggle, menu items and interest button — fade in from the white page ground over the measured 350 ms linear timing in the motion table; the page itself is described as fading in from white, and the build settles fully opaque. On hover or keyboard focus, each menu link grows an underline from one side over 500 ms with the measured custom easing, while its text colour deepens over a companion 200 ms linear change. The interest button shifts its colour and background on hover over 300 ms linear. The language toggle is visual only: pressing the inactive language changes nothing beyond at most a plain selected state, and the page copy never actually translates. Under reduced motion the header is simply present, fully opaque, from the first paint.

## Hero

The hero fills the viewport height with a full-bleed placeholder panel labelled "Placeholder: full-screen photograph of a modular timber cabin in a mountain valley at dawn", its tones described as deep forest green slopes, pale sky and warm timber. Over or beneath the imagery sits one large light-weight headline in the display character, along the lines of "Bring the forest closer." A short supporting line in the sans explains, in fictional terms, that Fernpeak builds factory-finished timber cabins that arrive ready to live in, sized for one household and placed gently on the land. A red call-to-action button labelled "Explore the cabins" anchors to the models section, and a quieter secondary link labelled "How it works" anchors to the reasons accordion. No statistics strip, award badge, scroll indicator animation or video control appears in the hero; if a background loop is suggested at all, it is a still labelled placeholder panel, never embedded media, and it never plays sound. The hero content is fully readable from the first paint, including with scripting disabled; the only entrance motion is the page-level fade described with the header.

## Introduction

Beneath the hero, a calm introductory section on the warm paper ground states what the fictional company does in two or three short paragraphs: cabins designed as a small family of repeatable modules, built indoors from managed timber, delivered in a few large pieces, and finished on site in weeks rather than seasons. A small uppercase label such as "The idea" sits above a large light headline along the lines of "A smaller house, made properly." The copy stays plain and specific in tone — insulation, daylight, storage, a wood stove, a deep porch — without naming any real place, supplier or standard. No logos, figures or testimonial quotes appear here; the section is a statement, then space.

## Summer and winter

Two large imagery panels present the same fictional cabin setting in two seasons: one labelled "Placeholder: cabin terrace in summer meadow light" and one labelled "Placeholder: cabin under fresh snow with warm windows". They sit side by side on desktop and stack at narrow widths, each with a short caption beneath — summer copy about long evenings on the deck, winter copy about arriving to a warm room and a lit stove. The pairing sells the base-camp idea: one small house that works in both halves of the year. The panels reveal while scrolling in character, but that reveal timing was not recorded, so in the build they rest settled and fully visible; do not invent a fade, rise or parallax duration for them.

## The two models

A section label reads "The cabins" above a large headline along the lines of "Two sizes. One way of living." Two large model panels follow, one per fictional model. The smaller model is the "Fern 01": a fictional 88 square metres with a sleeping loft, an open living and kitchen space, one bathroom and a deep covered porch, priced in invented terms from 214,000. The larger model is the "Fern 01 Plus": a fictional 112 square metres with one to two bedrooms plus a loft, a larger kitchen and a second WC, priced from 268,000. Prices are shown as plain fictional figures with a short note that site works and delivery vary by plot; no currency conversion, finance calculator or live total ever appears.

Each model panel carries a large placeholder image of the cabin exterior, labelled with the model name, and beneath it a row of controls: exterior colour swatches in fictional finishes such as "Charred larch", "Natural pine" and "Stone grey"; a floor-plan toggle switching between "Plan" and "Elevation" placeholder diagrams; customisation chips along the lines of "Sauna corner", "Reading nook" and "Extra storage wall"; and a pricing line with a red "Register interest" button anchoring to the form. Selecting a swatch, chip or toggle may show a plain selected state — a red ring, a filled chip, a swapped placeholder label — with no recorded timing, so the change happens plainly. The configurator never recalculates a price, never validates a combination and never remembers a choice. A small specification list under each model names fictional facts: floor area, sleeping places, porch depth, heating type and delivery pieces, each in invented figures.

## Model comparison

Directly after the two models, a comparison section places them side by side in a simple table or paired columns: floor area, bedrooms, loft, bathroom count, porch, storage, fictional starting price and best-suited household, row by row, with hairline dividers in pale grey and the model names as column headings. A short closing line helps the visitor choose in fictional terms — the smaller cabin for couples and weekends that stretch, the larger for families and longer stays — followed by the same red register-interest button. The table is static text; no row highlights on scroll, no column sticks with animation, and nothing in it is editable.

## Recharge and wellness

A quieter section on the soft beige ground turns from specification to feeling. A label such as "Recharge" sits above a headline along the lines of "Arrive tired. Leave slower." Two or three short paragraphs describe, in fictional terms, the sauna corner, the deep window seat, blackout shutters for long summer light, and a porch sized for morning coffee in any weather. One or two placeholder panels show interior details, labelled for example "Placeholder: window seat with folded wool blanket and forest view". No wellness claims are quantified, no partner or product is named, and no booking or treatment menu appears; the section rests statically with no recorded reveal timing.

## Reasons accordion

An accordion section, labelled along the lines of "Why Fernpeak", lists fictional reasons as full-width rows separated by hairlines, each row carrying a short heading and a plus icon at the right edge. Suggested fictional rows: built indoors, finished on site; timber from managed forests; small footprint, full comfort; placed lightly, removable later; and one team from first sketch to handover. Exactly the behaviour is visual: pressing a row may open it to show two or three sentences of invented explanation while its plus icon rotates, and pressing again closes it. The plus-icon rotation carries the measured 500 ms timing with its custom easing from the motion table. The opening and closing of the panel content itself has no separately recorded duration, so content appears and disappears plainly, or at most settles without an invented slide. Under reduced motion the icon simply rests in its open or closed orientation at once. No row contains links, images or controls beyond its own heading.

## Interior and kitchen toggle

An interiors section pairs a large placeholder panel with a two-way toggle labelled "Living" and "Kitchen". In the living state the panel is labelled "Placeholder: open living space with stove, sofa and full-height glazing"; in the kitchen state, "Placeholder: compact timber kitchen with stone worktop and open shelves". Beside the panel, short copy describes fictional interior choices: pale timber linings, a stone hearth, built-in storage walls and a kitchen sized for real cooking rather than decoration. Switching the toggle swaps the placeholder label and the selected state plainly; no cross-fade or slide timing was recorded, so none is invented. Thumbnail strips, material samples with prices and shopping links do not appear.

## Values carousel

A values section presents a horizontal carousel of fictional principle panels, each with a small uppercase label, a short headline and two sentences: build less, but better; use materials that age gracefully; leave the plot as you found it; design for repair, not replacement; and keep the house quiet in the landscape. Arrow buttons at the sides and a row of progress marks suggest movement between panels. Carousel movement was observed in character, but its timing was not recorded, so in the build the panels rest in a readable row or change plainly when an arrow is pressed, with no invented slide duration, no auto-advance and no looping. The panels carry no photographs beyond at most small labelled placeholder strips, and no panel links anywhere.

## Night sky

A full-width dark section, carried by a placeholder panel labelled "Placeholder: cabin roofline under a dense star field", holds a large light headline along the lines of "The night sky, overhead." Short copy describes, in fictional terms, a loft skylight over the bed, shutters that close against summer dawn, and a deck made for watching weather cross the valley. Text here is pale against the deep green-charcoal ground, described in words. The section is a pause in the page: no button, no form, no statistics, and no twinkling or parallax animation of any kind.

## Partners

A partners section on white lists fictional collaborators as quiet text wordmarks in a row or grid — invented names along the lines of "Alpenholz Werk", "Studio Nordhang", "Klar Fensterbau" and "Werkstatt Brenner" — each with a one-line fictional role beneath it, such as timber construction, architecture, glazing or joinery. The wordmarks are plain text, never logo images, and they link nowhere or only to .example addresses. No partner is presented as endorsing anything beyond its stated fictional role, and the row rests statically.

## Deck upgrade

A section about the optional deck upgrade pairs a placeholder panel labelled "Placeholder: wide timber deck with outdoor fireplace and mountain view" with copy describing fictional additions: a broader deck, an outdoor fireplace, a covered outdoor kitchen corner and storage for skis and bicycles, priced in invented terms from 18,500 as an add-on. A short list names what the upgrade includes, and a quiet link labelled "Ask about the deck" anchors to the interest form. No configurator, quantity selector or live price appears here; the figure is static fictional text.

## Simpler way

A short editorial section closes the argument before the practical material: a label such as "Simpler living", a headline along the lines of "Less house. More living.", and two paragraphs in the fictional company's voice about owning fewer, better-made things, heating a small volume well, and spending weekends outside rather than maintaining a large building. One placeholder panel of a porch in evening light may accompany the text. The section carries no button and no figures; it simply rests, fully readable, with no recorded entrance motion.

## Newsletter prompt

A compact newsletter prompt on the warm paper ground invites the visitor to receive fictional field notes: a headline along the lines of "Notes from the valley, four times a year", one email field with a quiet placeholder such as "Your email address", and a red button labelled "Subscribe". A single muted line promises, in fictional terms, build diaries, open-cabin weekends and new model news, with no spam. The prompt is visual only: the field accepts typing at most, the button submits nothing, no confirmation or error message ever appears, and no address is stored. Button colour shift on hover follows the measured 300 ms call-to-action timing.

## Questions accordion

A frequently-asked-questions section, headed simply "Questions", repeats the accordion pattern: full-width hairline rows, a question heading, a plus icon at the right edge rotating over the measured 500 ms timing when a row opens. Fictional questions cover how long building and delivery take, what kind of plot is needed, whether the cabins can be lived in year-round, what the fictional starting prices include, how heating and water are handled off-grid, and whether a cabin can be moved later. Each answer is two or three sentences of invented, plainly written guidance with fictional figures where needed. Panel content appears and disappears plainly with no invented slide duration, exactly as in the reasons accordion. No search box, category filter or contact card sits inside this section.

## Founder biography

A founder section pairs a portrait placeholder, labelled "Placeholder: portrait of the fictional founder outside a timber workshop", with a biography of the invented founder, for example "Marta Ellingsen", presented as a carpenter-turned-designer who started Fernpeak after a decade building mountain refuges and small houses. Two or three paragraphs trace that fictional path in a reflective tone, naming no real employer, school or place, and a short pull-quote in the display character sums up the philosophy along the lines of "A cabin should ask little and give back every day." A quiet text link labelled "Read the full story" points to an .example address and is inert. The section rests statically; the portrait never parallaxes and the quote never types itself in.

## Interest form

The closing form section, anchored from every register-interest button, sits on the soft beige ground under a headline along the lines of "Tell us about your plot." Fields are shown as a calm stacked or two-column arrangement: first name, last name, email address, phone number, plot location in free text, a model selector offering the two fictional models plus "Not sure yet", a budget-range selector with fictional bands, a preferred timeframe selector, and a message area. A red submit button labelled "Send enquiry" closes the form, with a muted line beneath explaining, in fictional terms, that the team replies within a few working days. The form is visual only: it has no submission behaviour, no validation messages, no success state and no stored data, and its selectors are plain controls showing their fictional options. Input borders use the pale grey tone and deepen plainly on focus, with no recorded timing; the submit button follows the measured 300 ms hover colour shift.

## Footer

The footer is a compact multi-column block on white or warm paper: the Fernpeak wordmark with a one-line fictional descriptor; a column of section anchor links mirroring the header; a contact column with the address hello@fernpeak-timber.example, a fictional phone number in an obviously invented format, and a fictional studio town named in invented terms; and a column of social and legal links labelled along the lines of "Instagram", "Pinterest", "Privacy" and "Imprint", all pointing to .example addresses. A final muted line carries a fictional copyright year and company name. Footer links underline and deepen plainly on hover with no recorded duration. There is no back-to-top button, no language switcher repeat, no newsletter field repeat and no badge of any kind in the footer.

## §8A Motion Table

Rendered capture recorded 1722 started animations on desktop (page about 16394 px tall) and 1105 on mobile (about 13647 px). The headline findings: opacity fades render at 350 ms linear throughout both captures, matching the header fade; scroll reveals render as transform transitions at 400, 800, 1000 and 1100 ms on cubic-bezier(.215, .61, .355, 1) and cubic-bezier(.19, 1, .22, 1); call-to-action colour and background shifts render at 300 ms linear; navigation colour changes at 200 ms linear. Accordion plus-icon rotation at 500 ms remains a measured stylesheet value, and carousel movement still has no timing mapped to it, so it changes plainly. Anything marked not recorded must stay in its final state or change state plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Page load | Header wordmark, language toggle, menu items and interest button | Fade in from the white page ground | 350 ms | linear |
| Hover or focus | Header menu links | Underline grows while text colour deepens | 500 ms underline, 200 ms colour | cubic-bezier(.645, .045, .355, 1) underline, linear colour |
| Hover or focus | Register-interest, subscribe and submit buttons | Colour and background shift | 300 ms | linear |
| Pressing an accordion row | Reasons and questions plus icons | Plus icon rotates toward its open orientation | 500 ms | cubic-bezier(.25, .46, .45, .94) |
| Pressing an accordion row | Accordion panel content | Answer or reason text appears or disappears | not recorded | not recorded |
| Scrolling | Section photographs and placeholder panels | Reveal while scrolling, rendered at both viewports | 350 ms opacity fade; 400 to 1100 ms transform | linear fade; cubic-bezier(.215, .61, .355, 1) and cubic-bezier(.19, 1, .22, 1) transform |
| Pressing carousel arrows | Values carousel panels | Panels move to the next or previous principle | not recorded | not recorded |
| Selecting a control | Model colour swatches, plan toggle, customisation chips | Selected state shows; placeholder label may swap | not recorded | not recorded |
| Pressing the toggle | Interior and kitchen panel | Placeholder label and copy swap between living and kitchen | not recorded | not recorded |
| Page load or scroll | Hero, introduction, comparison, wellness, night-sky, partners, founder and footer content | No entrance reveal recorded beyond the header fade; content rests readable | not recorded | not recorded |

Inspection-only measured values, recorded in the stylesheet but not separately observed as motion on elements this page builds, and therefore not to be built as timed behaviour: arrow-button icons sliding over 850 ms with the same custom easing as the navigation underline, and a small tooltip tag label ticking over 4000 ms linear and infinite. These values are documented here for honesty; the visible page must not depend on them, and no tooltip ticker is built.

## Responsive

Rendered capture measured the page at about 16394 px tall at 1440 by 900 and about 13647 px at 390 by 844; intermediate widths were not separately rendered, so the build uses a simple, honest stacking layout between the captured sizes. On desktop the page is a full-width single column with wide side margins, a viewport-height hero, paired summer and winter panels, large model panels with control rows beneath the imagery, a side-by-side comparison, and a multi-column footer. At phone width the header condenses to the wordmark, the language toggle and the register-interest button, with section links wrapping beneath or dropping away rather than crowding; headlines step down in size while keeping their light weight; the seasonal panels, model panels, comparison columns, partner wordmarks and footer columns stack in reading order; control rows wrap so swatches, chips and toggles stay comfortably tappable; accordion rows keep their plus icon at the right edge; and form fields become a single column. Body text keeps its comfortable reading size at every width, placeholder panels keep their labels legible, and nothing depends on hover to be understood. Intermediate widths follow the same stacking rules fluidly; do not invent additional layouts, sidebars or multi-column grids beyond the pairings described.

## What does not exist

- No consent or cookie banner of any kind, and no promotional modal, popup or chat widget anywhere on the page.
- No working configurator: selections never recalculate a price, validate a combination or get remembered.
- No working forms: the newsletter prompt and interest form submit nothing, validate nothing and store nothing.
- No checkout, booking calendar, account area, search or second page; navigation is in-page anchors only.
- No embedded photography, video, audio, maps or social feeds; every image is a labelled placeholder panel.
- No live prices, finance calculator, currency conversion or availability checker; every figure is static fictional text.
- No auto-advancing carousel, parallax, marquee, count-up statistics or looping animation of any kind.
- No real brand, model, partner, founder, place, price or address anywhere; every identity is fictional and every address ends in .example.

## Build

Build one self-contained page with no external resources: no webfonts, no images, no audio, no video, no iframes and no network calls. Photography, plans, portraits and partner marks are labelled placeholder panels in the sand, soft beige or warm paper tones, with dark placeholder grounds for the hero and night-sky sections described in words. The header fades in over the measured 350 ms, navigation underlines grow over 500 ms with their 200 ms colour companion, call-to-action buttons shift over 300 ms, and accordion plus icons rotate over 500 ms; everything else rests settled or changes plainly, because its timing was not recorded. Accordions, toggles, swatches, chips and carousel arrows may show plain selected or open states but never submit, price, store or send anything. All links point to in-page anchors or .example addresses. Keep every headline, figure, answer and paragraph readable with scripting disabled and under reduced motion; motion is an enhancement layered over a complete static page, never a gate in front of the content.

## Verify

Check the finished page against this specification point by point. Confirm the sections appear in order — header, hero, introduction, summer and winter, the two models with their controls, comparison, recharge and wellness, reasons accordion, interior and kitchen toggle, values carousel, night sky, partners, deck upgrade, simpler way, newsletter prompt, questions accordion, founder biography, interest form and footer. Confirm the palette uses only the seven measured hex values, with white, black and photographic tones carried by words and opacity mixes. Confirm the motion table timings exactly: header fade 350 ms linear; navigation underline 500 ms with its custom easing and 200 ms colour change; call-to-action shift 300 ms linear; accordion plus rotation 500 ms with its custom easing; and scroll reveals at the rendered 350 ms fade and 400 to 1100 ms transform timings, carousel movement, configurator selections, toggle swaps and accordion content changing plainly with no invented duration. Confirm reduced motion settles the header, icons and panels at once, and that the page stacks readably at phone width without claiming unverified breakpoints. Finally, confirm no consent banner, no promotional modal, no working form or configurator, no embedded media and no real identity appears anywhere on the page.
