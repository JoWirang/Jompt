---
title: Cogniform
sourceUrl: https://shapeofintelligence.com/
siteType: Education
author: agot
tags: interactive exhibition, history of computing, sculpture, timeline, education
---

# Cogniform

## Role

You are a senior front-end engineer and interaction designer building a long-form interactive exhibition page. You work from measured evidence only: every duration, delay and easing below is labelled with its source, and anything that was not observed is written as not recorded rather than invented. You reproduce layout, rhythm and behaviour closely while every name, person, work, place and line of copy is fictional, apart from generic historical period labels and well-known technical vocabulary such as transformer and attention.

## Goal

Build the homepage of Cogniform, a fictional interactive exhibition about the history of machine intelligence, told as eight chapters from 1936 to an open future. The page is a single very long scroll: a giant two-line headline overlaid by a silver-blue abstract sculpture the visitor can reshape, an introduction, then eight chapter sections, each pairing a short argument with a small hands-on experiment, and a closing invitation with three onward links. Linked index pages for reading, a timeline, sources and an about page reuse the same chrome. There is no shop, no pricing, no account and no contact form; the experience is reading, scrolling and touching the experiments. The sculpture is still until touched, which is a deliberate part of the design and must be preserved.

## Rules

- One homepage with exactly one h1, plus linked Read, Timeline, Sources and About index pages that reuse the same header and footer. Each linked page carries its own single h1.
- All names, people, works, institutions and copy are fictional, exactly as written in this specification. Do not name real researchers, real papers, real companies or real models.
- Every sculpture, scene image and canvas is a labelled placeholder panel with a descriptive caption, for example a pale panel labelled "Placeholder: silver-blue leaf sculpture, rules pose". Never hotlink imagery and never draw a recognisable person.
- No prices, no currency amounts, no cart, no checkout, no sign-in, no cookie banner, no email address, no telephone number, no postal address and no social links anywhere on the site.
- Motion must match the measured values in the motion table. Where a row says not recorded, build the state change without inventing a timing and note the gap in a code comment.
- A Motion on and off toggle in the chrome and the operating system reduced-motion setting both disable the animations listed in the motion table. The toggle state and the chosen sculpture pose survive a reload; experiment states reset on reload.
- Experiments are operable by keyboard, expose pressed states on toggle buttons, and announce result text politely to assistive technology.
- Keep the reading column narrow and calm: this is an exhibition text first and an interface second.

# Replica Specification

## §1 Palette and type

Measured palette, taken from the served stylesheets as named custom properties. Paper white #f2f4f1 is the main light ground. Carbon #202623 is the main ink and the dark section ground. Night #090e13 is the deepest ground behind the hero sculpture and footer. Secondary ink #5a625e carries captions and metadata. Silver #b8c4c5 is the sculpture metal and hairline colour on dark ground. Electric blue #234ae8 is the primary accent for links, active states and the sculpture shadow tint. Coral #c44d40 with its darker ink variant #a83a2e marks warnings, turning points and one chapter accent. Deep green #406b5b marks a second chapter accent and correct or settled states. Hairlines are carbon at about 16 percent opacity on paper and paper white at about 16 percent opacity on carbon. Do not introduce additional hues.

Type pairs a neutral grotesque sans for headlines and body with a matching mono for labels, dates and data. Use free equivalents in the spirit of Inter for the sans and IBM Plex Mono or JetBrains Mono for the mono. The hero h1 is enormous: clamp from 88px to 230px at about 14vw, weight 500, line height near 0.95, set across two lines with the small word "of" raised and reduced between the two large words. At a 390px-wide viewport the rendered h1 measures 36px, so add a small-screen override that brings the headline down rather than letting it overflow; the rendered capture confirms no horizontal overflow at 390px. Chapter h2 headings use clamp from 42px to 90px. Statement lines use clamp from 27px to 54px. Body text is 18px to 20px with line height 1.6 in a measure of about 68 characters. Mono labels are 11px to 13px, uppercase, letter spacing about 0.14em, often pairing a chapter number with a date range such as "01 / 08" and "1936 to 1956".

