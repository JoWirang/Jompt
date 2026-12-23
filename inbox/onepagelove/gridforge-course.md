---
title: Gridforge Course
sourceUrl: https://www.advancedframer.com/
siteType: Education
author: tole
tags: course, tutorials, web design, landing page, lessons
---

# Gridforge Course

## Role

You are a front-end builder recreating a single long-form course landing page for a fictional visual website-building tool. The page teaches experienced designers how to move past simple pages and build complete, production-ready marketing sites on a visual canvas, with a small amount of supporting code where the canvas reaches its limits. Everything on the page is fictional: the brand, the instructor, the practice company, the students, the prices, and every line of copy below. Build it as one self-contained page with in-page anchor navigation, a free beginner tutorial strip near the top, a paid flagship course pitch in the middle, a twelve-lesson syllabus, testimonials, an audience section, a long frequently-asked-questions list, and a closing enrolment call to action.

The tone is plain-spoken, a little dry, and confident without hype. Short declarative sentences. Honest caveats in small mono type next to prices. The visual character is a light technical notebook: pale grey paper, near-black ink, hairline rules, small mono labels in brackets, a single bright yellow highlight used like a marker pen, and one saturated blue reserved for links and interactive emphasis.

## Goal

A visitor should understand within the first screen that free starter lessons exist, then scroll into a deeper paid course that builds one complete fictional software site from first layout to launch. The page must feel like a working designer's annotated document rather than a glossy sales funnel: numbered lessons, topic tags, durations in brackets, progress-like bars, rotated sticker labels, and dense but orderly tables. Conversion points repeat at natural intervals: a price chip with an honest availability note, a log-in link for existing students, and a final repeated call to action.

## Rules

- Use only the fictional names, copy, prices, and contact details given in this specification. Do not invent additional brands, people, testimonials, or statistics.
- Contact and account links use the reserved example domain form only, for example hello@gridforge.example and https://gridforge.example/login.
- Every image, video, diagram, avatar, and product screenshot is a labelled placeholder box describing what belongs there. No external media, no stock photography, no embedded third-party players.
- No consent banner, no pop-up, no chat widget, no newsletter modal, and no sticky sales bar.
- Motion comes only from the measured rows in section 8A. Where a duration is listed as not recorded, do not animate that interaction or keep it instant.
- Keep the layout single-column in reading order even where desktop uses multi-column grids, so the mobile stacking order matches the document order.
- Prices appear exactly as written here, always paired with their small-print note.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, used exactly as listed:

- Paper grey #F5F5F5: page background and raised card fills on white areas.
- Ink #18181B: primary text, dark section backgrounds, filled buttons, and progress bars.
- Graphite #3F3F46: secondary body text and table copy.
- Stone #71717A: muted captions, mono meta labels, and disabled or coming-soon states.
- Hairline #D4D4D8: one-pixel rules, card borders, and table dividers.
- Marker yellow #FDE047: highlight swipes behind key words, rotated sticker labels, and the small availability note background. Use sparingly, never as a large field except for one full-width closing band if desired.
- Link blue #0099FF: inline links, hover emphasis, and small interactive markers only. Never a background field.

Type is set in three voices, described by character only. Headings and body use a neutral grotesque humanist sans with tight tracking on large sizes, roughly minus one and a half pixels at display size. A second, slightly more geometric sans voice carries card titles and navigation labels at semibold weight. All meta information — lesson numbers, durations, bracketed module ranges, price notes, table column labels — uses a monospace face at small sizes, often lowercase or bracketed. Measured sizes to build from: display headings around 64px on desktop, section headings around 40px and 36px, card and sub-headings around 24px, body copy at 16px with a 150 percent line height, dense UI text at 14px, and mono meta at 12px. Corners are mostly sharp: one to two pixel radii on cards and rules, fully round pills only for tags, avatars, and small circular markers. Borders are one pixel hairlines; shadows are absent or extremely subtle. The overall impression is flat, ruled, and document-like.

## §2 Header and hero

A slim top bar on paper grey. Left: the wordmark "gridforge" in lowercase semibold sans, preceded by a small square logo placeholder. Right: a single lowercase link, "resources", and a filled ink pill button labelled "Log in". Below, the hero occupies most of the first viewport. A small mono eyebrow reads "gridforge resources". The display heading, two lines, reads "No code does not mean no complexity." with the word "complexity" swiped in marker yellow. Directly under it, a 36px sub-heading: "Get over the hump and learn how to build your own ideas." A short paragraph follows: "Free starter lessons for the basics, and one deep course for everything after that — layout systems, components, motion, content, and launch, taught by building a complete site."

