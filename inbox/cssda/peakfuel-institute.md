---
title: Peakform Institute — Hydration and Sport Science
sourceUrl: https://www.gssilatam.org/
siteType: Education
author: agot
tags: education, sport science, hydration, dark editorial, certifications
---

# Peakform Institute — Hydration and Sport Science

## Role

You are a front-end developer rebuilding a single institute homepage as a faithful static replica from this specification alone. You do not redesign, improve, modernise, or add anything that is not described here. Every brand, programme name, article title, person, place, and line of copy in this prompt is a fictional stand-in written in English for the replica; no foreign-language copy is quoted. Media are labelled placeholder boxes, never real photographs, logos, covers, or hotlinked assets. Motion is built only where the motion table gives a rendered or measured value; everything else renders settled and inert. Evidence note, stated honestly: no live interactive browser session was available while this specification was prepared, and the rendered capture that succeeded ran at a phone-width viewport after desktop-width attempts returned empty responses, so desktop-only states are labelled as measured from served code rather than observed, and nothing untriggered is presented as seen.

## Goal

Rebuild the Peakform Institute homepage: a dark, editorial education page for a fictional sport-science institute, opening with a full-height hero of floating media cards and a huge condensed headline about certifying with hydration experts, followed by a category index for a research exchange, two continuing-education programme cards, four research category panels, a certification banner, featured reading with a long article excerpt, video and playlist prompts, a certifications gallery, webinar promotion, an educational-materials band, a research article list, an industry-studies band, a newsletter and account panel, and a dense dark footer with search and sign-in overlays described as settled panels. The page should feel like a serious institute crossed with a bold sports poster: near-black ground, white condensed display type, deep green accents, long-form reading excerpts, and slow, weighty motion.

## Rules

- Build only what this prompt describes. Do not add a working account system, enrolment, payment, search index, video player, audio player, or newsletter submission.
- All names are fictional: the institute is Peakform Institute, its journal is the Peakform Exchange, and every article, programme, and category title below is invented for the replica. Never name a real institute, drinks brand, company, university, or publication.
- All copy is English stand-in copy. Do not quote or imitate foreign-language wording from any source.
- Amounts, dates, and reading times may appear as plain numbers and words; no amount carries a symbol or a code, and the preferred build shows no prices at all.
- Emails and links use a reserved example domain only, written mid-sentence, for example write to hello@peakform.example for course guidance, and never as a real destination.
- Use only the hex colours listed in section 1 for structural elements. Placeholder artwork may use flat tints from that same palette.
- Describe type by character only: a tall condensed display sans for headlines and a clean grotesque sans for body copy. Never load a named font file in the build.
- Every image, cover, portrait, logo, and icon is a labelled placeholder box with descriptive text inside it.
- Motion follows section 8A exactly, including its source labels. The floating hero cards, the masked headline reveal, and the slow one-second transitions are the signature movements; do not add faster or bouncier effects.
- Respect reduced-motion preferences using the fallbacks in the table. The served stylesheets contained no reduced-motion block, so each fallback is a replica safety rule.
- Overlays for search and sign-in are described as settled panels; if built, they open and close without submitting anything.

# Replica Specification

## §1 Palette and type

### Palette

Measured structural colours, each written with its hash mark:

- Institute black #000000 — page ground, hero, footer, modal cards, and the loading veil.
- Panel near-black #101010 — input fills and raised dark panels.
- Hairline charcoal #202020 — input borders and quiet dividers on black.
- Border charcoal #303030 — the thick ring around the circular header badge and stronger panel edges.
- Deep grey #232323 and soft black-grey #1E1E1E — secondary panel fills.
- Mid grey #606060 — dark button borders and disabled tones.
- Silver text grey #C0C0C0 — body copy on black, modal subtitles, and checkbox borders.
- Muted grey #A0A0A0 — captions, secondary links, and quiet labels.
- Pale button label #E0E0E0 and light grey wash #F0F0F0 — light labels and the rare light section ground.
- Pure white #FFFFFF — display headlines, modal descriptions, and text on green.
- Institute green #00703C — the deep green of the custom cursor disc, dot markers, and primary accents, converted from the measured red-green-blue triplet.
- Bright signal green #00D305 — a sparing electric accent for small live markers.
- Error red #D30004 — form error text and outlines only.

