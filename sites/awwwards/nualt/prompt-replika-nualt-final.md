# Baseline Studio — Product Engineering Micro-Studio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds crisp, grid-lined studio sites in cream and royal blue with a pixel-block motif.

## Goal
Build a 1:1 replica of the Baseline Studio site (baselinestudio.example), a product engineering micro-studio based in Paris and working worldwide (observed 26 Nov 2026, desktop; "/" redirects to "/en"): the English homepage, the French blog list, the French contact page and the French 404 page with its block game, all in one `index.html` with hash routes. Copy text verbatim.

## Rules
- Copy text verbatim; keep every number. The English homepage is English, the blog, contact and 404 pages are French and stay French.
- One self-contained `index.html`: inline CSS and JS only, no external resources of any kind, generic font stacks. No `<video>` or `<audio>` tag; imagery is CSS or inline SVG panels (isometric cubes, pixel blocks, toy-brick figures drawn as shapes).
- No prices, rates, plans or currency amounts exist on the site. The only money-related number is the comparison "66% cheaper than Storefront" (not a price). Other numbers: "12 custom integrations", "100% proprietary code", the cookie guide "37 pages", game board 10 columns by 20 rows.
- The cookie dialog was left untouched on every page (English on the homepage, French on French pages): do not add one.
- No sign-in, purchase or form submission. Dropdown menus, the FR/EN switch, social links, the FAQ answers and the block game were not tested.
- Fonts and exact colours are unverified; hex values are visual estimates. Support `prefers-reduced-motion`. Desktop only was observed.

---

# Replica Specification

## §1 Identity
- Site: Baseline Studio. Page title: "Custom Ecommerce, SaaS, AI Agents and Websites · Baseline Studio". Logo wordmark "nu{alt}" in blue pixel style.

## §2 Site map
| Page | Path | Status |
|---|---|---|
| Homepage | / -> /en | Loaded (English) |
| Pricing | /pricing | 404 ("Page introuvable") |
| About | /about | 404 (identical French template with the block game) |
| Blog | /blog | Loaded, French. Title "Blog développement web, e-commerce et IA · Baseline Studio" |
| Contact | /contact | Loaded, French. Title "Contact pour votre projet web, SaaS ou IA · Baseline Studio" |
| Careers | /careers | 404 (identical) |

## §3 Palette (visual estimates)
| Colour | Hex | Used for |
|---|---|---|
| Pale cream / off-white | #F7F2E9 | Main background |
| Bright royal blue | #2244EE | Headings, fields, buttons, large panels, "404" |
| White | #FFFFFF | Text on blue, pixel blocks |
| Dark | #111111 | Footer text |
Measured tokens: blue #0755B5, ivory #F4F2E8.

## §4 Typography
Clean sans-serif with very large headings; "404" and the "nu{alt}" logo are pixel/blocky; repeated pixel arrows and squares as a motif.

## §5 Layout
Wide full-bleed two-column layout for hero, services, client stories and contact; fixed or sticky top header; a vertical awards tab at the right edge ("W. Honors", link text "Laurel Awards Honorable Mention"); thin blue grid/border lines divide the header, sections and cards.

