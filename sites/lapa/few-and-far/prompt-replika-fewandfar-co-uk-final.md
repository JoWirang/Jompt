# Type & Grid Collective — Charity Digital Agency Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds editorial agency sites exactly as observed, without redesigning, completing cut-off text or inventing content.

## Goal
Build a 1:1 replica of Type & Grid Collective (typegridcollective.example), a fictional Good Business™-certified digital agency for charities: the home page and the About us page as two views in one `index.html`. All copy is English and verbatim; text marked [cut off] stays cut off.

## Rules
- Copy text verbatim, including truncated sentences; never complete them.
- Do NOT build the first-report headline "Making the world a better place, one pixel at a time", the label "Charity Websites", or the cookie banner ("This website uses cookies. Manage Accept all"): these are notes only.
- The visible hero headline has no brackets around "better"; the raw HTML only has a screen-reader H1.
- Photos (office, booklet, case study images) are neutral gradient placeholders.
- Colours: near-black warm #211e1c, charcoal #32302E, white, light grey #DDDDDD, mid grey #767676, accent red-orange #F72E2E, green #158642, pale green #C9FDC6, yellow #ECC159. Fonts: a generic neo-grotesk sans for body and a contrasting italic serif for emphasised words ("better", "difference", "free", "helped us").
- Durations were not recorded for the observed motions; use gentle stand-ins and respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Name "Type & Grid Collective" (logo "Type & Grid Collective®"); site type: digital agency for charities. Meta description begins "We help charities make the world a better place".

## §2 Loader and header
- First load: a black screen with a single small white dot in the centre (loading screen), then the hero appears.
- Dark header: logo left; "About us", "Our Work", "Charity Hub" and a white pill menu button (three-line icon only) on the right. Hovering "About us" / "Our Work" shows no visible change.
- A small white custom cursor dot follows the mouse (blend difference).

## §3 Hero
H1 "We help charities make our world a better place" ("better" in italic serif circled by an oval). Intro: "We're a Good Business™ Certified digital agency that creates brands, websites and fundraising campaigns to make charities resonate with funders and those they help." Buttons "About us" (white pill, black text) and "Book a Call →" (white text). Badge "Certified Good Business" — "This company meets verified standards for social and environmental business practices. Learn more at typegridcollective.example". Large warm office photo placeholder on the right with a white webinar card pinned bottom right: "WEBINAR: 17 NOVEMBER" / "Telling your charity's story, and making sure it gets heard" / "A free webinar for charities on building a brand story worth telling, then getting it found by the people who matter."

## §4 Clients and impact
Client logos: "calmly" / "Civic Health Trust" / "Bright Futures for Kids" / "The Riverside Community Foundation" / "NATIONAL COMMUNITY FUNDS GIVING FOR LOCAL GOOD". "Our impact": "30+" — "We've worked with over 30 charities."; "250+" — "We've delivered over 250 projects and counting."; "46k" — "We've helped charity staff save over 46,000 hours in total, so they can get back to doing what they do best." Link "See our work →".

## §5 Case studies
"Work that's making a difference" ("difference" italic). Panels change with scroll (Haven Cymru → Calmly → Safe Harbour), large image on the right, cream background:
- "CASE STUDY" — "The largest charity in the region receives a transformative new platform for their supporters, beneficiaries and their team" — "Haven Cymru (pronounced roughly as 'hay-ven kum-ree') are the largest charity in the region and the largest provider of support to young people, women and children in the country too. We supported them through a Digital Transformation, with game-changing results." — "See the results →"
- "CASE STUDY" — "Supporting healthier minds to over half a million people across Northdale & Fellside" — "An accessible and inclusive platform that ensures there is mental health support for the people of Northdale & Fellside." — "See the results →"
- "CASE STUDY" — "Supporting families to build brighter futures through a new brand and website" — "Safe Harbour support victim-survivors of domestic abuse. We rebranded them with their new name and created a platform to support the people they help and how people can get help." — "See the results →"

