# OpsLedger

- **URL:** https://opsledger.example
- **Gallery:** ScreenVault
- **Type:** Business finance stack for founders; dashboard overview. ScreenVault description: "Dashboard displaying revenue chart, assistant, spending breakdown, and invoice information." Tags: Home, Charts, Logo, Side Navigation, Top Navigation Bar, Deleting & Removing, Filtering & Sorting, Searching & Finding, Switching View
- **Author:** agot
- **Source:** DPS/prompt-library (10-midday)

---

You are a Senior UI/UX Designer and front-end developer. Rebuild the "OpsLedger" finance dashboard + marketing homepage exactly as described below.

COLOURS: the dashboard is strictly monochrome — a white background, black text, black/grey bars (current period black, last period light grey), dashed gridlines; the marketing site has a beige/tan top banner and a dark textured background behind the dashboard preview; small red/salmon category squares in the spending card; a green vertical bar meter in the payment-score card. (No hex codes were published — use white + black + grey, with colour only for spending categories and the score meter.)

TYPOGRAPHY: a huge monospace-style figure "$11,135.04" on the dashboard; the marketing hero uses a huge black serif display headline "The business stack for modern founders" (an elegant high-contrast serif — different from the dashboard's sans/monospace; keep the serif on marketing pages only).

LAYOUT:
1. Dashboard: a narrow icon-only left rail (asterisk logo, then chart, inbox, list, doc, timer, people, briefcase, grid, gear icons — each with a tooltip and an aria-label, labels shown on first run); a top bar with a "Find anything..." search and a ⌘K shortcut chip (with a visible hint), a "Pro trial · 7 days left" pill, a bell and an avatar on the right; a main area with a "Revenue ▾" dropdown, a date range "Jul 1 '24 – Jul 9 '25 ▾" and a filter icon, a huge monospace-style figure "$11,135.04" with grey "vs $7,669 last period", a legend "● Current Period ● Last Period", a bar chart with months Jul–Jul on the x-axis and 0–6000 on the y-axis, and < > pagination arrows at the chart's bottom-right (with a visually-hidden data table or a "View as table" toggle as the text alternative); three cards below — "Assistant" with suggestion chips ("What's my burn rate", "What's my runway"), "Spending — Last 30 days ▾" with category rows (Office Supplies red square + progress bar, Other black, Internet And Telephone salmon) and "Invoices" with a "+" button and a "Good / Payment score" card with a green vertical bar meter. On a phone the three cards stack.
2. Marketing homepage: a beige/tan top banner "OpsLedger is joining LedgerPeak. Read the announcement"; a nav with an asterisk logo, Features ▾, Story, Download, Resources ▾, Sign in; a huge black serif display headline "The business stack for modern founders", grey serif-style subtext, a black rectangular "Start your trial" button (sharp corners, white text) with "14-day free trial · Cancel anytime" beneath and a row of small grey integration icons; a large dashboard preview on a dark textured background ("Morning, Viktor"); a "How it works" section with three feature buttons (All your transactions, unified / Invoices get paid / Automatic reconciliation); a transactions table (Date, Description, Amount, Category; amounts in kr, e.g. −45,20 kr Office Supplies, +1200,00 kr Income); feature cards (Invoicing, Transactions, Inbox, Time tracking, Customers, Files, Exports, AI integrations); "Less admin. More focus." time-saved cards (45 min/week chasing receipts, 1 hour/week cleaning transactions, 1–2 hours/week preparing invoices); an integrations grid (Gmail, ChatDock, PayRail, NoteBase, DrawBoard…); a footer with a theme toggle, "System status: Operational", GDPR/SOC2 badges and a giant "OpsLedger" wordmark.

ANIMATIONS & INTERACTIONS (required):
- The revenue dropdown and date range filter the chart; the chart pagination arrows page through months; the assistant chips ask the question; the spending dropdown changes the period; the "View as table" toggle swaps the chart for a table; the trial button leads to signup.

RESULT: one dashboard screen + one marketing homepage (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.
