# SyncHarbor 84 — Food Culture Platform Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds editorial, sticker-and-stamp styled culture sites exactly as observed, without redesigning anything.

## Goal
Build a 1:1 replica of SyncHarbor 84 (syncharbor84.example), a fictional independent food culture platform about the flavours of Taiwan. One `index.html` with two views: the home page (hero slideshow, About, Podcast carousel, "Pickup" featured grid, giant-word footer) and the About page (hash route `#/about`, top part only). Bilingual copy (English and Traditional Chinese) verbatim.

## Rules
- Copy every visible string verbatim, including the Chinese titles and the "ft." credits.
- Add nothing: no newsletter, cookie banner, modal, login, extra sections or overlay menu content.
- Colours: light grey field, white, black, strong pure red for stamps, lines, headings and the button; food photos in full colour. Fonts: a plain bold grotesk sans for big headings and footer words, a small plain sans for body and card titles, an outlined red "rubber stamp" lettering for the wordmark; use generic font stacks only.
- Replace every photo with a CSS gradient placeholder of the same subject and tone.
- Only two hero slides were observed (onions in a red mesh bag, then pale noodles on a metal tray); do not invent the other three.
- Only desktop was observed.

---

# Replica Specification

## §1 Identity
Name "SyncHarbor 84"; centred header mark "台灣/風味學"; site type: independent food culture platform rooted at the table (research, conversations and audio storytelling about Taiwanese taste). Languages: English and Chinese. No login gate, age gate, cookie banner or modal.

## §2 Header (sticky)
- Stays pinned to the top while scrolling; white text over the hero, black text over the light grey sections.
- Left: "≡ menu". Centre: "台灣/風味學" (white over the hero, red over the sections). Right: "search" with a magnifier icon, a thin vertical divider, "中文" and "English" ("English" is pale grey when not hovered).
- Hover: "menu" and "search" show no visible change; hovering "English" turns it from pale grey to red (instant swap). No menu opens on hover. The overlay menu items were never seen in the collapsed header; do not build an overlay.

## §3 Hero slideshow
- Full-screen photo slideshow with a tilted, outlined red "SyncHarbor 84" stamp in the centre.
- Slide 1: pale onions in a red mesh bag. Slide 2: a heap of pale noodles on a metal tray. Loops onion → noodles → onion.
- Autoplay every 4.2 s with a 0.9 s cross-fade, looping.

## §4 About
- Light grey field with a thin red diagonal line running down from the header through the section.
- Small red stamp: "About Us".
- Text (four lines): "SyncHarbor 84 is an independent food culture platform rooted at the table. / Born from a community engaged in Taiwan's food culture, we explore / its rich flavors and build a shared language through research, / conversations, and storytelling."
- Red button: "More about SyncHarbor 84" (opens the About view).

## §5 Podcast
- Very large red heading "Podcast" with a small red stamp "Taiwanese Food Stories".
- One row of seven illustrated episode cards with "<" and ">" arrows at the edges (drag carousel, no autoplay; 0.45 s slide on arrow press):
  - "FESTIVAL FOODS OF TAIWAN (PART II)" / "ft. 林曉帆" / "和神明吃飯的日子（下）普渡與歲末祭儀" — "EP07" (marked with a red vertical line).
  - "FESTIVAL FOODS OF TAIWAN (PART I)" / "ft. 林曉帆" / "和神明吃飯的日子（上）年夜飯到媽祖遶境" — "EP06".
  - "FOOD AND THE RITUALS OF LIFE" / "ft. 周遠山" / "食物如何陪我們走過一生？紅蛋、發糕與人生禮俗" — "EP05".
  - "CULTIVATING TASTE IN TAIWAN" / "ft. 許明哲Leo" / "我們能為「台灣味」辦一所學校嗎？" — "EP04".
  - "WHO SHAPES OUR TASTE" / "ft. 蔡文昊 & 李若晴" / "美味誰來說？美食評論的多元樣貌" — "EP03".
  - "EATING AS A DAILY CHOICE" / "ft. 方靜宜" / "入口之前被我們忽略的事：日常飲食的感官練習" — "EP02".
  - "THE MAKING OF TAIWANESE TASTE" / "ft. 何振宇" / "台味餐桌吃什麼？台灣味的前世今生" — "EP01".

