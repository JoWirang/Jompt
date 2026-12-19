---
title: Petalwork Browser
sourceUrl: https://strawberrybrowser.com/
siteType: Tech & SaaS
author: agot
tags: ai-browser, companions, saas, productivity, landing-page
---

# Petalwork Browser

## Role

You are a senior front-end engineer and motion designer rebuilding a
fictional marketing homepage for Petalwork Browser, a desktop browser with
built-in artificial-intelligence companions who work inside ordinary tabs.
Build one self-contained page with semantic markup, one style block, and
one script block. No external fonts, images, video files, icon libraries,
or network requests. Every visual that would normally be a screenshot,
logo, avatar, or product film is a labelled placeholder panel drawn with
CSS shapes, gradients, borders, and text.

## Goal

Recreate the structure, hierarchy, density, and movement of a long,
bright, product-led landing page: a fixed header, a centred hero over a
fading ambient grid, a large browser-window mockup with a working chat
panel, a scrolling company strip, a rotating “hire a colleague” headline,
a second large headline about the size of the web, five companion cards,
a four-part feature gallery, a three-step start section, a comparison
between ordinary chatbots and this browser, an expanding foundation-layer
explorer, testimonials, a safety section, an eight-question accordion,
a final call to action, and a four-column footer. Copy below is fictional
and must be used as written. Motion values are exact; do not replace them
with vague fades.

## Rules

- Use only the fictional brand Petalwork, the fictional people, companies,
  companions, and prices written in this specification.
- Amounts are written in words. Never add a currency symbol or a currency
  code anywhere on the page.
- Contact routes are fictional: write to hello@petalwork.example for a
  reply, and link partner enquiries to partners.petalwork.example in the
  footer text, always mid-sentence so the address never ends a sentence.
- No photographs of people. Testimonial portraits and companion avatars
  are labelled circular placeholders with initials only.
- The hero film area is a labelled animated placeholder, not a real
  video element. Its internal timer and reply text advance by script.
- Keep every interactive control keyboard reachable, with a visible focus
  ring of two pixels in #2563eb offset by two pixels.
- Honour reduced-motion preferences exactly as described near the end.
- Do not add pricing tables, sign-up forms, chat widgets, cookie banners
  with real consent logic, or any section not listed here. A static
  cookie notice strip may appear at the very bottom with three buttons
  that simply dismiss it.

# Replica Specification

## §1 Palette and type

Page background #ffffff, with soft section bands in #f4f4f5 and #fffefe.
Primary text #111111, secondary text #27272a, muted text #71717a, faint
captions #9ca3af. Hairlines use rgba(0,0,0,0.06), rgba(0,0,0,0.10), and
rgba(15,23,42,0.16) for the hero frame border. Dark panels use #0f172a,
hovering to #020617. Browser-window traffic dots are #ff5f57, #febc2e,
and #28c840. Companion accent colours: blue #2563eb, green #16a34a,
purple #7c3aed, amber #d97706, rose #e11d48. Success ticks #16a34a,
warning text #b45309, error text #dc2626. Focus blue #2563eb. Selection
background #dbeafe with text #111111.

Type is a clean humanist sans stack: “Petalwork Sans”, system-ui,
-apple-system, “Segoe UI”, sans-serif, with a serif display option
“Petalwork Serif”, Georgia, serif reserved for one italic word in the
second headline. Body text is sixteen pixels with line-height 1.6.
Hero headline: clamp from forty-two pixels on small screens to about
sixty-four pixels on desktop, weight 480, letter-spacing -0.04em,
line-height 1.1, balanced wrapping, maximum width ten em. Section
headlines are thirty-two to forty-four pixels, weight 520,
letter-spacing -0.03em. Eyebrows are twelve pixels, uppercase,
letter-spacing 0.18em, colour #71717a. Small print is thirteen pixels.
Buttons are fifteen pixels, weight 560. Code and timer text use a
monospace stack at thirteen pixels. Corner radii: hero frame thirteen
pixels, cards sixteen to twenty pixels, pills fully round, inputs
twelve pixels, small chips eight pixels. Shadows are soft and low:
0 1px 2px rgba(0,0,0,0.06) on cards, 0 24px 60px rgba(15,23,42,0.14)
under the hero window.

