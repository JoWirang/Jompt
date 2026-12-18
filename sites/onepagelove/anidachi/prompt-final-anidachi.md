# Beacon Labs 48 — Pixel Pet Device Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds playful hardware product landing pages with patterned hero backgrounds and marquee motion.

## Goal
Build a 1:1 replica of the Beacon Labs 48 homepage (fictional, https://beaconlabs48.example; tab title "Beacon Labs 48"): a pocket-sized, shapeshifting pixel pet device. One `index.html`, home page only. Sub-pages are a plain white 404: "404 | This page could not be found."

## Rules
- Headings verbatim (including "Get an Beacon Labs 48"); body copy summarised, never invented. Testimonials show names only — quote text was not verified.
- Price shown as "$120 US dollar" with "Ships free worldwide".
- Colour in words: bright blue first viewport patterned with large pale-blue repeated "Beacon Labs 48" lettering, white wordmark top left, white "waitlist" pill top right; content below on white. Pixel-style display face for headings, rounded sans for body; generic stacks only.
- The video player is a labelled panel with a "play" button that does nothing; no `<video>`, no iframe, no external resources.
- Support `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Beacon Labs 48, consumer device, OnePageLove gallery. Contact only "hello@beaconlabs48.example".

## §2 First viewport
Blue pattern, wordmark "Beacon Labs 48", pill "waitlist". No heading here.

## §3 Intro (white)
H1 "Beacon Labs 48 is a shapeshifting pixel pet." Buttons "Join the waitlist", "Pre-order now".

## §4 Features
H2 "Shapeshifter" + H3 "From cat to ... anything"; H2 "Travel-sized" + H3 "Your day, decoded"; H2 "He's got games" + H3 "Pet the future"; H2 "Independent" + H3 "No ads. No subscriptions. No nonsense." Summary: a pixel pet that changes shape, fits in a pocket, follows the owner's day, plays games, has its own personality, with no ads or subscriptions.

## §5 Product
H2 "The Beacon Labs 48 device", "$120 US dollar", "Ships free worldwide", H3 "Get an Beacon Labs 48", "Pre-order now".

## §6 Video panel
Labelled player "Beacon Labs 48" with "play"; never plays.

## §7 Testimonials
H2 "Don't take our word for it": Mara, Leo, Aisha (names only, note "quote text not verified").

## §8 Footer
H3 "Say hi!" + "Say hi" + "hello@beaconlabs48.example"; H3 "Follow Beacon Labs 48": X, Instagram, VideoHub, ShortClips; "Privacy Policy", "Terms of Service". No address or phone.

## §8A Motion Table
| # | Motion | Timing | Status |
|---|---|---|---|
| 1 | Slide-across marquee (pattern and screen strip) | 30s linear infinite | Verified (CSS) |
| 2 | Media shake | 0.3s ease-in-out | Verified (CSS) |
| 3 | Media spinner fade | 1s linear infinite | Verified (CSS) |
| 4 | Common transition | 0.15s ease-out | Verified (CSS) |
| 5 | Motion observed in browser | none observed | Verified |

## Responsive
Breakpoints not recorded; stack features and product into one column under 760px.

## What Does Not Exist
No address, phone, quotes, playing video, loader or cookie banner.

## Build
One self-contained `index.html`, inline CSS and JS; respects reduced motion (one rule in source).

## Verify
H1 and all headings verbatim; price as specified; marquee 30s linear; reduced motion stops it.