## §6 Homepage (/en), top to bottom
- **Header (cream):** blue logo "nu{alt}"; menus "Services", "Clients", "Resources" (closed, with dropdown arrows); "Studio"; language "FR"; "CodeHub"; solid blue button "Get in touch".
- **Hero:** big blue heading "What you build, you own."; right intro "A product engineering micro-studio based in Paris, working worldwide. Ecommerce platforms, SaaS, AI systems and websites for companies that have outgrown their tools."; a large bright blue field holding cream pixel/Tetris blocks; a right panel with the names "Maison des Makers Northmere", "Les Rives Dorées", "CCI Grand Northmere"; a pixel arrow to the top right; "Go to services" and "Get in touch" sit below the fold in the DOM.
- **Services (solid blue, white text):** heading "Your product, your code, your call."; intro "For founders who have hit the limits of off-the-shelf solutions. Every product is custom-built. The code, documentation and access are handed over to you at delivery."; four items "Agentic AI", "Ecommerce", "SaaS and platforms", "Design" — only "Design" is open: "Marketing sites, product interfaces, screens. Designed by the people who build them, delivered as components."; buttons "Get in touch" / "Learn more"; right: a cream isometric stack of cubes with a blue Bézier curve.
- **How we work:** heading "How we work."; intro "The studio stays small on purpose. You work with the people who design and build the product, not with an account manager."; four numbered headings only "01 Discovery", "02 Design", "03 Build", "04 Handover" (no body text); link "See how the studio works"; image "A group of toy-brick minifigures standing in front of two tall toy-brick towers on a blue background" (drawn with shapes).
- **Client stories:** heading "Client stories."; intro "Two products, two very different starting points. Same approach: understand the business, then build the tool around it."; two cards: "L'Essence du Soir" — "A new ecommerce experience for a Valmont perfume house."; "Maison Kestrel" — "A custom ecommerce platform that replaces Storefront." with "66% cheaper than Storefront", "12 custom integrations", "100% proprietary code"; a card "Join our clients" / "Get in touch".
- **Open source:** heading "Open source."; intro "The studio builds in public. Some of the tools and components developed for clients are shared freely, so other teams can use and improve them."; repos "meridian-auth" — "Authentication for Meridian v2, built for custom ecommerce." and "motion-easing" — "Easing curves and motion presets for web animation.", each with "View on CodeHub", plus "View all projects on CodeHub".
- **Latest articles:** heading "Latest articles."; three cards by "Tomas Sorel": "Docs as code: documenter un projet à l'heure des agents IA" (IA & Agentic Workflow, 18 November 2026); "L'A/B test: conçu pour les géants, vendu à tous les sites" (Business & SEO, 6 November 2026); "Cookies et bandeau de consentement, notre guide pour les dirigeants" (Projets & actus, 28 October 2026); link "See all articles".
- **FAQ:** heading "Frequently asked questions."; five questions with closed answers (question texts were not recorded; show five closed rows without inventing text).
- **Contact / footer:** heading "Tell us what you want to build."; text "Drop us a few lines and we will get back to you with an honest answer: what we can build, how long it would take, and what it would cost."; links "Get in touch", "Write us an email", "CodeHub de Baseline Studio", "Linknet de Tomas Sorel", "Instagram de Baseline Studio"; footer: "Contact", "hello@baselinestudio.example", "Paris / Valmont", columns "Services", "Clients", "Resources", "Studio", a large wordmark "Baseline Studio", "Legal notice & Privacy policy", "Manage cookies", "©2026 Baseline Studio. All rights reserved."

## §7 Other pages
- **/blog (French):** "Les derniers articles du studio."; featured "Docs as code: documenter un projet à l'heure des agents IA" (Tomas Sorel, 18 novembre 2026, green isometric cube illustration); category filter "Tout", "Business & SEO", "Design & identité", "Développement web & hébergement", "E-commerce", "IA & Agentic Workflow", "Projets & actus", "SaaS & produit"; twelve more articles on page 1, all by Tomas Sorel (A/B test 6 Nov 2026; cookies guide 28 Oct 2026 (37 pages); MCP / Assistant A / Assistant B 20 Oct 2026; "Mémoire des agents IA: nous avons confié le tri à Jay" 15 Oct 2026; a brand-platform article 9 Oct 2026; native versus multiplatform mobile 8 Oct 2026; "Comment créer son SaaS quand on n'est pas développeur" 23 Sep 2026; Cogito 16 Sep 2026; animated sites on mobile 7 Sep 2026; the shortcomings of a React framework 30 Aug 2026; Meridian v2 authentication 4 Aug 2026; "Pourquoi votre site ne convertit pas, même après une refonte" 16 July 2026); pagination "1", "Page 2", "Page suivante →"; contact block "Racontez-nous ce que vous voulez construire."
- **/contact (French):** "Nous contacter."; "Que le projet soit une idée ou un outil déjà en place, le premier échange part de là où vous en êtes."; fields "Nom", "Prénom", "Email", "Téléphone (optionnel)", "Quelques mots sur le projet"; a bot check "Vérifiez que vous êtes humain."; button "Envoyer votre demande"; link "Nous écrire un mail"; a blue pixel-mosaic panel on the right. Never submitted.
- **404 (French, same for /pricing, /about, /careers):** giant blue pixel "404", "Page introuvable.", links "Retour à l'accueil" / "Nous contacter", and a block game region "Jeu de blocs" / "Partie de blocs": "Prêt à jouer.", "Espace pour démarrer", "M pour activer le son"; controls: left/right arrows move, up rotates, down drops, Space places, P or Escape pauses, M sound; board "10 colonnes et 20 lignes". The game is static until started and was not started; it may be built as a simple silent game.

