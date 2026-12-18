# SyncHarbor West — Learn-to-Code Homepage + Pricing (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds websites exactly from a verified observation, without adding, changing or "improving" anything.

## Goal
Build ONE self-contained `index.html` (inline CSS and JS) replicating the SyncHarbor West desktop homepage (a coding-learning platform for Python, JavaScript, HTML, CSS and more) plus its Pricing page as a second view in the same file ("Pricing" in header/footer opens it; "← Back to home" returns). All UI text is English and verbatim. Observed live 28 Nov 2026 on desktop (homepage loaded twice, scrolled, hovered twice, reloaded once, Pricing opened from the footer link). Text comes from screenshots only. No forms filled, no login, no cookie button clicked; no cookie banner, popup or chat widget was seen.

## Rules
- Copy every string verbatim, including duplicates as seen ("Glimmer" appears twice in "Trusted by teams at").
- No external resources: no images, fonts, scripts or embeds. Replace images (demo picture, AI banner, QR code) with inline CSS/SVG stand-ins labelled as stand-ins.
- Colours described in words (hex values below are measured from the page CSS and may be used as reference); fonts use generic stacks (`system-ui, sans-serif`; monospace for code). Never name the measured brand fonts.
- Links/buttons with no observed target get `data-dead` and do nothing; only "Pricing" (to the second view) and "← Back to home" navigate.
- Only build verified motion: the pricing countdown ticks every 1 second (JS interval, format DD:HH:MM:SS, starting at "03:08:47:02"). The hero shows a blinking cursor after "Python" but NO word rotation. Everything else is UNOBSERVED.
- Show prices directly (no loading spinner).
- Do not complete the unreadable bottom footer links.
- Honour `prefers-reduced-motion: reduce` (stop the cursor blink; the countdown text may still update).

---

# Replica Specification

## §1 Colours and type
- Dark navy header and hero with white text; purple "Sign up for free" button; yellow Black Friday banner; bright yellow "max" card. Lower page white with dark text.
- Measured CSS colours (most frequent): #fff, #b89ced, #4a4d85, #3f4273, #7e4bde (brand purple), #252746, #333661, #8d60e2, #f6a0ac, #191b33, #f8e08e, #a4e59b, #626596, #89c8ff, #f05a6e.
- Bold clean sans-serif headings, regular sans-serif body. H1 is about 56px on desktop (40px smaller screens), tracking about -2.2px.

## §2 Header
"SyncHarbor West" — "Courses ∨" "Resources ∨" "Pricing" — "EN ∨" "Log in" "Sign up for free". One row: logo left, nav centre, language + auth right. Sticky on scroll.

## §3 Hero
"Learn Python| for the age of AI" (blinking cursor after "Python") — "Learn to code in Python, JavaScript, HTML, CSS, & more" — "Join 40+ million learners and start coding" — "Start learning for free" — "No credit card required".

## §4 Book covers and trust row
- Covers: "PYTHON" "HTML" "JAVASCRIPT" "SQL" "TYPESCRIPT" "C++" "SWIFT" "KOTLIN" "JAVA" "REACT" "R" "CYBERSECURITY".
- "Trusted by teams at" — "Glimmer" "Glimmer" "Rivermart" "Microcore" "Mirrorline" "Voltgrid" "Orchardly" "Bluefold".

## §5 How it works
"HOW IT WORKS" — "A modern way to learn a new skill" — "Learn new skills with structured, interactive courses — from short lessons to full projects." — "LEARN" "Step by step guidance" "Learn at your own pace with structured courses, bite-size lessons, and progress tracking." — "PRACTICE" "Hands-on practice" "Master coding concepts by writing real code right in the browser, no setup required." — "BUILD" "Real-world projects" "Apply your knowledge to real-world projects with real-world tools, and earn a certificate."

## §6 Demo card and labels
- "How to build a website" — "Photography competition winner" — "HTML also allows us to add images to a webpage. The image element is written like this:" — code with "src" and "alt" — "A picture of a photography competition winner." — "Continue ⌘↵".
- Labels: "INTERACTIVE" "PERSONALIZED" "CAREER-ORIENTED".

## §7 Courses
"WHAT YOU'LL LEARN" — "Courses for every goal" — cards: "Python" "Career Path" "30 hours"; "Full-Stack Development" "Career Path" "20 hours"; "Front-End Development" "Career Path" "15 hours"; "JavaScript" "Career Path" "12 hours"; "SQL" "Career Path" "15 hours"; "HTML" "Career Path" "4 hours".

