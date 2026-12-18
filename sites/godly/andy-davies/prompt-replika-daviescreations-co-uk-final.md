# Sora Takahashi Co — Designer Portfolio (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding an ultra-minimal designer portfolio: a single deep-blue screen of light white text, with no images and no motion.

## Goal
Build a 1:1 replica of https://soratakahashico.example (portfolio, English): the homepage and the Friends page, in one self-contained `index.html`.

## Rules
- Copy verbatim, including the "Jepser" spelling on the Friends page.
- Colours in words: solid deep ultramarine blue background, pure white text and links; nothing else.
- Light-weight (300) plain sans-serif, generic stack only; fluid size from about 18px to 32px, line height 110%. No external fonts, images, `<video>`/`<audio>` or requests.
- No header bar, footer, loader or cookie banner. Zero transitions or animations; hover only drops opacity to 0.65 instantly.

---

# Replica Specification

## §1 Identity
Sora Takahashi Co (Sora Takahashi Co Creations). Observed 27 Nov 2026 on desktop (1919×998). No H1 in the raw HTML.

## §2 Layout
Body is a two-column grid (1fr auto), 20px padding, full viewport height. Short bio top left (max width about 28 characters per line); single link "Friends" top right. One screen, no scrolling.

## §3 Homepage copy
- "Hi, I'm Sora Takahashi Co, a designer and art director based in Manchester. I like working with brands, studios and agencies on projects involving identity, digital and print."
- "I've had the pleasure of working with a wide range of clients, including Niko, Meridian Motors, Squareplot, Montclair, Bang & Orsen, Burnberry, Beatline, New Ballast and LVMX."
- "I'm currently a Senior Designer at Studio D9 in Amsterdam."
- Links "Email" and "LinkedIn" below (destinations not recorded: inert).

## §4 Friends page
Title "Sora Takahashi Co — Friends". Same blue, white text, "Index" top right (back to homepage). Two columns of names with a 5rem gap:
- Left: Jepser Lindqvist,Joost Halver,Victoire Dumas,Raffaele Ferri,Nolan Rigby,Jon Wade,Rafael Ferro,Luis Bravo,Marcus Browne,Thomas Aubert,Johannes Heller,Michael Speer,Miquel Pomar,Flavien Guerin,Ken Pardo
- Right: Om Nair,Jordan Wills,Baptiste Brun,James Choi,Jantana Henry,Hanna Xue,Margherita Gallo,Martina Salvi,Tiffanie Marchal,Alicia Goodwin,Jakub Zelenka,James Warden,Isabel Morales,Andrea Matos,Steve McGraw

## §8A Motion Table
| # | Element | Trigger | Status | Duration / easing |
|---|---|---|---|---|
| 1 | "Friends" link goes slightly paler (opacity 0.65, instant) | Hover | Not observed as animation | not recorded |
| 2 | Page appears instantly and stays static | Load / scroll | Not observed (no motion) | not recorded |

Documented: 0 animations. The site's CSS has zero transitions, animations and keyframes.

## Responsive
At 768px and below the grid becomes one column, the nav link moves under the bio and bio line height becomes 125%.

## What Does Not Exist
Header bar, menu, footer, images, headings, prices, cookie banner, loader, any motion.

## Build
Inline CSS and a tiny hash router (#/ and #/friends). "Friends" and "Index" navigate; "Email" and "LinkedIn" are inert.

## Verify
Copy exact, colours and type as described, no external requests, nothing moves.
