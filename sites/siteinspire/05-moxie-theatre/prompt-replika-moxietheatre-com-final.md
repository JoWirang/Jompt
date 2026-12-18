# Forma Lab Studio — Theatre Company Site (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds bold, flat, big-type sites exactly as observed.

## Goal
Build a 1:1 replica of the Forma Lab Studio homepage, a fictional award-winning theatre company. One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`).

## Rules
- Copy text verbatim; keep card order (it is not chronological).
- One flat dusty-pink ground ~#E8A7B8 from hero to footer, black text ~#111111, black "Donate" button. Posters supply their own colours. Flat, no shadows.
- Very condensed heavy black display type for the masthead and show titles; tight bold grotesque for body and nav. Generic font stacks only.
- Add nothing. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Brand "Forma Lab Studio" (formalabstudio.example). Type: company profile, theatre. Pages: Shows & Tickets /shows/, Visiting /visiting/, About Us /about-us/, Donate /donate/.

## §2 Header (inside the pink hero)
Giant full-width masthead "Forma Lab Studio". Below, right-aligned: "Shows & Tickets / Visiting / About Us / Support Us" and a black "Donate" button.

## §3 Mission (right-aligned)
"AWARD-WINNING Forma Lab Studio. UNAPOLOGETICALLY BOLD for voices that refuse to be silenced." / "Forma Lab Studio champions women+ and gender-expansive artists, bringing powerful, provocative stories to the Valmarin stage." ("women+" is an abbreviation with a tooltip.) Underlined link "Discover Our Mission".

## §4 On Stage at Forma Lab Studio (four posters in a row)
- Lumin — 14 Feb–14 Mar 2027, by Ella Gibbard; cactus on sky blue ~#8FC3E8.
- Lamoise New Works Festival — 9–11 Apr 2027, Third Edition; cream ~#F2E8D5.
- Untitled R*wr*te Th*s Play — 2 May–6 Jun 2027, by Kira Leeds; red ~#D92B2B with pink lettering ~#F2A0C0.
- This Is Government — 27 Sep–25 Oct 2026, by Nora Kessling; pale ~#EDE8DC with green lettering ~#5A7A4A.

## §5 Events & Calls for Submission
Cards with category label, title, date and time: "classes" — Beginner Adult Acting Class — 23 Nov 2026, 6:30pm (and 23 Nov 2026–11 Jan 2027, 6:30–8pm); "classes" — Stand Up Comedy Class — 1 Dec 2026, 6:00pm; "puppet show" — Very Beary Nutcracker, puppet show by Kate Fenwick — 6 Dec 2026, 2:00pm and 4:00pm.

## §6 Season 22
"Season 22: Ungovernable" — "Forma Lab Studio's Season 22, 'Ungovernable', explores what happens when we ask the questions they don't want us to ask. Season 22 runs from October 2026 to June 2027." Link "Season Packages".

## §7 Support Us and Past Shows
"When you donate to Forma Lab Studio, you support our mission to create more diverse and honest images of women+…" with link "Donate". "Explore Past Shows": Little Women & Our Dear Dead Drug Lord, Man and Moon, Yoga Play, Cry It Out, The Chronicles of Kalki, Birds of North America.

## §8 Footer
"Forma Lab Studio, 66 Lantern Row Suite N, Valmarin, VM 00115, (555) 010-7620". Social: Instagram, Facebook, YouTube, X. Newsletter: "Be the first to hear about new seasons, shows, and events from Forma Lab Studio." — Email, First Name, Last Name, Postal Code, button "Sign Up!".

## §8A Motion Table
| # | Motion | Trigger | Behaviour |
|---|---|---|---|
| 1 | Link hover | hover | Underline / colour shift on nav and text links |
| 2 | Poster hover | hover | Slight lift of the poster card |
| 3 | Tooltip | hover | "women+" shows its explanation |
Durations were not measured; the page is otherwise static.

## Responsive
Desktop observed only. Under 800px posters go two per row, then one; nav wraps under the masthead.

## What Does Not Exist
No preloader, video, cookie banner, popup, search, cart, language switcher or dark mode.

## Build
Single `index.html`, inline CSS/JS. Posters drawn with CSS shapes and condensed type.

## Verify
- Copy verbatim; poster order Lumin, Lamoise, Untitled, This Is Government.
- One pink ground throughout; no external requests; reduced motion respected.
