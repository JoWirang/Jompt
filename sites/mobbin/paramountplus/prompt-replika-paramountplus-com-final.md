# Monograph Plus — Streaming Service Landing Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds dark streaming landing pages faithfully as one static HTML file.

## Goal
Rebuild the sign-up landing page of Monograph Plus (fictional streaming service: originals, movies, live sports, the NIGHTREEL premium channel, family titles) plus its second view "Shows" (hash route `#/shows`, title "Shows to Watch on Monograph Plus"). English copy verbatim, desktop first.

## Rules
- Copy text verbatim, keep every price, symbol and footnote mark ("$2.99/mo", "13.99/mo", "8.99/mo", "$11.00 OFF", "$6.00 OFF", "40,000+", "3 devices", "11/30/26", "†", "‡", "*", "**").
- Title cards are poster placeholders (CSS gradients) with the title as text; logos in "SO MUCH TO STREAM" are text wordmarks.
- FAQ shows questions only (answers not observed). No pop-up, no cookie banner, no loader, no autoplay, no video.
- Header is sticky. Hover changes colour only (instant, no transition).

---

# Replica Specification

## §1 Identity
- Monograph Plus, monographplus.example, English.
- Palette (measured): page black #000 / #121212, surface #1D1D1D, white text, muted #999 / #CDCDCD, brand blue #0064FF, deep blue #0037C5, bright blue #4197FE, highlight yellow #FFF200.
- Type: bold uppercase sans for headings, regular sans for body; generic stacks.

## §2 Header
Logo "Monograph Plus" (script wordmark) at left, "SIGN IN" and blue "GET STARTED" at right; sticky.

## §3 Hero
"$2.99/MO FOR YOUR FIRST 2 MONTHS" / "Limited-time Black Friday offer! Get any monthly plan for $2.99/month for your first 2 months. New & former subscribers only." / "GET STARTED" / fine print "Ends 11/30/26. New & eligible former subscribers. Monthly plans only. After first 2 months, auto-renews at then-current full price of your plan unless canceled. Presently, plans start at $8.99/mo (+tax, as applicable). 18+. Ts&Cs apply."

## §4 Premium strip (blue gradient)
"GET Monograph Plus PREMIUM!" / "Watch hit originals, movies and more ad free* for $2.99/mo for the first 2 months. Offer ends 11/30/26. *Plans include trailers & sponsorship or similar. Live TV has ads." / "GET IT NOW".

## §5 Pricing
"PICK A PLAN." / "Save on monthly plans!†" / toggle "MONTHLY" | "ANNUAL". Two columns: "Monograph Plus Premium" ("MOST POPULAR", "$11.00 OFF FOR 2 MONTHS", "$2.99/mo for 2 months then 13.99/mo") and "Monograph Plus Essential" ("$6.00 OFF FOR 2 MONTHS", "$2.99/mo for 2 months then 8.99/mo"). Rows: "Price"; "Ad free‡" vs "Ad Supported" ("Except Live TV"); "Watch 40,000+ episodes & movies"; "Stream on 3 devices at once"; "Catch Pro Football on MCN & Continental Cup"; "Watch all FCX live fights & more"; "Access NIGHTREEL® Originals**" ("Select series"); "Download movies & shows*". Each column ends with "GET STARTED".

## §6 Content rows
- "ORIGINALS" / "Get up to $11.00 off for 2 months when you sign up for Monograph Plus." / "Only here. Only now. Only on Monograph Plus." / "GET IT NOW" — cards: Prairie King, Fieldhand, Starward: Cadet Academy, Starward: Uncharted Worlds, Nightshade: Return, The Family Firm: Bayou, The Block, Warden of Kestrel, Silent Ops: Vixen, Needle Masters.
- "LIVE SPORTS" / "STREAM LIVE. STAY IN THE GAME." / "Your game day is here. Catch live Pro Football on MCN, Continental Cup, FCX fights and more, all in one place." / "MORE ABOUT SPORTS" — Continental Cup, FCX 330, Pro Football on MCN, Liga Primo, Pro Women's Soccer, Ringside Boxing.
- "MOVIES" / "BLOCKBUSTERS TO CLASSICS. ALL ON Monograph Plus." / "Watch A-list movies right now, including the ones you're sure to be quoting tomorrow." / "MORE ABOUT MOVIES" — Operation Zero – The Last Account, Bluecaps, The Bare Badge, Sunny Sponge Movie, Pup Squad: The Dino Movie, The Rascals 2, Hushfield: First Night.
- "FCX" / "THE MOST FIGHTS. THE BIGGEST NAMES. ONLY ON Monograph Plus." / "MORE ABOUT FCX" — "FCX 330" / "HARBORTON" / "12/6".
- "NIGHTREEL®" / "Award-Winning Originals. Only on Monograph Plus." / "Watch NIGHTREEL® Originals in one place – no add-on needed. Included with Monograph Plus Premium." / "MORE ABOUT NIGHTREEL" — Nightshade: Return, Hornets, The Bureau, The Westside, The Stranger Next Door, Two on the Couch.
- "FAMILY FUN" / "A WHOLE WORLD OF FUN, WITH A LITTLE SOMETHING FOR EVERYONE." / "From kid-approved classics to family movie nights, there's something for the whole family to enjoy on Monograph Plus." / "MORE ABOUT KIDS & FAMILY" — Pup Squad, Penny Piglet, Paw Print Clues!, Sunny Sponge.
- "SO MUCH TO STREAM" — wordmarks: MCN, Kidsview, MVT, BXT, Laugh Central, Museum Channel, Monograph Plus Pictures, NIGHTREEL, Monograph Plus Originals.
- "SO MANY WAYS TO WATCH" / "Stream on TV, mobile, tablet and more – at home and on the go. Download and watch offline, too." / "Available on select devices." — Droid TV, Orchard TV, Flame TV, Streambox, Smart TV, Castdongle, Phone, Droid, Console X, Console P.

