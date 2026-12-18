# Stillwater Accord — Visioning Brand Studio Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds bold Japanese brand-studio sites with a fixed header, a rotating circular contact badge, large serif/sans hero type and a chartreuse colour field.

## Goal
Build a 1:1 replica of Stillwater Accord (fictional "VISIONING Company" in Japan, https://stillwateraccord.example). One `index.html` with hash views: home `#/`, about `#/about`, careers `#/careers` (shows the about view's recruitment part) and a 404 view for anything else (the source's /pricing, /blog and /contact all returned 404). Japanese copy stays in Japanese exactly as captured; English glosses appear only in this prompt.

## Rules
- Tab title: "Stillwater Accord｜VISIONING Company｜希望となる変化を。" (the tagline means "Change that becomes hope").
- Hero headline word rotates between visits: build "Empowering NewValue"; the alternate seen after reload was "Empowering Community".
- Most of the home body never rendered visually (listing only); build it plainly from the listing, without inventing extra copy.
- Case-study client names are replaced by "Client 01" … "Client 37" (37 unique; the source carousel counter read "01 / 40").
- Colours (measured): chartreuse #eaff00, near-black #282828, grey #d7d7d7, pale blue #97afe6, white. Fonts: grotesk sans, old-style serif, Japanese gothic sans; generic stacks only.
- No cookie banner, modal, loader, prices or testimonials. No video (the 7 muted loops become gradient panels).
- The source CSS has no reduced-motion rule; the build adds one anyway.

---

# Replica Specification

## §1 Identity
"Stillwater Accord", a visioning company that draws visions, proposes new values and systems to society and creates change driven by hope.

## §2 Header and badge
Fixed header (height about 71px; hides upward on scroll down, 0.6s cubic-bezier(.22,1,.36,1)): logo "Stillwater Accord" left; "サービス +" (Services), "事例紹介" (Cases), "ブログ" (Blog), "会社概要" (Company) right. Fixed round chartreuse badge bottom right: envelope icon and circular text "Get in touch" rotating 14s linear infinite.

## §3 Hero
White field: large serif "Empowering" over huge black sans "NewValue"; giant outline letters "VALUE" holding small cartoon figures; short Japanese sub-copy; "“VISIONING Company”". Scroll indicator line, 2.4s cubic-bezier(.76,0,.24,1) infinite.

## §4 Services, Vision, Approach
"サービス" / "ブランド開発" (Brand development). "Vision". "Our Approach": "Brand Direction ブランド戦略の構築" (building brand strategy) and "Brand Action 共感を集めるアクションの実装" (actions that gather empathy). "サービス" / "Service Menu" / "ブランド開発".

## §5 Case studies
Carousel with counter "01 / 40"; cards "Client 01" … "Client 37".

## §6 Blog and news
"ブログ" with 13 entries: 代表コラム, インドにおけるブランディング, 地域ブランドが描く未来, 15ブランドから読み解く「ビジョン」の作り方, エンジニアのキャリア, コロナキャンペーンの舞台裏, ブランド開発とは？, おりものシートのブランディング, エゴを捨て、ビジョンを描く, Sick Leave って何？, AI×コミュニティで社会を変える, PMFとビジョンの関係, ビジネスネームの作り方.
"お知らせ" (News): "プレス" 2025.09.10, "プレス" 2025.07.03, "お知らせ" 2025.04.23.

## §7 Closing blocks and footer
"資料ダウンロード" (Downloads), "お問い合せ" (Contact), "Follow Us!", "Podcast", pale blue "Newsletter" card. A long chartreuse field near the bottom where a black line-art peace/butterfly mark appears alone while header and badge hide. Footer: "©Stillwater Accord inc.", "プライバシーポリシー", "Page Top", links "サービス", "ブランド開発", "事例紹介", "ブログ", "会社情報", "お知らせ", "資料ダウンロード", "お問い合せ". No address, phone or email.

## §8 About, careers, 404
About: H1 "About Us About Us About Us"; breadcrumb "ホーム — Stillwater Accordについて"; anchors "ビジョン", "メンバー", "代表ご挨拶", "採用情報", "会社概要"; office-window photo with the logo reversed through glass; "ビジョン Company Vision" / "希望となる変化を。".
Careers (`#/careers`, the about recruitment anchor): no H1; "募集職種 Job Discription" [sic]; photo of five people; chartreuse banner "ブランドディレクター" (Brand Director); anchor "採用情報" highlighted.
404: H1 "お探しのページが見つかりません" (page not found), black-and-white binocular-eyes graphic on chartreuse, line that the page may have moved, "Back to top".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Header hides on scroll (translateY -100%, .6s cubic-bezier(.22,1,.36,1)) | scroll | verified |
| 2 | Badge circular text rotateAnim 14s linear infinite | load | verified |
| 3 | Scroll indicator 2.4s cubic-bezier(.76,0,.24,1) infinite | load | verified |
| 4 | Card scale .6s cubic-bezier(.16,1,.3,1); transform .4s | hover | verified |
| 5 | Hero word rotates between visits | load | interval not measured |
| 6 | Peace mark on chartreuse field near the bottom | scroll | observed |

## Responsive
Not observed. Stack grids to one column under 800px; badge shrinks.

## What Does Not Exist
Cookie banner, loader, prices, testimonials, contact form, blog listing page, postal details.

## Build
One `index.html`, inline CSS/JS, hash routing, inline SVG peace mark and binocular graphic, gradient panels for imagery, reduced motion stops the badge and indicator.

## Verify
Fixed header hides on scroll; badge text rotates; 37 client cards; unknown routes show the 404 view; no external requests.
