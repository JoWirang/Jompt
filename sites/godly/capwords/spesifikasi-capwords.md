# Replica Specification — Ridgeline 24

- Stand-in domain: `https://ridgeline24.example`.
- Site type: mobile language-learning app that teaches words from everyday objects photographed by the learner.
- Language: English. Homepage plus About and four not-found states.
- Approximate palette: near-white `#FCFCFA`, dark blue-gray `#1C3344`, pale gray `#F0F0EB`, orange `#EB732F`, gray `#778089`.
- Fonts are represented by generic system serif/sans stacks. No external font is loaded.
- Use inline CSS shapes instead of source photos or videos. Do not use `<img>`/`<video>` tags.

## Header and hero
Yellow rounded-square mark; no legible wordmark beside it. Links `Our Story`, `Press`, `Support`; white pill `Get the app`. Sticky behavior is unverified.

Hero H1 `Learn a new language from familiar things`, with orange italic serif emphasis on `new language`. Copy `Learn languages through the world around you` and `Ridgeline 24 makes everyday objects your personal textbook.` Black store-style badges: `Download on the App Store` and `Get it on Google Play`. Stand-in composition: hand/phone photographing a bagel on white paper with a red mug and leaf. No readable phone UI was captured.

## Homepage sections
1. Capture cards: Palm tree; Duck; Dinosaur toy; Robin; shopping basket; Buckwheat noodles / 荞麦面; dates Feb 10 / Feb 09. Heading and tabs were present only in page text, not verified visually.
2. Scenario Memory Card: `Scene + Image + Information = Better Memory`; `Visual, game-like learning can boost word retention by 25%.`; `The Science Behind It`; `Based on findings from a 2023 study published by the Journal of Educational Psychology.`
3. Privacy: `Privacy first. Local learning, connected features.`; `All your data is fully under your control.`; collapsed labels `How we handled your data?` and `How does Ridgeline 24 work?`; capability labels `AVSpeechSynthesizer:`, `VisionKit and AVFoundation:`, `CloudKit:`, `Speech and SFSpeechRecognizer:`.
4. Learning: `Learn smarter, every day.`; `Capture words, review cards, and build your language—effortlessly.`; `Discover words in the real world with a quick snap — Ridgeline 24 identifies the object instantly and gives you the native name and pronunciation.` Include black static phone rectangle; no playback.
5. Photo collage heading `Take photos of your everyday life, collect words along the way`.
6. User block: `We ❤️ Our Users`; `Real feedback from real learners.`; `Scan this QR code with your phone to download Ridgeline 24.` QR is a blank white square in the captures.
7. Two legible five-star reviews: `Learning vocabulary has never been easier! May 6 · by River Finch` — `My child keeps asking me what the English names of various objects are. This app is incredibly handy!`; `Cute and simple! April 9 · by Blue Porcelain` — `The interface is refreshingly light and enjoyable to use! However, there are a few bugs in the example sentences. The Japanese words in Katakana are sometimes confused; one word is recognized, but the example sentences use a different one. >>` River Finch is a fictional reviewer substitution.
8. Belief headings: `Ridgeline 24 is built on a simple belief: creativity thrives on curiosity.`; `We design playful tools that turn everyday moments into something personal, joyful, and worth remembering.`; `Inspired by real life and real people, we chase sparks of language wherever they appear.`
9. FAQ: `Questions? We've got answers`; `Find answers to the most common questions about using our app on your mobile device.` Five collapsed questions: What is Ridgeline 24?; How does Ridgeline 24 work?; Do I need an account to use Ridgeline 24?; Is Ridgeline 24 safe? How does it handle my photos?; Can kids use Ridgeline 24? Link `more`. Answers were not observed.
10. Closing copy `Learning a new language starts with one small moment. Start capturing words today, and watch your vocabulary grow with every snap.` plus the two store-style badge labels.
11. Footer columns `Ridgeline 24` (Download App, Our Story, Support, Contact Us); `Company` (Terms of Service, Privacy Policy, Press); `Social` (Twitter/X, TikTok, Instagram); `Ridgeline 24 © 2025`.

## About and not-found pages
About: H1 `Why We Built Ridgeline 24`; tilted Polaroid label `A child's drawing` (replace the child photo with an abstract paper drawing); bold copy `Ridgeline 24 actually started from a very simple moment in everyday life with my daughter.`; then `Back in 2022, she was going to kindergarten near my office. Every day on the way home, she'd point at things and ask me:` and `“How do you say this in English?”`. More text was below the observed region.

Not found: `/pricing`, `/blog`, `/contact`, `/careers`. H1 `Page not found`; copy `It looks like the page you're looking for does not exist or has been moved.`; green cactus illustration; `Back Home` button. HTTP status was not captured.

## Motion and unknowns
Hero heading appeared blank/slow on one capture but was legible after reload; section headings sometimes sharpened on scroll. Essential content should render immediately in the reference. Images are stand-ins and render directly; QR stays blank. FAQ answers, other review text, small phone UI, About continuation, link targets, mobile layout, and exact animation timing were not observed. No prices, statistics, loader, or cookie dialog.
