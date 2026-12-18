# Prompt — A Guide to Talking About Race (children's educational book)

## Role
Build a self-contained, accessible, single-screen interactive book experience.

## Goal
Recreate the observed dark full-screen scene: a tilted black book, handwritten-style title, dedication area, quiet footer, top-down view transition, and first open spread. Keep all behavior in one standalone HTML file.

## Rules
- Use the generic fictional title `A Guide to Talking About Race`; do not copy the source title or organization identity. Do not name or imply original authors, children, family members, publisher or creative studio.
- Keep subject matter accurate, age-aware and respectful. The book offers conversation prompts, not individualized professional advice. Do not portray any group as monolithic or make children responsible for fixing racism. Avoid claims of personal experience or invented endorsements.
- Replace the original personal dedication with neutral lines: `For families and educators` / `May every child grow in a world of fairness and respect.` No personal names or sign-off.
- Retain the closed book's dark cover, generic hand-drawn type, pale spotlight, dark wood-like ground and small serif subtitle. Use CSS-rendered original abstract bear-like figures only; do not copy source illustrations. Keep their signs as `I'M UNCOMFORTABLE` and `SO AM I.`
- Verified interactions: `Open book` moves from tilted cover to top-down; activating the cover then opens the first spread with a page-turn. Keep both keyboard accessible. Scrolling does nothing. Do not invent other book pages.
- Remove unlabeled controls and social-share actions because their behavior was unverified. Do not recreate the unobserved Resources panel. No cookie, popup, pricing, form, login, video, external asset or network call.
- Do not reproduce source author/agency/typeface credits or claim real authorship. Use generic `About this guide` as a static footer descriptor, not a link.
- Provide a responsive layout adaptation. Respect reduced motion by disabling floating/loading animation and presenting immediate transitions or final states.

## Replica Specification
### Settled closed-book view
Full viewport with dark ground and soft spotlight. Center a tilted, black closed book. Above it, small handwritten-style title: `HOW TO TALK ABOUT RACE WITH CHILDREN`. On the cover: `How to talk about race with children` with a hand-drawn circle around `How`, a simple arrow and underline, and subtitle `A simple illustrated guide`. At the bottom, neutral dedication: `For families and educators` / `May every child grow in a world of fairness and respect.` Footer: `A guide to thoughtful conversations` and `About this guide`.

### Top-down state
The accessible `Open book` button transitions the closed book to a top-down view. The cover remains closed and can then be activated by click, Enter or Space.

### First spread
Page one is pale pink with a subtle dot pattern, containing two simple original bear-like figures and signs `I'M UNCOMFORTABLE` and `SO AM I.` Page two heading: `FOR ADULTS & CHILDREN`. Use this neutral body copy: `Talking about race can feel difficult, especially when we worry about saying the wrong thing. It is okay to pause, listen, and keep learning together. Children notice differences and fairness. Adults can help by answering questions honestly, using respectful words, and making room for every child's perspective. A single conversation does not need to solve everything. Small, thoughtful conversations can help build understanding over time.`

## Acceptance
No original organization, author, family, child, agency, font-foundry or social identity. No copied personal dedication or invented testimonial. Book state controls work by mouse and keyboard. No external calls or hidden unobserved panel. Reduced-motion mode removes persistent float and respects transitions.