A row of two actions: a filled ink button "Start the free lessons" scrolling to the tutorial strip, and a text link in link blue, "Skip to the flagship course", scrolling to the course section. Behind or beside the copy, place a large labelled placeholder box, "Placeholder: annotated canvas screenshot with layout guides and component outlines", tilted very slightly, with two rotated yellow sticker labels overlapping its corners reading "12 lessons" and "build it properly". Keep the hero mostly empty space; the document feel depends on generous margins.

## §3 Free beginner tutorials

Section heading at 24px semibold: "Beginner Tutorials", with a mono note "*free" in stone beside it. Intro line: "New to the canvas? Learn the basics of layout, components and motion." Below, a grid of five link cards on desktop, each card a hairline-bordered rectangle on paper grey with a small placeholder thumbnail area at top, a semibold title, and one sentence of description. Cards lift their border to ink on hover; the exact hover duration is listed in section 8A only where measured, otherwise keep the change instant.

The five cards, in order:

1. "From static mockups to the canvas" — "If you are used to drawing screens in a design tool, there are some quirks that might trip you up."
2. "Layout" — "Learn the ins and outs of the canvas layout system, from stacks to grids."
3. "Breakpoints" — "Learn how to adapt your layouts to different screen sizes without duplicating work."
4. "Components" — "Understanding components and variants is the key to unlocking the tool's power."
5. "Variables" — "Learn how to use variables to pass data down to your components."

A sixth card is present but muted, title "Motion", description "Bring your site to life with the built-in motion system.", with a mono stone label "coming_soon" and no link behaviour. On mobile the grid stacks to one column; the coming-soon card stays last.

## §4 Flagship course introduction

A dark ink section, full-bleed, with paper-grey text. A mono eyebrow reads "the flagship course". Display heading: "Gridforge, properly." Sub-copy: "Take your understanding of the canvas to the next level by building a complete site from start to finish." A price block sits to the right on desktop: large "$129" with a mono note beneath, "*enrolment opens in cohorts", and a yellow pill button "Join the waitlist" linking to https://gridforge.example/waitlist. Under the price, three mono facts in a ruled list: "12 lessons", "3 modules", "beginner tutorials included". The words "12 lessons" and "3 modules" are anchor links to the syllabus and module sections.

Following paragraphs, in the instructor's first-person voice, set at 16px in a narrow measure: "Ever thought about throwing your laptop out of the window while building a site? Me too. Despite this, the canvas has quickly become my favourite way to build websites — even as someone who codes. It is an incredibly powerful tool, but there are frustratingly few resources about how to make full use of it." Then a heading, "Struggling to build your own ideas?", and: "Building something basic is easy. Building what you want is where things get tricky. I built this course because I found most tutorials inadequate. They show you how to build some flashy animation and then roll credits — never taking the time to make it responsive or figure out how it interacts with the rest of the page. There was nothing that showed the little gnarly bits that come with making a complete, professional-grade site."

## §5 Practice project

Still on the dark ground or returning to paper, a two-column block. Left: heading "BillNest: invoicing made simple" and copy: "To solve this problem, I invented a fake software company, BillNest. We build the BillNest marketing site from start to finish to show you how to take a site all the way to production. The course consists of twelve lessons split across three modules and goes beyond the canvas itself. I will show you how to integrate other tools, like a 3D scene editor and an interactive animation tool, without letting them slow the page down." Right: a labelled placeholder box, "Placeholder: BillNest homepage mockup with navigation, hero, pricing table and footer", with small mono annotations pointing at regions: "nav + flyout", "feature carousel", "pricing table", "scroll effects".

## §6 Skill level check

Heading: "How deep does it go?" A row of five selectable option chips, radio-style, labelled: "What is a canvas?", "I tried it a few times", "It is cool but I keep getting stuck", "Made a basic site", "I build sites for money". Selecting a chip fills it with ink and paper text; a response paragraph beneath updates. Default response: "Not gonna lie, it is fairly deep. If you are just getting started, you might struggle — check the free beginner lessons first. If you have started to bump up against the limits of what you can do, this is for you." For the first two options the response softens to recommend the free lessons; for the last two it confirms the course is aimed at them. Keep the exact wording of the default response; the alternates may be short paraphrases in the same voice. A repeated call to action follows: heading "Learn how to build your own ideas.", price "$129" with the same mono cohort note, and the yellow waitlist button.