## §7 Closing, FAQ, footer
- "WHAT ARE YOU WAITING FOR? SUBSCRIBE NOW." / "GET STARTED", then the hero offer and Premium strip repeated.
- "FREQUENTLY ASKED QUESTIONS": What is Monograph Plus? / How much does Monograph Plus cost? / How can I watch Monograph Plus? / What devices can I use to watch Monograph Plus? / Can I download titles to watch offline? / How do I cancel my subscription? / How do I sign in to Monograph Plus? / Does Monograph Plus have sports? / How do I get the Monograph Plus Student Discount? / Is there a free trial for Monograph Plus? / Does Monograph Plus have a military discount? / How can I get Monograph Plus on my TV?
- Footer columns: "Site Navigation" (Home, Shows, Movies, Collections, Live TV, Sports, Brands, News, Sneak Peak, Monograph Plus Global); "Privacy & Terms" (Terms of Use, Gift Card Terms, Privacy Policy, Your Privacy Choices, Minors' Privacy Policy, California Notice); "Information" (Help/Contact Us, Closed Captioning, Ratings Guidelines, Careers, About Monograph Plus, Anti-Bias Statement); "Follow Us". Line: "Monograph Plus © 2026 Skyward Studios All Rights Reserved."

## §9 Shows view (#/shows)
Nav: HOME, SHOWS, MOVIES, COLLECTIONS, LIVE TV, SPORTS, NEWS, SIGN IN, GET STARTED. Sub-nav: New & Popular, Originals, Kids & Family, Comedy, Documentary, Drama, Music & Specials, News, Reality, Sci-Fi & Fantasy, Sports, Talk Show & Variety, All Shows. Rows: "Most Watched" — Mountain Town (NEW EPISODE), Sunny Sponge, Harbor Patrol, Nightshade: Return (NEW EPISODE), Hornets (NEW EPISODE), Deputies (NEW EPISODE), Everybody Loves Ray-Ray, Syndicate Row, Pathfinder [truncated]; "Originals" — Prairie King (NEW EPISODE), Case Minds, Vixen, High Plains Ranch, Shore Team, Warden of Kestrel, Needle Masters, 1909, Strange [truncated]; "Recently Added" heading, truncated.

## §8A Motion Table
| # | Element | Trigger | Behaviour | Duration / Easing | Status |
|---|---|---|---|---|---|
| 1 | Header | Scroll | Sticky at top | none | Verified |
| 2 | Footer / nav link hover | Hover | Colour to #CDCDCD, instant | no transition | Verified |
| 3 | Section reveal | Scroll | Appears instantly | none | Verified |
| 4 | Card rows | Load | No auto-advance | none | Not verified |
| 5 | Shows view content | Load | Blank black area for a few seconds, then rows fill in | not recorded | Not verified |
| 6 | Pop-up, loader, video autoplay | Load | None | none | Absent |

## Responsive
Desktop observed. Under 800px the pricing columns stack, card rows scroll horizontally, footer becomes two columns.

## What Does Not Exist
No cookie banner, pop-up, loader, FAQ answers, trailers or video.

## Build
One self-contained `index.html`, inline CSS/JS, hash route for `#/shows`, CSS-gradient posters, generic fonts, `prefers-reduced-motion` respected.

## Verify
Every price string exact; both views render; footer and FAQ complete; no external resource.
