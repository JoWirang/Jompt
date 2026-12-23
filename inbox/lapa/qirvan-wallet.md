---
title: Qirvan Wallet
sourceUrl: https://ctrl.xyz/
siteType: Finance
author: tole
tags: wallet, multichain, pastel, rounded, landing
---
# Qirvan Wallet

## Role
You are a front-end builder recreating a single multichain crypto-wallet marketing homepage as a faithful structural replica with entirely fictional branding and copy. Build one long, light, playful page: a slim header with a wordmark, four text links and a download pill; an oversized two-line hero statement with a giant product-name line and a browser-extension call to action; a short trio of benefit statements; a network-count section naming many fictional chains; a three-card opportunity section; a trust section with three proof points; a four-cell security grid; an accordion FAQ; a newsletter band; and a large footer with grouped links and a repeated giant wordmark. The mood is bright, rounded and confident rather than dark and technical: near-white ground, near-black ink, one vivid green accent, and soft pastel panels in pink, yellow, mint and pale blue used as section and card fills. Corners are generously rounded, pills are fully round, and type is a single friendly grotesque used at extreme scale contrast.

## Goal
Reproduce the layout, hierarchy, spacing rhythm, interaction states and motion of the reference homepage while replacing every brand name, network name, number, rating and sentence with the invented equivalents below. A visitor should understand, in order: that one fictional wallet holds assets across very many fictional networks; that it can be created in seconds and used through a browser extension; that fees, convenience and breadth are its three promises; that it connects to applications and collectibles everywhere; that hundreds of thousands of invented users trust it; that security and privacy are handled in four named ways; and where to download it or ask a question. It is a marketing and download page only: there is no working wallet, no sign-in, no balance, no trading interface and no checkout anywhere on it.

## Rules
- Use only the fictional brand, network names, numbers and copy supplied in this specification. Do not copy any real wallet, network, token, store, company or product name into the build.
- Every link is a placeholder pointing at an invented `.example` address, for example `https://qirvan.example/download`. Mail-style addresses, if needed, use the same invented domain, for example `hello@qirvan.example`.
- All artwork is a labelled placeholder: a rounded pastel panel with a small caption inside it naming what would live there, such as `[Placeholder: looping phone mockup video]`. Looping product clips, collectible tiles and network glyphs are placeholders, never fetched media.
- Do not build any cookie banner, consent dialog, shutdown or announcement popup, disclaimer overlay, chat widget, toast or newsletter modal, even as decoration. The newsletter band is an inline section with a plain input and button that does nothing.
- Keep the palette to the seven measured hex values in section 1. Pastel variety comes from reusing those fills at full strength or as soft tints mixed toward the page ground, not from new hues.
- Motion timings must match the Motion Table exactly where a duration is given. Where the table says "not recorded", use an instant state change or a plainly labelled approximation of your own, but never present an invented timing as measured fact in comments or captions.
- Respect `prefers-reduced-motion`: stop looping placeholder animation, shake and rotation effects, and show all reveal content in its final state immediately.

# Replica Specification

## §1 Palette and type
Measured palette, and the only hex values permitted in the build:
- Ink, primary text, dark panels and the footer ground: `#0f0f0f`
- Page ground and light panel fill: `#f9faf9`
- Vivid green accent, primary buttons, active states and highlights: `#05c92f`
- Pale grey-green hairlines, dividers and quiet card fill: `#ecefec`
- Muted grey secondary text and captions: `#5a585a`
- Soft pink pastel panel and collectible-card fill: `#ffcadc`
- Soft yellow pastel panel and highlight fill: `#fbe74e`

Hover states darken or saturate the same fill rather than introducing a new colour: green buttons deepen toward the ink, pastel cards lift with a transform, and text links shift from muted grey to ink or green. Dark sections invert cleanly to the ink ground with page-ground text and green accents. Shadows are soft and diffuse or absent; separation comes from fill contrast, hairlines and very large corner radii, commonly around 2rem on cards and fully round on pills, chips and circular badges.

Type is one grotesque family throughout, a rounded-humanist sans with open apertures, used in regular and semibold weights; use a generic system sans stack rather than loading any named commercial font. Scale contrast is the main graphic device. The hero product-name line and the footer wordmark are set at display sizes that nearly fill the viewport width, tight in line height and slightly tight in tracking. Section headlines are large two-line statements, often with the second line indented or offset so the block feels staggered. Body copy is modest, around 15 to 18px equivalent, in muted grey, capped at narrow measures. Eyebrow labels above headlines are small, semibold and sentence case, sometimes paired with a small green dot or pill. Buttons are semibold sentence case inside full pills. Numbers in the trust section are set large, like headlines, with their explanation in small text beneath.

