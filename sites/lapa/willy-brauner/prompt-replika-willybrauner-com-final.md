# Kestrel Studio One — Freelance Front-End Engineer Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds quiet, typographic personal portfolios: white pages, small black sans-serif text, generous whitespace and one teal accent.

## Goal
Build a 1:1 replica of Kestrel Studio One (https://kestrelstudioone.example), the portfolio of a freelance front-end engineer. One `index.html` with two views: the homepage and the About page (`#/about`), opened from the header link "About" and from the "about" link in the Contact section.

## Rules
- Copy text verbatim: no paraphrasing, no case or punctuation changes, no typo fixes. Truncated text ("I was" at the end of the About paragraph) stays truncated.
- Add nothing: no extra sections, work rows, buttons, popups, cookie banners or badges. The work list has ONLY the 3 observed rows.
- Keep the interaction model: a large empty white area below the header; the work list appears only after scrolling far down.
- No verified animations (§8A: 0 verified, 4 unconfirmed). The footer clock is static text "Northmere, 10:33 PM", not a live clock.
- Links whose click effect was not observed are inert (`data-dead`).
- Images become labelled placeholders; the About video becomes a labelled placeholder with a "Pause the video" button.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
- Site: Kestrel Studio One — freelance front-end engineer portfolio (multi-page; homepage + About replicated).
- Language: English. Observed at desktop 1919×998 only.
- Palette: white/off-white background, small black sans-serif text, teal accent (#52b7b3) for highlighted words and the active "About" link; secondary blue #4a85ff, greys #e0e0e0 / #3d3d3d.
- Type: generic grotesk sans for text and display; monospace fallback. Body ~17px / 27px line height.
- Default easing `cubic-bezier(.25,.46,.45,.94)`; generic transitions 0.15s ease-out.

## §2 Header (both views)
- Thin bar on white. Left: "Kestrel Studio One / Front-end engineer". Right: "Works", "Journal", "About", "Contact", small sun/theme icon.
- Under the header on the second load a breadcrumb appeared: "Kestrel Studio One / Selected 2" (last digit partly cut off).
- "Works", "Journal", "Contact" and the theme icon are inert. "About" opens the About view and turns teal.

## §3 Homepage — empty area
- A viewport-tall blank white area below the header: no hero headline, image or text in the first viewport.

## §4 Homepage — work list
- Plain vertical rows: year left, project name middle, category right, small thumbnail beside each row. Only these rows:
  - "2018" / "Marlo Fenwick v2" / "Website"
  - "2015" / "Marlo Fenwick v1" / "Website"
  - "2023" / "Webgl playground" / "Playground"
- Rows are inert.

## §5 Homepage — Contact
- "Freelance front-end engineer since 2013, I work with ambitious studios and agencies. For more information, take a look at my about page and my journal, or write me a few lines." ("about" opens About; "journal" inert.)
- "Next availability · Dec 2026"
- Copy-email button: "hello@kestrelstudioone.example" (inert).

## §6 Homepage — Newsletter and footer
- "You don't want to miss my next article? subscribe to my newsletter!" + button "Subscribe" (inert).
- Footer links: "Email", "Github", "Bluesky", "LinkedIn", "Instagram", "RSS", "Legal", "Newsletter", "Login" (inert). "Northmere, 10:33 PM". "© Kestrel Studio One 2026".

## §7 About page
- Very large black headline with small inline images: "I [image] care for your project as my own, join your [image] team and craft every [image] detail true to your vision." — "care", "team", "detail" in teal.
- Sub-text: "Freelance front-end engineer" / "for studios and agencies, since 2013."
- Section "About": "I'm a Northmere-based front-end engineer, who has been working with companies for over a decade. I came to code through my passion for graphic design, out of a need to put on screen what I had in mind." and "From 2018 to 2024, I worked at Studio Ourson, a graphic and digital design studio in Valmont, Northmere, first as a developer, then as lead front-end developer. I was"
- Headings only (body not observed): "Approach", "Teams & clients", "Open source", "Stack".
- Video/prototype placeholder at the bottom with an inert "Pause the video" button.

## §8A Motion Table
| # | Motion / element | Trigger | Status | Duration / easing |
|---|---|---|---|---|
| 1 | Work list appears only after deep scroll (reveal vs late load unclear) | Scroll — homepage | Unconfirmed | not recorded |
| 2 | Any hero motion or slider | Load / scroll | Unconfirmed | not recorded |
| 3 | Inline images in the About headline | Load — About | Unconfirmed | not recorded |
| 4 | Footer clock tick | Time | Unconfirmed (no tick seen) | not recorded |

Build no animation; hover colour transitions of 0.15s ease-out are allowed.

## Responsive
Only desktop was observed. Use the CSS breakpoints as a guide (768px, 1024px): below 768px stack the work row columns and shrink the About headline.

## What Does Not Exist
No cookie banner or popup, no login wall, no prices, no hero content on the homepage, no body text under the four About headings, no verified animation.

## Build
One self-contained `index.html`, inline CSS/JS, no external assets, hash routing between homepage and `#/about`.

## Verify
Both views render; the first homepage viewport is blank; exactly 3 work rows; footer clock static; "About" and "about" open the About view; every other control is inert.