## §2 Header

A fixed header, sixty-four pixels tall, transparent at the very top and
gaining a white ninety-percent background plus a hairline shadow once
the page scrolls. Left: a small rounded-square logo mark in #111111 with
a white petal glyph drawn in CSS, followed by the wordmark “Petalwork”.
Centre navigation, fifteen pixels: Use cases, Pricing, Blog, About,
Contact. Right: a quiet “Account” text link, a dark pill button
“Download”, and on wide screens a secondary outlined pill “Get the
Desktop App”. Below nine hundred pixels the centre links collapse behind
a hamburger of two lines; opening it fades in a full-width white menu
panel under the header with the same links stacked at eighteen pixels.
Nav links darken from #27272a to #111111 on hover over three hundred
milliseconds. The header background settles in one hundred milliseconds
and its shadow in three hundred milliseconds, both with
cubic-bezier(0.45, 0, 0.55, 1).

## §3 Hero

Centred column, maximum width seventy-two rem, top padding about one
hundred forty pixels. Behind the top half sits an ambient grid canvas:
fine lines every forty-eight pixels in rgba(0,0,0,0.06), masked so it
fades toward the edges, flipped vertically, with an iris overlay that
opens on load. Eyebrow: “MEET PETALWORK” with wide letter spacing.
Headline, exactly two lines on desktop: “AI teammates that work
alongside you”. Subtext, twenty pixels, #27272a, maximum width forty-two
rem: “Petalwork is a browser with built-in AI companions that take real
work off your hands.” Two buttons: a dark filled pill “Download for
free” and an outlined pill “See how it works”. Under them, thirteen
pixel muted text: “Free to download · Windows and Mac”. A third quiet
link, “Contact Sales”, sits under the small print.

Below, the product window: a white frame, thirteen pixel radius, border
rgba(15,23,42,0.16), with a title bar holding the three traffic dots, two
tabs labelled “New Tab” and “Companion”, and an address pill reading
“petalwork.example/workspace” inside the mockup only. Inside, a chat
panel: a user bubble on the right, “Hi Alma, can you find me fifty new
leads for our browser?”, a companion reply on the left beginning “I will
use your connected tools to get the right leads for you”, a “Working
for” timer counting up in whole seconds, three action cards that float
gently, a checklist whose ticks appear in sequence, and a message input
at the bottom with placeholder “Queue a follow-up…”. Small circular
companion avatar placeholders flank the window on both sides, each with
an owner label pill that reveals shortly after load. A dark circular
replay button, background rgba(15,23,42,0.94) hovering to #020617, sits
at the lower right of the frame; pressing it restarts the timer and the
reply typing. The whole window is one labelled placeholder region with
an accessible name describing it as an animated product preview.

Entrance choreography on load, in this order: ambient grid reveals over
sixteen hundred milliseconds ease-out after a one hundred sixty
millisecond delay; the iris overlay opens over twenty-two hundred forty
milliseconds with cubic-bezier(0.16, 1, 0.3, 1); the headline rises and
fades over four hundred milliseconds with the same curve; the subtext
follows over five hundred milliseconds after sixty milliseconds; the
button row over five hundred milliseconds after one hundred twenty
milliseconds; the product window over six hundred milliseconds after
one hundred eighty milliseconds. Nothing bounces; everything settles.

## §4 Company strip

Directly under the hero, a centred caption: “Trusted by fast-growing
companies worldwide”. Beneath it a single-row marquee of eight fictional
company wordmarks in muted grey, set in varied weights so the row reads
like logos: Northfield, Caldera Labs, Brightpath, Fernwood, Alto Group,
Meridian Health, Kite and Co, Solstice. The track scrolls continuously
and loops seamlessly by duplicating the list; one full pass takes sixty
seconds, linear, infinite. Edge masks fade the row into the page
background on both sides. Hovering pauses nothing; the strip is
decorative and marked aria-hidden, with the caption carrying the meaning.

## §5 Hire a colleague

