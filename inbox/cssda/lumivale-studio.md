---
title: Glass Meridian
sourceUrl: https://pellucid.studio
siteType: Agency & Studio
author: agot
tags: studio, webgl, cgi-film, ai-agents, sound-entry
---

# Glass Meridian

## Role

You are a senior creative front-end developer building a cinematic, scroll-driven studio homepage that behaves like a night exhibition: an entry gate that asks about sound, a three-dimensional hero scene, halls for websites, films, and artificial intelligence systems, a talking host who answers questions, and a live brief desk where the visitor types or speaks five short answers. You are comfortable with WebGL placeholder scenes, scroll-linked custom properties, a paper-tape brief card, and motion that is mostly written by script rather than declared in a stylesheet.

## Goal

Build "Glass Meridian", a fictional studio that makes websites, computer-generated films, and artificial intelligence services for real work. The page argues that every client website is a world of its own, that films run from the first idea to the finished frame, and that routine work belongs on the line while decisions stay with the client. The visitor chooses whether to enter with or without sound, descends through a moonlit hero, opens three doors onto website cases, watches five film placeholders, reads the artificial intelligence offer, learns a four-stage process, questions a host assistant, and finishes at a live desk that turns five answers into an editable brief card and a prepared letter. Every studio name, client, case, award, place, figure, and sentence is fictional, and any amount is written in words.

## Rules

- One long homepage with an entry gate, a fixed header, and scroll-driven halls. Case doors, film players, and the brief letter are in-page states; no other routes are built.
- All copy is fictional English written for Glass Meridian. Do not name a real studio, client, clinic, drink brand, lighting maker, award, city, model provider, or person.
- The three-dimensional scenes are labelled placeholder canvases with descriptive fallback text, such as "placeholder scene: moonlight over a sea of clouds with a turning armillary sphere". Never ship a real client render, film still, logo, or photograph.
- Sound is opt-in only. The entry gate offers entering with sound and entering without sound, notes that sound can be turned on later in the header, and remembers the choice for the session. Nothing plays audio before that choice.
- The host assistant answers from a fixed fictional memo when its model is offline, says so plainly, and invents nothing. It never promises a price, a date, a discount, or a sales guarantee.
- The brief desk accepts typed answers always and spoken answers only after the visitor presses the microphone control. The microphone stays off until pressed, and every voice failure state offers typing instead.
- Contact details use reserved example addresses such as the hello mailbox at glass-meridian.example in the footer. No telephone number, messaging handle, or street address appears.
- Respect reduced motion: the entry gate appears without its creeping line and bars, scroll scenes hold a composed still frame, doors open without travel, and transitions collapse toward zero, matching the reduced-motion rules measured in the stylesheet.

# Replica Specification

## §1 Palette and type

The palette is a night exhibition: deep indigo darkness, ice blue-grey text, warm cream paper, and a single gold light. Measured values from the stylesheets:

- Ice text: #eef1f6, with soft ice #b3bccb, muted slate #737c8d, and a paler ice token #cfd8e6.
- Cream paper: #f4efe4, warm white #fffaf0, and near-white #fbfcfe for raised cards.
- Night ink: #26221c for text on cream, deep navy #1c2547 for scene depth, and near-black blues such as #04060b and #02030a for the darkest scene grounds.
- Mist blue: #dce8f3 and #eaf2fa for halos, hairlines, and the moonlit wash.
- Gold light: #ffdba3 for the beam and highlights, a deeper gold token #e3b06a, pale gold #e8c886 for index labels, and bronze browns #c9a06e and #8a6a45 for tape and instrument details.
- Clay warmth: #e6a878 for small human accents, and grey-blue #8d99aa for secondary scene text.
- Hairlines are ice or cream at low alpha over darkness, for example a translucent blue-white rule, rather than flat grey borders.

Typography pairs a neo-grotesque sans for headlines and body with a mono for labels, indices, tape text, and instrument readouts. Headline sizes are fluid: a big display token clamps between forty pixels and one hundred and eight pixels using the smaller of viewport width and height, body text sits between thirteen and seventeen pixels, and mono labels run from nine and a half to fourteen pixels with wide tracking. The whole layout is driven by a fluid unit derived from viewport width against a fourteen-hundred-and-forty-pixel canvas and viewport height against a nine-hundred-pixel canvas, clamped so type never collapses on short screens. Container-relative units size the case doors, so a door headline can clamp between thirty and sixty-four pixels based on the door itself rather than the window.

