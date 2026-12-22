---
title: Lumenpetal
sourceUrl: https://tryocmaker.com/
siteType: SaaS
author: tole
tags: ai, character-design, illustration, gallery, creator-tools
---

# Lumenpetal — AI Character Design Studio

## Role

You are a front-end builder recreating a single long-form marketing homepage for a fictional AI character-design product called Lumenpetal. Build one polished, self-contained page that a visitor can read top to bottom, with working in-page interactions (menus, tabs, accordions, rails, and hover states) but no real account system, no real image generation, and no external services. Every person, product name, world, price, quote, and piece of copy in this specification is invented for the build; use the fictional wording given here or close paraphrases of it, and do not substitute any real brand, franchise, character, or company name anywhere in the page.

## Goal

The page should convince a hobbyist illustrator, roleplayer, comic author, or small game team that they can design an original character from a written description or a reference image, restyle that character across several illustration styles, and reuse the result as an avatar, a character sheet, a full-body design, or a comic panel. The visual argument is made mostly with imagery: a hero flanked by two endlessly scrolling portrait galleries, style cards, before-and-after comparisons, a large tool directory, a swipeable row of fictional worlds, a community gallery, testimonials, and a detailed FAQ. The single conversion action repeated throughout is a violet pill button inviting the visitor to create an image or a video; secondary actions are quieter outline pills. The overall feeling is soft, rounded, lavender-tinted, and friendly rather than dark or technical, even though the product is an AI tool. Density is high — this is a directory-style homepage with well over a hundred links — yet generous white space, large corner radii, and a strict violet-and-lilac palette keep it calm.

## Rules

- One page only. Navigation items may open dropdown panels or scroll to sections; they must not load other pages.
- No real generation, uploads, payments, sign-in, or network calls. Buttons that imply those actions are visual affordances; where a click needs feedback, show a small inline note such as a fictional credit balance.
- All artwork is represented by labelled placeholder boxes with soft gradient fills and a short caption describing the intended illustration. Never hotlink or embed external imagery.
- Contact details, if shown, use the fictional domain lumenpetal.example and addresses such as hello@lumenpetal.example. No other domains appear in visible copy.
- Do not include any cookie, consent, or privacy banner, modal, or dismiss control of any kind.
- Motion must follow the measured timings in §8A exactly where a duration is given. Where the table says "not recorded", use a restrained default of your choosing and do not present it as measured.
- Keep text legible at 390px wide: no horizontal page scroll, tap targets at least 44px tall, and the header collapses to a menu button.
- Respect reduced-motion preferences by pausing the scrolling galleries and removing hover lifts.

# Replica Specification

## §1 Palette and type

The palette is a violet family on near-white lilac grounds. Use at most these seven measured colours, and no others as flat fills:

- Primary violet `#8067dc` — main buttons, active states, links, icon accents, and the strongest graphic moments.
- Deep violet `#6d58bf` — button hover depth, pressed states, and darker gradient stops.
- Ink plum `#2d2448` — headings and primary body text; a very dark desaturated violet rather than pure black.
- Lilac wash `#eee8ff` — section bands, chip backgrounds, card tints, and placeholder gradient starts.
- Pale ground `#f8f5ff` — the page background tint and alternating section ground.
- Blush pink `#ffdce7` — the single warm accent, reserved for small highlights, hearts, badges, and one end of hero gradients.
- White `#fff` — card surfaces, header background, and text on violet.

Gradients move between the lilac wash, the primary violet, and occasionally the blush pink; they are soft and low-contrast, never neon. Shadows are diffuse, plum-tinted, and shallow: cards rest almost flat and lift only slightly on hover. Borders are hairlines in the lilac family.

Typography is a clean humanist sans-serif throughout — rounded enough to feel friendly, neutral enough for dense directory lists. Headings are semibold to bold, tightly leaded, in ink plum, with the hero headline the largest element on the page (roughly two-and-a-half to three times body size on desktop, scaling down fluidly on mobile). Body copy sits around 15–16px with comfortable line height; directory and footer links drop to 13–14px; eyebrow labels, counters, and badge text go down to 11–12px, often semibold and sometimes letter-spaced. Numbers such as the "01 / 04" counters use the same sans, not a mono face. No serif, display, or handwritten face appears anywhere; character comes from colour, radius, and imagery rather than type.

