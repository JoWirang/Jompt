# Stillwater Goods Press — Wearable Candy Brand & Shop (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds loud, colourful consumer brand sites with full-screen collection panels, carousels and diagonal marquee strips.

## Goal
Build a 1:1 replica of the Stillwater Goods Press site (fictional, https://stillwatergoodspress.example): a US brand site for the wearable lollipop "Stillwater Goods Press Pop®". One `index.html` with the home page, an in-page About view, the branded 404 view (/pricing, /blog, /careers) and a separate unbranded error view (/contact). English copy verbatim.

## Rules
- Copy text verbatim, including the sic spelling "had it's name changed" and the clipped words "CONC…" and "NORDLIGH".
- Colours (visual estimates): blue #2E5BFF (announcement bar, "Buy Now"), pink #FF5FA2, cream #FFF6E8, red #E63329 (PARTY PACK), yellow #FFD23F (COLORFEST, yellow grid), orange-red #F2552A (SEASONAL), bright green #7ED957 (footer banner), dark navy #0A1A3A (404 block).
- Type in words: very large bold uppercase sans-serif headings; sans-serif body; red-and-white logo. Generic font stacks only.
- Products and candy gems are drawn as CSS shapes. No `<video>`, no external resources.
- No prices anywhere. No loader. The cookie dialog appears ONLY on the About and 404 views, never on the home page. Only the two verified hero slides are built.

---

# Replica Specification

## §1 Identity
Stillwater Goods Press — brand site / shop for a wearable lollipop, United States. English. Desktop 1919×998. /about redirects to /pages/about-us.

## §2 Global chrome
Blue announcement bar: "THE Stillwater Goods Press POP WEDDING COLLECTION AVAILABLE NOW ONLINE AND IN STORE AT BRIDAL SHOPS". Floating rounded white header, sticky: left "PRODUCTS", "EXPLORE", "ABOUT"; centre logo "Stillwater Goods Press Pop®"; right red hexagonal search button and blue pill "Buy Now". Round blue accessibility button with a white person icon fixed bottom right.

## §3 Hero carousel
Five dots, black hexagonal "Previous" / "Next" arrows. Headline "Stillwater Goods Press POP", sub-headline "A LITTLE BLING TO CELEBRATE YOUR THING", line "Made for every moment", white pill "Explore Products". Slide 1: two women in sunglasses and long gloves holding a "The Wedding Collection" bag on pink. Slide 2: a hand holding a yellow "15 Pop Value Bag Party Pack". Auto-advances between these two only.

## §4 Marlo Wynn collab
Pink section "Stillwater Goods Press POP X MARLO WYNN": photo of Marlo Wynn smiling with a pink gem on her finger; heading "THE SWEETEST WAY TO SAY YES!"; "Perfect for engagements, bridal showers, bachelorettes & weddings!"; pink button "Explore Collection".

## §5 For every thing
Cream section "A Stillwater Goods Press FOR EVERY THING." above three diagonal marquee strips (pink, green, yellow) repeating "WEDDINGS", "CHAMPIONSHIPS", "OPENING NIGHT", "SCHOOL SPIRIT", "BACHELORETTE", "AFTER PARTIES", "HOLIDAYS", "CONC…". Strips are static (motion not verified).

## §6 Collections
Five full-screen panels, each labelled "COLLECTION" with a big name, tagline, pack, large gem and "Explore Collection": "PARTY PACK" (red, yellow type) — "The one that started it all" — Blue Raspberry pack, badges "60 CALORIES" and "AGES 4+"; "W E D D I N G" (cream, pink type) — "Put a Stillwater Goods Press Pop® on it" — pack "LOVE IS SWEET"; "ORIGINALS" (blue) — "The ones that started it all"; "COLORFEST ®" (yellow, pink type) — "Match the Moment"; "SEASONAL" (orange-red, pale yellow type) — "Dress up and pop off" — Halloween Strawberry pack.

## §7 Get inspired
Cream "GET INSPIRED", subheading "CELEBRATE THE MOMENT", blue button "Find Your Moment". Carousel (6 dots, "Previous" disabled on the first slide) of tilted photos with captions: "the accessory that ties the whole look together", "lunchtime treat", "POV: the sky's not the only thing that's blue today", "She said yes....obviously", "Green Stillwater Goods Press Pop season is real and it's here", sixth caption clipped.

## §8 Wear it
Full-bleed yellow grid of colourful candy photos with pink stickers "WEAR IT", "SHARE IT", "CELEBRATE IT" and a white pill "Shop Now" in the centre.

## §9 Newsletter
Cream "STAY IN THE LOOP" — "New drops, collabs, and celebration inspo straight to your inbox. No spam, just the sweet stuff." One required field "EMAIL ADDRESS" and blue button "Sign me up" (non-functional). Social icons Facebook, TikTok, Instagram, LinkedIn.

## §10 Footer
Bright green banner "EXPLORE THE WORLD OF Stillwater Goods Press POP ®" with dark green "Explore" button and two fingers wearing pink and green gems from the edges. Blue area: "PRODUCTS" (Party Pack, Stillwater Goods Press Pop Originals, Colorfest®, Seasonal, Weddings & Bridal), "EXPLORE" (About, Contact), "SUPPORT" (Terms of Use, Privacy Policy, DO NOT SELL MY PERSONAL INFO, Marketing Policy, Privacy Preference Center); big logo; "© STILLWATER CONFECTIONS, LLC SITE BY NORDLIGH"; bottom strip scattered with big candies. No address, phone or email.

## §11 About view
"ABOUT US" over "THE ORIGINAL WEARABLE Stillwater Goods Press" on a pink/orange gradient with five gems. Intro: "Stillwater Goods Press Pop® has been the life of the party since 1977. What started as the world's first wearable Stillwater Goods Press became a cultural icon — worn at birthdays, concerts, wedding, and every celebration in between. We're not just Stillwater Goods Press. We're the bling that makes every moment sweeter." "45 YEARS OF BLING" timeline: 1977 "THE BEGINNING" (Strawberry and Grape, factory in Scranton, Pennsylvania); 1981 "TV FAMOUS" ("It's a lollipop, without a stick! A Stillwater Goods Press of flavor you can lick!"); 2000 Twisted; 2013 Gummy Rings/Chains; 2015 Sours; 2016 Mysteries; 2017 Tongue Painters; 2018 Freeze and Gummy Gems; 2020 Tropicals; 2022 "45 AND THRIVING". Ends "FIND YOUR MOMENT" / "EXPLORE THE WORLD OF Stillwater Goods Press POP ®". Cookie dialog shown.

## §12 404 views
Branded (/pricing, /blog, /careers): giant white "404" over a dark navy block, "PAGE NOT FOUND" on cream, "The page you are looking for might have been removed, had it's name changed or is temporarily unavailable", link "Continue shopping", standard header/footer, cookie dialog: "This website uses cookies to enhance user experience and to analyze performance and traffic on our website. We may also share information about your use of our site with our social media, advertising and analytics partners." + "Privacy Policy" + "View Cookie Information", "Reject All", "Accept All".
Unbranded (/contact): plain white page, yellow warning triangle, "Something went wrong.", "What happened?" / "404 Not Found", "What can I do?" / "• Return to the previous page." No header, footer or dialog.

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Hero carousel | Auto-advance / loop between verified slides | Verified | not timed; use 5 s |
| 2 | Scroll | Collection panels | Each fills the viewport | Verified | — |
| 3 | Load | Diagonal marquee | Motion not verified; static | Not verified | — |
| 4 | Hover | Buttons | Not tested | Not verified | — |
| 5 | Load | Loader / home cookie dialog | Does not exist | Absent | — |

## Responsive
Desktop only observed; stack panels and grids under 900px.

## What Does Not Exist
No prices, no footer address/phone/email, no extra hero slides, no cookie dialog on home, no loader, no other forms.

## Build
One self-contained `index.html`, inline CSS/JS, CSS shapes for imagery, `prefers-reduced-motion` support.

## Verify
Two hero slides rotate; five collection panels; cookie dialog only on About/404; /contact view is unbranded.
