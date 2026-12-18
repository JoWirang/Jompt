# Final Prompt — Northbound 11 (#819)

Recreate the Northbound 11 website (https://northbound11.example) as a static replica. Source: Lapa. Observed 28 Nov 2026 by live visual inspection plus terminal inspection of the raw HTML/CSS.

## Design

- Dominant white background (#ffffff), dark text #111827, green accent #76b545 (also #a8d15f, #22c55e, #4ade80), red accent #ff6154, blue #2563eb.
- Typography: "DM Sans", "Jersey 10", "Petrona" (serif), fallback SF Pro Display/Text. Body 14/16px; headings 24/32/48px. Radius: 9999px, 999px, 1rem, 1.5rem. Breakpoints 640 / 768 / 1024 / 1280 / 1536.
- Single-column vertical flow, bold headings, generous section spacing.

## Page structure (index.html)

- Header: "Free Download", "Download for Mac", "Buy Northbound 11", "Free Trial" buttons.
- Hero: H1 "The Battery App Apple should've built." Sub-copy: "v3.0.4", "Requires macOS 12.0+", "Apple Silicon", "4.9/5", "1,600+ reviews", "50,000+ downloads", "5 million+ hours", "10,000+ Macs protected". Buttons "Try Northbound 11 Free" and "Buy Northbound 11".
- Black Friday: "Black Friday", "Get Northbound 11 Lifetime for 40% off", countdown "Ends in 3d 21h" (first observation) + note panel stating it became "Ends in 4d 18h" after reload. Price: $24.99 struck through / $14.99 Black Friday lifetime. "60-Day Money-Back Guarantee", "14 days", "Lifetime License", "One-time payment".
- Featured-on (H2 "Northbound 11 has been featured on"): Product Hunt, Hacker News, Macworld, MacStories, App of the Day, 9to5Mac, Apple Terminal, FUTURE, PRODUCTIVITY, MASHABLE, AppAdvice, The Verge, MacRumors, Reddit, MacUpdate, Softpedia, Setapp.
- H2 "Your native Mac battery alerts are... limited and annoying." — comparison of native macOS alerts vs Northbound 11.
- H2 "100% - You just got another".
- H2 "Everything you need" — 15 features: Custom Battery Alerts, Sound Alerts, Detailed Battery Information, Menubar Icon & Widget, Low Battery Actions, Schedule, Calendar Sync, Time to Full, Cycle & Battery Health, Multiple Device Support, Shortcuts Support, Native & Lightweight, Apple Silicon, macOS 26 Ready, Custom Sounds.
- H2 "Beyond your Mac"; H2 "Built for how you actually work"; H2 "Made with ♥ for Mac".
- Video thumbnails (H2 "See Northbound 11 in the wild."): four "Play video" cards — "Your Mac Deserves A Battery Manager", "Mac Menu Bar Apps — My Top 7", "Northbound 11 — Your Mac's NEW Battery Manager", "Northbound 11 — The New Mac Battery Manager!" — thumbnails only, labelled panels, NOT video elements.
- Testimonials (H2 "Real people. Real feedback."): NAMES ONLY — Anton, Karl, qpdksk, SilverWings777, MJ.Musab, Richy; founder Dominik — in a feedback-tile marquee (CSS animation 40s/60s linear). Each name carries a note panel "quote text not verified". NEVER write testimonial quote text.
- Pricing (H2 "Pay once. Own forever."): $24.99 struck through / $14.99.
- FAQ (H2 "Questions? We've got answers.") — questions with short summary answers, not verbatim quotes.
- CTA (H2 "Don't run out of juice.").
- Footer: headings Explore, PRODUCT, GET THE APP, LICENSE & SUPPORT, PAPER WORK, FREE TOOLS, RESOURCES; gift $9.99; "© 2026 Northbound 11"; Terms of Service, Privacy Policy, Refund Policy; free tools: Mac Battery Health, Mac Battery Cycle Count, Battery Icon Generator, Battery Widget Generator, Mac Battery Widget. Languages: English, Deutsch, Español, Français, Português, Italiano, 日本語, 한국어, 中文, العربية.

## Sub-pages

- pricing.html, about.html, contact.html, careers.html — IDENTICAL custom 404: H1 "This page ran out of juice 🪫", "0% — Page Not Found", "This page seems to not exist.", "Critical Battery: 0%", "Connect to homepage immediately", "Go Back Home" button, "ERROR 404". Build all four exactly like this.
- blog.html — LIVE (redirect /blog → /blog/). H1 "Let's talk Mac Tips, Tricks & Battery Health". Filters: All, macOS Guide, iOS Guide, iPadOS Guide. Articles: "How to Add a Battery Widget to Your Mac's Menu Bar", "8 Gift Ideas for Apple Lovers", "Can You Increase iPhone Battery Capacity?", "macOS Tahoe 26.1: What's New?"; dates Nov 18 / 16 / 12, 2025.

## H1 per page

index: "The Battery App Apple should've built." pricing: "This page ran out of juice 🪫". about: "This page ran out of juice 🪫". blog: "Let's talk Mac Tips, Tricks & Battery Health". contact: "This page ran out of juice 🪫". careers: "This page ran out of juice 🪫".

## Technical rules

- No `<video>`, no `<img>`, no inline `<script>` (external script src only). Videos and images are labelled panels / text placeholders.
- No cookie banner (none observed; the 11 "cookie" occurrences in the raw HTML are all inside JS code, not a banner).
- Prices use "$" as-is; there is no literal "USD" anywhere in the build.

## §8A

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Marquee feedback-tile | 40 detik / 60 detik | linear | terverifikasi |
| 2 | Countdown promo ("Ends in 3d 21h" → "4d 18h") | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Hero rise | 0.8 detik | cubic-bezier(.22,1,.36,1) | terverifikasi |
| 4 | Hero quote cycle | 12 detik | ease-in-out | terverifikasi |
| 5 | Content rise | 0.5 / 0.8 detik | cubic-bezier(.22,1,.36,1) | terverifikasi |
| 6 | Glow pulse | 1–2 detik | ease-in-out | terverifikasi |
| 7 | Charging pulse / dead battery pulse | 1 detik / 2.5 detik | tidak tercatat | terverifikasi |
| 8 | Orb drift | 15 / 18 / 22 detik | ease-in-out | terverifikasi |
| 9 | Emoji wobble / pill entrance | 3 detik / 0.6 detik | cubic-bezier(.34,1.56,.64,1) | terverifikasi |
| 10 | Gambar homepage | 4 pending load pertama, lalu 0 pending / 0 unavailable | tidak tercatat | terverifikasi |

§8A: 9V / 1B / 0X — filled 16/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Homepage: 219,321 byte (curl 200). 10 Nuxt CSS files, total 293,569 characters (entry 281,438).
- 1 `<h1>` in the raw HTML: "The Battery App Apple should've built." (split across two spans).
- 0 `<video>`, 0 `<iframe>` in the raw HTML. 11 "cookie" occurrences — all inside JS code (getCookie), not a banner. 0 "USD".
- Countdown in the raw HTML at inspection time: "Ends in 4d 18h" (matches the reloaded value).
- Fonts: DM Sans, Jersey 10, Petrona (serif), fallback SF Pro Display/Text.
- Colors: #76b545 (green, 15×), #ff6154, #a8d15f, #22c55e, #4ade80, #111827, #fff, #2563eb.
- Animations: marquee `var(--duration)` linear infinite (classes [--duration:40s] and [--duration:60s]); heroRise/hero-pop .8s cubic-bezier(.22,1,.36,1); contentRise .5s/.8s; heroQuoteCycle 12s ease-in-out infinite; orbDrift 15/18/22s; glowPulse 1–2s; boltBlink .8s; chargingPulse 1s; deadBatteryPulse 2.5s; emojiWobble 3s; pillEntrance .6s cubic-bezier(.34,1.56,.64,1); launch-sheen 6s; ping 1s cubic-bezier(0,0,.2,1). Duration classes: 75/100/150/200/300/500/1000 (2× each). Most frequent easing: cubic-bezier(.4,0,.2,1) 22×, ease-in-out 16×.
- Breakpoints: 640/768/1024/1280/1536. Radius: 9999px (12×), 999px, 1rem, 1.5rem. prefers-reduced-motion: 10 rules.