Section headline built from animated letters: “Hire your first AI
colleague”, where the word “first” cycles to “next” and then “tenth”
and back. Each letter enters with a four hundred eighty millisecond
letter-in animation, delay sixty milliseconds plus twenty-two
milliseconds per letter index, so the word ripples left to right.
Under the headline, two lines: “In Petalwork you can hire or create AI
companions. Companions learn your preferences and workflows, and can
start working for you around the clock.” A pill button “See how it
works” follows. Below, three selectable pills labelled Sales, Marketing,
and Founder; the active pill widens smoothly while its background and
text colour cross-fade, and a small preview card under the pills swaps
its one-line summary for the chosen role: Sales finds and writes to
qualified leads, Marketing drafts channel posts in your voice, Founder
prepares briefs and follow-ups. Pill width animates over two hundred
forty milliseconds with cubic-bezier(0.2, 0, 0, 1); background and colour
over four hundred milliseconds ease. Word swaps inside the headline use
a two hundred forty millisecond script-driven animation per word.

## §6 The size of the web

Second large headline, centred: “There are one point eight billion
websites, Petalwork can use them all”, with “all” in the serif italic.
Supporting text: “As a browser, Petalwork works as a shared workspace
for you and your AI assistant. It feels instantly familiar, and gives
your companion access to everything it needs to assist you like no other
tool.” Under it a wide prompt bar, rounded sixteen pixels, with the
placeholder “Automate anything…” and a dark circular submit arrow.
Submitting does nothing except show a small inline note, “This preview
does not run tasks”, fading in over one hundred fifty milliseconds.
Around the prompt bar, three small floating mini-windows labelled Chat,
Sheet, and Website drift on slow float loops of forty-eight hundred,
fifty-six hundred, and sixty-four hundred milliseconds, ease-in-out,
infinite, with negative delays of minus sixteen hundred, minus eight
hundred, and minus thirty-two hundred milliseconds so they never move in
unison. A hand-pointer placeholder travels between them on a ten second
loop. The spreadsheet mini-window contains a tiny table whose rows fill
in sequence on a ten second cycle, with a companion cursor gliding
across cells, copy and paste labels appearing, and a soft glow pulsing
over twenty-four hundred milliseconds.

## §7 Official companions

Headline: “Hire one of our official companions”. Five cards in a row on
desktop, wrapping to two and then one column. Each card: a circular
avatar placeholder with initials, a role title, one sentence of outcome,
and two actions, a dark pill “Hire” plus the companion name, and a quiet
“Learn more” link whose arrow nudges four pixels right on hover over
one hundred sixty milliseconds ease-out.

- Sales Alma — “Get one hundred qualified leads with outreach written in
  your voice, ready to send.” Accent blue #2563eb.
- Talent Bruno — “Get ten strong candidates, each researched and scored
  against what your team needs.” Accent green #16a34a.
- Executive Elif — “Get a brief every morning, replies drafted in your
  voice, and follow-ups that do not slip.” Accent purple #7c3aed.
- Marketing Felix — “Find what worked for you, then get posts in your
  voice for every channel.” Accent amber #d97706.
- Consulting Greta — “Turn every client call into a proposal, and start
  every kickoff with the research done.” Accent rose #e11d48.

A sixth card, dashed border, invites “Create your own”: “Create a
teammate with its own look, built around your process and schedule”,
with a “Start from scratch” button. Under the grid, a centred link:
“See all official companions”. Cards lift two pixels and deepen their
shadow on hover over two hundred milliseconds ease-out. Owner label
pills on the first three cards reveal over three hundred sixty
milliseconds with delays of zero, ninety, and two hundred seventy
milliseconds when the section enters the viewport, then float on loops
of forty-seven hundred, fifty-three hundred, and sixty-seven hundred
milliseconds with negative delays.

## §8 The full stack in one place

Headline: “Your entire AI stack in one place”. Four large feature panels
in a two-by-two grid, each with a miniature animated scene drawn in CSS
and a heading plus two lines of copy.

