# Ledgerly Press — Alternative Data Platform (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds clean B2B data-platform marketing sites exactly, without redesigning them.

## Goal
Build a 1:1 replica of the Ledgerly Press homepage (`https://ledgerlypress.example`), a fictional alternative-data platform that turns public web data into signals for investors and companies. One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`/`<audio>`).

## Rules
- Copy text verbatim, including cut-off sentences (stop at the cut point, do not complete them). Capitals are written literally.
- Keep numbers exactly: "450,000+", "3,458", "1,267", "567", "62.1Mb", "7%", "© Ledgerly Press Data 2026". Keep the contradictions (450,000+ companies vs per-dataset counts; stale 2020 items vs © 2026).
- Colours: white background, black headings, pale grey body text, bright blue `#0D5FF8` for logo, "REQUEST DEMO" and links; dark navy `#1A2230` text accents; pale blue-grey `#A8BFCE` / `#778FA9` details; light grey `#EAE9E9` cards; the isometric city is pale blue with small yellow, green and red details.
- Type: bold upright sans headings (42/48px), regular sans body (14–20px). Generic stacks only.
- No cookie banner, no login flow, no forms submitted. Carousel controls stay inert (slide change not observed). Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Name "Ledgerly Press", tab title "Ledgerly Press Data – Wield the web as data". Homepage fully public.

## §2 Header
Logo "Ledgerly Press" left; nav "Explore Datasets", "Investors", "Corporates", "Resources", "Company", "Login"; bright blue button "REQUEST DEMO" (white text). No visible hover change.

## §3 Hero
Heading "Wield the web as data to outsmart competitors". Subheading "Join the businesses who have begun to edge out competitors by scouring the web for “alternative” data." Link "REQUEST DEMO". Isometric pale-blue city illustration (simple placeholder blocks with yellow/green/red details: clouds, drones, a delivery car, stars, a location pin). Three notification bubbles pop in turn (popup 15s infinite, delays 0s/5s/10s):
- "🚗 3,458 cars sold at Autolot ($XCH:ALT) yesterday"
- "🔥 1,267 Bank employees laid off"
- "👟 567 New Skyhop ($XCH:SKH) sneaker reviews"

## §4 Highlights carousel
Heading "Highlights", "See what’s happening. Stay updated with us.", link "Sign up for newsletter" / "now!". One set of cards (the source clones it 3× for looping):
- "Ledgerly Press Data" — "2 years ago" — "Thank you to all that helped make Ledgerly Press Summer Party a huge success! Check out some of the photos from the event"
- "Whetargains by Ilsa Varnum and Pema Rook" — "The Daily Ledger worked with data-analysis firm Ledgerly Press, which tracked prices daily for each"
- "Quest for Alpha" — "Comic book" — "“2020, Manhattan, HFT firms have eroded all alpha from Market data. Amaya, God's Worker and Old Tita" — "Download PDF (62.1Mb)"
- "Ledgerly Press's Research Citations" — "Our data is used in a number of research reports from hundreds of notable companies around the world" — "Open Research Citations"
- "Our Threadly Mentions dataset is now live!" — "r/MarketDares", "r/Stocks"
- "ESG investors get their heads around social risks"
- "ESG Amplified" — "The COVID-19 pandemic has amplified the investment materiality of environmental, social and governan"
- "Quantamental Investing" — "Watch webinar"; Moderator "Mira Lansky", "Chief Growth Officer"; Speaker "Corin Bales", "Chief Data Officer", "@Halvane Asset Management L.P."
Buttons "‹" / "›" (inert).

## §5 Track / Allocate
"Track company activity like never before" — "Ledgerly Press datasets reveal strategic movements within companies. Track when companies are hiring or". Then "Anyone allocating capital can make better decisions with Ledgerly Press Data" — "Investors and analysts generate actionable insights by tracking corporate performance."

