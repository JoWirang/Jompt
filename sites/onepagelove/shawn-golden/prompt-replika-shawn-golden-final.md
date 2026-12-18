# Monolith Atelier North — Experimental Personal Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds playful single-screen collage portfolios: a giant pixel banner, scrolling marquees, a random doodle, a collaborative drawing canvas, a live clock and a looping clip.

## Goal
Build a 1:1 replica of the Monolith Atelier North site (monolithateliernorth.example), tab title "Monolith Atelier North". One `index.html`, a single-screen three-column collage. The sub-paths /pricing, /about, /blog, /contact and /careers serve the same homepage (no 404).

## Rules
- Copy text verbatim, including spelling such as "farenheight" and the all-caps intro. No H1; "WORK" is the only heading (H2).
- No footer, no prices, no loader, no cookie banner, no pop-up, no form.
- Colours: paper cream #f5efe6, brown banner #7a4a2b, ink #111111, white canvas #ffffff, grey #6b7280, live green #19c15a.
- Fonts: a pixel / bitmap display face for the banner (28vw, all caps), a plain sans for body (generic stacks).
- Both marquees scroll left. The video panel is a labelled placeholder ("Flower man"), not a video element. Doodles are inline SVG.

---

# Replica Specification

## §1 Identity
Monolith Atelier North — personal portfolio of an animator: random hand-drawn guy generator, collaborative drawing canvas, links to work.

## §2 Banner
Huge brown pixelated "Monolith Atelier North".

## §3 Links nav
Under the banner: "my Newsletter", "photogram", "clipclop", "vidtube".

## §4 First marquee
Small lowercase, moving left: "this is my website there may be many like it but this one is mine. the website is my best friend it is my life actually w/o my website i am useless without me the website is prolly fine but i like to imagine it would miss me so so much haha ©"

## §5 Intro row
Round portrait labelled "Monolith Atelier North" and the caps intro: "MY NAME IS Monolith Atelier North - I MAKE ANIMATION AND OTHER KINDS OF CRAP: JOKES, WRITING, AND SPREADING CHEER THROUGHOUT THE NORTH POLE WHERE I WORK HAHA JUST KIDDING I AM NOT AN ELF OR A SANTA OF ANY KIND AND ACTUALLY I DISAVOW SANTA AND ELVES / CONDEMN THEM . I DO NOT SUPPORT THEIR CONTINUED OCCUPATION OF THE NORTH POLE AND I WILL NOT BE VOTING UNTIL WE HAVE A REAL RESOLUTION. THIS IS NOT A "BOTH SIDES " THING DONT EVEN TRY". Top-right word alternates "OPE" / "SORRY".

## §6 Left column
Random hand-drawn doodle labelled "A guy" (changes on reload); button "Gimme a New Guy"; H2 "WORK" with an internally scrollable list: "Wide Pants Indie Collaboration", "MERV Late Toons Smalls", "Night Texting Independent", "Hallway Harbor City Indie Collaboration"; button "Good joke button".

## §7 Centre panel
Second marquee moving left: "CONTACT ME AT hello@monolithateliernorth.example". White "Drawing canvas" with a live note alternating "someone's drawing rn" / "u + 5 others in here" and a blinking green dot. Tools: "Pencil (V)", "Eraser (hold X)", "Spray (S)", "Move canvas (Space)", "Pencil color (C)", "Canvas color (B)", "Zoom out (−)", "Zoom in (+)", "Fit canvas", "Clear canvas", "save", "gallery". Symbol link row: ℞ ✎ ★ ♫ ☺ ☀ ♘ ¶ ※ ♻ ∞ ✂ ⚙ ⚑ ✿ ☎ →.

## §8 Right column
Analog clock, "Lakeport", "2:40 PM", "72 degrees farenheight", and a clip panel titled "Flower man" (other loads showed "Jump rope" and "Hot apple cider"); no controls.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | First marquee moves left | JS speed 0.55 (unit not stated) | linear | verified |
| 2 | Second marquee moves left | JS speed 0.85 | linear | verified |
| 3 | Clip panel frames change | playback, not stated | none | verified |
| 4 | "A guy" doodle changes on reload | instant | none | verified |
| 5 | "OPE" / "SORRY" word swap | between views | none | verified |
| 6 | Live dot blink | 0.5s infinite | steps(1) | verified |
| 7 | Icon link magnet label hover | 0.45s | cubic-bezier(.23,1,.32,1) | not observed |
| 8 | Joke overlay text fade | 1.5s | ease | not observed |
| 9 | Loader, counter, carousel, cookie banner | none | none | does not exist |

## Responsive
Breakpoints at 1023px, 767px and 479px: the three columns stack into one, banner stays 28vw. Only desktop was observed. The source has prefers-reduced-motion rules (3).

## What Does Not Exist
Footer, prices, loader, cookie banner, pop-up, modal, form, video controls, carousel, counter, H1.

## Build
One `index.html`, inline CSS/JS. CSS marquees, random SVG doodle per load (and on "Gimme a New Guy"), simple working pencil on a `<canvas>`, live clock. Respect prefers-reduced-motion (marquees stop).

## Verify
- All intro, marquee, WORK and tool strings exact; 17 symbols present.
- No footer, no H1, no external resources, no video tag.