## §7 Modules

Three module blocks, each with a large lowercase word, a bracketed mono range, and a paragraph. A thin progress-like bar under each block fills to a different proportion. The three words also appear as a small mono index row above the blocks: "make / polish / launch".

1. "Make [ Lessons 1 - 6 ]" — "Learn tactics for creating complex layouts by building a production-grade website from scratch. By the end of this module you will have a suite of dynamic, high-quality components you can reuse in your own sites."
2. "Polish [ Lessons 7 - 10 ]" — "Push beyond the limits of the canvas interface to create polished interactive visuals. By the end of this module you will have the tools to build custom components you could even sell on a marketplace."
3. "Launch [ Lessons 11 & 12 ]" — "Manage complexity at scale by learning strategies for large, content-driven sites. By the end of this module you will understand what it takes to launch a professional website to production."

## §8 Lesson overview

Heading "Lesson Overview" with a table-like list. Column labels in mono stone: "no.", "description", "topics", "level". Twelve rows, each with a two-digit number, a semibold title with a bracketed duration, a one-sentence description, and a set of small pill topic tags. Rows are separated by hairlines and alternate nothing; keep them flat. On mobile, topic tags wrap beneath the description and the column labels disappear.

1. 01 "Nav + Flyout Menu [17m]" — "Building the primary navigation bar and using variant transitions to create a flyout menu on hover." Topics: Animation, Layout, Scroll Effects, Variants, Breakpoints, Transitions.
2. 02 "Feature Carousel [14m]" — "Using component variants to cycle between features in the feature carousel." Topics: Animation, Layout, Variants, Breakpoints, Transitions.
3. 03 "Looping Overview Animations [18m]" — "Using appear animations to create the looping animations in the overview section." Topics: Layout, Breakpoints.
4. 04 "Scroll Carousel [14m]" — "Using scroll animations to build the scrolling feature carousel." Topics: Animation, Layout, Scroll Effects, Breakpoints, Transitions.
5. 05 "Pricing Component + Table [19m]" — "Using variables to build the pricing table and pricing component." Topics: Layout, Variants, Breakpoints, Transitions, Variables.
6. 06 "Border Gradients + Parallax [14m]" — "Polishing the site by adding animated border gradients and parallax floating discs." Topics: Animation, Scroll Effects, Variants, Transitions, Code.
7. 07 "Code Overrides [18m]" — "Using code overrides to augment the design and make parts of the site talk to each other." Topics: Animation, Events, Code.
8. 08 "Code Components [22m]" — "Using an AI assistant to create custom code components like a background effect and a custom form." Topics: Events, Variables, Code, AI.
9. 09 "Interactive Animations [14m]" — "An introduction to interactive animation files and how to integrate them with the canvas." Topics: Animation, Variants, Transitions, Variables, Code.
10. 10 "3D Scene Animations [14m]" — "An introduction to creating an interactive 3D scene and integrating it into the page." Topics: Animation, Embeds, 3D, Performance.
11. 11 "Content Management [17m]" — "Working around some of the current limitations of the built-in content system." Topics: Layout, Variants, Variables, CMS.
12. 12 "Integrations, Accessibility & Performance [16m]" — "Add custom analytics, improve accessibility and troubleshoot performance issues." Topics: Code, Embeds, Performance, CMS, Accessibility.

## §9 What is in the box

Heading: "What's in the box?" Five file-like cards in a row on desktop, stacked on mobile, each styled like a document icon with a mono filename and a short description: "Lessons — 12 video lessons"; "Template file — the complete BillNest site template"; "Starter file — basic components, colour and text styles"; "Design file — 14 pages of designs and diagrams"; "Scene file — 3D hero animation"; "Motion file — all 6 interactive animations". That is six items; lay them out as a three-by-two grid on desktop. Each card is a labelled placeholder with a simple document glyph drawn in hairlines.

## §10 Testimonials

A masonry-like wall of quote cards on paper grey, hairline borders, 14px text, with a semibold name and a stone role line. Six quotes, all fictional:

