---
title: Voxelle
sourceUrl: https://wisprflow.ai/
siteType: Tech & SaaS
author: agot
tags: voice dictation, ai writing, saas landing, meeting notes, product marketing
---

# Voxelle — Voice-to-Text Dictation and AI Meeting Notes

## Role

You are a senior front-end engineer rebuilding a complete marketing website for a fictional voice software company, in semantic HTML, modern CSS, and vanilla JavaScript. Reproduce layout, spacing, colour, typography, and motion at the exact pixel, hex, and millisecond values below. Invent no extra sections, navigation items, or calls to action.

## Goal

Build the Voxelle marketing site: a warm cream, editorial product site for an AI voice-to-text dictation app plus an AI meeting notetaker. The homepage carries one visible headline, a product switcher, an animated dictation pill demonstration, a press logo ticker, a three-tab "how it works" panel, statistics, a six-item feature grid, an app-chip section, a before-and-after editing demonstration, a comparison table, a notetaker section, a business section, a nine-card profession grid, a testimonial strip, a pricing teaser, a six-question FAQ accordion, a final call to action, and a four-column footer. Sub-pages for Pricing, Notetaker, Business, Lab, About, Blog, and Case Studies follow the homepage sections and may be separate routes or anchored views, provided every heading, price, and control exists exactly once per page.

## Rules

1. Every brand, person, product, publication, place, and price is fictional and taken from this specification. Never substitute real names.
2. All media are labelled placeholder boxes: flat rectangle, 1px dashed border, centred caption naming the intended image, exact aspect ratio stated per section. Never hotlink an image or draw a real logo; press and client logos are typeset wordmarks.
3. Prices are written in words with the currency spelled out, for example "12 US dollars per person per month, billed annually". Never use a currency symbol or a three-letter currency code.
4. Every email and external link uses the reserved example domain, for example `hello@voxelle.example` for contact. Never place an example-domain address at the end of a sentence; follow it with more words or wrap it in a link element.
5. No telephone number and no postal address anywhere. Do not add either.
6. Animation values are exact per section 8A. Where a row says "not recorded", reproduce the movement at a restrained default with a code comment naming the missing value; never invent a measured-sounding number.
7. Honour `prefers-reduced-motion: reduce` per section 8A: durations and delays collapse to 0ms, tickers stop, the pill demonstration shows its final state.
8. Exactly one `h1` per page; heading levels never skip. Tabs support arrow keys, the FAQ uses buttons with `aria-expanded`, the pricing toggle is a switch with `aria-checked`.
9. No analytics, chat widget, or newsletter form. The only form-like element is the sales panel in section 11.

# Replica Specification

## §1 Palette and type

Colour tokens: `--ink #1A1A1A` text, dark band, primary buttons; `--cream #FFFFEB` page background; `--paper #FFFDF9` cards; `--sand #E4E4D0` dividers and chip borders; `--lilac #F0D7FF` pill and highlight washes; `--grey #71716E` secondary text; `--mist #F5F4F0` alternating sections; `--stone #C5C0B3` hairlines; `--coral #FF6C4C` circular-label accent; `--violet #886DC2` hover links and tab indicator; `--mint #34D399` comparison ticks; `--pine #034F46` notetaker panel; `--plum #191521` footer; `--white #FFFFFF` text on dark.

Typography: headings "EB Garamond", Georgia, serif, weight 500, letter-spacing -0.03em; emphasis words such as "speak" in italic serif. Body, navigation, buttons, tables: "Figtree", Arial, sans-serif, weights 400, 500, 600. Hero `h1` 72px desktop, line-height 1.02, 48px at 390px width. Section headings 48px desktop, 32px mobile. Body 18px, line-height 1.55. Labels 13px uppercase, letter-spacing 0.12em. Buttons 16px semibold. Radii: cards 16px, panels 24px, chips 8px, pills 999px. Content column 1200px maximum, side padding 24px desktop, 16px mobile. Section padding 112px desktop, 64px mobile.

## §2 Header and navigation

