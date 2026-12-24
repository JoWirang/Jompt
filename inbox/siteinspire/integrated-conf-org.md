---
title: Blushslant Biennial — A Conference That Leans Sideways
sourceUrl: https://integratedconf.org/
siteType: Art, Culture & Media
author: agot
tags: biennial conference, skewed typography, pink and black, sliding sections, speaker index
---

# Blushslant Biennial — A Conference That Leans Sideways

## Role

You are a senior front-end developer building the single-page site of a biennial art and design conference with a deliberately unruly graphic identity: enormous condensed capitals sheared sideways, a flat blush pink field, black ink, photocopy grain, and whole sections that slide in from the right like posters being slapped over one another. You work in semantic HTML, modern CSS, and small vanilla JavaScript state machines. You treat every millisecond, easing curve, hex value, skew angle, and breakpoint in this specification as a requirement, and you never add a section, speaker, price, partner, or claim that the specification does not describe.

## Goal

Build one self-contained page for Blushslant Biennial, a fictional three-day international conference on art, design, performance, and radical imagination. The page is not a scrolling brochure but a stack of full-screen sections: an intro slab that must be clicked to enter, a home section, an essay section, a speaker index with dozens of names and overlay biographies, a two-day programme schedule with overlay detail panels, an information section, a tickets section, an exhibitions section, and a partners section. Every section carries the same skewed navigation. Moving between sections slides the incoming section in from the right over one second while the outgoing section waits beneath. A subscribe control opens a newsletter overlay whose form rises from the bottom. On narrow screens a fixed menu button opens a full-screen menu that slides in the same way.

All names, speakers, talks, dates, venues, partners, and copy in this specification are fictional placeholders invented for this build. Every portrait and photograph is a labelled placeholder box; do not hotlink, embed, or reproduce any real photograph, logo, artwork, or grain texture file. The photocopy grain is drawn with CSS gradients and an inline SVG noise filter, never loaded.

## Rules

- One self-contained page: a single HTML document with embedded CSS in the head and embedded JavaScript at the end of the body. No build step, no framework, no external font file, no external image, and no network request of any kind.
- Fictional identity only. The brand is Blushslant Biennial. Never write any real conference, school, venue, city institution, speaker, artist, or partner name anywhere in the visible page, in class names, in comments, or in placeholder labels.
- Media are placeholders: every portrait and photograph area is a labelled box with a dashed inner border and a short caption such as "Placeholder: speaker portrait". The hover thumbnail that follows the pointer over the speaker index is one such labelled box, reused for every name.
- Icons are inline SVG drawn by hand or plain text labels; the identity prefers words such as MENU and CLOSE over pictograms. No icon font and no icon library.
- Motion must follow the motion table in section 8A exactly: trigger, element and property, from and to values, duration, delay and stagger in milliseconds, easing, scroll behaviour, library choice with a free alternative, and a reduced-motion fallback for every row.
- Accessibility is part of the design: a skip link, visible focus rings, aria-expanded on the menu and subscribe controls, Escape closes overlays and the mobile menu, focus returns to the invoking control, and a prefers-reduced-motion block that replaces section slides with instant swaps and stills the skewed hover.
- Forms are inert demonstrations. The newsletter form accepts text and shows a thank-you line locally; nothing is sent anywhere. Ticket rows are text with an inert apply link; there is no checkout and no amount of money is ever shown with a currency symbol.
- Keep the page honest about scope: no account area, no live stream, no archive of past editions beyond one inert link, and no search.

# Replica Specification

## §1 Palette and type

The palette is two colours and their tints. Use these exact values and no others.

- Blush pink field: #f896a7. The same pink at half strength for overlay washes: rgba(248, 150, 167, 0.5). Ink black: #000000. Paper white for placeholder grounds and overlay panels: #ffffff. That is the entire palette; there is no grey text, no accent blue, and no gradient except the grain and the placeholder hatch.

Sections alternate pink ground with black type and white ground with black type, and the navigation words are always black. The intro slab is pink. The home, essay, information, and partners sections are white with pink headline blocks. Speakers, programme, tickets, and exhibitions sit on pink. Overlay biography and schedule panels are white with a pink header band. The newsletter overlay wash is the half-strength pink over the current section, and its form panel is white.

