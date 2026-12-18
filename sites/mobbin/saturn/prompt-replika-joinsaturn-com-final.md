# Metrik 67 — Social Calendar App for Students (1:1 Replica Prompt)

## Role
You are a senior UI designer and front-end developer who rebuilds marketing sites for consumer apps exactly as observed, with clean rounded sans typography and detailed phone mockups drawn in code.

## Goal
Build a 1:1 replica of the Metrik 67 website (fictional social calendar app for high-school and college students). One `index.html` with two views: the home page and the "Product Updates" page (hash route, reached from the nav link "Updates"). English copy verbatim. Build only from this specification.

## Rules
- Copy text verbatim: no paraphrasing, no case changes, no punctuation fixes, no typo fixes. Numbers and dates exactly as given.
- Add nothing: no pricing (there is none on this site), no extra sections, forms, popups, cookie banner, newsletter, badges, eyebrow labels, tickers or arrows.
- The nav stays visible while scrolling. The "Resources" dropdown opens on hover with no slide or fade.
- The countdowns "ENDS IN 24:59" and "ENDS IN 55:59" are STATIC text. Never run a JavaScript timer.
- No animation was verified on this site. Do not invent motion; content simply appears.
- Colours and fonts are described in words only: white page with near-black text; a bright purple-to-lavender gradient band behind the hero; blue and purple pill buttons; soft pastel calendar cards (pink, lilac, pale blue, pale yellow) inside rounded phone mockups; an orange-to-purple gradient panel behind some phones; a solid black footer with white text. Clean rounded sans throughout: very large bold rounded headings, smaller regular body text, small grey captions for dates and secondary labels, small white text on coloured buttons. Use generic font stacks.
- Phone mockups are drawn with HTML/CSS from the quoted text. No photos, no external images.
- The hero phone differs between loads. Build the "Oct 5" variant (the state that stays after reload); the "Sep 9" variant is recorded under What Does Not Exist.
- Unobserved Updates entries stay unobserved: only the watch, Droidline and "Improving School Schedule Menus" details exist.

---

# Replica Specification

## §1 Identity
- Name: Metrik 67. URL: https://metrik67.example. Type: SaaS / social calendar app for students.
- Home page title: "Metrik 67 - Time Together". Second page title: "Product Updates".
- Observed 28 Nov 2026, desktop only (1919 × 998).

## §2 Nav (fixed, visible at every scroll position)
"Metrik 67" logo on the left; links "Features", "Download", "Resources", "Language", "Updates", "Blog", "Press", "Careers"; buttons "Launch on Web" (white pill, purple text) and "Download App".
Hover "Resources": a dropdown opens below with "Safety Center", "Parent Guide", "Educator Guide", "Law Enforcement" and the chevron flips up. Hover "Launch on Web": no visible change.

## §3 Hero (purple-to-lavender gradient band)
- "Metrik 67. Your Time, Together."
- "Download the app"
- "The calendar that helps you focus on what matters most."
- Store badges "Download on the App Shelf" (with an orchard logo) and "Get it on Play Market" (with a play logo).
- Phone on the right (Oct 5 variant): "Today, Oct 5", "Biology II", "3:30-5:00pm · Room 202", "Captains Meeting", "Team Dinner Kevin's House", tab bar "Now", "Activity", "Directory".

## §4 Intro heading
"The calendar for your best school life, ever."

## §5 Class schedule
- "Your class schedule, finally organized."
- "Never miss a class or an assignment again. Get countdowns for the end of class and see what's next in your day."
- Phone (Sep 9): "Metrik 67", "Me", "Chloe", "Sean", "ENDS IN 24:59", "Biology II", "10:30-11:45am · Room 202", "Next at 11:50am U.S. History", "Due today", "1/3 complete", "Today, Sep 9", tab bar "Calendar", "Inbox", "Directory".

## §6 Group calendars
- "Group calendars to keep your friends in sync."
- "Create a group calendar and share events, stay up to date on your club or team's schedule, and chat about what's coming up."
- Phone: "Girls Varsity Soccer", "Private group · 32 members", "go Ravens!!!", "Maya, Katherine, and 3 others are members", "+ Create event", "Invite", "22 upcoming events", "See all", "NOV 21 Practice Fri, 2:30–4:00pm", "NOV 24 Away vs. Tallow Fri, 8:00–9:00pm", "DEC 1 Tournament Sat, 8:00am–3:00pm", "DEC 2 Home vs. Bellmont Fri, 8:00–9:00pm".

## §7 Compare schedules
- "Compare schedules with friends to find time together."
- "Pick the friends you want to hang out with and see when you're all free at the same time. Your free times are highlighted to make making plans easy."
- Mockups: "Maya and Aiden are studying to..." (cut off in the source; keep the cut), "Hey guys, let's study together after school today!!!", "Compare schedules", "See when you're free together", "Maya, Aiden, Katherine, +3", time rows "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "When is Maya free?", "She's free after 3:30pm!".

## §8 Trust, press and schools
- "Metrik 67 is trusted by more than 1,000,000 students."
- Press wordmarks: "500", "The Capital Ledger", "KBX", "NWB NEWS", "Fortwell", "TEMPO", "WDJ.", "TechChirp", "The Ridge".
- "The first social calendar built for students, by students."
- School wordmarks (some cut off at the screen edges): "UC Bayridge", "UCLV", "UNIVERSITY OF WESTMARCH", "NYC", "Calloway University", "HARWELL UNIVERSITY", "STANMORE", "YARROW UNIVERSITY", "DUNMORE UNIVERSITY", "USV", "Corwin University", "OHIO VALLEY UNIVERSITY", "PENN RIDGE", "PURDALE UNIVERSITY", "WISTERIA", "UNIVERSITY OF MINNOWBROOK", "UW MAPLEDON", "MICHIGAN LAKES UNIVERSITY", "MICHAWAY", "INDIGO UNIVERSITY".

