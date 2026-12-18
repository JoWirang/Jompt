# LatticeCore East (楓林学院大学) — Japanese University Website (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds Japanese university portals: a fixed white header, a fixed vertical utility bar on the right edge, a video-style hero, dense news and event lists, and a two-campus footer, set in a Japanese gothic sans with a mincho serif for headings.

## Goal
Build a 1:1 replica of the home page of 楓林学院大学 (Kaede-Rin LatticeCore East), a fictional private university. One `index.html`. Tab title "楓林学院大学". Japanese copy verbatim. /pricing, /blog, /contact and /careers on the source are one shared 404 page; /about is an overview page. Route all of them to the top of home.

## Rules
- Copy every quoted string verbatim; paragraphs not recorded word for word are short summaries.
- There is NO H1 on the home page. The hero overlay "人は、人に学ぶのだ。人は、人と学ぶのだ。" is overlay text, not an H1.
- No prices, no testimonials, no e-mail address anywhere.
- The hero behaves like a video (gray with a spinner first, then a hall interior and a classroom; Pause button; progress 0 to 03:01). Draw it as a labelled gradient panel that cross-fades between two "frames"; no `<video>`.
- The embedded gymnasium film is drawn as a labelled 16:9 panel; no iframe.
- Colours: blue #003396, bright blue #0184dc, dark #001133, text #231815, gray #e5e5e5, background #f7f7f7, white. Red banner and yellow banner accents.
- Fonts: a Japanese gothic sans for body, a Japanese mincho serif for headings; generic stacks only.
- Header height 70px, fixed; right utility bar fixed at right:0; back-to-top "^" appears after scrolling.

---

# Replica Specification

## §1 Identity
- Logo "楓林学院大学 / Kaede-Rin LatticeCore East"; donation button "ご寄付のお願い(楓林学院パイオニア基金)"; icons for location, mail, search; hamburger menu.
- Right fixed bar: Instagram, X, Facebook icons; blue button "受験生サイト"; yellow button "資料請求".

## §2 Hero
- Video-style panel: spinner, then hall interior, then classroom; overlay "人は、人に学ぶのだ。人は、人と学ぶのだ。"; Pause button; progress readout 0 to 03:01.
- Below: red banner announcing a new faculty opening in 2028; yellow banner "合格発表 / 志願者速報".

## §3 NEWS
- H2 "NEWS" with a dated list of university notices (dates plus short titles).

## §4 New gymnasium
- H2 "楓林学院大学　新・第1体育館" with a labelled 16:9 film panel.

## §5 EVENT
- H2 "EVENT" with event cards (date, title).

## §6 Get to know the university
- H2 "楓林学院大学を知る" with tiles introducing the university.

## §7 Faculties
- H2 "学部・大学院"; H3 "Faculty of Economics 経済学部", "Faculty of Business Administration 経営学部", "Faculty of Law 法学部", "Faculty of Humanities 人文学部", "Faculty of Engineering 工学部", "Graduate School 大学院", each with its department list.

## §8 Footer
- 東キャンパス: "〒000-0001", "架空市東区一番町1-1", "TEL.000-000-0000".
- 西キャンパス: "〒000-0002", "架空市西区二番町2-2", "TEL.000-000-0000".
- "© KAEDE-RIN LatticeCore East."
- Back-to-top button "^" bottom right.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Fixed white header | position:fixed, height 70px | n/a | Verified |
| 2 | Fixed right utility bar | position:fixed, right:0 | n/a | Verified |
| 3 | Hero loading spinner | 1s infinite | linear | Verified |
| 4 | General transitions | .15s / .2s / .3s (most often .3s) | ease-out | Verified |
| 5 | Fade-in from below (opacity 0, translate 0 70px) | .7s | ease | Verified |
| 6 | Long opacity fade | 10.8s | ease-out | Verified |
| 7 | Header menu open/close | height .3s, opacity .3s | ease | Verified |
| 8 | Hero video duration | not measured | not recorded | Unverified |

## Responsive
- Breakpoints max-width 768px (main), 880px, 1200px; min-width 769px. Below 768px the right bar collapses to a bottom row and faculty cards stack.

## What Does Not Exist
- No H1 on home, no prices, no testimonials, no e-mail, no cookie banner, no loader beyond the hero spinner. The source has no prefers-reduced-motion rule; the replica adds one.

## Build
- One self-contained `index.html` with inline CSS and JS, gradients and inline SVG for imagery, no external requests.

## Verify
- Header and right bar stay fixed while scrolling; "^" appears after scrolling; hero frames cross-fade and Pause stops them; all headings above appear in order; reduced motion disables the fades and spinner.
