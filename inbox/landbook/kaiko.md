---
title: Medora Clinical AI
sourceUrl: https://kaiko.ai
siteType: Health & Wellness
author: agot
tags: medical ai, product demo, document animation, privacy, evidence stats
---

# Medora Clinical AI

## Role

You are a senior front-end engineer and motion designer rebuilding the
homepage of a fictional medical AI assistant called Medora. Work from
measured values: every duration, easing curve, hex colour, breakpoint,
and scroll trigger below was read from the reference site's served HTML,
CSS, and JavaScript bundle, and cross-checked against rendered animation
events captured over the Chrome DevTools Protocol. Reproduce those
numbers exactly. Invent the brand, the example patient, the clinicians,
the statistics wording, and every image; nothing from the reference
brand may survive except the structure and the motion.

Capture status, stated plainly: the CDP capture succeeded on the third
attempt, using the domcontentloaded variant after a zero-event first
attempt and a proxy failure on the second, and recorded 318 rendered
animation events on the reference homepage, almost all of them from the
self-playing product demo in the hero. Mobile emulation at 390 by 844
reported a 38px headline and no horizontal overflow. No live visual
observation pass was available, so anything only a human eye could
confirm is labelled unobserved. Trust order where sources disagree: CDP
rendered first, then CSS measured, then JS literal. No video element
exists in the served HTML; the hero motion is a scripted interface demo,
not a film, and the rebuild must keep it that way.

## Goal

Recreate a calm, clinical product homepage. A slim navigation bar with
five links and one call to action opens the page. The hero pairs a short
trust statement with a living product demo: a patient case panel where
twelve document tiles are pseudonymised one by one, checked off with a
springy tick, and resolved into a case review with a summary, flagged
conflicts, and missing items. Three feature chapters follow, each with a
small interface vignette: everything in one view, ask a clinical
question, and letters drafted for you. An evidence chapter carries three
statistics and one clinician quote. A privacy chapter shows an answer
with cited sources, a pseudonymised identity card, and three assurance
blocks. A certification chapter lists three commitments. The page closes
with a final call to action, a talk-to-a-human line, and a footer with a
newsletter field. Every vignette is built from labelled placeholder
interface panels; no real patient data, no real clinician photograph, no
real institution name may appear. The example case is invented: a
sixty-five-year-old man with type two diabetes and reduced kidney
function, referred for a medication review, with a conflicting dosage
flagged across two documents and one missing ultrasound report. Amounts
and measurements are written in words or plain clinical units, never
with currency symbols, because the reference page carries no pricing.

## Rules

- Fictionalise everything: brand, patient, clinicians, institutions,
  journal names, and contact details. The contact address in the rebuild
  is hello@medora-health.example and it must appear mid-sentence, never
  as the final token of a sentence.
- No photographs of people. The clinician quote uses a labelled portrait
  placeholder with initials only.
- The demo animation is the centrepiece and its measured timings are
  contractual: 250ms document crossfades, 300ms tile state transitions,
  a 350ms overshoot tick, 500ms panel swaps, a 900ms spinner, and a
  1000ms blinking caret.
- Honour prefers-reduced-motion even though the reference stylesheet
  ships no reduced-motion block that the dissection could find; the
  rebuild adds the fallback and labels it as an addition.
- Keep the page readable with JavaScript disabled: hero statement,
  feature copy, statistics, and footer in source order, demo panel
  showing its final resolved state as static markup.

# Replica Specification

## §1 Palette and type

Measured palette, hex exact. Ink: #050505, with pure black #000000 for
the demo pills and caret. Paper: #FFFFFF. Warm cream surface: #F7EFF3.
Soft panel grey: #F5F3F1 and #F1F0F6. Hairline border: #E3E2EB. Muted
grey: #D9D9D9. Teal accent: #80CBC4, with a pale teal wash #CCEAE7 and a deeper tint
#C4DAD9. Peach
highlight: #FFC5A7 and amber #FFC57A, with a soft apricot panel #FFD49D.
Deep navy for dark sections: #041035, #0C1058, and near-black navy
#03052C. Radius census: 8px and 12px dominate cards, 999px and 100px for
pills, 38px for large panels, 4px and 3px inside the demo tiles.

