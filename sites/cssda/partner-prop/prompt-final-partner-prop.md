# Clearway Systems — B2B SaaS Partner Relationship Management Landing Page (1:1 Replica Prompt)

## Role
Rebuild the Clearway Systems homepage and its observed 404 subpage state as a self-contained, accessible reference reconstruction. This is a replica, not a redesign.

## Goal
Reproduce the fixed dark header, the fixed red "Popup CTA" panel, the hero, the H1, the client logo marquee, award badges, the problem section, the AI partner sales section, the four-step ELG model, the resource set, the revenue engine feature grid, integrations, the trust counter, case study carousel, Knowledge and News carousels and the footer. All page copy stays in Japanese exactly as observed; do not translate headings.

## Rules
- Use only this prompt and `spesifikasi-partner-prop.md`; do not browse or copy source assets.
- Never invent testimonial or quote text. Only company names were recorded; render quote areas as a labelled note panel ("quote text not verified").
- The 404 pages have no H1, only an H2.
- No `<video>`, `<audio>`, image files, iframes, external fonts, scripts or network requests. The hero video becomes a panel labelled `Unable to play media.`; the two video embeds and eight product demo embeds become labelled panels; the "Popup CTA" becomes a fixed element.
- There are no prices anywhere on the site and no literal "USD".
- Support narrow screens, keyboard use and `prefers-reduced-motion` (the source has 13 reduced-motion rules).

---

# Replica Specification

## §1 Identity
Clearway Systems is a Japanese PRM (partner relationship management) platform for sales agency channels, with an AI worker product called `clara`. Tab title: `パートナーマーケティングを実現するPRM | Clearway Systems`. Measured palette: red `#e60000`, near-black `#0a0a0a`, grey `#4b4b4b`, pink `#ff9191`, light `#f5f5f5` / `#fafafa`, green `#047857`. Fonts: a grotesque sans-serif plus a system Japanese sans-serif; use generic stacks. H1: `clamp(1.75rem,9.2vw,2.75rem)`, weight 900, letter-spacing `-.04em`. Common radii: 9999px, 1.25rem, 1.5rem, 1rem.

## §2 Header (fixed)
Fixed dark header (`fixed top-0`, background/border/backdrop transition 300ms). Logo `Clearway Systems`; items `clara NEW`, `導入事例`, `お役立ち資料`, `セミナー情報`, `ログイン` (dropdown: `パートナーログイン 代理店企業の方` / `ベンダーログイン 自社サービス提供企業の方`), buttons `資料ダウンロード`, `デモ申込`.

## §3 Popup CTA (fixed, home only)
Red panel fixed bottom right showing an ELG book: `エコシステム・レッド・グロース`, `ELG戦略 - エッセンス版`, `次の10年、勝ち残る企業の新戦略はこれだ!`, `無料でダウンロード`, button `Close`. Not shown on 404 pages.

## §4 Hero and H1
`次世代の代理店ポータルならClearway Systems`, `情報共有・育成・案件管理をオールインワン`, buttons `資料ダウンロード` / `デモ申込`. Visual: laptop/phone with the clara avatar and bubbles `提案書を作成しておきました` and `見積書を作成します`; a video panel reading `Unable to play media.`. A large blank white band sits above the hero on first load. H1: `AIパートナーセールス 販売代理店が売れるを、科学する`.

## §5 Client marquee and badges
Logo marquee (30s linear infinite): PLUS, Ampero, Birchline Net, HIREWELL, Leverly, 北星印刷, TQS, 東和データ, PLAIDO, LEXORA, pricely.example, WEBBER+, dataQ, meetly, cardbox, kibo, Ledger Forward. Badges: `PRM シェアNo.1`, `PRM 導入社数No.1`, `SoftReview LEADER 2026 Fall`, `SoftReview Best Software in Japan 2025 TOP100`, `SoftReview Best Software 2026 代理店管理システム部門`. H2 `Clearway Systemsは 国内トップクラスの 評価を 誇る PRMです。`

## §6 Problem
H2 `販売代理店チャネルの売上成長は、 ここで止まる。` with H3 `代理店契約後に 案件が上がらない...`, `勉強会をしても 案件が上がらない...`, `何をしたら案件が 増えるのか分からない...`.

## §7 AI partner sales and ELG model
H2 `自律的に働く、AIパートナーセールス`; H3 `パートナーが自律的に 動く仕組み化`, `パートナーの活動を 見える化`. H2 `今、取り組むべきは「売れる仕組み」の構築 ELG(エコシステム・レッド・グロース)モデル` with STEP1 リクルート, STEP2 オンボーディング, STEP3 アクティベーション, STEP4 リテンション. H2 `ELGは、 数多くのメディアで“今”注目される経営戦略です` with a video panel `成長企業がこぞって取り組むパートナーマーケティング` and a note panel for three unattributed ELG quotes.

