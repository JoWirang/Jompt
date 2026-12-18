# GridRunner Studio — Author Archive Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds literary author archives 1:1: a cream preloader, a fixed one-screen three-column homepage with a portrait, signature and giant serif name, vertical chapter links, and scrolling inner chapter pages.

## Goal
Rebuild GridRunner Studio (https://gridrunnerstudio.example), the official archive of a novelist and screenwriter best known for the cult Undergrid series (books, films and TV, games, theatre, articles), as one `index.html`. The homepage is the main view; Books, Movies, Games, Theater, Articles, News and the shared 404 page are secondary views. Page title: "GridRunner Studio | GridRunner Studio".

## Rules
1. Copy text verbatim, including the typo in the 404 text "You have go back to find them" [sic] and the bracketed counts "[ 10 ]", "[ 3 ]", "[ 5 ]", "[ 2 ]", "[ 47 ]".
2. Keep numbers exactly: years, dates "07 Oct, 2025", "15 Jul, 2025", "25 Mar, 2025", "Jun 28, 2023", ratings "90%", "4.42", "4.7", durations "2h 12min", "21 minutes", "7 episodes, each 50–55 min", age rating "18+", "2026©".
3. Add nothing: no prices, no currency, no video, no cookie banner, no pop-up or modal, no marquee, no visible counter, no typing effect, no autoplay carousel, no contact details.
4. The source has a cream full-screen preloader on every homepage load ("GridRunner Studio" with "Works" below); it fades out with opacity 0.3s ease. The same cream overlay flashes between chapters.
5. Colours (measured): cream overlay #FAF4EB, white #FFFFFF, ink #222222, brown #402100, off-white #FAFAFA, grey secondary text.
6. Fonts: generic stacks only — a serif for the name and large headlines (H1 7.15vw, line-height 106%, letter-spacing -.21vw), a neutral grotesque for body.
7. Links transition 0.3s linear; navigation 0.2s linear; slider dots background 0.1s. Breakpoints 991 / 767 / 479px. Radii 1px / 3px / 50%.
8. The homepage does not scroll at desktop size (1919×998). Inner pages scroll vertically. Images are CSS-gradient placeholders.

---

# Replica Specification

## §1 Identity
GridRunner Studio — novelist and screenwriter. No sign-in exists and none was attempted.

## §2 Header and rails
Monogram "GS" top left; vertical "About" (returns to the homepage); "ENG" language button; five vertical chapter links on the right: "Books [ 10 ] 1 Chp.", "Movies [ 3 ] 2 Chp.", "Games [ 5 ] 3 Chp.", "Theater [ 2 ] 4 Chp.", "Articles [ 47 ] 5 Chp."; "Follow:" with Instagram / YouTube / Facebook icons bottom left.

## §3 Homepage — left column "Latest news"
- "Undergrid 2039: A new chapter of the Undergrid universe" — "07 Oct, 2025"
- "Undergrid Rising — the first Undergrid game built for virtual reality, is available now" — "15 Jul, 2025"
- "Undergrid: Low Light Complete Edition is out now on PocketPlay" — "25 Mar, 2025"
Button "Read all news" (opens News).

## §4 Homepage — centre column
Portrait, signature, "Follow:" icons, rotating role word above the H1 ("Writer", "Author", "Screenwriter", "Speaker", "Citizen"), H1 "GridRunner Studio". Intro (summarised on the source, cut off below the viewport): a novelist, author of the Undergrid series, first published online in 2002 and now translated worldwide. No hero CTA and no footer on the homepage.

## §5 Books view
Title "GridRunner Studio | Books"; H2 "Books [ 10 ]"; subtext "The year is 2033. The world lies in ruins". Ten books in order: "Undergrid 2033" (2005), "Undergrid 2034" (2009), "Undergrid 2035" (2015), "Signal" (2017), "Undergrid 2033. The Gospel According to Arlen" (2020), "Undergrid 2034: The Gospel According to Tracker" (2020), "The Watchpost" (2021), "Undergrid 2034: The Gospel According to Ania" (2021), "The Watchpost: The Northern Path" (2021), "Relay" (2026). Each has "Buy the book", "More info", "Read excerpt" and "Table of contents". Below: H2 "Registration" with fields "First name", "Last name", "Date of birth", "Region", "City", "Gender", "Email", "Phone number", "Password", "Repeat password", checkbox "I consent to the processing of my personal data", button "Create an account".

## §6 Movies, Games, Theater views
"Movies [ 3 ]": "Signal", "Brimstone", "The marsh" — three dots. "Games [ 5 ]": Undergrid 2033 / Low Light / Exile / Rising / Undergrid 2039 — five dots. "Theater [ 2 ]": "Signal", "The pale mill" — two dots. Still thumbnails with "open lightbox" and "Open in fullscreen"; game entries list generic "Play on" store links.

## §7 Articles and News views
"Articles [ 47 ]" — newest "Waiting for a wonder", "Jun 28, 2023". "News" lists the news items.

## §8 Inner-page footer
Portrait + heading "GridRunner Studio"; links "Terms & conditions", "Privacy policy", "News", "Books [ 10 ]", "Movies [ 3 ]", "Games [ 5 ]", "Theater [ 2 ]", "Articles [ 47 ]"; bio line "GridRunner Studio is a novelist and screenwriter, best known as the author of the cult Undergrid series,"; "Designed and developed by FORMWRIGHT"; "2026©". No email or contact details.

## §9 404 view (/pricing, /about, /blog, /contact, /careers)
Title "Not Found"; H1 "Page is not found"; "We're looking for more books for you. You have go back to find them"; button "Go back"; a giant pale "404" fills the background.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration / easing |
|---|---|---|---|---|
| 1 | Role word rotation | Auto | verified | not recorded |
| 2 | Cream preloader fades out | Page load | verified | opacity 0.3s ease (visible about 3–5s) |
| 3 | Cream page transition between chapters | Navigation | verified | 0.3s ease |
| 4 | Progressive image loading | Load / scroll | verified | not recorded |
| 5 | Inner pages scroll | Scroll | verified | — |
| 6 | Link hover | Hover | unverified | 0.3s linear |
| 7 | Dot navigation | Click | unverified | dot background 0.1s |
| 8 | Video, cookie banner, pop-up, marquee, counter, typing, autoplay | — | absent | — |

## Responsive
Only desktop observed. Under 991px the homepage stacks into one scrolling column (news, centre, chapters); the H1 grows to 13.33vw under 479px.

## What Does Not Exist
Live pricing, about, blog, contact or careers pages; contact details; prices; video; cookie banner; pop-ups; marquee; visible counters; typing effect; autoplay carousel.

## Build
One `index.html`, inline CSS and JS. Hash views (#books, #movies, #games, #theater, #articles, #news, #404). Preloader shown for about 1.6s then faded; cream overlay flash on view change. Role word rotates every 2s. `prefers-reduced-motion` skips the preloader, overlay and rotation.

## Verify
Cream preloader; non-scrolling three-column homepage; five chapter links with counts; ten books in order; registration form fields; 404 text with the [sic] typo; inner footer "2026©"; no external requests.