Typography uses two system stacks because the page must be self-contained. Display and navigation use a condensed bold stack: "Arial Narrow", "Helvetica Neue Condensed", Impact, sans-serif, weight 700, uppercase, letter-spacing minus 0.2vw at large sizes and minus 2px at the 30px step, line-height 0.8em for navigation words and 0.6em for the tightest headline lines. The navigation and headline size is 4.3vw on screens at or above 768px and 30px below that, so words scale with the viewport like a poster. Section headlines use the same stack at 4.3vw, and a smaller display step of 2.8vw and 3vw appears for sub-headlines and schedule day titles. Body copy uses a humanist sans stack: "Helvetica Neue", Arial, sans-serif, 19px, line-height 1.45, with first-line indentation of 2em for essay paragraphs after the first, in the manner of a printed journal. Schedule times and ticket names use the condensed stack at 23px and 30px. Small print is 19px; nothing on the page is smaller than 16px except placeholder captions at 12px mono.

The signature gesture is skew. Navigation words rest sheared at skew minus 35 degrees with transform origin at 50 percent 100 percent, and on hover or when active they flip to skew 35 degrees, so each word leans the other way like a falling domino caught mid-tip. Headline lines alternate: the first line of a two-line headline shears one way, the second line shears back, using inline-block spans. A scattering of individual letters inside headlines, roughly one letter in twenty chosen at random on load, is wrapped and lifted slightly with a raised baseline, giving the type a hand-pasted, uneven feel; implement this by wrapping random letters in spans with a small negative translateY, never by changing the words themselves.

Layout is a loose column grid: content columns of roughly one third and one sixth of the width, with offsets, so text blocks sit off-centre and headlines overrun their columns. Side padding is 2.66vw. The grain layer is a fixed, pointer-transparent overlay across the whole viewport at the highest stacking level below the mobile menu, drawn from layered repeating gradients at low opacity, and its pattern variant cycles through five states, advancing by one on every section change, so the photocopy texture is never quite the same twice. Below 768px the grain is hidden.

## §2 Intro slab

On wide screens the first thing shown is the intro section, a full-viewport pink slab. At its centre, stacked in enormous condensed capitals at 4.3vw with alternating skew, are the words "BLUSHSLANT", "BIENNIAL", and beneath them in smaller display type "RADICAL IMAGINATION" split across two lines leaning opposite ways. A line of 19px body copy near the bottom reads "A three-day conference on art, design and the uses of imagination. Click anywhere to enter." The whole slab is one button in behaviour: activating anywhere on it slides the home section in over the slab using the section transition in row 1 of the motion table. On screens at or below 768px the intro is skipped entirely and the home section is shown first. If the address fragment names a section, that section is shown first instead of the intro, and if it names an overlay, the overlay state is applied on load.

## §3 Shared navigation

Every section carries the same navigation block near its top: two columns of skewed words. The left column holds the wordmark stack, "Blushslant" over the edition year, then "Radical" over "Imagination" as a link to the essay section. The right column lists, in order, Partners, Speakers, Programme, Info, Tickets, Exhibitions, then three social words, Photo Feed, Social Feed, and Short Feed, then Subscribe. Each word is a block link whose inner span carries the skew: resting at skew minus 35 degrees, flipping to skew 35 degrees on hover and for the active section, over 100ms with the house curve cubic-bezier(0.25, 0.46, 0.45, 0.94). The word for the current section stays flipped. Subscribe does not change section; it toggles the newsletter overlay. Social words are inert fragment links. The navigation is repeated inside each section rather than fixed, so it slides with its section; only the mobile menu button is fixed.

## §4 Home section

The home section opens with the shared navigation, then a poster block: four lines of condensed capitals at 4.3vw, alternating skew, reading "BIENNIAL", "INTERNATIONAL", "ART AND DESIGN", "CONFERENCE", followed by a date block in the same type, "12-13-14" over "NOVEMBER", and a venue block naming the invented hall, "The Paper Hall" over "Harbour City". Beneath, two columns of 19px body copy introduce the fictional conference: the first paragraph names the invented organising schools and cultural partners in general terms, and the second describes the theme, inviting artists, designers, performers, and scientists to treat imagination as a working method rather than a decoration. A third short paragraph notes that workshops run on the first day and the conference proper on the second and third. Keep the copy invented, warm, and slightly unruly in tone, and keep every institution generic: "the harbour school of arts", "the city conservatoire", "the paper hall".

