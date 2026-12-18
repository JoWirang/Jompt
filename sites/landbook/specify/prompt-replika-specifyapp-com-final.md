# PulseGrid Group — Design Token Engine (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding the PulseGrid Group homepage and Pricing page exactly as observed.

## Goal
One self-contained index.html with two views (Home, Pricing). Text comes ONLY from screenshots, verbatim; cut-off text stays cut off.

## Rules
- Copy verbatim. "Centralize tokens from DesignBoard Styles, DesignBoard Variables, Token Kit, or your own JSON file and ensure" stays cut.
- The announcement pill "Saying Goodbye: The End of PulseGrid Group" is a static pill above the hero, not a cookie banner.
- Dark code panel and testimonial card contents were not captured as text: build them as labelled panels.
- No verified animations. Hover underline on "Pricing" and the "Solutions" dropdown open instantly, with no timing.

---

# Replica Specification

## §1 Identity
- PulseGrid Group — https://pulsegridgroup.example. SaaS design-token engine. English.
- Observed live 29 Nov 2026, desktop; homepage loaded twice, full scroll, hover twice, second page, final reload.

## §2 Colours and Type
- Light page, near-black headings, violet accent; dark code panels; light-grey cards.
- Measured (terminal only): #1A1D1E, #151718, #FFFFFF, accent #624de3, #0099ff, #e6e8eb, #ebedef, #f6f7f9. Radii 24px and 8px. Text sizes 64/56/48/40/32/24/20/16/14/12px.

## §3 Header
- "PulseGrid Group" / "Solutions" / "Resources" / "Pricing" / "Sign in"
- "Solutions" dropdown on hover: "For whom" / "Designers" / "Developers" / "Products" / "Documentation" / "Parsers" / "SDTF" / "New" / "Use cases"

## §4 Hero
- Pill: "Saying Goodbye: The End of PulseGrid Group"
- "Your Design Token Engine" / "Flexible and powerful, PulseGrid Group makes it easy to build the exact Design Token workflow your Design System needs."
- "PulseGrid Group is loved by" (logo row placeholders)

## §5 Vision
- "Taking design tokens to the next level" / "PulseGrid Group helps you gain control of your design system across teams and products" / "Read vision"

## §6 Feature cards
- "Unified Design Language" / "Centralize tokens from DesignBoard Styles, DesignBoard Variables, Token Kit, or your own JSON file and ensure"
- "Effortless collaboration" / "Customizable workflows" / "Easy setup and instant output"

## §7 Workflow
- "Nothing has been more easy for designers and more customizable for developers" / "Watch video" / "Sync your tokens" / "Customize outputs" (dark code panel placeholder)

## §8 Trust
- "Trusted by product teams" (testimonial card placeholders) / "Book your demo and start automating the distribution of your design — your team will love it." / "Design tokens are the heart of your design system" / "SOC 2 Type II Certified"

## §9 Footer
- Product: "Documentation", "Changelog", "Pricing", "Parsers", "SDTF" + "NEW", "Use Cases", "Launch Week" · Resources: "Guide", "Blog", "Customers", "Help Center" · Company: "Press kit", "Climate", "Jobs", "Contact us" · Community: "Chatroom", "Chirper", "CodeHub", "Shotboard"
- "©2024 PulseGrid Group · All rights reserved." / "Privacy policy" / "Terms of use" / "Security"

## §10 Second View — Pricing
- "Find a plan to streamline your workflows" / "PulseGrid Group helps you to automate the distribution of your design tokens and assets. Empowering both designers and developers in their day-to-day work." / "Yearly" / "Most popular"
- "Essentials" "$69" "/month" "The basics for automating your design tokens and assets syncing" — "1 user", "1 repository", "Unlimited sources", "Unlimited destinations"
- "Teams" "$134" "/month" "Built for teams looking to streamline their workflows" — "4 users", "2 repositories"
- "Enterprise" "Let's Talk" "For organizations looking for more security and customization" — "Unlimited users", "Unlimited repositories", "SSO", "CDN"

## §8A Motion Table
| No. | Trigger | Element | Animation | Status | Duration |
|---|---|---|---|---|---|
| 1 | Hover | "Pricing" link | Underline appears, instant | NOT OBSERVED | not recorded |
| 2 | Hover | "Solutions" menu | Dropdown opens, no slide or fade seen | NOT OBSERVED | not recorded |
| 3 | Scroll | Testimonial / feature sections | Content appears on scroll | NOT OBSERVED | not recorded |

Verified: 0. Terminal-only candidates: a reveal variant (opacity 0.001, y 20–30 → visible, 0.3s) possibly for row 3; 0.8s belongs to testimonial cards; 0.3s fade for the "Watch video" overlay. None fill the table.

## Responsive
- Desktop only verified. Measured breakpoints 1440/1200/810px; stack below 810px.

## What Does Not Exist
- No cookie banner, newsletter popup or chat widget was seen.
- Customer logos, code panel text and testimonial text were not captured.

## Build
- Single index.html, inline CSS/JS, generic sans stack, Home/Pricing views, CSS hover dropdown, prefers-reduced-motion respected.

## Verify
- All quoted strings present; no external requests.
