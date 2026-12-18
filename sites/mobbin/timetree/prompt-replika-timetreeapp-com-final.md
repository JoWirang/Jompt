# MetricFlow North — Shared Calendar App (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer. Rebuild MetricFlow North as a faithful, self-contained reconstruction of the recorded observation. This is a replica, not a redesign.

## Goal
Recreate the homepage and the Premium page of MetricFlow North (metricflownorth.example), a shared-calendar SaaS app, matching the recorded copy, numbers, colours, layout, components and behaviour. Build only from this specification; do not add, change or "improve" anything.

## Rules
1. Copy text verbatim: no paraphrasing, no shortening, no case or punctuation changes.
2. Do not fix original typos or spelling.
3. Do not change numbers, prices or dates.
4. Add nothing: no extra sections, pages, buttons, forms, popups, cookie banner, newsletter, badges, eyebrow labels, marquees or decorations. Do not invent a footer copyright line; it was not observed.
5. Keep the interaction model: the header stays visible on scroll; the `Service` dropdown opens on hover with no observed slide or fade; the hero image was pending and then appeared (loading, not animation).
6. Keep the architecture: two pages (homepage and Premium). In a single file, show them as two switchable views.
7. Do not move elements or change font weights.
8. No animations were verified; do not invent motion.
9. Replace the real phone screenshots with CSS/SVG calendar mockups of the same composition, built from the quoted mockup text.
10. Truncated text stays truncated; do not complete it.
11. Use generic system sans-serif fonts only; no named font files, no external requests, no video or audio.

---

# Replica Specification

## §1 Identity
- Name: MetricFlow North. Type: SaaS / shared calendar app. Observed 28 Nov 2026, desktop only.
- Second page title: `MetricFlow North Premium - MetricFlow North`. Homepage title not recorded.
- Palette (measured from the stylesheet): brand green `#20D88C`, ink `#1A1B1C` / `#313131`, body grey `#404040`, light surface `#F5F7FA`, border `#E3E7EB`, dark green `#015941`, white `#FFFFFF`. Hero is a bright green to pale green-yellow gradient; the Premium panel is pale green.
- Type: one system sans-serif stack, no `@font-face`. H1 22px / 700 / line-height 1.4 in the CSS; headings black and bold, body copy small and grey.
- Radii in CSS: mostly 4px, also 8, 12, 16, 20, 24 and 9999px. Breakpoints: 768px, 1024px, 1120px.

## §2 Header
Sticky wrapper (`position: sticky; top: 0; z-index: 100`), header 50px high with 24px inline padding (68px at the wide breakpoint). Logo `MetricFlow North` on the left; menu `Service v`, `Company Information v`, `For Business v`, `Newsroom`, `Login`; button `Get started for free`.
- Hover on `Service`: a pale green dropdown with `About MetricFlow North`, `MetricFlow North Premium`, `Start MetricFlow North`, `Help Pages`, `User Stories`; the `Service` label turns green.
- Hover on `Get started for free`: the solid bright green button turns pale mint.
- Destinations of every link except `MetricFlow North Premium` were not observed.

## §3 Hero
Heading: `All your plans, Together in one calendar`. Phone calendar mockup: `January, 2026`, `SUN MON TUE WED THU FRI SAT`, `28 29 30 31 1 2 3`, events `Family`, `Work schedule`, `House cleaning`, `New year's trip`, `Dinner`, `Dad work trip`, `School starts`, `First Karate...`, `Dance`, `Ski trip`, `Daycare PA...`, `Karate`, `Health check`, `Mom health...`, `Sushi dinner`, `At 2pm Mom office`, `Hair salon`, `Dad golf`, `Class obser...`, `Daycare...`, `Pizza`, `School event`, `Wedding Ma...`, `Mom office`, `Karate`, `Mom Birth...`, `Dance`, `Karate`.
Second mockup screen: `Calendar List`, `All`, `Shared`, `Public`, `Nico and Rae`, `University Music Club`, `MetricFlow North Mall`, `Liked Public Calendar Events`, `Create new calendar`, `Activity`, `Event`, `Album`, `Internship`, `Nov 22 Fri 9:00 AM-10:00...`, `Event created`, `Liked`, `Commented`, `9:41`.
Store badges below: `Download on the App Market`, `GET IT ON Play Market`.

## §4 Group sharing
`Manage multiple shared calendars` / `Group-based calendar sharing`.
Body: `Easily share schedules with any group. Create a calendar, send an invite, and you're done. Family, hobbies, school; keep every group in sync with as many calendars as you need.` Link `View User Stories`.
Mockup: `Calendar list`, `All`, `Shared`, `Public`, `Calendar list (2)`, `Family`, `Work schedule`, `Organic Store`, `Liked Public Calendar Events`, `Check the list of the events you have liked in Public Calendars`, `Create new calendar`.