Sticky header, 72px, `--cream` at 92 percent opacity, 12px backdrop blur, 1px `--sand` bottom hairline. Left wordmark "Voxelle", 24px serif, links home. Centre-left links, 16px medium: "Dictation", "Notetaker", "Business", "Pricing", "Lab". "Dictation" links to the homepage top; it is not a separate page. Right primary pill "Download for free", `--ink` background, `--white` text, padding 12px 22px. Hovering "Pricing" shows no dropdown, only the 300ms global link colour transition. Below 991px links collapse behind a hamburger with two 20px lines, line transition 200ms; nav spacer height transitions 200ms; two 1px nav side lines fade opacity 200ms. Mobile panel stacks the five links plus download button, 16px gaps.

## §3 Hero

Two columns desktop, stacked mobile. Left: rating row "4.9", five star glyphs, "10,000+ reviews"; the single `h1` "Don't type, just speak." with "speak" in italic serif; sub-copy "Voxelle is the voice-to-text app that turns your speech into clear, polished writing — in every app you already use."; platform line "Mac, Windows, iOS and Android"; primary button "Download for free"; secondary "Watch a demo" with play triangle and "2:12"; lines "No credit card required" and "Free plan included". Above the headline, a product switcher with pills "Dictation" (selected) and "Notetaker"; switching swaps the demonstration panel and sub-copy to the notetaker wording in section 10 without reload.

Right: the animated dictation demonstration. Panel radius 24px, `--paper`, border 1px `--sand`, mock document window with three dots, placeholder box "Document window placeholder, 4:3", dictation pill centred at the panel bottom: 220px by 56px, `--lilac`, radius 999px. Inside, ten voice dots animate height in 450ms, spring easing `cubic-bezier(0.34, 1.56, 0.64, 1)`, delays 0, 30, 60, 90, 120, 150, 180, 210, 240, 270ms. A polish spinner ring rotates 360 degrees in 1600ms linear, looping. Spoken words land in the mock document one at a time, each fading opacity 0 to 1 in 450ms `ease`, then settling colour from `--violet` to `--ink` in 350ms `ease`. A per-character polish pass follows: transform 280ms spring easing, opacity 200ms `ease`, delays 196ms to 358ms per character. The demonstration loops with a pause; reduced motion shows the final sentence statically.

Decorative, `aria-hidden`: at the left edge a circular rotating label "JUST SPEAK. VOXELLE WILL WRITE." on a 120px circle, 11px uppercase, rotating continuously, duration not recorded; below the hero a diagonal black ticker band rotated -2 degrees, `--ink` background, `--cream` text, repeating "VOXELLE HELPS YOU WRITE FASTER" separated by coral asterisks, scrolling without pause, loop duration not recorded.

## §4 Press strip

Centred label "Featured in", 13px uppercase grey, above a logo ticker of eight fictional publication wordmarks typeset as mastheads: "The Daily Circuit", "TechHarbor", "The Morning Ledger", "SIGNAL", "Fast Ledger", "The Commerce Journal", "Northwire", "FOUNDERLY". Track holds the eight twice, translates 0 to -50 percent in 40000ms linear infinite. Wordmarks `--grey` at 60 percent opacity, 28px tall, 64px gaps. Pauses on hover; reduced motion shows the first eight statically.

## §5 How it works

Eyebrow "How it works", heading "Speak. Voxelle writes. You move on." Three pill tabs: "Speak naturally", "Watch it write", "Use it anywhere"; first selected on load. Tabs auto-advance while in view; interval not recorded, build uses 6000ms with a comment. Clicking selects immediately and restarts the timer. Tab text colour 300ms `ease`; active indicator transform and height 450ms `cubic-bezier(0.22, 1, 0.36, 1)`; panel cross-fade opacity 400ms `ease`; incoming heading and paragraph opacity 0 to 1 and translateY 12px to 0 in 500ms `ease`.

Panels: "Speak naturally" — ramble, pause, or change your mind mid-sentence; Voxelle understands what you mean, not only the words you said. "Watch it write" — words land in perfect order; Voxelle formats, punctuates, and cleans up as you go. "Use it anywhere" — press a key and talk in any app; Voxelle types at your cursor, no copy-paste, no tab switching. Each panel pairs copy with placeholder "Tab demonstration placeholder, 16:10". Below, two product cards: "Voxelle for Notetaker", an AI meeting assistant turning meetings into notes, summaries, and action items; "Voxelle for Dictation", the voice-to-text app for every app already in use. Card border colour transitions 250ms on hover, `--sand` to `--violet`.

