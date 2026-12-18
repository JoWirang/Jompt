# Bramble Labs One — Wood-Fire Chophouse Restaurant (1:1 Replica Prompt)

## Role
You are a senior front-end developer rebuilding a restaurant one-page site as a faithful, self-contained static replica.

## Goal
Recreate the Bramble Labs One homepage: plain dark-brown hero with badge and H1, values, shared-plates intro, testimonial names, offerings, an image-style menu board with plain-number prices, FAQ, location panel, newsletter and a footer that holds the only navigation.

## Rules
- One `index.html`, inline CSS and JS only; no external fonts, images, scripts, iframes or requests.
- Copy is verbatim. Prices are plain numbers with no currency symbol; steaks read "MP".
- No header or top navigation (navigation exists only in the footer). No motion beyond simple hover transitions.
- The map is a drawn placeholder panel, not an embed. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
- Name: Bramble Labs One — https://bramblelabsone.example
- Type: wood-fire chophouse restaurant homepage (English).
- Palette: dark brown, cream, rust accent.
- Type: display serif for headings, plain sans for body (generic stacks).

## §2 Hero
- Plain dark-brown block (the hero photo was not visible). Badge "Bramble Labs One", H1 "Bramble Labs One" (raw source H1 reads "Fire. Flavor. Local.").
- Buttons: "RESERVE A TABLE", "SEE THE MENU".

## §3 Simple ideas. Done right.
- Three H3: "Fresh, never frozen." / "Local when we can." / "Cooked over fire."

## §4 Built to be shared. Enjoyed often.
- Short intro about shared plates and regular visits.

## §5 In their words
- Names only: Rowan H., Jules H., Casey C. — each with "quote text not verified".

## §6 Something for everyone
- Dinner / Brunch / Special events.

## §7 Menu board
- Mains: 8 oz Filet MP / 12 oz Ribeye MP / 10 oz Sirloin MP / Pan-Fried Pork Chops 29 / Bramble Labs One Salmon 31 / Char Grilled Chx & Grits 21 / Bramble Labs One Veggie Platter 16 — "Sub chx for shrimp +3".
- Shareables: Pork Belly Bites 12 / Pimento Cheese Dip 9 / Daily Spud 12 / Fire Cracker Shrimp 16.
- Salads: Cobb Salad / House Salad / Spring Salad 10 — "ADD STEAK +8, CHICKEN +6, SHRIMP +6, OR SALMON +10".
- Handhelds: House Burger 16 / Southern Burger 17 / Hot Ember Chx Sammie 16 / Bramble Labs One Steak Hoagie 18 / Bramble Labs One Chx Hoagie 18 / Wicked Garden Burger 16.
- Sides: all 4. Kids: all 5.
- Button "DOWNLOAD FULL MENU (PDF)".
- H3 "Ridgeback Cattle Co." (beef partner, listing only).

## §8 Questions? / Find us / Newsletter
- H2 "Questions?" with a short FAQ (summarised answers).
- H2 "Find us" with a map panel.
- H2 "Get a little taste in your inbox." with an email field.

## §9 Footer
- Navigation, phone 555-017-3300, "88 Ember Lane, Suite A, Ashford Ridge", opening hours, "© 2025 Bramble Labs One. All rights reserved.", credit "Coral Fin Digital". No email.

## §10 Sub-pages (documented)
- /pricing, /about, /blog, /contact, /careers: plain 404 ("HTTP Status: 404 (not found)"), tab title "Not Found", no H1.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Hero | static | — | Verified |
| 2 | Button transitions | .15s | ease | Verified |
| 3 | General transitions | .3s | ease | Verified |
| 4 | Transform transitions | .6s | ease | Verified |
| 5 | Lightbox spinner | .8s | linear | Verified |
| 6 | Loader | none | — | Verified |

## Responsive
- Desktop observed. Menu columns stack below 760px.

## What Does Not Exist
- No header/top nav, no announcement bar, no loader, no video, no hero photo, no testimonial quotes, no footer email.

## Build
- Single `index.html` with every homepage section in order and a footer nav.

## Verify
- Prices match exactly with no currency symbols; no network requests; hover transitions only.
