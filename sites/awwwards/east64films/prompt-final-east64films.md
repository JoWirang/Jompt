# Final Prompt — 1:1 Replica of Aurelia Lab

Rebuild the Aurelia Lab website so it is EXACTLY 1:1 with the observed design: appearance, text, numbers, colours, layout, components, animation and behaviour — without adding, changing or "fixing" anything. Build ONLY from the specification below. Copy text verbatim. Do not change numbers or dates. Do not add any section, page, text, button, form, popup, cookie banner, newsletter or decoration that is not in the specification. Video, moving images, WebGL and 3D canvases are replaced by labelled panels plus CSS animation, NOT a video tag. Technology: HTML + CSS + JS, no video tag. Do not write three-letter currency codes in the build. Use only the generic brand `Aurelia Lab`, the domain `aurelialab.example` and the email `hello@aurelialab.example`. Photographs are never reproduced: use mockup or generated placeholder panels that keep the composition (size, position, colour mood, general subject).

## 1. Identity

- Site name: Aurelia Lab
- URL: https://aurelialab.example
- Site type: company profile / portfolio of an international production company based in Tokyo (commercials, music videos, branded content, television, film). The homepage could not be observed (solid black screen); /about and /contact loaded.
- Observation date: 27 Nov 2026, desktop viewport 1919×998.
- Page titles: homepage "Aurelia Lab | Tokyo-Based International Production Company"; /about/ "About | Aurelia Lab"; /contact/ "Contact | Aurelia Lab"; the three 404 pages "404 | Aurelia Lab".

## 2. Site Map

| Page | Path | Observation status |
|---|---|---|
| Homepage | / | NOT OBSERVABLE — solid black screen in every capture |
| Pricing | /pricing | 404 ("Page Not Found") |
| About | /about/ | Loaded |
| Blog | /blog | 404 (identical to /pricing) |
| Contact | /contact/ | Loaded |
| Careers | /careers | 404 (identical to /pricing) |

- Homepage navigation: TOP (/), WORKS (/works/), ARTISTS (/artists/), ABOUT (/about/) plus a language switcher "JP / EN". Link targets were not clicked.
- No cookie dialog appears on any page.

## 3. Colour Palette

Hex values are visual estimates, not stylesheet values.

| Colour | Estimated hex | Used for |
|---|---|---|
| Black | #000000 | Homepage background (solid black), near-black About intro background, buttons |
| White | #FFFFFF | Text on black, form fields, bottom-right contact box |
| Pale grey | #EDEDED | Background of the 404 and Contact pages |
| Dark grey | #333333 | Body text |

- Measured tokens from the terminal inspection: dark backgrounds #1a1a1a / #151515, text #fff, accent red #e74c3c / #e43936, plus #f6b000, #4eaebf, #00a44d, #f46f2c; small text #5a5751, #666, #b9b9b9.
- Full-colour photography elsewhere: dark on-set hero, teal-shirt/graffiti carousel slide, red-lit corridor in the Works banner — all replaced by composition-matched placeholder panels.

## 4. Typography

- High-contrast serif display type, large, for "404", "Works" and the About hero heading (measured: a matrix-style extended semi-narrow display face, H1 clamp(30px, 4vw, 44px)).
- Small plain sans-serif for navigation, body copy, labels and form fields (measured: a Helvetica Neue style grotesque, with Noto Sans JP for Japanese).
- The logo mixes a large serif "64" with smaller lettering. Exact font names are unverified.

## 5. General Layout

- Fixed-style header: strapline top-left, logo "Aurelia Lab 64" (with oversized "64") centred on top, navigation top-right and "JP / EN" at the far right.
- Full-bleed wide photography; a narrow centred text column for the About intro and the Contact form; white form fields on pale grey; square black buttons with white text ("◄ TOP", "► SEND", "► VIEW MORE").
- No conventional footer on any page (no copyright line, address block or link columns). The only persistent bottom elements: "FOLLOW US" with Instagram/LinkedIn icons bottom-left, and a white box "For production and talent inquiries, please get in touch here. ► CONTACT" bottom-right.