Type system, measured from the served CSS. Display sans: a light grotesque
in the Magnetik family with a plain sans-serif fallback; substitute any
light grotesque and keep the reference family names out of the copy.
Secondary sans in the Aeonik family for interface text. A geometric sans
in the Space Grotesk family for numerals and labels. A serif, Georgia
fallback, for the evidence quote and selected headlines. Mono stack for
document names and source chips. Breakpoints measured: 480px, 600px,
768px, 1024px, 1366px, and 1921px, with hover styles gated behind a
hover-capable, fine-pointer media query. The mobile headline renders at
38px in emulation; desktop hero type is large, light, and tightly
lead, roughly two lines at the widest measure. Exact desktop headline
size was not isolated from the utility classes, so set it fluidly and
label the value an inference.

## §2 Navigation

A slim bar: wordmark left, links labelled Product, Model, Resources,
Insights Hub, Careers, and Security and Compliance, then a Contact link
and a filled pill button reading "Try Medora". The markup duplicates the
link set for the mobile menu. Nav links carry an underline that grows
from scaleX zero to one on hover, 1px tall, offset five pixels below the
text, transition transform 300ms cubic-bezier(0.33, 1, 0.68, 1), CSS
measured. Buttons transition opacity and transform at 300ms ease from a
resting scale of one; the pressed and hover scale values were not
isolated, so use a subtle 0.98 press scale and label it an inference.
Contact opens a slide-over panel rather than a page: the bundle contains
a modal timeline where the backdrop fades autoAlpha zero to one over
400ms with the house ease-out curve, and the panel slides from x one
hundred percent to zero over 1000ms with the same curve; closing runs
both at 400ms with the house ease-in curve. The house curves are custom
cubic paths measured in the bundle: ease-out is M0,0 C0.2,0 0.1,1 1,1,
ease-in is M0,0 C0.8,0 0.8,0.5 1,1, and ease-in-out is M0,0 C0.333,0 0,1
1,1. Register them under neutral names in the rebuild. A close icon
rotates ninety degrees over 600ms ease-in-out when toggled. The panel
holds a contact form with email validation; the exact fields beyond
email were not observed, so keep name, work email, organisation, and
message, labelled as inference.

## §3 Hero and the living demo

Hero copy: a two-line headline promising medical AI you can trust with
your case, one supporting sentence about pulling the record together,
answering questions, and drafting letters, and the same pill call to
action. Beside or below it, the demo panel plays itself on a loop. Three
tabs sit over the panel: Patient case, Clinical question, and a third
state; the back tab rests at opacity 0.8 and transitions opacity 300ms
ease. The sequence, reconstructed from markup, CSS, and the 318 captured
events: a status pill reads "Pseudonymising" with a spinner rotating
900ms linear infinite; twelve document tiles, each 38 by 38px with 3px
radius and a hairline border, cycle through pending, current, checked,
and pseudonymised states. Tile state transitions run 300ms ease across
opacity, border colour, and box shadow; the capture rendered these
dozens of times, including interrupted transitions at fractional
durations when states advanced quickly, which is expected behaviour and
not a defect to smooth away. Inside each tile, the document glyph and
its pseudonymised replacement crossfade at 250ms ease, rendered
twenty-two times each. The completion tick pops from scale 0.4 and
opacity zero to full size with opacity 200ms ease and transform 350ms
cubic-bezier(0.34, 1.56, 0.64, 1), the overshoot curve, rendered twelve
times each. Status pills enter and leave with opacity and transform at
200ms ease; the pill itself is black, white text, 24px tall, 100px
radius, 10px type. Panel content swaps use a grid stack where children
share one cell and crossfade opacity and colour at 500ms ease; the swap
container background and ring transition at 500ms
cubic-bezier(0.4, 0, 0.2, 1), rendered in the capture. A typing caret,
1px wide and 22px tall, blinks with a 1000ms steps(1) infinite keyframe
while answers draft. The resolved state shows "Case review ready", the
patient summary, five sources, a conflicting dosage flag, and a missing
report flag. The loop timing between phases was not isolated as a single
literal, so pace the phases to match the captured event density: tiles
advance roughly every half second, the resolved state holds several
seconds, then the loop restarts. Label the pacing an inference. Under
reduced motion, show the resolved state statically with a replay button.

