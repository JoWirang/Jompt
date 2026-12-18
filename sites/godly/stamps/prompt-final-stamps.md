# Dispatch Press One — Online Postage & Shipping Service (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds conversion-focused SaaS marketing sites for small-business services: sticky white header, navy headlines, purple pill CTAs, logo strips, carousels, FAQ accordions, pricing cards and dense navy footers.

## Goal
Build a 1:1 replica of dispatchpressone.example (https://dispatchpressone.example), an online postage and shipping-label service ("Dispatch Press One" is the product word for postage stamps). One `index.html` with hash views: home `#/`, pricing `#/pricing`, offer page `#/about` (the source redirects About to a video-viewer offer page), articles `#/blog`, 404 `#/contact`, and the parent group's careers page `#/careers`. Observed 28 Nov 2026.

## Rules
- Copy text verbatim; truncated copy ends with "…" and is never completed. Keep inconsistencies: 87% on home vs 90% on pricing; "$50 in Additional Free Postage" vs "$40 FREE postage" in its body.
- Do not invent prices, stats, testimonials or pages beyond this spec. Photos are labelled CSS placeholders; no `<video>` or `<img>`.
- A "We Use Cookies" card is fixed bottom-right on every dispatchpressone view except careers (it exists in the source). Its buttons close it for the session.
- Dropdowns, carousel arrows, FAQ toggles and CTAs were not used during observation: carousel arrows and CTAs are inert; FAQ toggles may open (answers are summaries only where noted).
- Generic sans stack; navy #1b1145 headings, purple #5c50ff CTA, blue #2563eb badges, pale lime accent #d0f49a.

---

# Replica Specification

## §1 Identity
dispatchpressone.example, English. Home tab: "Buy Postage Online, Print NatPost Dispatch Press One and Shipping Labels - dispatchpressone.example".

## §2 Header (sticky, white)
Red square logo + "dispatchpressone.example®"; "Mail and Ship", "Business Solutions", "Resources", "Compare Rates & Plans"; "Login"; purple pill "Get Started". No announcement bar. On the 404 view: no "Login" and a red "Get Started". Careers uses the group header ("About Us", "Brands", "News", "Company", "Careers").

## §3 Hero
H1 "Mail and ship, when you want, how you want". "Send from your computer or phone 24/7. No long lines, no low supplies— open any time. Print postage on-demand and get up to 87% off NatPost® and ParcelOne® rates." Purple "Get Started". Rating "4.4" with "SoftRate" and stars (label "dispatchpressone.example SoftRate rating at 4.4 out of 5 stars"). Right: person at a desk with printer, parcels and envelopes; blue badge "UP TO 87% OFF RETAIL PRICES*".

## §4 Press strip
"SAVING CUSTOMERS TIME AND MONEY EVERY DAY": The Market Street Ledger, Fortunes Weekly, Reader's Daily, Newsday Review, The Penny Saver.

## §5 Send it all
H2 "Send it all, the simple way" — "Mail and ship court orders, contracts, letters, and more—no handwriting or hassle required." — link "Start Sending with Your Risk-Free 30-Day Trial". Cards: "Letters and postcards" — "Easily print First Class Mail® postage on an envelope or attach a NetMark."; "Certified Mail® and Registered Mail®" — "Print labels to send sensitive documents and request Electronic Return Receipts, hassle-free."; "Large envelopes" — "Get discounted rates for carriers like NatPost®, ParcelOne®, DLX, and more."; "Packages and boxes" — "Instantly print shipping labels and schedule package pickups from NatPost and ParcelOne—free of cost."

## §6 Trial steps
H2 "How your risk-free 30-day trial works" — "Set up your account and start printing postage and shipping labels with ease." Steps: "Create an account in just a few clicks" — "Subscribe today to mail and ship from your phone or desktop, 24/7." — "Start Sending"; "Get free supplies, delivered to your doorstep" — "Your welcome kit comes with a free scale and supplies for you to use right away." — "Get the Welcome Kit" (image "Free dispatchpressone.example Welcome Kit"); "Start sending and saving, risk-free." — "Print Dispatch Press One, Certified Mail®, shipping labels, and schedule free pickups instantly. Not a fit? You…" — "Start Saving".

## §7 Quote
"“It’s like having a post office on your desk.”" — "— Gale Parrish, Billing Specialist, Veridia Services".

## §8 Take control
H2 "Take control of your mailing and shipping" with a large dashboard image, no paragraph.

## §9 Customer stories carousel
H2 "See why dispatchpressone.example is the leader in mailing and shipping"; "1 / 6"; "Previous slide" (disabled) / "Next slide". Slide 1 quote: "“I feel like I have an actual relationship with dispatchpressone.example. I know I can always get a response in 24…" with "Read Their Story". Stories: a healthcare network saving $300k; Bearpaw Billing; Wizcraft Accounting; Unity Federal Credit Union saving $200k; Lone Plains AgriLife; Premia Remote Services LLC (paralegal).

## §10 Great for
"dispatchpressone.example is great for:" — "Individuals" ("Print your own Dispatch Press One and ship from your PC or phone."); "Real Estate" ("Send eviction notices, lease renewals, and sensitive documents with Certified Mail."); "Financial Services" ("Manage mailing and shipping across branch locations with spend visibility."); "Law Firms" ("Dispatch court filings, client notices, and other legal documents promptly."); "Healthcare" ("Mail, ship, and track the delivery of confidential patient documentation."); "Insurance" ("Modernize how you send personalized quotes, policy info, and onboarding.").

## §11 Two months free
H2 "Get two months free" — "Are you a member of one of these professional organizations? In supporting small-business heroes, we…" — "Get Two Months Free". Two logo rows: Academy of Family Physicians, National Association of Insurance Financial Advisors, Financial Planning Association, Professional Asset Management, NFIG, National Association of Residential Property Managers, National Association of Tax Professionals, National Guild of Home Brokers, NSG, National Association of Professional Insurance Agents, Association of Legal Administrators, National Bar Guild, Accounting Educators Guild, PABSG.

## §12 Quote
"“I have a relationship with dispatchpressone.example. I always get a response in 24 hours. With others, I always f…" — "— Adela Huerta, Procurement Manager, Heartland Vision Partners".

## §13 FAQ (14 toggles)
"What is dispatchpressone.example"; "Who uses dispatchpressone.example"; "How does dispatchpressone.example work?"; "What is dispatchpressone.example used for?"; "Does dispatchpressone.example print shipping labels?"; "Does dispatchpressone.example provide tracking?"; "How can I print Certified Mail® on dispatchpressone.example?"; "Do dispatchpressone.example Dispatch Press One expire?"; "Does dispatchpressone.example have an app?"; "Does dispatchpressone.example work with Mac?"; "How much does dispatchpressone.example cost per month?" (answer begins "Plans start at just $14.99/month, with no long-term contracts or expensive equipment leases."); "Is dispatchpressone.example cheaper than NatPost?"; "Who owns dispatchpressone.example?" (part of Parcelcore); "How can I contact dispatchpressone.example?" ("Support for Consumers and Small Businesses: 555-010-0100 (Mon–Fri, 8am–8pm CT)", "Support for Multi-location Organizations: 555-010-0101 (Mon–Fri, 8am–8pm CT)", hello@dispatchpressone.example).

## §14 Closing CTA
"Try it 30 days risk-free. Cancel any time." — "Get up to 87% off postage, schedule free pickups, and print Dispatch Press One and labels 24/7." — "Get Started".

## §15 Footer (navy, white semicircle row on top edge)
White logo, socials Facebook, X (Twitter), LinkedIn, Instagram, YouTube. "Mail & Ship": Download the App, Track Your Package, Compare Carrier Rates, Print Dispatch Press One Online, Print Unlimited Shipping Labels, Buy Supplies Online. "Business Solutions": Enterprise, Multi-Location Organizations, Small Business. "Resources": Shipping Partners, Affiliates, Blog, Categories. "Support": Contact Us, Help Center, FAQs, How To Videos, Developers, System Status, Careers, About Us, Site Map. Group logos: CrateStation, Globewide Express, dispatchpressone.example, Unisenders, GlobeTranzit, Packlinea, Metaparcel, GlobePosta, JEAN Logistics, BLZ. Legal: "CrateStation Global is an intelligent logistics platform. CrateStation Global — 2026 Parcelcore Inc. © All rights reserved"; Patents, Privacy, Terms, Do Not Sell My Personal Information, Limit The Use Of My Personal Information, Customize Cookie Settings. Fine print: "* Rates are limited to shipping from the continental U.S. only. These rates and discounts exclude shipment origins from Hawaii, Puerto Rico, and Alaska. Rates and any applicable discounts are subject to change at any time without noti…" and "† SwiftEx shipping discounts are off standard list rates and cannot be combined with other offers or discounts. Discounts are exclusive of any SwiftEx surcharges, premiums, minimums, accessorial charges or special handling fees. Eligible…"

## §16 Cookie card
"We Use Cookies" — "By clicking “Accept All,” you agree to the storing of cookies on your device to enhance site navigation, analyze usage, and assist in our marketing efforts." — "Accept All", "Customize Cookie Settings", "X" (Close).

## §17 Pricing view (tab "Pricing and Plans | dispatchpressone.example")
H1 "Save time on everything you send" — "Get up to 90%* off ParcelOne®, NatPost®, SwiftEx®, and more. Try it risk-free for 30 days."
- "Basic" "$14.99 /month" "Essential tools to handle daily mail with ease." "Get Started": 1 account user; Print up to 25 Dispatch Press One; Print up to 10 shipping labels; Schedule free pickups with ParcelOne, NatPost, and SwiftEx; Address verification and contact management; Only chatbot and help center support.
- "Professional" "MOST POPULAR" "$29.99 /month" "Built for busy offices that mail and ship every day." "Get Started": "Everything in Basic, plus:" 3 account users; Unlimited Dispatch Press One and shipping labels; Certified Mail®, Registered Mail® support; Multi-address batch printing; Tracking and notification emails; Access print history, reports and analytics; International shipping; Live chat and phone support; LedgerBooks Online® integration.
- "Multi-Location" "$49.99 /month" "Manage mailing across locations with full visibility." "Contact Us": "Everything in Professional, plus:" 10 users per location; 2 office locations included (option to add more); User roles and location permissions; Advanced reporting across locations; Dedicated enterprise account team.
- Comparison table header "Basic $14.99 /month", "Professional starts at $29.99 /month", "Multi-Location starts at $49.99 /month"; row groups "Sending and printing", "Carrier access and savings", "Workflow and efficiency tools", "Tracking and visibility", "Team and location management", "Support and account services", "Integrations". Then H2 "Everything you need to mail and ship—without leaving the office", H2 "Frequently asked questions", closing CTA.

## §18 Offer view (#/about, tab "Welcome to dispatchpressone.example YouTube Viewers - dispatchpressone.example")
H1 "Mail and ship for less… a lot less" — "See why nearly 1,000,000 businesses save time and money with dispatchpressone.example." — "Get Started" — red "* Pay only S&H." and "Offer Details". "Your dispatchpressone.example Offer": "FREE 5lb Digital Scale" (free 5 lb scale, $50 value, pay only about $9.99 S&H); "FREE Supplies Kit" (Welcome Kit with labels, $5 value); "$50 in Additional Free Postage" ("$10 in additional FREE postage every month for up to four months – that's a total of $40 FREE postage"); "Service Fee and Trial Details" ("If you stay with dispatchpressone.example past the trial period, you will be charged $14.99 per month, including the $14.99 fee for the first month. You can cancel any time…"). "How it Works": "Open a dispatchpressone.example Account", "Print Dispatch Press One, Labels, Certified Mail®", "Don't pay unless you stay". Closing CTA.

## §19 Articles view (#/blog, tab "Articles - dispatchpressone.example")
H1 "Blog" in a rounded pale grey banner. Cards with image, title, summary, "Read More": "New EU Deforestation Rules Hit Your International Shipments on December 30" — "From December 30, 2026, shipments of covered goods to or from the EU need a reference number or exemption code, or customs can hold them."; "How to Build a Client Communication Calendar for 2027" — "A simple quarter-by-quarter plan for the renewals, reminders, and check-ins your clients expect, built in about an hour."; "Client Holiday Cards: There's Still Time to Send Ones They'll Keep" — "Nine practical tips for sending client holiday cards that arrive on time and actually get read." Then "Load More" (inert) and closing CTA.

## §20 404 view (#/contact, tab "Page not found - dispatchpressone.example")
H1 "Oops, wrong delivery!" — "We couldn't find that page, but here are some helpful resources to get you back on track and to your next destination." H5 cards: "Office mailing" ("Make office life easier by skipping the lines to mail and ship on your own time."), "Shipping" ("Your on-demand, small business-certified solution for everything shipping."), "Multi-location" ("Save time and money with a unified way to manage mailing and shipping across locations."), each "Read More". Button "Back to dispatchpressone.example home".

## §21 Careers view (#/careers, tab "Careers - CrateStation Global")
Pale mint hero: H1 "Together, we can go anywhere" — "Join the pioneering team that's changed the shipping and logistics industry." — dark pill "See Parcelcore Openings", outline pill "See GWEX Group Openings" — "Job listings are currently maintained on both sites during our transition. We recommend browsing each to see all open roles." Image: four people at a desk with laptops. H2 "Connecting locally, growing globally" — "While technology can connect us from anywhere around the globe, we believe in the power of local connection. We've established CrateStation Global hubs & satellite offices for local teams to come together." Stats "3,500+ employees globally", "60+ locations around the world", "650+ franchisees and agents". No cookie card.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Duration / Easing | Status |
|---|---|---|---|---|---|
| 1 | Sticky header | Scroll | White header stays at the top | — | Verified |
| 2 | Fixed cookie card | Scroll | Card stays bottom-right | — | Verified |
| 3 | Customer story carousel | Click | Arrows not clicked, no auto-advance seen | not recorded | Not verified |
| 4 | Logo strips | Load | Duplicated logos suggest a marquee; no movement captured | 25s linear infinite (CSS) | Not verified |
| 5 | FAQ accordion | Click | Not opened | 300ms ease-out | Not verified |
| 6 | Section reveal | Scroll | None captured | 200ms ease | Not verified |
| 7 | Hover/focus transitions | Hover | Not tested | 100–500ms cubic-bezier(0.4,0,0.2,1) | Not verified |
| 8 | Loader, video | Load | Absent | — | Does not exist |

## Responsive
Only desktop observed; stack grids to one column under 900px.

## What Does Not Exist
No announcement bar, loader, video, chat or exit pop-up; no About Us history or contact form at those URLs.

## Build
Single `index.html`, inline CSS/JS, hash router setting the tab titles above. Honour `prefers-reduced-motion`.

## Verify
Every view reachable via its hash, copy verbatim, cookie card closable, no external requests.