## §6 Why it works and statistics

Eyebrow "Why it works", heading "Your voice, at its best." Sub-copy: speaking is natural, typing is a chore; Voxelle lets you think out loud and turns it into writing that sounds like you, only sharper. Five statistic blocks: "3x faster than typing", "4x faster than typing with AI edits", "300 percent more words per minute", "10,000+ reviews", "80+ languages". Keep 80+ here; do not harmonise with section 9. Numerals 56px serif `--ink`, labels 15px grey. Blocks fade in on scroll, shared 600ms fade, row 2.

## §7 Built around how you think

Heading "Built around how you actually think". Six feature cards, three columns desktop, one mobile, `--paper`, radius 16px, border 1px `--sand`, padding 28px, 40px icon placeholder each. "Auto-edits" — cleans up speech as you go, removing filler sounds, fixing grammar, structuring thoughts. "Whisper Mode" — dictate quietly without disturbing anyone; open offices, cafes, late nights. "Auto-format" — words land formatted with headings, lists, and structure matching intent. "Voice commands" — say "new paragraph", "bold that", or "delete that"; Voxelle follows your voice like a keyboard shortcut. "Custom dictionary" — teach names, terms, and acronyms so it understands your world every time. "Personalised AI" — learns style, tone, phrasing, and vocabulary; writes more like you over time.

## §8 Dictate anywhere and auto-edits demonstration

Heading "Dictate anywhere". Copy: "Press a key and speak in any app. Voxelle types where your cursor is." Below, twelve app chips in a wrapping row, each a pill with a 24px icon placeholder and a fictional app name: "Postbox", "Teamchat", "Notely", "Docsmith", "Chatline", "Pages", "Promptly", "Inbox Pro", "Meetroom", "Callspace", "Taskline", and "Canvasly". Chips transition background colour in 300ms with `ease` on hover, from `--paper` to `--lilac`; the active language-card variant of this chip pattern fades opacity in 220ms with `ease`.

Next, heading "Auto-edits". Copy explains that Voxelle does not only transcribe, it edits: removing filler words, fixing grammar, and structuring thoughts while you speak. A before-and-after panel shows the spoken line "Um, so I was thinking we should, uh, maybe try the new layout" transforming into "I was thinking we should try the new layout." Two captions read "Voxelle edits as you speak" and "Words land clean, not verbatim." The transformation reuses the per-character polish motion from the hero: characters fade and settle with 280ms transform and 200ms opacity under the spring easing, delays staggered between 196ms and 358ms.

## §9 Comparison table

Heading "Voxelle vs. Built-in dictation". Copy: built-in dictation only transcribes; Voxelle understands, edits, and writes like you. Rows, Voxelle against built-in: "Transcription accuracy" 96 percent or higher against 85 percent. "AI editing" Yes against No. "Custom vocabulary" Yes against Limited. "Works in every app" Yes against No. "Languages" 100+ against 25. "Voice commands" Yes against No. "Whisper mode" Yes against No. The 100+ here intentionally differs from 80+ in section 6; keep both. Yes values carry a `--mint` tick, No values are grey, rows divided by 1px `--sand`, 18px vertical padding. Below: heading "Works with the tools you already use", copy stating Voxelle types directly into apps already in use, no copy-paste, no tab switching.

## §10 Notetaker section

Dark panel, `--pine`, radius 24px, `--white` text. Eyebrow "Voxelle for Notetaker", heading "Your AI meeting assistant". Copy: joins meetings, captures every word, turns them into clear notes, summaries, and action items, in more than 30 languages; keep 30+ distinct from dictation figures. Bullets with mint ticks: "Accurate notes in every meeting", "Summaries and action items", "Searchable transcripts", "Works in Callspace, Meetroom, Teamchat and more". Link "Learn more about Notetaker", arrow translates X 4px in 350ms on hover. Placeholder "Meeting notes panel placeholder, 16:10" beside the copy.

## §11 Business section

