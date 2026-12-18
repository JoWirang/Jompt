# Arunika One — Kitchen Appliance E-Commerce (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds minimalist premium e-commerce storefronts exactly as observed, without adding products, prices, stats or testimonials.

## Goal
Build a 1:1 replica of the Arunika One homepage (arunikaone.example, Italian-locale English store), a fictional Nordic maker of stainless-steel sparkling water makers and coffee makers. One self-contained `index.html`, inline CSS and JS, no external assets, no `<video>` and no `<img>`.

## Rules
- Copy text and prices verbatim, in euros as shown ("€210" / "€158", "–25%"). Do not convert currency.
- Palette (visual estimates): white page, black announcement bar and footer, black-and-white header, orange accent only on the "Black Friday" link, red sale price and "-25%" badge.
- Lowercase wordmark "arunika one" centred in the header; regular body text; prices labelled "Regular price". Generic font stacks only.
- Product photos are labelled CSS panels (brushed-steel gradients, simple silhouettes).
- The source shows two open dialogs (country dialog centre, cookie "Privacy" dialog bottom left) with the page dimmed and blurred behind them. Build both; their buttons may dismiss them.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Arunika One — e-commerce store. Tab title "Arunika One Official Website | Arunika One". Three H1s on the page (hero, Black Friday, To-Go).

## §2 Announcement bar (black, sticky)
Link "Black Friday. Up to 25% off." beside "Free shipping above €60 | Free extended returns until January 31, 2027" (marquee, 50s linear loop).

## §3 Header (sticky)
Left: "Shop", "New Arrivals", "Black Friday" (orange). Centre: logo "arunika one". Right: "Ship to" showing "IT / EUR", "Search", "Account", "Cart" showing "0". A "Skip to content" link precedes the header.

## §4 Dialogs
Country dialog: "We don't ship to Qaristan" — "Please choose your country & preferred language below." — Country "Italia / Italy", Language "English" — buttons "Close" and "Confirm & Close". Cookie dialog "Privacy": "We use cookies and similar technologies to ensure our website and services function properly. These necessary cookies are set automatically." and "We also use cookies, device information, IP address, and personal data (e.g., email address) to:" with "Personalise your visit", "Enhance your website experience", "Show personalised ads", "Measure ad performance".

## §5 Hero
H1 "Premium Sparkling Water Makers & Coffee Makers" over a stainless-steel range on steel plinths (Coffee System, Coffee Grinder with beans, carbonator). No hero button.

## §6 Black Friday
H1 "Up to 25% off" — "Black Friday is here. Up to 25% off Arunika One Icons." — "Shop now".

## §7 Most popular (H3), each with "Add to cart"
- Carbonator 3 Steel — "–25%" — Regular price €210, €158
- Kettle Steel — Regular price €250, €209
- Coffee Maker Steel — Regular price €350, €298
- Purifier Large Starter Kit — "–25%" — Regular price €165, €123
Link "Load more (4/8)".

## §7B Category tiles and To-Go
Tiles "Arunika One Gift Shop" and "Coffee Machines" (H3, no copy). H1 "Sparkling or brewed. Wherever you go." — To-Go Bottle €45 (two listings, same name and price, different images) / To-Go Mug Large "Coming 3 December" €49 "Notify me" / To-Go Mug Medium "Coming 3 December" €45 "Notify me". "Load more (4/7)".

## §7C Our design philosophy (H4)
"Arunika One is a Nordic design company founded in 2013, specializing in premium kitchen appliances that seamlessly blend innovative technology with timeless, minimalist design. Our goal is to elevate everyday rituals and make them more enjoyable, one cup and one glass at a time."
"At the heart of our approach lies a deep understanding of everyday life. We observe how people go about their daily routines and design products that fit seamlessly into their lives — products that are intuitive, functional, and beautiful. We believe that the best design is not just about aesthetics, but about enhancing the everyday experience."
"With every new Arunika One project, we aim to bring meaning and beauty to mundane routines, gently transforming everyday moments into something worth savouring — from the first sip of coffee in the morning to the last glass of sparkling water at night."

## §7D Footer (black)
"You’ll only receive the essentials: product releases, exclusive promotions, and inspiring content. Stay in the loop with Arunika One." Email "Enter your email" + arrow button; "By signing up, you agree to Arunika One’s Privacy & Cookie Policy." Columns: Explore Arunika One (About us, Arunika One Blog, Careers, Press); Follow us (Instagram, Pinterest, TikTok, Facebook, LinkedIn); Support (Customer Support, Withdraw from contract/order, Benefit from the Arunika One Warranty, Spare Parts, Retailers); Information (Terms & Conditions, Terms of Withdrawal, Terms & Conditions Arunika One Warranty, Privacy & Cookie Policy, Legal Guarantee, Whistleblowing, Impressum). "Cookie settings", 16 payment marks (fictional), "Market" Italy/EUR, "Language code" English, "© 2026, Arunika One AB".

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Duration | Status |
|---|---|---|---|---|---|
| 1 | Sticky header + announcement marquee | scroll / continuous | Stay on top; bar text loops | header .5s ease; marquee 50s linear | Verified |
| 2 | Country dialog | load | Centred, page dimmed and blurred | transform .4s cubic-bezier(.37,0,0,1) | Verified |
| 3 | Cookie dialog | load | Bottom left | not timed | Verified |
| 4 | Button text hover | hover | Label slides to alternate copy | .7s cubic-bezier(.86,0,.07,1), 50ms delay | Not verified |
| 5 | Load more / Add to cart / Notify me / selectors | click | Not clicked | — | Not verified |

## Responsive
Not verified. Under 900px the product grid becomes two columns, the header keeps logo and cart, footer columns stack.

## What Does Not Exist
No loader, no hero button, no other popups, no email or phone in the footer, no stats, no testimonials, no live /pricing, /about or /careers pages.

## Build
One `index.html`; JS for dismissing dialogs (restoring focus and removing the blur) and the marquee pause under reduced motion.

## Verify
- Prices and "–25%" badges exact; three H1s present.
- Dialogs dim and blur the page until dismissed.
- No `<video>`, no `<img>`, no external requests.