## §2 Header and navigation
A slim header sits at the top of the page over the light ground. On the left is the fictional wordmark "Qirvan" in bold ink with a small green rounded-square glyph before it. Centred or right-of-centre are four text links in this order: "Token", "Support", "Security" and "Resources", each a placeholder `.example` link in ink at small size. On the far right is a dark or green pill button labelled "Download". The header is sticky in behaviour: on scroll it condenses into a floating rounded bar with a light fill and hairline edge, and its navigation block translates as it settles; that header transform was measured at 1000ms with the house easing (see the Motion Table). Link hover shifts colour over 500ms. On narrow screens the four links collapse behind a burger button at the top right; tapping it opens a full-width light panel listing the same links stacked at large size with the download pill below. The burger-to-panel timing beyond the measured header transform is not recorded.

## §3 Hero
The hero opens with a small eyebrow line, "One wallet for all your crypto", set above or beside the main statement, then the giant two-part headline: a first line reading "Take" and a second, even larger line reading "Qirvan", so the product name itself is the artwork. Around and behind the headline sit rounded pastel placeholder panels and circular badges suggesting looping product clips: a phone-shaped panel, a collectible tile in pink, a coin-like disc in yellow, each labelled as a placeholder. Below the headline is the primary pill button "Download for Browser" in green with ink or light text, and beside or beneath it a quiet line, "Create your wallet in seconds." A secondary row offers two small store-style placeholder buttons labelled "Mobile app" and "Extension". The hero occupies roughly a full viewport on desktop, is centre- or left-weighted with generous white space, and its elements reveal on load with a rising fade; the exact load-sequence timing for the headline lines is not recorded, so use the measured reveal pattern from the Motion Table and label it as the house pattern rather than a captured sequence.

## §4 Benefit trio
Directly under the hero, three short benefit statements sit in a row on desktop and stack on mobile. Each has a one-word bold label, a one-line promise and a small supporting sentence. Use this fictional copy: "Simple — Focus on opportunities, not fees. Pay network fees with a stable balance on every supported chain."; "Convenient — One wallet for all your crypto. Sign in with a social account or email."; "Multichain — More networks than any wallet on earth. Assets and collectibles gathered in one home." Each statement may carry a small green or pastel circular glyph placeholder above its label. Dividers between the three are hairlines in the pale grey-green. Hovering a statement lifts its glyph slightly; that micro-lift uses the measured 150ms transform pattern.

## §5 Network-count section
A centred section states the breadth claim. Eyebrow: "Multichain". Headline, two lines: "1,800+ chains." then "One wallet." Supporting line: "Qirvan supports millions of assets and collectibles across 1,800+ fictional blockchains." Beneath, a wrapping cloud of pill chips names invented networks, each chip a light fill with hairline edge, a small circular glyph placeholder and a name. Use at least fourteen invented names, for example: Aurix, Belvara, Corund, Deltane, Emberline, Fjordic, Galvane, Helios-9, Ionmere, Jaspil, Kestrel Chain, Lumenet, Mirador, Nordvale, Opaline and Pyrechain. Chips brighten and lift on hover with the 300ms colour and 500ms transform patterns. Whether the chip cloud drifts or marquees in the reference is not recorded; keep it static with hover states only, or add a slow drift clearly labelled as an approximation in a code comment.

## §6 Opportunity cards
Eyebrow: "Level up". Headline, staggered over two lines: "Capture every opportunity" then, indented, "on every chain." Below are three large rounded cards in a row on desktop, stacked on mobile, each with a pastel or light fill, a tall placeholder media panel at the top, a bold card title and two lines of supporting copy. Card one, mint-tinted: "10M+ assets at your fingertips — Qirvan supports the newest tokens and test networks on every major chain family." Card two, pink: "Connect to every application — One connection reaches decentralised apps across 1,800+ chains and test networks." Card three, yellow: "One home for all your collectibles — A gallery that displays collectibles from 30+ chains in a single view." Cards reveal on scroll with the measured rising-fade pattern, 700ms transform with 300ms opacity. Card hover lifts the whole card a few pixels over 500ms; the media placeholder inside may scale very slightly, timing not recorded.

## §7 Trust section
Eyebrow: "Take Qirvan". Headline: "Join the 480,000+ people who trust Qirvan." Three proof columns follow, each with a large figure or short statement and a small explanation. Column one: "Founded in 2021 — The first wallet built for every chain at once." Column two: "4.8 star rating — After 650+ reviews in the browser extension store." Column three: "24/7 live support — A global team is here to help you, day and night." A wide rounded placeholder panel beneath suggests a looping community or product film, captioned as a placeholder. Figures count up on scroll in many pages of this kind, but a count-up was not recorded here; render the final figures statically, or animate them only as a labelled approximation.