Corner radii are large and consistent: cards and image tiles use roughly 22–28px, feature panels up to about 32px, buttons and chips are full pills, and small controls sit near 10–16px. Nothing on the page has sharp square corners except full-bleed section bands.

## Header and navigation

A slim white header, about 56px tall, sticks to the top with a hairline lilac bottom border. On the left sits the Lumenpetal wordmark beside a small rounded-square logo placeholder in violet gradient. Centre-left navigation holds four items: Home, Explore, Character Studio, and grouped menus labelled Image, Video, and Animation, followed by Pricing and Blog. Each grouped menu is a disclosure: a label with a small chevron that rotates when open, revealing a white dropdown panel of icon-plus-label rows, each row pairing a tiny line icon, a tool name, and on some rows a one-line description. The Image menu lists fictional tools such as Image Studio, Image Editor, Image to Image, and Text to Image; the Video menu lists Image Animation and Image to Video; the Animation menu lists a longer set including Animated Portrait, Animated Video, Manga Studio, Comic Studio, Avatar Studio, and Furry Art Studio. On the right are a language selector showing "English" with a chevron, and a solid violet pill Login button. On mobile the centre navigation disappears behind a menu button at the right; opening it reveals a full-width white panel with the same items stacked as 44px rows, the language selector and Login button below them. Dropdown rows highlight with a lilac wash on hover; the chevron rotation and row colour changes use the 160ms ease timing in §8A.

## Hero

The hero sits on the pale ground with a soft radial lilac glow behind the headline. Centred text block: a large bold headline reading "An AI Character Studio for Your Original Cast", a two-line supporting sentence explaining that the visitor describes a character, picks a style, and gets a unique design in minutes with no drawing skill needed, and a pair of pill buttons — a solid violet "Create Image" and an outline "Create Video" with a small play icon. Below the buttons, a quiet line of reassurance copy mentions free starter credits. The hero's visual weight comes from two horizontal portrait galleries stacked beneath the text, described next; the headline area itself carries no illustration, so the type and the moving galleries do all the work. Keep the headline measure narrow (roughly eighteen characters per line at desktop size) so it breaks into three balanced lines.

## Scrolling portrait galleries

Immediately under the hero buttons are two full-bleed rows of portrait cards. Each card is a tall rounded rectangle (about 230×300px on desktop, 270×340px at larger widths) with a 28px radius, filled with a labelled placeholder describing a fictional character portrait — for example "silver-haired starship navigator, teal uniform", "fox-eared alchemist with brass goggles", "moonlit knight in a violet cloak" — and a small name caption chip overlaid at the bottom-left of each card. The top row drifts steadily in one direction and the bottom row in the opposite direction; both loop seamlessly by duplicating their card set, translating by half the track width over 55000ms with linear easing, infinitely. Cards are separated by a 16px gap, and the rows bleed off both viewport edges with a soft fade mask at each side. Hovering a row does not need to pause it; if you add a pause, keep it subtle and honour reduced-motion by stopping both rows entirely. On mobile only one row is guaranteed visible in the initial viewport, but both rows should still exist and scroll; card size shrinks proportionally while keeping the same aspect ratio. Invent at least ten distinct fictional portraits per row before duplication, with varied hair colours, outfits, and settings so the loop is not obvious.

## Style picker section

A white section headed "One Character, Many Styles to Explore" with a supporting line about finding a look that matches a personality. Five style cards sit in a row on desktop (wrapping to a two-column grid, then one column, on smaller screens): Animated Portrait, Furry Portrait, Fantasy Portrait, Cartoon Portrait, and Chibi Portrait. Each card is a lilac-washed rounded panel with a tall placeholder image at the top, the style name in semibold ink plum, and a one-line invitation such as "Design your own animal-inspired character" for the furry card or "Create cute, mini characters" for the chibi card. Cards lift a few pixels and deepen their shadow on hover using the 200ms timing in §8A. The whole card is one link target with a visible focus ring.

## Detail-by-detail section