Eyebrow "Voxelle for Business", heading "Give your whole team a voice". Copy: teams using Voxelle write three times faster, save hours every week, and sound more like themselves. A note reads "For teams of 5 or more". A link "See Voxelle for Business" with the 350ms arrow hover. The sales contact panel is a card with a heading "Talk to sales", fields for work email, company size, and message, and a submit button "Request a call". If cookie consent is declined, the panel instead shows the message "This form requires cookie consent to load. You can manage this anytime via the privacy icon in the bottom-left corner, or click below." with a button "Update cookie preferences". No form on the site submits anywhere; the submit button shows an inline confirmation line only.

## §12 Who uses Voxelle

Heading "Who is using Voxelle?" Nine profession cards, three columns desktop, title plus one sentence each. "Leaders" — email, memos, and updates in minutes, not hours. "Developers" — code comments, docs, and pull-request descriptions without breaking concentration. "Marketers" — campaigns, briefs, and social posts as fast as you think. "Creators" — voice notes into scripts, captions, and newsletters. "Customer Support" — faster, warmer replies on every ticket. "Students" — notes, essays, and studying out loud. "Lawyers" — briefs, memos, and client email with precision. "Accessibility" — a faster, more comfortable way to write for everyone. "Sales" — call logs, follow-ups, and sooner closes. Cards use the 250ms border-colour hover from section 5.

## §13 Testimonials

Heading "Loved by fast thinkers everywhere." Rating line "4.9" and "10,000+ reviews". A horizontally scrolling strip of quote cards, 380px wide, `--paper`, radius 16px, padding 28px, 48px round avatar placeholder labelled "Portrait placeholder", native scroll with snap points, no arrow controls, card order repeated so the strip can loop; loop timing not recorded. Fictional quotes: "Voxelle is the best dictation tool I have ever used. It just works." — Marta Ellison, co-founder of a professional network. "I write three times faster with Voxelle. It is like having a superpower." — a startup founder. "Voxelle changed how I work. I dictate everything now." — a software developer. "The accuracy is unreal. It even gets my accent right." — a video creator. "I use Voxelle for every email. It has saved me hours every week." — a sales lead. Short cards: "I cannot imagine working without Voxelle now." and "Voxelle is the fastest way to get thoughts out of your head."

## §14 Pricing teaser and Pricing page

Teaser: eyebrow "Simple pricing", heading "Start free. Upgrade when you are ready." Four cards: "Free" 0 US dollars; "Pro" 12 US dollars per person per month billed annually; "Growth" 18 US dollars per person per month billed annually, limited-time offer; "Enterprise" custom. Link "See all plans".

Pricing page: one `h1` "Pricing"; copy "Simple pricing that grows with you." and "Start free. Upgrade when you are ready. No hidden fees." Monthly and Annual toggle, Annual default, badge "Save 20 percent", toggle circle 200ms margin transition. Annual: Free 0 US dollars; Pro 12 US dollars per person per month billed annually, 15 US dollars struck through; Growth 18 US dollars limited-time, full price 26 US dollars struck through; Enterprise custom. Monthly: Free 0; Pro 15 US dollars; Growth 23 US dollars limited-time, full price 33 US dollars struck through; Enterprise custom. Footnotes on annual view: "Prices per person per month, billed annually." and "Growth plan: 18 US dollars per month limited-time, 26 US dollars per month full price". Limits: Free 2,000 words per month, 1 device. Pro unlimited words and devices, auto-edits, custom dictionary, Whisper Mode. Growth adds team admin, single sign-on, priority support, custom vocabulary. Enterprise adds dedicated support, custom deployment, service-level agreement. Pricing FAQ: "Do you offer refunds?", "Can I switch plans anytime?", "What payment methods do you accept?", "Do you offer discounts for nonprofits or students?", "What happens when my trial ends?" — two sentences of plain fictional policy each. No shop, cart, or checkout anywhere.

## §15 FAQ