- "Mara is an absolute magician with the canvas. She has done stuff I did not think could be done without code. I got a sneak peek of this course and it seems really solid." — Priya Nair, Creator of a front-end newsletter
- "This is the deep course I have been looking for. Many courses teach the whats but rarely the whys. Mara covers the whys, with clear diagrams explaining why components need to be structured in certain ways." — Tomas Lind, Student
- "Precisely the training I was seeking. It goes beyond the basics, transforming a simple site into something truly exceptional, and extends past the canvas into other valuable tools." — Alexis Moreau, Student
- "If you want to level up your skills and learn far more efficient approaches while peeking under the hood of code components, this is the best course around. Fuzzy concepts suddenly become crystal clear." — Daniel Osei, Student
- "Not only is Mara an expert, she is an elite teacher with a real gift for making complex topics feel simple." — Miriam Castell, Creator of a design academy
- "I loved doing more complex components with clear explanations, especially thanks to the diagrams and tips. I also learned techniques combining the canvas with animation, 3D, content and analytics tools." — Vincent Lau, Student

## §11 Who this is for

Heading: "Who is this for?" Intro: "It is aimed at people who want to use the canvas in some professional capacity." Four cards in a two-by-two grid: "Freelancers — Take your skills to the next level and have the confidence to build anything your clients need."; "In house — Get the tools to produce a high-quality site for your business at a larger scale."; "Startups — Grab attention with your landing page without spending months building it."; "Portfolios — Stand out from the template crowd with a well-crafted personal portfolio."

## §12 Frequently asked questions

Heading "FAQs". An accordion list of sixteen questions, hairline separated, question at semibold 14px with a plus marker at the right. Only one answer open at a time is acceptable; opening behaviour timing is not recorded, so keep it instant or use the measured opacity row in section 8A. Questions and answers:

- "Do you offer purchasing power parity?" — "Yes, but you will need to email hello@gridforge.example."
- "Can I purchase multiple licences for my team?" — "Yes, I will onboard your team manually. Email hello@gridforge.example and I will sort it out."
- "Can I get reimbursed for this course from my employer?" — "Sure, but it depends on your employer. I am happy to help out in any way I can."
- "Where is this course hosted?" — "On a course platform designed primarily for cohort-based courses, though this one is self-paced."
- "Is this a cohort based course?" — "No, it is not. You are free to take the course at your leisure and you will never lose access."
- "How long will it take to complete the course?" — "There are about three and a half hours of videos, but the information is dense. Building everything would take one to two weeks of spare time."
- "Are there assignments or projects?" — "Nope. The BillNest build is the project."
- "Do I need to know how to code?" — "No. Two lessons get code-heavy, but I walk through the basics and we use an AI assistant for some of it."
- "Is there a community group?" — "Yes. We have a thriving community where people share their work and I post monthly freebies."
- "What if I get stuck?" — "Ask for help in the course community, where I will be hanging out alongside other participants."
- "Is this beginner friendly?" — "Not really. It can be quite deep at times. You will get the most from it if you have already played around with the canvas."
- "I am already pretty good. What will I get out of this?" — "I have yet to find someone who did not learn anything. We also go beyond the canvas into integrating tools."
- "What if I do not like the course? Can I get a refund?" — "Sure, not a problem. You will lose access to all the course assets though."
- "Will there be updates to the course?" — "There already have been a few. I cannot promise anything, but you will have access to updates for the life of the course."
- "How long will I have access to the course assets?" — "For as long as you want. The videos are not downloadable, so you will need to keep logging in."
- "Is this an official course from the tool maker?" — "Nope, but the team behind the tool has been incredibly supportive."

## §13 Closing call to action and footer

A final centred block: heading "Learn how to build your own ideas.", price "$129" with mono note "*enrolment opens in cohorts", yellow waitlist button, and a line "Taught by Mara Venn". Beneath, small text: "Already bought the course? Log in here", with "Log in here" as a link-blue link to https://gridforge.example/login. Footer: hairline top border, wordmark left, mono links right: "resources", "lessons", "faqs", and "hello@gridforge.example". No social icons, no legal wall of text; one small mono line, "gridforge — a fictional course page".

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. The homepage stylesheet itself declares no transition or animation durations; all rows below come from rendered capture at desktop 1440 by 900 and mobile 390 by 844. Easing curves are reproduced exactly as measured. Rows marked not recorded must stay instant.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Page load, after 1000ms delay | Hero media block | Opacity and transform settle into place, fill both | 600ms | cubic-bezier(0.44, 0, 0.56, 1) |
| Scroll into view | Section blocks and cards, the most frequent reveal | Fade and rise reveal | 560ms | linear |
| Scroll into view | Headings and larger blocks | Fade and rise reveal, slower variant | 800ms | cubic-bezier(0.44, 0, 0.56, 1) |
| Scroll into view, staggered | List rows and small items, 150ms or 250ms delay | Fade and rise reveal, short variant | 460ms | linear |
| State change | Form-adjacent panels and inputs | Opacity cross-fade | 750ms | cubic-bezier(0.25, 0.1, 0.25, 1) |
| State change | Transparent overlay panel | Opacity cross-fade, slower | 1000ms | cubic-bezier(0.25, 0.1, 0.25, 1) |
| Mobile layout change | Expanding rows and inputs | Width and min-width resize | 300ms | ease |
| Mobile state change | Small panels | Opacity cross-fade | 250ms | ease |
| Hover on cards and links | Tutorial cards, nav links | Border and colour emphasis | not recorded | not recorded |
| Click on skill chips | Skill level selector | Fill swap and response text change | not recorded | not recorded |
| Click on FAQ rows | Accordion answers | Expand and collapse | not recorded | not recorded |
| Ambient loops | Rotated stickers, floating discs | Any continuous loop | not recorded | not recorded |