The overall feeling is a black editorial stage: white condensed headlines, silver body copy, deep green punctuation, and placeholder artwork panels in charcoal and green tints. Light sections, where they occur, invert to the pale grey wash with black type rather than introducing new colours. No gradients are needed for structural elements.

### Type

- Display headlines: a tall, condensed, heavy sans, almost always all capitals, tight leading, very large. The hero headline is the largest text on the page; at phone width it still measures about 56px, and section headlines step down from there while staying poster-sized.
- Body copy: a clean grotesque sans at 16px to 18px, silver on black, with long article excerpts set at a comfortable reading measure and generous line height.
- Labels, kickers, and buttons: the grotesque sans at about 16px, uppercase, medium weight, often paired with a small arrow placeholder and a duplicated label that rolls on hover in the source; the replica may keep a single label if the roll is not built, and must say so.
- Reading-time and category meta lines: small uppercase grotesque, muted grey, with a green dot marker before selected items.
- Numerals in counters and reading times use the grotesque sans; no tabular figure requirement is specified.

### Shape and spacing

- Cards and image panels use a 12px to 16px radius; buttons and inputs use an 8px radius; the header badge and cursor disc are fully round.
- The layout grid uses a wide side margin on desktop, about 56 units in the measured variable system, collapsing to about 16px on phones, with a 20-unit gutter between twelve columns.
- Sections are tall and separated by large black gaps; the full page is very long, measured near 12826px tall at phone width in rendered capture.
- Placeholder media cards in the hero float at varied sizes and depths over the black ground, each labelled with the scene it stands for.

## §2 Top navigation

A fixed-feeling dark navigation bar sits over the hero, black or transparent over black, with white and silver text.

- Left: the wordmark placeholder "Peakform Institute" in condensed display type, with a small circular badge placeholder beside it.
- Centre or right, in order: "Peakform Exchange", "Continuing Education", "Research", "Educational Material", and "About the Institute".
- Far right: a "Sign in" button and a search placeholder icon button.
- A secondary strip or dropdown for continuing education lists "Certifications" and "Webinars and Podcast" with a "More about continuing education" link; the exchange dropdown lists the four research categories from section 4 with a "More about the Peakform Exchange" link. Dropdown behaviour was measured in code rather than triggered in capture, so build them as plain stacked link lists revealed on hover or focus, or omit the reveal and show the links in the footer only, noting the choice.
- The navigation logo shrinks and the bar condenses after the hero, driven by scroll position in the source scripts; the replica may keep the bar static at its settled size, because the exact condensed dimensions were not captured.
- A skip link reading "Skip to main content" is the first focusable element.

## §3 Hero

The hero fills the first viewport on black, layered with floating placeholder media cards that drift slowly, as recorded in the motion table.

- Kicker or eyebrow: "Continuing education" in small uppercase silver.
- Main headline, stacked in condensed capitals: "Get certified with the hydration experts". Lines reveal through masks on load in the source; the replica builds the settled headline unless the masked reveal from the table is implemented.
- Supporting line: "Committed to helping athletes optimise health and performance through research and education in hydration and nutrition science."
- A pill or rounded button reading "See more" with an arrow placeholder, white text, and a green dot marker.
- Floating cards: at least six placeholder panels of varied sizes labelled with scenes such as "Athlete drinking during training placeholder", "Laboratory testing placeholder", "Marathon finish placeholder", "Team huddle placeholder", and "Nutrition preparation placeholder", each drifting on its own slow levitation cycle.
- A circular badge placeholder near the headline, ringed in border charcoal #303030, labelled "Institute badge placeholder".
- The hero bottom edge leads into the category index without a hard divider; the black ground continues.