## §5 Essay section

The essay section, reached through the Radical Imagination navigation words, is a long-form text page on white. Its headline is the single word "Essay" in skewed display type. The body is six to eight paragraphs of invented essay copy at 19px with indented paragraph openings, arguing that imagining otherwise is a civic skill: open with a counterfactual about a different election and a different skyline, move through the claim that the conference wants neither dreamers nor influencers, quote an invented pair of scholars on shared landscapes of possibility, and close on the idea that the future must be felt before it can be built. Attribute the quotation to two invented names and an invented year. No real philosopher, politician, artist, or book is named anywhere in the essay.

## §6 Speakers section and biography overlays

The speakers section sits on pink and lists the speakers as a dense index of names in condensed capitals at 4.3vw, each name a link whose span flips skew on hover over 100ms, exactly like the navigation. Invent forty speaker names in a mixed international register, for example "Mara Venn", "Theo Lindqvist", "Ana Ruiz", "June Okafor", "Piotr Hale", "Sana Iqbal", "Ruth Adler", "Emil Costa", "Noor Haddad", and "Felix Brandt", continuing in the same pattern to forty. Names wrap as a continuous typographic field rather than a table, separated by spaces, so the index reads as a poster. As the pointer moves over the index, a single labelled portrait placeholder box, 180px by 240px, follows the pointer at its exact position with no easing and no lag smoothing, appearing only while the pointer is over a name and vanishing when it leaves the index; this is row 5 of the motion table. On touch devices the thumbnail never appears.

Activating a name slides in that speaker biography overlay from the right over 1000ms, using the same section transition. The overlay is a white panel carrying the shared navigation in compact form, a close word at the top right, the speaker name in skewed display type, a portrait placeholder, and two paragraphs of invented biography plus a mono line naming their invented practice and city. Closing returns to the speakers section with the reverse slide. Build the overlay as one reusable panel whose content is filled from a data list, rather than forty separate panels, but keep the slide behaviour identical. A speaker overlay remembers that its close target is the speakers section, and a programme overlay remembers the programme section, so closing always lands back where the visitor came from.

## §7 Programme section and schedule overlays

The programme section sits on pink. A headline row lists the formats in skewed capitals: Keynote Lectures, Workshops and Masterclasses, Video Screenings and Performances, Short Lectures and Performances, Interventions, Discussion Groups, Speakers Corner, and Hosts. Beneath, a schedule index groups entries by day and room with invented headings such as "Wednesday 13, Blue Hall", "Thursday 14, Blue Hall", "Wednesday 13, Speakers Corner", "Thursday 14, Music Studio", "Wednesday 13, Interventions", and "Thursday 14, Discussion". Each entry is a row with a mono time, a talk title in condensed type, and the speaker name; invent at least twenty-four entries across the groups, with times on the hour and half hour between 09:30 and 18:00. Activating an entry slides in a detail overlay from the right over 1000ms with the talk title, speaker, room, time, and two invented paragraphs of description, plus a close word returning to the programme. Entry titles flip skew on hover over 100ms like every other word-link on the page.

## §8 Info, tickets, exhibitions, and partners

The information section is white with skewed headline blocks for Venue, Food, Organisation, Archive, Press, and Contact, each followed by a short invented paragraph: the paper hall and its tram stop, lunch and coffee arrangements, the organising team in generic terms, an inert archive link, a press contact line using an address at the blushslant.example domain written mid-sentence, and a contact paragraph. The tickets section is pink and lists four ticket rows, each with a condensed ticket name, a one-line description of what it includes, and an inert apply link; describe relative levels in words only, such as "full three days", "single day", "workshop day", and "student rate", with no currency symbol and no amount anywhere. The exhibitions section is pink, listing six invented exhibition titles with venue lines and opening times in the same index style as the speakers. The partners section is white, listing invented partner names as skewed word-links in a field, grouped under three small headlines: Organised By, With Support From, and Media Partners. No logos appear; partner names are type only.

## §9 Newsletter overlay and mobile menu

