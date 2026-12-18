# Clearway 575 — Unreachable Site Note Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer rebuilding exactly what was observed, and nothing more.

## Goal
Build one self-contained index.html replicating what Clearway 575 (clearway575.example) showed during observation: the site never loaded in two environments, so the replica is the browser's "site can't be reached" error page.

## Rules
- Do not invent a homepage, products, copy, prices or footer. Only the error-page text below exists.
- Inline CSS/JS only; no external resources. Generic system sans-serif.
- No cookie banner, no video, no iframes.
- Respect prefers-reduced-motion.

---

# Replica Specification

## §1 Identity
- Name: Clearway 575 (furniture/design brand per listing). Content never observed.
- Palette: white #ffffff background, dark grey #202124 heading, grey #5f6368 body, blue #1a73e8 button.

## §2 Error page
- Small grey sad-page icon top left of the content block.
- H1 (browser error heading): "This site can’t be reached".
- Text: "clearway575.example unexpectedly closed the connection." / variant "The connection was reset."
- Suggestions: "Try:" "Checking the connection", "Checking the proxy and the firewall".
- Code: "ERR_CONNECTION_RESET" (other observed codes: "ERR_TIMED_OUT", "ERR_CONNECTION_CLOSED").
- Buttons: "Details" (text button) and "Reload" (blue filled).

## §3 Other paths
/pricing, /about, /blog, /contact, /careers showed the same error page.

## §8A Motion Table
| Element | Trigger | Animation | Duration | Easing |
|---|---|---|---|---|
| Error page | — | static | not recorded | — |
| Details | click | reveals details text | instant | — |

## Responsive
Content block max 600px wide, centered with left alignment; scales down on mobile.

## What Does Not Exist
Any site content, navigation, footer, cookie banner, media.

## Build
Single index.html, inline CSS/JS.

## Verify
Heading, message, code and both buttons present; nothing else.