First, “Create Beautiful Visuals”: “Create branded slide decks, posters,
infographics, and dashboards based on any source on the web, even behind
login walls.” Its scene shows three slide placeholders floating on loops
of forty-two hundred, forty-six hundred fifty, and fifty-one hundred
milliseconds, with a shine sweeping each slide over forty-eight hundred
milliseconds linear, delays zero, nine hundred, and eighteen hundred
milliseconds.

Second, “Automated Meeting Notes”: “Bring Petalwork with you in meetings
to take notes, summarise, and automate follow-up actions, without a
meeting bot.” Its scene shows a transcript card, a “Transcribing”
label, a forty-five minute marker, listening-wave bars pulsing over
five hundred seventy-five milliseconds ease-in-out, infinite alternate,
with negative delays of minus seven hundred, minus two hundred eighty,
and minus nine hundred twenty milliseconds, and a row of meeting
platform chips whose icons loop over twenty-one hundred milliseconds.

Third, “Work on Autopilot”: “Set up recurring tasks to put your work on
autopilot. If it can be done in a browser, you can automate it.” Its
scene is a when-then diagram: trigger chips for a new email, a channel
message, and a meeting ending, connected by a travelling pulse dot on a
sixteen hundred millisecond linear loop to action chips for creating a
task, adding a lead, and saving notes. Action cards float over
forty-six hundred fifty milliseconds ease-in-out with a minus nine
hundred millisecond delay, and an incoming-email card over forty-two
hundred milliseconds. A completed frame and its check notes cycle over
seven thousand milliseconds ease-in-out infinite, loading dots spin over
nine hundred milliseconds in eight steps, and case cards roll through
over twenty-one thousand milliseconds with cubic-bezier(0.22, 1, 0.36, 1).

Fourth, “Superhuman Memory”: “Petalwork memorises details, habits,
people, and projects, so that every chat has full context.” Its scene
shows memory chips for people, projects, and preferences gathering into
one panel, with app icons fading and unblurring over four hundred fifty
milliseconds with cubic-bezier(0.45, 0, 0.55, 1) at scattered delays
between about thirty and seven hundred milliseconds when the panel enters
the viewport. That scatter is intentional; do not synchronise the icons.


## §9 Get started in minutes

Headline: “Get started in minutes”, subtext: “Trying Petalwork is easy,
fast, and requires no commitment.” Three numbered steps in a row.
Step one, “Install Petalwork”: “Install the desktop app for free.”
Step two, “Move over from your old browser”: “Bring your bookmarks,
passwords, and extensions with you”, with three chips labelled
Extensions, Bookmarks, and Passwords. Step three, “Meet your
companion”: “Explore personalised use cases together.” 
## §10 Chatbots compared with this browser

Two side-by-side panels. Left, muted, headed “Working with chatbots”:
a mock chat asking for potential customers, an answer listing three
fictional companies, Northfield in developer tools, Caldera in design
software, and Brightpath in team knowledge, then three limitation rows
with small crosses: “Struggles to work in your tabs”, “Limited to app
connectors”, “Everyone works in isolation”. Right, bright, headed
“Working with Petalwork”: a mock browser tab controlled by companion
Alma, a task card reading “Find the right companies”, a status line
“Working on task” with “Take over” and “Stop” buttons, a spreadsheet
being updated, and three benefit rows with green ticks: “Built to work
in your tabs”, “Powerful research across any website”, “Built-in team
collaboration”. The user bubble in the right panel springs in over three
hundred eighty milliseconds, opacity with cubic-bezier(0.22, 1, 0.36, 1)
and transform with the slight overshoot curve
cubic-bezier(0.22, 1.2, 0.36, 1). The answer area expands its grid rows
over the same three hundred eighty milliseconds. Below the panels, two
comparison cards: “Petalwork compared with a leading chatbot” and
“Petalwork compared with a second assistant”, each with one sentence
and a “Read comparison” link. Do not name real rival products.

## §11 A new foundation for your work

Headline: “A new foundation for your work”. Left, a stack diagram: six
layer buttons stacked vertically, labelled Browser, Tools, Context,
Memory, Team, and Petalwork. Right, a description panel. Selecting a
layer expands that button, recolours its border, and swaps the panel
text. Layer button border colour, padding, and width animate over six
hundred milliseconds with cubic-bezier(0.4, 0, 0.2, 1). Description rows
expand over six hundred milliseconds with the same curve, and individual
words in the incoming description fade and unblur over one hundred forty
milliseconds ease-out, or two hundred twenty milliseconds for the
selected layer. Panel copy, exactly:

- Browser — “Your everyday browser becomes the place to work with AI,
  use your tools, and access your team shared workspace.”
- Tools — “Connect the apps your work runs on, so your AI companions can
  help across them.”
- Context — “Bring project files, notes, and reference material
  together, so your companions can work from the right information.”
- Memory — “Carry useful knowledge and preferences into the next task,
  so the work builds on what came before.”
- Team — “Share work with teammates and AI companions, so everyone can
  contribute and build on what is already done.”
- Petalwork — “Your browser, tools, context, memory, and team come
  together in one place, giving your companions what they need to get
  work done.”


## §12 Loved by ambitious teams

Headline: “Loved by ambitious teams”. Six testimonial cards in a
masonry-style three-column grid, each with a quote, a circular initial
placeholder, a fictional name, and a fictional role. Quotes:

- “Petalwork has impressed me. I have been using it to source some very
  niche roles, and the applicant-tracking connection is the finishing
  touch.” — Marta Lindqvist, Senior Technical Recruiter, Northfield.
- “It has outperformed every external sourcing tool I have used. Ninety
  percent of the profiles were spot on, and watching it source and
  reason in real time was a game changer.” — Lina Duarte, Head of
  Talent, Brightpath.
- “Their vision is simple but radical: a browser built for agents, not
  tabs. New computing paradigms rarely emerge inside the old
  interface.” — Jonas Beckett, Partner, Caldera Consulting.
- “Easily ten hours saved. Two hundred seventy leads, no manual work,
  and the results are solid. The companions worked in the background
  while I did other stuff.” — Damian Krol, Growth and Operations,
  Fernwood.
- “Research, outreach, data pulls, all the stuff that used to kill
  momentum. If you are still doing browser work manually, you are
  choosing the hard way.” — Hugo Marek, Founder, Alto Group.
- “Easily one of the best product onboardings I have seen in a while. It
  sets the standard for modern AI products. I can actually see myself
  paying for a browser.” — Nadia Rahman, Co-founder, Solstice.


## §13 Safety and security

Headline: “We are committed to safety and security for teams and
individuals”. Four panels in a row. “You are in the driver seat”:
“Choose per app and per action what companions may do without asking.”
“Independent audits”: “We meet recognised security requirements to
ensure secure data management.” “Passwords stay local”: “Encrypted on
your device, never visible to us.” “Your data is not for sale”: “We do
not sell it to advertisers, data brokers, or anyone else.” Each panel
has a simple line icon drawn in CSS or inline SVG. Panels reveal like
the step cards, three hundred eighty milliseconds,
cubic-bezier(0.22, 1, 0.36, 1).

## §14 Frequently asked questions

Headline: “Frequently asked questions”, with the line “Have questions?
We would love to hear from you” and a “Contact Us” button that scrolls
to the footer contact line. Eight accordion rows; only one open at a
time; the answer area expands grid rows over three hundred eighty
milliseconds with cubic-bezier(0.22, 1, 0.36, 1), and the chevron rotates
one hundred eighty degrees over two hundred milliseconds ease-out.
Questions and answers, exactly:

1. “What platforms is Petalwork available on?” — “Petalwork is available
   for macOS and Windows.”
2. “Can Petalwork transcribe meetings?” — “Yes. Petalwork can transcribe
   meetings, take notes, extract action items and follow-up tasks. It
   works with all video conferencing tools and without adding a meeting
   bot.”
3. “How is Petalwork different from a chatbot?” — “As a browser,
   Petalwork has access to much more context than a chatbot. It
   understands what you are looking at and working on, which allows it
   to give you better answers and, more importantly, take actions on
   your behalf.”
4. “What can I delegate to Petalwork?” — “Any work that can be done in
   a browser can be done with Petalwork. It can research companies,
   source leads, update customer records, transcribe meetings, create
   slide decks, pull data into sheets, draft emails, and run routine
   browser work.”