Heading "Frequently asked questions". Six accordion items, first open by default: "Is Voxelle free?", "How accurate is Voxelle?", "What platforms does Voxelle support?", "Does Voxelle work offline?", "Is my data private?", and "Can I cancel anytime?" The first answer reads exactly: "Yes — Voxelle has a free plan with 2,000 words per month. No credit card required. You can upgrade anytime for unlimited words and advanced features." The accuracy answer states 96 percent or higher accuracy in real-world conditions. Remaining answers are two sentences each, consistent with the facts in this specification: platforms are Mac, Windows, iOS, and Android; an internet connection is required for editing features; voice data is never sold and never used for training without consent; cancellation takes effect at the end of the billing period. Accordion behaviour: clicking a question opens its answer and closes the previous one. The question row background transitions in 200ms; the answer wrapper transitions height and opacity in 200ms; the answer inner height transitions in 200ms. Gradient fade strips at the top and bottom of the open answer fade opacity in 350ms with `ease`. Reloading the page resets the accordion to the first question.

## §16 Final call to action and footer

Final call to action: heading "Never type again.", copy "Download Voxelle and start speaking your mind.", primary button "Download for free", and the lines "No credit card required" and "Free plan included".

Footer: background `--plum`, text `--cream`. Two product blocks: "Voxelle Dictation", the AI voice-to-text app that turns speech into clear, polished writing in every app; "Voxelle Notetaker" with a "New" badge, AI meeting notes accurate enough to act on. Each has a "Download free" link. Four columns. "Get started": Pricing, Privacy and Security, Web demo, Why Voxelle vs. Built-in Dictation, Microphone guide, Merch store. "Professionals": Leaders, Developers, Marketers, Creators, Customer Support, Students, Lawyers, Accessibility, Sales. "Resources": Case studies, Blog, Notetaker resources, AI prompting guide, Work patterns, Voxelle vs. phone voice typing, Voxelle vs. built-in dictation, What is new, Vibe coding, Bug bounty, Talk to support, Talk to sales, Help center. "Company": About, Careers, Trust Center, Become an affiliate, Media Kit. Legal row: Terms, Privacy, Data Controls, Do Not Sell or Share My Personal Information, Privacy Settings. Five icon-only social links labelled Video channel, Company database, Photo feed, Short posts, Professional network, each an example-domain address such as `https://social.voxelle.example/video` wrapped in a link element. Footer icons transition all properties in 300ms on hover. Copyright: "© Voxelle 2026". A round `--lilac` privacy icon sits fixed bottom-left; on first load a privacy notice appears bottom-left with heading "We value your privacy", copy "We use cookies to improve your experience. By clicking Accept, you agree to our use of cookies.", buttons "Accept" and "Deny", and a "Cookie Policy" link. It fades in, never reappears after a choice or reload, and declining triggers the sales-panel fallback in section 11.

## §17 Sub-pages

Notetaker page: one `h1`, "Meeting notes that get the details right." Copy covers joining meetings, capturing every word, and producing notes, summaries, and action items. Lines: "Save 5 or more hours every week", "Works in Callspace, Meetroom, Teamchat and more", "Accurate in 30+ languages", "Private by design", "Searchable transcripts".

Business page: one `h1`, "The fastest teams don't type. They speak." A "Trusted by teams at" strip typesets eight fictional wordmarks: "Northbeam AI", "Searchly", "Prolink", "Streamly", "Melodica", "Notely", "Canvasly", "Gridbase". Note: "For teams of 5 or more".

Lab page: one `h1`, "Building toward the human, not away from it." Copy describes a fictional advanced interfaces lab exploring what comes after the keyboard. Items: "Our research"; "Canto-2: our most accurate model yet" with "96 percent or higher accuracy in real-world conditions"; "Voice Arena number 1" with a line stating Voxelle ranks first on an independent dictation benchmark.

About page: one `h1`, "The Voice Interface Company." Founder block: "Elena Voss, chief executive and co-founder" with a portrait placeholder. Eighteen fictional investor names typeset as text: Launchpad Ventures, Seedline Capital, North Peak Capital, Octave Capital, True North Ventures, Bastion Partners, Meridian Ventures, Homefield, First Light Capital, Felicity Ventures, Openfield Capital, Cedar Ventures, Harbor Ventures, Kestrel Ventures, Summit Ventures, Porchlight Fund, Skyline Ventures, Alder Capital.