Layout is a wide shell with generous margins: content max width about 1600px, side gutters 40px on desktop and 20px on mobile, and chapter sections separated by hairlines with 120px to 180px of vertical padding. Experiment panels sit in bordered frames with 4px to 8px corner radius, much squarer than typical product cards, keeping the archival mood. Buttons are rectangular or lightly rounded pills with 1px borders, mono uppercase labels and clear pressed states filled in carbon or blue.

## §2 Chrome, header and footer

A slim fixed header carries the wordmark "Cogniform" at the left and navigation at the right: Read, Timeline, Sources, About. A thin progress hairline under the header grows in width as the visitor moves through chapters, transitioning width over 120ms linear. A chapter indicator reading "Chapters 01 / 08" updates as sections pass; its label colour transitions over 200ms with cubic-bezier(.22,1,.36,1), and rendered capture shows twenty such label colour transitions during one full scroll, one per chapter boundary and state change. Clicking the chapter indicator opens a dialog listing all eight chapters; choosing one closes the dialog and scrolls to that chapter. A Motion toggle labelled "Motion on" or "Motion off" and a Sound toggle labelled "Sound off" sit in the chrome; the sound control exists but its behaviour was not tested and no audio may autoplay, so in the replica it toggles its label only and plays nothing. A small wave icon beside the motion toggle pulses while motion is pressed on, as measured in the motion table. Menu preview images fade and drift when the navigation menu is open, over 600ms and 1000ms respectively.

The footer has four columns with mono headings. Exhibition: Read the exhibition, Explore the timeline, Sources and method, About. Made by: the fictional maker Rhea Velmont, linked to a fictional personal address written as rhea-velmont.example in the link target only. Reviewed: a cutoff date, a reviewed date and a short build code, all fictional. Data: three text links labelled "events data, open licence", "llms summary" and "machine access". There is no copyright line anywhere in the footer; do not add one.

## §3 Hero and sculpture

The hero fills the first viewport on the night ground. Eyebrow lines read "A changing history of machine intelligence." and "1936 to now", with a third line "And what comes after." The h1 reads "The Form of Thought" across two lines, "The Form" then "Thought", with "of" small and raised between them, overlaid by the sculpture placeholder: a silver-blue construction of many thin leaves, captioned "Placeholder: leaf sculpture, one hundred and twelve leaves, silver and blue". The sculpture does not move on its own; a two-second pixel comparison in live testing measured zero change while motion was on, and rendered capture recorded no sculpture animation events during load and scroll. Preserve that stillness.

Below the headline, a control group labelled "Change the shape of an idea" offers three pose buttons: Rules, Learning and Context. Pressing one changes the sculpture pose and its caption: Rules gives "A structure prescribed in advance.", Learning gives "A structure changed by experience." and Context gives "A structure changed by its surroundings." The canvas and its still fallback crossfade opacity over 700ms with easing not recorded. A range slider labelled "Reshape the sculpture" sits beside the pose buttons; dragging it morphs between poses, and its thumb shadow transitions over 150ms with easing not recorded. The exact morph timing while dragging was not measured, so map slider position directly to pose blend without adding easing. A pull hint near the bottom fades opacity over 300ms and moves transform over 400ms, easing not recorded, inviting the visitor to scroll. Two closing lines read "Every generation imagines intelligence in its own image." and "This is how the shape changed.", followed by a Begin the story button with a circular arrow; on hover the arrow circle changes background and colour over 350ms and translates over 600ms with cubic-bezier(.22,1,.36,1). Clicking Begin scrolls to the introduction. There is no intro overlay and reload does not replay any entrance; the page restores scroll position, keeps the motion toggle state and keeps the chosen pose.

## §4 Introduction

A paper-white section opens with the mono label "An exhibition by Rhea Velmont" and three large statement lines revealed in sequence: "First, we tried to write the rules." then "Then, we let the examples speak." then "And the question changed shape." Below, a heading "Eight chapters in the history of an idea." with the line "Enter at the beginning. Follow what changes." and a button "Enter chapter one" that scrolls to the first chapter. A small note gives a reading time of ten to twelve minutes. Scene artwork beside the statements crossfades opacity over 1500ms with easing not recorded when the active statement changes.