5. “What search engine does Petalwork use?” — “Petalwork lets you choose
   among the best search engines in the world. The default is a
   mainstream web search engine.”
6. “How is my data handled?” — “Passwords, history, and cookies are all
   stored locally on your device. Your passwords are never exposed to us
   or to model providers.”
7. “How do credits work?” — “Regular browsing does not use any credits.
   Credits are used when chatting with your companions, or when your
   companions are taking actions. Credits refill monthly. The free
   version includes five hundred credits per month.”
8. “How much does Petalwork cost?” — “Petalwork has a free plan with
   five hundred credits per month. The Intern plan includes six
   thousand credits at twenty per month, Part-time includes twenty-five
   thousand credits at eighty-five per month, and Full-time includes
   seventy-five thousand credits at two hundred fifty per month. You can
   top up credits on a usage basis at ten per one thousand credits.”

## §15 Final call to action and footer

A centred closing band on #f4f4f5: headline “Experience Petalwork for
free”, one dark pill “Download for free”, small print “Free to download
· Windows and Mac”. Behind it, a second slow company marquee track may
run at sixty seconds linear, masked at the edges, aria-hidden.

Footer: four columns headed Product, Explore, Company, and Legal.
Product links: Browser agent, Routines, Meeting transcripts, Visual
artifacts, Comparisons. Explore links: Use cases, Benchmark summary,
Companions, Changelog. Company links: About us, Product updates,
Contact us, Press, Partners, Creators. Legal links: Privacy Policy,
Trust Center, Report a vulnerability, Report abuse, Cookie settings.
Above the columns, the wordmark and the line “The browser for AI
companions”, plus the contact sentence: “Questions go to
hello@petalwork.example for a reply within two working days, and partner
notes go to partners.petalwork.example in the same inbox.” Bottom row:
“Copyright two thousand twenty-six Petalwork Browser Inc. All rights
reserved.” and “Made with care in a northern capital.” Social links are
text labels only: Community, Professional network, and Short posts.
Footer links fade colour over one hundred fifty milliseconds ease.

## §8A Motion Table

