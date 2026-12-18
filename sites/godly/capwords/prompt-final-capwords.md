# Ridgeline 24 — Language Learning App (1:1 Replica Prompt)

## Role
Rebuild the observed Ridgeline 24 language-learning app site as a faithful, self-contained reference. Do not redesign it or invent source content.

## Goal
Create the homepage, the observed About state, and four observed not-found states. Preserve the sparse editorial layout, serif hero, orange emphasis, yellow icon mark, white pill action, store-badge appearance, illustrated/capture-card sections and FAQ.

## Rules
- Use this prompt and `spesifikasi-capwords.md` only. Do not browse or copy source assets.
- Preserve the captured English copy. Replace source personal names with fictional names; retain the site stand-in brand Ridgeline 24.
- Do not use `<img>`, `<video>`, external assets, external fonts, or network requests. Use CSS and inline SVG where useful.
- No inline script is required for this static preview; if behavior is implemented, keep it in the same file and avoid external requests.
- Do not invent FAQ answers, statistics, prices, uncaptured About copy, or missing card text. Keep the QR visual blank as observed.
- Preserve the real page-heading levels: the four not-found states have an H1; the homepage has an H1. The About page has its captured H1.

---

# Replica Specification

## §1 Identity
Ridgeline 24 is a mobile language-learning app that teaches everyday words through photos. English site; estimated visual palette: near-white `#FCFCFA`, dark blue-gray `#1C3344`, pale gray `#F0F0EB`, orange `#EB732F`, muted gray `#778089`. Use generic Georgia/system serif and sans-serif stacks; source font files are unavailable.

## §2 Header and navigation
Yellow rounded-square mark only; the observed header has no legible adjacent wordmark. Links: `Our Story`, `Press`, `Support`; white pill action `Get the app`. The header was not verified as sticky. On homepage use a compact centered nav; on not-found/About states use the same simple header. No external destinations are verified.

## §3 Homepage hero
H1: `Learn a new language from familiar things`, with `new language` in orange italic serif and remaining text in dark serif. Copy: `Learn languages through the world around you` and `Ridgeline 24 makes everyday objects your personal textbook.` Two black store-style badges: `Download on the App Store`; `Get it on Google Play`. CSS illustration: hand holding a phone to photograph a bagel on white paper, with red mug and plant leaf. Tiny phone-screen text is intentionally omitted.

## §4 Capture-card and memory sections
Capture section shows cards labelled `Palm tree`, `Duck`, `Dinosaur toy`, `Robin`, a shopping basket, and `Buckwheat noodles / 荞麦面`; dates `Feb 10` and `Feb 09`. Its heading/tabs appeared in page text only and are not treated as verified visible copy.

Memory section heading: `Scenario Memory Card`; subheading `Scene + Image + Information = Better Memory`. Copy: `Visual, game-like learning can boost word retention by 25%.` Button/link label `The Science Behind It`. Source line: `Based on findings from a 2023 study published by the Journal of Educational Psychology.`

## §5 Privacy and learning
Heading `Privacy first. Local learning, connected features.` Copy `All your data is fully under your control.` Two collapsed items: `How we handled your data?`; `How does Ridgeline 24 work?`. Show capability labels `AVSpeechSynthesizer:`, `VisionKit and AVFoundation:`, `CloudKit:`, and `Speech and SFSpeechRecognizer:` without invented explanatory sentences.

Next section heading `Learn smarter, every day.` Copy `Capture words, review cards, and build your language—effortlessly.` Feature copy: `Discover words in the real world with a quick snap — Ridgeline 24 identifies the object instantly and gives you the native name and pronunciation.` Show a solid black rectangular phone mock; do not play video or invent illegible card text.

## §6 Collage, QR and testimonials
Capture collage heading `Take photos of your everyday life, collect words along the way` with CSS capture-card compositions.

User section: `We ❤️ Our Users`; `Real feedback from real learners.`; `Scan this QR code with your phone to download Ridgeline 24.` QR itself remains a blank white square, matching observation.