## §4 Research exchange category index

A black section introducing the journal with the heading "Peakform Exchange" and four category rows or cards. Each entry has a title in condensed capitals, a one-line description in silver, and an "Explore category" link with an arrow placeholder:

1. "Athlete science, health and wellbeing" — "Applied research on the whole athlete: mental health, biological adaptation, rest, and quality of life in sport."
2. "Smart hydration" — "Scientific research on hydration, electrolyte balance, and thermal control for physical, cognitive, and muscular function."
3. "Nutrition for sport performance" — "Evidence-based nutrition strategies to optimise energy, improve performance, and speed athlete recovery."
4. "Evidence-based supplementation" — "Articles and research on the safe use, dosing, and real effectiveness of supplements for athletic performance."

Rows are separated by hairline charcoal dividers, and hovering a row shifts its arrow and brightens its title over the slow one-second transition in the table.

## §5 Continuing education programmes

Two large programme cards on black or charcoal panels, each with a placeholder image area, a title, a description, and a call to action:

1. "Certifications" — "A continuing-education initiative contributing to the training and academic updating of nutrition and exercise-science professionals." Button: "Get certified".
2. "Webinars and Podcast" — "Lectures on current topics in sport nutrition and sport science by institute advisers and invited experts. Watch the on-demand replays." Button: "Add value".

Above or beside the cards, a banner repeats the hero promise in condensed capitals, "Get certified with the hydration experts", with the supporting commitment line and a "See more" button. A second statement band reads "The sport behind the sport" as a kicker and "We train professionals and the future of sport" as the headline, followed by the certifications description again and a "See certifications" button. These repetitions are part of the observed page rhythm; keep them rather than deduplicating.

## §6 Featured reading

A section headed "Featured content" with a category kicker "Athlete science, health and wellbeing", a reading-time line "5 min read", and a featured article card:

- Title: "Exchange notes 148: Why vitamin D matters for athletes" — a fictional stand-in title in the same format.
- Excerpt, several sentences of invented English summary: athletes training in warm conditions sweat heavily depending on metabolic intensity and environmental heat load; drinking freely is often not enough to replace sweat losses, so body-water deficits accumulate; a deficit beyond two percent of body mass is defined as low hydration; the excerpt continues in the same measured, academic tone for roughly eight to ten sentences, ending with a note that performance falls further as skin temperature rises. Write the excerpt as original stand-in prose, not a translation of any real article.
- A placeholder cover panel labelled "Featured article cover placeholder".

Below the featured card, two media prompts sit side by side:

- "Videos you may like" with a button reading "Go to the video channel", pointing to a reserved example address written mid-sentence in the build notes, never to a real platform.
- "Listen to our playlist" with a button reading "Go to the audio channel", handled the same way.

No embedded player is built; both prompts are labelled panels with inert buttons.

## §7 Certifications gallery and webinars

A section headed "Certifications" with the line "Take part in our available certifications" and a "Get certified" button. A gallery of certification cards follows, each with a placeholder image, a reading-time or duration line, a title, and a short description. Include at least these fictional stand-ins:

1. "158 min read — W17. Running for everyone" — "Updated guidance on adjusting training for women runners across the menstrual cycle, staying injury-free, and stepping up to trail or triathlon running."
2. "Sport nutrition — 5 min read — Fluid and carbohydrate delivery during intermittent cycling" — a long invented study-summary excerpt describing thirteen trained men completing four intermittent cycling sessions in the heat, comparing water with carbohydrate drinks, and reporting faster time-trial performance with carbohydrate. Write it as original stand-in prose with plausible but fictional detail, clearly a replica excerpt rather than a real study report.

A webinar band follows with the headline "Raise your knowledge to the next level", the line "Quality content from industry experts", and a "See webinars" button, repeated once as a paired panel, then the video and playlist prompts from section 6 repeated. Keep the repetition; it is part of the page structure.

## §8 Education, materials, and research list

Three stacked bands:

1. Continuing education band: kicker "Continuing education", headline "Train with our experts", line "Welcome to the educational programmes of the Peakform Institute, aimed at sport-science professionals", then the certifications and webinars cards from section 5 in compact form.
2. Educational material band: kicker "Educational material", headline "Add value", line "Educational materials on sport nutrition and hydration topics for teachers to use in university courses", button "Tools".
3. Research exchange band: kicker "Peakform Exchange", headline "Research on hydration, nutrition, and supplementation for sport performance", line "Review the latest research by world-renowned researchers and professionals", button "See more articles", then three article cards with reading times and fictional titles:
   - "5 min read — Exchange notes 234: A sweat patch and its app for personalised hydration", with an invented excerpt about measuring local sweat rate and chloride concentration in the field without laboratory tools.
   - "Carbohydrate intake and skill execution in football", with a one-line invented summary about dosing and timing for endurance athletes.
   - "5 min read — Exchange notes 239: Current approaches to identifying and treating iron deficiency in athletes", with an invented excerpt about causes, three stages of deficiency, and oral versus intravenous treatment.

An industry band follows: kicker "Research", headline "The latest studies across different industries", and a "See more" button, over a wide placeholder banner labelled "Investigation banner placeholder".

## §9 Newsletter, account, and footer

A closing conversion area on black:

- Kicker "Stay updated", headline "Raise your knowledge", line "Subscribe to our newsletter and receive news, new certifications, and more", an email input placeholder, a "Register" button, and a consent line "By registering I accept the terms and conditions" with a checkbox placeholder.
- Beside it, an account panel: "Create an account", "Raise your knowledge", "Create an account and stay current with the latest news and certifications that help expand your knowledge", and a "Sign in" button with the line "New here? Register".
- A mission block: "Our mission" and the commitment line from the hero, repeated.
- Footer link columns: the exchange categories, "Continuing education", "Certifications", "Webinars and Podcast", "Educational material", "About the Institute", "Sign in", and a generic partner label written as "Partner site" rather than any real brand address.
- Legal line: "All rights reserved, copyright 2024 Peakform Institute", with "Privacy policy", "Terms and conditions", and a "Back to top" button.
- A "Most viewed" rail lists three fictional article titles in the exchange-notes format, and a search overlay panel shows the heading "Results" with the empty state "No results" when opened without a query.
- Sign-in and password-recovery overlays are described as settled modal cards: "Sign in", "Sign in to your account", "Recover", "Recover your password", an email field, a "Recover password" button, "Back to sign in", "Forgot your password", and "New here? Register". They submit nothing.

## §8A Motion Table

Source labels use this trust order: rendered capture first, then measured served code, then script literals. Rendered capture at phone width recorded 33 animation events: thirty slow levitation cycles on floating hero media, one masked headline transition, one opacity fade, and one consent-widget width transition that is excluded from the genuine count as a third-party artefact, leaving 32 genuine events. Desktop-width capture attempts returned empty responses, so desktop behaviour below is measured from served code and scripts. No video element was present in the served markup, although a custom-video stylesheet and script exist for other pages; no source maps were present. The served stylesheets contained no reduced-motion block, so every fallback is a replica safety rule.

