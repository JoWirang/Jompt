# Replica Prompt — RelayFlow One (1:1)

- Website URL: https://relayflowone.example
- SITE TYPE: Documentation / developer tool (landing page + documentation, Web3/dev tool)
- Observation date: Thursday 26 Nov 2026 (live desktop observation by Agot)
- Note: all hex values in this document are visual estimates, not values from the stylesheet.

## Role

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends, able to analyse and rebuild a website exactly 1:1.

## Goal

Rebuild RelayFlow One (https://relayflowone.example) so it is EXACTLY 1:1 with the original site — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "improving" anything.

## Hard rules

- COPY TEXT VERBATIM. Do not paraphrase, summarise, change capitalisation, or change punctuation. Text that is all-caps in the original stays all-caps.
- DO NOT FIX TYPOS. The original writes "siqqest" — write "siqqest".
- DO NOT CHANGE NUMBERS, DATES, OR VERSIONS. "2.2.11" is a VERSION NUMBER, not a price — never write it as a price anywhere.
- DO NOT ADD ANYTHING: no extra section, page, text, button, form, popup, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or decoration that is not in the specification below.
- DO NOT CHANGE THE INTERACTION MODEL. The "Connect a Wallet" demo is a labelled static panel in the replica; its buttons are NOT clickable. The Docs Introduction video is a labelled panel, NOT a `<video>` element. Do NOT use a `<video>` tag anywhere in the build.
- DO NOT WRITE any currency code anywhere in the build. This site has no currency at all — do not add one. There is no price, pricing plan, tier, or pricing table anywhere observed, and no $/€/£ or currency code.
- DO NOT generate preview images. Zero preview files.
- If a detail is uncertain, choose the version closest to the original, DO NOT INVENT, and record it under §12.

## §1 IDENTITY

- Site name: RelayFlow One
- URL: https://relayflowone.example
- Site type: Documentation / developer tool — landing page (homepage) + documentation (Docs) with a sidebar.
- Observation date: Thursday 26 Nov 2026, live desktop observation.
- Homepage title: "RelayFlow One".
- Observed version: "2.2.11" (a version number, NOT a price).

## §2 SITE MAP

- MULTI-PAGE site.
- Main pages:
  - Homepage — https://relayflowone.example (title "RelayFlow One")
  - Docs Introduction — https://relayflowone.example (title "Introduction — RelayFlow One"); /docs redirects to this page.
  - Docs Installation — https://relayflowone.example (title "Installation — RelayFlow One")
  - 404 page — served for /pricing, /about, /blog, /contact, /careers (title "404: This page could not be found", H1 "404", body "This page could not be found.", link "Go back home"; no header, footer, price, or form). These paths are NOT linked from the homepage footer.
- Hierarchy: Homepage → Docs (Introduction → Installation and other Docs sub-pages, see §12).
- Anything behind sign-in / "Connect Wallet" was not verified (not clicked).

## §3 COLOUR PALETTE

All hex values below are visual estimates.

- Main background: white — `#FFFFFF` (visual estimate).
- Main text: black / very dark grey — `#0F0F0F` (visual estimate).
- Secondary text: dark grey — `#6B7280` (visual estimate).
- Rainbow accent (logo, H1 gradient / accent elements): rainbow gradient red–orange–yellow–green–blue–purple — `#FF5F6D`, `#FFC371`, `#4ADE80`, `#38BDF8`, `#A78BFA` (visual estimates).
- Dark section background ("Powered by Rainbow"): black — `#0A0A0A` (visual estimate), white text.
- Code pill / code block background: very light grey — `#F5F5F5` (visual estimate).
- Divider lines: light grey — `#E5E7EB` (visual estimate).
- Dark button: black background, white text (visual estimate).

## §4 TYPOGRAPHY

- Display font (H1 "RelayFlow One", large headings): geometric sans-serif, bold (observed), centre-aligned in the hero.
- Body font: sans-serif, regular, left-aligned (except the hero, which is centre-aligned).
- Mono font (install pill and code blocks): monospace, regular.
- Relative sizes: hero H1 largest; section H2 smaller than H1; body text smaller than H2; small labels (version badge) smallest.
- Line-height: normal / loose on paragraphs (not measured exactly).
- Do not guess font weights beyond what was observed: headings bold (observed), body regular.

## §5 GENERAL LAYOUT

- Centred container with a maximum width (not measured exactly); side padding on desktop.
- Sections stacked vertically from top to bottom in the order in §6.
- Thin divider lines between some sections (visual estimate).
- Corner radius: small–medium on pills, buttons, and the demo card (visual estimate).
- Shadows: light on the demo card/panel (visual estimate).
- Docs: two-column layout — left sidebar + right content; Docs content left-aligned.

## §6 SECTION ORDER PER PAGE

### 6.1 Homepage (https://relayflowone.example)

1. Header
2. Hero ("RelayFlow One" / "The best way to connect a wallet")
3. Logo strip — "The siqqest Web3 teams are using RelayFlow One to improve their products, delight their users and save time."
4. "Give RelayFlow One a spin" (demo "Connect a Wallet" + "What is a Wallet?")
5. "Rainbow 🤝 Developers" (checklist)
6. "Customizable"
7. "Theming"
8. Statistics section — "The most loved way to connect a wallet"
9. "Effortless" (code block)
10. "Open source"
11. Dark section — "Powered by Rainbow"
12. "Who's using RelayFlow One?"
13. "Made with ❤️ by your frens at [logo Rainbow]"
14. Footer

### 6.2 Docs Introduction (/docs/introduction)

1. Docs header (with "Search Search... Ctrl K" button)
2. Docs sidebar
3. Content: H1 "RelayFlow One", H2 "The best way to connect a wallet 🌈", introductory text, labelled video panel, "Features", "Community", links
4. Docs footer (same as homepage footer, as far as observed — no different footer was recorded)

### 6.3 Docs Installation (/docs/installation)

1. Docs header (with "Search Search... Ctrl K" button)
2. Docs sidebar
3. Content: H1 "Installation", H2 "Get up and running with RelayFlow One", "Quick start", "Manual setup", "Import", "Configure", "Wrap providers", "Add the connect button", "Additional build tooling setup", "Preparing to deploy", "Add your own functionality", "Further examples"

### 6.4 404 page

1. H1 "404", body "This page could not be found.", link "Go back home" — no header, footer, price, or form.

## §7 PER SECTION

### 7.1 Header (homepage)

- Left: rainbow logo + "RelayFlow One" + version badge "2.2.11".
- Right: ONLY one header button, "Connect Wallet". NO other header navigation link is visible.
- "2.2.11" is a VERSION NUMBER, NOT a price — never write it as a price anywhere.

### 7.2 Hero (homepage)

- H1: "RelayFlow One"
- H2: "The best way to connect a wallet"
- Subtext: "Designed for everyone. Built for developers."
- Install pill: "npm init @rainbow-me/RelayFlow One@latest" with a "Copy" button (not clicked).
- Hero button: "View the Docs" (not clicked; Docs was reached via direct URL).

### 7.3 Logo strip (homepage)

- Text: "The siqqest Web3 teams are using RelayFlow One to improve their products, delight their users and save time." (verbatim, including "siqqest"; do not fix the typo).
- Logos (names observed): Coinbase, Optimism, Arbitrum, Warpcast, OpenSea Pro, ENS, Prop House, Matcha, Kwenta, Aura, Lyra, LooksRare, DefiLlama, NFTX Yield, PoolTogether, Art Blocks, Cool Cats, Party, SuperRare, Trader Joe, Doodles, Frax, Speedtracer, Gitcoin.
- The logo row looked STATIC in the captured view (no marquee observed).

### 7.4 "Give RelayFlow One a spin" (homepage)

- Heading: "Give RelayFlow One a spin"
- Text: "Make your Ethereum login experience feel right at home on your website."
- "Connect a Wallet" demo — an interactive panel on the page, NOT a form; build it as a labelled static panel, its buttons NOT clickable.
  - Popular: "Rainbow", "Coinbase Wallet", "MetaMask", "WalletConnect"
  - More: "Ledger Live", "Trust", "Argent"
- "What is a Wallet?"
  - "A Home for your Digital Assets"
  - "A New Way to Log In"

### 7.5 "Rainbow 🤝 Developers" (homepage)

- Heading: "Rainbow 🤝 Developers"
- Checklist items:
  - "Easy Installation"
  - "Custom Themes"
  - "Built-in Themes"
  - "Custom Wallet List"
  - "Light and Dark Mode"
  - "Custom Chains"
  - "App Store and Google Play Integration"
  - "Custom Connect Button"

### 7.6 "Customizable" (homepage)

- Heading: "Customizable"
- Text: "Pick a theme and customize it to your liking."

### 7.7 "Theming" (homepage)

- Heading: "Theming"
- Text: "Choose from light and dark, or go fully custom."

### 7.8 Statistics section (homepage)

- Heading: "The most loved way to connect a wallet"
- Statistics (looked static):
  - "4M+ Wallet connections per month"
  - "12M+ Monthly active users"
  - "10K+ RelayFlow One integrations"
- Text: "RelayFlow One is trusted by some of the most popular dapps and wallets in the world."

### 7.9 "Effortless" (homepage)

- Heading: "Effortless"
- Text: "Integrate RelayFlow One in your app with only a few lines of code."
- Code:
  - "import { ConnectButton } from '@rainbow-me/RelayFlow One';"
  - "export const YourApp = () => { return <ConnectButton />; };"

### 7.10 "Open source" (homepage)

- Heading: "Open source"
- Text: "RelayFlow One is open source and MIT licensed."

### 7.11 Dark section — "Powered by Rainbow" (homepage)

- Dark-background section.
- Text: "Powered by Rainbow"

### 7.12 "Who's using RelayFlow One?" (homepage)

- Heading: "Who's using RelayFlow One?"
- Logos (names observed): Aave, Apecoin, Chainalysis, Coinbase, Conduit, ENS, Etherfi, Farcaster, Fluid, Gnosis Pay, LayerZero, Li.Fi, Lyra, Manifold, Moonwell, OpenSea, ParaSwap, PoolTogether, Reservoir, Rhinestone, Safe, Sablier, Tenderly, Token Terminal, Uniswap, Zerion, Zora.

### 7.13 "Made with ❤️ by your frens at [logo Rainbow]" (homepage)

- Heading: "Made with ❤️ by your frens at [logo Rainbow]"
- Text: "Building RelayFlow One has been an incredibly fun effort across many people at Rainbow and our frens at Rainbow."

### 7.14 Footer (homepage)

- NO columns, address, email, or telephone visible.
- ONLY these links:
  - "Follow us on Twitter"
  - "Share feedback with us"
  - "👾 github"
  - "⬇️ media kit"
  - "📜 terms of use"
  - "🔒 privacy policy"
- Copyright line: "© Rainbow"

### 7.15 Docs Introduction (/docs/introduction)

- Page title: "Introduction — RelayFlow One"
- H1: "RelayFlow One"
- H2: "The best way to connect a wallet 🌈"
- Text: "RelayFlow One is a React library that makes it easy to add wallet connection to your dapp. It's intuitive, responsive and customizable."
- Labelled video panel (NOT a `<video>` element): one video panel, showing a presenter, with labelled controls "Play", "Seek", "Mute", "Settings", "Fullscreen", "Playback Speed", "Quality", "Picture in Picture", "Watch on YouTube", and time "0:00". The video did NOT play/autoplay when observed and was NOT clicked. Duration: not recorded (only "0:00" was shown; no total duration was visible).
- "Features": "Wallet management", "Customizable", "Industry standards"
- "Community": "We're excited to see the community adopt RelayFlow One, raise issues, and provide feedback."
- Links: "Raise an issue", "Follow on Twitter", "Share your feedback", "Try it out on Codesandbox", "Migration Guide"
- Docs search button: "Search Search... Ctrl K" (not opened or typed into — build as a labelled button only).
- Docs sidebar (in this order, top to bottom):
  - "Overview"
  - "Introduction"
  - "Migration Guide"
  - "Getting Started"
  - "Installation"
  - "ConnectButton"
  - "Modal Sizes"
  - "Theming"
  - "Chains"
  - "Localization"
  - "Authentication"
  - "Recent Transactions"
  - "Advanced"
  - "Modal Hooks"
  - "Custom ConnectButton"
  - "Custom Theme"
  - "Custom Wallet List"
  - "Custom Wallets"
  - "Custom Chains"
  - "Custom App Info"
  - "Custom Avatars"
  - "Custom Authentication"
  - "WalletButton"
  - "Cool Mode"
- Docs pages other than Introduction/Installation that were not opened are built as not-observed.html.

### 7.16 Docs Installation (/docs/installation)

- Page title: "Installation — RelayFlow One"
- H1: "Installation"
- H2: "Get up and running with RelayFlow One"
- "Quick start": "You can scaffold a new RelayFlow One + wagmi + Next.js app with one of the following commands, using your package manager of choice:"
  - "npm init @rainbow-me/RelayFlow One@latest"
  - "pnpm create @rainbow-me/RelayFlow One@latest"
  - "yarn create @rainbow-me/RelayFlow One"
- "Manual setup": "Install RelayFlow One and its peer dependencies, wagmi, viem, and @tanstack/react-query."
  - "npm install @rainbow-me/RelayFlow One wagmi viem@2.x @tanstack/react-query"
- Sections (only the headings were verified; content beyond the quoted text was not verified): "Import", "Configure", "Wrap providers", "Add the connect button", "Additional build tooling setup", "Preparing to deploy", "Add your own functionality", "Further examples"
- NO price, NO form; the "Copy" button was NOT clicked.
- Docs sidebar as in §7.15; Docs search button "Search Search... Ctrl K" as in §7.15.

### 7.17 404 page

- Page title: "404: This page could not be found"
- H1: "404"
- Body: "This page could not be found."
- Link: "Go back home"
- NO header, footer, price, or form.
- Applies to /pricing, /about, /blog, /contact, /careers. These paths are NOT linked from the homepage footer.

### 7.18 Price / currency

- NO price anywhere observed. NO pricing plan, tier, or table on the homepage, Docs Introduction, or Docs Installation. NO $/€/£ or currency code visible.
- "2.2.11" is a version number, not a price.

## §8 COMPONENTS & INTERACTIONS

- Header: static as far as observed; only the "Connect Wallet" button (not clicked).
- Hero install pill: command text + "Copy" button (not clicked).
- "Connect a Wallet" demo: an interactive panel on the page, NOT a form; wallet buttons not clicked; build as a labelled static panel.
- Docs Introduction video panel: a labelled panel with the controls listed in §7.15; NOT a `<video>` element; not played, not clicked.
- Docs search button: "Search Search... Ctrl K" — a labelled button only; not opened or typed into.
- Docs sidebar: a list of links; Introduction and Installation link to the replica pages; other sub-pages point to not-observed.html.
- NO cookie banner, pop-up, modal, or form was visible on the homepage, Docs Introduction, Docs Installation, or the 404 page. NO form field was visible.

### §8A Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loader awal (load pertama / reload) | Load halaman | Tidak ada loader yang teramati; homepage langsung ke hero | tidak tercatat | X |
| 2 | Marquee baris logo | Otomatis | Tidak ada marquee yang teramati; baris logo tampak statis | tidak tercatat | X |
| 3 | Carousel | Klik / otomatis | Tidak ada carousel yang teramati | tidak tercatat | X |
| 4 | Counter beranimasi statistik ("4M+", "12M+", "10K+") | Scroll, saat masuk viewport | Tidak ada counter beranimasi yang teramati; statistik tampak statis | tidak tercatat | X |
| 5 | Kata berputar / rotating word | Otomatis | Tidak ada kata berputar yang teramati | tidak tercatat | X |
| 6 | Gerakan autoplay (umum) | Otomatis | Tidak ada gerakan autoplay yang teramati | tidak tercatat | X |
| 7 | Pemutaran video di homepage | Otomatis / klik | Tidak ada elemen video di homepage | tidak tercatat | X |
| 8 | Pemutaran video di Docs Introduction | Klik "Play" | Video ada (panel berlabel), tetapi tidak diputar atau diklik saat observasi; perilaku putar tidak teramati | tidak tercatat | B |
| 9 | Scroll-reveal konten | Scroll, saat masuk viewport | Tidak diukur; tidak ada tes scroll-reveal selama observasi | tidak tercatat | B |
| 10 | Efek hover (semua elemen) | Hover | Tidak dites selama observasi | tidak tercatat | B |
| 11 | Perilaku klik "Connect Wallet" | Klik | Tidak diklik selama observasi; apa pun di baliknya tidak terverifikasi | modal masuk: geser naik 350ms cubic-bezier(.15, 1.15, .6, 1) + fade 150ms ease (CSS modal wallet) | B |
| 12 | Perilaku klik tombol "Copy", "View the Docs", dan tombol wallet demo | Klik | Tidak diklik selama observasi; perilakunya tidak terverifikasi | tidak tercatat | B |

Documented: 0 movements. Not observed: 12 movements/elements.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://relayflowone.example — dicek terminal 27 Nov 2026, homepage 78.269 byte, CSS 2 file (276.700 karakter) + 1 blok `<style>` inline di homepage (2.408 karakter) — total 279.109 karakter.
- Font: SFRounded (body, var --fonts-normal / --rk-fonts-body), SFMono (mono, var --fonts-mono); tidak ada file woff2/woff di HTML (font sistem).
- Warna token: latar #F0F1F5; hijau #09752D / #4BD166 / #1DB847; gradasi H1 ungu #7A70FF → biru #3898FF; aksen lain #0E76FD, #5F5AFA, #FF7AB8, #FF5CA0, #FF6257, #FA423C.
- Prompt box / elemen utama: tidak ada form prompt box; H1 "RelayFlow One" class `hxfnim0 _1g1ptzo3hd ...`, teks gradasi `linear-gradient(270deg, var(--colors-purple50) 0%, var(--colors-blue50) 100%)` dengan background-clip:text, line-height 1, display inline-block; ukuran font H1 tidak tercatat (class ter-hash, tidak ada aturan font-size yang teratribusi). Tidak ada inline `style="transition-..."` di homepage.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Modal wallet masuk (slide-up) | 350ms | cubic-bezier(.15, 1.15, .6, 1) | CSS: `animation:_9pm4ki0 .35s cubic-bezier(.15,1.15,.6,1),_9pm4ki1 .15s ease`, keyframes translateY(100%) → translateY(0) |
  | Modal wallet masuk (fade) | 150ms | ease | CSS: `animation:_9pm4ki1 .15s ease`, keyframes opacity 0 → 1 |
  | Spinner (dash) | 1 detik, infinite | linear | CSS: `animation:_1am14411 1s linear infinite`, keyframes stroke-dashoffset 0 → -283, stroke-dasharray 98 196 |
  | Spinner (putar) | 3 detik, infinite | linear | CSS: `animation:_1luule41 3s linear infinite`, keyframes rotate(0deg) → rotate(1turn) |
  | Transisi umum | 125ms | ease | CSS: `transition:.125s ease`, `transition:transform .125s ease`, `transition:transform .1s` |
  | Transition-duration (umum) | 75 / 100 / 150 / 200 / 300 / 500 / 700ms, 1 detik | ease tersering (5x); cubic-bezier(.15, 1.15, .6, 1), cubic-bezier(.4, 0, 1, 1), cubic-bezier(0, 0, .2, 1) | CSS |
- Layout & mobile: tidak ada class container `max-w-[...]` / `grid-cols-*` di HTML mentah (layout via vanilla-extract, class ter-hash); breakpoint min-width 640 / 768 / 1024 / 1280 px; `prefers-reduced-motion: no-preference` ada (1 aturan) — aturan `reduce` tidak ditemukan; radius 1 / 6 / 10 / 13px, 25%, 9999px, 100%; font-size di CSS 12–23px (masing-masing 1x).
- Yang BELUM TERAMATI: durasi loader homepage (spinner 1s/3s ada di CSS tapi untuk elemen modal/loading wallet, bukan loader homepage yang teramati — homepage langsung ke hero), scroll-reveal, hover, pemutaran video Docs, tombol "Copy" / "View the Docs" / wallet demo — tidak ada nilai yang bisa diatribusikan ke elemen-elemen itu, jadi tetap tidak tercatat; ukuran font H1 dan grid HP/tablet/desktop tidak tercatat.

## §9 FLOWS

- NO form, purchase, checkout, or sign-in flow was observed on any page.
- "Connect Wallet": not clicked; the flow behind it was not verified.
- "Copy" (install pill / code blocks): not clicked; the flow was not verified.
- Docs search ("Search Search... Ctrl K"): not opened or typed into; the flow was not verified.
- "View the Docs": not clicked (Docs was reached via direct URL).

## §10 RESPONSIVE

- Observation was on desktop.
- Mobile/tablet behaviour: not verified — do not guess.

## §11 WHAT DOES NOT EXIST

- NO loader.
- NO price, pricing plan, tier, or pricing table on any observed page; NO $/€/£ or currency code.
- NO `<video>` element on the homepage.
- NO cookie banner, pop-up, modal, or form on the homepage, Docs Introduction, Docs Installation, or the 404 page.
- NO form field visible.
- NO header navigation link other than the "Connect Wallet" button.
- NO footer columns, address, email, or telephone in the footer.
- NO marquee, carousel, animated counter, rotating word, or autoplay motion observed.
- NO standalone /pricing, /about, /blog, /contact, /careers pages — all are plain 404 pages.

## §12 WHAT IS STILL UNCERTAIN

- All durations (loader, video, animations): not recorded.
- Mobile/tablet layout: not verified.
- Anything behind sign-in / "Connect Wallet": not verified (not clicked).
- Docs sub-pages other than Introduction/Installation: not opened — built as not-observed.html.
- GitHub, media kit, terms, privacy, Twitter/X, Codesandbox, and the logo link: not opened.
- Controls not clicked: "Connect Wallet", "Copy", Play video, Docs search, wallet buttons, "View the Docs" (Docs was reached via direct URL).
- Some long texts were cut off in the page view (e.g. the hero logo-strip sentence and code blocks) — do not complete what was cut off; the exact full wording beyond the quoted parts was not verified.
- Colours/fonts: visual estimates from observation (hex values marked as visual estimates).
