---
title: Vela Voice — Dictation That Types What You Meant
sourceUrl: https://aquavoice.com/
siteType: Tech & SaaS
author: tole
tags: dictation, voice-ai, saas, landing, product-demo
---

# Vela Voice — Dictation That Types What You Meant

## Role

You are a senior front-end engineer and interaction designer rebuilding a
single long-form product landing page for a fictional voice-dictation app.
You care about typographic restraint, soft glassy surfaces, and small,
precisely timed micro-animations inside simulated app windows. Everything
you build is self-contained: no external images, no external fonts, no
network calls. Every screenshot-like surface is a hand-built mock window
made of labelled placeholder boxes, text, and simple shapes.

## Goal

Recreate the page structure, visual hierarchy, section order, and motion
character described below as one responsive page. The product story is:
hold a key, speak naturally with filler words and self-corrections, release,
and clean finished text lands wherever the cursor already is. The page
proves this with a rotating hero scene of simulated app windows, a
side-by-side comparison against built-in dictation, an accuracy leaderboard,
feature demos for coding, writing, editing and hands-free sending, a
personal-dictionary demo, a meeting-notetaker banner, a mobile section,
testimonials, press reviews, a privacy section, four pricing tiers, and a
closing call to action above a dense footer.

## Rules

- Use only the seven measured colours listed in §1. Do not introduce any
  other hex colour anywhere in the build.
- All brand names, people, companies, products, prices, statistics and copy
  in this specification are fictional placeholders. Keep them fictional;
  do not substitute real names, real logos, or real review quotes.
- Media is always a labelled placeholder box (for example
  `[Placeholder: soft relief wallpaper]`), never a hotlinked image.
- Links and email addresses use the `.example` suffix only, for example
  `https://vela.example/pricing` or `hello@vela.example`.
- Do not build a cookie banner, consent dialog, or checkpoint of any kind.
- Motion timings come only from the §8A Motion Table. Anything marked
  "not recorded" must be implemented without invented durations: either no
  animation, or a plain state change.
- Respect `prefers-reduced-motion`: disable looping carets, washes, and
  staggered reveals, and show final states immediately.
- Keep the page honest and static: demos are scripted simulations, the
  microphone is never accessed, and no form actually submits anywhere.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum in the whole build:

- Paper white `#ffffff` — page background, cards, app-window surfaces.
- Ink `#090b0c` — primary text, dark pills, footer text.
- Mid grey `#666666` — secondary text, captions, muted labels.
- Signal blue `#4288ff` — links, active states, chart highlights, the
  sent-message bubble gradient's deep end.
- Mist grey `#f2f2f2` — recessed panels, table stripes, chip fills.
- Pale sky `#d2ecff` — soft blue washes behind demos and landed text.
- Meadow green `#2f9e44` — success ticks, positive deltas, "ready" states.

Surfaces are mostly white cards with a very soft top-light gradient feel,
hairline borders derived from ink at low opacity, and generous corner
radius: pills are fully rounded, cards sit around 16–24px radius, small
chips around 12–14px, app windows around 18–22px. Shadows are large, soft
and low-contrast; nothing has a hard drop shadow.

Type is a neutral grotesque sans throughout: tight tracking on headlines,
regular weight body text, medium weight for labels and buttons. Headlines
run roughly 36–44px on desktop, section titles around 30–36px, body copy
15–17px, UI text inside mock windows 13–15px, and micro-labels 11–12px.
A monospace face of similar neutrality is used for code snippets, keyboard
hints, timestamps, and chart numerals. Line height is compact in headlines
and comfortable (about 1.5) in paragraphs. Buttons are pill-shaped, ink or
white, with 14–15px medium text.

Layout rhythm: a centred column with wide side margins on desktop, sections
separated by large vertical whitespace, alternating plain white sections
with pale-sky or mist-grey demo panels. Breakpoints measured in the source
styles cluster at 640px, 768px, 810px, 1024px and 1280px; the 810px line
is the main desktop/mobile divide for the hero scene.

## Header and navigation