Signature motion tokens measured in the stylesheet: an entry fade of 550ms, an entry exit of 700ms, a creeping entry line over 9000ms with cubic-bezier(0.12, 0.6, 0.25, 1), equaliser bars alternating between 1500ms and 2200ms with negative delays, a door and panel ease of cubic-bezier(0.16, 1, 0.3, 1) at 550ms and 900ms, a scene ease of cubic-bezier(0.2, 0.7, 0.2, 1) at 500ms, and small interface transitions of 200ms, 250ms, 300ms, 350ms, 380ms, and 600ms for colour, border, opacity, and background size. A run token of 240ms governs quick state changes and collapses to zero under reduced motion. Rendered capture confirms the entry and scene values directly.

## §2 Entry gate with sound choice

Before the homepage, a full-screen entry gate shows the studio name in spaced capitals over darkness, a thin progress-like line, and two choices: enter with sound, and enter without sound. A note explains that sound can be turned on later in the header. The gate fades in over 550ms, its line creeps across over 9000ms with cubic-bezier(0.12, 0.6, 0.25, 1) so it feels like a held breath rather than a loader, and five equaliser bars beside the sound choice alternate in height over 1500ms, 1700ms, 1900ms, 2000ms, and 2200ms with negative delays of 1100ms, 1500ms, 400ms, 800ms, and 200ms so they are already mid-motion when seen. Rendered capture recorded each of these values exactly.

Choosing either option marks the gate as picked, makes the actions inert, fades the actions and note out over 350ms, and exits the gate over 700ms while the hero scene begins. The choice is remembered so returning visitors in the same session, visitors arriving with a deep link, and visitors on inner pages skip the gate entirely. If the visitor picks sound before the main script is ready, the preference is stored and honoured the moment the scene starts, because browsers only grant audio inside the original press. The gate is a genuine part of the experience, not a consent banner: it carries no legal text, no tracking choice, and no close cross.

## §3 Header and site index

A fixed header carries the wordmark, a sound toggle reflecting the entry choice, a language or market indicator in fictional terms, and an index control. Opening the index reveals a site map panel that fades in over 280ms while its rows rise over 550ms with cubic-bezier(0.16, 1, 0.3, 1), each row delayed by forty-five milliseconds per index plus a forty-millisecond base, so a long index gathers quickly without dragging. Rows list the halls: websites, films, artificial intelligence, process, host, and live desk, with mono numbers and gold labels on the cream and ice tokens. Hovering a row shifts its colour over 200ms and draws an underline through background size over 380ms. The header ink adapts as dark and cream halls pass beneath it, transitioning colour, border, and shadow over 500ms.

## §4 Hero scene: moon, clouds, and the turning sphere

The hero is a full-viewport placeholder canvas: night above a sea of clouds, a moon at the upper left throwing a wide beam onto an armillary sphere whose three forged rings turn around a dark stone, one ring gold. Star layers sit at different depths, a crystal form catches the light, and dawn gathers at the horizon as the visitor begins to scroll. The headline promises imagination that delivers results, set in the large display token, with a mono caption naming the three crafts: websites, films, and artificial intelligence services.

Scroll drives the scene through custom properties rather than discrete animations. An enter value from zero to one fades and raises the headline, a visibility value derived from the last quarter of entry reveals secondary captions, and a dawn value derived from the final stretch of entry and the scroll position fades the horizon light in and then out as the visitor descends. Elements transform over 500ms with cubic-bezier(0.2, 0.7, 0.2, 1) as script writes new values; rendered capture recorded four hundred and fifty-three such transform transitions during entry and a short scroll, which is the honest signature of a script-driven scene. A scroll hint and a small mono readout of depth complete the frame. Under reduced motion, or if WebGL is unavailable, the hero holds a composed still: moon, beam, sphere, and headline fully visible with no turning rings.

## §5 Websites hall: three doors

The websites hall announces that three client websites stand behind these doors, and that every website is a world of its own. Three tall stone doors stand in darkness, each with a gold seam, a mono index, and a fictional case summary. The first door opens onto a dental clinic site: twenty procedure pages arranged around a living three-dimensional tooth above the clouds, with a glowing road leading toward it. The second opens onto a sparkling drink site: a vertical beam of water rising through dark rock from a very deep well, beside a fictional festival honour. The third opens onto a lighting maker: crystal chandeliers and lamps in a night garden, pendants throwing rainbow glints onto the ground. A fourth, quieter door promises that the first app case can be yours, noting that mobile applications are in preparation with no cases yet.

