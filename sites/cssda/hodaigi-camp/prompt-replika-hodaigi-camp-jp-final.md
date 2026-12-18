# Harbor Craft House — Mountain Campground Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds friendly Japanese outdoor-leisure sites: a full-screen crossfading photo hero, a fixed header with a red pill booking button and a round dark-green menu button, cream sections with huge outlined English labels, rounded photos and a dark-green footer with a map card.

## Goal
Build a 1:1 replica of Harbor Craft House (harborcrafthouse.example), a fictional mountain-resort campground ("ハーバークラフトキャンプ場") in the fictional area 北嶺かざね. One `index.html` with two views: the home page and Facilities & Prices (hash route `#/facilities`, opened from the "施設・料金" icon link). The page copy is Japanese; keep every Japanese string verbatim as listed below.

## Rules
- Copy text verbatim, including the line breaks shown as spaces and the strings cut off at an edge ("…ビッグファミリーキャンプ場！", "「北嶺か").
- Palette (measured): green #248471, dark green #16695f, cream #f2efeb, dark navy #1e3655, red #d85f56, yellow #d8d056, charcoal #3e3a39, white #fff.
- Type: one geometric sans for everything (generic stack only); bold large headings, small regular body; giant outlined English words ("CAMP", "MAP", "STAFF", "ABOUT", "RENTAL", "NEWS") as decorative labels. Sizes are vw-based; nav labels 13px on desktop.
- Radius: header buttons 33px, info links 10px, banner 5px.
- General transition .3s on buttons and links.
- Photos and the illustrated camp map are labelled placeholders drawn with CSS gradients or inline SVG. No video exists on the source.
- No cookie banner, no loader. The menu button is dead (its menu was never opened).

---

# Replica Specification

## §1 Identity
Harbor Craft House — landing page / campground site for a mountain resort, multi-page. Observed 30 Nov 2026 on desktop (two loads, full scroll, hover twice, the second page and a final reload). Home tab title not recorded.

## §2 Header (fixed, z-index 500)
Top-left white logo panel with a ragged edge: "Harbor Craft House" / "MOUNTAIN RESORT" / "北嶺かざね ハーバークラフトキャンプ場". Top-right: red pill button "予約する" (enters with bounceIn .5s ease, delay .2s; hover background #16695f) and a round dark-green menu button (bounceIn .5s, delay .4s; hover #d8d056).

## §3 Hero slideshow
Full-screen photos, three slides crossfading in a loop: children in hammocks in the forest; barbecue fire with corn and tongs; tents in the forest. Icon link row along the hero bottom: "施設・料金" / "レンタル" / "体験コーナー" / "アウトドアスポーツ" / "周辺観光" / "アクセス" / "お問い合わせ". Hover turns a label dark green (.3s).

## §4 Announcements
"10/18 キャンプ場営業終了！" / "大好評！「Skyboat」予約受付中!!" / "本日のハーバークラフトキャンプ場 10.18 日曜" / "天気：晴れ 気温：4℃/16℃".

## §5 CAMP
"CAMP" / "標高1,000mの県下最大級の ビッグファミリーキャンプ場！" / "日本百名山である風見岳の西側にある「北嶺か" (cut at the edge as observed).

## §6 MAP
"MAP" / "標高 1003m" / "マップを眺めて自分だけの キャンププランを想像しよう" / button "場内マップをみる". An illustrated camp map sits beside the copy.

## §7 STAFF
"STAFF" / "ハーバークラフトのスタッフ" / "キャンプ初心者も安心、 ベテランキャンパーのスタッフが サポートします。" / "ハーバークラフトのスタッフをみる".

## §8 ABOUT
"ABOUT" / "キャンプ場について" / "四季折々の自然に囲まれ、 たくさんのアクティビティが 楽しめるハーバークラフトキャンプ場。" / "キャンプ場についてみる".

## §9 RENTAL
"RENTAL" / "レンタル" / "テント、シュラフ、テーブル、チェア、 ランタンなど、キャンプに必要な ものはほぼレンタル可能。" / "レンタルをみる".

## §10 NEWS
"NEWS" / "ニュース" / "キャンプ場からの お知らせ"; rows "2025.10.11" "キャンプ場の営業終了について"; "2025.09.28" "Skyboatの予約受付を開始しました"; "2025.08.15" "夏季営業の特別なご案内"; "2025.07.01" "ファイヤー場の料金変更について"; button "ニュースをみる".

## §11 Footer map card
"青葉１２−３" / "〒000-0000 北嶺県架空郡かざね町青葉１２−３" / "マップで開く" / "地図をズームするには、Ctrl キーを押しながらスクロールしてください" / "地図データ ©2026 MapStand" / "利用規約" / "地図の誤りを報告する". The map itself is a drawn placeholder.

## §12 Footer bottom (dark green, white text)
"〒000-0000 北嶺県架空郡かざね町青葉12-3" / "TEL 000-00-0000" / "©2021 ハーバークラフトキャンプ場" / "プライバシーポリシー" / "トップへ戻る" (scrolls to top).

## §13 Facilities & Prices view (`#/facilities`)
Large heading "施設・料金" over a green-tinted forest photo, with the same icon row. Then "環境保全協力金（ゴミ処理代を含む）" / "ご宿泊1泊につき、おとな500円、こども300円いただいております。" and the heading "オートキャンプサイト" (its price list was below the fold and unreadable; build the heading only).

## §8A Motion Table
| # | Motion / element | Trigger | Status | Value |
|---|---|---|---|---|
| 1 | Hero slideshow crossfade | Time, automatic | Verified (barbecue → tents, then a blended mid-transition frame) | fade 2s, autoplay delay 2s, 3 slides, loop |
| 2 | Different hero per load | Load | Not verified (same mechanism, timing-dependent) | not recorded |
| 3 | Icon link hover turns green | Hover | Not verified | label transition .3s, colour #16695f (candidate) |
| 4 | "予約する" hover | Hover | Not verified (no change seen) | .3s, #d85f56 → #16695f (candidate); entrance bounceIn .5s delay .2s |
| 5 | Dark circle over the map | Scroll | Not verified (one state only; it is a 100px map zoom button) | not built |
| 6 | Fixed header / booking button | Scroll | Not verified (fixed element, no duration) | position fixed |

Verified: 1. Not verified: 5. Other defined keyframes: yurayura 2s ease infinite (sway), zzz 2s linear infinite (float).

## Responsive
Only desktop was observed. Source breakpoints are 768/769px and 1439px; below 768px stack the sections, shrink the outlined labels and let the icon row scroll horizontally.

## What Does Not Exist
Cookie banner or cookie text, loader, video, an opened hamburger menu, the map zoom circle, the auto-campsite price list, working destinations for the other icon links and "…をみる" buttons, any measured max width, side padding or radius beyond those listed.

## Build
One `index.html`, inline CSS and JS only, no external requests, generic sans stack. Hash routing between home and `#/facilities`. Crossfade with opacity over 2s every 2s (pause under prefers-reduced-motion). Header fixed.

## Verify
- All Japanese strings above appear verbatim, including the four news rows and the footer address.
- The hero cycles through three slides with a 2s fade.
- "施設・料金" opens the second view; "トップへ戻る" scrolls to the top.
- No `<video>`, `<audio>`, iframes or http(s) resources.
