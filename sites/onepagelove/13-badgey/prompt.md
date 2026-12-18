# VoxelForge Two — iPhone Name-Badge App Landing Page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who builds playful, friendly app landing pages with a big phone mockup and scroll-driven motion.

## Goal
Build a 1:1 replica of the VoxelForge Two landing page (fictional, https://voxelforgetwo.example): an iPhone app that turns your phone into a name badge. One `index.html`, one page, no header nav. English copy verbatim.

## Rules
- Copy text verbatim. Only the first FAQ answer is known; do not invent the other five.
- Colour and type in words only: pale blue-grey background, white and black text, bright blue progress line on the splash; red-orange "Sofia Martinez" badge on a mustard-yellow lanyard, green-yellow badge, blue "Aurora" card, pastel badge grid; final section black with white text. Large bold rounded friendly sans headings, plain sans body, a handwritten-style script for "Hello my name is". Generic font stacks only.
- Phone and badges are drawn with CSS. No `<video>`, no external resources.
- Support `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
VoxelForge Two, iPhone name-badge app. OnePageLove gallery. No hex codes published.

## §2 Loading splash
Grey app-icon outline with a thin blue progress line, then the hero renders immediately (never a blank page).

## §3 Hero
"Your name badge, on your iPhone." / "VoxelForge Two puts your name badge on your iPhone. So you can use your phone as your name badge. It works at work, at conferences, or at any event where people want to know who you are." Buttons "Download on the App Store" and "Scan the QR code".

## §4 Wear your phone.
"Wear your phone around your neck and VoxelForge Two shows your name badge the right way up. So you can use your phone as a name badge." Tilted phone mockup: red-orange card "Hello my name is Sofia Martinez — UX Designer" on a mustard-yellow lanyard.

## §5 Every badge is unique.
"Make your badge truly yours. In the app you can personalize your name badge. With your name, role, company, colors, and fonts. Your badge will automatically rotate, so it's always the right way up, no matter how you wear your phone." Grid of badge cards (pink/blue, yellow, red, green).

## §6 Shine with Aurora.
"In the Aurora color scheme your badge is shown on your lock screen. So your phone becomes a name badge, even when it's locked. Aurora is only available on the iPhone."

## §7 FAQ (keyboard-accessible accordion)
"How does VoxelForge Two work?" — "VoxelForge Two displays your name badge on your iPhone, using the phone's built-in gyroscope to keep it upright — regardless of how you wear it. To use it, download the app and create a badge — it's that simple." Then "Which devices does VoxelForge Two support?", "How much does VoxelForge Two cost?", "Can I design my own badge?", "Can I share my badge with others?", "I need help — where can I find support?" (answers not known).

## §8 Get VoxelForge Two (black)
"Get VoxelForge Two" / "VoxelForge Two — Your Name Badge, on Your iPhone" / "Download VoxelForge Two now and start making your badge!" with "Download on the App Store" and "Scan the QR code".

## §9 Footer
"VoxelForge Two — Your Name Badge, on Your iPhone", "© 2025 VoxelForge Two", "Privacy Policy", "Terms of Service", "Imprint", "Contact".

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Splash progress | Load | Blue line fills, then hero | Verified |
| 2 | Phone tilt | Scroll | Phone rotates with scroll | Verified |
| 3 | Badge cards slide/rotate in | Scroll | Cards enter on scroll | Verified |
| 4 | FAQ accordion | Click | Opens (first verified) | Verified |

## Responsive
Phone never overflows; badge grid 2 × 2 on mobile; black download section stacks.

## What Does Not Exist
No header nav, no invented FAQ answers, no extra sections.

## Build
One self-contained `index.html`, inline CSS and JS, generic font stacks.

## Verify
Splash → hero; phone tilts on scroll; FAQ toggles with keyboard; all copy verbatim.