## §5 Chapter one, the question, 1936 to 1956

Mono label "01 / 08" with the date range. The h2 asks "Can a machine think?" A subhead reads "A question of perspective". The experiment is an anamorphic sculpture placeholder: from one viewpoint the scattered slices resolve into a word, from another they fragment. Buttons "Change perspective" and "Resolve the word" drive a slider; pressing Change perspective moves the slider to about 0.58 and fragments the word, and Resolve returns it to 0. The sculpture image and canvas crossfade opacity over 500ms with easing not recorded. Captions read "Same object." and "A different reading." with the line "An anamorphic sculpture. An open question." Body copy argues that defining intelligence was part of the problem from the beginning. Three archive moment cards close the chapter, dated 1943, 1950 and 1956, each with a fictional title and one-line summary, linking to timeline entries.

## §6 Chapter two, the rules, 1956 to 1974

The h2 reads "The rules." with the question "How far could explicitly programmed reasoning take us?" The experiment, labelled "Try the rules", shows six written rules and seven junction specimens: simple shapes such as a square, a triangle and a ring. Clicking a specimen runs the rules and reports which rule fires; choosing the square reports "Rule 4 fires, yes" with the explanation "Rule 4 fires, four sides, sharp corners, square". Specimen and rule colours and borders transition over 150ms with cubic-bezier(.25,1,.5,1), the specimen icon moves transform over 450ms with cubic-bezier(.22,1,.36,1), and the selected shape enters with a 600ms cubic-bezier(.22,1,.36,1) entrance animation. An "Add a rule" button exists; its behaviour was not tested, so in the replica it appends a blank editable rule row without claiming any measured timing. The chapter closes with the line "Explicit instructions achieve impressive results and stay brittle."

## §7 Chapter three, the promise, 1973 to 1993

The h2 reads "The promise." with the question "Why did expectations repeatedly outrun results?" A chart-like panel plots two fictional lines, progress and investment, rising and falling out of step across the period, drawn as labelled placeholder artwork with a caption. The closing line reads "Progress and investment did not move together." No dedicated experiment timing was measured for this chapter beyond the generic link and label transitions, so chart drawing, if animated at all, must be marked not recorded in code comments and must respect the motion toggle.

## §8 Chapter four, the examples, 1986 to 2011

The h2 reads "The examples." with the question "What changed when machines learned from data?" The experiment, labelled "Teach the machine", shows a small classifier panel with example chips and a button "Run 50 steps". Pressing it runs fifty training steps and reports "Ran 50 steps, 50 so far. Training accuracy 100 percent." with a status line "50 steps, training 100 percent". Chip borders transition over 200ms with cubic-bezier(.22,1,.36,1). An "Add the held-out set" button exists and was not tested; in the replica it reveals a second set of chips and a short note that accuracy on unseen examples is the real test, with timing not recorded. The chapter closes with "Learning depends on examples, objectives and model capacity."

## §9 Chapter five, the scale, 2012 to 2016

The h2 reads "The scale." with the question "What became possible when methods, computing and datasets converged?" Two statement panels read "One unit becomes a system." and "An impossible archive.", each with a labelled placeholder scene. The closing line reads "Results emerge from several interacting ingredients, not one discovery." Scene artwork crossfades with the 1500ms opacity transition from the introduction when panels change.

## §10 Chapter six, the context, 2017 to 2021

The h2 reads "The context." with the question "How did attention and transformers change the picture?" The experiment shows the sentence "She rested by the bank of the stream." with two sense buttons. Choosing "A place for money" rewrites the sentence to "She kept her savings in the bank." and shows a short financial explanation; choosing the river sense restores the first sentence. The word-field canvas and its still fallback crossfade opacity over 500ms with easing not recorded. The closing line reads "Context shapes representations; prediction produces useful behaviour."

## §11 Chapter seven, the interface, 2022 to present

