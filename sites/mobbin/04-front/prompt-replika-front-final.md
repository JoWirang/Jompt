# ClearLedger 67 — Shared Inbox Web App Screen (1:1 Replica Prompt)

## Role
You are a senior UI designer and front-end developer who rebuilds a single captured web-app screen faithfully, without adding or "improving" anything.

## Goal
Rebuild ONE desktop screen of ClearLedger 67, a fictional shared team inbox: a three-column layout (sidebar, conversation list, detail) plus a thin icon rail on the far right, showing the conversation "Issue a refund". Output one self-contained landscape `index.html` (inline CSS and JS, no external assets). Content is a snapshot of the captured state.

## Rules
- Copy text verbatim, including truncations: "a customer has sent their acco…", "Jane > Me, 2d…", "Re: Issue on Your Order — Alright I'll wait. Thanks! On Sun…" — never complete them.
- Three columns plus the right rail sit side by side; never stack them on desktop.
- Selected states: tab "All" (grey pill) and row "Issue a refund" (blue border).
- Dropdowns, buttons, composer and icons render as static controls; their contents and actions were not observed — do not invent menus or destination pages.
- The marketing homepage (dark purple hero, customer counts, "Request demo") is a different site and must not be built here.
- No global header, footer or loader. Light theme only. Generic font stacks only.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
ClearLedger 67 shared inbox, screen "Issue a refund". Description: "ClearLedger 67 view displaying an email about 'Issue a refund'." Tags: Multi-Column Layout, Home, Chat Detail, Top Navigation Bar, Status Dot, Tab, Side Navigation, Tree.

## §2 Palette and Type
White main `#FFFFFF`; sidebar `#F7F7F8`; selected tab `#EDEDEF`; text `#1A1A1C`; secondary `#6B6B70`; dividers `#E5E5E8`; purple accent `#7C5CFF` ("+" button and "S" badges); selection blue `#2E7CF6`; VIP gold `#D9A400`; avatar yellow `#F5C518`; "Open in Product Insights" button blue-grey `#5B7A99`; rail icons red, teal, green. One UI sans family; regular body, medium/semibold for titles and selected items. Small-medium radii, hairline dividers, no large shadows.

## §3 Left Sidebar (~200 px)
Header "ClearLedger 67 ▾", search field and purple "+" button. Inbox list: "Open" 3 / "Assigned to me" 1 / "Subscribed" 2 / "Later" / "Done" / "Drafts" 2 / "Sent" / "Trash" / "Spam". Section "Shared": "SLScreenShelf" 222 (coloured "S" icon) / "Product Insights" 222 (coloured "S" icon) / "Sandbox" / "[Demo] Support" / "[Demo] Analytics" / "[Demo] Live Chat". Bottom: "Setup guide" button.

## §4 Conversation List (~340 px)
Header "Open" with filter/sort icon. Tabs "All" (selected) / "Tasks" / "Discussions". Rows: 1. "Faster delivery" — "Aug 4, 6:37 AM". 2. "Jane > Me — Re: Issue on Your Order". 3. "Issue a refund" (selected, blue border) — "a customer has sent their acco…" — "Aug 4, 6:30 AM".

## §5 Detail Header
Title "Issue a refund" with "…" menu and snooze icon. Assignee: yellow avatar + "Alex S. ▾". Button "Archive in my ClearLedger 67". Tag row: "Product Insights" (purple "S" badge), "1", gold "VIP" badge.

## §6 Detail Thread
Message card Jane: header "Jane > Me, 2d…", body "Re: Issue on Your Order — Alright I'll wait. Thanks! On Sun…". Activity divider "Tag added". Message card Sam Lee: "a customer has sent their account number for us to refund her order to, because the item she ordered is out of stock". Activity divider "Assigned to Alex Smith".

## §7 Actions, Composer, Rail
Button "Open in Product Insights" (blue-grey). Bottom composer "Add internal comment" with attach and emoji icons. Thin right rail with red, teal and green icons (count and function not recorded).

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Row selection | click | Blue border marks the selected row | Observed state only |
| 2 | Tab switch | click | "All" pill selected | Observed state only |
| 3 | Dropdowns | click | Contents not observed | Not observed |
| 4 | Composer | type | Typing/sending not observed | Not observed |
| 5 | Hover | hover | Not observed | Not observed |
Durations and easings were not recorded; keep any state change instant or very short.

## Responsive
Observed only as a desktop landscape screen. Below 1000px a simple fallback may hide the rail and sidebar; this is not verified.

## What Does Not Exist
No global top bar, product menu, "Request demo" button, footer, loader, forms, popups, cookie banner, extra Send/Reply buttons, pagination, video, audio, map, 3D, language switcher, dark toggle, prices or checkout.

## Build
One HTML file, desktop landscape, built only from this specification, with snapshot content.

## Verify
Compare with the captured screen column by column and report: No. | Screen | Section | Source | Replica | Fix | Priority, ordered by impact (layout and interaction model first, then missing/invented elements, then text, then small details).
