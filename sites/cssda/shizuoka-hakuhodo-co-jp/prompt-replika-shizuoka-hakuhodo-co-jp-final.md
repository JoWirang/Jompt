# Pica Collective Two — Regional Creative Agency Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer rebuilding a Japanese regional advertising agency homepage as a faithful, self-contained static replica.

## Goal
Recreate the Pica Collective Two homepage: logo header, white hero with black wavy chain-like line graphic, auto-playing centred works carousel, PEOPLE, MESSAGE and NEWS blocks, fixed circular contact ring at bottom right, link-grid footer, plus the /people/ second view inside the same file.

## Rules
- One `index.html`, inline CSS and JS only; no external fonts, images, scripts or requests; no video.
- Japanese and English copy stays verbatim. Copy marked as cut off ("…") stays cut off. The unreadable hero headline and logo sub-line are not quoted or built.
- Photos become CSS colour placeholders. No cookie banner.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
- Name: Pica Collective Two — https://picacollectivetwo.example
- Type: regional advertising / creative agency (Japan). Japanese with English section labels.
- Palette: white background, black text and line graphic, dark navy pill buttons, full-colour photos.
- Type: large widely tracked uppercase serif for section headings; plain Japanese sans for body; a mincho serif for accents (generic stacks).

## §2 Header
- Logo "Pica Collective Two" at the left (small Japanese sub-line unreadable, not quoted).

## §3 Hero
- Full-width white area with a black wavy chain-like line graphic and circles (seen after scrolling back; the first load was blank white). Headline unreadable — not built.

## §4 Works carousel
- Horizontal strip, several slides visible, centre slide in focus, looping.
- Slides: "三陸産と常磐産うめぇもん！キャンペーン", "青葉県ガストロノミーツーリズム推進事業", "CHERRY BEANS POTATO", "青葉市プラモデル…".
- Autoplay every 3s with a 1s transition, only while in view.

## §5 PEOPLE
- "PEOPLE" / "日本の未来が地域の発展にかかっている今こそ、" / "クリエイティブな能力を輝かせ、時代を切り開いてゆくチャンス。" / "広告領域だけにとらわれない自由な発想で、" / "世界を驚かせるローカル発の価値づくりを。" / "VIEW MORE".

## §6 MESSAGE
- "MESSAGE" / "地方から、時代の景色を変える。" / "VIEW MORE".

## §7 NEWS
- "NEWS" / "2026.11.19" / "地域青年会議×ピカ「日本ウェルビーイング研究会議」が…" / "VIEW ALL".

## §8 Fixed contact ring
- Wavy circular ring fixed at bottom right (about 9.72vw, offset 1.11vw). Built static, as observed.

## §9 Footer
- "TOP", "ABOUT", "COMPANY", "SERVICE", "PURPOSE", "MESSAGE", "SOLUTION", "WORKS", "PEOPLE", "RECRUIT", "PRIVACY POLICY", "HOW TO SITE", "LINKS", "CONTACT".
- "Copyright© 2023 Pica Collective Two All rights reserved."

## §10 Second view: /people/
- "PEOPLE" / "山田 花子" / "青葉ビジネスデザイン部 ビジネスプロデューサー 2015年入社" / "佐藤 健太" / "緑浜ビジネスデザイン部 ビジネスプラナー 2022年入社"; both portraits hold a large black letter "S".
- Opened from "PEOPLE" links; "TOP" returns.

## §8A Motion Table
| # | Trigger | Element | Effect | Status | Duration |
|---|---|---|---|---|---|
| 1 | Time | Works carousel | Visible slide set changes (8, 1, 2 → 7, 8, 1) | Verified | 3s interval, 1s transition |
| 2 | Load / scroll back | Hero line graphic | Blank first, then lines and circles | Not verified | not recorded |
| 3 | Time | Fixed contact ring | Rotation not confirmed | Not verified | not recorded |
| 4 | Hover | "VIEW MORE" | No visible change | Not verified | not recorded |
| 5 | Scroll | Section reveal | Sections appear on scroll | Not verified | not recorded |

## Responsive
- Desktop observed. Stack blocks vertically and shrink the ring on narrow screens.

## What Does Not Exist
- No cookie banner, strip or modal; no forms; no hero headline text.

## Build
- Single `index.html` with a JS carousel that runs only when visible and a hash-free view switch for /people/.

## Verify
- Copy verbatim; carousel advances every 3s; PEOPLE view opens and TOP returns; no network requests; reduced motion stops autoplay.