The h2 reads "The interface." with the question "What happens when people can converse with generative systems?" A threshold composition of three labelled panels, art, destination and shutter, slides and fades as the chapter enters: art, destination and shutter transform over 650ms with cubic-bezier(.22,1,.36,1), destination opacity over 650ms with easing not recorded, and the seam between panels fades opacity over 400ms with easing not recorded. A line reads "Language becomes a way in." An "Open the interface" button exists and was not tested; in the replica it reveals a mock conversation panel with fictional prompts and answers, timing not recorded, and no real model is called. The closing line reads "Fluent output, factual reliability and successful action are different properties."

## §12 Chapter eight, the choices, an open question

Mono label "08 / 08" with "An open question" instead of a date range. The h2 reads "The choices." with lines "The next form." and "Choose where this goes." Three path buttons, Purpose, Evidence and Care, drive a loom placeholder of seventy-two ribbons. Choosing Evidence changes the heading to "What would make it worth trusting?" and shows two fictional archive links dated 1966 and 2021. The loom image and canvas crossfade opacity over 650ms with easing not recorded, a material bar grows height over 850ms with cubic-bezier(.22,1,.36,1), the intro block fades opacity over 450ms with easing not recorded, and the answer block enters with a 550ms cubic-bezier(.22,1,.36,1) entrance animation. A caption reads "Three paths. One unfolding form." The closing line reads "People still choose goals, deployment conditions and measures of success."

## §13 Closing and linked pages

A final section headed "Keep questioning." offers three large links with arrows: "Every moment. An evolving story. Explore the timeline", "Take a closer look. Read the exhibition" and "Trace every idea to its source. Follow the evidence". Link underline colour transitions over 150ms with cubic-bezier(.25,1,.5,1), navigation link colour over 200ms with cubic-bezier(.22,1,.36,1), and bordered door cards transition border colour over 200ms with the same easing on hover and focus.

The Read page carries one h1, "Read the exhibition.", the line "Eight chapters. Eight shapes. One unfolding history." and a list of all eight chapters with date ranges. A chapter page such as the first carries one h1, "The question", and long-form text. The Timeline page carries one h1, "Every event.", counts of one hundred and sixty-nine events and twenty-three turning points, and filters labelled All, turning points, connections and roots; choosing turning points narrows the list and shows a count of twenty-three of one hundred and sixty-nine. An event page carries one h1 with a fictional title, a year, a significance label and a one-line summary. The Sources page carries one h1, "Sourced, all the way down.", counts of events, turning points, citations, influences, roots and notable models, and a method explanation. The About page carries one h1, "About.", sections "What this is", "Who made it" crediting Rhea Velmont as designer, writer and builder, "An imagined archive" describing the three sculptures with their leaf, slice and ribbon counts, and "How it is built". Narration disclosures labelled "Listen to this chapter" appear on chapter pages with durations near one minute; they were not tested and no audio may autoplay, so in the replica they expand to show a transcript placeholder only.

## §8A Motion Table

Sources are labelled per row. Trust order: CDP rendered first, then CSS measured, then JS literal, then live observation. Unobserved behaviour is written as not recorded. No JS tween literals for duration, easing, stagger, stiffness or damping were found in the served chunks; motion is CSS transitions plus canvas rendering driven by interaction, with IntersectionObserver used for chapter detection. The likely implementation is hand-rolled CSS transitions with a canvas sculpture; the free alternative is the same approach with the Web Animations API where a transition cannot express the change. Every row must honour the Motion toggle and prefers-reduced-motion by disabling transitions and animations entirely, matching the measured motion-disable rule.