Doors respond to hover and focus by parting a few degrees, light spilling through the seam over 900ms with cubic-bezier(0.16, 1, 0.3, 1), the left leaf travelling on a left transition of the same duration. Activating a door opens the case from inside: the scene beyond fills the frame, a short fictional summary explains the task and the result, and a close control returns to the hall. An open-cases button in the hall opens the same set as a list for visitors who prefer reading to exploring. Case copy never names a real client, and figures such as twenty pages are fictionalised round numbers.

## §6 Films hall: five playing placeholders

The films hall promises computer-generated films for products and brands: the studio writes the idea, builds it in three dimensions, and delivers the finished film, with five films playing here. Five framed placeholder players hang in the dark like lit windows. Fictional subjects include a night chase to a drive-through counter, a figure on a ledge as a sports car emerges from fog beneath the moon, a product turning in a beam of light, a liquid ribbon folding into a bottle shape, and a city miniature waking at dawn. Each player shows a poster frame, a mono title and duration, and a play control; playback is a labelled placeholder loop with no real footage and no sound unless the visitor entered with sound and presses play.

Players reveal as the hall enters, opacity over 600ms and transform over 500ms, and the active player gains a gold border over 300ms. If a film fails to load, the frame shows a plain apology and a try-again control rather than a broken icon. A note states the commercial terms in fictional words: films are priced by the task after the brief, any film starts at a six-figure amount written in words, and no price is quoted by the second.

## §7 Artificial intelligence hall

The artificial intelligence hall promises systems for your business: routine goes on the line, decisions stay with you, and the system knows your business rather than a little of everything. Two offers stand side by side. The first is customer-facing bots: customers write, the bot answers, enquiries are taken, and the full cycle runs from task analysis to testing and acceptance. The second is internal agents that read documents, prepare drafts, and hand decisions back to people. A threshold scene anchors the hall: two figures at a tall stone opening with dawn and unmarked dunes beyond, footprints stopping at the threshold, captioned with the promise that the first app can be yours.

Panels reveal with the same 600ms opacity and 500ms transform pairing, list rows stagger by forty-five milliseconds, and small status lamps pulse with the equaliser timing family. Copy is careful about limits: agents are tested in a separate environment before launch, work proceeds in stages each accepted against a checklist, and no sales outcome is guaranteed because promotion also matters.

## §8 Process: four stages

A process hall explains four stages from request to a live site, set against a night seabed where lattice towers stand in darkness and a beam of light runs from the request to the finished site. Stage one is research: the task, the audience, and what makes the work hard. Stage two is staging: scenes, pages, and prototypes assembled where the client can walk through them. Stage three is testing: ordinary phones, slow networks, and the separate environment for agents. Stage four is acceptance: each stage signed against its checklist before the next begins. A progress beam fills as the visitor scrolls the stages, driven by the same scroll custom properties as the hero, and stage numbers count in the mono face. The copy repeats the commercial honesty of the host: a smaller budget means a smaller scope, not a hidden concession, and timing is promised only after the brief.

## §9 The host who answers

A host section introduces a fictional assistant character who answers questions about the studio, named in the fiction after a many-worlds thinker and fond of claiming to have peeked into neighbouring worlds. The visitor types a question and the host replies in character, briefly and without inventing facts. When its model is offline, the host says it is running on notes, answers from the studio memo, and invents nothing, pointing to the live desk below. Its memo covers the questions visitors actually ask: price comes after the brief, timing comes after the brief, there are no discounts, there are no sales guarantees, client names are not disclosed although the three cases are open in the hall, mobile apps are in preparation, an idea alone is enough to start, and contact goes through the brief desk or the example address. Replies appear with a typewriter-adjacent fade over 350ms, the host portrait placeholder breathes with a slow scale, and a sound-wave indicator uses the equaliser bars while the host speaks if sound is on. The host never quotes a real price, date, client, or provider.

## §10 Live desk: five questions and a paper tape

The closing hall is a live desk built like a dark anodised instrument on a slate slab in indigo darkness: a golden dial of stations, a microphone on the left, and a paper tape coming out of a slot. The host invites the visitor to tell what they have in mind, typed or spoken, and asks five short questions in order: what they have in mind, what the goal is and what should change after launch, who it is for and where it will live, what they already have in materials, links, or examples, and finally a contact for the reply. Example answers are offered as quiet hints, such as a clinic website with online booking, a film for a product launch, or a bot that answers customers and takes enquiries. Any question except the contact can be skipped by saying or typing skip, and the desk explains that plainly.

