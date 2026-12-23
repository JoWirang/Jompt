---
title: Bram Waits by the Door — A Shelter Dog's Story and a Postcode Finder
sourceUrl: https://adopt-dont-shop.org/
siteType: Nonprofit
author: tole
tags: nonprofit, scrollytelling, shelter finder, dark editorial, dog story
---
# Bram Waits by the Door — A Shelter Dog's Story and a Postcode Finder

## Role

You are a front-end developer building a single, long, dark editorial page for a fictional animal-welfare project. The page is told in the first person by Bram, an invented shelter dog who waits in a corridor, meets a visitor, and finally sleeps on a sofa at home. Around that story sits a practical tool: a postcode finder that lists fictional animal shelters and rescue groups within a chosen radius, plus a readiness checklist, a downloadable guide, ways to help without taking an animal home, and a long, honest question-and-answer section about living with a rescued animal.

The tone is quiet and unsentimental. Nothing begs, nothing guilt-trips, and nothing promises that a rescued animal will be grateful or easy. The design earns attention through darkness, large type, slow light, and one dog's voice — then converts that attention into a concrete next step: enter a postcode, see who is waiting nearby, and prepare properly before visiting.

## Goal

Build one immersive page that does four jobs in order. First, make the visitor feel the length of waiting: days becoming weeks, weeks months, sometimes years, told through three illustrated chapters. Second, let the visitor check honestly whether an animal fits their life right now, through eight reflective questions with no score and no sign-up. Third, help them find shelters near a five-digit postcode within 10, 25, 40 or 60 kilometres, sorted by straight-line distance, with the postcode never leaving the browser. Fourth, prepare them: a free ten-page guide, ways to help without adopting, and detailed answers about costs, alone time, puppies, older dogs, insurance, illness and the first days at home.

## Rules

- Fictional content only. Bram, the shelters, counts, places and links are invented for this specification. Contact and download links use .example addresses, for example hello@bramwaits.example.
- No cookie or consent banner of any kind is replicated.
- No photographs of real animals are required; every scene is a labelled placeholder panel describing the illustration to draw, or a code-drawn equivalent.
- The postcode is processed locally in the browser. State this plainly beside the finder; never imply it is uploaded, stored or tracked.
- The readiness check has no score, no verdict and no account. Answers and notes are not saved and are cleared on reload; say so before the first question.
- Never promise gratitude, instant bonding or an easy animal. The copy must keep the honest register described in the sections below.
- Motion durations come only from the measured table in §8A. Where a duration is not recorded there, do not invent one.
- Reduced-motion preferences must still the blinking eyes, drifting light, lamp flicker and cursor pulse, and shorten or remove reveal travel.
- The page must remain readable and the finder reachable if scripting fails: a skip link jumps straight to the finder, and fallback text explains what needs scripting.

# Replica Specification

## §1 Palette and type

The palette is near-black darkness lit by paper-white type, with greys for secondary text, hairlines and card surfaces. Measured colours, and the only hex values to use, are: pure black #000 for the page ground, loader and section backgrounds; paper #f6f5f1 for primary text and light surfaces; dim grey #b9b9b7 for secondary copy; hairline grey #373737 for borders and rules; pale grey #eee for bright small text and icon strokes; mid grey #aaa for muted labels and the loader percentage; and panel grey #303030 for raised cards and control fills. Warmth comes from illustrated light — window glow, a lamp, sunlight dust — described in words and mixed as gradients over the black, never as new flat interface colours. The colour scheme is dark throughout; there is no light mode.