On the pale ground, a heading "Create Your Own Character, Detail by Detail" introduces three numbered or icon-led feature blocks arranged as alternating rows or a three-column grid: "Create from Text or Image" (start from a prompt or a reference picture), "Customise Your Character" (describe hairstyles, outfits, and accessories), and "Explore Variations" (poses, outfits, expressions, and scenes). Each block pairs a wide placeholder panel showing a fictional character at successive refinement stages with a short paragraph. Beneath the three blocks, two small text links point to related fictional tools, styled as violet semibold links with arrow icons. Keep the paragraphs to two sentences each; this section explains the workflow, it does not sell.

## Uses section

A white section headed "What Can You Create with Your Character?" with a supporting line about giving a character a place in a project. Four large cards in a two-by-two grid (one column on mobile), each with a counter eyebrow reading "01 / 04" through "04 / 04", a title, one sentence, and a wide placeholder image: Profile Picture ("Create expressive avatars for your profiles"), Character Sheet ("Explore poses, expressions, and details"), Full-Body Design ("Design your character from head to toe"), and Comic and Stories ("Bring your characters and stories to life"). The counters are small, semibold, and violet; the cards use the largest radii on the page and a lilac wash background so the placeholder imagery sits inside a tinted frame.

## Reimagine section

On the pale ground, a heading "Reimagine Photos and Drawings with AI" introduces three stacked feature rows, each with text on one side and a before-and-after comparison on the other: "See Your Photos as Animated Artwork", "Give Your Photos a Hand-Drawn Look", and "Bring Black-and-White Line Art into Colour". Each comparison shows two placeholder panels side by side labelled "Before" and "After" in small pill chips, the before panel muted and grey-lilac, the after panel saturated violet and blush. A draggable divider is welcome but not required; if omitted, the two panels sit adjacent with a narrow gap and a small circular handle graphic between them to imply the comparison. Alternate the text side per row on desktop; stack text above imagery on mobile. Below the rows, three pill tabs or links name the three transformations.

## Tool directory section

A white section headed "Explore More AI Creation Tools" with two filter tabs, "Animation" and "Image and Video", each showing a count. Below is a dense grid of tool cards — at least sixteen — each a white rounded card with a hairline lilac border, a small violet icon in a lilac rounded square, a tool name, a one-line description, and on featured cards a "Start Now" violet link. Fictional tools include Animated Portrait Studio, Animated Video Studio, Streamer Avatar Studio, Manga Studio, Comic Studio, Doll Studio, Photo to Animation, Image Studio, Animation Studio, Image Editor, Image to Image, Text to Image, Coat of Arms Studio, Image to Video, Dance Studio, and Image Extender. Switching tabs filters the grid with a gentle opacity change; cards that remain keep their positions where possible. Card borders deepen toward violet and the background warms almost imperceptibly on hover, using the 160–200ms timings in §8A. This is the densest section on the page; keep descriptions to a single short line so the grid stays scannable.

## Fictional worlds rail

On the pale ground, a heading "Find a Character Studio for Your Favourite World", a supporting line about browsing studios inspired by invented story worlds, a "View All" link at the right, and a hint reading "Swipe to explore". Below is a horizontally scrollable rail of world cards, each a rounded placeholder panel with a world name overlaid: Starfall Academy, Clockwork Harbor, Emberfall Kingdom, Paper Moon Circus, Velvet Reef, Thornwood Court, Neon Lantern District, and at least eight more invented worlds. The rail scrolls natively with momentum, hides its scrollbar, and snaps gently; arrow buttons at the rail's edge are optional. Every world is fictional — no real franchise, series, or game name appears. Cards are portrait-oriented and noticeably smaller than the hero gallery cards.

## Community gallery

A white section headed "Discover What the Community Is Creating" with a supporting line about shared artwork and remixing, a filter chip row (All, Images, and a few style chips), and a masonry-style grid of at least twelve placeholder artworks of varying heights, each with a small author handle chip such as "@petal.and.ink" and a heart count. A centred outline pill "View More" button sits below the grid; clicking it may append a second set of placeholder tiles with a brief fade. Tiles zoom their placeholder fill very slightly on hover (a scale near 1.05) with the 500ms timing noted in §8A, clipped by the tile's radius.

## Testimonials

