# Velora One — Store Unavailable Error Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who reproduces hosted-platform system pages exactly, including error states, without inventing the missing store.

## Goal
Build a 1:1 replica of what the Velora One storefront actually served when observed: the hosting platform's dark "store unavailable" page. The hosting platform is the fictional "Cartwright Cloud". One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`). The real store content could not be observed, so do not invent products, prices, navigation or a footer.

## Rules
- Colours (visual estimates; terminal inspection was blocked): very dark green-black background `#0B1A14`, white text `#FFFFFF`, muted grey-green `#9DB2A8` for small copy, thin light border `#2E4A3E` around the owner box. The contact variant uses a light background `#F4F6F5` with dark text `#1F2A25`.
- Type: one neutral sans stack; large bold centred H1, small body copy. Generic stacks only.
- The page fits one viewport; scrolling changes nothing. Fully static: no animation.
- No cookie banner, modal, pop-up, sign-in wall or bot check.
- Respect `prefers-reduced-motion` (nothing moves anyway).

---

# Replica Specification

## §1 Identity
Store "Velora One" (not visible on the page). Tab title "Store unavailable". All six observed addresses (/, /pricing, /about, /blog, /careers) served the same page; /contact served a different light template with tab title "Something went wrong.".

## §2 Top
Centred at the top: "← Cartwright Cloud" (link back to the platform).

## §3 Main Message
Centred H1 in large white type: "This store is currently unavailable." Below it an underlined link "Start a free trial".

## §4 Owner Box
A bordered box near the bottom with H2 "Are you the store owner?" and two short lines: "If you're having trouble logging in, use the forgot your store feature." / "If you want to reactivate your store, contact Cartwright Cloud support." where "Cartwright Cloud support" is a link.

## §5 Contact Variant (reference)
Light background, a hanging sign illustration reading "WE'LL BE Back SOON!", no H1, an H3 "veloraone.example is currently unavailable." and copy asking visitors to try again in a few minutes and owners to check their internet connection and reload. Build it as a second view toggled by the hash `#contact`.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Duration / easing |
|---|---|---|---|---|
| 1 | Error page | — | Static, no motion (verified) | — |
| 2 | Scroll | Scroll | No change; single viewport | — |
| 3 | Reload | Reload | Same page | — |

## Responsive
Centred single column at every width; H1 scales with `clamp()`; the owner box keeps a max width of about 560px.

## What Does Not Exist
No products, prices, testimonials, navigation, footer, contact details, video, iframe, images, cookie banner or animation.

## Build
One `index.html`; a tiny script switches to the light contact variant when the hash is `#contact`.

## Verify
- H1 "This store is currently unavailable." and H2 "Are you the store owner?" are the only headings on the main view.
- The contact view has no H1 and shows "WE'LL BE Back SOON!".
- No external requests or media tags.