## §5 Calendar filters
`Switch calendars with filters` / `Your Schedule, Your Way`.
Body (truncated): `From your own plans to family schedules and events you care about. Use filters to see everything tog...`

## §6 Premium (homepage)
Pale green panel. Copy: `Go Premium for 4.49 USD/month (44.99 USD/annual) and enjoy ad-free calendars, file attachments, vertical view, prioritized events, and dedicated support, making sharing and managing schedules easier than ever. (Pricing may vary by region and currency. Please check the App Market or Play Market for details.)`
Chips: `Attach files to events`, `Vertical calendar view`, `Pin important events`, `Dedicated support`, `Ad-free experience`, `More`.
Heading `Make scheduling smarter with MetricFlow North Premium`. Truncated copy: `Do you have this kind of trouble? I forgot where I put the hand-out my child brought from school... I can't find the tickets I booked online...`

## §7 User Stories and footer
`User Stories`, `Let us share tips...` (truncated), `See Details`.
Footer columns: `Service` (`About MetricFlow North`, `MetricFlow North Premium`, `Start MetricFlow North`, `Help Pages`, `User Stories`); `Company Information` (`About Us`, `Company Overview`, `Brand Kit`); `For Business` (`Public Calendar`); `Newsroom` (`Newsroom`, `- News`, `- Press Releases`, `- Blog`, `- Updates`, `- Maintenance / Incident`); `Terms` (`Acceptable Use Policy`, `Premium Acceptable Use Policy`, `Public Calendar Acceptable Use Policy`, `Public Calendar Store Acceptable Use Policy`); `Privacy Policy`; `Shared Calendar Guidelines`; `Contact Us` (`Contact Us`). No copyright line.

## §8 Premium page
1. Header with `Service v` and `Premium`.
2. `Try a Better, Ad-Free Calendar — Free for Your First Month`.
3. `Even more convenient shared calendar` + `Upgrade to MetricFlow North Premium, 4.49 USD/month (first month free) or 44.99 USD/annual (first month free, 2 months off), and enjoy an ad-free experience plus file attachments, event sorting, vertical event view, and more for a smoother, smarter shared calendar. (Pricing may vary by region and currency. Please check the App Market or Play Market for details.)`
4. `File attachments` / `Manage files and photos anytime, anywhere.` / `Attach a wide range of files to your events, including PDFs, Word documents, and photos from your phone. By keeping important files right on your calendar, you can access and review them instantly whenever you need.` Mock files `travel itinerary.png`, `ticket.pdf`.
5. `Sort events` / `Never Miss Important Events` / `Keep your key events front and center; pin them to the top of your calendar for instant visibility.` Mock `Nov, 2022 calendar`, `12`, `Day Off`, `Yoga`, `Soccer pr...`.
6. `Vertical view` / `View Up to 3 Days of Events Vertically` / `See up to three days of events in a vertical, hour-by-hour view. With your free time clearly visible at a glance, scheduling and adjustments become faster and easier.`
7. `Compare with the Free Version` table, columns `Feature`, `Free`, `Premium`: group `Attach files to events` with rows `Post photos to event comments`, `Attach PDFs and other files to events`; then `Vertical view` `–` `○`, `Set event priority` `–` `○`, `Dedicated Support` `–` `○`, `No ads` `–` `○`. Per-row pairing follows the report order.
8. `Frequently Asked Questions`: `Can I cancel the Premium?`, `How I can cancel the subscription?` (cut off; no answers recorded).

## §8A Motion Table
| # | Element | Trigger | Status | Duration / easing |
|---|---|---|---|---|
| 1 | Header stays on top | Scroll | Not verified | Not recorded (CSS: sticky wrapper) |
| 2 | `Get started for free` turns pale mint | Hover | Not verified | Not recorded (CSS candidate: background-color .2s) |
| 3 | `Service` dropdown opens, label turns green | Hover | Not verified | Not recorded; show instantly |
| 4 | Hero phone image pending then shown | Load | Not verified | Loading, not animation |
| 5 | Sections appear on scroll | Scroll | Not verified | Not recorded; render immediately |

## Responsive
Only desktop was observed. Keep the page readable on narrow screens: stack the hero and feature columns below 768px, wrap the nav, and let the comparison table scroll horizontally.

## What Does Not Exist
No cookie banner, popup, chat widget, autoplay video, carousel, moving banner, footer copyright line, FAQ answers, or verified animation.

## Build
One self-contained `index.html` with inline CSS and JavaScript. Two views (Home, Premium) switched from the `Service` dropdown and footer link. CSS/SVG phone mockups. Hover dropdown also opens on focus and click. Respect `prefers-reduced-motion`. No external URLs, images, fonts, video or audio.

## Verify
Check every quoted string in both views, the truncated texts, the dropdown items, the comparison table marks, sticky header, absence of a copyright line, narrow-width reflow and no external requests.
