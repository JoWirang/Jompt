# Velora Group — Swiss Hardware-Wallet Shop (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds dark, premium e-commerce landing pages for crypto-security products: a red countdown banner, a dark hero with a gold product stage, violet accents, a scroll-pinned storytelling chain and many fixed overlay elements.

## Goal
Build a 1:1 replica of the Velora Group home page (veloragroup.example), a fictional Swiss shop for hardware wallets and steel seed backups. One `index.html` with the home page plus three light views: the branded 404 (`#/404`, used by /pricing, /about and /careers), the blog (`#/blog`) and the plain unbranded 404 (`#/contact`). The page copy is German; keep every German string verbatim as listed below.

## Rules
- Copy text verbatim. Prices are CHF exactly as listed; never invent a price.
- Palette (measured): white #fff, black #000, dark #0b0b0f, violet #ce26d9 / #c049e9 / #e35ee0, grey #8d93a6; the Advent banner is red; product imagery is gold on dark.
- Type: a rounded humanist sans for body and a geometric sans for headings (generic stacks only; real family names are not used).
- Durations: default .25s ease, long .5s ease, short .1s. Hero gold title 1.6s cubic-bezier(.33,0,.2,1) both.
- Testimonials: only the eight reviewer names were captured; the quote texts were never seen and must not be written — show a note panel instead.
- No cookie banner, sign-in wall or bot check. The newsletter popup is part of the source (see §10).
- Images are labelled placeholders drawn with CSS gradients or inline SVG. The source listing has 0 video and 0 iframe; build none.

---

# Replica Specification

## §1 Identity
Velora Group — e-commerce landing page, Swiss hardware-wallet shop. Tab title "Hardware-Wallets und Seed-Backups aus der Schweiz | veloragroup.example". Observed 29 Nov 2026; terminal check the same day (hosted shop platform). Summary: shop for hardware wallets and steel seed backups, original wallets, personal advice from Levin Arni, shipping from Talheim, rating 4.8/5 from 88 reviews.

## §2 Advent banner and top bar
Red banner: "Velora-Adventskalender: Das erste Türchen öffnet in 1 Tag 09:53:37" + "ZUM KALENDER" (the countdown ticks down once per second). Black bar: "Gratisversand in der ganzen Schweiz ab CHF 150", "+41 00 000 00 00", "hello@veloragroup.example".

## §3 Header (fixed while scrolling)
Logo "veloragroup.example"; nav "HARDWARE-WALLETS", "SEED SICHERN", "Velora Group PRODUKTE", "WISSEN", "BERATUNG"; search "Suchen" ("Ctrl K"); violet button "WALLET FINDEN"; account and cart icons.

## §4 Hero
Left: eyebrow "DER SCHWEIZER HARDWARE-WALLET-SHOP"; H1 "Dein Vermögen. Deine Kontrolle. Deine Keys."; three product tabs; violet "WALLET FINDEN" and outline "BERATUNG"; "4.8/5 88 Bewertungen" and "Ausgezeichnet 4,8 | 88 Bewertungen auf" with a ReviewStar mark. Right: dark product stage with gold plate/wallet imagery rotating between "Tessel Velora Group Edition", "Velora Group Safe Paper" and "The Amber Seed Pro", button "Jetzt entdecken".

## §5 24 Türchen bis Weihnachten
H2 "24 Türchen bis Weihnachten" — an Advent door grid.

## §6 Wallet finder
H2 "Drei Fragen. Eine Empfehlung." — a three-step finder whose step indicator changes.

## §7 Security chain (pinned)
H2 "Sicherheit ist eine Kette. Und wir zeigen dir jedes Glied." A pinned, scroll-bound sequence of 13 scenes; the background changes while scrolling (combination-lock close-up, keyboard, padlock) and section dots at the bottom centre show the position (2 of 13 reached).

## §8 Vier Wege
H2 "Vier Wege, deine Schlüssel offline zu halten." Overview tabs with prices: "Tessel Velora Group Edition" CHF 69.90; "BitCrate02 Bitcoin-only" CHF 140.00; "Keystrand Pro" CHF 299.00; "Cipherdeck X1" CHF 129.00.

## §9 Listing-only sections (never reached on screen; build simply, in order)
H2 "Das gibt es nur bei uns." (products "The Amber Seed All-in-one-Set" CHF 59.90, "Velora Group Safe Paper" CHF 14.90, "The Amber Seed 2.0 Pro" CHF 99.90, "Velora Group Phoenix Kit" CHF 39.90); "Das sind wir."; "Graviert." (image "Animation: Ein Graviergerät…", an image, not a video); "Mach dich bereit für den Ernstfall – bevor er kommt."; "Ausgewählte Bewertungen" (names Mirjam Lea K., Dario F., Elias W., Reto M., Silvan T., Nadine R., Aurèle D., Tobias N. + note that the quote texts are unverified); "Don’t trust. Verify." (service "Wallet-Test 2026", 16 hardware wallets compared); "LEVIN ARNI" ("Beratung", "Krypto Sicherheitscheck"); "Velora Group oder Trade" (card game CHF 39.90); "News und Ratgeber"; "Wissenswertes"; "Einfach. Direkt. Persönlich."; "DIE KONTROLLE BLEIBT BEI DIR.".