The subscribe word in any navigation opens the newsletter overlay: a fixed wash of rgba(248, 150, 167, 0.5) fades in over 500ms while the white form panel rises from below the viewport edge to its resting position, its bottom offset animating over the same 500ms with the house curve. The panel carries a skewed headline "Subscribe", one line of copy promising programme announcements, an email field, and a submit word-button. Submitting shows a thank-you line locally and clears the field. Activating the wash outside the panel, pressing Escape, or activating subscribe again closes the overlay with the reverse motion. On screens at or below 768px a fixed MENU word at the top right, skewed like the navigation, opens the mobile menu: a full-screen pink panel whose inner menu translates in from the right over 1000ms with the house curve, listing the same destinations in large skewed type with a CLOSE word. Choosing a destination starts the section slide and closes the menu, which is removed after a 1000ms timeout matching its slide. The mobile menu button is hidden above 768px, and the grain layer is hidden at or below 768px.

## §8A Motion Table

Evidence note: durations and easings below were measured in the served stylesheet and scripts and confirmed in a rendered browser capture. A first rendered pass with no interaction recorded zero animation events, because this page is still until touched; an interaction pass that clicked the intro, then the Speakers, Programme, Info, and Home navigation words, then Subscribe, recorded eight genuine events: five section slides at 1000ms, one navigation word flip at 100ms, and the newsletter wash and form at 500ms each, all with cubic-bezier(0.25, 0.46, 0.45, 0.94). That single house curve governs every transition on the page. No reduced-motion rules were present in the measured stylesheet, so the reduced-motion column is a required addition for this build. Trust order for every row: rendered capture first, then stylesheet measurement, then script literal.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Navigation word, intro slab click, speaker name, or schedule entry | Incoming section or overlay transform | Translate3d 100vw, 0, 0 to translate3d 0, 0, 0, fixed above outgoing section, then settled as the resting section | 1000ms, with class changes at 50ms and clean-up at 1050ms, no stagger | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Window scrolls to the incoming section top at clean-up; body carries a moving state during the slide | Vanilla class state machine with CSS transition; free alternative identical, no library needed | Instant section swap, no slide |
| 2 | Hover or active state | Navigation, speaker, entry, and partner word span transform | Skew minus 35deg to skew 35deg, origin 50 percent 100 percent | 100ms, delay 0 | cubic-bezier(0.25, 0.46, 0.45, 0.94) | None | CSS transition; free alternative identical | Word stays at resting skew, colour or underline marks hover instead |
| 3 | Subscribe activation | Newsletter overlay wash opacity | Opacity 0 to 1, reverse on close | 500ms, delay 0 | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Overlay fixed, page behind does not scroll | CSS transition; free alternative identical | Instant appearance |
| 4 | Subscribe activation | Newsletter form panel bottom offset | Below viewport edge to resting offset, reverse on close | 500ms, delay 0, simultaneous with row 3 | cubic-bezier(0.25, 0.46, 0.45, 0.94) | None | CSS transition; free alternative identical | Panel appears in place |
| 5 | Pointer move over speaker index | Hover portrait placeholder top and left | Follows pointer coordinates exactly, visible only over a name | 0ms, no easing, no lag, updated per pointer event | None, direct positioning | Placeholder is fixed to the viewport, unaffected by scroll | Vanilla pointer handler; free alternative identical | Thumbnail disabled |
| 6 | Mobile menu button at or below 768px | Mobile menu inner panel transform | TranslateX 100 percent to 0, reverse on close, removed after 1000ms timeout | 1000ms, delay 0 | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Menu fixed full-screen, page behind does not scroll | Vanilla class toggle with CSS transition; free alternative identical | Instant appearance |
| 7 | Every section change | Grain layer pattern variant | Variant advances by one through five states, wrapping to the first | Instant swap at slide start, no fade | None | Fixed overlay, pointer-transparent | CSS gradient variants cycled by script; free alternative is an inline SVG noise filter with five seeds | Single static variant, or grain removed |
| 8 | Page load | Random lifted letters in headlines | About one letter in twenty wrapped and raised by a small negative translateY | Instant on load, no animation | None | None | Vanilla script wrapping letters; free alternative identical | Letters left in place, no wrapping |