On the pale ground, a heading "Hear from the Creator Community" above a grid of eight quote cards. Each card is white, rounded, and contains a two-to-four-sentence quote, then an initials avatar disc in lilac with violet initials, a fictional name, and the role line "Lumenpetal creator". Invented voices include a hobbyist who revived a character designed years ago, an indie game developer prototyping cast concepts for a team, a roleplayer whose portrait finally matches a backstory, a comic author who settled a character's look after testing outfits, and a small team that resolved a disagreement about a villain's design. Keep quotes specific and modest; no star ratings, logos, or superlatives. Cards are equal height per row on desktop and stack on mobile.

## FAQ

A white section headed "Your Character Studio Questions, Answered" containing seven disclosure rows separated by hairlines. Each row is a semibold question with a chevron that rotates 180 degrees when open, revealing a two-to-four-sentence answer. Questions cover: what a character studio is; what it can create (avatars, portraits, full-body designs, outfit and scene variations, with prompt tips for framing); how to design a character without drawing skill (describe in everyday words, refine one detail at a time); whether it works for animated-style characters (clean linework, cel shading, expressive eyes, watercolour colour); whether reference images can guide a design (keep the face and hair, change the outfit); whether it is free (starter credits, visible credit cost before generating, packs and subscriptions on a pricing page); and whether a character stays identical across images (reuse a reference, keep model and style, repeat signature features). Only one answer needs to be open at a time, though allowing several open is acceptable. Height and opacity animate together; the exact duration for this accordion was not recorded, so choose a calm value near the other UI timings.

## Final call to action

A full-width violet panel with large radius, inset from the page edges on desktop, containing a centred white headline "Design the Character You Have Been Imagining", a supporting line about starting from one detail — a hairstyle, an outfit, a world — and a white pill button with violet text reading "Create My Character". A soft blush radial glow decorates one corner. The button lifts slightly on hover.

## Footer

A white footer with the Lumenpetal wordmark and a one-line description on the left, then four link columns: Popular Studios (eight fictional world studios), Image Tools (ten fictional tools), Animation Tools (four fictional tools), and Company (Blog, About, Contact, Terms of Service, Privacy Policy, Refund and Cancellation Policy, Content and Acceptable Use Policy), plus a small Apps column naming two fictional sister products. Below the columns, a legal line with a fictional copyright notice and operator name, the contact address hello@lumenpetal.example, and finally a muted row of small directory-badge placeholders — plain rounded rectangles labelled with invented directory names such as "Featured on Tool Garden" — rendered in greyscale lilac so they read as badges without borrowing any real directory's identity. Footer links are 13–14px, ink plum at rest, violet on hover with the 150ms colour timing in §8A.

## §8A Motion Table

Trust order used for this table: rendered capture first, then measured stylesheet values, then script literals, then visual impression. Anything not observed is marked "not recorded" and must not be presented as measured. Consent, loader, spinner, skeleton, and zero-duration no-op artifacts are excluded from every count below.

| Trigger | Element | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- |
| Page load, continuous | Top portrait gallery track | Translates left by half its width, seamless loop | 55000ms | linear | Rendered, both viewports |
| Page load, continuous | Bottom portrait gallery track | Translates right from negative half-width to zero, seamless loop | 55000ms | linear | Rendered on desktop; not recorded on mobile |
| Hover / focus | Header navigation labels and dropdown rows | Background colour and text colour shift to lilac/violet | 160ms | ease | Rendered, both viewports |
| Hover | Navigation chevron icons | Rotation toward open state | 160ms | ease | Rendered on desktop |
| Hover | Primary and outline pill buttons | Background deepens, slight upward lift | 160ms | ease | Rendered on desktop; stylesheet agrees |
| Hover | Tool directory cards | Border colour and background shift | 200ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered on desktop |
| Hover | Gradient-accent elements | Gradient stop colours shift | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered on desktop |
| Hover | Footer and inline text links | Text colour shifts to violet | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | Stylesheet and script literal |
| Hover | Community gallery tiles | Placeholder fill scales toward 1.05 | 500ms | not recorded | Script literal |
| Hover | Cards generally | Shadow deepens with transform | 220ms | not recorded | Stylesheet |
| Hover | Style cards and feature panels | Transform and opacity settle | 400ms | not recorded | Stylesheet |
| Click | FAQ disclosure rows | Answer height and opacity expand; chevron rotates 180 degrees | not recorded | not recorded | Observed structure; timing not captured |
| Click | Tool directory filter tabs | Grid contents filter with opacity change | 300ms | not recorded | Script literal |
| Scroll | Section entrances | Fade or rise on entering viewport | not recorded | not recorded | Not observed; do not invent |
| Load | Hero headline and buttons | Entrance animation | not recorded | not recorded | Not observed; keep static or subtle |