## 6. Section Order per Page

- Homepage: NOT OBSERVABLE (black screen) — only facts from the page text (see 7).
- /about/: photo hero → "► ON SET" / social-handle carousel (5 slides) → three centred paragraphs → "Our Strengths" (01–03) → company panel → "Selected Clients" (24-logo grid) → full-width "Works" banner.
- /contact/: "Contact" heading → intro → one centred form → "► SEND" button.
- 404 pages (×3): site header and persistent elements → huge "404" → "Page Not Found" → copy → "◄ TOP" button.

## 7. Per-Section Spec

### Homepage — NOTE PAGE (not observable)
- Every capture is a solid black square with only the mouse cursor visible.
- Facts verified from page text only: header text "CREATIVE PRODUCTION COMPANY＠TOKYO, JAPAN"; navigation "TOP", "WORKS", "ARTISTS", "ABOUT"; language switcher "JP / EN"; main region labelled "Works" holding an empty level-1 heading; bottom-left "FOLLOW US" with Instagram and LinkedIn icons; bottom-right box "For production and talent inquiries, please get in touch here." with a "CONTACT" link.
- No loader, hero headline, section heading, copy, statistic, price, name or footer is visible. The replica shows the solid black stage with those persistent elements and the faint pulsing hint only.

### /about/ — hero
- Dark on-set photo (crew around a camera and monitor), side labels "► TOP" (left) and "ABOUT" (right), heading "We Are A Global Creative Production Company", subheading "PRODUCTION / POST-PRODUCTION / ARTIST MANAGEMENT".

### /about/ — "► ON SET" carousel
- Photo carousel with five dot indicators (second dot active when visible). Slide buttons labelled in Japanese "スライド1へ" to "スライド5へ". Auto-advance is NOT confirmed.

### /about/ — three intro paragraphs (near-black ground, centred)
- The company is "a Tokyo-based international production company" making "commercials, music videos, branded content, television, and film" from "concept to final delivery".
- The process is "borderless", working "seamlessly across cultures, languages, and markets".
- In-house post-production covers "editing, color grading, CGI/VFX, and sound design".

### /about/ — "Our Strengths"
- "01 Multilingual Team" — "Multilingual creators with strong communication and global perspective."
- "02 Talent Relations" — "Discreet and thoughtful collaboration with high-profile clients and talent."
- "03 Global Reach" — "International in approach, working seamlessly across local and global productions."

### /about/ — company panel (over a studio photo)
- COMPANY: Aurelia Lab Co., Ltd. · ADDRESS: Minami-Aoyama district, Minato-ku, Tokyo, Japan (street and district only) · PRESIDENT: Haru Mori (fictional) · ESTABLISHED: 22/2/2023 · CAPITAL: 10 million yen (a company capital figure, not a price) · EMAIL: hello@aurelialab.example · GROUP: a parent-company link.

### /about/ — "Selected Clients" (3 rows × 8 columns, 24 logos)
- The original lists real third-party brands. In this sanitised replica use 24 generic wordmark placeholders in the same grid (fashion, watch, hotel, automotive, magazine and consumer-goods styles), no real logos.