## §8 Security grid
Eyebrow: "Secure and private". Headline, staggered: "The secure way" then, indented, "to Web3." Below is a two-by-two grid of light rounded cells on desktop, one column on mobile. Each cell has a small glyph placeholder, a bold title and one supporting line. Use: "Portfolio overview — Track your entire portfolio in one place."; "Hardware wallet support — Keep funds safe on your hardware device."; "Malicious address alerts — We flag malicious and suspicious addresses for you."; "No IP tracking — We do not record any user IP addresses." Cells have hairline edges and quiet fills; hover deepens the fill over 300ms and moves the glyph with the 500ms transform pattern. A small green pill link under the grid reads "Read about security" and points at a `.example` placeholder.

## §8A Motion Table
Timings are per millisecond where measured. Evidence order: live CDP capture first, then the homepage's own linked and inline CSS, then its JavaScript bundle, then live observation. Unobserved motion is marked "not recorded" and must not be presented as measured. A temporary announcement overlay present during capture, and its entrance transitions, are capture artifacts and are excluded from this table and from the build.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Scroll / header state change | Header navigation block | Transform as the header condenses into its floating bar | 1000ms | cubic-bezier(.165,.84,.44,1) | CDP, desktop, two events |
| Hover | Text links, nav items | Colour shift to ink or green | 500ms | cubic-bezier(.165,.84,.44,1) | CSS, most common transition |
| Hover | Buttons, cards, chips, glyphs | Transform lift | 500ms | cubic-bezier(.165,.84,.44,1) | CSS |
| Scroll into view | Section blocks and cards | Rise with fade: transform 700ms, opacity 300ms | 700ms / 300ms | cubic-bezier(.165,.84,.44,1) / cubic-bezier(.455,.03,.515,.955) | CSS |
| Scroll into view, alternate | Smaller blocks | Rise with fade: transform 500ms, opacity 300ms | 500ms / 300ms | cubic-bezier(.165,.84,.44,1) / cubic-bezier(.455,.03,.515,.955) | CSS |
| Hover, small controls | Icon buttons and glyphs | Quick transform | 150ms | cubic-bezier(.165,.84,.44,1) | CSS |
| Hover / state | Panel and button backgrounds | Background-colour shift | 300ms | cubic-bezier(.165,.84,.44,1) | CSS |
| Hover, label swap | Button label, first phase | Label rises out and fades, translateY to -5rem equivalent | 200ms | cubic-bezier(.25,.46,.45,.94) | CSS keyframes |
| Hover, label swap | Button label, second phase | Replacement label rises in from 4rem equivalent, delayed 200ms | 400ms | cubic-bezier(.165,.84,.44,1) | CSS keyframes |
| Idle loop | Attention badge | Shake: small horizontal offsets with rotation to 20deg and back | 2000ms, infinite | cubic-bezier(.455,.03,.515,.955) | CSS keyframes |
| Idle loop | Loader / rotating glyph | Full rotation | 1000ms, infinite | linear | CSS keyframes |
| Page load | Hero headline lines and panels | Rising fade sequence | not recorded | not recorded | Not observed in capture |
| Scroll | Network chip cloud | Drift or marquee | not recorded | not recorded | Not observed |
| Scroll into view | Trust figures | Count-up | not recorded | not recorded | Not observed |
| Tap | Mobile burger menu panel | Open / close beyond header transform | not recorded | not recorded | Only the burger control was exercised |
| Click | FAQ accordion rows | Height and chevron change | not recorded | not recorded | Not exercised in capture |

The house easing cubic-bezier(.165,.84,.44,1) dominates the stylesheet, with cubic-bezier(.455,.03,.515,.955) as the secondary curve for opacity and the shake loop. Smooth scrolling and scroll-triggered reveals are driven from JavaScript in the reference; reproduce the effect with the measured CSS patterns above rather than inventing new durations.

## §9 FAQ
Eyebrow: "Any questions?" Headline: "FAQ". A list of accordion rows separated by hairlines, each row a question in semibold ink with a plus or chevron glyph at the right, expanding to a short muted answer. Include at least six invented questions with fictional answers, for example: "Do you have a mobile app?" — "Yes, the fictional Qirvan app is available for both major mobile platforms."; "Can I import an existing wallet?" — "Yes, import with your recovery phrase; it takes a few seconds."; "What is a non-custodial wallet?" — "You hold your own keys and assets; nobody else can access them."; "Are my funds safe?" — "Qirvan is independently audited and your assets stay under your custody."; "Does Qirvan hold my coins?" — "No. Assets live on their networks; the wallet only lets you view and manage them."; "Where can I ask questions?" — "Contact support from the footer links or join the community channel." A "Show all questions" pill beneath reveals further rows or simply sits as a placeholder button. Accordion timing is not recorded; use an instant toggle or a labelled approximation, and keep only one row open at a time if you animate.

