# Arjun Mehta Two — Creative Director Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds dark, cinematic one-page portfolios with a scroll-driven work list over full-screen moving backgrounds and glassy overlays.

## Goal
Build a 1:1 replica of the Arjun Mehta Two portfolio (arjunmehtatwo.example). Page title "Arjun Mehta Two — Creative Director". One `index.html`: a single page with an About overlay and project overlays on the same URL.

## Rules
- Copy text verbatim. Do not fix typos or change numbers.
- No top navigation menu, hero subtext, hero CTA, footer, copyright line, loader, cookie banner, pop-up or form.
- Colours: background #050505, text #ffffff, inactive titles grey #808080. Fonts: a clean sans for the name, a refined serif for work titles (generic stacks).
- The 14 source background videos become animated labelled gradient panels; no video tag.

---

# Replica Specification

## §1 Identity
Arjun Mehta Two — Creative Director. A one-page portfolio of 15 selected advertising campaigns, each with a client.

## §2 Header
Fixed top centre, H1 "Arjun Mehta Two" / "Creative Director". Small labels.

## §3 Selected work list
Nav "Selected work" with 15 buttons in order: "The Grand Game Deal", "Sleep Aid", "Desire-a-Bar", "Offline Island", "A little piece of Finland", "Weather is better", "It's just stupid to pay too much", "Everyday, turned into play", "Truly Hearty", "A taste that wakes the doer", "Romani Rejection Letters", "When good enough is enough", "Hungry Chef", "Hard to impress", "Out of your head?". The title nearest the centre is bright white; the others are faded grey. Clients shown in the list: "GIANTO", "NORVA", "BIRCHWELL", "SKYCAST", "TAX OFFICE NORTH", "VALUMART", "HEARTMEAT", "KOPPA", "ROMA UNION NORTH", "EVERA", "CITYMART", "MOTORA".

## §4 Full-screen background
A full-screen moving background changes with the centred work item (palm trees against a dusk sky, a spinning contract document, a driving scene), crossfading.

## §5 Project overlay — "The Grand Game Deal"
Opens on the same URL, closes with "×". Heading "The Grand Game Deal"; subtext "What if we sold Skyline City VI, before anyone else?". Copy: "A fake game trailer so good, people thought it was real." / "CLIENT: GIANTO" / "Over 3,000 deals" / "1 hour 45 minutes" / "24%" / "1828". Other projects open the same overlay with their title and client.

## §6 About button and overlay
"About" button bottom centre. Overlay: "Arjun Mehta Two" / "Creative Director" / "I'm a Creative Director with nearly 20 years of experience in advertising. I currently work at Northlight Agency." / "I believe the best ideas live where craft, humour and a bit of madness meet — and I'm always looking for the next brave client and the next impossible idea." / "Let's talk:" / "hello@arjunmehtatwo.example" / "+00 40 000 0000" / "LinkedIn" / "Instagram". Closes with "×".

## §7 Other paths
/pricing, /about, /blog, /contact, /careers return a plain server 404: H1 "404", H2 "Not Found", "The resource requested could not be found on this server!".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Active work title colour | 0.25s | ease | verified |
| 2 | Title entrance rise-in | 1.8s, delay 0.55s | cubic-bezier(0.16,1,0.3,1) | verified |
| 3 | Background layer crossfade | 1.1s | cubic-bezier(0.22,1,0.36,1) | verified |
| 4 | About glass | 0.9s | cubic-bezier(0.45,0,0.55,1) | verified |
| 5 | About / caption fade | 1.1s (caption delay 0.15s) | cubic-bezier(0.35,0,0.15,1) | verified |
| 6 | Overlay close | 1.4s | cubic-bezier(0.45,0,0.55,1) | verified |
| 7 | Media stack on load | 2.2s opacity + 3.6s scale | cubic-bezier(0.35,0,0.15,1) / cubic-bezier(0.16,1,0.3,1) | verified |
| 8 | Close button hover | 0.5s border + 0.6s scale | cubic-bezier(0.22,1,0.36,1) | verified |

## Responsive
Breakpoint 640px: labels and titles shrink (name clamp(14px,1.7vw,16px), titles clamp(13px,1.6vw,15px)); overlays go full width.

## What Does Not Exist
Top nav, hero CTA, prices, currency, loader, cookie banner, pop-ups, forms, footer, carousel, marquee, counters, typing effect.

## Build
One `index.html`, inline CSS/JS. Scroll-driven active title with background crossfade; overlays toggled by buttons. prefers-reduced-motion disables all transitions.

## Verify
- 15 titles, centred one is white; background changes on scroll.
- About and project overlays open and close with "×".
- No external requests, no media tags.