Typography is a two-voice system described by character, not by name. The main voice is a semi-condensed grotesque sans in four weights, used for headlines, body copy, buttons and the finder; it is set large and tight, with the hero headline fluid between roughly 96px and 218px, chapter headlines between roughly 48px and 104px, section headlines between roughly 39px and 84px, and body copy fluid between 16px and 20px. The second voice is a soft, rounded sans used sparingly for the dog's spoken lines, handwritten-feeling asides and the loader percentage, giving Bram a warmer register than the interface around him. Small print sits at 16px, labels are often uppercase with wide letter-spacing, and numbers use tabular figures so counts and percentages never jitter. Corners are modest: 3px and 7px radii on cards and inputs, 16px to 20px on larger panels, and fully round pills for radius choices and tags. The header is about 74px tall on desktop and 72px on mobile, and the page gutter is fluid, roughly 23px to 104px on desktop and 16px to 24px on small screens.

## Loading screen

The first thing a visitor sees is a black screen with a small line-drawn dog whose eyes blink, above a tabular percentage counting up in muted grey. The rest of the page is hidden until loading completes, then the black fades away and the hero is already standing in its corridor light. The loader must never block longer than the work it reports, must release on a timeout if an asset stalls, and must disappear instantly under reduced-motion preferences. Its fade is measured in §8A.

## Header

A slim fixed header carries the project wordmark on the left, a language switcher offering seven languages, and two quiet links: one to the shelter finder and one labelled with the shelter count. The header background starts transparent over the hero and gains a blurred dark fill once the visitor scrolls. A skip link, visible on focus, jumps directly to the finder for anyone who came only to search. On mobile the header compresses, the wordmark shrinks, and the finder link stays reachable without opening a menu.

## Hero — the corridor

The hero is a full-viewport illustrated corridor in near darkness: a row of shelter doors receding into shadow, a shaft of window light, dust drifting in it, and Bram sitting small and patient in the middle distance. Over it, in enormous semi-condensed type, stands the headline "A home can change everything." Beneath, one sentence invites the visitor to discover why rescue matters and to find shelters nearby. Two doors are offered immediately: a primary action that scrolls to Bram's story, and a secondary line reporting a fictional count of shelters and rescue groups in the finder, linking straight to the search. A pair of blinking eyes is worked into the headline area, and one word of the headline slowly turns over in three dimensions as a sheen passes across it. The custom cursor, on fine pointers only, is a small dot with a soft pulsing ring.

## The waiting — three chapters

Scrolling moves through a chaptered story in three movements, each a full-height illustrated scene with a large headline, a short first-person passage in the rounded voice, and a chapter label. Chapter one, "The Waiting", opens with the line "Days become weeks. Weeks become months. Often years." Bram knows every step in the corridor and hears the visitor's for the first time; keys turn, ears lift, footsteps usually pass — today two shoes stop at his door. Chapter two, "The Meeting", is headed "You stay." The visitor crouches, Bram sniffs a hand, they return again and again, and one day they go home together. Chapter three, "The Arrival", is headed "My place." A sofa creaks as Bram rests his head on a lap; a key rattles somewhere in the hallway, and this time he simply sleeps on. A small chapter index — The Waiting, The Meeting, The Arrival — lets visitors jump between scenes, and each scene's light behaves differently: cold window light while waiting, warmer daylight at the meeting, lamplight at home. After the third chapter, a comic card offers the same story as a twelve-page illustrated booklet, and a sober bridge section asks what happens when living together gets difficult, with a short quoted scene of a dog needing to go out in the night, again.

## Readiness check — eight questions

Before the finder, a reflective check asks "Does an animal fit your life right now?" Eight questions cover time alone, daily routine, costs, housing, other animals, children, backup care and patience for difficult nights. Each question offers calm multiple-choice answers plus a free-text note field, grouped under two prompts: what is already settled, and where support is still needed. There is no score, no pass or fail, and no sign-up. At the end, the visitor can download their own open questions and notes as a personal checklist document to take to a shelter visit. A plain note states that answers are never stored and are deleted on reload, and fallback text points to the guide when scripting is unavailable.

## Shelter finder — who is waiting near you

