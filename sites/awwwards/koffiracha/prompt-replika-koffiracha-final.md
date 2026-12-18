# Morrow Objects Group — Coffee Hot Sauce Catalogue (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds loud food-brand sites: giant stacked capitals, scrolling marquees, a tilted bottle and playful scroll-driven sections.

## Goal
Rebuild the site of Morrow Objects Group, a fictional coffee-infused hot sauce maker in the fictional city of Caldermouth (morrowobjectsgroup.example), as one `index.html`: home, `#/chilli-flame`, `#/chilli-fire`, `#/privacy`, `#/terms`.

## Rules
- Copy text verbatim; keep prices in £ and do not write currency codes.
- No cart, buy button, navigation bar, menu, search, newsletter or popup.
- Bottle renders, food photos and canvas scribbles are labelled placeholders.
- FAQ answers were not recorded: questions only. Only three of eight quotes are known.
- Keep the 2025 footer year on Chilli Flame and the unfilled policy placeholders.
- The cookie banner stays on every page until a button is pressed.
- Use a generic bold grotesque and condensed stack.

---

# Replica Specification

## §1 Colours
White, ink #111111, lime #C8F04A, coral #FF6B5E, light grey #F5F5F5.

## §2 Home, in order
1. Marquee (links out): "BUY AT Morrow Objects Group ONLINE & INSTORE".
2. Giant "SPICY / TANGY / SWEET" beside a diagonal bottle labelled "Morrow Objects Group HOT SAUCE", "ESTD 2022", "CHILLI FLAME COFFEE INFUSED", with lime and coral scribbles.
3. Marquee: "Lightly caffeinated / Plant based ingredients / No artificial flavours / Sustainably sourced / Made with speciality coffee".
4. Quotes: Ledger UK — "Morrow Objects Group is one of the city's premier coffee roasters.....their Morrow Objects Group hot sauce..will make you forget all about the sriracha it pays homage to"; Anan Prasertsak — "Morrow Objects Group Chilli Fire is like a kick to the balls before a warm hug."; Bo Zuma — "This is just devilish. I'm going in again. Bro. It's fucking great."
5. "POUR POUR POUR POUR POUR POUR POUR POUR".
6. "CHILLI FLAME", "£9.00", "VAT Included", "EXPLORE CHILLI FLAME".
7. Horizontal scroll story "WHEN COFFEE SUPER-LIKED CHILLI": "Inspired by our love for sriracha 🌶️ and our deep roots in speciality coffee ☕..."
8. "HOT COUPLE HOTTER SAUCE".
9. "CHILLI FIRE", "£12.00", "VAT Included", "EXPLORE CHILLI FIRE".
10. "SAUCY ERA" gallery whose cards appear mid-scroll.
11. "#POURPOURPOUR" with Instagram and TikTok.
12. Footer: giant "Morrow Objects Group", "Our mission is simple, to bring great tasting sauce to the world. Backed by the best in the business and using ethically sourced ingredients, we're making the world tastier, one pour at a time.", icon links (Instagram, TikTok, form, brand guidelines, cookie preview), "Privacy Policy", "Terms of Service", "SAUCY@..." (cut off), "© 2026 Morrow Objects Group".

## §3 Product pages
Flame: heat 1 of 4, "£9.00", "VAT Included", "A mild hot sauce made from fruity single-origin coffee and ripe chilli peppers that blend into a tangy, creamy, spicy burst of flavour. Fire up eggs, burgers, avocado toasts—anything to perfection.", nutrition per 100g "873 kJ / 212 kcal, fat 21.4g, carbs 3.8g, protein 0.6g, salt 3.2g, caffeine 0.038g", "We'll get you sauced up in 24 to 48 hrs throughout most of the UK.", footer "© 2025 Morrow Objects Group CONDIMENTS T/A Morrow Objects Group | 48 LANTERN ROAD, OLDGATE, CALDERMOUTH, CM1 0AA".
Fire: heat 3 of 4, "£12.00", "A hotter hot sauce made from fruity single-origin coffee and Scotch Bonnet peppers that blend into a tangy, creamy, spicy bomb of flavour.", "MADE 4 U" strip (eight "#" links, e.g. "1 Hour SPAGHETTI BOLOGNESE", "20 Minutes BACON “N” EGG SANDO"), nutrition "959 kJ / 231 kcal, fat 19.5g, carbs 12.4g, protein 1.2g, salt 3.2g, caffeine 0.038g", "Scoville Scale", "Read more", footer "© 2026 Morrow Objects Group".
Both: ten accordions "WHAT'S IN THE SAUCE?", "IS IT GOOD FOR ME?", "WHAT MAKES YOUR COFFEE SPECIAL?", "HOW HOT IS IT?", "HOW SWEET IS IT?", "WHAT IF I DON'T LIKE IT?", "IS IT GLUTEN FREE & VEGAN?", "DOES IT NEED TO BE REFRIGERATED?", "DOES IT COME IN A BOX?", "HOW LONG DOES SHIPPING TAKE?".

## §4 Policies
"PRIVACY POLICY": template body with "[ADD ANY OTHER VENDORS WITH WHOM YOU SHARE THIS INFORMATION]", "[INSERT AGE]", "Last updated:[Date]"; "hello@morrowobjectsgroup.example", "Morrow Objects Group Condiments, 48 Lantern Road, Caldermouth CM1 0AA, United Kingdom".
"TERMS OF SERVICE": sections 1–20 with "[INSERT TRADING NAME]", "[INSERT BUSINESS ADDRESS]", "[INSERT BUSINESS REGISTRATION NUMBER]", "[INSERT VAT NUMBER]", "[LINK TO REFUND POLICY]"; "hello@morrowobjectsgroup.example".

## §5 Cookie banner
"We respect your privacy!" / "By clicking “Accept all”, you agree that our website can store cookies on your device and disclose information in accordance with our Cookie Policy." / "MANAGE PREFERENCES", "ACCEPT REQUIRED ONLY", "ACCEPT ALL" (lime).

## §8A Motion Table
| # | Motion | Trigger | Values | Status |
|---|---|---|---|---|
| 1 | Two marquees | time | not recorded | verified |
| 2 | Story slides horizontally | scroll | scroll-driven | verified |
| 3 | Gallery cards appear | scroll | — | verified |
| 4 | Colour hovers | hover | .1–.3s | measured |

## Responsive
Breakpoints 479, 767, 991px: the bottle moves under the headline; story cards narrow.

## What Does Not Exist
Loader, video, navigation, cart, About/Contact page, popup, newsletter.

## Build
One `index.html`, inline CSS/JS, hash views, labelled placeholders. Reduced motion: static marquees and a vertical story.

## Verify
- Both product pages show their heat level, price and nutrition; there is no purchase control.