Blog page: one `h1`, "Inside the Voxelle Blog". Featured carousel, three cards: "Introducing Canto-2, our most accurate model yet" (3 minute read); "Our Series B, and what it means for you" by Elena Voss, 17 August 2026 (5 minute read); "Introducing the Voxelle Advanced Interfaces Lab" by Priya Nair, 24 July 2026 (4 minute read). Filters: View all, Engineering, Company, Insights, Productivity, Product Updates. Further posts: "Voxelle Notetaker now goes with you"; "Voxelle ranks first on an independent dictation benchmark"; "Voxelle Notetaker is now on Windows"; "What we mean when we hire for product taste" (14 September 2026); "Voxelle Notetaker is here" (5 August 2026); "I used to have ten ideas and could only pick one" (22 July 2026); "Advancing human-computer interaction" (6 May 2026); "Our path to a new, independent audit" (27 March 2026). A "Load more" button appends older posts. Previous and next carousel buttons exist; their timing is not recorded.

Case Studies page: one `h1`, "See how our customers are using Voxelle." Copy: "Real stories from people who stopped typing." Featured: Marta Ellison quoted as in section 13; "How Claymore writes three times faster with Voxelle", team saves more than 20 hours a week; Daniel Reyes, podcast host, quoted "Voxelle changed how I create. I dictate everything now." Below, three story cards: a developer who trains for marathons, a founder, and an advisor, each with a portrait placeholder and a two-sentence summary.

Privacy page: one `h1`, "Privacy Policy", line "Last updated: 19 August 2026", sections Information We Collect, How We Use Your Information, How We Share Your Information, Data Retention, Your Rights, Security, Contact Us. Key sentences: "Your voice data is yours. We do not sell your personal information." and "We do not train our models on your voice data without your consent." Contact lines give `support@voxelle.example` for general questions and `support+privacy@voxelle.example` for privacy questions, each followed by more words.

Terms page: one `h1`, "Terms of Service", line "Last updated: 19 August 2026", including: minimum age 13; payments processed by fictional provider "Paylane"; governed by the laws of the State of California, named only as governing law with no postal address; disputes directed to `support@voxelle.example` for handling.

## §8A Motion Table

Sources: CDP rendered, CSS measured, JS literal, live observation. Trust order on conflict: CDP rendered, CSS measured, JS literal, live.