## §4 Feature chapters

A transition line reads "From static files. To interactive records."
Then three chapters, each with a headline, two or three sentences, and
an interface vignette panel. Chapter one, everything in one view: tabs
labelled Summary, Timeline, and Source over a record panel, with a lab
result chip marked page one; copy explains that summary, timeline,
medication list, and inconsistencies sit in one view and any line jumps
to its source. Chapter two, ask a clinical question: a question about
monitoring frequency in a named condition, an answer citing a guideline
chapter, and copy promising answers from the record, guidelines, curated
knowledge, and trusted websites, each linked for checking. Chapter
three, letters drafted for you: a draft referral panel with a drafting
state and blinking caret, copy explaining that history, medication, and
recent results are already included and the clinician checks, adjusts,
and copies. Vignette panels reuse the demo motion vocabulary: 500ms ease
content swaps, 200ms ease pill entries, 300ms ease tile and chip states.
No separate chapter-specific durations were measured, so do not invent
any; scroll reveals for these chapters run through the same engine as
the contact panel, with durations in the bundle at 300ms, 500ms, and
600ms on the house curves, but their exact element mapping was not
isolated. Apply 600ms house ease-out fades rising sixteen pixels at top
eighty percent viewport entry and label the mapping an inference. Smooth
scrolling is present in the bundle through a Lenis-style scroller;
reproduce gentle smoothing or omit it under reduced motion, and never
let it break anchor jumps or keyboard scrolling.

## §5 Evidence chapter

Headline: medicine runs on evidence, so does the product, with the brand
name swapped for Medora. Three statistics in large geometric numerals: a
third less preparation time, four hundred and fifty plus healthcare
professionals using the product, and perceived frustration halved. Each
statistic carries a small source line; in the rebuild the sources are
fictional journal-style citations with invented author initials, years,
and volume numbers, clearly generic. One clinician quote sits between
the statistics, set in the serif, with a fictional name, a fictional
role such as head and neck surgeon at a fictional cancer institute, and
a labelled portrait placeholder. A pill call to action repeats under the
quote. Count-up animation for the numerals was not isolated in the
bundle or the capture, so either render the numerals statically or count
up over 600ms house ease-out and label it an inference; do not present
a count-up as measured. The statistic values themselves are content, not
motion, and must be rewritten as fictional but equivalent claims.

## §6 Privacy and certification chapters

Privacy headline: patient data is protected and hosted in Europe, with
the region kept generic in the rebuild. Three blocks. First, every
answer cites its source: a small answer panel shows a drafting state, a
finished answer flagging a dosage that is too high for the current
kidney function value, and a sources count of six. Second, privacy built
in: an identity card shows a fictional patient name and date of birth
being pseudonymised, with the name and date replaced by tokens; the
transition reuses the 250ms ease crossfade from the demo tiles. Third,
built and run in Europe: copy about building its own model and running
both model and system on regional servers. Certification headline:
proven, not promised. Three commitments with short paragraphs:
independently certified to two named standards verified by external
audit, your data stays yours under regional data law, and the decision
stays human with every output traceable to its source and conformance to
the regional AI act. Standards and law names are generic descriptors in
the rebuild, not copied badges. Dark navy panels from the palette,
#041035 to #03052C, carry this chapter; exact panel assignment was not
observed live, so assign the darkest surface here and label it an
inference. Motion stays inside the measured vocabulary: 500ms swaps,
300ms states, house-curve reveals.