Instant zero-duration style sets with 150ms and 250ms delays were also observed for small text spans; treat those as staggered state sets, not visible animation. A single long 10000ms linear animation on the hero media block was observed alongside the 600ms settle; do not reproduce a ten-second drift unless it is invisible at rest. Loading spinner rotations were excluded as artifacts and must not be recreated as page motion.

## Responsive

Measured breakpoints: desktop at 1200px and above, tablet from 810px to 1199px, mobile at 809px and below. Desktop uses multi-column grids for tutorial cards, the box contents, testimonials, and audience cards, with the price block beside the course introduction. Tablet narrows gutters and drops grids to two columns where they were three. Mobile stacks everything to one column in document order: hero copy, placeholder, tutorial cards, dark course block with price beneath the heading, practice project, skill chips wrapping to multiple lines, modules, lesson rows with tags wrapped under descriptions, box cards, testimonials, audience cards, FAQs, and the closing call to action. Display type steps down from 64px; keep headings at or below 40px on mobile so lines do not overflow. The lesson table column labels are hidden on mobile. Rotated stickers remain but must not overlap body text. Both desktop and mobile rendered captures completed with genuine motion events, so the responsive behaviour above is verified at 1440 by 900 and 390 by 844; intermediate widths between the measured breakpoints are not separately verified.

## What does not exist

- No checkout, cart, payment form, or account dashboard. The waitlist and log-in links are placeholders.
- No playable video, audio, or embedded third-party media anywhere.
- No search, filtering, or sorting of lessons; the syllabus is a static list.
- No blog, newsletter archive, or additional pages beyond in-page anchors.
- No comments, ratings, progress tracking, certificates, or student profiles.
- No consent banner, chat widget, pop-up, or sticky sales bar.
- No dark-mode toggle; the dark course section is a fixed design block.
- No real instructor, student, company, or price from any existing course.

## Build

Build one self-contained page. Semantic landmarks: header, main with labelled sections matching the headings above, and footer. Use CSS custom properties for the seven palette colours and reuse them everywhere; do not introduce additional hex values. Implement reveals with an intersection observer adding a visible class, using the exact durations and easing curves from section 8A, with 150ms and 250ms stagger delays for list items. Respect reduced-motion preferences by disabling reveals and showing final states immediately. Skill chips are real radio inputs styled as chips, with the response region announced politely. FAQ rows are buttons controlling answer regions with expanded state attributes. Placeholder boxes carry visible labels and a dashed hairline border on paper grey. All links either anchor within the page or point to the example-domain addresses given. Keep total page weight light: no webfont downloads are required if system sans and mono stacks approximate the described voices.

## Verify

- Header, hero, tutorials, dark course block, practice project, skill check, modules, twelve lesson rows, box contents, six testimonials, four audience cards, sixteen FAQs, closing call to action, and footer all present in that order.
- Only the seven listed hex colours appear anywhere in the implementation.
- Display, section, card, body, and mono sizes match the measured scale in section 1.
- Reveal durations and easing match section 8A exactly; not-recorded interactions are instant.
- At 390px wide, nothing overlaps, lesson tags wrap, and the price block stacks under its heading.
- At 1440px wide, grids use their desktop column counts and the hero keeps generous empty space.
- Every placeholder is labelled, every link resolves to an in-page anchor or an example-domain address, and no consent banner or pop-up exists.
- Keyboard focus is visible on chips, FAQ buttons, cards, and links, and reduced-motion mode shows all content without animation.