| # | Animation | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced-motion fallback | Source |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Hero card levitation | Load, continuous | Floating hero media cards: transform | Gentle vertical drift up and back, each card on its own cycle | Base cycle 15000ms recorded six times; rendered variants ranged from about 15680ms to about 34382ms with delays from about 24ms to about 185ms, because script randomises each card; no fixed stagger is claimed | Linear | None; drifts in place while the hero is visible | Script-applied CSS animation; free alternative is a CSS keyframe drift with per-card duration variables | Cards rest settled with no drift | Rendered capture |
| 2 | Masked headline reveal | Load | Headline line masks: transform | Mask shifted down by its full height to settled position | 2000ms, delay from a per-line variable in code and 150ms in the script sequence, stagger 100ms between lines | cubic-bezier(0.6, 0.14, 0, 1) in code; the script sequence uses an exponential ease-out for the same reveal | None; load only | Animation library tween plus CSS mask transition; free alternative is the Web Animations API | Headline shown settled immediately | Rendered capture and script literals |
| 3 | Headline text rise | Load | Headline line text inside masks: transform | Text shifted down 110 percent to settled position | 1500ms, delay 150ms, stagger 100ms | Exponential ease-out | None | Animation library tween; free alternative is the Web Animations API | Text shown settled | Script literals |
| 4 | Hero logo and button entrance | Load | Hero badge and call-to-action button: transform and opacity | Shifted down 200px, scaled to 0.2, opacity 0, to settled, scale 1, opacity 1 | 1500ms, delay 0ms for the badge and 400ms for the button, no stagger | Exponential ease-out | None | Animation library tween; free alternative is CSS keyframes | Shown settled at full opacity | Script literals |
| 5 | Description line reveal | Load | Hero supporting lines, masks and text: transform | Masks from full-height shift, text from 110 percent shift, to settled | Masks 2000ms, text 1500ms, delay 400ms, stagger 100ms | Exponential ease-out | None | Animation library tween; free alternative is the Web Animations API | Shown settled | Script literals |
| 6 | Hero cards exit on button press | Click on the hero button | Floating hero media container: transform | Settled position to shifted up by its full height, then reset after scrolling to the next section | 1500ms, delay 0ms, no stagger | Exponential ease-in | Hands over to a smooth scroll to the section below the hero | Animation library tween plus smooth-scroll helper; free alternative is native smooth scrolling | Jump to the next section with no card exit | Script literals, not triggered in capture |
| 7 | Slow interface transitions | Hover, focus, and state change | Navigation items, buttons, card images, icons, links, and modal cards: transform, opacity, colour, and border | Resting state to hover or open state, including image scale and arrow shift | 1000ms for most elements, 1500ms for the navigation logo, 500ms for the loading veil and body opacity, 600ms for the underline sweep; delay 0ms unless stated | cubic-bezier(0.19, 1, 0.22, 1) as the house curve; underline uses cubic-bezier(0.6, 0.14, 0, 1) in one rule and cubic-bezier(0, 0.51, 0, 1) in another | Navigation condensation follows scroll position | Plain CSS transitions with house-curve variables; no library needed | Instant state changes | Measured served code, with the 500ms opacity fade also in rendered capture |
| 8 | Circular badge and cursor motion | Hover and pointer move | Header badge background disc, blurred badge shapes, and custom cursor disc: transform | Resting disc to expanded or following position; one blurred shape delays by 200ms | 2000ms for badge shapes, 1000ms for the cursor disc, delay 0ms or 200ms as stated | House curve cubic-bezier(0.19, 1, 0.22, 1) | None | CSS transitions; free alternative is pointer-tracked transforms in vanilla script | No cursor disc; badge static | Measured served code |
| 9 | Rotating badge path | Continuous | A path inside the header badge: rotation | Full turn, repeating | 5000ms, delay 0ms, infinite | Linear | None | CSS keyframes; no library needed | Static path | Measured served code |
| 10 | Blinking menu icon | Continuous | Menu card icon: opacity | Visible to dim and back | 750ms, delay 0ms, infinite | Default ease | None | CSS keyframes; no library needed | Steady icon | Measured served code |
| 11 | Modal and video-cover fades | Open, close, and hover | Modal card opacity and transform, modal image background size, video cover opacity | Hidden or resting state to shown state; modal image slowly zooms by background size | 1000ms for card and cover, 2500ms for the modal image zoom, delay 0ms | House curve for card and cover; default ease for the image zoom | None; overlays are fixed | CSS transitions; free alternative is the Web Animations API | Instant show and hide, no zoom | Measured served code, not triggered in capture |
| 12 | Date-picker fade | Open | Calendar popover: opacity and vertical shift | Faded and raised to settled | 300ms, delay 0ms | cubic-bezier(0.23, 1, 0.32, 1) | None | Library stylesheet; free alternative is a small CSS keyframe block | Instant popover | Measured served code |

