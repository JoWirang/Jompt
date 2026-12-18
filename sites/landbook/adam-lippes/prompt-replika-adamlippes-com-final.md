# Marlow Hale — Luxury Womenswear Store (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds restrained luxury fashion storefronts: cream backgrounds, serif wordmarks, full-bleed campaign photography and quiet product grids.

## Goal
Build a 1:1 replica of the Marlow Hale home page (fictional, https://marlowhale.example), a womenswear label, plus its About page as an in-page view. One `index.html`, English copy verbatim.

## Rules
- Copy text verbatim, including "All Rights Reserved©2026" (no space).
- Colours (visual estimates): warm cream #F6F2EA page, black #111111 text, black announcement bar with white text.
- Type in words: elegant serif for the wordmark and headings; small plain sans for navigation and labels. Generic font stacks only.
- All photos are labelled CSS placeholders. No `<video>`, no external resources.
- No cookie banner, no loader, no scroll reveals.

---

# Replica Specification

## §1 Identity
Marlow Hale, English, fashion e-commerce. Home + About.

## §2 Header
Announcement bar: "THE SEASONAL SALE IS HERE". Left nav: "New Arrivals", "Ready-to-Wear", "Featured", "Holiday Edit", "Handbags". Centred serif wordmark. Right: "SEARCH", account icon, bag icon, "Cart 0 items".
Hovering "Ready-to-Wear" opens a left-side panel: New Arrivals, Ready-to-Wear, Coats, Dresses, Jackets, Knitwear, Pants, Skirts, Shoes, Suiting, Tops, View All; the hero fades to a pale washed-out state behind it.

## §3 Home sections (in order)
1. Hero photo (model in a dark gold sheer top against a pale grey curtain): "The Winter Collection" — "Shop Now".
2. "The Holiday Edit" — "Shop Now".
3. "The Marlow Hale Bestsellers" — "Discover Bestsellers" — "SHOP ALL BEST SELLERS". Products: Wool Cashmere Turtleneck $1,295.00; Satin Crepe Long Sleeve Shirt $995.00; Cashmere Blend Coat $3,195.00; Satin Crepe Dress $1,495.00.
4. "The Resort 2027 Collection" — "Shop Now"; "The Fall 2026 Collection" — "Shop Now" (two-up).
5. "Marlow Hale X THE CITY MUSEUM" — "Shop the Collection".
6. "The Evening Edit" — "Shop Now"; "The Home Edit" — "Shop Now".
7. "OUR BOUTIQUES" — "Visit Us": Marlow Hale Harbor Avenue (New York, NY), Marlow Hale Bayview (Bayview, FL), Marlow Hale Dunecrest (Dunecrest, NY), Marlow Hale Parkside (Lakeview, TX) — "VISIT ALL BOUTIQUES".

## §4 Footer
"Receive Marlow Hale updates and special offers", field "email address", "Submit". Region "Exampleland | EXD". Links: About, Boutiques, Lookbook, Contact, Size Guide, Leather Care, Shipping & Returns, FAQ, Digital Certificate Activation, Terms of Use, Privacy Policy, Terms of Service, Careers, Instagram, Facebook, LinkedIn. "All Rights Reserved©2026".

## §5 About view
"The Marlow Hale Collection" followed by four paragraphs about the designer: refined, timeless designs inspired by art, architecture and interiors; a native of a small lakeside town who studied psychology at a state university, began at a heritage menswear house and in 1996 joined an established couture house as one of the youngest creative directors; launched a first label in 2004 and the current brand in 2014; four standalone stores, featured in leading fashion and news magazines.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing | Status |
|---|---|---|---|---|---|
| 1 | Ready-to-Wear panel + hero wash-out | Hover nav item | Panel opens, hero fades pale | 200ms ease | Verified |
| 2 | Hero image decode | Load | Cream until loaded (environment) | — | Not observed |
| 3 | "Shop Now" hover | Hover | No visible change | — | Not observed |
| 4 | Scroll reveal | Scroll | None seen | — | Not observed |
| 5 | Announcement bar | Load | Static | — | Not observed |

## Responsive
Desktop observed only. Below 760px: nav collapses to a row of wrapped links, product grid becomes two columns, two-up blocks stack.

## What Does Not Exist
No cookie banner, login or age gate, loader, marquee or counters.

## Build
Single self-contained `index.html`, inline CSS/JS, hash view `#/about`, `prefers-reduced-motion` removes the fade.

## Verify
Hover opens the panel and washes out the hero in 200ms; About view renders four paragraphs; no external requests.