## §7 Closing call to action and footer

A final headline repeats the trust promise, the pill call to action
returns, and a human line invites a conversation with a named fictional
person, with a Get in touch link opening the same slide-over panel as
the navigation contact. Footer columns: what we do with Product, Model,
and Insights Hub; company with Careers and Contact; community with three
social and code links; quality standards with one certification line.
Legal row: copyright with the fictional company name, Privacy Policy,
Terms of use, Cookie settings, and Back to top. A newsletter block holds
an email field, a privacy agreement line, and a Subscribe button.
Validation copy in the bundle asks for a correct email address; reuse
that register with fictional wording. The contact line reads: write to
hello@medora-health.example and a clinician on the team replies. That
sentence shape, address mid-sentence, is required wherever the address
appears. Back to top behaviour was not measured; use the smooth scroller
or native smooth scrolling, instant under reduced motion.

## §8A Motion Table

Every row names its source. CDP rendered beats CSS measured beats JS
literal. Capture outcome for this page: success on attempt three with
the domcontentloaded variant, 318 rendered animation events, mobile
headline 38px, no horizontal overflow.

| # | Element and trigger | Property, from to | Duration | Delay or stagger | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Demo document glyph and pseudonymised glyph, phase advance | opacity crossfade inside 38px tile | 250ms | none | ease | CDP rendered, 22 plus 22 events; CSS measured |
| 2 | Demo tile states pending, current, checked, pseudonymised | opacity, border colour, box shadow | 300ms | none | ease | CDP rendered, dozens of events; CSS measured |
| 3 | Demo completion tick, tile resolves | opacity 0 to 1 | 200ms | none | ease | CDP rendered, 12 events; CSS measured |
| 4 | Demo completion tick, tile resolves | transform scale 0.4 to 1 | 350ms | none | cubic-bezier(0.34, 1.56, 0.64, 1) | CDP rendered, 12 events; CSS measured |
| 5 | Demo status pill, enter and leave | opacity and transform | 200ms | none | ease | CDP rendered; CSS measured enter and leave classes |
| 6 | Demo panel content swap, phase change | opacity and color, grid-stacked children | 500ms | none | ease | CDP rendered; CSS measured |
| 7 | Demo swap container, phase change | background-color and box-shadow ring | 500ms | none | cubic-bezier(0.4, 0, 0.2, 1) | CDP rendered, 4 events |
| 8 | Demo spinner, pseudonymising phase | rotation loop | 900ms | none | linear | CDP rendered, 1 event; CSS measured keyframes |
| 9 | Typing caret, drafting states | opacity blink, 1px by 22px | 1000ms | none | steps(1) | CSS measured keyframes |
| 10 | Demo back tab, hover and state | opacity from 0.8 | 300ms | none | ease | CSS measured |
| 11 | Demo fade panels, enter and leave | opacity | 200ms | none | ease | CSS measured enter and leave classes |
| 12 | Nav link underline, hover | transform scaleX 0 to 1, 1px, offset 5px | 300ms | none | cubic-bezier(0.33, 1, 0.68, 1) | CSS measured |
| 13 | Buttons, hover and press | opacity and transform from scale 1 | 300ms | none | ease | CSS measured; press scale unobserved |
| 14 | Contact panel backdrop, open | autoAlpha 0 to 1 | 400ms | 0ms | house ease-out M0,0 C0.2,0 0.1,1 1,1 | JS literal timeline |
| 15 | Contact panel, open | x 100 percent to 0 | 1000ms | 0ms | house ease-out | JS literal timeline |
| 16 | Contact panel and backdrop, close | x to 100 percent, autoAlpha to 0 | 400ms | 0ms | house ease-in M0,0 C0.8,0 0.8,0.5 1,1 | JS literal timeline |
| 17 | Panel close icon, toggle | rotation 0 to 90 degrees | 600ms | none | house ease-in-out M0,0 C0.333,0 0,1 1,1 | JS literal |
| 18 | Chapter reveals, scroll entry | opacity and rise | 600ms | none | house ease-out | Unobserved mapping; durations exist in bundle, label inference |
| 19 | Smooth scrolling, wheel and touch | eased scroll position | continuous | none | library default | JS literal library presence |
| 20 | Demo loop pacing between phases | phase advance roughly every half second, resolved hold | inferred | inferred | none | Unobserved; paced to captured event density |