The finder section is headed "Who is waiting near you?" A single five-digit postcode input, numeric keypad on mobile, sits beside radius pills for 10, 25, 40 and 60 kilometres, with 25 preselected, and a clear search button. Results appear as a list sorted by straight-line distance from the postcode's approximate centre, each entry showing a fictional shelter name, town, distance and a link to its details at a .example address, alongside a dark map panel with pins and a small attribution line for the map data. A reassurance line states that the postcode stays in the browser and distances are as the crow flies. Invalid or incomplete postcodes produce a gentle inline error, never a modal. A direct link opens the finder as its own page, and a data-and-coverage link explains where the listings come from. Without scripting, text explains that the local radius search needs it and offers the direct link instead.

## Guide and helping without adopting

A guide section headed "A home begins with you." offers a free ten-page document covering questions to ask, preparing the home, equipment for different species, a budget sheet and a move-in checklist, downloadable without registration, with a note when it is only available in one language. Below, "You can help. Even without adopting." presents three equal cards: give time, through everyday help, events or supervised dog walking; sponsor an animal with regular support; and give targeted help, where money, agreed supplies or practical skills are matched to what a shelter actually needs. Each card ends by asking the visitor to contact a nearby shelter first, and a closing line repeats that possibilities differ by shelter, so always ask before donating goods.

## Questions before adopting

A long accordion answers the questions visitors actually ask, in the same honest register: whether rescue is the only right path (no — what matters is the match, the origin, and refusing to be rushed); whether an adopted animal will be grateful (it owes nothing; closeness cannot be promised); which animal fits a given routine; how long a dog can be left alone, with eight-plus hours needing a real care solution; what a puppy demands; what adopting an older dog means; which costs to plan for; whether health or surgery insurance is worthwhile; whether the visitor is ready for illness and hard nights; how to find nearby shelters; whether a first visit needs an appointment; how an adoption proceeds step by step; how to prepare the first days; why rescue animals often need extra time and quiet; and whether fears or behaviour problems can surface weeks later. Each answer is several short paragraphs, practical and free of blame, and only one answer needs to be open at a time.

## Footer — documents, comics, about

The footer gathers take-away material in three groups: a one-page fictional report on the state of shelters, with headline figures on capacity, care needs and costs; two comic booklets retelling Bram's story, eight and twelve pages; and a recommendations list. Below sits an about panel explaining that the project lists shelters, rescue groups and sanctuaries nearby, that Bram's story is invented while the listed organisations are real in spirit, and that each shelter decides how animals are met and rehomed. Legal links, data-source credits and a small portrait placeholder of the maker with his own dog close the page. The wordmark returns at large size as a final sign-off.

## §8A Motion Table

Durations below are measured from live capture first, then the homepage stylesheet, then script literals. Anything not listed is not recorded and must not be invented.