| # | Movement | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Tooling and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Press logo ticker | Page load, loops | Ticker track transform | translateX 0 to -50 percent | 40000ms, no delay, infinite | linear | None; pauses on hover | CSS keyframes; no library needed | Static first set | CDP rendered and CSS measured |
| 2 | Section fade-in | Section enters viewport | Section wrapper opacity | 0 to 1 | 600ms | not recorded | IntersectionObserver threshold 0.15, once | CSS plus IntersectionObserver; alt GSAP ScrollTrigger | Instant | CSS measured |
| 3 | Hero panel fade | Product switch or load | Hero animation wrapper opacity | 0 to 1 | 100ms | not recorded | None | CSS transition | Instant | CSS measured |
| 4 | Button hover | Hover and focus | Button transform and colour | translateY 0 to -2px; ink to violet | transform 200ms; colour 300ms | not recorded | None | CSS transition | Instant | CSS measured |
| 5 | Nav call to action hover | Hover and focus | Nav button transform and colour | as row 4 | 200ms and 300ms | not recorded | None | CSS transition | Instant | CSS measured |
| 6 | Mobile menu button | Tap | Hamburger lines transform | parallel to crossed | 200ms | not recorded | None | CSS transition | Instant | CSS measured |
| 7 | Nav spacer and side lines | Menu open, scroll | Spacer height; line opacity | height auto steps; opacity 0 to 1 | 200ms each | not recorded | Sticky header only | CSS transition | Instant | CSS measured |
| 8 | Global link hover | Hover and focus | Anchor colour | ink to violet | 300ms | not recorded | None | CSS transition | Instant | CSS measured |
| 9 | Text link arrow | Hover and focus | Arrow transform | translateX 0 to 4px | 350ms | not recorded | None | CSS transition | No movement | CSS measured |
| 10 | Product and profession card hover | Hover | Card border colour | sand to violet | 250ms | not recorded | None | CSS transition | Instant | CSS measured |
| 11 | FAQ open and close | Click question | Question background; answer height and opacity | collapsed to expanded | 200ms each property | not recorded | None | CSS transition with measured height in JS | Instant | CSS measured and live |
| 12 | FAQ gradient strips | Answer opens | Gradient strip opacity | 0 to 1 | 350ms | ease | None | CSS transition | Instant | CDP rendered |
| 13 | Footer icon hover | Hover | Footer link icon, all properties | rest to raised | 300ms | not recorded | None | CSS transition | Instant | CSS measured |
| 14 | Tab label colour | Tab select or auto-advance | Tab text colour | grey to ink | 300ms | ease | Auto-advance only in view | Vanilla JS timer; alt GSAP | Instant; no auto-advance | CDP rendered and CSS measured |
| 15 | Tab indicator slide | Tab select | Indicator transform and height | previous tab box to next tab box | 450ms | cubic-bezier(0.22, 1, 0.36, 1) | None | FLIP in vanilla JS | Instant | CDP rendered and CSS measured |
| 16 | Tab panel cross-fade | Tab select | Panel opacity | 1 to 0 and 0 to 1 | 400ms | ease | None | CSS transition | Instant | CDP rendered |
| 17 | Tab heading and paragraph | Tab select | Heading and paragraph opacity and transform | opacity 0, translateY 12px to opacity 1, translateY 0 | 500ms | ease | None | CSS transition | Instant | CDP rendered and CSS measured |
| 18 | Dictation pill voice dots | Demonstration loop | Ten dot heights | rest height to varied heights | 450ms each; delays 0 to 270ms in 30ms steps | cubic-bezier(0.34, 1.56, 0.64, 1) | Starts in view | CSS driven by JS class; alt GSAP timeline | Final heights static | CDP rendered |
| 19 | Pill polish spinner | Demonstration loop | Spinner ring rotation | 0 to 360 degrees | 1600ms, infinite | linear | None | CSS keyframes | Static | CDP rendered |
| 20 | Pill container settle | Demonstration phase change | Pill dots container height | compact to expanded | 500ms | cubic-bezier(0.34, 1.56, 0.64, 1) | None | CSS transition | Instant | CDP rendered |
| 21 | Spoken word landing | Demonstration loop | Word wrapper opacity | 0 to 1 | 450ms per word | ease | None | JS timer plus CSS | All words visible | CDP rendered |
| 22 | Fresh word colour settle | Word lands | Word colour | violet to ink | 350ms | ease | None | CSS transition | Instant | CDP rendered |
| 23 | Per-character polish pass | Sentence complete | Character transform and opacity | offset and faded to settled | transform 280ms, opacity 200ms; delays 196ms to 358ms | transform cubic-bezier(0.34, 1.56, 0.64, 1); opacity ease | None | Character spans, vanilla JS; alt GSAP SplitText | Instant | CDP rendered |
| 24 | Polish wrap entrance | Polish phase starts | Polish wrapper transform and opacity | scaled 0.92, opacity 0 to scale 1, opacity 1 | transform 300ms, opacity 180ms | transform cubic-bezier(0.34, 1.56, 0.64, 1); opacity ease | None | CSS transition | Instant | CDP rendered |
| 25 | Animated border sweep | Demonstration panel active | Panel border highlight rotation | 0 to 360 degrees | 2200ms, infinite | linear | None | CSS keyframes with conic gradient | Static border | CDP rendered |
| 26 | Language and app chip cards | Hover and centre change | Chip card opacity; inner card transform | opacity 0.6 to 1; translateY 4px to 0 | opacity 220ms; transform 300ms | ease; transform cubic-bezier(0.4, 0, 0.2, 1) | None | CSS transition | Instant | CDP rendered |
| 27 | Pricing toggle circle | Monthly and Annual switch | Toggle circle margin | left stop to right stop | 200ms | not recorded | None | CSS transition | Instant | CSS measured and live |
| 28 | Rotating circular label | Page load, loops | Circular text rotation | 0 to 360 degrees | not recorded | linear assumed; comment the gap | None | CSS keyframes | Static | Live |
| 29 | Diagonal ticker band | Page load, loops | Band track transform | 0 to -50 percent | not recorded | linear assumed; comment the gap | None | CSS keyframes | Static | Live |
| 30 | Tab auto-advance interval | Section in view | Active tab index | tab 1 to 2 to 3 | interval not recorded; build uses 6000ms with a comment | n/a | Pauses out of view and on hover | Vanilla JS timer | Disabled | Live |
| 31 | Testimonial strip scroll | User scroll or drag | Strip scroll position | free scroll with snap | not recorded | n/a | Horizontal only | Native scroll snap | Native scroll, no loop | Live |
| 32 | Privacy notice entrance | First load only | Notice panel opacity and transform | opacity 0, translateY 12px to settled | not recorded | ease assumed; comment the gap | Fixed bottom-left | CSS transition | Instant | Live |
| 33 | Demo overlay, spinner, and lightbox | Demo button | Overlay opacity | hidden to shown | not recorded for the homepage build | not recorded | None | Dialog element; alt GSAP | Instant | Not recorded |
| 34 | Blog carousel controls | Previous and next buttons | Carousel track transform | slide to slide | not recorded | not recorded | None | Scroll snap | Instant jump | Not recorded |