Additional measured stylesheet values available if needed: small control transitions at 180ms, 240ms, 250ms, 260ms, and 280ms for border, translate, width, and transform changes; a 100ms opacity step paired with 200ms background steps on compact controls. Easing vocabulary across the stylesheet is dominated by linear (for the galleries) and ease (for interface hovers), with ease-out, ease-in-out, and the standard cubic-bezier(0.4, 0, 0.2, 1) curve for card and link states. No bounce, spring, or overshoot easing was measured anywhere; keep all motion smooth and understated. The galleries are the only infinite animations on the page.

## Responsive

Two viewports were captured and both rendered the full page: desktop at 1440×900 with a page height near 11007px, and mobile at 390×844 with a page height near 10860px. On desktop the header shows full navigation, style cards form a single row of five, uses form a two-by-two grid, and both gallery rows animate. On mobile the header collapses to a menu button, grids stack to one or two columns, the worlds rail remains swipeable, and only the top gallery row's animation was confirmed in capture — the second row exists in markup but its motion on small screens is not recorded, so either animate it identically or leave it static; do not claim either behaviour was measured. Stylesheet breakpoints cluster near 600px, 640px, 767–768px, 850px, 1023–1024px, and 1100px, with larger refinements near 1200px and 1600px; choose breakpoints in that spirit: stack the hero buttons full-width under about 600px, collapse navigation under about 1024px, and widen content margins above about 1200px. The page must never scroll horizontally; the galleries and worlds rail are the only elements allowed to overflow, and both are clipped or internally scrollable. Type scales fluidly between the two captured sizes rather than jumping at a single breakpoint.

## What does not exist

- No cookie, consent, or privacy banner, dialog, or dismiss button.
- No real image generation, prompt box wired to a model, upload control, or credit purchase flow; any such affordance is a visual placeholder with fictional feedback.
- No working sign-in, account menu, profile, or saved-character library.
- No pricing table on this page; pricing is a navigation label only.
- No blog index, article pages, or individual tool pages; the homepage is the entire build.
- No real franchise, series, game, or celebrity names, and no real directory badges or third-party logos.
- No dark mode toggle, theme switcher, or language switcher that changes copy; the language selector is a labelled control only.
- No chat widget, support bubble, newsletter form, or social feed embed.
- No video playback; video tools are described with placeholder panels and play icons only.

## Build

Build a single self-contained page with semantic landmarks: header, main with one section per heading above, and footer. Use disclosure semantics for the header menus and FAQ so keyboard users can open them, visible focus rings in primary violet, and alt-style captions on every placeholder box. Implement the two gallery rows as duplicated tracks translating by half their width over 55000ms linear infinite, with edge fade masks and a reduced-motion rule that stops them. Implement the worlds rail as a native horizontal scroller with snap points and hidden scrollbar. Implement the tool directory tabs as a real filter over the card grid. Keep all colours within the seven-colour palette in §1, all radii in the 10–32px family with pill buttons, and all copy fictional as specified. The page should feel complete with scripting disabled except for menus, tabs, and accordions, which degrade to visible content.

## Verify

- Header, hero, both gallery rows, style cards, workflow, uses, reimagine rows, tool directory, worlds rail, community gallery, testimonials, FAQ, final call to action, and footer all render in order at 1440px and 390px widths with no horizontal page scroll.
- Gallery rows loop seamlessly with no visible jump, move in opposite directions, and stop under reduced-motion.
- Header menus, mobile menu, tool tabs, and FAQ rows open and close by mouse, touch, and keyboard, with chevrons rotating and focus visible.
- Hover timings match §8A where durations are given: 160ms ease for navigation and buttons, 150–200ms for links and directory cards, 500ms for community tile zoom.
- Only the seven palette colours appear as flat fills; placeholder boxes are labelled; no external imagery, fonts, or scripts are loaded.
- No real brand, franchise, person, or directory name appears anywhere; contact details use the fictional example domain; no consent banner exists.
- Text remains legible and tap targets remain at least 44px tall on the 390px layout.
