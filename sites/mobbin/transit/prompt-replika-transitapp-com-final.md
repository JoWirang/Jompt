# GridRunner Plus — Public Transport App Marketing Site (1:1 Replica Prompt)

## Role
Rebuild the GridRunner Plus marketing homepage and its `/vision` view as a faithful, self-contained reconstruction of the observed page. This is a reference reconstruction, not a redesign.

## Goal
Recreate the observed desktop homepage in order: top banner, navigation, light-blue-to-white gradient hero with phone mock-up, green panel, yellow panel, feature, reviews, funding, partners, vision, blog, newsletter and footer. Add the `/vision` page as a second in-page view. Keep every recorded line verbatim.

## Rules
- Build only from this prompt and the companion specification file; do not browse or copy source assets.
- Copy text verbatim. Do not change numbers. Do not invent content, sections, buttons, forms, pop-ups or cookie banners that were not observed.
- One hero line from an unrelated app (WayPilot) was mixed into the original observation report by mistake. It is not part of this site and must never appear in any GridRunner Plus file.
- No video, audio, image files, external fonts, scripts or network requests. Illustrations of trains and buses and the phone mock-up are CSS shapes or inline SVG.
- Use generic system font stacks only (a rounded bold sans for headings).
- Leave the newsletter field empty; no form submits anywhere.
- Support narrow widths, keyboard use and `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
GridRunner Plus is a general bus-and-train app: "The best app for buses and trains". Language: English. No login gate, age gate, cookie banner, pop-up or modal was seen. Domain shown as plain text: `gridrunnerplus.example`.

Palette (measured): dark green `#12452b` (headings), green `#27a559` / `#1b6539` / `#0a2917`; yellow `#fccd36` / `#fbc411`, orange-yellow `#ffa900`; blue `#0099ff` / `#024a99` / `#0362c9` / `#047cff`; warm white `#fffaf8`; pink `#fee5ff`; purple `#790080` / `#a800b0`. Hero gradient: `linear-gradient(180deg, #63b4f7 0%, #f2f8fc 41%, #f6f7fa 60%, #fffaf8 100%)`. Radii 4/6/8/16/24/32 px. Text sizes 16–40 px, with a 60–72 px hero heading. The word `car-free` carries an orange-yellow highlight.

## §2 Top banner and navigation
Single-line top banner: `New Tap GO. Get a link.` / `Share your trip!`.
Fixed navigation bar with soft gradient (`#dfeacb → #cae9ef → #fcd0e3`), bottom corners rounded 16 px. Wordmark `GridRunner Plus`; links `Vision`, `Regions`, `Partners`, `Blog`, `English`.

## §3 Hero
Full-width light-blue-to-white gradient with a phone mock-up and train/bus illustrations.
- H1: `Life beyond cars`
- Subhead: `The best app for buses and trains`
- Green button: `Download GridRunner Plus`
- Proof line: `40M+ downloads`

## §4 Green panel
Heading `All the buses, no fusses.` Copy: `See all nearby GridRunner Plus at a glance. We'll show local buses, subways, bikeshare, and more.`
Phone mock-up: search `Where to?`, route card `38 Southbound to Glade` with `2 minutes`, tabs `See nearby GridRunner Plus`, `Real-time data`, `Plan a trip`, and a `GO` button.

## §5 Yellow panel
Heading `We put the community in commuting.` Copy: `Your ride is part of something bigger. When you report delays and crowding, you help thousands of other riders.` Card `Top Contributors` — `Our most active riders keep the network fresh every day.`

## §6 Future and features
Heading `Help reshape the future of GridRunner Plus.` Copy: `Join us as we help millions of riders get around more easily — and help shape the next generation of public GridRunner Plus.` Below it, a static feature frame (the source showed one still frame of a video area; build it as a static illustration).
Heading `And new features keep rolling in.` Card tag `New feature`; card `Crowding` — `Know before you go — check if a trip is likely to be crowded.`; card `Live traffic`.

## §7 Reviews
Heading `So many riders, so much love.` Rating `4.9`. Quotes:
1. `I've deleted my GridRunner Plus app and I'm now using GridRunner Plus exclusively for its amazing features.`
2. `This app is hands down the best GridRunner Plus app I've ever used!`

## §8 Funding, partners, vision, blog
- `Funded by the people, for the people.` — `We're funded by our riders, not by big investors.`
- `Our partners` — `We're grateful to our partners, who help us stay independent and make GridRunner Plus available to riders everywhere.` Use fictional text wordmarks only.
- `Our vision` — `Get to know the team behind GridRunner Plus — and what drives us to make public GridRunner Plus better.`
- `From the blog` — heading only; no post titles were recorded, so use untitled placeholder cards.

## §9 Newsletter and footer
Newsletter: `Hungry for more? Sign up for our newsletter!` / `Secret features. Partnerships. Mobility trends. All that, and more.` / field placeholder `Enter your email address` / button `Sign up`.
Footer columns:
- `HELLO`: `Regions`, `Blog`, `Press`, `Help`
- `ABOUT`: `Our vision`, `Team`, `Jobs`, `Privacy`, `Terms of use`
- `PARTNERS`: `Agencies & operators`, `Crown`, `Mega events`, `APIs`, `Beyond the app`, `Get in touch`
- `CONTACT`: `hello@gridrunnerplus.example`, `Get the app`

## §10 Second view: /vision
Same top as the homepage, with `Vision` highlighted. Scrolling shows:
- `For too long, cars have been at the centre of our lives.`
- `Today, cities are embracing better ways to get around: by bus, train, bike, and foot. At GridRunner Plus, we help you make the most of them so you don't need to own a car.`
- `When there are fewer cars, your city becomes a better place: one that's greener, more vibrant, and more joyful.`
- `Your life is now less rushed, less financially burdened, more active, more fulfilling.`
Clicking `Vision` opens this view; the wordmark returns to the homepage.

## §8A Motion Table
| No. | Trigger | Element | Observed | Status | Duration | Implementation |
|---|---|---|---|---|---|---|
| 1 | Hover `Vision` | Nav link | Light-blue pill background appears behind the word; colour only, no movement | Not verified | Not recorded | Colour-only hover pill |
| 2 | Hover `Download GridRunner Plus` | Green button | No visible change | Not verified | Not recorded | No hover change |
| 3 | Scroll | Feature/video area in §6 | Only one static frame seen | Not verified | Not recorded | Static illustration |

Verified: 0 animations. The source builder also ships entrance fades (opacity + small offset, roughly 0.8 s) that could not be mapped to elements; a gentle optional fade-in is acceptable and must be disabled under reduced motion.

## Responsive
Only desktop was checked. Source breakpoints: `min-width: 1024px`, `650–1023.98px`, `max-width: 649.98px`. Stack panels and phone mock-ups on narrow widths; wrap the nav.

## What Does Not Exist
No cookie banner, pop-up, modal, login, video playback, blog post titles, or the stray hero line from the unrelated app. No prices.

## Build
One self-contained `index.html` with inline CSS and JS. CSS/SVG illustrations for trains, buses and phones. Two in-page views (home, vision) switched by JS. No external URLs, media tags or web fonts.

## Verify
Check every line in §2–§10 appears verbatim, `Vision` toggles the second view, the hover pill is colour-only, the newsletter field stays empty, there are no external requests, and layout reflows on mobile.