| # | Movement | Trigger | Element and property, from to | Duration, delay, stagger | Easing | Scroll behaviour | Source |
|---|---|---|---|---|---|---|---|
| 1 | Chapter label colour | Scroll across chapter boundaries | Chrome label colour between muted and active ink | 200ms, no delay, twenty events in one full scroll | cubic-bezier(.22,1,.36,1) | Scroll driven state change | CDP rendered |
| 2 | Link underline colour | Hover and focus | Anchor text-decoration colour to blue #234ae8 | 150ms | cubic-bezier(.25,1,.5,1) | None | CSS measured |
| 3 | Door card border | Hover and focus | Bordered card border colour | 200ms | cubic-bezier(.22,1,.36,1) | None | CSS measured |
| 4 | Nav link colour | Hover and focus | Navigation anchor colour | 200ms | cubic-bezier(.22,1,.36,1) | None | CSS measured |
| 5 | Range thumb shadow | Drag and focus | Slider thumb box-shadow, both engine variants | 150ms | Not recorded | None | CSS measured |
| 6 | Sculpture pose crossfade | Rules, Learning or Context press | Sculpture canvas and still fallback opacity between poses | 700ms | Not recorded | None; sculpture otherwise still | CSS measured, live |
| 7 | Sculpture slider morph | Drag reshape slider | Pose blend follows slider position | Not recorded | Not recorded | None | Live, not recorded |
| 8 | Pull hint | Scroll or drag invitation state | Hint opacity and transform | Opacity 300ms, transform 400ms | Not recorded | Fades as scrolling begins | CSS measured |
| 9 | Begin arrow | Hover and focus | Arrow circle background and colour, then translate | Background and colour 350ms, transform 600ms | Transform cubic-bezier(.22,1,.36,1), colour not recorded | None | CSS measured |
| 10 | Pose button colour | Pose press | Pose button colour to active state | 300ms | Not recorded | None | CSS measured, live |
| 11 | Scene artwork crossfade | Statement or scene change | Scene image and video placeholder opacity | 1500ms | Not recorded | Chapter entry | CSS measured |
| 12 | Anamorph crossfade | Change perspective or Resolve press | Sculpture image and canvas opacity, slider to 0.58 or back to 0 | 500ms | Not recorded | None | CSS measured, live |
| 13 | Rules specimen state | Specimen click | Specimen border colour and colour | 150ms | cubic-bezier(.25,1,.5,1) | None | CSS measured, live |
| 14 | Rules rule colour | Rules run | Rule row colour highlighting the fired rule | 150ms | cubic-bezier(.25,1,.5,1) | None | CSS measured, live |
| 15 | Specimen icon move | Specimen select | Specimen icon transform | 450ms | cubic-bezier(.22,1,.36,1) | None | CSS measured |
| 16 | Selected shape entrance | Specimen select | Selected shape panel entrance animation | 600ms | cubic-bezier(.22,1,.36,1) | None | CSS measured |
| 17 | Learning chip border | Run steps press | Example chip border colour | 200ms | cubic-bezier(.22,1,.36,1) | None | CSS measured, live |
| 18 | Context crossfade | Sense button press | Word-field canvas and still opacity, sentence swap | 500ms | Not recorded | None | CSS measured, live |
| 19 | Interface panels slide | Chapter enters viewport | Art, destination and shutter transform | 650ms | cubic-bezier(.22,1,.36,1) | Scroll triggered | CSS measured |
| 20 | Interface destination fade | Chapter enters viewport | Destination opacity | 650ms | Not recorded | Scroll triggered | CSS measured |
| 21 | Interface seam fade | Chapter enters viewport | Seam opacity | 400ms | Not recorded | Scroll triggered | CSS measured |
| 22 | Choice loom crossfade | Path button press | Loom image and canvas opacity | 650ms | Not recorded | None | CSS measured, live |
| 23 | Choice material grow | Path button press | Material bar height | 850ms | cubic-bezier(.22,1,.36,1) | None | CSS measured |
| 24 | Choice intro fade | Choice section enters | Intro block opacity | 450ms | Not recorded | Scroll triggered | CSS measured |
| 25 | Choice answer entrance | Path button press | Answer block entrance animation | 550ms | cubic-bezier(.22,1,.36,1) | None | CSS measured, live |
| 26 | Chrome hairline grow | Chapter progress change | Progress hairline width | 120ms | linear | Scroll driven | CSS measured |
| 27 | Chrome index icon grow | Navigation state change | Index icon bar height | 350ms | Not recorded | None | CSS measured |
| 28 | Menu preview fade and drift | Navigation menu open | Preview image opacity and transform | Opacity 600ms, transform 1000ms | Transform cubic-bezier(.22,1,.36,1), opacity not recorded | None | CSS measured |
| 29 | Rail link slide | Navigation hover | Rail link label transform | 400ms | Not recorded | None | CSS measured |
| 30 | Motion toggle wave pulse | Motion pressed on | Wave icon bars scale and opacity, alternating | 1100ms, infinite alternate, with negative delay offsets of 300ms and 700ms between bars | ease-in-out | None | CSS measured, live |
| 31 | Chapters dialog | Chapter indicator click, then chapter choice | Dialog open, close and scroll to chapter | Not recorded | Not recorded | Scrolls to chosen chapter | Live, not recorded |
| 32 | Hero stillness | Load, idle and scroll with motion on | Sculpture and headline, no movement until a pose or slider input | Not applicable | Not applicable | None | Live, CDP rendered |
| 33 | Motion off and reduced motion | Motion toggle off or operating system setting | All transitions and animations disabled, final states shown | Instant | None | Native scroll only | CSS measured, live |

