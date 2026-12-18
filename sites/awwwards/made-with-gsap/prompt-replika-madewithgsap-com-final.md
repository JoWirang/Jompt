# Ridgeline Lab — Gallery of Web Effects with Membership (1:1 Replica Prompt)

## Role
You are a creative front-end developer who builds effect showcases: heavy condensed capitals, a lime call to action, floating preview tiles and cards that straighten as you scroll.

## Goal
Rebuild Ridgeline Lab (ridgelinelab.example), a fictional gallery and community around 128 JavaScript effects, as one `index.html` with hash routes: home, the collection ("effects") and the 404 shown for "collection".

## Rules
1. Copy text verbatim, including the changing hero ending and the "128" / "128+" variations.
2. Preview images are labelled placeholder tiles.
3. FAQ questions and blog titles were not recorded; do not write them.
4. The sale pop-up closes with "X". No cookie button or login.

---

# Replica Specification

## §1 Colour and type (described)
White hero with black condensed capitals, bright lime "JOIN" pill, black sections, rounded black gallery card, tilted black/white cards, dark footer with giant outline lettering.

## §2 Home
Load: black viewport, then the hero, then the pop-up.
Header "Ridgeline Lab", "COLLECTION", "PRICING", "LOGIN", "JOIN".
Hero "Unique JS effects Ridgeline Lab with care." / "Unique JS effects ready to use" (ending cycles), "Explore the Collection", "Get access to all 128 effects with monthly or annual plans.", card "128+ effects", "Get All Effects", "Join 20,000+ members".
Testimonial "Ridgeline Lab was a life changer for me..."
"Explore 128 unique effects": "A curated set of animations, interactions, transitions and micro-interactions you can drop into your next project."
"Featured Effects", "The best effects of the collection", "Browse all effects", "Ridgeline Lab ANIMATIONS", "All Effects"; floating gallery card.
Four tilted "New effects" cards.
"Join the Community": "Learn how to use them with real-world examples, tips and tricks, and a supportive community of web designers."
"Read all about it". "Quarterly — 25€ / month" (billed quarterly), "Annual — 20€ / month" (billed yearly), "Join the community", "Get access to all effects". "Frequently Asked Questions".
Footer "© 2026 Ridgeline Lab. All rights reserved.", "Terms of Service", "Privacy Policy", "Cookies Policy", "Contact Us", "hello@ridgelinelab.example", "Photogram", "Chirp", "Videos", "Chatter", "CodePad", "Subscribe to our newsletter".
Counter bottom left "ON SCREEN 000", rising and falling with scroll.

## §3 Pop-up
"BLACK FRIDAY", "Up to 30% OFF on all plans", "Use code BLACKFRIDAY at checkout to save up to 30% on any plan.", "Ends on Sunday 29/11 at 23:59 (UTC+1)", "Claim your discount", "No, thanks, I don't like saving money".

## §4 Collection
"The Collection", "128 effects"; filters "All Effects", "Animations", "Interactions", "Transitions", "Micro-interactions", "Buttons", "Menus", "Scroll", "Text", "Images", "Cards", "Sliders", "Modals", "Forms", "Loaders", "Cursors", "Other"; "Search effects..."; "Sort by: Newest" / "Oldest" / "A-Z" / "Z-A"; cards "Marquee text", "Parallax cards", "Cursor follow", "Magnetic buttons", "Image reveal", "Text scramble", "Infinite scroll", "Hover tilt", "Draggable cards", "Scroll progress", "Split text", "Sticky sections"; "Load more effects".

## §5 404
"Looks like you got caught in an infinite loop.", "Take me Home".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Hero words slide in and the ending changes | load | verified |
| 2 | Gallery tiles float, tilt and spread at different speeds | scroll | verified |
| 3 | "ON SCREEN" counter | scroll | verified |
| 4 | Tilted cards expand and straighten | entering view | verified |

## Responsive
Only desktop observed; stack on phones.

## Build
One `index.html`, inline CSS/JS. Reduced motion: no black intro, no word swap, flat cards.

## Verify
- The counter changes while scrolling; searching narrows the collection cards.