## §6 Impact Optimiser and Nurture Programme
- "IMPACT OPTIMISER" — "Need a free expert pair of eyes?" ("free" italic) — "We're giving back to charities of any size who need assistance in making their website work harder for them. Our free Impact Optimiser is a bespoke document we provide to help your charity increase your online donations" [cut off]; booklet placeholder reading "Hi, National Community Funds. [This] is your Impact Optimiser." [cut off].
- "THE NURTURE PROGRAMME" — "Meet Stand For Office and the other charity partners on the Nurture Programme" [cut off] — quote: "they're thoughtful, kind and really understood our mission and how to effectively share it to grow our community. Type & Grid Collective helped us take the content we already had and go the extra mile in making it more impactful and accessible. We'd really recommend them to any non-profit." — "Stand For Office".

## §7 From the Journal
- "Three years with The Tale Circle: why good digital work takes time" — "The Tale Circle grew from five schools to nearly 200. Fiona shares how a new membership website and our Nurture Programme made the team's time count." — "2nd Nov 2026" — "Read →"
- "A small charity, a big rebrand, and no budget" [cut off] — "Rebranding and rebuilding [a charity website pro bono, helping Next Horizon] the Future reach communities" [cut off].
The section between the Nurture Programme and the Journal was not observed; build nothing there.

## §8 Footer
Dark: "Being the" "best" "we can be" — "As a Certified Good Business™ and Fair Pay Employer, we consider the impact of every single one of our d" [cut off] — "Digital tips and charity tricks to your inbox" — "Sign up to our newsletter to hear about our latest digital news, events we are speaking at in the ch" [cut off] — "Sign up" (inert form) — "© Type & Grid Collective Ltd" "Registered in England under company number 00000000" "12 Example Wharf, Northtown, NT1 0AA" — "Contact us" "Privacy Policy" "Cookie Policy" "Colophon" "LinkedIn" "Instagram" "Threads".

## §9 About us view
"ABOUT US" — "We work with charities to increase impact, tell inspiring stories and remove stigma. Their causes helped us and will help others to make our world a better place." ("helped us" italic) — "Our purpose" — "Charities need help in a digital world. To tell their stories, to be heard, to allow them to do more. We have personal experience of how good causes have helped us and now we've made it our purpose in life to help them to make the world a better place." — "As a Certified Good Business, we provide expertise in the fields of branding, design and development to charities, and by understanding their mission and values we create bespoke brands and tools to give them a renewed confidence to help them achieve their goals." — "Our Impact" "We're a Good Business →" — "Our values" (body not visible).

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Black loading screen with a white dot | first load | loading indicator | not recorded |
| 2 | Case study panels change with scroll, no visible fade/slide | scroll | not verified | not recorded |
| 3 | Hover "About us" / "Our Work": no change | hover | not observed | — |
| 4 | White cursor dot follows the mouse | mouse move | verified | not recorded |
| 5 | About headline enters skewed/wavy, then settles straight | About load | verified | not recorded (stand-in 600ms) |
Menu overlay utilities use 1250ms and 1550ms; default easing cubic-bezier(.4,0,.2,1).

## Responsive
Breakpoints min-width 425/640/768/1024/1280/1660/1820px. Container max-widths follow those steps. Headings h1 40px (34/32px smaller), h3 28→36px, body 16–20px. Only desktop was observed; stack hero and case studies on small screens.

## What Does Not Exist
The "one pixel at a time" headline, a "Charity Websites" label, a built cookie banner, an opened menu, recorded content between the Nurture Programme and the Journal.

## Build
One `index.html`, inline CSS and JS, hash routing to `#/about`, loader overlay, JS cursor dot, sticky case-study panel switcher, gradient placeholders.

## Verify
- All cut-off texts stay cut off.
- Home order: hero → clients → impact → case studies → Impact Optimiser → Nurture Programme → Journal → footer.
- No external requests, no `<video>`/`<audio>`.
