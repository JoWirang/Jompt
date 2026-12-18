# Henrik Solberg North — Architecture Biennale Institution Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds public-institution event sites: a thin city-government bar on top, a white sticky header, a full-bleed animated poster graphic as the hero, and plain card lists for interviews and notices.

## Goal
Build a 1:1 replica of the Henrik Solberg North home page (fictional "Henrik Solberg North of Architecture and Urbanism", Korean name "헨릭솔베르그노스 비엔날레"). The site is mostly in Korean with English navigation. One `index.html` holds two views switched by hash routes: the home page (`#/`) and a bare error view shown for `#/pricing`, `#/about`, `#/blog`, `#/contact` and `#/careers`.

## Rules
- Keep the Korean copy exactly as listed below; do not translate it on the page.
- There is NO `<h1>` anywhere on this site: the logo is an image, the hero has no readable headline. Section headings are `<h2>`.
- The hero is a moving graphic, not text copy: very large red Korean letters and the lettering "Henrik Solberg North" pan sideways and are cropped at the left and right viewport edges. Build it as a CSS/SVG panel that pans slowly, plus the two controls "Go to slide 1" and "stop". No CTA buttons, dates or venue text in the hero.
- Colours in words: white page and header, strong red for the hero letters and the "Error Page" text, near-black body text, mid grey secondary text, very light grey panels. Plain sans-serif stack.
- Interview and notice thumbnails are drawn placeholder panels (architectural model / studio / installation scenes in gradients). No `<img>`, `<video>`, `<audio>`.
- The small English overlay on each interview thumbnail is only partly legible; show it as a faint, cropped label and do not present it as verified copy.
- All links whose targets were never observed (navigation, hamburger menu, interview cards, notices, social icons) are dead links.
- No loader, cookie dialog, pop-up or hero CTA. Inline CSS and JS only, no external resources. Honour `prefers-reduced-motion` (the hero stops panning).

---

# Replica Specification

## §1 Identity
- Site: Henrik Solberg North (헨릭솔베르그노스 비엔날레 — Henrik Solberg North of Architecture and Urbanism).
- The root redirects to `/front/kor/index.do`. Home tab title: "헨릭솔베르그노스 비엔날레". Error view tab title: "도시건축비엔날레".
- Language: Korean, with English in the navigation and inside graphics. Short home page: hero graphic, interviews, notices, footer.

## §2 City government bar (top strip)
Thin strip above the header. Left: wordmark "솔베르그특별시" (Solberg Metropolitan Government). Centre: "2026년 11월 시민안내사항 및 행사계획". Right: "지금 솔베르그", "응답소", "정보공개", "분야별정보".

## §3 Main header (sticky)
White, sticky while scrolling. Left: logo image reading "헨릭솔베르그노스 비엔날레" (build as a styled wordmark block, not an H1). Navigation: "ABOUT US", "EXHIBITION(제5회)", "PROGRAM(제5회)", "NEWS", "ARCHIVE", "VISIT", "ENG". Right: hamburger control labelled "전체메뉴 열기" (full menu — never opened; contents unknown).

## §4 Hero
One large animated graphic filling the viewport width: giant red Korean letters and "Henrik Solberg North" lettering, cropped at both edges, shifting position over time. Bottom edge controls: "Go to slide 1" (single dot) and "stop". Only slide 1 is indicated.

## §5 Interviews
- H2 "헨릭솔베르그노스 비엔날레" (no intro copy).
- Three cards side by side, each a link that opens a new window, image placeholder then caption:
  - "한서윤 건축가 인터뷰"
  - "박지오 건축가 인터뷰"
  - "류하람 건축가 인터뷰"
- Each thumbnail shows an architecture model / studio / installation scene with a small, cropped English overlay on the right that seems to read "Henrik Solberg North of Architecture and Urbanism X Southfield Design Forum" (annotation only).

## §6 Notices
- H2 "공지사항"; intro "헨릭솔베르그노스 비엔날레의 소식을 알려드립니다."
- Four notice cards (title + date), in order:
  1. "제6회 헨릭솔베르그노스 비엔날레를 이끌 일제 바른홀트(Ilse Varnholt)를 소개합니다" — 2026-11-26
  2. "'리슨 월' 해오름공원 이전안 시민 의견 수렴 안내" — 2026-11-12
  3. "2026 솔베르그 - 스위스 건축가 교류프로그램" — 2026-11-04
  4. "솔베르그와 스위스, 건축으로 서로의 도시를 읽다" — 2026-10-26
- No "view all" button.

## §7 Footer
"누리집 바로잡기"; "문의 000-0000-0000 hello@henriksolbergnorth.example"; "COPYRIGHT(C) 2024. Henrik Solberg North ALL RIGHTS RESERVED"; a Web Accessibility (WA) certification mark (image placeholder); three social icon links labelled "blog", "Instaframe", "Vidtube". No address, opening hours, map, tickets or contact form.

## §8 Error view
For `/pricing`, `/about`, `/blog`, `/contact`, `/careers`: a plain white page with only the words "Error Page" in red. No header, navigation, heading, footer, buttons or links. No HTTP status is claimed.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Duration / easing | Status |
|---|---|---|---|---|---|
| 1 | Hero graphic pans | load / scroll | Red letters and lettering shift and crop at the edges between views | not timed (stand-in 24 s linear loop) | verified |
| 2 | Sticky header | scroll | White header with logo and navigation stays on top | n/a | verified |
| 3 | Reload keeps scroll position, content unchanged | load | Same bar, header, hero, interviews, notices, footer after reload | n/a | verified |
| 4 | Root redirect to /front/kor/index.do | load | No further redirects | n/a | verified |
| 5 | Hero controls "Go to slide 1" / "stop" | click | Never used; replica "stop" pauses the pan (stand-in) | n/a | unverified |
| 6 | Header navigation and full menu | click | Never clicked | n/a | unverified |
| 7 | Interview card links (new window) | click | Never clicked | n/a | unverified |
| 8 | Notice cards | click | Never clicked | n/a | unverified |
| 9 | Footer social icons | click | Never clicked | n/a | unverified |
| 10 | Loader / spinner | load | None | — | does not exist |
| 11 | Cookie dialog / pop-up | load | None | — | does not exist |
| 12 | Hero CTA button | load | None | — | does not exist |

## Responsive
Desktop only was observed. Under 900 px, hide the navigation behind the hamburger and stack interview and notice cards in one column.

## What Does Not Exist
H1, hero headline text, hero CTA, prices, tickets, statistics, booking, shop, sign-in, newsletter, loader, cookie dialog, pop-up, and real pages at the English paths (they show "Error Page").

## Build
One `index.html`, inline CSS and JS, hash routing, no external resources, generic sans-serif stack, drawn placeholders.

## Verify
- Zero `<h1>` elements in the file.
- The four notices and their dates match exactly; the three interview captions match exactly.
- `#/pricing`, `#/about`, `#/blog`, `#/contact`, `#/careers` show only the red "Error Page".