| Trigger | Element | Effect | Duration | Easing / notes |
|---|---|---|---|---|
| Page load | Loader overlay | Fades out over the hero | 420ms | ease; removed entirely under reduced motion |
| Page load | Hero headline lines | Rise 16px and fade in | 1100ms | cubic-bezier(0.22, 0.7, 0.25, 1), both fill |
| Page load | One headline word | Turns over in 3D, 0 to 360 degrees | 2800ms | cubic-bezier(0.4, 0, 0.2, 1), both fill |
| Ambient | Blinking eyes in headline | Eyelids scale shut briefly near 63% of cycle | 5400ms | linear, infinite |
| Ambient | Waiting-scene eyes | Slower blink | 7600ms | linear, infinite, paused off-screen |
| Ambient | Waiting-scene clock hand | One full revolution | 216000ms | linear, infinite, paused off-screen |
| Ambient | Hero window light | Opacity breathes between dim and bright | 9000ms | ease-in-out, infinite alternate |
| Ambient | Waiting window light | Opacity breathes, slower | 11000ms | ease-in-out, infinite alternate |
| Ambient | Sunlight dust | Drifts and sways on independent cycles | not recorded as one value; per-particle variables, roughly 10030ms to 17550ms observed | cubic-bezier(0.37, 0, 0.63, 1), infinite alternate |
| Ambient | Lamp light and dimming | Gentle flicker | 12000ms | linear, infinite, paused off-screen |
| Ambient | Headline sheen | Light pass across a word | 18000ms | ease-in-out, infinite, paused off-screen |
| Pointer move | Custom cursor ring | Pulses out and fades, second ring delayed | 1900ms, delay 950ms | ease-out, infinite; fine pointers only |
| Scroll into view | Section content | Fades and rises into place | 800ms | opacity ease, transform cubic-bezier(0.22, 0.7, 0.25, 1); small stagger delays of 80ms to 160ms observed |
| Scroll into view | Story panels | Slower settle | 1150ms, delay 350ms | ease |
| Hover / focus | Buttons, cards, links | Colour, border, shadow and slight lift | 350ms | ease |
| Hover / focus | Large illustrated panels | Slow scale or shift | 850ms | cubic-bezier(0.22, 0.75, 0.25, 1) |
| Hover / focus | Small controls | Scale nudge | 220ms to 280ms | ease to cubic-bezier(0.2, 0.75, 0.25, 1) |
| Click | Accordion answer | Expands open | 560ms | script-driven height animation |
| Click | Accordion answer | Collapses closed | 460ms | script-driven height animation |
| Scroll | Header | Gains blurred dark background | 400ms | background-color and backdrop-filter |
| Ambient | Glance controls hint | Fades in as a prompt | 1500ms | ease, both fill |

Smooth scrolling eases the page between chapters; its exact parameters are not recorded. The dog's gaze following the pointer, ink-spread reveals and map pin entrances were observed running but their durations are not recorded as single values.

## Responsive

Desktop presents full-viewport scenes with the headline at up to roughly 218px, a 74px header and wide fluid gutters. Below about 1000px, multi-column card rows wrap and the finder stacks its input above the radius pills. Below about 900px, chapter text moves under its illustration and the header compresses. Below about 750px and again at 650px, gutters narrow to 16px to 24px, the header drops to about 72px, headlines step down through their fluid ranges, the three help cards and footer groups stack in one column, and the map panel sits below the results list. Short landscape viewports get their own adjustments so hero text and actions stay inside the frame, and very narrow screens near 342px to 396px reduce label sizes further. Touch devices lose the custom cursor and hover lifts; tap targets stay generous, and the postcode field summons a numeric keypad.

## What does not exist

There is no light mode, no account, no sign-up, no newsletter capture and no comment section. There are no individual animal profiles, no photo gallery of available animals, no online adoption application and no payment or donation checkout on the page. There is no score or verdict in the readiness check, no stored answers, and no tracking of the postcode. There is no cookie or consent banner, no pop-up, no autoplaying sound or video, and no social feed. The finder does not show live availability; which animals are waiting is always confirmed with the shelter itself.

## Build

Build a single static page with semantic sections in the order above: loader, header, hero, three story chapters, comic bridge, readiness check, finder, guide, help cards, question accordion, footer. Use the seven measured colours only, the two type voices described by character, and labelled placeholder panels for every illustration, each naming the scene it stands for. Implement the finder and checklist entirely client-side with fictional data at .example addresses, the accordion with the measured open and close durations, scroll reveals at 800ms, and ambient loops exactly as tabled, all paused off-screen and stilled under reduced-motion preferences. Keep the skip link, focus states and no-script fallbacks from the first commit, not as an afterthought.

## Verify

Check that the loader releases and the hero is visible without interaction; that the headline eyes blink on the 5400ms cycle and stop under reduced motion; that each chapter, the check, the finder, the guide, the help cards and every accordion answer are reachable by keyboard; that a five-digit postcode returns distance-sorted fictional results for each radius and an incomplete one shows the inline error; that checklist answers vanish on reload; that no hex value outside the seven measured colours appears; that no real brand, animal name, shelter name or non-.example link appears anywhere; and that at 390px wide nothing overlaps, the header stays usable, and the finder is reachable in one tap from the skip link.