## §9 Download
- "Download Metrik 67 today." with the two store badges.
- Phone: "What's the schedule for today?", "Choose schedule", "Schedules are crowdsourced 🙌 YOU can help keep the schedule up to date!", "Done", "Set the schedule for Friday, Oct 27", "REGULAR SCHEDULES", rows "A Day", "B Day", "C Day", "D Day", each with "Select".

## §10 Footer (black band, both views)
"Legal", "Safety", "Contact", "Updates", "Blog", "Press", "Careers", "© 2026 Metrik 67 Technologies Inc."

## §11 Product Updates view
Title "Product Updates". Left column: entry list, newest first. Right column: detail of the selected entry, with a phone mockup.
Entries:
- "Introducing Metrik 67 for Orchard Watch!" — "October 16, 2024"
- "Metrik 67: Now Available on Droidline!" — "August 13, 2024"
- "Group Calendars" — "July 29, 2024"
- "Improved Calendar Layout" — "July 24, 2024"
- "Gridcal Calendar Integration" — "July 14, 2024"
- "Friendlier Event Invites: Alleviating Stigma Around Calendaring with Friends" — "May 27, 2024"
- "Recurring Events: Expanding Beyond the Academic Day" — "May 15, 2024"
- "All New Cal Compare with Friends" — "March 29, 2024"
- "Bulletin Headlines on Now Tab" — "January 10, 2024"
- "Smart Support Bot" — "December 21, 2023"
- "Activity Center" — "December 14, 2023"
- "Live Activities" — "November 20, 2023"
- "Bulletin Expands Beyond Events" — "November 13, 2023"
- "New Tasks Widgets" — "October 27, 2023"
- "Improving School Schedule Menus" — "October 23, 2023"

Watch detail (partly cut off): "We're excited to announce that Metrik 67 has landed on the Orchard Watch! Your events have never been mor..." then "What's New with the Orchard Watch App?", "1. Countdown at a Glance", "2. Quick Schedule View", "3. Watch Face Widgets", "Seamless Sync with Your Calendar", "Ready to Try It Out?", "1. Install the watch app:", "2. Sync the watch app:", "3. Add a widget:".

Droidline detail: "A warm welcome to Droidline users in the Metrik 67 community: Metrik 67 is now available in the Play Market store! This release brings Metrik 67 fully nationwide and is a major step forward in our mission of building community around the calendar. As of today, Droidline users in high school can track their classes and events, share their schedules, and browse their schools' directories. Support for group calendars and college users is coming soon!"

Schedule menus detail: "We've revamped our schedule menu! Now you can easily preview any schedule before you elect to change to it, providing a more seamless and comprehensive experience." and "Any given high school has various schedules that they follow throughout the year– whether that be one of the school's primary schedules, a modified schedule (e.g. an early dismissal), or a unique day (e.g. an exam day). If Metrik 67 is not showing you the right schedule for the day, you have an option to change your schedule locally on your device. Implementing the schedule preview allows you to more confidentially make a change and know exactly what schedule you're choosing."

Phone on this page: "Got your class schedule?", "Share your schedule, unlock class countdowns, and see who's in your class!", "Statistics II", "11:30-12:30pm · Grey 200", "ENDS IN 55:59" (static), "Today, Sep 5", "Adv Biology Cooper 303", "Girls Varsity Soccer", "Unlisted · 32 members", "go Ravens!!!", "Calendars", "Add new", "Personal calendar", "hello@metrik67.example", "MY GROUP CALENDARS", "What's the schedule for today?", "Choose schedule", "Set the schedule for Friday, Oct 27", "A Day", "B Day", "C Day", "D Day", "Select".

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Blank white page for about 10 s, then full content | first load | unverified | not recorded |
| 2 | Nav stays fixed at the top | scroll | unverified | not recorded |
| 3 | Home sections appear while scrolling (no visible fade or slide) | scroll | unverified | not recorded |
| 4 | "Resources" dropdown opens, chevron flips | hover | unverified | not recorded |
| 5 | "Launch on Web" hover | hover | no visible change | not recorded |
| 6 | Countdown "ENDS IN 24:59" | time passing | static, never ticks | n/a |
| 7 | Hero phone content differs between loads (Sep 9 vs Oct 5) | reload | unverified | not recorded |
| 8 | Updates list and detail scroll with the page | scroll | unverified | not recorded |

Zero motions verified. No transition or animation is built.

## Responsive
Desktop only observed. Tablet and mobile not verified; stack columns to one under 810 px.

## What Does Not Exist
Pricing, forms, sign-in, cookie banner, popups, chat widget, autoplay video, carousels, moving banners, ticking clocks. The first-load hero variant "Today, Sep 9" / "10:30-11:45am" / "U.S. History" is recorded only, not built. Details of the twelve other Updates entries were not observed. Link targets of "Features", "Download", "Language", "Blog", "Press", "Careers", "Launch on Web", "Download App", "Legal", "Safety", "Contact" were not observed.

## Build
One `index.html`, inline CSS and JS, hash routing (`#updates`), no external resources, generic font stacks, CSS-drawn phones and wordmarks. Honour `prefers-reduced-motion`.

## Verify
- Nav, hero copy, all section headings and footer match verbatim.
- 15 Updates entries with exact dates; three details open, the rest do nothing.
- Both countdowns stay frozen at 24:59 and 55:59.