| Trigger | Element / property | From → to | Duration / delay / stagger (ms) | Easing | Source |
|---|---|---|---|---|---|
| Page load | Ambient grid canvas opacity | 0 → 1 | 1600 / delay 160 | ease-out | rendered capture |
| Page load | Iris overlay clip | closed → open | 2240 / delay 0 | cubic-bezier(0.16, 1, 0.3, 1) | rendered capture |
| Page load | Hero headline rise and fade | translated down, transparent → settled | 400 / delay 0 | cubic-bezier(0.16, 1, 0.3, 1) | rendered capture |
| Page load | Hero subtext | transparent → opaque | 500 / delay 60 | cubic-bezier(0.16, 1, 0.3, 1) | rendered capture |
| Page load | Hero button row | transparent → opaque | 500 / delay 120 | cubic-bezier(0.16, 1, 0.3, 1) | rendered capture |
| Page load | Hero product window | lowered, transparent → settled | 600 / delay 180 | cubic-bezier(0.16, 1, 0.3, 1) | rendered capture |
| Page load | Headline letters, letter-in | lowered, transparent → settled | 480 / delay 60 + 22 per letter | cubic-bezier(0.2, 0.8, 0.3, 1) | rendered capture |
| Word cycle | Rotating headline word swap | old word → new word | 240 / stagger per word | linear as rendered | rendered capture |
| Role pill select | Pill width | narrow → wide | 240 | cubic-bezier(0.2, 0, 0, 1) | rendered capture |
| Role pill select | Pill background and colour | inactive → active | 400 | ease | rendered capture |
| Page load | Company marquee track translate | start → one full list width, looping | 60000, infinite | linear | measured stylesheet |
| Page load | Wide marquee tracks translate | start → loop point | 200000, 210000, and 230000 reverse, infinite | linear | rendered capture |
| Scroll into view | App icons filter and opacity | blurred, transparent → sharp, opaque | 450 / scattered delays about 33 to 696 | cubic-bezier(0.45, 0, 0.55, 1) | rendered capture |
| Scroll into view | Owner label pills reveal | hidden → shown | 360 / delays 0, 90, 270 | ease-out | rendered capture |
| Idle loop | Owner pills float | resting → raised → resting | 4700, 5300, 6700 / negative delays -1200, -400, -4500, infinite | ease-in-out | rendered capture |
| Idle loop | Action card float | resting → raised → resting | 4650 / delay -900, infinite | ease-in-out | rendered capture |
| Idle loop | Incoming email card float | resting → raised → resting | 4200, infinite | ease-in-out | rendered capture |
| Idle loop | Completed frame and check notes | empty → checked | 7000, infinite | ease-in-out | rendered capture |
| Idle loop | Loading dots spin | rotation steps | 900, infinite | steps(8, end) | measured stylesheet |
| Idle loop | Loading state panel | waiting → done | 7000, infinite | ease | rendered capture |
| Idle loop | Case cards roll | first case → next case | 21000, infinite | cubic-bezier(0.22, 1, 0.36, 1) | rendered capture |
| Idle loop | Pulse dot travel | trigger → action | 1600, infinite | linear | rendered capture |
| Idle loop | Spreadsheet cursor, copy, paste, rows | cell to cell, labels cycle | 10000, infinite | ease-in-out | rendered capture |
| Idle loop | Spreadsheet glow | dim → bright → dim | 2400 / delay 0 and -1200, infinite | ease-in-out | rendered capture |
| Idle loop | Mini-window float, three windows | resting → raised → resting | 4800 / -1600, 5600 / -800, 6400 / -3200, infinite | ease-in-out | rendered capture |
| Idle loop | Slide float, three slides | resting → raised → resting | 4200, 4650 / -900, 5100 / -1800, infinite | ease-in-out | rendered capture |
| Idle loop | Slide shine sweep | left → right | 4800 / delays 0, 900, 1800, infinite | linear | rendered capture |
| Idle loop | Listening wave bars | short → tall → short, alternate | 575 / delays -700, -280, -920, infinite | ease-in-out | rendered capture |
| Hover | Meeting platform chip loop | resting → raised | 2100, infinite while hovered | ease-in-out | rendered capture |
| Page load | App logo draw-in | hidden → drawn | 1800 | ease-out | rendered capture |
| Idle loop | Text cursor blink | opaque → transparent | 900, infinite | step-end style blink | rendered capture |
| Scroll | Header background colour | transparent → white | 100 | cubic-bezier(0.45, 0, 0.55, 1) | rendered capture |
| Scroll | Header shadow | none → hairline shadow | 300 | cubic-bezier(0.45, 0, 0.55, 1) | rendered capture |
| Hover | Nav link colour | #27272a → #111111 | 300 | cubic-bezier(0.45, 0, 0.55, 1) | measured stylesheet |
| Click layer | Layer button border, padding, width | inactive → active | 600 | cubic-bezier(0.4, 0, 0.2, 1) | measured stylesheet |
| Click layer | Description grid rows | collapsed → expanded | 600 | cubic-bezier(0.4, 0, 0.2, 1) | measured stylesheet |
| Click layer | Description words filter and opacity | blurred → sharp | 140, selected 220 | ease-out | measured stylesheet |
| Scroll into view | Foundation cube transform | rotated, transparent → settled | 750, then 800 / delay 200 | cubic-bezier(0.22, 1, 0.36, 1), then cubic-bezier(0.42, 0, 0.25, 1) | measured stylesheet |
| Scroll into view | File and folder shapes | lowered → lifted, recoloured | transform 750, opacity 500 to 600, stop colour 180 or 900 | ease and ease-in-out | measured stylesheet |
| New answer | Answer grid rows | collapsed → expanded | 380 | cubic-bezier(0.22, 1, 0.36, 1) | measured stylesheet |
| New answer | User bubble opacity and transform | lowered → settled with overshoot | 380 | cubic-bezier(0.22, 1, 0.36, 1) and cubic-bezier(0.22, 1.2, 0.36, 1) | measured stylesheet |
| Focus | Message input expansion | narrow → wide, spring overshoot | 800 | cubic-bezier(0.68, -0.55, 0.265, 1.55) | measured stylesheet |
| Hover | Learn-more arrow translate | resting → four pixels right | 160 | ease-out | measured stylesheet |
| Click question | Accordion answer rows | collapsed → expanded | 380 | cubic-bezier(0.22, 1, 0.36, 1) | measured stylesheet |
| Hover | Card lift and shadow | resting → raised two pixels | 200 | ease-out | live observation |