Honest limits: the levitation timings are deliberately irregular in the source, so the replica should randomise each card within the recorded range rather than synchronising them. The masked reveal was captured once at 2000ms; the fuller entrance sequence comes from script literals and is labelled as such. Scroll-triggered reveals beyond the navigation condensation were not isolated in capture, so none are specified beyond the transitions above.

## Responsive

- Breakpoints measured in served code: 540px, 580px, 581px, 650px, 740px, 741px, 800px, 920px, 933px, 970px, 1024px, 1180px, and 1280px, with 580px, 740px, and 1024px the most used. Treat 1024px as the desktop threshold, 740px as the tablet threshold, and 580px as the phone threshold.
- Desktop, above 1024px: wide 56-unit side margins, twelve-column grid, hero cards spread across the full width, programme and category cards in multi-column rows, footer in several columns.
- Tablet, between 740px and 1024px: margins narrow, cards wrap two across, the hero headline stays condensed and large, floating cards reduce in count or size.
- Phone, below 580px: about 16px side margins, single column, navigation behind a menu button, hero headline about 56px, page height near 12826px in rendered capture with the floating cards still drifting. Desktop-width rendered capture failed with empty responses, so desktop proportions above are measured from code and should be checked visually in the build rather than treated as observed.
- The newsletter and account panels stack on phones; modal cards take ninety percent of the width with the side image hidden or moved above the form.

## What does not exist

- No real account, sign-in, registration, enrolment, certification purchase, or newsletter submission exists in the replica; every form is inert.
- No real institute, brand, company, university, publication, or platform name appears anywhere, and no foreign-language copy is quoted.
- No embedded video or audio player exists; media prompts are labelled panels with inert buttons, matching the served markup, which contained no video element.
- No prices or amounts with symbols or codes appear.
- No cookie or consent banner is built; a third-party consent widget transition seen in capture is excluded as an artefact, not part of the design.
- No chat assistant, avatar widget, or custom cursor is required; the cursor disc motion is recorded in the table but may be omitted, with the omission noted.
- No search results are generated; the search overlay shows only its empty state.
- No external images, fonts, scripts, or stylesheets are loaded; the replica is self-contained.

## Build

- Build one self-contained page with inline styles and a small inline script for the levitation randomisation, the masked headline reveal if implemented, and overlay open and close states.
- Use semantic landmarks: header, main, one section per numbered part, and footer, with the skip link first.
- Placeholder boxes carry visible descriptive labels so a reviewer can see exactly what each box stands for; article excerpts are real text, not placeholders, because reading is the content.
- Buttons, links, and form fields are real focusable elements with visible focus styles using the institute green outline.
- Colour contrast: white and silver text on black and charcoal; black text only on the pale grey wash and green accents where contrast holds.
- Keep the fictional English copy exactly as written in this prompt; do not substitute real programme or article wording.
- Randomise levitation durations within the recorded range per card, and pause the drift when the hero leaves the viewport.

## Verify

- [ ] The title and every brand mention read Peakform Institute or Peakform Exchange; no real institute, brand, company, or platform name appears.
- [ ] The header source address is the only real address in the file, and the contact address uses the reserved example domain mid-sentence.
- [ ] All copy is English stand-in copy with no quoted foreign-language wording.
- [ ] Every structural colour matches a hex value in section 1, written with its hash mark.
- [ ] No amount carries a symbol or a code.
- [ ] The motion table keeps its source labels, the levitation range and masked reveal match the recorded values, and the excluded consent artefact is not built.
- [ ] Reduced-motion fallbacks from the table are implemented.
- [ ] Phone width shows the single-column layout with the headline near 56px and no horizontal overflow.
- [ ] All media are labelled placeholder boxes and nothing external is loaded.
- [ ] The file is fully in English and the fictional copy is unchanged.
