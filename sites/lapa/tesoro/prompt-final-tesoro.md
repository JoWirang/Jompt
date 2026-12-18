# Clearway 84 — Gaming Rewards Platform Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds bold, playful fintech landing pages with cream backgrounds, colour-blocked cards, octagon-cropped imagery and giant cropped wordmarks.

## Goal
Build a 1:1 replica of the Clearway 84 home page (clearway84.example), a fictional rewards platform for the gaming economy, as one self-contained `index.html`. English copy verbatim. Sub-pages (/about live; /pricing, /blog, /contact, /careers all the same 404) are described for reference only.

## Rules
- Copy text verbatim. Keep "$125B", "®", "©2026 Clearway 84 XP, INC." exactly. "$125B" is a market-size claim, not a price; no prices exist anywhere.
- The browser H1 is "Spend where you love. Get rewarded in the games you love." (the raw HTML H1 differs; follow the browser).
- No `<video>` (two exist in the raw HTML but none was visible). No cookie banner. Photographs are drawn as CSS gradient panels with a short label.
- Colours: cream background #fafafa, ink #131313, red #ea384c, blue #3898ec / #0082f3, grey #5d6c7b / #aaadb0, plus green, yellow and pink cards; black footer. Display font: a heavy grotesk; text: a plain sans (generic stacks).
- Sizes seen: 14px, 18px, 12px, 24px, 32px, 38px, 40px, 5rem. Radii 3px, 4px, .25rem, .5rem, 1rem, 50%. Breakpoints 479 / 767 / 991.

---

# Replica Specification

## §1 Identity
Tab title "Clearway 84 – The Rewards Platform Powering the $125 Billion Gaming Economy". Wordmark "Clearway 84®".

## §2 Loader
A solid green full-screen loader with the "Clearway 84" wordmark covers the page for about 5 seconds on first load while content is already behind it, then clears without a click.

## §3 Header
Logo "Clearway 84®"; links "MERCHANTS", "GAME STUDIOS", "GAMERS", "JOIN THE WAITLIST".

## §4 Hero
H1 "Spend where you love. Get rewarded in the games you love." Giant "Clearway 84®". Photograph: a smiling gamer with headphones holding a phone in pink/blue light. On scroll the photo shrinks/morphs into an octagon and the hero text scrolls away. Four steps: Connect, Activate, Spend, Reward.

## §5 Market
H2 "THE $125B GAMING ECONOMY RUNS ON Clearway 84." H2 "Earn rewards on everyday spending. Redeem them in the games you love."

## §6 Merchant
Payment-terminal photograph and a green animated card with numbered steps and the button "Activate".

## §7 Game studio
H2 "For the Game Studio". Yellow card with game tiles "Rift Royale", "Atlas Terra", "Sugar Smash"; photograph of a person at monitors (octagon crop).

## §8 Gamer
H2 "For the Gamer". Pink card "R-Coins", "Gold Bars", "Pocketcoin"; photograph of a woman with headphones and a controller.

## §9 Testimonials
A scrolling strip of first names only: Adam, Sam, Jake, Chris, David, Marcus, Ryan, Tyler, Jessica, Liam, Noah, Mia, Alex, Ben, Olivia, Ethan, Sophie, Jack, Aiden, Daniel, Rachel, Michael, Kyle, Morgan, Sarah, Emma, Taylor, Ava, Caleb, Grace, Ella, Luke, Nathan, James, Dylan, Owen, Henry, Leo, Zane, Eli, Julian, Felix, Max, Oscar, Oliver, Hudson, Miles, Mason, Isaac, Everett, Ezra. Quote text was not recorded.

## §10 Waitlist and newsletter
H2 "Ready to level up your spend?" with button "JOIN THE WAITLIST". H2 "Stay in the game." with email field and "Subscribe".

## §11 Footer (black)
"MERCHANTS", "GAME STUDIOS", "GAMERS", "ABOUT", "FAQS"; "SOC 2 TYPE II"; "CREDITS", "TERMS", "PRIVACY", "TRUST CENTER"; "©2026 Clearway 84 XP, INC."; giant cropped "Clearway 84®".

## §12 Reference sub-pages
/about: H1 "For brands, studios, and gamers."; pill "FOR" plus rotating word (Brands / studios / gamers) in an orange-yellow oval; H2s "The team behind Clearway 84.", "Built to move money. Built for the game.", "What we believe.", "Where we’re headed."; labels "Play to Earn.", "Game On.", "Own the Game." 404 pages: title "Clearway 84 | Page Not Found"; huge "404" whose "0" is an orange octagon; H1 "404 page not found"; "The page you’re looking for could not be found."; "PULL".

## §8A Motion Table
| No | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Green full-screen loader | ~5 s (observed) | not recorded | verified |
| 2 | Hero photo morphs into octagon on scroll | not recorded | not recorded | not verified |
| 3 | Section reveal and animated cards on scroll | not recorded | not recorded | not verified |
| 4 | GradientAnimation (CSS) | 10s infinite | ease | verified |
| 5 | GradientAnimation (CSS) | 5s infinite | ease | verified |
| 6 | Spin (CSS) | .8s infinite | linear | verified |
| 7 | Transitions (CSS) | .2s (10×), .3s (4×) | ease (24×), cubic-bezier(.625,.05,0,1) 1× | verified |
| 8 | Rotating word on /about | not recorded | not recorded | not verified |
| 9 | prefers-reduced-motion | 2 rules | — | verified |

## Responsive
Stack cards and photos into one column below 767px; shrink the giant wordmark with viewport units; nav wraps below 479px.

## What Does Not Exist
No prices, no cookie banner, no visible video or iframe, no testimonial quote text, no statistics besides "$125B".

## Build
One `index.html` with inline CSS and JS, generic font stacks, gradient/SVG imagery, no external resources. Loader auto-hides after ~5 s (instantly under reduced motion). Octagon crops via `clip-path`.

## Verify
H1 text matches exactly; loader clears by itself; four steps present; all three coloured cards present; names strip contains 51 names; footer copyright exact; no `<video>`; no http(s) resources.