## §6 Software features
Heading "Utilize user-friendly software to quickly derive insights", link "REQUEST DEMO". Four features:
- "Make fast queries" — "You no longer have to rely on engineers to interact with data. Now you can build and share queries u"
- "Visualize data for quick insights" — "You’ll have access to pre-configured maps, charts, word clouds, and advanced visualizations to under"
- "Create alerts. Be the first to know" — "Scan data points across millions of companies and receive emails when relevant metrics cross critical"
- "Add widgets to your dashboards" — "Access existing maps, charts, word clouds, and other visualizations to understand your data quickly."
Alert cards (e.g. "CAMX: Chirper followers has increased by 7%") slide in and out in turn, one offset to the left.

## §7 Datasets
Heading "Explore datasets from 450,000+ companies", text "Ledgerly Press’s library features the longest history of alternative data available anywhere. Efficiently search datasets organized by a singular naming structure." Six cards: "Store Locations" — "Track store growth and overlay competitors and demographic data"; "Job Listings" — "Discover which companies are hiring on a daily basis"; "Product Pricing" — "Track online listed product pricing and promotional activity"; "Property Pricing" — "Track real estate pricing by individual property and city"; "Car Inventory" — "Track the individual cars sold by car dealers"; "Social App Active Users" — "Track user engagement for websites and mobile apps".

## §8 Testimonials
Heading "Product leaders agree Ledgerly Press Data is a critical resource". "Wes Pardell, Shopper Edge Research" — "The tools we use and the data we pull from Ledgerly Press help inform our equity research analysis so we" / "Ledgerly Press is a crucial thought partner to our business. They provide unique insights that help us un"; "Bennet Lowe, First Ridge Capital" (no quote recorded); "Nadia Brust, Sixth Arch" — "The Sixth Arch Digitally Enabled Retailer Map powered by Ledgerly Press...will be a game changer for cons".

## §9 Headlines
"Ledgerly Press Data is making headlines": "The Finance Weekly" — "“But for some money managers, the strong growth was not a surprise thanks to Ledgerly Press.”"; "Marketwire" — "“Enabling investors and businesses to utilize the web's data.”"; "Trade Insider" — "“Ledgerly Press sources and presents data that it collects across the Internet.”"; "The Daily Ledger" — "“The Daily Ledger worked with data-analysis firm Ledgerly Press, which tracked prices daily for eac".

## §10 Tour + Footer
"Ready for a personalized tour?" with "REQUEST DEMO" (looks almost empty in the source). Footer columns: Company (About, Events, Our Journey, Referral Program, Press, Ledgerly Press Spark, Careers); Investors (Quantamental Investors); Corporates (Corporate, HR Analytics); Resources (Research Citations, White Papers, Weekly Insights, Case Studies, Webinars, Tearsheets, Comic Book); Data (Explore Datasets, API Documentation, API Status, Product Manual, Release Notes). Socials "Facesheet", "Chirper", "Prolink". "© Ledgerly Press Data 2026", "Wield the web as data", "Contact", "Terms & Conditions", "Request Demo", "Login".

## §8A Motion Table
| # | Motion | Trigger | Status | Timing |
|---|---|---|---|---|
| 1 | Hero notification bubbles rotate | Autoplay | Verified | popup 15s infinite, delays 0/5/10s; small bubbles 5s |
| 2 | Alert cards slide in/out in turn | Scroll into section | Verified | not recorded |
| 3 | Highlights carousel change | prev/next | Not observed — keep still | — |
| 4 | Testimonial carousel change | — | Not observed — keep still | — |
| 5–6 | Hover on REQUEST DEMO / Explore Datasets | Hover | No visible change | — |
| 7 | Section fade on scroll | Scroll | Not measured — none | — |

## Responsive
Only desktop 1919×998 observed. Main breakpoint 899px: stack columns, one card per row under 599px.

## What Does Not Exist
No cookie banner, no login flow, no form submission, no carousel autoplay, no scroll fades.

## Build
One `index.html`, inline CSS/JS, CSS/SVG illustration, generic fonts, links `#` or `.example`.

## Verify
Bubbles cycle, alert cards alternate, numbers and cut-off copy exact, reduced motion stops animation.
