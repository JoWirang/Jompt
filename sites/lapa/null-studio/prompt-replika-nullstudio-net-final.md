# Index Weekly Press — Creative Studio Site (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds bold, monochrome creative-studio sites exactly as observed.

## Goal
Build a 1:1 replica of the Index Weekly Press site (fictional creative studio for branding, design, motion and 3D, indexweeklypress.example): the homepage and a Projects view opened from the nav, in one self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`).

## Rules
- Copy text verbatim, including symbols such as "®", "™", "©" and "(2025-25©)". Add nothing: no cookie banner, popup or newsletter.
- Colours: pale grey-white page (`#f5f5f5`), black text (`#0a0a0a`), white; black-and-white rocky landscape hero; bright yellow card for Valor 2025™ and silver-grey card for Arena Awards™; three small dots on the Arena Awards card turn red, yellow and green on hover (colour only).
- Type: one generic sans-serif stack; the hero wordmark is huge, heavy and rounded; body and nav small and plain.
- The hero video becomes an animated CSS landscape stand-in that drifts slowly, with an asterisk-in-a-circle rotating continuously (stand-in: 10 s per turn; the real duration was not recorded).
- Services accordion: only (001) is open; (002)–(004) stay closed with "+".
- Stats show their full values. The contact form is labels only and sends nothing.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Brand "Index Weekly Press®". Site type: creative studio (branding, design, motion, 3D). Observed 29 Nov 2026 on desktop (two loads, full scroll, two hovers, Projects page, final reload).

## §2 Header
Slim: "Projects" / "Contact" / hamburger (three lines, top right). No wordmark in the header.

## §3 Hero
Full-screen black-and-white rocky landscape (moving), huge "Index Weekly Press®", rotating asterisk in a circle. "At Index Weekly Press, we craft impactful branding, graphic design, motion design, and 3D visuals creating bold identities that brands everywhere." / "© 2025 Index Weekly Press®Studio".

## §4 Our clients
"Our clients" / "(2025-25©)" / "Companies our creatives have worked with". Marks: "TTT", "RIFT STUDIOS", "ARENA WORLD CUP", "ARENA AWARDS", a stylised "Q", "fullbloom".

## §5 Projects
"Projects." / "©2025" / "We've helped businesses across industries achieve their goals. Here are some of our recent projects." Cards: "Valor 2025™" / "/2025" / "Branding" / "Visual Identity" / "Merchandise"; "Arena Awards™" / "/2025" / "Visual Identity" / "Broadcast".

## §6 Why choose us?
"Why choose us?" / "Design that delivers — every time. We craft branding, design, and motion that make impact."

## §7 Services
"Some of what we do" / "Services." / "(4)". "(001) Branding and identity" open with "Categories": "Brand Identity" / "Logo design" / "Brand voice" / "Color systems" / "Brand guidelines" / "Merch Design". Closed: "(002) Social media", "(003) Motion Design", "(004) Web design".

## §8 About us
"About us" / "Index Weekly Press is a creative studio focused on branding, design, motion, and 3D. We create bold visuals and identities that make an impact." / "See how our team blends design, motion, to craft bold visuals and branding that make an impact." / "Watch showreel (25©)".

## §9 Testimonials
"Testimonials" / "Experiences." / "©2025". Stats: "7 m+" Ad impressions managed; "85+" Successful projects launched; "110%" Client satisfaction rate; "30+" Esports organizations & brands collaborated with. "Every project we take on is designed for long-term success."

## §10 Team
"Creatives behind Index Weekly Press Studio_(x)." / "Be part of our mission" / "If you're ready to create and collaborate, we'd love to hear from you." / "Apply now". Cards: "Graphic Designer" / "at Index Weekly Press®" / "Pixo"; "Motion Designer" / "at Index Weekly Press®" / "Kaze"; "Graphic Designer" / "at Index Weekly Press®" / "Noa".

## §11 Contact
"Have a project in mind?" / "Your name*" / "E-mail*" / "Message" / "Send Message" / "By submitting, you agree to our" / "Terms" / "and" / "Privacy Policy" / ".". Beside it: "Let's talk." / "Tell us about your project—whether it’s a Branding, Motion Design, or Ideas." / "Quick response." / "If you’re ready to create and collaborate, we’d love to hear from you." / "Clear next steps." / "After the consultation, we’ll provide you with a detailed plan and timeline." / "Team Lead" / "at Index Weekly Press®" / "Julien Marchand" / "Ask directly".

## §12 Footer
"hello@indexweeklypress.example" / "Navigation" / "Home" / "Projects" / "Shop" / "Social" / "Twitter" / "Instagram" / "Behance" / giant "Index Weekly Press®" / "Studio" / "© 2025 Index Weekly Press®. All rights reserved." / "Built in Webloom" / "Built with love".

## §13 Projects View
"Projects." / "(2025 - ©)" / "We've helped businesses across industries achieve their goals. Here are some of our recent projects." / "Search…" / "All categories" / "Valor 2025™ /2025" / "Arena Awards™ /2025".

## §8A Motion Table
| No. | Trigger | Element | Motion | Status | Duration |
| --- | --- | --- | --- | --- | --- |
| 1 | Continuous | Hero landscape and asterisk | Rocks drift, asterisk rotates | Verified | not recorded (stand-in 10 s per turn) |
| 2 | Scroll into view | Stats | Suspected count-up | Not verified | not recorded |
| 3 | Hover | "Projects" / "Contact" | No visible change | Not verified | not recorded |
| 4 | Hover | Arena Awards card | Three dots turn red, yellow, green | Not verified | not recorded |
| 5 | Hover / click | Services (002)–(004) | Suspected expand | Not verified | not recorded |

## Responsive
Only desktop was observed. Fallback: project cards, team cards and the contact block stack under 900px.

## What Does Not Exist
No cookie banner or modal, no other video, no working form, no open (002)–(004) services, no server error page (direct reloads of the Projects URL returned a server 404 on the source; not built).

## Build
One `index.html`: header, animated hero stand-in with rotating asterisk, all homepage sections, footer, and a Projects view opened from the nav.

## Verify
- All copy verbatim; only (001) open; stats shown in full.
- Asterisk rotates (static under reduced motion); Projects view opens; no external requests, no `<video>`.
