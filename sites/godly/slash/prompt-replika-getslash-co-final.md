# ChronoBox Collective — Desktop Task App Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds long, scroll-driven product landing pages with a pinned app demo that changes state as the visitor scrolls.

## Goal
Build a 1:1 replica of ChronoBox Collective (https://chronoboxcollective.example), a fictional task app for macOS and Windows ("The ultimate app for do-ers."). One `index.html` with the homepage (`#/`, title "ChronoBox Collective - The ultimate app for do-ers.") and the Pricing view (`#/pricing`). English copy verbatim.

## Rules
- Copy text verbatim, including curly apostrophes ("you’ll", "it’s") and the mismatch between the heading "+30 features you’ll love." and the item count (both recorded as-is, not reconciled).
- Colours in words: very pale lavender-grey page; bold near-black headings; mid-grey body; bright pink-red for "Watch how it works →" and the "Try it now" outline/text; bright violet for prices and the "+30 features" heading; black demo panel with white text, pale grey task rows, a small yellow "NEW" tag and a dark progress bar; white testimonial cards. Generic sans-serif only (measured face "Geo Sans E" is reference only).
- No video (the "Watch how it works →" link is inert), no audio, no cookie banner, no pop-up, no loader.
- The email signup ("What’s your email?", "(We’ll send you a download link)") exists only in page data: do not build it.
- All buttons and links other than "Pricing" and the logo are inert.

---

# Replica Specification

## §1 Identity
Name "ChronoBox Collective"; desktop task app for macOS and Windows; English; very long one-page homepage with an app demo panel pinned at the centre while scrolling.

## §2 Header
Logo "ChronoBox Collective" (home link) on the left; "Pricing", "Support", "Try it now" on the right. Hovering "Support" shows an instant underline (no motion); "Pricing" and "Try it now" show no visible hover change.

## §3 Hero
"Get the most important stuff done, first." — "ChronoBox Collective transforms chaotic to-do lists into focused daily wins. See tasks, get clarity, and finish what matters most." — pink-red link "Watch how it works →". Below: the large black demo panel.

## §4 Pinned demo panel and four steps
Panel content: "S", "ChronoBox Collective", "Today 24 Sep 2025", columns "This Week" and "Today", "Get this done", tasks "Write the blog draft 09:00 · 90 mins", "Answer emails for Sarah 14:00 · 30 mins", "Pick up a bike from the store 16:30 · 45 mins", "Learn about ChronoBox Collective 0:00", button "Start Boxing".
Steps on the left, revealed one by one while the panel stays pinned:
1. "1 Plan your day — ChronoBox Collective turns your to-dos into a prioritised, realistic daily plan."
2. "2 Crush tasks one by one — Each task gets a timer, a clear deadline and a single focus. No more multitasking chaos."
3. "3 Finish fast — Tick tasks off with satisfying streaks and a real sense of progress."
4. "4 Win your day — End the day with a clear result: done, not just busy."
At step 4 the panel grows and shows "3/6 done 50%", "Next: Answer emails for Sarah", "Keep Boxing" and a neutral placeholder box reading "#WINNING" (originally a photo of a man celebrating).
A small black pill bottom-centre, "Learn about ChronoBox Collective", shows a timer counting up one second per second from "0:00"; it disappears when the panel grows.

## §5 Testimonials
Heading "…and it works." Horizontal carousel (scrollbar, edge cards partly clipped, no auto-rotation):
- "All the task management apps I've tried before felt like bloated bureaucracy — ChronoBox Collective is minimal and focused. The simplicity makes me actually want to open it every day." — "Marcus M, Product Designer"
- "I don't think many other apps could have gotten me to switch. I've used Taskly, Stuffs, and Notebloc for years. ChronoBox Collective just feels different — more intentional, less noise." — "Elena R, Freelance Writer"
- "ChronoBox Collective is a tool for real-world use — it works on planes, trains, and with spotty wifi. The offline-first approach is exactly what I need as someone who's always on the move." — "David K, Consultant"
- "ChronoBox Collective totally changed the way I work. I used to start every day overwhelmed by my to-do list. Now I open ChronoBox Collective, see my top 3, and actually get things done." — "Sarah L, Marketing Manager"

## §6 Features
Violet heading "+30 features you’ll love." Items:
- "Work Analytics — ChronoBox Collective tracks your habits so you can improve week after week."
- "Time Limit Tasks — Deadline-driven focus that keeps you honest and on track."
- "Offline-first — Your data lives on your device. Syncs when you’re back online."
- "Focus Timer — Built-in Pomodoro-style timers for every task."
- "Smart Plan — ChronoBox Collective builds your day around your energy and priorities."
- "Instant Sync — Everything updates instantly across all your devices."
- "Dark Mode — A beautiful dark theme that’s easy on your eyes at night."
- "Custom Shortcuts — Keyboard-first design for power users."
- "Daily Review — End your day with a satisfying summary of what you achieved."
- "Smart Reminders — Gentle nudges that keep you on track without the noise."
- "Minimal Design — No clutter, no noise. Just you and your tasks."
- "Quick Capture — Add a task in seconds, from anywhere."
- "Streaks — Build momentum with daily win streaks."
- "Calendar View — See your week at a glance."
- "Task Notes — Add context to any task with rich notes."
- "Priority Levels — Mark what matters most, clearly."
- "Recurring Tasks — Set it once, and ChronoBox Collective remembers."
- "Tags — Organise tasks your way."
- "Search — Find any task instantly."
- "Export — Take your data with you, anytime."
- "Collaboration — Share tasks with your team."
- "Integrations — Connect with the tools you already use."
- "Mobile App — ChronoBox Collective on the go, for iOS and Android."
- "Widgets — Your tasks, right on your home screen."
- "Themes — Make ChronoBox Collective yours with custom themes."
- "Focus Sounds — Ambient sounds to help you concentrate."
- "Goal Tracking — Set goals and watch yourself hit them."
- "Habit Tracking — Build better habits, one day at a time."
- "Time Blocking — Plan your day in blocks, not lists."
- "Undo — Made a mistake? Undo it in one click."

## §7 Why
"Why?" — "Why would I use yet another task app? Because most task apps are built for managers, not for doers. They turn your day into a project plan. ChronoBox Collective is built for people who actually do the work." — "If it’s on paper, it’s not done."

## §8 Closing CTA and footer
"Ready to ChronoBox Collective some tasks?" — "Try it now" — "for macOS + Windows". Footer: "Made with ⚡ in NYC.", "Pricing", "Support", "Contact", "Privacy", "Terms", "© 2026 ChronoBox Collective". Large pale empty stretches separate the homepage sections.

## §9 Pricing view
"50 tasks for free.", "50 more for each invite.", "$5/mo for unlimited" (the page text joins them without spaces: "50tasks for free.", "50more for each invite.", "$5/mofor unlimited"); "Try it now", "for macOS + Windows". "Plans": "Free $0 — 50 free tasks, 50 tasks for each invite, All features"; "Unlimited $5/mo — Unlimited tasks, Priority support 🌟, All features"; "$5/month ($60/year) billed annually"; "$7.95/month if billed monthly". Then "Ready to ChronoBox Collective some tasks?", "Try it now", "for macOS + Windows" and the footer. Static, no animation.

## §8A Motion Table
| # | Motion | Trigger / place | Status | Duration / easing |
|---|---|---|---|---|
| 1 | Pill "Learn about ChronoBox Collective" timer counts up in real time (0:00 → 0:01 → 0:10 → 0:18 → 0:25) | Automatic, bottom-centre pill | Verified | 1 second per second (total not recorded) |
| 2 | Pinned demo panel; step text fades from very pale grey to dark one by one; tasks move between "This Week" and "Today"; panel grows at step 4 ("3/6 done 50%"); reverses on scroll up | Scroll, demo panel + steps | Verified | task moves 750ms ease-in-out, taskIn 300ms; step text fade not recorded (build uses 750ms as a stand-in) |
| 3 | "Support" hover underline appears instantly | Hover, header | Not observed as motion | not recorded |
| 4 | "Pricing" / "Try it now" hover | Hover, header | Not observed (no change) | not recorded |
| 5 | Testimonial carousel auto-rotation | Scroll | Not observed (static until scrolled) | not recorded |

## Responsive
Only desktop observed. Under 900px the pinned layout becomes a normal stacked flow: steps above a static panel.

## What Does Not Exist
Video, audio, cookie banner, pop-ups, loader, load animations, auto-rotating carousel, visible email signup form.

## Build
One self-contained `index.html`, inline CSS and JS: a tall scroll track with a sticky panel; JS maps scroll progress to the active step (0–4), moves task rows between columns with 750ms ease-in-out transitions and grows the panel at step 4. A pill timer counts up via `setInterval`. Hash router for `#/pricing`. `prefers-reduced-motion` removes transitions (states still switch).

## Verify
- Steps activate in order on scroll and reverse on scroll up; step 4 shows "3/6 done 50%" and "Keep Boxing".
- The pill timer advances one second per second.
- Pricing reads "$5/month ($60/year) billed annually" and "$7.95/month if billed monthly"; no external requests.
