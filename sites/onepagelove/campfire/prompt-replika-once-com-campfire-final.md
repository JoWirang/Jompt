# Ridgeline 607 — Self-Hosted Group Chat Product Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds long, bold single-product pages: saturated blue background, white serif hero, a sticky white buy card and plain-spoken copy.

## Goal
Build a 1:1 replica of the Ridgeline 607 product page (ridgeline607.example) plus a second Testimonials view inside the same `index.html` (nav "Testimonials" opens it).

## Rules
- Copy text verbatim from this spec. Only build what was observed (for example only the two visible system-requirement rows).
- No cookie banner, strip, modal or privacy text. No login, no forms.
- The walkthrough video is a static thumbnail with a white circular play button; clicking does not play anything. No `<video>`.
- Top nav bar is fixed (blurred dark blue); the white buy card is sticky at ≥1024px.
- Fonts: a serif for the hero and body, a bold sans for section headings, a mono for the command block (generic stacks).
- Colours: blue #0064E6, dark blue #003773, light blue #C2F6FF, lightest #F2F7FE, green #00B132 (dark #009F12), greys, white.
- Single easing: 0.15s cubic-bezier(0.33,1,0.68,1).

---

# Replica Specification

## §1 Identity
Ridgeline 607 — installable, self-hosted group chat, bought once (here: free) with the source code included. English, no login gate.

## §2 Header
Fixed dark blue bar: left "Ridgeline 607" with a striped logo; right nav "Overview Testimonials Changelog Source". Hovering "Changelog" shows an instant underline (no transition).

## §3 Hero and buy card
- "Ridgeline 607" in a large white serif with a small pill "1.5.2".
- "Super simple group chat, without a subscription. And you get the code, too."
- "If you've used ChatHub or TeamRoom, you already know how to chat with Ridgeline 607. Download, run one command, and host your whole company on your own server. It's yours."
- Sticky white card: "Ridgeline 607", "100% Free", "What's included?", "Easy installation", "Free updates", "It's open source (you get the code)", big green button "Get it for free", "Review all of the FAQs prior to installation."

## §4 Walkthrough
Large chat UI screenshot thumbnail "Ridgeline 607 Walkthrough" with a white circular play button. Visible names: "Kurt Halden", "Matt Rowan", "Sofia Castell", "Luna Reyes"; rooms "Travel", "Design", "Marketing", "Admin", "HR", "All Pets", "All Talk"; date "DECEMBER 12, 2023".

## §5 What is it?
"Ridgeline 607 is an installable, self-hosted group chat system. Easily invite people. Make rooms. @mentions, DMs, and mobile support. The basics done right. And since you get the code and host it yourself, you can customize it however you'd like for your own use. Plus, you own your data."

## §6 But we already have ChatHub or TeamRoom
"Yes, and those products come with the worst feature ever: recurring charges that never end. It shouldn't cost tens, hundreds or thousands of dollars a month forever to chat with your coworkers. That's obscene. Besides, ChatHub and TeamRoom have become unnecessarily complicated." / "People have already made the switch from ChatHub, TeamRoom, and other chat services to Ridgeline 607 — here's what they're saying".

## §7 Take a closer look
Phone screenshots with captions "Current room on the left, other rooms on the right, rooms with unreads are highlighted so you know." and "Rooms can be private to some, or open to everyone in your organization. You get DM's too."

## §8 It fits in a lot of places
"As your primary chat." / "As your backup chat." / "As educational material." / "As a private, executive space." / "For conferences, events, and communities." / "For boards."

## §9 System requirements
Table Concurrent Users / RAM / CPU with the two visible rows "5,000 / 32GB / 16CPU" and "10,000 / 64GB / 32CPU".

## §10 Installation
"Install by pasting this command into your terminal:" and a mono code box "curl ridgeline607.example | sh" with a copy icon.

## §11 Frequently asked questions
- "Is it really free and open source?" — "Yes. You'll have to host the software on your own server, but Ridgeline 607 itself is entirely free and open source under the MIT License. You can use, copy, modify, merge, publish, distribute, or sublicense subject to the conditions of the license."
- "Does each user have to download it?" — "Nope — one person (you, your IT person, etc.) installs it on a server you control. It could be a remote shared server, too."
- "Can we run Ridgeline 607 where we don't have the internet?" — "Yes! Since Ridgeline 607 runs on your own server, and doesn't ping back to a remote server elsewhere, Ridgeline 607 can run on air gapped networks without access to the outside internet. This means it's an excellent fit in research facilities or other high security environments. Try that with remotely hosted SaaS products (Hint: you can't)."
- "Can we import our ChatHub or TeamRoom data into Ridgeline 607?" — "Not at this time. Ridgeline 607 is a fresh start."

## §12 Footer
"Ridgeline 607™ products are designed, built, and backed by Ridgewell Labs™. Copyright © Ridgewell Labs LLC. All rights reserved." / "Anyone buying, using, or receiving a Ridgeline 607™ product is subject to our software license agreement."

## §13 Testimonials view
"Ridgeline 607 Testimonials" / "People really like Ridgeline 607 — here's what they're saying." Three-column masonry of pale blue quote cards (white serif quotes, bold highlighted phrases, author avatars) including Eran Dale, Simon Cole / The Kind Talk Trust, Jazil, and Daniel Varga — "Ridgeline 607 is nicer, better, and more wholesome than every other chat product out there. But also very important to me: it's fully customizable. I recently migrated my community of 5,000 people from a forum app, and I'm ALL IN on Ridgeline 607 now." — Side Bets. The sticky card here is compact ("Ridgeline 607", "100% Free", "Get it for free"); "Testimonials" is underlined as active.

## §8A Motion Table
| # | Trigger | Element | Observed | Status | Duration |
|---|---|---|---|---|---|
| 1 | Scroll | Nav bar (fixed) + buy card (sticky ≥1024px) | stay on top | not verified | not recorded |
| 2 | Hover | Nav "Changelog" | underline appears, instant | not verified | not recorded |
| 3 | Hover | "Get it for free" | no visible change (subtle 0.15s shadow in code) | not verified | not recorded |
| 4 | Hover | Walkthrough play button | no change | not verified | not recorded |
| 5 | Load | Walkthrough | thumbnail + play only, no playback | not verified | not recorded |

## Responsive
Breakpoint 64em (1024px): below it the nav collapses and the buy card is not sticky; base font clamp(1.375rem, 2.225vw, 2rem).

## What Does Not Exist
No cookie banner, no video playback, no third system-requirements row, no forms.

## Build
One self-contained `index.html` with inline CSS/JS, generic font stacks, CSS/SVG placeholders, `prefers-reduced-motion` support, no external resources; Testimonials as a second view.

## Verify
- Fixed nav, sticky buy card on desktop, all sections in order, four FAQs verbatim.
- "Testimonials" switches views; "Overview" returns.
- No `<video>`, `<audio>`, `<iframe>`, external fonts or http(s) resources.