## §10 Newsletter band
A wide rounded panel, green or pastel filled, contains the label "Newsletter", the line "Subscribe to our newsletter for the latest news and updates.", an email input with placeholder "Your email" and a dark pill button "Subscribe". Submitting does nothing in the replica; a success line "Thanks, you are subscribed" may be shown as a static alternate state in a comment or behind the button, but no real submission, validation service or popup is built. Input focus ring uses the green accent; focus timing is not recorded.

## §11 Footer
The footer is a dark ink block with light text. At its top, a repeated call to action: eyebrow "Level up", headline "Take Qirvan", and the green "Download for Browser" pill. Below, four link columns headed "Product", "Security", "Support" and "Company", each with three to five placeholder `.example` links such as "Introducing Qirvan", "Token", "About", "News", "Docs" and "Media kit". A shortcuts row repeats "Download for Browser", "Terms of use", "Privacy policy" and "Cookie preferences" as plain placeholder text links; the last of these is a text link only and must not open any consent interface in the replica. The very bottom is the giant wordmark "Qirvan" spanning the full width in light ink-on-dark, partially cropped by the footer's lower edge if the layout allows, with a small copyright line for the fictional company and year. Footer link hover shifts colour over 500ms with the house easing.

## Responsive
Measured breakpoints in the homepage CSS cluster at 768/769px for the mobile-to-desktop switch, with intermediate bands at 769–1079px, 1080–1599px and 1600–1919px, and a wide band from 1920px. Type and spacing scale fluidly with viewport width inside those bands rather than stepping at fixed pixel sizes, so the giant hero and footer wordmarks grow smoothly. Below 769px: the header links collapse behind the burger; the hero headline wraps to two or three lines and placeholder panels stack beneath it; the benefit trio, opportunity cards, trust columns and security grid all become single columns; network chips wrap into more rows at smaller size; FAQ rows keep full width with larger tap targets; the newsletter input and button stack; footer columns become two, then one. Between 769px and 1079px, cards and grids use two columns where three would crowd. Hover-only effects are disabled on touch layouts, matching the hover-capable media queries in the measured CSS. Page height is long on both form factors, roughly seventeen thousand pixels on a narrow phone viewport in capture, so keep section spacing generous rather than compressing the page.

## What does not exist
- No working wallet, account, sign-in, balance, send, swap or trading interface.
- No real network, token, store, company or product names, and no real download.
- No cookie banner, consent dialog, announcement or shutdown popup, disclaimer overlay, chat widget or toast.
- No pricing table, cart, checkout or payment form.
- No blog index, article pages or documentation tree; footer links are placeholders.
- No fetched photography, video or logo assets; every visual is a labelled placeholder.
- No count-up, marquee or hero load sequence presented as measured fact; those timings were not recorded.

## Build
Build a single self-contained page with semantic landmarks: header, main with one section per numbered block above, and footer. Use CSS custom properties for the seven palette values and the two house easings, fluid type with clamp-style scaling between the measured breakpoint bands, and grid layouts that collapse as described. Reveal-on-scroll uses an intersection observer adding a class that runs the measured 700ms transform and 300ms opacity pattern; elements start slightly translated and transparent only when JavaScript is present, so content is never hidden without it. The header condenses on scroll with the 1000ms transform. Button label swaps, where used, run the two-phase 200ms and 400ms keyframe pattern. The shake badge and rotating glyph loop at 2000ms and 1000ms respectively and stop under reduced-motion. All links point at `.example` placeholders, all media are labelled placeholder panels, and no external fonts, images or scripts are loaded.

## Verify
Check that the page contains exactly the fictional brand and invented network names, with no real brand or network words anywhere outside placeholder captions. Confirm only the seven permitted hex values appear in the stylesheet. Confirm the header condenses with a 1000ms transform, link hovers run 500ms, reveals run 700ms transform with 300ms opacity, label swaps run 200ms then 400ms after a 200ms delay, and the shake and rotation loops run 2000ms and 1000ms. Confirm no consent banner, popup, chat widget or working form exists, that every link is a `.example` placeholder, and that the layout holds at a narrow phone width, at 768px, at 1080px and on a wide desktop without horizontal scrolling. Confirm reduced-motion stops all loops and shows revealed content immediately.