## §8 Components and interaction
Solid blue loader with a white pixel logo in the centre and "nu{alt}" bottom right (first load and one reload); services list (only "Design" open); sticky header; vertical awards tab; static cards.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing | Status |
|---|---|---|---|---|---|
| 1 | Loader | Load | Blue screen, white pixel logo, "nu{alt}" bottom right | logo-rise 0.7s cubic-bezier(.32,0,.12,1) delay 0.15s; failsafe 6s | Verified |
| 2 | Hero heading letters | Load | Letters appear scattered, then settle | not recorded | Verified |
| 3 | Hero pixel field | Load | Four-square Tetris pieces appear and move in the blue field | drop 0.9s linear; appear 0s linear after 4s | Verified |
| 4 | Smooth scrolling | Scroll | Slow, smooth scroll | not recorded | Verified |
| 5 | FAQ answers | Click | Closed, not shown | not recorded | Unverified |
| 6 | Services accordions (Agentic AI, Ecommerce, SaaS) | Click | Descriptions not visible | not recorded | Unverified |
| 7 | "How we work" body text | Scroll | Only headings shown | not recorded | Unverified |
| 8 | Client case-study pages | Click | Not opened | not recorded | Unverified |
| 9 | Blog article text and page 2 | Click | Not opened | not recorded | Unverified |
| 10 | Dropdown menus | Click | Not opened | open 0.25s ease-out; chevron 0.3s; close 0.15s | Unverified |
| 11 | FR/EN switch | Click | Not tested | not recorded | Unverified |
| 12 | Social links | Click | Not tested | not recorded | Unverified |
| 13 | Contact form and bot check | Click | Not tested | not recorded | Unverified |
| 14 | Block game and sound | Click | Not started | not recorded | Unverified |
| 15 | Hover effects | Hover | Not verified | 0.15s default | Unverified |
| 16 | Any other duration | — | Not timed | not recorded | Unverified |
| 17 | Autoplay video | Load | None | n/a | Does not exist |
| 18 | Rotating carousel | Load | None; stories and articles are static cards | n/a | Does not exist |
| 19 | Pop-ups other than the cookie dialog | Load | None | n/a | Does not exist |
Other measured CSS: pixel arrow nudge 3.2s ease-in-out infinite; page-appear 0.8s cubic-bezier(.215,.61,.355,1); window-appear 1.1s cubic-bezier(.16,1,.3,1) after 0.35s; nav swap 0.4s cubic-bezier(.4,0,.2,1).

## Responsive
Mobile and tablet were not verified. Use a basic responsive layout (one column under 640px).

## What Does Not Exist
Prices, plans or currency amounts; autoplay video; a rotating carousel; pop-ups; the FAQ question texts (not recorded); a pricing page (404).

## Build
One `index.html` with hash routes (home, blog, contact, 404), a timed blue loader, a services accordion with only "Design" open, CSS pixel/Tetris blocks, static cards, and a simple silent block game on the 404 route.

## Verify
- The homepage reads "What you build, you own." and the numbers "66% cheaper than Storefront", "12 custom integrations", "100% proprietary code" appear.
- Blog pages and the 404 are in French; the homepage is in English.
- No price appears anywhere.