## §6 Featured Content ("Pickup")
- Very large red heading "Pickup" with a small red stamp "Featured Content".
- Grid of 10 items, each a tilted food photo, a long title and the label "FLAVOR ATLAS 風味索引":
  1. "Peanut Brittle: From hard and crunchy to crumbly or melt-in-your-mouth, which style do you prefer?"
  2. "Mooncakes: Savory, Sweet, and Flaky! From Mung Bean Pastries to Egg Yolk Pastries, How Did Taiwanese Mooncakes Become What They Are Today?"
  3. "Traditional Indigenous Grain Wines: It's Not About Getting Drunk. This Tipsy Experience is a Medium for Communicating with Spirits and a Testament to the Mountain Wisdom of the Taiwanese People"
  4. "What Does Grass Jelly Actually Taste Like?"
  5. "Niu Li: The Little Cake That Became Taiwan's "Macaron""
  6. "Milk Crumble Buns and the Afterlife of American Aid"
  7. "Sachima: From Palace Pastry to Convenience-Store Staple"
  8. "Egg Rolls: From a Hong Kong Treat to a Taiwanese Lunar New Year Tradition"
  9. "The Scallion Bun: A Taiwanese Classic Finds New Life"
  10. "Red Bean Bun: From Colonial-Era Introduction to Postwar Reinvention—and an Uncertain Future"

## §7 Footer
- Giant black word navigation separated by red horizontal rules: "ABOUT", "PODCAST", "FLAVOR ATLAS", "PROGRAMME", "SUPPORT".
- Giant outlined red wordmark "SyncHarbor 84".
- Bottom row: "© SyncHarbor 84 台灣/風味學" (left), "support" (centre), "Instagram" / "facebook" (right).

## §8 About view (second page, top part only)
- Same header ("台灣/風味學" in red); thin red diagonal line, then a faint grey looping line.
- Text: "SyncHarbor 84 is an independent food culture platform based in Taiwan. Our work begins at the table." / "SyncHarbor 84 grew out of a group of people who have spent years working in food-producing communities, markets, kitchens, and research settings. We have seen the richness and variety of Taiwan's flavors, and how seldom they are explored with the time and care they deserve." / "Through research, conversation, and audio storytelling, we are building a shared language for understanding the flavors of Taiwan—and introducing a wider audience to the people and places behind them."
- Red stamps "Crispy", "Crunchy", "Tender" partly visible at the bottom edge. The rest of the page was not observed; do not build it.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Hero slideshow cross-fade, loop | time | verified | 4.2 s interval, 0.9 s fade |
| 2 | Sticky header; diagonal red line stays in place | scroll | observed, not timed | not recorded |
| 3 | "English" pale grey → red | hover | observed, instant swap | — |
| 4 | Podcast carousel slide on arrow press | click/drag | measured in code only | 0.45 s |

Code-only values (not observed as motion): nav logo transform 1.2 s, nav link transform 0.6 s, general colour/opacity transitions 0.1–0.4 s, idle sticker spawn after 10 minutes.

## Responsive
Only desktop observed. Measured breakpoints: 479 / 767 / 991 px. On narrow screens let the Pickup grid fall to one or two columns and the podcast row scroll horizontally.

## What Does Not Exist
Overlay menu content, cookie banner, newsletter, login, forms, hero slides 3–5, the lower part of the About page.

## Build
One `index.html`, inline CSS and JS; hash routing between home and `#/about`; JS slideshow (4.2 s / 0.9 s fade); horizontally scrollable podcast row with arrow buttons; gradient placeholders for all photos; generic sans stacks.

## Verify
- Header sticky and switches from white-on-photo to black/red on grey.
- Hero alternates two slides every 4.2 s with the red stamp on top.
- Seven podcast cards EP07 → EP01, ten Pickup items, five giant footer words, outlined wordmark.
- "More about SyncHarbor 84" opens the About view with three paragraphs and partly visible stamps.
- No external requests, no `<video>`, reduced motion stops the slideshow.
