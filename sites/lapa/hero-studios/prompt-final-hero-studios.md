# SynthDrive — Redirect Stub / Verified-Facts Note Page (1:1 Replica Prompt)

## Role
You are a careful front-end developer who documents a site that cannot be observed as a website, building only what was verified and nothing more.

## Goal
Build a 1:1 replica of SynthDrive (synthdrive.example): a homepage built as a verified-facts NOTE PAGE plus five sub-pages (pricing, about, blog, contact, careers) that are all plain 404 pages. Take all copy from `spesifikasi-hero-studios.md`; invent no text.

## Rules
- 0 videos, 0 images. No `<video>` tags.
- Do NOT build an H1 on the homepage (there is no live H1; the raw H1s are only quoted as text inside a note box).
- Do NOT build any ProNet profile content as SynthDrive content.
- Do NOT invent testimonials, prices or homepage sections.
- Do NOT decode the obfuscated email script from the raw HTML.
- Use the system sans-serif font and a plain white background, matching the observed 404 pages.

---

# Replica Specification

## §1 Identity
- Brand: SynthDrive. Tab title: "SynthDrive - Los Angeles based Web Development".
- Meta description: "SynthDrive is a Los Angeles based web development agency. We analyze your needs and provide creative and technical solutions to help your business succeed."
- The live homepage redirects instantly (meta refresh 0 seconds) to an external ProNet profile; confirmed on repeated loads, in three tabs and after reload.

## §2 Wordmark
- "SynthDrive" as plain text (not an H1).

## §3 Redirect statement
- State that synthdrive.example redirects instantly (meta refresh `0;URL=...`) to a ProNet profile, which is outside the replica.

## §4 Raw HTML facts (3,237 bytes, fetched by terminal)
- Two H1s that are present in the raw HTML but NEVER rendered — show them as quoted text in a note box, NOT as H1s: "SynthDrive" and "is a Los Angeles based web development agency founded in 2001 by Hollis Tamura-Vance".
- Client paragraph summary: technical direction and web development for automotive (Kestrel Motors, Arvo Auto, Norland, Vexa, Lumen Cars, Sorata, Halden) and entertainment (Brightwell Pictures, Summit Reel, Meridian Film Co., Atlas Studios), plus non-profit and lifestyle brands.
- FitText: fittext1 0.8 (min 38px, max 80px); fittext2 1.3 (max 35px). jQuery 1 + jquery.fittext.js. A hosted font kit (font name not recorded).

## §5 Honest note panel
- The site's CSS returns 404 (css/reset.css, css/style2.css), so colours, fonts, durations, easing, breakpoints and radii are not verified.
- The contact email address is not verified (obfuscated script, not decoded).
- ProNet content is NOT built: two different variants appeared between loads, which one is current is unverified, and neither is SynthDrive content.
- "Try Premium for $0" is a ProNet offer, not a SynthDrive price.

## §6 Sub-page links
- Static links to pricing.html, about.html, blog.html, contact.html, careers.html.

## §7 Sub-pages (all identical 404)
- Plain white page, black text. Tab title "404 Not Found". H1 "Not Found". Exact text: "The requested URL was not found on this server." and "Additionally, a 404 Not Found error was encountered while trying to use an ErrorDocument to handle the request." No header, navigation, footer, buttons or links.

## §8A Motion Table
| No | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Homepage redirect to ProNet | meta refresh 0s (instant) | not recorded | verified |
| 2 | Loader | 0 "loader" in raw HTML; none seen | not recorded | NOT verified |
| 3 | Header (sticky) | not recorded (only the ProNet header was seen) | not recorded | NOT verified |
| 4 | Video | 0 `<video>` in raw HTML | not recorded | not verified |
| 5 | Animation / intro | not recorded | not recorded | NOT verified |
| 6 | Footer | not recorded | not recorded | NOT verified |
| 7 | Cookie dialog | not recorded (none seen) | not recorded | NOT verified |
| 8 | H1 FitText (raw HTML, not rendered) | 0.8 min 38px max 80px; 1.3 max 35px | not recorded | verified |

## Responsive
No breakpoints were verified (CSS 404). The note page is a single fluid column with a max width.

## What Does Not Exist
No SynthDrive header, navigation, hero, sections, prices, statistics, testimonials, footer, loader, animation, video or cookie dialog.

## Build
One self-contained `index.html` (inline CSS, no external requests). The sub-pages are shown as an in-page 404 preview. Respect prefers-reduced-motion.

## Verify
No live H1 on the homepage; raw H1s appear only as quotes; every quoted string matches the specification; no ProNet content is built; the page makes no network request.
