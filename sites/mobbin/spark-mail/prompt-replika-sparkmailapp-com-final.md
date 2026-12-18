# Metrik 13 — AI email client landing page (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding a marketing landing page as a static, self-contained replica.

## Goal
Rebuild the email app landing page: hero, attention features, agent, AI assistant, calendar, teams, integrations, testimonials, security and footer.

## Rules
- Copy every string verbatim and in order; text marked … was cut off in the capture and must stay cut.
- One self-contained index.html: inline CSS and JS only, no external fonts, images, scripts or requests.
- Product shots and photos become CSS gradient panels or inline SVG; no `<img>`, `<video>` or `<audio>`.
- System sans-serif stack only; the exact typeface was not recorded.
- No cookie banner, loader or pop-up.

---

# Replica Specification

## §1 Identity
- Brand: Metrik 13 (fictional stand-in).
- Page type: AI email client landing page.
- Language: English.

## §2 Navigation
- Sticky top bar: "Email", "Teams", "AI", "Pricing", "Free download".

## §3 Email that does the work for you
- Heading: "Email that does the work for you".
- Text: "Metrik 13 brings your inbox, calendar, and AI assistant together — so you stay focused on the work that matters.".
- Buttons: "Free download", "Buy now".
- Visual: App window with inbox (CSS panel) showing "Priority Inbox", "Today", "Team Planning".
- Small print: "Start your 14-day free trial · Available on Windows, Mac, iOS, Android, and Web".

## §4 Email, organized for you
- Eyebrow: "Own your attention".
- Heading: "Email, organized for you".
- Text: "Metrik 13 filters the noise and puts the important stuff first.".
- Text: "Metrik 13's AI learns what matters most, then surfaces the emails that need you and tucks away the ones that don't.".
- Buttons: "Explore Email".
- Card "Priority Inbox".
- Card "Gatekeeper".
- Card "Mute Threads".
- Card "Smart Folders".

## §5 Bring your own Agent
- Heading: "Bring your own Agent".
- Text: "Metrik 13 works with your AI — on your terms. Connect any agent to handle routine tasks across your inbox, calendar, and contacts.".
- Visual: Terminal panel (CSS panel) showing "Metrik 13 ~ agent session", ">_", "connected · agent · inbox, calendar, contacts".

## §6 AI Assistant
- Eyebrow: "Take back your time".
- Heading: "AI Assistant".
- Text: "Metrik 13 +AI writes, summarizes, and drafts for you — so email takes minutes, not hours.".
- Visual: Draft panel (CSS panel) showing "Action items for Smith contract", "From: hello@metrik13.example", "To: Anna, Rowan, Samir", "Thanks for taking the time to sync. Here are the action items from our meeting: • Samir to set up a meeting. • Anna to clarify how payment milest…", "Open Draft", "Ask me anything …".

## §7 The calendar in your inbox
- Eyebrow: "Keep context where it matters".
- Heading: "The calendar in your inbox".
- Text: "Meetings, notes, and emails all in one place — no more tab switching.".
- Visual: Calendar panel (CSS panel) showing "Mon 15", "Tue 16", "Weekly Team Meeting", "in 15 minutes", "Start Transcription", "Join", "Team Planning", "10:00 AM - 11:30 AM", "Action items: …".

## §8 Delegate and Discuss
- Eyebrow: "Work better together".
- Heading: "Delegate and Discuss".
- Text: "Work together on email without the forwards and CCs.".
- Text: "Assign emails, leave private comments, and share drafts — all without leaving your inbox.".
- Card "Shared Drafts".
- Card "Private Comments".
- Card "Assignments".
- Card "Private by default": "Only your team can see your internal conversations. Your clients and contacts never will.".

## §9 Works everywhere you do
- Heading: "Works everywhere you do".
- Text: "Connects to MailHub, SkyBox Mail, OfficeMail, Exchange, Yonder Mail, IMAP".
- Text: "Works across desktop, laptop, phone, tablet, watch and Android devices".
- Text: "Connect Metrik 13 to the tools you already use".
- Chips: "Tasklane", "Notebay", "Grizzly Notes", "Everleaf", "Chatterbox".

## §10 What our users love about Metrik 13
- Heading: "What our users love about Metrik 13".
- Quote "I can't imagine managing my email any other way. Metrik 13 is the best email app I've used — it's fast, intuitive, and the AI features are a game changer." — George, Product Manager.
- Quote "Metrik 13 has completely changed how I handle email. The Priority Inbox and AI summaries save me hours every week." — Matt, Founder.
- Quote "The calendar integration is seamless. I can go from an email to a meeting in one click." — Prerit, Operations Lead.

## §11 Secure and private email
- Heading: "Secure and private email".
- Text: "Your email is yours. Metrik 13 keeps it that way — with end-to-end encryption, no ads, and no data selling.".
- Text: "No ads. No data selling. Ever.".
- Chips: "GDPR COMPLIANT", "ISO 27001:2022".

## §12 An inbox you can rely on
- Heading: "An inbox you can rely on".
- Buttons: "Free download", "Buy now".

## §13 Footer
- Text: "Copyright © 2007 - 2026 Metrik 13 Limited.".
- Text: "Device names and logos are trademarks of their respective owners…".
- Column "Product": "Email", "Calendar", "AI Assistant".
- Column "Teams": "Shared Drafts", "Assignments".

## §8A Motion Table

| # | Element | Trigger | Duration / easing | Status |
|---|---|---|---|---|
| 1 | Section reveal | Scroll into view | stand-in fade and rise 0.6s ease | B |
| 2 | Button hover | Hover | stand-in lift 2px 0.2s ease | B |
| 3 | Product mock-ups | Page load | static in capture | B |
| 4 | Video | Page load | none | X |
| 5 | Cookie banner | Page load | none built | X |

Status key: V = verified, B = not yet observed (build value is a stand-in), X = absent from the source.

## Responsive
- Desktop was observed; below 760px the nav collapses to logo and primary button and sections stack in one column (stand-in).

## What Does Not Exist
- No video.
- Cut strings stay cut.

## Build
- Single index.html: sticky nav, then the sections above in order, footer last.
- Section reveal on scroll is a stand-in (fade and rise, 0.6s ease) and is switched off under `prefers-reduced-motion: reduce`.

## Verify
- All strings appear verbatim and in order; cut strings stay cut.
- No external requests or media tags; no cookie banner.
- Layout holds at 1440px, 768px and 390px.
