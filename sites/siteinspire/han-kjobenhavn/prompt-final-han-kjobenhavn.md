# Alder Systems 374 — Fashion Storefront, Terminal Style (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds sparse, terminal-styled fashion storefronts: mostly white space, a narrow left-aligned column of blue monospace text, ASCII-art wordmark, framed boxes.

## Goal
Build a 1:1 replica of the Alder Systems 374 storefront (fictional apparel label, aldersystems374.example) as one `index.html`: the home page plus one shared 404 view for `/pricing`, `/about`, `/blog`, `/contact`, `/careers` (hash routes `#/pricing` etc.). Source observed visually in a browser on 28 Nov 2026; terminal inspection was blocked by a bot-protection challenge page, so no CSS values, font names or timings are known.

## Rules
- Use only text from the observation report; add no copy of your own. Short strings (headings, buttons, prices, names) verbatim; long paragraphs summarised.
- The page is mostly empty white space: about 250px of blank white at the top, then a narrow column of blue monospace text, left aligned.
- The header/nav and the "AlderAmp" player exist in the page code but were never visible in any screenshot: build them, mark each with a note panel saying "present in code, not visible".
- The cookie notice is a framed box IN THE PAGE FLOW below the hero, not a fixed overlay. It reappears after a reload (no persistence). "ACCEPT ALL" is filled blue.
- The home page has NO footer at all. No email, address, phone number or testimonials.
- No motion was observed anywhere. Product images are drawn as CSS gradients (no `<img>`, no `<video>`, no iframe). Generic monospace stack. Support `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Fictional apparel label "Alder Systems 374", collaboration line with the fictional sports brand "Kestrel". Visual: white background, blue monospace text (#1d3bff-like), thin blue frames. Tab title on the home page: "Alder Systems 374".

## §2 Header / Nav (present in code, not visible)
Labels: "MEN", "WOMEN", "WISHLIST", "SIGN IN", "CART (items: 0)". Note panel: present in code, not visible in screenshots.

## §3 Hero — ASCII wordmark (H1)
The H1 is an ASCII-art wordmark with no readable heading text. Visible lines inside it: "ALDER SYSTEMS 374", "SKIN IN THE GAME!", "INITIALIZING MAINFRAME V_5_2026". Build the H1 as the ASCII art containing these lines, plus a note panel.

Boot/status lines, verbatim:
- "> KERNEL.......... OK"
- "> STOREFRONT SYNC.... PRODUCTS / CATEGORIES OK"
- "> CAMPAIGN MODULE.... PUBLISHED"
- "> GDPR CONSENT....... AWAITING USER"

## §4 Cookie notice (in flow)
Framed box below the hero. Heading "🍪 WE NEED YOUR ACCEPT"; body summarised: the shop uses cookies for essential functions, statistics and marketing, and asks for consent. Buttons "DECLINE", "SETTINGS", "ACCEPT ALL" (filled blue). Nothing was clicked during observation.

## §5 AlderAmp player (present in code, not visible)
H2 "AlderAmp", H3 "PLAYLIST", H3 "EQUALIZER". Labels: "NOW PLAYING", "STOPPED", "VOLUME", "ALDER SYSTEMS 374 RADIO", "ALDER SYSTEMS 374 RADIO — LIVE FROM THE MAINFRAME". Tracks: "TRACK 1: ALDER SYSTEMS 374 RUNNING MIX", "TRACK 2: NORHAVN NIGHT DRIVE", "TRACK 3: MAINFRAME AMBIENCE", "TRACK 4: SKIN IN THE GAME". Note panel: not visible.

## §6 Latest Products
H2 "LATEST PRODUCTS". Four products:
- "Alder Systems 374 x Kestrel Cap Yellow" — $30
- "Alder Systems 374 x Kestrel Gilet Black" — $175
- "Alder Systems 374 x Kestrel Shorts Black" — $130
- "Alder Systems 374 x Kestrel Socks Yellow" — $35

## §7 Image tiles
Three large image tiles: "ALDER SYSTEMS 374 RUNNING IN NORHAVN", "THE NEW COLLECTION AW25", "THE ALDER SYSTEMS 374 WORLD". Then white space; the page ends (no footer).

## §8 404 view
`/pricing`, `/about`, `/blog`, `/contact`, `/careers` share one plain white 404: a framed box with H1 "Oops", H2 "404", intro line "/pricing not found" (path varies). No nav, footer, images, cookie notice. Large empty white space below. Empty tab title.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Videos | 0 on all pages (observed) | not recorded | Verified |
| 2 | Images | 7 decoded on home (observed) | not recorded | Verified |
| 3 | 2–3 product images pending during sampling, then decoded | observed | not recorded | Verified |
| 4 | CSS animations | NOT OBSERVED (terminal blocked) | not recorded | Unverified |
| 5 | CSS transitions | NOT OBSERVED (terminal blocked) | not recorded | Unverified |
| 6 | Motion on any page | none observed | — | Verified |

## Responsive
Only desktop observed. Keep the narrow column (max ~640px) at all widths; product grid becomes one column under 600px.

## What Does Not Exist
Footer, email, address, phone, testimonials, real pricing/about/blog/contact/careers content, loaders, observed animation.

## Build
One `index.html`, inline CSS/JS, hash routing for the 404 view, gradient placeholders for images, no external requests.

## Verify
- ~250px blank top, blue monospace column, ASCII H1 with the three lines.
- Cookie box is in flow and returns on reload; ACCEPT ALL filled blue.
- Nav and AlderAmp carry "present in code, not visible" notes.
- No footer; each 404 path shows "Oops" / "404" / "/<path> not found".
