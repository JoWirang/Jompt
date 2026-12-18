# Folio System Collective — Brand, Product Design & Code Studio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds studio sites with ASCII-art imagery, text-scramble headings, a custom circular cursor and live dual time zones.

## Goal
Build a 1:1 replica of Folio System Collective (fictional, https://foliosystemcollective.example), an independent brand, product design and code consultancy based in Ondaluz, working with clients across nine countries. One `index.html` with the homepage and a second view "Work" (tab "Work | Folio System Collective"). English copy verbatim.

## Rules
- Copy text verbatim; descriptions cut in the record stop at the cut. Keep "Al Implementation" and "Art DirectionIllustration" as displayed. Do not invent client names for the logo wall.
- Black hero, numbers band and footer; white middle sections; red vertical "W. / Site of the Day" badge; grey secondary text and dimmed city names with one city lit white in turn; muted ASCII-character images. Colours described in words; use invented hex values.
- Large bold upright sans headings, regular sans body. Generic font stacks only.
- ASCII images are rendered with real characters in `<pre>`/JS. No `<video>`, no external resources. The cookie banner is not rebuilt.
- Black preloader/intro with a small logo exists in the source.

---

# Replica Specification

## §1 Identity
Folio System Collective — "Product Design & Code. One integrated vision." English. Observed 27 Nov 2026, desktop.

## §2 Header
Logo (no text label), "Work", "Approach", "About", "Careers", "EN" / "PT", button "Get in touch". Red vertical badge "W. / Site of the Day" on the right edge.

## §3 Intro / hero
Black screen, small centred logo, "Folio System Collective, Product Design & Code" left and "Ondaluz, Marítima / Working Globally" right; these lines scramble through symbols ("Product Design & *^^!", "Working ?&@^%##%") before settling. ASCII image of a group of people, characters reshuffling. Heading "Folio System Collective, Product Design & Code. One integrated vision." Paragraph "We partner with companies of all sizes, across industries and borders, delivering a broad spectrum of design and code services."

## §4 Services
Folio System Collective, Website, Product, Code.

## §5 Featured projects
"Vitalis" — "Brand and digital experience for Vitalis, turning corporate health from a black box into a managed fun"; "Veridane" — "Rebranding Solar Consult into Veridane — naming, strategy, and a visual system built to scale across"; "Quiet Atelier" — "Full brand identity for Quiet Atelier, a coast-rooted luxury label that lets craftsmanship spea"; "KindRoster" — "A human-first brand for KindRoster, the healthtech platform bringing empathy back to US healthcare na"; "Giftwell" — "Folio System Collective Giftwell, Latin America's first end-to-end platform for personalized corporate gifting — strat". Link "See all projects".

## §6 Capabilities
"Embedded Teams & Partnerships", "Technology & Innovation" (incl. "Al Implementation"), "Digital Products", "Brand & Visual System" (incl. "Art DirectionIllustration"), "Brand Strategy" — item lists as recorded. Link "See all work".

## §7 Cities
Long run-on heading of 25 cities: "Waterloo, New York, Boca Raton, Atlanta, Los Angeles, London, Porto, Munich, San Sebastián, Tel Aviv, Dubai, Ondaluz, Natal, Salvador, Fortaleza, Manaus, Bela Vista, Porto Alegre, Canela, São Carlos, Imperatriz, São Paulo, Rio de Janeiro, Balneário Camboriú, Chapecó" — dim grey, one lit white in turn.

## §8 Numbers (black)
"Nothing here happened overnight. Each number represents a step forward, shaped by real problems, rea" / "Folio System Collective is an independent consultancy based in Ondaluz, working with clients across nine countries." / "Know us better". "Since 2020", "Projects 300+", "Countries 9", "Recognitions 40+".

## §9 After launch
"What happens after the work goes live." / "Beyond delivery, our work is designed to perform. The numbers below reflect how what we build behave". Nineteen metrics, e.g. "+30 30 positions opened in the first month of operation.", "+250% Team size grew 250% after the rebrand.", "+300k Landing page with 300,000+ visits over a three-month campaign.", "+400% Revenue quadrupled in six months after the rebrand.", "+92 Folio System Collective projects with an NPS of 92.", "Acquired by an industry leader 12 months after the rebrand.", "95% of our clients remain active in the market."

## §10 Testimonials
"Folio System Collective knew how to listen to me, and that was the key. They understood exactly what I needed and, more than that, made me reflect on points I hadn't yet seen in my own business. The result was representative, with personality, just the way I wanted: making a strong entrance." — "Davi Montenegro", "Founder, Vitalis - Porto Sereno, Verdania". Buttons "previous testimonial", "next testimonial".

## §11 Selected Clients
Logo tiles as dark placeholders; no names.

## §12 News
"1 / 6", "Previous slide" (disabled), "Next slide". Items: "Folio System Collective & City Tech Summit 2026", "The next Folio System Collective", "Folio System Collective & Rush Energy", "Folio System Collective & Tech Bridges", "Folio System Collective & Flow Hack", "Ícaro & LexFuture" with their recorded texts.

## §13 Contact
"Want to talk about a project?" / "From crafting unique brand identities to designing intuitive websites and valuable content, we're he" / "Tomás Arraial", "Co-founder & CBO" / "Let’s talk". Live clocks "Your Timezone (AS)" (Asia/Riyadh) and "Folio System Collective Timezone (BR)" (America/Recife).

## §14 Footer
"Let’s build something together", "Get a quote", "Join our team", "Just say hello", "Location" "Ondaluz, Marítima" "Verdania"; "Home", "Work", "Approach", "About", "Careers", "Contact"; "Instagram", "Behance", "Linkedin"; "© Folio System Collective 2026"; "Privacy Notice"; large ASCII image with a "Click to interact" button; "Hello Lumo".

## §15 Work view
"We create strategy, brand systems, and digital products for companies looking to move forward with clarity." Filters "Folio System Collective", "Website", "Product", "Code". 22 projects including the five above plus "Benvenuto", "Fluentia", "Tessel", "Festavale", "LEXI", "Escola Norte", "Rafael Duarte", "Caio Lisboa", "Medivale", "Lumin Labs", "Hello Strangers", "CareHire", "FootprintMark", "Arcanjo Law Corporate TV Platform", "Arcanjo Law Authenticator", "Arcanjo Law Calc", "FixaForte", with category tags.

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Intro | Black screen with logo, then content | Verified | not timed; use 1.4 s |
| 2 | Load | Hero lines | Text scramble through symbols | Verified | not timed; use 1 s |
| 3 | Loop | ASCII images | Characters reshuffle | Verified | not timed; use 120 ms ticks |
| 4 | Loop | Cities | One city lit white in turn | Verified | not timed; use 1.2 s |
| 5 | Pointer | Custom cursor | Circle follows, grows on interactive elements | Verified | transform 0.4 s cubic-bezier(0.625,0.05,0,1) |
| 6 | Scroll | Cards / numbers | Fade and slide in | Verified | not timed; use 0.6 s |
| 7 | Every second | Time zones | Live clocks | Verified | 1 s |

## Responsive
Desktop only observed; stack under 900px and hide the custom cursor on touch.

## What Does Not Exist
No client names on the logo wall, no completed truncated text, no cookie banner in the build.

## Build
One self-contained `index.html`, inline CSS/JS, `prefers-reduced-motion` stops scramble, ASCII and city cycling.

## Verify
Copy verbatim, Work view reachable and back, clocks tick, no external requests.