## Responsive

Breakpoints follow the measured stylesheet: wide layout from one
thousand twenty-four pixels up, tablet adjustments from seven hundred
sixty-eight pixels, small-screen rules at and below seven hundred
sixty-seven pixels, with further tightening at six hundred forty,
four hundred eighty, and three hundred fifty-nine pixels. At a three
hundred ninety pixel wide viewport the hero headline renders at about
forty-two pixels with no horizontal overflow; keep that true. Companion
cards go five across, then two, then one. Feature panels go two columns
then one. Testimonials go three columns, then two, then one. The
foundation explorer stacks the layer buttons above the description
panel below seven hundred sixty-eight pixels. Header centre links hide
below nine hundred pixels behind the hamburger. The hero window keeps
its frame and chat panel but hides the flanking avatar placeholders
below six hundred forty pixels. Marquees keep scrolling at every width
with narrower edge masks. Touch targets stay at least forty-four pixels
tall.

## What does not exist

There is no pricing table on this homepage; prices appear only inside
the final frequently-asked-question answer, in words. There is no
sign-up form, no email capture field, no live chat widget, no search
box outside the decorative prompt bar, no video element, no photograph
of any person, no real company logo, no map, no calendar, and no
checkout. The download buttons do not download anything in this
replica; they are links to the closing band. The account link, blog
link, and comparison links are inert placeholders. Do not invent a
team page, office address, phone number, or founding story; none is
shown on this page.

## Build

One HTML file. Semantic landmarks: header, main, one section per
numbered part above with aria-labelledby pointing at its headline,
footer. Headline order: one hero headline, one second headline in the
size-of-the-web section, then section headlines in order. Script duties,
and only these: header scrolled state, mobile menu toggle, hero timer
and reply typing with replay, rotating headline word with letter
stagger, role pill selection, prompt-bar note, layer explorer,
accordion single-open behaviour, cookie strip dismissal, and
scroll-into-view reveals using an intersection observer with a threshold
near one fifth of the element visible. Marquees, floats, glows, waves,
and loops are pure style animations. Use custom properties for the
palette and for the two shared curves cubic-bezier(0.22, 1, 0.36, 1) and
cubic-bezier(0.45, 0, 0.55, 1). No framework is required; if one is used,
it must not change any duration, delay, or easing in the motion table.
Free alternatives for the same feel are plain CSS keyframes plus a small
intersection-observer helper; nothing here needs a paid library.

Reduced motion: under a reduced-motion preference, remove all entrance,
float, marquee, glow, wave, roll, shine, and letter animations, show
every element in its final state, stop the hero timer at a fixed
reading, and keep only instant state changes for the accordion, layer
explorer, and menu. This mirrors a measured fallback in which dozens of
declarations switch transitions and animations off entirely.

## Verify

Check, in order: the hero entrance runs grid, iris, headline, subtext,
buttons, window with the exact delays; the timer counts and replay
restarts it; the company marquee loops without a visible jump in sixty
seconds; the rotating word ripples letter by letter and cycles first,
next, tenth; role pills widen in two hundred forty milliseconds; the
five companion cards and the create card match the copy; app icons
unblur at scattered delays, not together; layer buttons expand in six
hundred milliseconds and swap the exact panel copy; the accordion opens
one answer at a time in three hundred eighty milliseconds; prices appear
only in words inside the last answer; no currency symbol appears
anywhere; the contact addresses sit mid-sentence; at three hundred
ninety pixels wide there is no horizontal scrolling and the headline is
about forty-two pixels; with reduced motion enabled nothing floats,
scrolls, or ripples; keyboard focus is visible on every control; and
every placeholder is labelled rather than blank.