## §8 AI banner and quiz
- "Learn to code with AI" — banner "Learn to code with AI" / "Learn to code with an AI tutor".
- "Quiz" — "What does "AI" stand for?" — "A Artificial Intelligence" "B Automated Internet" "C Advanced Interface" "D Algorithmic Integration" — "Continue".

## §9 Testimonials and mobile app
- "WHAT OUR LEARNERS SAY" — "Why learners love SyncHarbor West" — "40+ million people learning to code" — "4.9/5" "App Shelf" — "4.9/5" "Play Market" — "4.7/5" "TrustMeter" — "You really feel like you are learning as you go" — "I love that you start coding in lesson one and you don't need to install any software" — "SyncHarbor West helps me fit learning into my day — even during a commute".
- "MOBILE APP" — "Learn to code on the go" — "Learn to code on the go with our award-winning app — the perfect companion to your web journey." — "Scan to install" — "App Shelf" "Play Market".

## §10 FAQ, closing, footer
- "FAQ" — "Is SyncHarbor West free?" — "What is SyncHarbor West?" — "What are career paths?" — "Does SyncHarbor West have certificates?" — "Is SyncHarbor West good for beginners?" — "What languages can I learn with SyncHarbor West?".
- "Learn to code the modern way" — "Start learning for free".
- Footer (readable part only): "Company" "About" "Careers" — "Resources" "Blog" "Glossary" — "Courses" "All courses" "Full-Stack Development" — "Product" "Login" "Register".

## §11 Pricing view (second page)
- Banner: "🔥Black Friday: 60% off Max" — countdown "03:08:47:02" — "Kickstart your coding journey" — "Learn on web and mobile with SyncHarbor West Max, or choose SyncHarbor West Pro for mobile-only learning" — "Save more than 33%" — "Monthly" "Yearly".
- Basic: "Basic" "Free" "Forever" "Learn the basics and see if software development is for you" "Start learning".
- pro: "pro" "Mobile only" "€9.99" "/month billed yearly" "Get started with Pro" "Everything in Basic, plus:" "1,000+ interactive lessons on mobile" "Certificates of completion" "No ads".
- max: "max" "60% OFF" "Web and mobile" "€10" (struck "€24.99") "/month billed yearly" "Get started with Max" "Everything in Pro, plus:" "Full web access" "Exclusive desktop projects" "Professional certificates".
- "See all features" — "Featured in" "TechDaily" "The Metro Ledger" "WIRELINE" "GADGETRY" "The Capital Post" — "Feature comparison" — "Full web access" "Mobile app access" "1000+ interactive lessons" "AI coding tutor" "Unlimited keys" "No ads".
- Testimonial: ""SyncHarbor West's learning path provided a stable, sustainable pace for several months of constant progress."" "Mira K." "Front-End Developer".
- FAQ: "FAQ" — "Does my subscription work on multiple devices (computer, phone, tablet)?" — "How do I cancel my subscription?" — "I've got a different question."

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
| --- | --- | --- | --- | --- |
| 1 | Pricing countdown ticks down ("03:08:47:02" → "03:08:46:59") | load | Verified | 1 s interval |
| 2 | Price shows a round spinner, then €9.99 / €10 | load | UNOBSERVED (loading, not motion) | not recorded |
| 3 | Dark header stays on top | scroll | UNOBSERVED (sticky only) | not recorded |
| 4 | Hero word rotation after "Learn Python|" (cursor blinks; word never changed) | load | UNOBSERVED | not recorded |
| 5 | Closing CTA "Start learning for free" hover | hover | UNOBSERVED (no change seen) | not recorded |
| 6 | Footer "About" hover | hover | UNOBSERVED (no change seen) | not recorded |
| 7 | Footer "Pricing" click navigates after a short pause | click | UNOBSERVED (navigation delay) | not recorded |

Verified: 1. Unobserved: 6. Terminal-only CSS values (cursor blink .9s step-end, spinner .4s linear, 360s logo scroll) are not used as fills.

## §12 Not replicated
- Unreadable bottom footer links; the price loading spinner; any form or login.

## Responsive
Only desktop was checked. Other sizes are not verified; a basic fallback is an assumption.