### /about/ — full-width "Works" banner
- "Aurelia Lab" above a large "Works" with a "► VIEW MORE" button over a cinematic photo. The photo CHANGES between two captures taken seconds apart (a woman's face in profile, then a red-lit corridor with an orange-beanie person) while the heading and button stay the same — replicated with a labelled panel plus a CSS animation that swaps the panel label, mechanism and timing unspecified.

### /contact/ — form
- Heading "Contact"; intro "For production inquiries and artist bookings, please contact us here. We also accept production-only requests."
- One centred form: "Name *", "Company *", "Subject *" (dropdown: "Please select", "Film / Video Production", "Post-Production", "Artist Booking", "Production Services Only", "Other"), "Artist" (dropdown: "Please select" plus seven fictional artist names), "Email", "TEL", "Consultation Details *" (large text area), then "Please read the Privacy Policy, and after agreeing to it, click the SEND button." and the black "► SEND" button. The form sends nothing.

### 404 pages (×3: /pricing, /blog, /careers)
- Pale grey ground, site header and persistent "FOLLOW US" / contact box, huge "404", heading "Page Not Found", copy "The page you are looking for could not be found." / "It may have been moved or deleted.", and a black "◄ TOP" button.

## 8. Components & Interactions

- ON SET carousel on /about/: 5 slides + 5 dots; auto-advance not confirmed.
- Works banner on /about/: the photo changes between captures — labelled panel plus CSS animation, NOT a video tag.
- Contact form: fields and dropdowns as seen; not filled or submitted during observation.
- No loader on any page. No verified autoplay video. Hover effects were not tested.
- At one About scroll position the white header text is barely legible over the pale grey ground.

### 8A. Motion table

| # | Motion | Trigger | Behaviour | Duration / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loader / spinner | Page load | NONE on any page | not recorded | Does not exist |
| 2 | Homepage autoplay video | Page load | Homepage stayed black and silent for a 10-second listen; playback cannot be confirmed | 0 video tags in the raw HTML | Not verified |
| 3 | ON SET carousel (About) | Scroll / dot | 5 slides + 5 dots; auto-advance unconfirmed | 800ms cubic-bezier(0.215, 0.61, 0.355, 1) slide opacity; dot 500ms; bar 100ms linear | Not verified |
| 4 | Works banner photo change (About) | Automatic | Photo changes while heading and button stay | not recorded | Verified |
| 5 | Scroll animation | Scroll | Content simply appears while scrolling | not recorded | Not verified |
| 6 | Hover effects | Hover | Not tested | 400ms cubic-bezier(0.65, 0, 0.35, 1), per-letter stagger 0–460ms | Not verified |
| 7 | Blank black homepage | Page load | Solid black viewport with no loader/text/image/audio | not recorded | Not verified |

## Measured CSS Values (terminal inspection)

- Fonts: Helvetica Neue style grotesque (--ff-en) + extended semi-narrow display (--ff-en2) + Noto Sans JP (--ff-jp); Japanese serif for JP headings.
- Durations and easings: ON SET slide opacity 800ms cubic-bezier(0.215, 0.61, 0.355, 1); dot width/background 500ms same curve; dot progress bar scaleX 100ms linear; homepage hint pulse 2.4s infinite ease-in-out; button character transform 400ms cubic-bezier(0.65, 0, 0.35, 1) with stagger 0–460ms; site transitions 500ms / 800ms / 1.6s with cubic-bezier(0.25, 0.46, 0.45, 0.94) / cubic-bezier(0.215, 0.61, 0.355, 1) / cubic-bezier(0.165, 0.84, 0.44, 1); form error list fade 300ms ease-in; works preview 150ms.
- Layout: breakpoints min-width 1024px and 768px, max-width 768px; H1 clamp(30px, 4vw, 44px); most common radius 4px then 999px; `prefers-reduced-motion: reduce` present.

## 9. Flows

- Contact form: Name → Company → Subject → Artist → Email → TEL → Consultation Details → read Privacy Policy → "► SEND". Not submitted during observation.

## 10. Responsive

- Only the 1919×998 desktop viewport was observed. Mobile and tablet behaviour is unverified.

## 11. What Does Not Exist

- No prices or money figures other than "10 million yen" (company capital).
- No cookie dialog. No conventional footer. No loader. No verified autoplay video.

## 12. Still Uncertain

- The whole homepage must be replaced once a live observation succeeds — its hero, work thumbnails, sections and footer could not be seen.
- Whether the black homepage area is a failed video, a black video frame or an intentional ground.
- Mechanism and timing of the Works banner photo change; carousel auto-advance.
- Link destinations not clicked (TOP, WORKS, ARTISTS, ABOUT, JP/EN, social icons, contact box, VIEW MORE, Privacy Policy, parent-company link).
- Exact font names, exact colour values and mobile behaviour.