Rows 1 to 4 were confirmed in the rendered interaction capture with the exact durations and curve above. Row 5 comes from the script pointer handler, which sets top and left directly from the event coordinates with no transition. Row 6 comes from the stylesheet declaration for the mobile menu and the 1000ms removal timeout in the script. Rows 7 and 8 come from the script: a counter advancing on each transition and a random letter-wrapping pass over headlines. A guard flag prevents a second section transition from starting while one is running, and activating the word for the section already at rest does nothing.

## Responsive

One main breakpoint governs the page: 768px. At or above 768px, navigation and headline type is 4.3vw, the intro slab is shown first, the grain layer is visible, columns use the loose offset grid, and the speaker hover thumbnail is active for fine pointers. Below 768px, display type steps to a fixed 30px, the intro is skipped and home shows first, the grain is hidden, the fixed MENU word appears, columns stack to full width with 2.66vw side padding, and schedule rows wrap time above title. A further step at 1920px caps the largest type growth so headlines do not overrun ultra-wide screens, and a 1024px step tightens column offsets on small laptops. A rendered mobile pass at 390px wide showed no horizontal overflow, headline type at 30px, and a very tall document behind the section stack; preserve the no-overflow behaviour even though only one section is at rest at a time. The skewed words must never cause horizontal scrolling: clip overflow on the page root and give headline spans room to lean.

## What does not exist

- No scrolling one-page brochure layout; sections replace one another by sliding, and only one section is at rest at a time.
- No hero photograph, video, canvas scene, or WebGL anywhere; the poster type is the hero.
- No ticket checkout, basket, or payment surface, and no prices with currency symbols or amounts.
- No speaker search, filtering, or timetable builder; the indexes are static fields of words.
- No live stream, recordings player, or past-edition archive beyond one inert link.
- No partner or sponsor logos; partners are names in type only.
- No dark mode, theme switcher, or language switcher.
- No cookie banner was measured; do not add one.
- Biography and schedule overlays are the only detail views; there are no separate pages.

## Build

Build one self-contained HTML file with embedded CSS and JavaScript. Structure the body as a grain layer, a fixed mobile menu button and panel, a newsletter overlay, and a stack of section elements for intro, home, essay, speakers, programme, info, tickets, exhibitions, and partners, each containing its own copy of the shared navigation, plus one reusable biography overlay and one reusable schedule overlay. Write the JavaScript as a small state machine: a transition guard, a function that marks the outgoing section as moving, the incoming section as incoming and moving, swaps classes at 50ms, and cleans up at 1050ms while scrolling to the incoming top and advancing the grain variant; a random letter-lifting pass over headlines; a pointer handler for the speaker thumbnail; newsletter and mobile menu toggles with Escape handling; and fragment handling on load so a named section or overlay opens first. Keep the house curve in one custom property and reference it in every transition.

## Verify

- On a wide screen the pink intro slab shows first and clicking anywhere slides home in from the right over 1000ms with cubic-bezier(0.25, 0.46, 0.45, 0.94); below 768px home shows first with no intro.
- Every section carries the skewed navigation; words rest at skew minus 35 degrees and flip to skew 35 degrees over 100ms on hover and for the active section.
- Speakers, Programme, Info, Tickets, Exhibitions, Partners, and Essay each slide in over 1000ms, a second activation during a slide is ignored, and activating the current section word does nothing.
- Forty speaker names form a typographic field on pink; the portrait placeholder follows the pointer exactly over names, and a name opens a biography overlay sliding in over 1000ms whose close returns to speakers.
- Programme groups at least twenty-four entries by day and room; an entry opens a detail overlay whose close returns to programme.
- Subscribe fades the half-pink wash in over 500ms while the form rises over 500ms; wash click, Escape, and subscribe again all close it, and submitting shows a local thank-you.
- At 390px wide there is no horizontal overflow, display type is 30px, grain is hidden, and the fixed MENU word opens a full-screen menu sliding in over 1000ms.
- The grain variant changes on every section change through five states, and about one headline letter in twenty sits slightly raised.
- No real conference, school, venue, speaker, partner, or media name appears anywhere; the press address uses the blushslant.example domain written mid-sentence so the domain is never sentence-final, and no currency symbol or ticket amount appears.
