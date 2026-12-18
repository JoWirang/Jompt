# Verdant Market Lab — Men's Apparel Online Store (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds minimal black-and-white fashion e-commerce stores (JPY, Japanese/English copy) exactly as observed.

## Goal
Build a 1:1 replica of Verdant Market Lab (verdantmarketlab.example), a fictional Japanese men's apparel store. One `index.html` with hash views: home (title "Verdant Market Lab"), `#/care` (Care Guide, title "Care – Verdant Market Lab"), `#/shopping-guide` (title "Shopping Guide – Verdant Market Lab"), a branded 404 for `#/pricing`, `#/about`, `#/blog`, `#/careers` (title "404 Not Found – Verdant Market Lab"), and a plain error page for `#/contact`. Copy verbatim (Japanese stays Japanese).

## Rules
- Copy text, prices and dates verbatim ("¥108,900" format). No sale prices, no subscriptions, no cookie banner, no loader, no video, no contact form.
- White page (#FFFFFF), black text and logo (#111111), secondary #333333, photo blocks #F5F5F5, borders #E5E5E5, black buttons with white text; pills fully rounded. Boxy cards, no shadows. Generic sans stack plus system Japanese fonts.
- Photos are labelled CSS blocks.
- Dropdowns "Shop", "About", "Look", search, Log In, cart, chat bubble were never opened: render the triggers only.
- No motion was observed. Optional measured values: modal enter 400ms from translateY(-20px); image hover zoom 1s cubic-bezier(.215,.61,.355,1). Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
"Verdant Market Lab", men's apparel store, currency JPY, language selector "JP".

## §2 Header (all store pages)
Left: "Shop", "About", "Look" (dropdown triggers). Centre: logo "Verdant Market Lab" in capitals. Right: "JP", "JPY", "Log In", search icon, cart "0".

## §3 Hero
Full-width photo, no H1. Overlay link "POINT UP DAYS", text "Limited time Nov 23 - 29", button "Shop".

## §4 New In
"New In" / "View All". Twelve cards (photo, name, colour, price):
1. Barrow x Verdant Market Lab EX OLD BEDALE — Black — ¥108,900
2. ポロワースタキシードクロス / ダブルプリーテッドセミイージートラウザーズ — Black — ¥49,500
3. カシミヤリバー / ダッフルコート — Black — ¥374,000
4. Schorr × Verdant Market Lab for ALAIN ET ROSE HOMME / EX ONESTAR MW — Black — ¥242,000
5. シルクヘビーツイル / シルクMA-1 — Black — ¥220,000
6. ポロワーストロピカル / スクエアジャケット — Dark Olive — ¥88,000
7. Leigh × Verdant Market Lab for ALAIN ET ROSE EX 101 SP Denim Pants — Indigo — ¥38,500
8. ポロワースタキシードクロス / ピークドラペルツーボタンジャケット — Black — ¥132,000
9. オーガニックウールビエラチェック / コンフォートフィットシャツ — Moss Gray Check — ¥37,400
10. シルクフランネル / ユーティリティシャツ — Ecru — ¥59,400
11. オーガニックウール 2/80 ギャバジン / イタリアンオープンカラーシャツ — Dark Olive — ¥48,400
12. I / Laying Plans Oversized Shirt — Black — ¥19,800

## §5 Care Guide
"Care Guide": "How to Care for Wool Pants" (ウール素材のパンツの正しいケア方法), "How to Care for Wool Shirts", "How to Care for Alpaca Garments", each with "Read More". Subtitles of the last two were not recorded.

## §6 Sustainability
"Sustainability" teaser: the brand uses organic cotton, wool, alpaca and other natural materials and pursues sustainability in fashion while caring for the environment and people. "Read More".

## §7 Footer
"Stay in Touch" — "新着商品やトレンド、セール、イベントなどのお得な情報をお届けします。この機会にぜひご登録ください。" — "Join Mailing List". Links: "Our Store", "Brands", "Stockists", "Shopping Guide", "Contact", "Recruit", "Sustainability", "Legal", "Instagram", "Facebook", "YouTube". "JP", "JPY", "Site by SN", "©2026 Verdant Market Lab". No email or phone.

## §8 Persistent overlays (every page)
- Bottom-left "POINT UP DAYS" modal: "Verdant Market Lab / verdaでは、11月23日(月)より期間限定のポイントアップキャンペーンを開催いたします。期間中、公式オンラインショップおよび直営店STATIONでのお買い物に、通常よりも高い特別なポイント還元が適用されます。" Rates "Bronze：2% → 3%", "Silver：3% → 5%", "Gold：5% → 7%", "Platinum：7% → 10%", "Black：10% → 13%". Period "11月23日(月) 12:00 ～ 11月29日(日) 23:59". Target "公式オンラインショップ / 直営店STATION". Close "×".
- Bottom-right "Stay in Touch" box with the same text, "Join Mailing List", "×"; chat bubble button.

## §9 Shopping Guide view
Heading "Shopping Guide"; 12 tabs as a list (answers not observed): "よくある質問", "商品について", "ご注文について", "お支払いについて", "お届けについて", "返品・交換・返金について", "会員情報について", "会員サービス「Note Club」について", "便利な機能について", "サイトについて", "18karatについて", "ポイント交換について". Contact section (no form): "お問い合わせ" hello@verdantmarketlab.example; "〒 000-0000 東京都例示区 1-1-1 サンプルビル 1F"; "TEL: 03-0000-0000"; Instagram, Facebook, YouTube.

## §10 Error views
- Branded 404: H1 "ページが見つかりません", button "買い物を続ける", with header and footer.
- Plain error (`#/contact`, no header/footer): "問題が発生しました。" / "何が起きましたか？" / "404 Not Found" / "どうすればよいですか？" / "前のページに戻る。"

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Loader, hero carousel, marquee, counters, video | — | do not exist | — |
| 2 | Product / article image hover zoom | hover | not observed | 1s cubic-bezier(.215,.61,.355,1) (CSS only) |
| 3 | Modal / box enter | load | not observed | 400ms from translateY(-20px) (CSS only) |
| 4 | Dropdowns, search overlay, sticky header, chat | click / scroll | not observed | not recorded |

## Responsive
Desktop only observed. Breakpoints 1024/900/600px: product grid 4 → 2 columns, overlays narrow.

## What Does Not Exist
Pricing plans, sale prices, H1 in the hero, cookie banner, loader, video, contact form, brand About page, generic blog, email/phone in footer.

## Build
One `index.html`, inline CSS/JS, hash routing, closable overlays, labelled photo blocks.

## Verify
Twelve products with exact prices; overlays on every view; 404 and plain error views; no external requests.
