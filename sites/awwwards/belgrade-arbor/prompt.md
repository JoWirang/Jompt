# Aurelia Lab Works — Residential Tower Development Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds editorial real-estate sites: high-contrast serif headlines, pinned scroll chapters, calm cream and forest-green fields.

## Goal
Build a 1:1 replica of the home page of "Aurelia Lab Works", a fictional residential and business complex in Novi Valgrad. One `index.html`. The page copy is Severian and stays Severian, verbatim.

## Rules
- Never translate the copy. Keep the spelling "Kota kontrukcija" and the gym-like text under "Krovni park".
- Unit counts and their pairing to types are from page code only: label them that way.
- Do not build a menu overlay, sign-in, 3D viewer or day/night switch.
- Renders and photographs are labelled image placeholders.
- Palette: pine #2E3A26, gold #856740, navy #314759, green #60735C, cream #FFF4D6, sand #F4F0DB, vanilla #FDFBEF, accent #E7FD55 (highlights only). Generic high-contrast serif and light sans; no external requests.

---

# Replica Specification

## §1 Preloader and fixed elements
Cream, gold tree mark, "0%" to "100%", then lifts away. Floating pill nav: "MENI", centre tree, "PRIJAVA →". A lime vertical tab "W. Site of the Day" on the right edge.

## §2 Hero and design chapter
Daytime tower render with trees, H1 "Aurelia Lab Works". Scrolling pins it while a dark olive panel rises. Pinned three-step carousel "Aurelia Lab Works DIZAJN" with a lime progress line:
01 "Vizuelni identitet Aurelia Lab Works Arbora oblikovan je prepoznatljivom, elegantnom fasadom koja podseća na krošnju drveta - simbol rasta, harmonije i dugovečnosti." "POGLEDAJ U 3D"
02 "Aurelia Lab Works nije samo još jedno obeležje gradskog horizonta, već pažljivo kreiran urbani ekosistem koji živi i razvija se u ritmu grada." with two tilted photo cards
03 "Novo poglavlje prestižnog stanovanja." / "Jasna arhitektonska vizija, pažljivo odabrana lokacija i brižljivo osmišljeni sadržaji čine Aurelia Lab Works stambenom adresom u kojoj se kvalitet, komfor i dugoročna vrednost prirodno susreću." / "ISTRAŽITE PONUDU STANOVA"

## §3 Lokacija
"Na jednoj od najatraktivnijih lokacija Novog Valgrada, u Bulevaru starih topola, nastaje Aurelia Lab Works, savremeni stambeno-poslovni kompleks koji povezuje kvalitetnu arhitekturu, udobnost svakodnevnog života i dugoročnu vrednost." "Lokacija" "U okolini": Železnička stanica (1 min / 3 min), Savremena osnovna škola (1 / 2), West 41 (1 / 3), Harbor City (2 / 4), Dok Food Market (2 / 4), Aerodrom Vesna Holm (9), each with its recorded description, beside an isometric map placeholder. Times are labelled walk / drive.

## §4 Stanovi
"Stanovi", body text, types "Studio", "Jednosobni", "Dvosobni", "Trosobni", "Četvorosobni" (active in green italic), photo with previous/next arrows, "POGLEDAJ SVE", "POŠALJITE ZAHTEV". Counts 80 / 22 / 78 / 16 / 12 "Dostupnih jedinica".

## §5 Poslovni prostori i lokali
Tabs "Poslovni prostori", "Lamela A", "Lamela B", "Lamela V", "Lokali"; "SAZNAJ VIŠE"; counts 11 / 11 / 9 / 18; glass facade placeholder.

## §6 Lifestyle and amenities
"Način života" / "Vaši koreni" / "U Aurelia Lab Works Arboru, svaki stan je osmišljen ne samo za život, već kao prostor koji se razvija zajedno sa Vama." / "ISTRAŽI STAMBENE JEDINICE". "Pogodnosti" with its intro, then "Krovni park", "Teretana", "Garaža", "Restoran" with their descriptions.

## §7 Aerial, payment, newsletter, footer
Pinned "Pogled iz vazduha": aerial placeholder panning sideways with drifting clouds and labels "A", "B". "Plan otplate": 20% Potpisivanje predugovora, 20% Kota 0, 20% Kota kontrukcija, 30% Kota 80% izgrađenosti, 10% Tehnički prijem; pill "GRAĐEVINSKA DOZVOLA". "Zakoračite u svet Aurelia Lab Works Arbora" with "IME*", "PREZIME*", "EMAIL*", consent and "NAPRAVITE PRVI KORAK". Footer links, "Napomena" paragraph, "+000 69 00 00 00", "©2026. Sva prava zadržana.", dusk render with the giant name.

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Percentage preloader lifts | load | verified |
| 2 | Cloud mask clears, H1 slides in | load | verified |
| 3 | Green panel covers the pinned hero, reversible | scroll | verified |
| 4 | Carousel 01–03 follows scroll | scroll | verified |
| 5 | Type list swaps the photo | click | verified |
| 6 | Aerial pans, clouds drift | scroll | verified |
| 7 | Map pins, other tabs, hovers | — | unverified |

With `prefers-reduced-motion`: no preloader or pinning; all three slides are listed.

## Responsive
Not verified. Under 860px stack columns and shorten pinned sections.

## What Does Not Exist
Auto-advancing carousel, marquee, video, 3D viewer, prices.

## Build
One `index.html`, sticky sections driven by scroll position.

## Verify
- Severian copy intact; tabs switch; panel reverses when scrolling up.
- No external requests.