## §8 Resources and revenue engine
H2 `Clearway Systemsが これだけでわかる資料3点セット` (appears three times). H2 `販売代理店チャネルを拡大する 収益拡大エンジン`; H2 `オンラインだけでは 届かない 層へ。`. Eight demo panels: `Clearway Systems portal`, `deal`, `onboard`, `learning`, `lead`, `support`, `analytics`, `ai`. H3 groups `全体設計`, `育成と支援`, `活動と成功体験`, `継続成果と効率化`. H4 features: `パートナーの 個人単位での 育成・案件状況を 可視化`, `ゲーミフィケーションされた パートナープログラム構築`, `パートナーを 育成する トレーニング基盤`, `案件情報を もとに 事例や 提案書を、 自動で パートナーに お届け`, `共同CRMに より 案件状況を、 パートナーと リアルタイムで 共有`, `自動で バッティングチェック`, `パートナーの 個人を 動機付け 「パートナーギフティング」`, `問い 合わせや アンケートを チケット管理と 自動化`. Feature chips: ポータル, トレーニング, Webテスト, チャット, 問い合わせ, メール, ワークフロー, 手数料管理, MDF, レポート, インサイト, Studio, プログラム, 対面プロモ.

## §9 Integrations and trust
H2 `サイロ化？ いいえ。 1,000を超えるサービスと 自動連携可能です`. H2 `国内TOPの 実績と信頼`; `導入企業数 50,000社+` (static). Video panel and H3 `「2ヶ月」「2名」で1,500商談を実現したkiboの『パートナーマーケティング』とは？`.

## §10 Case studies, Knowledge, News
H2 `数多くの企業が クリアウェイで、 売上を上げています。`; H3 `導入企業`; company carousel: Ampero, kibo, ミライリンク, レバリー, バーチラインネット, OPTERA, PersonaQ, ツナガリホールディングス, レジャーフォワード, 北星印刷; buttons `前へ` / `次へ`; quote note panel. H2 `先進企業が実践するノウハウ集` with ten H3 cards (`パートナービジネスのKPI設計ガイド`, `パートナーマーケティング白書 2025`, `業界別パートナーマーケティング実践事例`, `パートナーマーケティング施策大全`, `SaaS経営者のためのパートナー戦略完全指南書`, `パートナーマーケティングがわかる資料3点セット`, `新時代の代理店活用手法「パートナーマーケティング」とは？`, `Clearway Systemsサービス資料`, `パートナービジネスの教科書`, `手数料設計の教科書`). H2 `お知らせ` with six news cards and `前へ` / `次へ`; then a large blank rounded white band.

## §11 Footer
H4 columns: `サービス` (Clearway Systems, clara（AIワーカー）, こねこのお便り), `お役立ち資料` (パートナーマーケティングとは？, お役立ち資料, アライアンスWEBメディア, セミナー一覧), `会社情報` (会社概要, ブランドサイト, お問い合わせ), `採用情報` (採用サイト), `ログイン` (パートナーログイン（代理店企業の方）, ベンダーログイン（自社サービス提供企業の方）). Links `プライバシーポリシー`, `利用規約`, `情報セキュリティポリシー`, `Social`, `BEST DESIGN AWARD`, `デモ申込`, `資料をダウンロードする`. Copyright `©2026Clearway Systems Inc. All rights reserved.` No address, phone or email.

## §12 404 state (pricing, about, blog, contact, careers)
No H1. H2 `ご指定のページが見つかりませんでした。`; bullets `・URLが正しく入力されているかご確認ください。`, `・指定した記事が公開終了になった可能性がございます。`, `・一時的な問題によりアクセスできない可能性があります。しばらくしてからもう一度お試しください。`; link `TOPページへ戻る`; short footer `お役立ち資料`, `会社情報`, `採用情報`, `各種ポリシー`.

## §8A Motion Table

| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Fixed header | n/a | n/a | Verified |
| 2 | Header background transition | 0.3s | cubic-bezier(.4,0,.2,1) | Verified |
| 3 | Client logo marquee | 30s infinite | linear | Verified |
| 4 | Mosaic scroll | 70s infinite | linear | Verified |
| 5 | clara caption in | 0.6s | cubic-bezier(.32,.72,0,1) | Verified |
| 6 | Title sweep | 2.4s | cubic-bezier(.16,1,.3,1) | Verified |
| 7 | Default transition | 0.15s | cubic-bezier(.4,0,.2,1) | Verified |
| 8 | Hero video ("Unable to play media.") | n/a | n/a | Verified |
| 9 | Carousels (manual, no auto-advance) | not recorded | not recorded | Unverified |
| 10 | prefers-reduced-motion (13 rules) | n/a | n/a | Verified |

## Responsive
Breakpoints at 640, 768, 1024, 1280 and 1536px (min-width) and 767px (max-width). Below 768px, stack grids into one column, shrink the header to logo plus buttons, keep the Popup CTA small.

## What Does Not Exist
No prices, no testimonial quote text, no cookie banner, no loader, no H1 on 404 pages, no address/phone/email in the footer.

## Build
One `index.html` with inline CSS and JS. Hash routes: `#/` home; `#/pricing`, `#/about`, `#/blog`, `#/contact`, `#/careers` show the 404 state. `Close` hides the Popup CTA. Carousels move with `前へ` / `次へ`.

## Verify
Header stays fixed; marquee runs at 30s and stops under reduced motion; Popup CTA closes and is absent on 404; all Japanese copy above appears verbatim; no network requests.