Negative delays of 300ms and 700ms in the stylesheets are stagger offsets inside the pulse animation, not standalone delays, and must not be read as durations. Sound, narration playback, hero slider drag timing, held-out set behaviour, add-a-rule behaviour, open-the-interface behaviour and timeline filters other than turning points were not tested; build them as described with timing not recorded.

## Responsive

The main breakpoint is 759px, with secondary adjustments at 640px and 1050px and large-screen refinements from 1800px. At 390px wide the rendered h1 measures 36px, there is no horizontal overflow, and the full page height is about 22027px, so the replica must remain a calm single column at that width: pose buttons wrap, the reshape slider goes full width, experiment panels stack above their captions, chapter labels keep their mono pairing, and the footer columns stack. Below 759px chapter padding drops to about 72px, gutters to 20px, and statement type uses the lower ends of its clamps. Short desktop viewports between 760px wide and 800px to 1000px tall compress hero spacing so the pose controls stay visible. Coarse pointers get larger slider thumbs and at least 44px touch targets. Above 1800px the shell stays capped and centred with wider gutters.

## What does not exist

No shop, cart, checkout, pricing, currency amount, sign-in, account, contact form, email address, telephone number, postal address, booking link, social link, cookie banner, copyright line, autoplay audio, intro overlay, hero auto-animation, real researcher, real paper, real company, real model or real photography. The sound toggle plays nothing in the replica. Narration disclosures show transcript placeholders only. If a component is not described in this specification, do not invent it.

## Build

Build a static site with semantic HTML, one stylesheet and one script, or the same structure inside a component framework. Use CSS custom properties for the palette in section 1 and the two type families. Implement chapter detection with IntersectionObserver, updating the chapter label, progress hairline and dialog state. Implement the sculpture, anamorph, word field and loom as labelled placeholder panels with crossfading pose states at the measured durations; a canvas rendering is optional and must stay still until input. Implement every experiment as small local state with pressed buttons and polite live regions for result text. Persist only the motion toggle and chosen pose across reloads, using local storage, and reset experiment states on reload. Disable all transitions and animations when motion is off or reduced motion is preferred, matching the measured disable rule. Keep the header, dialog, sliders and experiments fully keyboard operable.

## Verify

Check that exactly one h1 exists and reads "The Form of Thought" across two lines with a small raised "of". Load the page, wait two seconds with motion on, and confirm the sculpture and headline have not moved. Press Rules, Learning and Context and confirm the pose crossfades over about 700ms with the three captions in order. Toggle Motion off, reload, and confirm motion stays off, the pose persists, and experiment states have reset. Open the chapters dialog, choose chapter one, and confirm the dialog closes and the page scrolls to it. In chapter one, press Change perspective and confirm the slider moves near 0.58 and the word fragments, then resolve it back to 0. In chapter two, choose the square and confirm the Rule 4 result text. In chapter four, run fifty steps and confirm the accuracy report. In chapter six, switch the bank sense both ways. In chapter eight, choose Evidence and confirm the heading changes. Scroll the whole page and confirm chapter labels change colour over 200ms at each boundary. Resize to 390px wide and confirm the h1 is about 36px with no horizontal scrolling. Confirm no prices, no currency symbols, no contact details, no social links, no cookie banner and no copyright line appear anywhere. Finally, search the finished pages for any real researcher, company or model name and confirm the count is zero.
