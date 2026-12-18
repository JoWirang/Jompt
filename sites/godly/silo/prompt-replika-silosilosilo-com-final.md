# Harbor Craft East — Product Configurator Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds sparse, object-first product sites: a full-bleed product hero followed by a light, typographic piece-by-piece configurator and a sticky checkout bar.

## Goal
Build a 1:1 replica of Harbor Craft East (https://harborcrafteast.example), a fictional maker of cylindrical stacking containers. One `index.html`, single page (the homepage is the whole site). Page title "Harbor Craft East". English copy verbatim.

## Rules
- Copy all text verbatim, uppercase written literally (no CSS text-transform).
- Colours in words only: white background; silver/aluminium, gold/brass and dark titanium grey; black text in a thin light sans; dark grey checkout bar with white text. Generic font stacks only (measured faces "Variable Sans K" and "Neue Grotesk Std" are reference only).
- The hero video becomes a still neutral grey placeholder with the small white square "S" logo mark at top centre. No video or audio element.
- Clicking a piece only shows a selected outline; the total stays "$0" and nothing navigates. "$0 CHECKOUT" is inert.
- No navigation menu, no footer text, no cookie banner, no second page.

---

# Replica Specification

## §1 Identity
Name "Harbor Craft East", URL https://harborcrafteast.example, product site with a price configurator. No H1 or H2 exists in the source markup.

## §2 Hero
Full-screen hero (originally a looping video of hands holding and assembling a silver cylindrical stack; a hand places a lid on top). Build: still neutral grey block with a CSS-drawn silver stacked cylinder and the small white square logo "S" at top centre. No headline.

## §3 Configurator (white background, three columns)
- Column 1: "ALUMINUM", "6061-T6"; pieces "LID $9", "15 MM $19", "30 MM $29", "60 MM $39", "90 MM $49"; "STACK" "$100"; "INSERTS": "30mm Aluminum Insert 30 MM $19", "60mm Aluminum Insert 60 MM $19".
- Column 2: "BRASS", "C360"; pieces "LID $29", "15 MM $59", "30 MM $89", "60 MM $119", "90 MM $149"; "STACK" "$299".
- Column 3: "TITANIUM", "WAITLIST"; "LID 15 MM 30 MM 60 MM 90 MM STACK $1,000 WAITLIST"; "INSERTS": "15mm Titanium Insert 15 MM $19".
Large thin type for material names, small type for per-piece prices. Each piece and insert is a clickable element (visual: a cylinder slice of the material colour whose height follows its size).

## §4 Sticky checkout bar
Dark grey bar fixed at the bottom with white text: "$0" "CHECKOUT" and helper text "CLICK A PIECE TO ADD IT" (the stack hint "CLICK THE STACK TO ADD IT" also exists in the markup). The link is inert at $0 and the URL stays the same.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration / easing |
|---|---|---|---|---|
| 1 | Hero video plays and loops (hands holding the stack, then placing the lid) | Load | Verified | not recorded |
| 2 | Configurator appears on scroll | Scroll | Not observed | not recorded |
| 3 | Hover on "LID $9" (aluminium) | Hover | Not observed | not recorded |
Measured general button hover transition (not tied to a row): 0.45s cubic-bezier(.215,.61,.355,1). Build: a slow, subtle loop on the still hero (the lid lowers onto the stack) to stand in for row 1; rows 2–3 static.

## Responsive
Only desktop observed. Measured breakpoints 991 / 767 / 479px: stack the three columns under 767px; the checkout bar stays fixed.

## What Does Not Exist
Headline, navigation, footer, cookie banner, second page, working cart total, audio, video element.

## Build
One self-contained `index.html`, inline CSS and JS, CSS-drawn cylinders, selection outline on click, sticky bar. `prefers-reduced-motion` stops the hero loop.

## Verify
- Prices match exactly; titanium reads "$1,000" and "WAITLIST".
- Clicking pieces toggles an outline only; total stays "$0"; nothing navigates.
- No external requests, no media elements.
