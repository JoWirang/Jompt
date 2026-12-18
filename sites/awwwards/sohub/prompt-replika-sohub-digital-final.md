# Folio System Group — Digital Agency (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds bold, playful agency homepages: pale grey canvas, giant black wordmark behind a 3D mascot, simple client and service lists.

## Goal
Build a 1:1 replica of the Folio System Group site (fictional, https://foliosystemgroup.example): a digital agency for brand, development, marketing and 3D visualization. One `index.html` with the home page, a menu panel and a Studio view (opened from "STUDIO", with a way back). English copy verbatim.

## Rules
- Copy text verbatim. Lines cut in the source stop where they stop (marked with "…" in the build): the giant hero wordmark, "2UP Lumen", "Rasp", "✳ Our team will work closely with you, taking the time to understand your", the Studio title "studio", "development by releasing never before seen experiences".
- Colour and type in words only: pale grey page; black bold headings and giant wordmark; green robot mascot; black "MENU" button; black loading screen with a white planet-like logo. Generic font stacks, invented hex values.
- The loading screen is transient in the source; it is not built as an overlay. "URANIUM 238" is text inside the footer image, built as a labelled placeholder. The Studio "Play Reel" is a static placeholder frame. No `<video>`, no external resources, no cookie banner.
- Hover on "CHAT WITH Folio System Group" and "MENU" shows no change. The menu panel appears instantly.

---

# Replica Specification

## §1 Identity
Folio System Group, digital agency. English. Desktop observed.

## §2 Navigation
"Folio System Group" (left), "CHAT WITH Folio System Group" and black "MENU" (right). Menu panel links: "Home /01", "Studio /02", "WORK", "CONTACT".

## §3 Hero
Pale grey full screen; giant cut-off "Folio System Group" behind a green robot in the centre; "Your story builds" / "our history."; "Scroll".

## §4 Work
"Work" — "We are a diligent team, that's passionate about turning ideas into digital realities." Clients: "2UP Lumen" (cut), "Rasp" (cut), "Thalia", "AURA Team", "QVR Innovations", "Profit Parlour".

## §5 Services
"Services" — "We are an unusual digital agency focusing on transforming your vision into a captivating digital experience." Items: "Brand", "Identities", "Smart", "Development", "Web Development", "App Development", "UI/UX Design", "Interactions", "CMS", "✳ Our team will work closely with you, taking the time to understand your" (cut). "Marketing Campaigns" — "At Folio System Group, we recognize that effective marketing goes beyond simply promoting products or services. It involves understanding target audiences, crafting compelling messages, and improving the sustainable growth of an organization." "3D Visualization" — "At Folio System Group, we specialize in creating immersive 3D visualizations that bring your ideas to life. From architectural renderings to product visualizations, our team uses cutting-edge technology to deliver stunning visuals that captivate your audience."

## §6 Call to action
"Don't be shy", "CHAT WITH Folio System Group", "BOOK A MEETING".

## §7 Footer
"© Folio System Group Digital", "Award-Winning Digital Agency", "STUDIO", "WORK", "CONTACT", "GO UP"; footer image with the text "URANIUM 238".

## §8 Studio view
"studio" (cut), "We thrive off of your satisfaction.", "Scroll", "Team" — "We are a dynamic team, passionate about turning ideas into digital realities.", "Home /01", "Studio /02", "Play Reel" (static frame), "Unique thinkers, artists, makers, and doers.", "development by releasing never before seen experiences" (cut).

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Black loading screen | Shown before home | Not verified | not built |
| 2 | Load / scroll | Green robot | No motion seen | Not verified | — |
| 3 | Click "MENU" | Menu panel | Appears instantly | Not verified | instant |
| 4 | Scroll | Sections | Appear, no fade seen | Not verified | — |
| 5 | Scroll | Studio "Play Reel" | Static frame | Not verified | — |

## Responsive
Desktop only observed. Under 768px the wordmark scales with vw and lists become single column.

## What Does Not Exist
Cookie banner, popups, modals, forms, login, completions of cut lines.

## Build
One `index.html`, inline CSS/JS. Menu toggled with a class (no transition). Hash view #studio. "GO UP" scrolls to top. `prefers-reduced-motion` disables smooth scroll.

## Verify
- All copy verbatim; cut lines stop where they stop.
- Menu opens instantly; Studio view opens and returns; "GO UP" works.
- No `<video>`, no external requests, no cookie banner.
