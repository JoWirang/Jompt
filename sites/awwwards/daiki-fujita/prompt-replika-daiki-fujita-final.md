# Final Replica Prompt — Klara Holm House

- URL: https://klaraholmhouse.example
- SITE TYPE: Portfolio (web/interactive designer, Tokyo)
- Observation date: 26 Nov 2026
- hex is a visual estimate

Source of truth: the visual inspection report at `~/workspace/replika-website-270/inspeksi-visual-batch4-2026-11-26.md`, section "## 20. Klara Holm House" and "Catatan penutup". If a text fetch contradicts it, the inspection report wins. Do not invent facts not in the report — anything unverified must be written honestly as unverified / not recorded.

## Role

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends, able to analyse and rebuild a website to match the original exactly 1:1.

## Goal

Rebuild Klara Holm House (https://klaraholmhouse.example) so it matches the original EXACTLY 1:1 — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "improving" anything.

## Rules

- The audit prompt is NOT the replica prompt. Record facts, then rebuild from those notes.
- Work in phases: identify the site type → observe → specify → build → verify. Do not build before observation is done and the specification is written.
- Copy text VERBATIM. Do not paraphrase, summarise, change capitalisation, or change punctuation. Text that is all-caps in the original stays all-caps.
- DO NOT FIX ORIGINAL TYPOS/SPELLING. The About headline writes "memory" in lowercase — copy it exactly: "I DESIGN AND BUILD WEBSITES THAT STAY WITH YOU LIKE A memory — WHERE WEB, 3D, MOTION AND INTERACTION BECOME ONE EXPERIENCE."
- DO NOT CHANGE NUMBERS OR DATES. "01 / 03", "15 awards", "2026", "2025", "©2026" stay as observed.
- DO NOT ADD ANYTHING: no extra section, page, text, button, form, popup, cookie banner, newsletter, badge, eyebrow label, marquee, arrow icon, or decoration not in the specification.
- DO NOT CHANGE THE INTERACTION MODEL. The Works section is a scroll-pinned horizontal carousel, not a click carousel. All nav links are single-page anchors — there are no separate Work/About/Contact pages.
- DO NOT MOVE ELEMENTS. A date or label that belongs to one section stays in that section.
- DO NOT FREEZE TRANSIENT ANIMATION. Do not invent hover effects (hover was not tested).
- If a detail is uncertain, choose the version closest to the original, DO NOT INVENT, and write it in the "YANG BELUM PASTI" (unverified) section.
- NO preview image — do not generate any image. No audio file — the BGM is only a text credit on the entry gate, as in the original.

## 1. Identity

- Site: Klara Holm House — portfolio of a web/interactive designer, Tokyo.
- URL: https://klaraholmhouse.example
- Observation date: 26 Nov 2026.
- Language: English (main text) + parallel Japanese in the About section and in the Dream-mode rules.
- There is no price or currency anywhere on the site; there is no shop.

## 2. Sitemap

- Single-page site (anchors) + case-study dialog (same URL, overlay) + one linked external live site.
- All nav links are single-page anchors — no separate Work/About/Contact pages.
- `./#top` (logo "Klara Holm House"), `./#work` (Selected Works), `./#about` (About), `./#contact` (Contact/footer).
- Case-study dialog opens from the "Open …" buttons on the Works cards, same URL.
- External live site: https://klaraholmhouse.example — black page with particle starburst, "INCEPTURE", "01", "1/3", nav "Klara Holm House" / "ABOUT", "X ©2025", projects "01 INCEPTURE", "02 Klara Holm House", "03 RIHRIN JAPAN". Note it only; do not rebuild it as a replica page.
- No login / paywall pages.

## 3. Colour palette (hex is a visual estimate)

| Colour | Approx. hex | Used for |
|---|---|---|
| Black | #000000 | Loader screen, entry gate, Dream overlay, Dream game world (dark purple), external live site |
| Pale cream | #F2EFE9 | Homepage background in Wake mode |
| White / off-white | #FFFFFF | Text on dark backgrounds, glass shard |
| Dark navy | #0E1B33 | (05) AWARDS section |
| Dark purple | #2A1A4A | Dream-mode 3D game world |
| Grey text | #6B6B6B | Secondary / label text (estimate) |
| Black text | #111111 | Main text on cream background |

No dominant bright accent colour was verified; the main visual is a large transparent glass/ice 3D shard.

## 4. Typography

- Display font: grotesque sans-serif, uppercase for large headlines — medium weight (observed), not extra-bold.
- Body font: sans-serif, regular, for English and Japanese paragraphs.
- Label/mono font: small caps / wide tracking for labels such as "WEB & INTERACTIVE DESIGNER — TOKYO" and numbering "(01)".
- Hero H1: "Sites for waking. Worlds for dreaming. Klara Holm House, web and interactive designer, Tokyo."
- About headline: all caps except the lowercase word "memory" — copy exactly as written above.
- Alignment: mostly left-aligned; "SAY HELLO." is huge in Contact; the "[ ENTER ]" button is centred on the gate.
- Exact pixel sizes and line-heights were not recorded.

## 5. General layout

- One long page, full-bleed with side padding (exact values not recorded).
- Fixed top nav; "WAKE / DREAM" toggle fixed at bottom centre.
- Sections numbered "(01)" to "(06)".
- Works is a pinned horizontal-scroll carousel.
- Corner radius: small / near 0 (visual estimate); shadows: not recorded.
- A large glass/ice 3D shard floats on the right of the hero and reappears in About, Works, Awards, and Contact.

## 6. Section order (top to bottom, Wake mode)

1. Loader (black screen + three-digit counter)
2. Entry gate (black screen + "[ ENTER ]" button)
3. Fixed nav + hero (H1, labels, "SCROLL TO EXPLORE" button, "X ↗" link, large 3D glass shard on the right)
4. (01) ABOUT
5. (02) DISCIPLINES (six rows)
6. (03) SELECTED WORKS (pinned horizontal carousel, counter "01 / 03")
7. (04) Dream mode (dark overlay "LIBER SOMNII" — opened from the "DREAM" toggle)
8. (05) AWARDS (dark navy section, "15 awards", large glass shard showing "15")
9. (06) CONTACT / footer ("SAY HELLO.", email, X link, "STILL AWAKE? — ENTER THE DREAM →", copyright, "BACK TO TOP ↑")
10. Case-study dialog (overlay, same URL — opened from Works cards)

## 7. Per section

### 7.1 Loader

- A loader EXISTS. Every load starts on a plain black screen with a three-digit counter at bottom right WITHOUT a % sign, logo, or any other visible text.
- Observed counter snapshots: "089" (first load), "090" (reload 1), "088" then "090" (reload 2).
- Duration varies, only roughly measured: ~10 seconds first load, ~8 seconds reload 1, ~18 seconds reload 2 (appeared to stall at "090").
- Start/end values of the counter were not seen.
- There is NO: % sign, logo, loading text, progress bar, or spinner.

### 7.2 Entry gate

- After the loader comes a black entry gate, not the homepage.
- Button "[ ENTER ]" in the centre — the only prominent element in the screenshot.
- The page also contains (not prominent):
  - "Klara Holm House — Web & Interactive Designer"
  - "BGM “Nocturne in E-flat major, Op. 9, No. 2” — Frédéric Chopin"
  - "Sound on — turn it off"
  - "WAKING THE WORLD"
  - "©2026"
- Clicking "[ ENTER ]" opens it, with sound on by default.

### 7.3 Nav (fixed)

- "Klara Holm House" (./#top), "WORK" (./#work), "ABOUT" (./#about), "SOUND ON" (sound control; on by default after entry), "CONTACT" (./#contact).
- "WAKE / DREAM" toggle fixed at bottom centre.
- All nav links are single-page anchors.

### 7.4 Hero

- Pale cream background (Wake mode).
- Label: "WEB & INTERACTIVE DESIGNER — TOKYO"
- H1: "Sites for waking. Worlds for dreaming. Klara Holm House, web and interactive designer, Tokyo."
- Labels: "WEB · MOTION", "INTERACTION · 3D · UI/UX"
- Button: "SCROLL TO EXPLORE"
- Link: "X ↗"
- Large floating glass/ice 3D shard on the right.

### 7.5 (01) ABOUT

- Headline verbatim (note lowercase "memory"): "I DESIGN AND BUILD WEBSITES THAT STAY WITH YOU LIKE A memory — WHERE WEB, 3D, MOTION AND INTERACTION BECOME ONE EXPERIENCE."
- English paragraph (opening verbatim): "I work across the digital fields of web design, UI/UX, 3D, interaction, and motion…" (the full paragraph was not recorded word for word in the report — only its opening; the replica uses the verified opening and marks the rest as not recorded).
- Parallel Japanese paragraph (exact wording not recorded word for word in the report).
- The glass 3D shard moves with scroll in this section.

### 7.6 (02) DISCIPLINES

Six rows, all shown at once:

- "(01) WEB DESIGN — SITES PEOPLE REMEMBER"
- "(02) UI/UX — CLARITY YOU CAN FEEL"
- "(03) 3D — SPACE, LIGHT AND MATERIAL"
- "(04) INTERACTION — THINGS THAT ANSWER BACK"
- "(05) MOTION — TIME AS A DESIGN TOOL"
- "(06) LOGO & GRAPHIC — MARKS THAT HOLD A WORLD"

### 7.7 (03) SELECTED WORKS

- Pinned horizontal carousel with counter "01 / 03".
- Three cards:
  1. "PORTFOLIO V2" — 2026 — "Web Design / 3D / Motion / Interaction / Game Design / Development"
  2. "INCEPTURE" — 2025 — "Web Design / 3D / Motion / Interaction / Development"
  3. "PORTFOLIO V1" — 2025 — "Web Design / Logo Design / Graphic Design / Development"
- Each card has "OPEN THE MEMORY" and an "Open …" button.
- Floating pixelated-shard button: "Play Retro, an 8-bit version of the dream" — appeared disabled in the Wake view that was checked.

### 7.8 (04) Dream mode

- Switching the toggle to "DREAM" opens a dark overlay.
- Title: "LIBER SOMNII"
- 3D book with: "How to play", "Move", "Use WASD or the mouse. Nightmares cost life; at zero, you wake.", "TURN THE PAGE →", "START [ESC]".
- Seven rules (each with Japanese — Japanese wording not recorded word for word): "Move", "Attack", "Gather", "Grow", "Fuse", "Overdrive", "Reclaim".
- Pressing Esc actually STARTS the game instead of exiting: a dark purple 3D world with a glowing figure and HUD: "LEVEL · 1", "100", "00:00", "Memories 0 of 3", "Pause", "Sound off", "MOVE / CLICK / SPACE OVERDRIVE".
- Clicking "WAKE" returns to the light site.
- Full gameplay was not verified (only the first seconds were observed).

### 7.9 (05) AWARDS

- Dark navy section. "15 awards".
- 2026 Portfolio v2: "FWA of the Day" (The FWA), "Site of the Month" (CSS Winner), "Site of the Day" (CSS Winner), "Muzli Picks Honor" (Muzli).
- 2025 INCEPTURE: "FWA of the Day" (The FWA), "Special Kudos" (CSS Design Awards), "Best UI Design" (CSS Design Awards), "Best UX Design" (CSS Design Awards), "Best Innovation" (CSS Design Awards), "Site of the Day" (CSS Winner).
- 2025 Portfolio v1: the same CSS Design Awards set ("Special Kudos", "Best UI Design", "Best UX Design", "Best Innovation") plus CSS Winner "Site of the Day".
- Large glass shard showing "15" with orbiting text: "THE FWA · CSS WINNER · MUZLI · CSS DESIGN AWARDS".

### 7.10 (06) CONTACT / footer

- "SAY HELLO." (huge)
- "Send an email ↗" (mailto:hello@klaraholmhouse.example)
- "ELSEWHERE — X ↗" (https://klaraholmhouse.example)
- "STILL AWAKE? — ENTER THE DREAM →"
- "© 2026 Klara Holm House"
- "BACK TO TOP ↑"

### 7.11 Case-study dialog (Portfolio v1 — the only one opened)

- Opened from "Open Portfolio v1"; same URL.
- "(CASE STUDY) 03/03", "PORTFOLIO V1", "BUILT WITH Framer · React", "YEAR 2025", "ROLE Web Design / Logo Design / Graphic Design / Development", live link "klaraholmhouse.example ↗" (https://klaraholmhouse.example), "NEXT PROJECT 01/03 Portfolio V2".
- Closed with Escape (clicking its close control was rejected as covered — the close control's visual position was not verified).
- Its large image visually shows the wordmark "INCEPTURE".
- The Portfolio v2 and Incepture case-study dialogs were NOT opened during observation — their contents are unverified.

## 8. Components & interactions

- Three-digit counter loader without % → "[ ENTER ]" gate → click opens the Wake homepage, sound on by default.
- Single-page anchor nav (scrolls to sections).
- "WAKE / DREAM" toggle fixed at bottom centre.
- Works: pinned horizontal carousel; counter advances 01/03 → 02/03 → 03/03 on scroll.
- Large glass 3D shard floats/rotates and moves with scroll in hero, About, Works, Awards, Contact.
- Circular text orbits the shard.
- Small pixelated shard follows the cursor.
- "Play Retro, an 8-bit version of the dream" button appeared disabled in the Wake view checked.
- Dream mode: dark "LIBER SOMNII" overlay + 3D book; Esc starts the game (not exit); game HUD; "WAKE" returns to the light site.
- Case-study dialog: opened from "Open …" buttons; closed with Escape.
- BGM: plays after entry; 5 seconds of listening confirmed audio without speech; credited to Chopin "Nocturne in E-flat major, Op. 9, No. 2"; "SOUND ON" control is on by default after entry. NO audio file in the replica — the credit is only gate text, as in the original.
- Scroll-reveal sections.
- Hover effects: not tested during observation.

### §8A Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Counter loader tiga digit | Load halaman | Counter tiga digit di kanan bawah layar hitam naik tanpa tanda % (snapshot "088", "089", "090") | tidak tercatat | V |
| 2 | Gerbang "[ ENTER ]" muncul | Setelah loader selesai | Layar hitam berganti ke gerbang masuk dengan tombol "[ ENTER ]" di tengah | tidak tercatat | V |
| 3 | Klik "[ ENTER ]" membuka homepage | Klik "[ ENTER ]" | Gerbang terbuka ke homepage mode Wake, suara on secara default | tidak tercatat | V |
| 4 | BGM mulai setelah masuk | Klik "[ ENTER ]" | Musik latar main (terdengar 5 detik, tanpa speech), dikreditkan ke Chopin "Nocturne in E-flat major, Op. 9, No. 2" | tidak tercatat | V |
| 5 | Scroll-reveal section | Scroll, saat masuk viewport | Section muncul saat di-scroll ke viewport | tidak tercatat | V |
| 6 | Works carousel horizontal yang di-pin | Scroll | Section Works menempel sementara kartu bergeser horizontal; counter maju 01/03 → 02/03 → 03/03 | tidak tercatat | V |
| 7 | Shard kaca 3D hero mengambang/berputar | Otomatis / terus-menerus | Shard kaca/es 3D besar di kanan hero mengambang dan berputar | tidak tercatat | V |
| 8 | Shard bergerak mengikuti scroll | Scroll | Shard kaca besar bergerak mengikuti scroll di hero, About, Works, Awards, dan Contact | tidak tercatat | V |
| 9 | Teks melingkar mengorbit shard | Otomatis / terus-menerus | Teks melingkar mengorbit shard (di Awards: "THE FWA · CSS WINNER · MUZLI · CSS DESIGN AWARDS" mengorbit angka "15") | tidak tercatat | V |
| 10 | Shard pixelated kecil mengikuti kursor | Gerakan kursor | Shard pixelated kecil mengikuti posisi kursor | tidak tercatat | V |
| 11 | Toggle DREAM membuka overlay | Klik toggle "DREAM" | Overlay gelap "LIBER SOMNII" dengan buku 3D terbuka | tidak tercatat | V |
| 12 | Esc memulai game Dream | Tekan Esc di overlay Dream | Esc justru memulai game, bukan keluar: dunia 3D ungu gelap dengan figur bercahaya dan HUD muncul | tidak tercatat | V |
| 13 | Klik "WAKE" kembali ke situs terang | Klik "WAKE" | Game/overlay Dream tertutup, kembali ke homepage mode Wake | tidak tercatat | V |
| 14 | Dialog case-study Portfolio v1 terbuka | Klik "Open Portfolio v1" | Dialog "(CASE STUDY) 03/03 — PORTFOLIO V1" terbuka di URL yang sama | tidak tercatat | V |
| 15 | Dialog case-study ditutup | Tekan Escape | Dialog tertutup dengan Escape | tidak tercatat | V |
| 16 | Nav anchor scroll ke section | Klik tautan nav | Halaman scroll ke section tujuan (klik "ABOUT" terverifikasi scroll ke section About) | tidak tercatat | V |
| 17 | Hover state (semua elemen) | Hover | Efek hover tidak dites selama observasi | tidak tercatat | B |
| 18 | Fungsi "PLAY RETRO" | Klik tombol "Play Retro, an 8-bit version of the dream" | Tombol tampak disabled di view Wake yang dicek; fungsinya tidak terverifikasi | tidak tercatat | B |
| 19 | Gameplay Dream di luar detik pertama | Di dalam game Dream | Gameplay di luar detik pertama tidak teramati | tidak tercatat | B |
| 20 | Dialog case-study Portfolio v2 | Klik "Open Portfolio v2" | Dialog tidak dibuka selama observasi; isinya tidak terverifikasi | tidak tercatat | B |
| 21 | Dialog case-study INCEPTURE | Klik "Open Incepture" | Dialog tidak dibuka selama observasi; isinya tidak terverifikasi | tidak tercatat | B |
| 22 | "TURN THE PAGE →" di buku Dream | Klik "TURN THE PAGE →" | Halaman buku tidak dibalik/dites selama observasi | tidak tercatat | B |
| 23 | BGM loop / durasi BGM | Setelah masuk | Apakah BGM loop atau berapa durasinya tidak terverifikasi | tidak tercatat | B |
| 24 | Layout / transisi mobile | Ukuran layar kecil | Layout mobile/responsive tidak terverifikasi | tidak tercatat | B |
| 25 | Pemutaran video | — | Tidak ada video di situs: tidak ada elemen video, player, kontrol, atau durasi di view mana pun | tidak tercatat | X |
| 26 | Cookie banner / pop-up newsletter / form | — | Tidak ada cookie banner, pop-up newsletter, atau form di mana pun | tidak tercatat | X |
| 27 | Loader bermerek / dengan % | — | Tidak ada loader dengan logo, teks loading, atau tanda % — hanya counter tiga digit polos | tidak tercatat | X |

Terdokumentasi: 16 gerakan. Belum teramati: 11 gerakan/elemen.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://klaraholmhouse.example — dicek terminal 27 Nov 2026, homepage 191.015 byte. Situs Framer (React): TIDAK ada file CSS eksternal situs — seluruh CSS situs inline di 10 blok `<style>` di homepage, total 134.782 karakter. Selain itu ada 3 file CSS Google Fonts yang ter-link: `gf-main.css` (10.907 byte, Inter Tight / Instrument Serif / DM Mono), `gf-noto.css` (456.260 byte, Noto Sans JP — besar karena subset per-glyph), `gf-mono.css` (1.680 byte, DM Mono).
- Font: "Inter Tight" (400/500/600), "Instrument Serif" (regular + italic), "DM Mono" (400/500), "Noto Sans JP" (400/500/600/700) — semua via Google Fonts. Font-family di CSS: `"Inter Tight", "Helvetica Neue", Helvetica, Arial, "Noto Sans JP", system-ui, sans-serif` (body) dan `"Instrument Serif", "Times New Roman", Georgia, "Noto Sans JP", serif` (serif).
- Warna token: `#000`, `#fff`, `#121212`, `#ECEAE4` (krem), `#ff9ee8`, `#b98cff`, `#7df9ff` (mode Dream), `#231a58`, `#ffe38f`.
- Prompt box / elemen utama: tidak ada form prompt di situs ini. Satu inline `style="...transition..."` di HTML mentah: `transition:transform .6s cubic-bezier(.19,1,.22,1)` pada elemen absolut (translate3d). Variabel easing situs: `--ease: cubic-bezier(.19,1,.22,1)`.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Reveal konten (`[data-rv].in`, animasi `awca`) | 1,2s / 1,3s | var(--ease) = cubic-bezier(.19,1,.22,1) | inline `<style>` homepage |
  | Reveal caption (`.a12-pcap.in`, animasi `a12cap`) | 700ms (delay 70ms pada satu varian) | var(--ease) | inline `<style>` homepage |
  | Tag (animasi `a12tag`) | 500ms | var(--ease) | inline `<style>` homepage |
  | Langit Dream (animasi `a12sky`) | 24s, infinite, alternate | ease-in-out | inline `<style>` homepage |
  | Putar dot (`.a12-dropspin` / `.ds-dropspin`, animasi `a12DotSpin` / `dsDotSpin`) | 7s, infinite | linear | inline `<style>` homepage |
  | Napas dot (animasi `a12DotBreath` / `dsDotBreath`) | 3,6s, infinite | cubic-bezier(.4,0,.2,1) | inline `<style>` homepage |
  | Riak dot (animasi `a12DotRip` / `dsDotRip`) | 3,6s, infinite | cubic-bezier(.16,.84,.3,1) | inline `<style>` homepage |
  | Mouse indicator (animasi `a12Mouse`) | 1,9s, infinite | cubic-bezier(.45,0,.3,1) | inline `<style>` homepage |
  | Grain (animasi `a7grain`) | 900ms, infinite | steps(5) | inline `<style>` homepage |
  | Riak kursor mode Dream (`.a7-cursor[data-mode=dream]`, animasi `a7rip`) | 2,4s, delay 300ms, infinite | cubic-bezier(.2,.7,.3,1) | inline `<style>` homepage |
  | Indikator suara header (animasi `awSndIn`) | 900ms | cubic-bezier(.22,1,.36,1) | inline `<style>` homepage |
  | Dialog/case-study masuk (animasi `ds-odc-in` / `ds-odc-tx`) | 500ms / 450ms (delay 80ms) | cubic-bezier(.2,.8,.2,1) | inline `<style>` homepage |
  | Hidup-mati nyawa game (`dsLifeLow`) | 1,1s, infinite | ease-in-out | inline `<style>` homepage |
  | Transition umum (opacity) | 200–450ms | bervariasi (var(--ease), cubic-bezier(.4,0,.2,1), cubic-bezier(.45,0,.2,1), cubic-bezier(.37,0,.13,1)) | inline `<style>` homepage |
  | Transition transform | 500–700ms | var(--ease) | inline `<style>` homepage |
  | Transition background-size / border-color | 700–900ms | var(--ease) | inline `<style>` homepage |
  | Easing tersering | `ease` (54x), cubic-bezier(.22,1,.36,1) (7x), cubic-bezier(.4,0,.2,1) (6x) | — | inline `<style>` homepage |
  | Keyframes | `a12DotBreath`, `a12DotRip`, `a12DotRip2`, `a12DotSpin`, `a12Mouse`, `a12cap`, `a12film`, `a12sky`, `a12tag`, `a7crise`, `a7grain`, `a7rip`, `awSndIn`, `awca`, `ds-odc-in`, `ds-odc-tx`, `dsDotBreath`, `dsDotRip`, `dsDotRip2`, `dsDotSpin`, `dsLifeLow`, `dsTglIn` | — | inline `<style>` homepage |
- Layout & mobile: bukan Tailwind (tidak ada class `max-w-[...]` / `grid-cols-...` di HTML). Breakpoint: `max-width: 759px` (11 aturan), `640px` (5); `min-width: 760px` (5), `1025px` (5); `min-width: 1440px`, `810–1439.98px`, `max-width: 809.98px`. H1 ADA di HTML mentah (1): `<h1 class="a12-name a13b-mq" aria-label="Sites for waking. Worlds for dreaming. Klara Holm House, web and interactive designer, Tokyo.">` — huruf dipecah per-span (`.fx-c`, offset `--k` per huruf). Font-size tersering di CSS: 11px (8x), 13px (7x), 12px (4x), 16px (4x); hero memakai vw (9vw, 10.4vw). Radius tersering: 999px (6x), 50% (6x). `prefers-reduced-motion: reduce` ada (6 aturan).
- Yang BELUM TERAMATI: nama-nama animasi Framer di atas (mis. `ds-odc-in`, `awca`, `a12cap`) tidak bisa dipetakan dengan pasti ke baris §8A tertentu dari nama class-nya saja — pemetaan ke gerakan spesifik (loader counter, shard 3D, carousel Works, dialog case-study) akan jadi tebakan, jadi semua baris §8A tetap `tidak tercatat`; loader counter dan gerbang "[ ENTER ]" tidak ada di HTML mentah (di-render JS); shard 3D digerakkan canvas/WebGL, bukan CSS. Tidak ada class container/grid yang bisa dibaca untuk mobile (HP/tablet/desktop tidak tercatat dari class).

## 9. Flows

- Entry: load → black counter loader → "[ ENTER ]" gate → click → Wake homepage (sound on by default, BGM plays).
- Navigation: click nav anchor → scroll to section (WORK / ABOUT / CONTACT); click logo → top of page.
- Works: scroll in Works section → cards shift horizontally, counter 01/03 → 02/03 → 03/03; click "Open …" → case-study dialog; Escape → dialog closes.
- Dream: click "DREAM" toggle → "LIBER SOMNII" overlay → press Esc (or START) → game starts (purple world + HUD) → click "WAKE" → back to the light site.
- Contact: click "Send an email ↗" → mailto:hello@klaraholmhouse.example; click "X ↗" → https://klaraholmhouse.example click "STILL AWAKE? — ENTER THE DREAM →" → Dream mode; click "BACK TO TOP ↑" → top of page.
- No purchase, form, checkout, or sign-up flow exists.

## 10. Responsive

- Observation was on desktop (cloud browser).
- Mobile/tablet layout: not verified during observation — do not guess.

## 11. What does NOT exist

- No price or currency anywhere; no shop.
- No video (no video element, player, control, or duration in any view).
- No cookie banner, newsletter pop-up, or form anywhere.
- No separate Work/About/Contact pages (all single-page anchors).
- No branded loader / % sign / progress bar / spinner.
- No audio file included in the replica (BGM is text credit only).
- No Add to Cart / Buy / checkout button.

## 12. What is still uncertain

- Exact loader timing and the full counter range (start/end values not seen; duration only roughly ~8–18 seconds).
- Loader stall at "090" (~18 seconds) on reload 2 — observed anomaly, cause unverified.
- Esc actually starts the Dream game instead of exiting — observed counter-intuitive behaviour; the replica imitates it as far as possible (START button starts the game; Esc inside the game opens pause — see the diff report).
- "PLAY RETRO" button appeared disabled in the Wake view checked; its function is unverified.
- Portfolio v2 and Incepture case-study dialogs were not opened (only Portfolio v1) — contents unverified.
- Whether the BGM loops or how long it is — unverified.
- Hover effects — not tested.
- Mobile layout — unverified.
- Full wording of the About English paragraph (only its opening was recorded) and the parallel Japanese paragraph — not recorded word for word.
- Japanese wording of the seven Dream rules — not recorded word for word.
- Dream gameplay beyond the first seconds — unverified.
- "TURN THE PAGE →" — not tested.
- In some views the browser image check flagged 1–2 images as failing to decode while screenshots still showed artwork — no conclusion of broken images was drawn.

## Build (from this specification only)

- Build one long single page: `index.html` + `style.css` + `script.js`. All JS in the external `script.js` (NO inline script).
- Loader MUST be a black screen + three-digit counter WITHOUT % followed by the "[ ENTER ]" gate — do not build any other branded loader.
- BGM: do NOT include any audio file; only record the Chopin credit in the gate text as in the original (and the "SOUND ON" label as in the original).
- Dream mode: simulate as a dark overlay with HUD ("LEVEL · 1", "Memories 0 of 3") without full gameplay; honestly note in the specification that full gameplay was not verified.
- 3D shard: simulate with simple CSS/canvas shapes (not full WebGL) and note it in the diff report.
- "PLAY RETRO" shown as disabled, with a note.
- Case-study dialog v1 complete; v2/Incepture dialogs shown only as a "tidak terverifikasi" note.
- All animation durations are "tidak tercatat" — if the build needs a value, pick a reasonable one and DISCLOSE it as an assumption in the diff report.
