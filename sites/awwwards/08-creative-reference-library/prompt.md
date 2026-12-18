# Monograph Studio

- **URL:** https://monographstudio.example
- **Gallery:** Awwwards
- **Type:** Curated library of creative references (music, film, books and more). By Dimas Aryo, Jonah Bell
- **Author:** agot
- **Source:** DPS/prompt-library (08-creative-reference-library)

---

You are a Senior UI/UX Designer and front-end/WebGL developer. Rebuild the "Monograph Studio (MSL®)" website exactly as described below.

COLOURS: structural palette black #000000 and white #FFFFFF. The home page field is a muted sage grey-green with dark-grey text; the Library page is black with white text. (No hex was published for the sage grey-green — use a muted sage grey-green tone.)

TYPOGRAPHY: heavy, condensed, interlocked grotesque for the "MSL®" wordmark (the three letters lock together like a stamp) and for headings at very large sizes ("Monograph Studio", "MSL® / V.01 / (2026)"). Small, plain, precise body and labels, with numbered annotations "(1)", "(2)" and counts in superscript ("Library²⁰"). (No font names were published — use a heavy condensed grotesque that matches.)

LAYOUT — INDEX / HOME (top → bottom):
1. Header (persistent): top-left the interlocked CRL logo with "Monograph Studio®" in two lines. Top-right: "Index" (underlined when active), "Library²⁰", "About".
2. Intro statement, labelled "(1)": "MSL® is a curated library of creative references, built from work that has proven its value through time."
3. Giant lockup: the huge "MSL®" wordmark with "/ V.01" and "(2026)".
4. Contents count by format: (2) Books, (2) Albums, (9) Videos, (3) Playlist, (2) Films & documentaries — 20 references in total.
5. Second statement, labelled "(2)": "The library spans a range of formats, including interviews, films, books, and music. From long-form…" Close the page with the initials "M/S".
6. "Enter Library →": a white pill button at the centre of the field — the only call to action; it navigates to /library. It must appear after the intro loader completes (on a timer), not only after a click/scroll.

LAYOUT — LIBRARY:
7. Filter bar on a black field: ALL / BOOKS / ALBUMS / VIDEOS / PLAYLIST / FILMS & DOCS, with "RANDOMISE", "INDEX" and "SORT BY [RANDOM]" controls at the right. Show the active filter + sort state and a result count.
8. The list as a WebGL wheel gallery (items arranged on a rotating wheel). Item 01: "Orson Vale: 'Everything I Do References Something Greater than Myself'".
9. Item detail overlay: "IN COLLECTION: 01", "COLOUR: Black", "FORMAT: Video", "YEAR: 2017", "DURATION: 1hr 10m", a "Watch" button, a "CLOSE" control, a small "01" index marker and a "MSL®" mark.

ANIMATIONS & INTERACTIONS (required):
- Intro loader in which the giant letters assemble before the "Enter Library" button appears.
- WebGL wheel gallery; list-to-carousel transition (the list morphs into a carousel view); filtering, randomising and sorting re-order the wheel.
- Footer letter playground (letters respond to play); respect prefers-reduced-motion.

ROBUSTNESS (required, a fix from the audit): render the 20 references as a real HTML list FIRST (list view with a list/carousel toggle), then progressively enhance to the WebGL wheel. Without WebGL the library must still be fully readable.

RESULT: a two-page site (Index + Library, HTML + CSS + JS, Webflow/GSAP/WebGL allowed). Do not add colours, sections, or components beyond this description.