Scroll-linked word highlighting transitions transform 150ms and 320ms `cubic-bezier(0.4, 0, 0.2, 1)` and opacity 150ms and 320ms `ease` across hundreds of word elements in the rendered capture; 320ms pair for body words, 150ms pair for captions. Sparse script literals: 500ms, 1000ms, and 200ms durations; GSAP easings `power1.inOut`, `power3.out`, `back.out(2)`; 150ms delayed scroll-trigger refresh. Rendered values win over script literals for the same movement.

Reduced motion: under `prefers-reduced-motion: reduce`, six duration and eight delay custom properties collapse to 0ms; rows 2 to 27 and word highlights become instant; tickers, spinner, border sweep, and circular label stop; demonstration shows its final sentence; auto-advance disabled.

## Responsive

Breakpoints 991px, 767px, 479px. At 390px the hero `h1` is 48px, no horizontal scrolling, homepage height roughly 15353px stacked. Below 991px navigation collapses to the hamburger, hero stacks with the demonstration below the copy, grids go two columns, notetaker panel stacks. Below 767px grids go one column, section padding 64px, statistics wrap two per row, pricing cards stack, footer wraps two per row. Below 479px buttons stretch full width, pill narrows to 180px, testimonial cards to 300px, ticker keeps -2 degrees with body spill hidden. The comparison table keeps two value columns at every width, shrinking the label column first, never scrolling sideways.

## What does not exist

No shop, cart, checkout, or payment form. No sign-in, account creation, or download journey beyond buttons. No telephone number, postal address, or map. No dropdown under Pricing or any other nav item. No arrow controls on the testimonial strip. No separate Dictation page; the nav item returns to the homepage. No contact page; sales contact is the panel in section 11. No newsletter signup. No live chat. No dark-mode toggle. No language switcher. The demo video itself is a placeholder panel with a 2:12 duration label; no video file is embedded. Footer profession and resource links beyond the sub-pages in section 17 point to example-domain addresses and need no built pages.

## Build

One static site, routes for home, pricing, notetaker, business, lab, about, blog, case-studies, privacy, terms. Semantic landmarks, one `h1` per route, section 1 tokens as CSS custom properties. Dictation demonstration as a state machine — listening, landing, polishing, resting — with timers and CSS transitions at rows 18 to 25 values. Tabs, accordion, pricing toggle, and mobile menu in vanilla JavaScript with keyboard support; GSAP plus ScrollTrigger is an acceptable alternative for fade-ins and character polish if rendered durations and easings match the table exactly. Every image position is a labelled placeholder at the stated aspect ratio.

## Verify

One homepage `h1`, "Don't type, just speak.", and one per sub-page. Hero shows 4.9, 10,000+ reviews, platform line, both buttons, both reassurance lines. Ticker loops in 40000ms, pauses on hover. Tabs switch by click, arrow keys, and auto-advance; indicator 450ms `cubic-bezier(0.22, 1, 0.36, 1)`. Statistics 80+ languages, comparison 100+, notetaker 30+. Toggle swaps 12 and 18 US dollars for 15 and 23 US dollars with struck-through full prices. FAQ opens one answer at a time, resets to the first on reload. Declined consent swaps the sales panel to the consent message. At 390px no horizontal scroll, `h1` 48px. Reduced motion: tickers and spinner static, transitions instant, demonstration shows its final sentence. No currency symbol, telephone number, postal address, or real brand, publication, app, or person name anywhere.