Libraries, verified from the bundle: a GSAP-style tween engine with
custom ease registration and a scroll-trigger plugin, a Lenis-style
smooth scroller, and a Vue-style component framework whose enter and
leave classes produce rows 5 and 11. No slider library and no video
player are present. Free alternatives with identical numbers: the Web
Animations API for the demo state machine, CSS transitions for rows 1 to
13 exactly as measured, and native smooth scrolling in place of the
scroller library. Reduced-motion fallback, added by the rebuild because
none was measured: demo shows its resolved state with a manual replay,
caret stops blinking, panel slides become fades at 200ms, smooth
scrolling is disabled, and reveals appear in place.

## Responsive

Breakpoints at 480px, 600px, 768px, 1024px, 1366px, and 1921px. Mobile
emulation at 390 by 844 rendered a 38px headline with no horizontal
overflow; keep both. Below 768px the navigation collapses to the
duplicated mobile link set behind a menu button, hero copy stacks above
the demo panel, feature vignettes stack under their copy, and the three
statistics stack vertically. Demo tiles stay 38px; if the twelve-tile
grid wraps, it wraps inside the panel without shrinking tiles below
32px. Hover-gated styles stay behind the hover-capable, fine-pointer
query so touch never sticks. The contact panel is full width on phones
and a right-hand sheet on larger screens, sliding on the same 1000ms
house ease-out. Footer columns wrap two-up then one-up. Touch targets
for tabs, pills, and buttons stay at least 44px tall even where the
visual pill is 24px, by padding the hit area.

## What does not exist

No pricing, plans, or checkout. No video, film, or animation file; the
hero motion is a scripted interface demo. No real patient data, real
clinician, real institution, or real journal citation may be carried
over. No search, no account login, no language switcher was measured. No
reduced-motion block was found in the served CSS, so the fallback in
this specification is an addition, not a replica. The demo loop pacing,
chapter reveal mapping, desktop headline size, contact form fields
beyond email, and dark panel assignment are unobserved and must be
labelled as inferences wherever the build commits to them.

## Build

Build one self-contained page. Structure in order: navigation, hero with
demo, transition line, three feature chapters, evidence chapter, privacy
chapter, certification chapter, closing call to action, footer, contact
slide-over. Implement the demo as an explicit state machine with the
phases pseudonymising, checking, and resolved, driving tile states,
glyph crossfades, ticks, pills, and panel swaps at the measured
durations. Register the three house curves under neutral names and use
them for the panel and reveals. All copy is fictional and written for
Medora; the example case, statistics, quote, and citations are invented
equivalents. Placeholder interface panels carry visible captions naming
what they stand in for. The contact line reads: write to
hello@medora-health.example and a clinician on the team replies. That
sentence shape, address mid-sentence, is required wherever the address
appears.

## Verify

Watch the demo loop and confirm 250ms glyph crossfades, 300ms tile state
transitions, the 350ms overshoot tick on cubic-bezier(0.34, 1.56, 0.64,
1), 200ms pill entries, 500ms panel swaps, the 900ms linear spinner, and
the 1000ms steps(1) caret. Hover nav links and confirm the 300ms
cubic-bezier(0.33, 1, 0.68, 1) underline. Open contact and confirm the
400ms backdrop fade, 1000ms panel slide on the house ease-out, 400ms
close on the house ease-in, and the 600ms close-icon rotation. Emulate
390 by 844 and confirm a 38px headline and no horizontal overflow.
Enable reduced motion and confirm the demo rests in its resolved state
with a working replay. Search the finished file for the reference brand
root, real person names, and real institution names; the count outside
the source link must be zero.
