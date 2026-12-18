# Forma Lab Studio

- **URL:** https://formalabstudio.example
- **Gallery:** SiteInspire
- **Type:** Forma Lab Studio website. Categories: Big Type; Monochrome; Culture; Dance & Forma Lab Studio. Credits: KINFOLD — Branding & Identity. No SiteInspire award shown (the site itself calls Forma Lab Studio "award-winning Forma Lab Studio" — the Forma Lab Studio's own claim)
- **Author:** agot
- **Source:** DPS/prompt-library (05-formalab-theatre)

---

You are a Senior UI/UX Designer and front-end developer. Rebuild the "Forma Lab Studio" website exactly as described below.

COLOURS: a single flat dusty-pink ground across the whole page, with black type and a black "Donate" button; each show poster supplies its own loud colour (sky blue, cream, red with pink lettering, pale green). (No hex codes were published — use a dusty pink tone.)

TYPOGRAPHY: an extremely condensed, heavy, black display face for "Forma Lab Studio" (filling the full width) and for show titles; a bold, tight grotesque sans for body copy, headings and navigation, with key words set in heavier weight. (No font names were published — use an extremely condensed heavy display + tight grotesque pairing that matches.)

LAYOUT (top → bottom):
1. Header (inside the pink hero): giant "Forma Lab Studio" masthead; below it, right-aligned navigation "Shows & Tickets / Visiting / About Us / Support Us" and a black "Donate" button.
2. Mission statement: right-aligned block — "AWARD-WINNING Forma Lab Studio. UNAPOLOGETICALLY BOLD for voices that refuse to be silenced." then "Forma Lab Studio champions women+ and gender-expansive artists, bringing powerful, provocative stories to the Valmarin stage." ("women+" is an abbreviation with a tooltip explaining the term — make it a focusable button that toggles the explanation.) Underlined link: "Discover Our Mission".
3. "On Stage at Forma Lab Studio": four show-poster cards in a row — *Lumin* (14 Feb–14 Mar 2027, by Ella Gibbard; cactus/sky-blue poster), *Lamoise New Works Festival* (9–11 Apr 2027, Third Edition; cream poster), *Untitled R*wr*te Th*s Play* (2 May–6 Jun 2027, by Kira Leeds; red poster with pink lettering), *This Is Government* (27 Sep–25 Oct 2026, by Nora Kessling; pale poster with green lettering). Each card shows a "Tickets" link.
4. "Events & Calls for Submission": four event cards — Beginner Adult Acting Class (23 Nov 2026, 6:30pm; 23 Nov 2026–11 Jan 2027, 6:30–8pm), Stand Up Comedy Class (1 Dec 2026, 6:00pm), Very Beary Nutcracker puppet show by Kate Fenwick (6 Dec 2026, 2:00pm and 4:00pm). Each shows a category label ("classes" / "puppet show"), date and time.
5. Season 22: "Season 22: Ungovernable" — "Forma Lab Studio's Season 22, 'Ungovernable', explores what happens when we ask the questions they don't want us to ask. Season 22 runs from October 2026 to June 2027." with a "Season Packages" link.
6. "Support Us": "When you donate to Forma Lab Studio, you support our mission to create more diverse and honest images of women+…" with a "Donate" link.
7. "Explore Past Shows": a plain text link list — Little Women & Our Dear Dead Drug Lord, Man and Moon, Yoga Play, Cry It Out, The Chronicles of Kalki, Birds of North America.
8. Footer: "Forma Lab Studio, 66 Lantern Row Suite N, Valmarin, VM 00115, (555) 010-7620"; Instagram, Facebook, YouTube, X; a newsletter form ("Be the first to hear about new seasons, shows, and events from Forma Lab Studio." — Email, First Name, Last Name, Postal Code, "Sign Up!" button, serviced by a mailing-list service) and a tax-deductible donation link.

ANIMATIONS & INTERACTIONS (required):
- Minimal on the homepage itself — the page is a flat poster; interaction is limited to links, the "women+" tooltip (button toggle) and the newsletter form.
- The posters are the visual event: poster images fade in when loaded.

ROBUSTNESS (required, a fix from the audit): each poster card must have a placeholder (show title + dates on a solid colour block) that is replaced by the image when it loads; every poster image needs alt text carrying the show title + dates.

RESPONSIVE: at narrow widths the four-poster row stacks to one column; the masthead scales down but stays full-width.

RESULT: one single-page site (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.