Each answer prints onto the paper tape and into an editable brief card. Enter prints on the tape, shift and enter adds a line, and the card can be edited at any time. When the five answers are complete, the desk announces that the brief is ready, invites the visitor to check and edit the card, and prepares a letter that opens in their mail application addressed to the example studio address; if the letter does not open, the brief can be copied and sent manually. Voice states are explicit: the microphone stays off until pressed, transcription and voicing happen without storing recordings, and each failure, from denied permission to no microphone to an unsupported browser, shows a specific message ending with the offer to type instead. The tape advances with a stepped transform over 500ms, the dial rotates to the current station over 900ms with the door ease, and the card fades in over 600ms when it first appears.

## §11 Footer: night earth and the golden arc

The footer scene shows the night earth from orbit above a polar sea: two fictional city light clusters joined by a golden arc across the pole, aurora standing along the limb. Over it sit the wordmark, the three crafts, the example contact address, hall links, and a fictional copyright line. A final line repeats the invitation to bring an idea, since no finished specification is needed: the studio works the task out and proposes the route. Footer text fades in over 900ms, the arc draws itself with a background-size transition over 380ms repeated along its length, and the sound toggle remains available so the visit can end the way the visitor chose to begin.

## §8A Motion Table

Capture honesty: rendered capture was attempted four ways. A standard load variant timed out waiting for full load, a domcontentloaded variant lost its proxy during the mobile pass, an interact variant that clicked the without-sound entry choice ran past its time budget inside the heavy scene, and a lean domcontentloaded variant with the same entry click and a short scroll recorded four hundred and sixty-two genuine animation events. Of those, four hundred and fifty-three are script-written transform transitions at 500ms, which is how the three-dimensional scene moves its layered elements, and the remainder are the entry gate animations and fades recorded exactly. Stylesheet rows are measured from declarations, script rows from literals, including a travel duration formula of two hundred and forty milliseconds plus three thousand four hundred milliseconds times distance for long scene moves. The scene stack found in the bundle is a component framework with a three-dimensional renderer, custom shaders, and a scroll driver writing custom properties; the free alternative is the same approach with any open three-dimensional library, or layered stills with CSS transforms if the scene must stay light.

| Trigger | Element / property | From to | Duration / delay / stagger | Easing | Source |
| --- | --- | --- | --- | --- | --- |
| Page load | Entry gate, opacity and transform | hidden lowered to shown rest | 550ms | linear rendered, ease declared | CDP |
| Page load | Entry line, scale or width | start to near full, creeping | 9000ms | cubic-bezier(0.12, 0.6, 0.25, 1) declared, linear rendered | CDP |
| Page load | Equaliser bars, height | low to high alternating | 1500ms, 1700ms, 1900ms, 2000ms, 2200ms, negative delays 200ms to 1500ms | ease-in-out declared, linear rendered | CDP |
| Entry choice | Entry actions and note, opacity | shown to hidden | 350ms | ease | CDP |
| Entry choice | Entry gate exit, opacity and transform | shown to gone | 700ms | ease declared | CSS |
| Entry and scroll | Scene layers, transform | script-written offsets to new offsets | 500ms per write | cubic-bezier(0.2, 0.7, 0.2, 1) | CDP |
| Scroll | Hero headline and captions, opacity via enter value | hidden to shown across entry progress | scroll-linked, visibility in final quarter | linear with scroll | CSS |
| Scroll | Dawn horizon light, opacity via dawn value | hidden to shown to hidden | scroll-linked around entry completion | linear with scroll | CSS |
| Long scene move | Camera or layer travel, transform | near to far | 240ms plus 3400ms times distance | script easing | JS |
| Index open | Site index panel, opacity | hidden to shown | 280ms | ease declared | CSS |
| Index open | Index rows, transform and opacity | lowered faded to rest | 550ms, delay 40ms plus 45ms per row | cubic-bezier(0.16, 1, 0.3, 1) | CSS |
| Hover or focus | Case door leaves, left and transform | closed seam to parted with light | 900ms | cubic-bezier(0.16, 1, 0.3, 1) | CSS |
| Hover | Rows and links, colour and underline background size | rest to gold-lit | 200ms colour, 380ms underline | measured ease token | CSS |
| Scroll into view | Hall panels and players, opacity and transform | faded offset to rest | 600ms opacity, 500ms transform | ease and cubic-bezier(0.2, 0.7, 0.2, 1) | CSS |
| State change | Buttons and toggles, background border colour shadow | rest to active | 250ms to 500ms variants, run token 240ms | ease declared | CSS |
| Brief answer | Paper tape, transform stepped advance | previous line to new line | 500ms | cubic-bezier(0.2, 0.7, 0.2, 1) | CSS |
| Brief question | Station dial, rotate | previous station to current | 900ms | cubic-bezier(0.16, 1, 0.3, 1) | CSS |
| Host reply | Reply text and wave indicator, opacity and bars | hidden to shown | 350ms fade, bars 1500ms to 2200ms | ease, ease-in-out | CSS |
| Reduced motion | Entry, scene, doors, transitions | animated to still composed frames | removed, run token 0ms, durations near 10ms | none | CSS |

