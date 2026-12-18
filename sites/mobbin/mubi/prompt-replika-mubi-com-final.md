# Sightline One — curated cinema streaming homepage + magazine page (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding a curated film-streaming website as a faithful static replica from browser observation (desktop, observed 28–29 Nov 2026, two identical loads).

## Goal
Build one self-contained index.html with two views: the Sightline One homepage, and a second view for the "Afterimage Magazine" page opened by "SEE THE NEW ISSUE" (hero only). All UI text must be used verbatim, in English. Text cut off at the screenshot edge is marked [cut] here and must stay cut at the same word — never complete it.

## Rules
- Text comes only from screenshots, verbatim. Do not invent copy.
- Colours (described, no measured hex values exist): white header with black text and a black "Sightline One" wordmark with a dotted box; dark photo hero with a large bold pale-grey heading; white content sections with bold black headings; red offer buttons; pink and green magazine images.
- Fonts: bold sans-serif headings and body; use a generic stack (Helvetica, Arial, sans-serif). No font name was recorded.
- No images, video, audio, iframes or external resources. Replace every photo, poster, device outline, magazine image and the QR code with a labelled placeholder box such as "[IMAGE — film poster]".
- Never build the cookie strip (its text is listed in §12 only). It covered the lower footer links, so those links are not quoted and not built.
- Build the region version as observed: the requested /en/us address redirected to /en/sa, so prices are "SAR 38.99 / MONTH".
- Build only the hero of the second page; nothing below it was observed.
- "LOG IN", "Menu", offer buttons, "EXPLORE FILMS", "JOIN US", "SUBSCRIBE NOW", "Visit our FAQ" and "Terms of Service" get `data-dead` and do nothing. "SEE THE NEW ISSUE" switches to the magazine view; add a "← Back to homepage" link there.
- Header is sticky. No other motion was observed: build none, mark all §8A rows unverified, and include a prefers-reduced-motion rule.
- There are no stand-ins on this site; do not claim any.

---

# Replica Specification

## §1 Identity
- Site: Sightline One (sightlineone.example), a curated cinema streaming service. Language: English (Saudi version). Observation: full homepage + second page hero.

## §2 Page order
- Header — hero + two offer cards — "ANY FILM. ANY SCREEN. ANY TIME. ANY WHERE." — "EVERYWHERE'S BEST CINEMA." — "NOW SHOWING" — "AFTERIMAGE MAGAZINE" — "WATCH AND DISCOVER THE BEST CINEMA ON Sightline One." — "WHAT PEOPLE SAY" — upper footer — (cookie strip, not built).

## §3 Header
- One row: logo left "Sightline One" (dotted box), "NOW SHOWING", search icon, "LOG IN", "Menu".

## §4 Hero
- Full width dark photo, heading "WATCH GREAT CINEMA" (no other hero heading line visible).
- Offer card 1: "Get 30 days free." / "SAR 38.99 / MONTH" / "After 30 days, SAR 38.99 per month, cancel anytime" / button "REDEEM OFFER".
- Offer card 2: "7 DAYS FREE" / "SAR 38.99 / MONTH" / "After 7 days, SAR 38.99 per month, cancel anytime" / button "START 7 DAYS FREE".

## §5 Devices
- "ANY FILM. ANY SCREEN. ANY TIME. ANY WHERE." with outlines of a television, laptop, tablet and phone (placeholders).

## §6 White section
- "Sightline One" / "EVERYWHERE'S BEST CINEMA." / "CURATED BY FILM LOVERS. BY HAND." / "FROM THE GREATEST EVER DIRECTORS, TO THE GREATEST NEW DIRECTORS. FROM VOICES & VISIONARIES ALL OVER THE GLOBE."

## §7 Now Showing
- "NOW SHOWING" / "The greatest directors, the best new films, hand-picked, every day."
- Film cards in a horizontal row (poster placeholder, title, director): "The Quiet Courier" / "Tomás Arvelo"; "It Was Only a Detour" / "Darius Kavehi"; "Hollowmere" / "Nikos Varelas"; "Qantara" / "Iker Montalvo"; "Sound of Drifting" / "Greta Wendland"; "Lueur, le cinéma" / "Lucien Marchal"; "The Son and the Tide" / "Isola Nera".

## §8 Afterimage Magazine
- "AFTERIMAGE MAGAZINE" / "SMOKE AND MIRRORS" / "And now, for our next trick! Issue 9 of Afterimage invites readers to journey through the intertwined histories of magic and cinema, uncovering screen [cut]" / "Hexbound" / "and" / "Clockwork Boy" / "break down how witchcraft, Hoodoo, and performance magic is represented onscreen. And a panel of dyn [cut]" / "Marquee Girls" / "to" / "The Prairie Sawmill Massacre" / "—can open up valuable explorations of gender, sexuality, and identity. Also on the bill: ethereal po [cut]" / link "SEE THE NEW ISSUE". Pink and green magazine image placeholder.

## §9 Watch and discover
- "WATCH AND DISCOVER THE BEST CINEMA ON Sightline One." / "Watch a new film every day, from everywhere in the world." / "Explore our wide selection of films to find your next obsession. Whether you're looking for thrillers, dramas, comedies, sci-fi, horror, or something else entirely, we've got you covered." / buttons "EXPLORE FILMS" and "JOIN US".

## §10 What people say
- "WHAT PEOPLE SAY" / "Sightline One does a really good job of curating cinema for people who are maybe not yet into it but want to see some great films. It has the right amount of curation to get you into it. —THE LANTERN".

## §11 Upper footer
- "Download the Sightline One app to stream the best cinema on the go" / "Scan to get the app" (QR placeholder) / "Visit our FAQ" / "Terms of Service".

## §12 Second page (magazine), hero only
- Page title "Afterimage Magazine | Sightline One". Over an open-magazine photo: large white "AFTERIMAGE" / "Get two issues of AFTERIMAGE magazine." / "Shipping included, wherever you are." / "Just $40 for two issues annually." / red button "SUBSCRIBE NOW".

## §13 Not replicated
- Cookie strip (never built; verbatim text): "We value your privacy" / "We use cookies to enhance your browsing experience, serve personalised ads or content, and analyse our traffic. By clicking "Accept All", you consent to our use of cookies." / "Customise" / "Reject All" / "Accept All".
- Lower footer links (covered by the cookie strip). Second page content below the hero. No other pop-ups or modals were seen.

## §8A Motion Table

| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Hero image and heading: none seen, identical in both loads | page load / reload | Unverified | not recorded |
| 2 | Homepage sections appeared instantly as they entered the viewport, no fade caught | scroll | Unverified | not recorded |
| 3 | "SEE THE NEW ISSUE" link: no movement, no visible colour change | hover | Unverified | not recorded |
| 4 | "SUBSCRIBE NOW" button: no movement, stayed red (hovered twice) | hover | Unverified | not recorded |
| 5 | Top header stayed at the top while scrolling (sticky, not counted as verified motion) | scroll | Unverified | not recorded |

Verified: 0. Unverified: 5.

## Notes
- Terminal inspection was blocked (HTTP 405, a cloud WAF CAPTCHA challenge page, 2,127 B); no bypass was attempted, so no CSS values, fonts or hex colours were measured and no §8A row is filled.
- The /en/us → /en/sa redirect came from the browser only and was not reproduced in the terminal.

## Responsive
- Only desktop width was checked; other sizes are not verified. Let sections stack and the film row scroll or wrap on narrow screens without breaking the layout.
