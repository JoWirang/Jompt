# VoxelForge Systems — Parenting Activity App Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds playful, colour-blocked app landing pages: huge rounded display type, a handwritten script accent, pill buttons and blobby scroll-driven shapes.

## Goal
Build a 1:1 replica of the VoxelForge Systems site (voxelforgesystems.example), a fictional app that helps parents find free activities for kids by age and location. One `index.html` with two views: home and About (hash route `#/about`). English copy verbatim.

## Rules
- Copy text verbatim, keeping capitals and the original spellings "snaaacks", "mooore snacks", "What's near by". Do not fix them.
- Keep numbers exactly: "5000", "26 Found", "0-2 years", "2-5 years", "5+ years", "9:41", "© 2025".
- Cut-off fragments stay cut off: "Re…", "IN Y… …EA", "MENT" / "LOAD". Do not complete them; do not invent the About photo content.
- The top pill nav and the "Download on the App Shelf" button stay on screen while scrolling. Hovering "FAQS" or "ADD VENUE" changes nothing.
- The pale blue blob in the mission section rises with scroll position (scroll-driven), partly covering "FIND ACTIVITIES". A dark green half-circle control sits partly off the left edge.
- Measured colour tokens: dark green #03594d, pink #fc5681, lilac #f6bbfd, blue #589af0, mint #82eda6, lime #d8e268, blush #fccddc, apricot #fdc068, orange #ff9124, pale yellow #ffff94, ice #aefbff, violet #c88cfd, off-white #f9f8f4. Radii 4 / 10 / 40px; breakpoints 810 / 1200 / 1440px. Fonts: a rounded display face, a handwritten script and a plain grotesk, all via generic stacks.
- Phone mockups and photos become labelled CSS placeholders. No cookie banner.

---

# Replica Specification

## §1 Identity
Name "VoxelForge Systems". Load starts on a plain pink-lilac splash with no text, then the giant dark green wordmark (the letter "a" drawn as a smiley), then the green hero. Treat the splash as a short preloader.

## §2 Hero
Pill nav "FAQS", "ABOUT", "CONTACT", "ADD VENUE". Script "meet" + "VoxelForge Systems"; line "YOUR POCKET GUIDE TO SURVIVING PARENTHOOD, ONE ACTIVITY AT A TIME."; buttons "Download on the App Shelf", "Play Market", "REQUEST". Phone mockup: "Hey Ellie,", "What are you looking for?", "9:41".

## §3 Phone section
"Search activities by age" — "0-2 years", "2-5 years", "5+ years"; "What's near by": "Ashvale Library Story Time" / "Tomorrow • 7:45am"; "Marrow Hill Play Group" / "Wednesday • 9:00am"; "Pennick Toy Library" / "Wednesday • 10:00am". Detail card: "Ashvale", "26 Found", "Tiny Tots", "Baywick Library", "10:30am – 11:00am Monday", "Age Range: 0-1 year", "1 Fern Court, Baywick, 0000", "FREE", "Go back". Headline "FIND FREE SANITY—SAVING ACTIVITIES FASTER THAN YOUR TODDLER CAN EMPTY THE" / "TUPPERWARE" / "DRAWER" with script "You're welcome!".

## §4 With the app
"WITH VoxelForge Systems YOU CAN:" — map card "Ashvale", "26 Found", chips "All", "Parks", "Storytime", "Toddler Sessions", "Re…"; heading "FIND ACTIVITIES" / "IN Y… …EA" partly covered by the rising blob.

## §5 Mission
Stacked lines "OUR APP IS ON", "A MISSION TO", "HELP LIGHTEN", "PARENTS'", "MENT", "LOAD"; floating script notes "pack the drinks", "breakfast", "snaaacks", "pack the dummy", "mooore snacks". The blue blob rises to fill the screen with a face on top.

## §6 Story
"BECAUSE MAKING MEMORIES SHOULDN'T BE ANOTHER THING ON YOUR TO-DO LIST." (notes "ballet class", "mooore snacks"). "VoxelForge Systems STARTED WITH TWO MUMS, A FEW WINES, AND ONE BIG IDEA:" — "PARENTING SHOULD FEEL LIGHTER". "VoxelForge Systems IS FOR EVERY PARENT WHO HAS EVER FELT OVERWHELMED, ISOLATED, OR JUST OUT" / "OF IDEAS." — "Learn more about our story", "READ MORE".

## §7 Number and download
"MORE" / "THAN" / "5000" — "FREE ACTIVITIES AND KID-FRIENDLY PARKS ACROSS THE COUNTRY." Then "VoxelForge Systems has you covered" — "TURN CHAOS INTO CHUCKLES WITH VoxelForge Systems!" — "Download on the App Shelf", "Play Market", "REQUEST".

## §8 Footer and About
Footer: "© 2025 VoxelForge Systems", "POLICIES", a large yellow smiley face. About view: "OUR STORY", "MADE BY MUMS, POWERED BY TECH, BUILT FOR REAL LIFE.", then an empty labelled photo area.

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Pink-lilac splash → giant wordmark → hero | load | unverified, duration not recorded |
| 2 | Blue blob rises and fills the screen | scroll position | unverified |
| 3 | Pill hover "FAQS" / "ADD VENUE": no change | hover | unverified |
| 4 | Sticky pill nav and App Shelf button | scroll | unverified |
| 5 | "5000" stays static, no count-up | scroll | unverified |

## Responsive
Only desktop (1919 × 998) observed. Stack columns under 810px; unverified.

## What Does Not Exist
Cookie banner, newsletter, count-up animation, hover effects on pills, real store links (FAQS, CONTACT, ADD VENUE, READ MORE and store buttons were never clicked).

## Build
One `index.html`, inline CSS and JS, hash routing for About, a scroll-linked transform for the blob, `prefers-reduced-motion` skips the splash and freezes the blob at its settled position.

## Verify
- Typos and truncated fragments are intact; "5000" is static.
- Nav and download pill are sticky; About view works; no external requests or media tags.