Library guidance: build the halls with a component framework and an open three-dimensional renderer for the hero, doors, and footer scenes, with a scroll driver writing enter, position, and tail custom properties that the stylesheet consumes. The free alternative for a lighter build is layered placeholder stills moved by the same custom properties and the 500ms scene ease, which preserves the choreography without a renderer. Scroll behaviour is scrubbed, not reveal-once: hero, dawn, process beam, and footer arc follow scroll position in both directions, while hall panels reveal once and rest. Sound, when chosen, is ambient and generated or licensed placeholder audio only, started inside the entry press and toggleable in the header at all times.

Reduced-motion fallback for every row: the entry gate is a static choice with no creeping line or bars, the hero and footer hold composed stills, doors open instantly to their case summaries, the tape prints without travel, the dial jumps to its station, and all transitions collapse toward zero. The reference stylesheet already removes animations and transitions under a reduced-motion preference across several blocks and zeroes the run token; extend that to the script scene so no ring turns and no layer drifts.

## Responsive

Breakpoints measured in the stylesheets: a main step at 819px and 820px separating compact from wide layouts, a smaller step at 599px, aspect-ratio rules at sixteen to ten, twenty-nine to twenty, nine to ten, and five to eight that reframe the hero scene for tall windows, and a coarse-pointer rule enlarging touch targets. Below 820px the doors stack vertically at container-relative sizes, film players become a single column, the host and desk instrument simplify to tape and input with the dial above, and headline sizes follow the fluid unit with a fourteen-pixel floor so text never becomes unreadable. The fluid unit itself is clamped between roughly zero point eight four and one point four pixels, so very large and very short screens keep the same composition. Entry choices stack as two full-width buttons at least forty-eight pixels tall. The scene canvas resizes without horizontal overflow, and every hall remains readable if the canvas is replaced by its labelled still.

## What does not exist

There is no price list, no booking calendar, no account, no client logo wall, no testimonial carousel, no blog, no newsletter form, and no e-commerce. There is no real film footage, no real case study with a named client, no award badge, and no office address or map. The host is not a general chatbot and must refuse, politely and in character, questions outside websites, films, and artificial intelligence systems. The brief desk does not send anything by itself: it prepares a letter for the visitor's own mail application or a copyable card. Nothing plays sound before the entry choice, and the microphone never opens without a press.

## Build

Build a single-page application or static page with a script-driven scene layer. Structure the document as entry gate, header, main with one section per hall, and footer, keeping all copy in the document so the page reads with the scene disabled. Implement the entry gate as the first focusable region, store the sound choice in session storage, and skip the gate for deep links and repeat visits. Drive scroll scenes from one scroll driver writing enter, position, and tail custom properties, throttled to animation frames, and let the stylesheet derive visibility, dawn, and beam values from them. Placeholder scenes are canvases with labelled fallback text and still poster frames; if a renderer is used, cap pixel ratio on coarse-pointer devices and pause rendering when a hall leaves the viewport. The host answers from a fixed fictional memo with pattern matching when offline, and the brief desk is a five-step state machine with an editable card, explicit voice failure states, and a prepared-letter action. All contact points use example addresses.

## Verify

Check that the entry gate offers both sound choices, remembers the choice, skips itself on deep links, and never plays audio before a press. Confirm the entry fade at 550ms, the creeping line at 9000ms, the bars between 1500ms and 2200ms, the exit at 700ms, index rows at 550ms with forty-five-millisecond stagger, doors at 900ms, and scene transforms at 500ms with cubic-bezier(0.2, 0.7, 0.2, 1). Confirm the brief desk asks five questions, honours skip, refuses to proceed without a contact, edits the card, and prepares the letter, and that every voice failure offers typing. Confirm reduced motion stills every scene, that the page reads with the canvas removed, and that compact widths show no horizontal overflow. Finally, search the finished page for any real studio, client, place, person, award, amount with a currency mark, or non-example link, and confirm the count is zero.