A slim fixed header, translucent white with backdrop blur, hairline bottom
border. Left: a small rounded-square logo placeholder
`[Placeholder: orb logo]` beside the wordmark "Vela". Centre: four nav
items — Features, Notetaker, Platforms, Resources — plus Pricing; the first
four open dropdown menus. Right: a quiet "Get started" text link and a dark
pill button "Start free". Dropdowns are white rounded cards (about 16px
radius) listing feature links with one-line descriptions. Hovering a nav
item fades its colour and background; menus animate as specified in §8A.
On narrow screens the centre nav collapses behind a menu button and only
the logo and the dark pill remain visible.

## Hero scene

The hero is a full-viewport staged scene rather than a plain headline
block. Behind everything sits a soft, pale relief-style wallpaper
placeholder `[Placeholder: pale sculpted relief wallpaper]` inside a large
rounded frame with a small inset margin from the viewport edges. Centred
near the top: the headline "Speak into your apps. Say it once." in two
short lines, followed by one supporting sentence: "Hold a key and talk.
Vela removes the filler and types where your cursor is." Under it, a row of
platform pills (Desktop, Laptop, Phone, Tablet) and a primary dark pill
"Start free" with a secondary white pill "Download".

Floating over the wallpaper is a rotating cast of simulated app windows —
a messaging thread, a code-editor prompt, a team-chat channel, a notes
page, an agent console, and an email composer. Each window is a white
rounded card with traffic-light dots, a title bar, and believable fictional
content. A glassy caption plate near the bottom centre shows the spoken
sentence appearing word by word ("um, oh and no onions, I'm like ten
minutes out"), then the window shows the cleaned result landing as a sent
message ("Oh, and no onions. I'm 10 minutes out."). A small badge reads
"Ranked first of fourteen dictation apps" and a stat chip reads "No edits
needed on most drafts". The scene cycles through the windows automatically;
a pause control sits in a corner. Caption words, bubble lift/fade, caret
blink and landed-text wash timings are in §8A.

## Press quote and comparison

Directly under the hero, a centred press quote in large type: "The only
dictation app we tested that reliably recognised dictated code." attributed
to a fictional reviewer at a fictional magazine, with a small external-link
glyph. Below it, a muted row labelled "Used by people at" with eight grey
logo placeholders `[Placeholder: company logo]`.

Then the comparison section. Heading: "Built-in dictation types the words
it hears. Vela types the sentence you meant." Two panels side by side show
the same spoken input. Left panel, labelled "Built-in dictation": one
run-on line keeping every filler and both changes of mind about a meeting
time and a budget figure. Right panel, labelled "Vela": a tidy short email
with a greeting, a numbered list of three items (book the bus for the
corrected time, send everyone the address, tell a colleague the corrected
budget), and a sign-off. A "Try it yourself" button sits under the panels,
followed by a second short press quote: "In contrast, it just works."

## Accuracy leaderboard

Heading: "The most accurate dictation app in our benchmark." Supporting
line explains an independent leaderboard of fourteen dictation apps ranked
by zero-edit rate — the share of drafts that needed no edits, higher is
better — with a "Read the results" link. The chart is a clean ranked list:
rank, fictional app name, a horizontal bar, and a percentage in mono type.
The fictional product leads at about 81%, followed by thirteen fictional
rivals descending to the mid-thirties for built-in dictation. The leading
row is highlighted in signal blue with a pale-sky wash; other bars are mist
grey with ink text. Rows are separated by hairlines. Bar-grow animation on
scroll was not recorded; render bars at final width (see §8A).

## Dictate anywhere, code, messages, writing

Heading: "If you can place a cursor in it, you can dictate into it." A grid
of small app-icon placeholders with generic labels — terminal, code editor,
chat, mail, notes, docs, spreadsheet, browser, messenger, issue tracker —
each a rounded square `[Placeholder: app icon]` with a 12px label. Three
tabs follow: Code, Messages, Writing.

The Code tab panel: heading "Prompt faster with your voice." Copy about
giving a coding agent the full spoken context, a "See voice coding" link,
and a simulated agent-console window showing a fictional refactor task, a
diff summary (+31 / −74), and the dictated prompt landing in the input:
"Add tests for the empty cart case." Two stat blocks beside it: "6 hours
saved weekly" and "230 words per minute". The Messages and Writing tabs
swap the panel content in the same frame; tab-switch timing is in §8A only
where recorded, otherwise it is a plain swap.

## Voice writing

Heading: "Think out loud." Copy: "Say the whole thought. Vela writes it as
fast as you talk." A simulated notes window shows a dictated announcement
landing as three clean sentences about a launch moving to Thursday, sign-up
shrinking from five screens to two, and a changelog link. A stat chip reads
"168 words per minute". The spoken caption plate and landed-text wash reuse
the hero motion pattern.

## Edit mode and hands-free sending

Heading: "Change it by saying so." Copy: "Select text and say what to
change. Vela rewrites it in place." Demo: a long run-on chat draft is
selected, the spoken instruction "make this a list" appears on the caption
plate, and the draft becomes three tidy bullets (pricing page live by
Thursday; a colleague has the changelog; email the beta list before
Friday). Word-out, word-rise and wash timings are in §8A.

Next heading: "Then say 'send it'." Copy explains the message is pasted and
sent with no hands on the keyboard, noting it belongs to the top tier. Demo:
a messaging window where words appear live in a floating glass panel, the
panel closes, the message "On my way. Save me a seat." lands as a blue
bubble, and a reply arrives. Panel in/out and message-in timings are in §8A.

## Key-term accuracy and personal dictionary

Heading: "Hears the product name, not the weather." Copy about key-term
accuracy on real technical speech, with a "How we tested" link. A small
bar chart compares five fictional speech models on share of clips with the
key term correct: the product near 97%, then rivals stepping down through
the seventies, sixties, fifties and low fifties. Dataset-size toggle chips
(10 / 50 / 500 clips) sit under the chart; switching datasets was not
recorded, so treat it as a plain state change.

Heading: "Teach it the words no model knows." Copy: add teammates, company
and codenames once; they sync to every device. A dictionary card lists
three fictional entries (a person's name with diacritics, a surname, a lab
name) plus an "Add word" field where a fictional project codename is added.
Below, the spoken line appears on a caption plate and the typed result
shows every name spelled correctly with correct punctuation. Tabs for
Dictionary, Replacements and Instructions sit above the card.

## Notetaker banner and mobile section

A wide banner panel: eyebrow "Notetaker", heading "Capture the meeting and
let your agent do the work.", platform line "Desktop · Laptop · Phone ·
Tablet", and a dark pill "Meet Notetaker". A placeholder box suggests a
meeting-notes interface `[Placeholder: meeting notes with action items]`
with a transcript column and a summary column; no bot joins the call.

Mobile section heading: "Vela. Now pocket-sized." Copy: "The same voice,
with a little more freedom. Reply, jot down an idea, or change your mind."
Two phone-frame placeholders `[Placeholder: phone dictation keyboard]` and
`[Placeholder: phone notes]` flank platform toggle chips and a store-badge
placeholder button `[Placeholder: app store badge]`.

## Testimonials and press reviews

Heading: "People use Vela for their most important work." A masonry-style
wall of short fictional social posts, each a white card with avatar
placeholder `[Placeholder: avatar]`, fictional name, fictional handle, and
one or two sentences praising accuracy, latency, coding prompts, or time
saved. Around fifteen cards, three columns on desktop. A second muted
"Used by people at" logo row appears above the wall. Card entrance
cascade was not recorded; render cards statically.

Heading: "What reviewers say." Three longer review cards from fictional
publications, each with publication name, two or three sentences of review
text, reviewer name and month. A "Read more reviews" link follows.

## Privacy and security

Heading: "Privacy and security." with a link to a fictional trust centre.
A grid of assurance cards: "Privacy Mode — dictation audio and transcripts
are not stored on our servers or used to improve our models"; two audit
badges as placeholders `[Placeholder: audit badge]`; "Built for sensitive
work" with a note about signing an agreement before handling protected
data; "Zero data retention — use only providers that do not retain data";
and "Business controls — team-wide privacy policies, retention rules and
single sign-on in one place", with small chips for billing, SSO and SCIM.

## Pricing

Heading: "Get started for free." Supporting line: free to start, unlimited
from a low monthly price, students get a large discount, a couple of
thousand free words and the first few meetings included, no credit card.
A Monthly / Annual toggle with a "save about a sixth" chip, and a student
discount chip. Four tier cards in a row:

- Free — "Try voice typing." $0 to start. Includes 2,000 words, first 3
  meetings, the standard model, deep context, and integrations.
- Pro — "Unlimited dictation." $9 per month billed annually. Everything in
  Free, plus 3 meetings a month, unlimited words, custom instructions and
  a personal dictionary.
- Max — "For power users." $17 per month billed annually. Everything in
  Pro, plus unlimited meetings, realtime mode, voice commands and early
  access.
- Business — "Vela for your team." $17 per seat per month billed annually.
  Everything in Max, plus team billing, single sign-on, usage reports,
  zero data retention and shared dictionaries.

Each card has a pill button ("Get started", "Get Pro", "Get Max", "Create
team"). Under the grid: "More than twenty users? Contact us" and a
"Compare plans" link. Toggle animation was not recorded; swap prices as a
plain state change.

## Closing call to action and footer

A final centred block repeating the hero line "Speak into your apps." with
platform pills and a dark "Start free" pill over the pale wallpaper
placeholder. The footer is dense and quiet: five link columns (Features,
Product, Platforms, Resources, Support) with fictional `.example` links, a
copyright line for the fictional company, Privacy and Terms links, a
language selector chip, and a "System status" link with a meadow-green dot.

## §8A Motion Table

Timings below are rendered-evidence first, then measured style values.
"Not recorded" means the motion was not observed and no duration may be
invented for it. Spinner and zero-duration no-op transitions are excluded
from the evidence and must not be replicated as decoration.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load / scene cycle | Caption plate words | Words fade in one by one, staggered | 120ms each, 120ms delay step | cubic-bezier(0.16, 1, 0.3, 1) |
| Scene cycle | Caption bubble | Bubble lifts and fades as result lands | 240ms, 360ms delay (a 2360ms-delay variant also occurs) | cubic-bezier(0.4, 0, 1, 1) |
| Scene cycle | Landed message text | Text lands with a slight overshoot settle | 400ms | cubic-bezier(0.22, 1.36, 0.35, 1) |
| Scene cycle | Landed text wash | Pale highlight wash sweeps and fades | 1500ms, 200ms delay | cubic-bezier(0.4, 0, 0.2, 1) |
| Scene cycle | Landed text block | Rises into place | 220ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Scene cycle | Sent message bubble | Bubble sends upward into thread | 300ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Always in demos | Text caret | Hard blink, no fade | 1060ms loop | steps(1) |
| Nav hover / click | Dropdown menu | Menu fades/slides in | 140ms | ease-out |
| Nav leave | Dropdown menu | Menu fades out | 100ms | ease |
| Hover | Nav items, links, buttons | Colour and background fade | 120ms | ease |
| Hover | Cards | Shadow and background deepen | 600ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Scroll into view | Section blocks | Opacity reveal, staggered 0–260ms | 600ms | cubic-bezier(0.32, 0.72, 0, 1) |
| Scroll into view | Section blocks | Transform rise paired with reveal | 650ms | cubic-bezier(0.32, 0.72, 0, 1) |
| Edit-mode demo | Replaced words | Old words fade out | 240ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Edit-mode demo | New words | Words rise in, staggered | 200ms, 60ms delay step | cubic-bezier(0.22, 1, 0.36, 1) |
| Edit-mode demo | Edited block | Highlight wash | 1200ms, 260ms delay | cubic-bezier(0, 0, 0.2, 1) |
| Dictionary demo | Typed result | Highlight wash over corrected names | 1200ms, 200ms delay | cubic-bezier(0.4, 0, 0.2, 1) |
| Dictionary demo | Caret | Hard blink | 1000ms loop | steps(1) |
| Hands-free demo | Glass panel | Panel slides/fades in | 300ms, 150ms delay | cubic-bezier(0.4, 0, 0.2, 1) |
| Hands-free demo | Glass panel | Panel slides/fades out | 300ms, 150ms delay | cubic-bezier(0.4, 0, 0.2, 1) |
| Hands-free demo | Sent message / reply | Message in; reply in after delay | 300ms; reply 300ms with 150ms delay | cubic-bezier(0.22, 1, 0.36, 1) |
| Voice-command demo | Glass label and return key | Label resolves, key presses in | 220ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Browser-window demo | Toolbar | Light sweep across toolbar | 550ms | cubic-bezier(0.22, 0.61, 0.36, 1) |
| Mobile hero cycle | Swapping headline item | Old item out, new item in | Out 120ms; in 200ms with 120ms delay | Out cubic-bezier(0.4, 0, 0.2, 1); in cubic-bezier(0.22, 1, 0.36, 1) |
| Mobile hero cycle | Swapped text | Rise, then highlight wash | Rise 220ms; wash 1300ms with 200ms delay | Rise cubic-bezier(0.22, 1, 0.36, 1); wash cubic-bezier(0, 0, 0.2, 1) |
| Hover | Underlined links | Underline colour fade | 240ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Scroll / state | Demo windows | Filter softens/sharpens | 300ms | ease |
| State change | Highlighted words | Text-shadow glow settles | 500ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Leaderboard scroll | Chart bars | Bar grow | not recorded | not recorded |
| Pricing toggle | Price figures | Monthly/annual swap | not recorded | not recorded |
| Testimonial wall | Cards | Entrance cascade | not recorded | not recorded |
| Dataset chips | Key-term chart | Dataset switch | not recorded | not recorded |

General motion character: fast 120ms interface feedback, a 200ms base and
320ms slow step for scene transitions, and long soft washes (1200–1500ms)
only for landed-text highlights. Nothing bounces except the 400ms landed
text settle, and nothing loops except carets.

## Responsive

Desktop evidence covers the full page at a wide viewport: hero scene with
floating windows, two-column comparison, three-column testimonial wall and
four pricing cards. Mobile observation only exercised the top of the page:
it showed the compact header, the stacked hero with swapping headline
items, caption plate and caret, and the hands-free panel animation, but it
did not scroll through or verify the below-fold mobile layout. Treat
below-fold mobile behaviour as inferred from the measured breakpoints
(640px, 768px, 810px, 1024px, 1280px), not as observed: stack the
comparison panels, leaderboard rows stay full-width with smaller numerals,
pricing cards stack one per row, testimonial wall becomes one column,
footer columns wrap two per row, and the hero wallpaper switches to a
portrait crop. Keep tap targets at least 44px. This inference must not be
presented as verified mobile behaviour.

## What does not exist

- No cookie banner, consent dialog, age gate, or checkpoint.
- No real microphone access, live transcription, or audio playback.
- No real logos, brand marks, product screenshots, or press photographs;
  only labelled placeholder boxes.
- No working checkout, account creation, or form submission; buttons are
  inert links to `.example` addresses.
- No dark-mode toggle, language switcher functionality, or search box.
- No video player; every demo is a scripted DOM simulation.
- No invented animation for leaderboard bars, pricing toggle, testimonial
  cascade, or dataset switching.

## Build

Build one self-contained page: semantic sections in the order above, a
fixed translucent header, the hero scene with a timed window rotation and
word-by-word caption plate, scripted demo panels for comparison, coding,
writing, editing, hands-free sending and dictionary, static charts with
final-width bars, testimonial and review cards, privacy cards, four pricing
tiers with a plain monthly/annual price swap, closing call to action, and
the five-column footer. Use only the seven palette colours, pill buttons,
16–24px card radius, and the §8A timings exactly where recorded. Gate all
loops and staggers behind `prefers-reduced-motion`. Keep every name, price,
statistic and quote fictional, and every link on an `.example` address.

## Verify

- Count distinct hex colours in the build: seven or fewer, all from §1.
- Check section order against this specification top to bottom.
- Confirm no real brand, person, product, or domain name appears anywhere,
  and every link or email ends in `.example`.
- Confirm there is no cookie banner and no external asset request.
- Step through the hero cycle: caption words at 120ms, bubble lift/fade at
  240ms after a 360ms delay, landed settle at 400ms, wash at 1500ms.
- Hover nav items: menu in at 140ms, out at 100ms, colour fades at 120ms.
- Scroll the page: reveals run 600ms opacity / 650ms transform with the
  recorded easing; leaderboard bars do not animate.
- Resize through 1280px, 1024px, 810px, 768px and 640px: layout stacks as
  described, with the understanding that below-fold mobile layout is
  inferred, not verified.
- Enable reduced motion: carets stop blinking, washes and staggers are
  skipped, and all demo end states are visible immediately.
