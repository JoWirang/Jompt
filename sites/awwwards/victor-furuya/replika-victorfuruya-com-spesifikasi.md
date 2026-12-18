# Replica Specification — Mateo Cruz (mateocruz.example)

## §1 Identity
Brand "Mateo Cruz". Multi-page portfolio: homepage and Works (About, Reach out and project pages exist in the nav but were not opened). Observed 26 Nov 2026.

## §2 Loader
Full-screen black with one large white number in the centre that counts up (captured at "1" and "4"); the hero appears after it finishes.

## §3 Header
Top-left "Mateo Cruz"; top-right "Works, About, Reach out"; bottom-right "Scroll Down".

## §4 Hero
Black-and-white portrait of a man; a solid black box covers his head so only torso, shirt and necklace show. Text "Mateo Cruz", huge thin white "Make It Last", and "Portfolio ‘26".

## §5 Word Reveal
Black section, pinned and slow: "Unforgettable memories are not defined by details. They are felt. Design translates emotion into form. Form that evokes." Each word starts as a dim grey block and turns into white text as you scroll.

## §6 Who's Behind the Work / Carve It Into Memory
Heading "Who's behind the work." Then a full-colour portrait section "Carve it Into Memory": a smiling woman with curly hair against white fabric, caption "Slide 1" that advances to "Slide 3". The homepage ends here; there is no footer.

## §7 Works View
On arrival the About content shows briefly with the menu overlay: "Who am I. Based in Port Callan, I'm a Mateo Cruz with 6+ years of experience, shaping ideas into brands and digital experiences that connect and endure. I craft visual identities that feel honest, human, and made to last." "Areas of focus" — "Strategy", "Branding", "Digital", "Motion", "AI". "Core Values" — "Who. Made by people. Shaped for people. Brands aren't explanations, they are history." Stable state: full-screen project carousel with a large colour portrait, heading "Triadlight", right-hand list "Triadlight / Itmatters / Lynice", giant "01" bottom-right; menu social links "Photogram", "WorkLink", "Portfolia".

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Loader count | Load | Number counts up, then fades to the hero | Verified |
| 2 | Word reveal | Scroll | Grey blocks turn into white words one by one, pinned | Verified |
| 3 | Portrait carousel | Auto | "Slide 1" → "Slide 3" | Verified |
| 4 | Works carousel | Click list | Switches project title and "01"/"02"/"03" | Not verified |
| 5 | Menu overlay | Click | Opens over the page | Verified |

## Responsive
Only desktop was observed. On narrow screens keep the hero type at 18vw and stack the Works list under the title.

## What Does Not Exist
No footer, no prices, no shop, no cookie banner, no login, no contact form.

## Build
Single `index.html`, inline CSS and JS; `#works` shows the Works view. Links use `#`.

## Verify
Loader counts and clears; reveal follows scroll; carousel advances; Works list switches projects; no external requests.
