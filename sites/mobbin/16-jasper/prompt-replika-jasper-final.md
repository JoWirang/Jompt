# VergeCloud Works — AI marketing web app, home screen empty state (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer (visual hierarchy, design systems, accessibility). You rebuild one web app screen of VergeCloud Works exactly 1:1: layout, copy, colours, components and behaviour, without adding, changing or "improving" anything.

## Goal
Rebuild the VergeCloud Works web application homepage (signed-in empty state, captured in the ScreenVault gallery, observed 22 Nov 2026) as one self-contained desktop landscape HTML page. The public marketing site is a different page and must not be copied.

## Rules
- Copy text verbatim: "AlexSmith" stays one word; the placeholder keeps the ellipsis character "…".
- Do not change numbers: "Free trial ends in 4 days", "Onboarding Checklist 0/4".
- Add nothing: no icons before nav items, no fourth action button, nothing below the three action pills, no text in the large empty space, no popups or cookie banners.
- Keep the serif heading distinct from the sans-serif UI.
- One screen stays one screen.
- When unsure, pick the version closest to the capture and do not invent.

---
# Replica Specification

## §1 Identity
VergeCloud Works — AI marketing SaaS, web application homepage in empty state. Gallery description: "Homepage with a welcome message, search bar, and quick action buttons." English only; theme toggle not observed; no video, audio, maps or 3D.

## §2 Palette and Type
Main area white #FFFFFF; sidebar very pale grey #F7F7F8; active "Home" bar #E8E8EA; ink #111111; placeholder grey #9CA3AF; pale blue #DCE9FB ("New" badge, onboarding bar); action icons teal #0D9488, yellow #FACC15, black #111111; black square avatar with white "A". Heading in a system serif, large, centred; everything else small system sans-serif. Large radii on the input and action pills, small radii on sidebar bars; no shadows.

## §3 Layout
Desktop landscape, two columns: narrow pale-grey left sidebar + wide white main area. Main area: large empty white space at the top, then centred heading, input box and three action pills. No separate top header, no footer.

## §4 Sidebar — Workspace and Navigation
Black square avatar "A" + "AlexSmith" + collapse chevron. Nav, in order, no icons: "Home" (active, light grey bar), "Projects" (pale blue "New" badge), "Apps", "VergeCloud Works IQ".

## §5 Sidebar — Bottom
Pill "Free trial ends in 4 days" (clock icon); pale blue bar "Onboarding Checklist 0/4" with chevron; "Explore VergeCloud Works Community"; "Contact Support"; "Browser Extension" (partly cut off at the bottom).

## §6 Main — Heading and Input
Serif, centred: "Welcome Alex, what do you want to work on?". Below: large rounded input with grey placeholder "Ask VergeCloud Works anything…"; "+" and paperclip icons bottom-left; up-arrow submit button bottom-right. No label above, no other buttons.

## §7 Main — Quick Actions
Three horizontal pill buttons, each with a chevron on the right: "Create a Project" (teal icon), "Discover Apps" (yellow icon), "Create an App" (black icon). Nothing below them.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Heading typing/scramble | load | Static text | Not observed |
| 2 | Input focus | click | Static | Not verified |
| 3 | Submit button | click | Static | Not verified |
| 4 | Action pills | click | Static | Not verified |
| 5 | Sidebar collapse | click | Static | Not verified |
| 6 | Hover | hover | Not verified | Not verified |
Source was a single static capture: build no animation from this table.

## Responsive
Observed only as one desktop landscape screen. Smaller layouts are unverified; do not guess them.

## What Does Not Exist
No top header or footer in the main area; no nav icons; no projects, apps or chat history listed; no fourth action; no forms beyond the input; no popups, modals or cookie banners; no video, audio or maps; no loader; no marketing-site content.

## Build
One self-contained HTML file (inline CSS and JS), desktop landscape, sidebar + centred main content as specified. Icons as inline SVG or CSS shapes. System serif and sans-serif stacks only, no external requests.

## Verify
Compare replica and capture side by side. Report: No. | Section | Original | Replica | Fix needed | Priority (Critical/High/Medium/Low). Order by damage: architecture, typography and interaction model; missing or invented elements; paraphrased text or changed numbers; small spacing and colour details.