Two legible five-star review cards; fictionalize the reviewer names:
- `Learning vocabulary has never been easier! May 6 · by River Finch` — `My child keeps asking me what the English names of various objects are. This app is incredibly handy!`
- `Cute and simple! April 9 · by Blue Porcelain` — `The interface is refreshingly light and enjoyable to use! However, there are a few bugs in the example sentences. The Japanese words in Katakana are sometimes confused; one word is recognized, but the example sentences use a different one. >>`

## §7 Beliefs and FAQ
Three recorded belief statements:
- `Ridgeline 24 is built on a simple belief: creativity thrives on curiosity.`
- `We design playful tools that turn everyday moments into something personal, joyful, and worth remembering.`
- `Inspired by real life and real people, we chase sparks of language wherever they appear.`

FAQ heading `Questions? We've got answers`. Intro `Find answers to the most common questions about using our app on your mobile device.` Five collapsed questions: `What is Ridgeline 24?`; `How does Ridgeline 24 work?`; `Do I need an account to use Ridgeline 24?`; `Is Ridgeline 24 safe? How does it handle my photos?`; `Can kids use Ridgeline 24?`. Include `more`. No answers were observed.

## §8 Closing and footer
Closing copy: `Learning a new language starts with one small moment. Start capturing words today, and watch your vocabulary grow with every snap.` Two black store-style badges with the labels from §3.

Footer columns:
- `Ridgeline 24`: Download App, Our Story, Support, Contact Us.
- `Company`: Terms of Service, Privacy Policy, Press.
- `Social`: Twitter/X, TikTok, Instagram.
- Copyright `Ridgeline 24 © 2025`.

## §9 About and not-found states
About state: H1 `Why We Built Ridgeline 24`; tilted Polaroid-style card labelled `A child's drawing` (illustrative stand-in; do not show a real child's photo). Bold line: `Ridgeline 24 actually started from a very simple moment in everyday life with my daughter.` Then: `Back in 2022, she was going to kindergarten near my office. Every day on the way home, she'd point at things and ask me:` and quote `“How do you say this in English?”`. Further content was not observed.

Four not-found paths: `/pricing`, `/blog`, `/contact`, `/careers`. Each uses H1 `Page not found`, copy `It looks like the page you're looking for does not exist or has been moved.`, green hand-drawn-style cactus stand-in, and button `Back Home`. Preserve the site header style. The response status was not observed.

## §10 Motion table
| Movement | Trigger | Recorded behavior | Implementation |
|---|---|---|---|
| Hero heading | Load | Very slow/blank first capture; fully legible after reload | Show immediately; do not hide essential copy |
| Section headings | Scroll | Some enter blurred/faded then sharpen | Optional subtle CSS reveal, disabled for reduced motion; keep content visible by default |
| Images | Load | Some assets arrived pending then decoded | Stand-ins render immediately; no fake loading state |
| QR | Load | Blank in all observed captures | Keep square blank |
| Learning phone | Load | Black rectangle; no playback | Static black block |
| Reload scroll | Load | Browser restored position | Leave native scroll restoration |
| FAQ | Click | Answers remained collapsed; content unknown | Keep collapsed; do not invent answers |
| Links/badges | Click | Destinations not tested | Use local anchors only; no invented external targets |

## Responsive
Only desktop was observed. A narrow layout should stack the hero, cards, and footer without overlap; this is implementation fallback, not source evidence.

## What Does Not Exist
No prices, statistics, verified QR code, FAQ answers, external imagery, video playback, cookie dialog, or loader was observed. The black phone is not a video player.

## Build
Create a single self-contained `index.html` using inline CSS and, only if needed, inline JavaScript. Use CSS/inline SVG stand-ins. Never load external resources. Preserve all captured copy and the deliberate unknowns.

## Verify
Check all sections and paths; confirm headings and not-found behavior; ensure no external request, `<img>`, `<video>` or `<audio>` tag; test narrow reflow and reduced motion; keep QR blank and FAQ answers absent.