## §10 Newsletter popup
Appears after about six scroll steps (in the security chain), centred, dimming the page, until reload: "Abonniere unseren Newsletter.", "Newsletter abonnieren", "E-MAIL-ADRESSE", "ANMELDEN", "Ablehnen". Enters with popup-in .5s ease.

## §11 Fixed overlays
Thin violet scroll-progress bar top-left; social rail on the left edge (five round icons); "Newsletter" side tab; chat button bottom-left; "SEALIO AI-Visibility-Siegel" seal bottom-right.

## §12 Footer (listing-only)
H3 "SHOP", "HILFE & WISSEN", "SERVICE", "WISSEN SCHÜTZT. KONTROLLE BEGINNT HIER."; "Velora Group GmbH", "Musterweg 12", "9999 Talheim · Bergkanton · Schweiz", "+41 00 000 00 00", "hello@veloragroup.example", "© 2026 Velora Group GmbH · Musterweg 12 · 9999 Talheim · Bergkanton, Schweiz", "CHE-000.000.000", "MWST-NR."; payments TapPay, PostKonto, Card A, Card B, NetPurse, PhoneWallet, "Auf Wunsch auch mit Bitcoin, Ethereum oder XRP"; "Versand mit der Post · ab CHF 150 gratis".

## §13 Sub-pages
- Branded 404 (/pricing, /about, /careers): H1 "Diese Seite gibt es hier nicht (mehr)." + eyebrow "404 — SEITE NICHT GEFUNDEN" + shop search + four shortcut cards "Wallet-Test 2026", "Hardware-Wallets", "Seed Phrase sichern", "Levin fragen".
- Blog (/blog → /blogs/news): H1 "News und Ratgeber zur Krypto-Sicherheit"; "Lagemonitor" 125 Begriffe / 68 Berichte / 12 Szenarien (values as seen on screen); tabs "ALLE BERICHTE", "LEXIKON", "NEWS", "ZUKUNFT"; latest article NR.068, 29.11.2026, 7 min, curated by Levin Arni; "68 BERICHTE · SEITE 1 VON 6".
- Plain 404 (/contact): white, no header, footer or H1; H3 "Was ist passiert?" and "Was kann ich tun?"; "Etwas ist schiefgelaufen."; "404 Nicht gefunden"; link "Zur Startseite".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Advent countdown | 1s per tick (seen in browser) | not recorded | Verified |
| 2 | Newsletter popup (popup-in) | .5s | ease | Verified |
| 3 | Hero gold title (hvh-gold-titel) | 1.6s | cubic-bezier(.33,0,.2,1) | Verified |
| 4 | Hero stage rotating products | not recorded | not recorded | Not verified |
| 5 | Pinned security chain | scroll-bound | scroll-bound | Verified |
| 6 | 3 raw `<video>` vs 0 in listing | n/a (build has none) | n/a | Verified |
| 7 | 0 `<iframe>` in listing | not recorded | not recorded | Not verified |
| 8 | General transitions | .25s | ease | Verified |
| 9 | prefers-reduced-motion in CSS | present (durations .01ms) | n/a | Verified |
| 10 | Header fixed in browser vs relative in CSS | not recorded | not recorded | Not verified |

Verified 7, not verified 3.

## Responsive
Only desktop was observed. Below 900px hide the social rail and seal, stack the hero and collapse the nav into a row that scrolls.

## What Does Not Exist
Cookie banner, sign-in wall, bot check, video, iframes, testimonial quote texts, a working Home button, real pricing/about/careers/contact content, any rotation duration for the hero stage.

## Build
One `index.html`, inline CSS and JS only, no external requests, generic font stacks. Hash routing for `#/404`, `#/blog`, `#/contact`. Live countdown ticking each second; popup after the visitor scrolls past the chain heading, dismissed only by "Ablehnen"; scroll-progress bar and section dots driven by scroll; prefers-reduced-motion respected.

## Verify
- H1, all CHF prices and the eight reviewer names are verbatim; no quote texts invented.
- The countdown ticks; the popup appears once while scrolling; the progress bar grows.
- `#/404`, `#/blog` and `#/contact` show their copy; no `<video>`, `<audio>`, iframes or http(s) resources.
