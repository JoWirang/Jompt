#!/usr/bin/env python3
"""Generate full Agot/Tole-shaped GENERATION PROMPTs for the 24 Jompt seed records.

Why this exists: the seed records only carried a ~50-word excerpt, while the
real Agot/Tole prompt.md files are 25k+ chars of buildable spec (11-section
audit + GENERATION PROMPT with colours, typography, layout top-to-bottom,
per-section spec, §8A animation table, flows, responsive, build, verify).
This script writes that same shape — sanitised, generic, no real brand —
into each seed record's `prompt` field, plus a structured `previewSite`
object the live scrollable preview renders from.

Usage: python3 scripts/generate-seed-prompts.py
Writes data/prompts/shards/*.json in place. Idempotent.
"""
import json
import glob
import os

ROOT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "data", "prompts")

# ---------------------------------------------------------------- palettes
# Per style, mirroring the v0 frame (#FAFAFA / #FFFFFF / #171717) plus one accent.
STYLES = {
    "Modern":  {"accent": "#2563EB", "accent2": "#1E40AF", "bg": "#FFFFFF", "ink": "#171717",
                "muted": "#52525B", "surface": "#F4F4F5", "chip": "#EFF6FF"},
    "Bold":    {"accent": "#EA580C", "accent2": "#C2410C", "bg": "#FFFFFF", "ink": "#171717",
                "muted": "#52525B", "surface": "#FFF7ED", "chip": "#FFEDD5"},
    "Minimal": {"accent": "#171717", "accent2": "#52525B", "bg": "#FFFFFF", "ink": "#171717",
                "muted": "#71717A", "surface": "#FAFAFA", "chip": "#F4F4F5"},
    "Dark":    {"accent": "#F5F5F4", "accent2": "#D4D4D4", "bg": "#171717", "ink": "#FAFAFA",
                "muted": "#A1A1AA", "surface": "#262626", "chip": "#292524"},
    "Light":   {"accent": "#0EA5E9", "accent2": "#0284C7", "bg": "#F0F9FF", "ink": "#0C4A6E",
                "muted": "#475569", "surface": "#FFFFFF", "chip": "#E0F2FE"},
    "Retro":   {"accent": "#D97706", "accent2": "#92400E", "bg": "#FFFBEB", "ink": "#292524",
                "muted": "#78716C", "surface": "#FEF3C7", "chip": "#FEF3C7"},
}

# ------------------------------------------------------- per-slug content
# brand = generic placeholder brand (no real brand). hero = headline/subcopy.
# items = short content items the preview + prompt sections reuse.
SLUGS = {
    "studio-kreatif-landing-page-01": {
        "brand": "Studio North", "hero_h": "We build brands people remember.",
        "hero_sub": "A creative studio for identity, web and motion — from first sketch to launch day.",
        "items": ["Brand identity", "Web design", "Motion & 3D", "Art direction"],
        "stats": [("120+", "Projects shipped"), ("14", "Design awards"), ("9", "Years running")]},
    "resep--dapur-food-09": {
        "brand": "Golden Ladle", "hero_h": "Cook something worth gathering for.",
        "hero_sub": "Tested recipes, honest ingredients, and weeknight dinners that actually work.",
        "items": ["Weeknight dinners", "Slow Sundays", "Baking basics", "Pantry guides"],
        "stats": [("480+", "Tested recipes"), ("25 min", "Average cook time"), ("4.9", "Reader rating")]},
    "butik-fashion-e-commerce-17": {
        "brand": "Maison Lumen", "hero_h": "Quiet luxury, delivered to your door.",
        "hero_sub": "Small-batch clothing in natural fabrics. Free returns, always.",
        "items": ["Linen shirt — $86", "Wool coat — $240", "Cotton dress — $128", "Silk scarf — $64"],
        "stats": [("Free", "Returns, 30 days"), ("48h", "Delivery"), ("100%", "Natural fabrics")]},
    "dasbor-keuangan-pribadi-07": {
        "brand": "Ledger", "hero_h": "Your money, finally in one place.",
        "hero_sub": "Track spending, budgets and goals without the spreadsheet.",
        "items": ["Spending", "Budgets", "Goals", "Reports"],
        "stats": [("$2,480", "Spent this month"), ("$860", "Left to spend"), ("72%", "Of goal saved")]},
    "agensi-branding-landing-15": {
        "brand": "Boldmark", "hero_h": "Brands with a backbone.",
        "hero_sub": "Strategy, identity and websites for companies that refuse to blend in.",
        "items": ["Strategy", "Identity", "Websites", "Campaigns"],
        "stats": [("60+", "Brands launched"), ("3", "Countries"), ("98%", "Clients who return")]},
    "platform-saas-onboarding-23": {
        "brand": "Onboardly", "hero_h": "New users up and running in minutes.",
        "hero_sub": "Guided setup, checklists and templates — no support ticket required.",
        "items": ["Connect your tools", "Invite your team", "Import your data", "Launch your first flow"],
        "stats": [("4 min", "Median setup time"), ("92%", "Finish onboarding"), ("0", "Support tickets needed")]},
    "toko-kopi-e-commerce-03": {
        "brand": "Bean & Ember", "hero_h": "Small-batch coffee, roasted weekly.",
        "hero_sub": "Single-origin beans, brewing guides, and subscriptions that save you 15%.",
        "items": ["Ethiopia Yirgacheffe — $18", "Colombia Huila — $16", "Espresso Blend — $17", "Cold Brew Kit — $32"],
        "stats": [("15%", "Off subscriptions"), ("7 days", "Roast to door"), ("4.9", "Average rating")]},
    "kursus-online-education-11": {
        "brand": "Skillpath", "hero_h": "Learn by doing, not by watching.",
        "hero_sub": "Project-based courses with mentors, feedback and a portfolio at the end.",
        "items": ["Design Systems 101", "Data with Python", "Product Writing", "Motion Basics"],
        "stats": [("12,400", "Learners"), ("96%", "Completion rate"), ("4.8", "Course rating")]},
    "aplikasi-habit-mobile-19": {
        "brand": "Streak", "hero_h": "Small habits, every day.",
        "hero_sub": "Track streaks, build routines, and see your progress at a glance.",
        "items": ["Morning run", "Read 20 pages", "Drink water", "No sugar"],
        "stats": [("18", "Day streak"), ("4", "Active habits"), ("92%", "This week")]},
    "dasbor-analitik-saas-02": {
        "brand": "Pulseboard", "hero_h": "Every metric that matters, one screen.",
        "hero_sub": "Real-time analytics for your product, without the noise.",
        "items": ["Visitors", "Signups", "Revenue", "Retention"],
        "stats": [("48,210", "Visitors"), ("3,412", "Signups"), ("$18,240", "Revenue")]},
    "pelacak-sehat-health-10": {
        "brand": "Vital", "hero_h": "Know your body, day by day.",
        "hero_sub": "Sleep, steps, heart rate and recovery — one calm dashboard.",
        "items": ["Sleep", "Steps", "Heart rate", "Recovery"],
        "stats": [("7h 24m", "Sleep last night"), ("9,842", "Steps today"), ("62", "Resting HR")]},
    "portofolio-ilustrator-18": {
        "brand": "June Park", "hero_h": "Illustration with a wink.",
        "hero_sub": "Editorial, packaging and murals — drawn by hand, delivered on time.",
        "items": ["Editorial", "Packaging", "Murals", "Picture books"],
        "stats": [("40+", "Published pieces"), ("12", "Magazines"), ("6", "Awards")]},
    "portofolio-fotografer-04": {
        "brand": "Aldo Reyes", "hero_h": "Light, honestly photographed.",
        "hero_sub": "Portraits, weddings and travel — available worldwide.",
        "items": ["Portraits", "Weddings", "Travel", "Editorial"],
        "stats": [("300+", "Shoots"), ("26", "Countries"), ("9", "Years shooting")]},
    "game-puzzle-mini-game-12": {
        "brand": "Blockwise", "hero_h": "One more level. Just one.",
        "hero_sub": "A tiny puzzle game with 120 levels, zero ads, and a daily challenge.",
        "items": ["Level 1 — First steps", "Level 24 — Crossroads", "Level 60 — Mirror maze", "Daily challenge"],
        "stats": [("120", "Levels"), ("0", "Ads"), ("4.9", "Player rating")]},
    "jurnal-pribadi-blog-20": {
        "brand": "Margin Notes", "hero_h": "Notes from a slow life.",
        "hero_sub": "Essays on work, books and walking — published every Sunday.",
        "items": ["On walking to work", "The case for paper", "A small room of books", "Slow mornings"],
        "stats": [("120", "Essays"), ("8,400", "Readers"), ("52", "Sundays a year")]},
    "panduan-wisata-travel-08": {
        "brand": "Wayfare", "hero_h": "Go further, pack lighter.",
        "hero_sub": "Field-tested guides, itineraries and maps for 40+ cities.",
        "items": ["Kyoto in 3 days", "Lisbon on foot", "Bali, slowly", "Mexico City eats"],
        "stats": [("40+", "Cities covered"), ("180", "Itineraries"), ("4.9", "Guide rating")]},
    "dasbor-toko-admin-16": {
        "brand": "Shopkeep", "hero_h": "Run the whole store from one screen.",
        "hero_sub": "Orders, stock, customers and payouts — updated live.",
        "items": ["Orders", "Stock", "Customers", "Payouts"],
        "stats": [("142", "Orders today"), ("$9,380", "Revenue today"), ("3", "Low-stock alerts")]},
    "galeri-arsitektur-24": {
        "brand": "Form & Field", "hero_h": "Buildings that earn their silence.",
        "hero_sub": "A gallery of houses, museums and pavilions from 12 countries.",
        "items": ["House on a Hill", "Museum of Light", "Pavilion 04", "Concrete Chapel"],
        "stats": [("86", "Projects"), ("12", "Countries"), ("9", "Awards")]},
    "blog-desain-editorial-06": {
        "brand": "The Grid", "hero_h": "Design, argued properly.",
        "hero_sub": "Essays, interviews and teardowns — no listicles, no hot takes.",
        "items": ["Why grids still matter", "The death of the hero image", "Talking with a type designer", "A teardown: airline check-in"],
        "stats": [("240", "Essays"), ("18,000", "Readers"), ("2× / week", "Publishing")]},
    "majalah-digital-media-14": {
        "brand": "Offscreen", "hero_h": "Stories worth your attention.",
        "hero_sub": "Long reads on culture, technology and the people making both.",
        "items": ["The quiet internet", "A city that codes", "The last darkroom", "Sound, on purpose"],
        "stats": [("60", "Long reads"), ("32,000", "Subscribers"), ("12", "Issues a year")]},
    "studio-yoga-landing-22": {
        "brand": "Stillwater Yoga", "hero_h": "Breathe in. Let the day go.",
        "hero_sub": "Small classes, real teachers, and a studio that smells like cedar.",
        "items": ["Morning flow", "Yin & restore", "Breathwork", "Beginners"],
        "stats": [("8", "Students per class"), ("14", "Classes a week"), ("4.9", "Member rating")]},
    "aplikasi-catatan-mobile-05": {
        "brand": "Noted", "hero_h": "Notes that find themselves.",
        "hero_sub": "Capture fast, search instantly, sync everywhere — free forever.",
        "items": ["Quick capture", "Smart search", "Sync everywhere", "Offline first"],
        "stats": [("0.4s", "To capture"), ("100%", "Offline"), ("Free", "Forever")]},
    "kit-komponen-ui-library-13": {
        "brand": "Prism UI", "hero_h": "Components that just fit.",
        "hero_sub": "48 accessible components, 6 themes, and tokens that stay in sync.",
        "items": ["Buttons", "Forms", "Navigation", "Data display"],
        "stats": [("48", "Components"), ("6", "Themes"), ("100%", "Accessible")]},
    "kalkulator-anggaran-21": {
        "brand": "Pennywise", "hero_h": "What can you actually afford?",
        "hero_sub": "A plain-language budget calculator — no account, no ads, no jargon.",
        "items": ["Income", "Housing", "Food", "Fun"],
        "stats": [("$0", "Cost to use"), ("2 min", "To a budget"), ("No", "Account needed")]},
}

# ------------------------------------------------- per-category blueprints
# Each category: the sections the site has top-to-bottom, with a one-line
# spec each. The prompt composer expands these into per-section specs.
CATEGORIES = {
    "Landing Pages": {
        "sections": [
            ("Navigation", "Logo left, links centre, one primary button right. Sticky, background turns solid on scroll."),
            ("Hero", "One big headline, one supporting line, two buttons, and a large visual below. No auto-playing video."),
            ("Logo strip", "A single quiet row of client or press names in muted type, no logos with colour."),
            ("Features", "Grid of feature cards, each with a short title and one plain sentence. No icons with colour — use simple line marks."),
            ("Showcase", "Large visual with a short caption. One clear example of the work, not a carousel."),
            ("Testimonials", "Two or three short quotes with a name and role each. No star ratings."),
            ("Pricing", "Three tiers, middle tier highlighted. Prices in plain text, no strikethrough games."),
            ("FAQ", "Accordion, one open at a time. Answers are one or two sentences."),
            ("Final CTA", "One headline, one button, generous white space around it."),
            ("Footer", "Four columns of links, copyright line, no newsletter pop-up."),
        ],
        "extra_8a": [
            ("FAQ accordion opens", "Click a question", "Panel expands, chevron rotates", "200ms ease-out", "V"),
            ("Logo strip scrolls", "Scroll", "Names drift slowly left, looping", "30s linear infinite", "V"),
        ],
    },
    "Dashboards": {
        "sections": [
            ("Sidebar", "Fixed left rail: logo, nav items with labels, user card at the bottom. Collapses to icons below 1024px."),
            ("Top bar", "Search field, date range, one primary action, avatar. Sticky within the content area."),
            ("KPI stats", "Row of stat cards: one big number, one label, one small change indicator. No sparklines."),
            ("Main chart", "One large chart with a legend and a time-range switch. Bars or a line, one accent colour only."),
            ("Data table", "Rows with status pills, sortable column headers, pagination at the bottom."),
            ("Activity feed", "Chronological list, newest first, one line per event with a timestamp."),
            ("Footer", "One quiet line: product name, version, and help link."),
        ],
        "extra_8a": [
            ("Chart bars grow", "Section enters viewport", "Bars rise from zero to their value", "700ms cubic-bezier(.22, 1, .36, 1)", "V"),
            ("Table row hover", "Hover a row", "Row background lightens", "150ms cubic-bezier(.4, 0, .2, 1)", "V"),
            ("Time-range switch", "Click a range", "Chart data cross-fades to the new range", "300ms cubic-bezier(.455, .03, .515, .955)", "V"),
        ],
    },
    "E-Commerce": {
        "sections": [
            ("Announcement bar", "One line, centred: shipping or returns note. Dismissible, does not return on reload."),
            ("Navigation", "Logo left, category links, search, cart button with a count badge. Sticky."),
            ("Hero", "One headline, one line of copy, one button, one large product visual."),
            ("Category chips", "Horizontal scrollable row of category pills, one active state."),
            ("Product grid", "Cards with image, name, price, and a quick-add button that appears on hover."),
            ("Feature strip", "Three short promises: shipping, returns, materials. Icons are simple line marks."),
            ("Reviews", "Two or three short customer quotes with a name each. No star ratings."),
            ("Newsletter", "One input + one button. Success message replaces the form, no redirect."),
            ("Footer", "Shop links, help links, social links, copyright line."),
        ],
        "extra_8a": [
            ("Quick-add appears", "Hover a product card", "Add button fades in over the image", "150ms cubic-bezier(.4, 0, .2, 1)", "V"),
            ("Cart badge bumps", "Add to cart", "Badge count updates and scales briefly", "300ms cubic-bezier(.22, 1, .36, 1)", "V"),
            ("Category chips scroll", "Drag or scroll", "Row scrolls horizontally with momentum", "300ms ease-out", "V"),
        ],
    },
    "Mobile Sites": {
        "sections": [
            ("Phone frame", "The whole site lives inside a phone frame on desktop; full-width on a real phone."),
            ("Status bar", "Time left, signal and battery right, in small muted type."),
            ("Home screen", "Greeting, today's summary, and the primary action button."),
            ("Stats row", "Three small stat cards in a row, one number and one label each."),
            ("List", "Rows with a title, a subtitle, and a chevron. Tapping a row opens its detail."),
            ("Detail sheet", "Slides up from the bottom, with a drag handle and a close button."),
            ("Tab bar", "Four tabs at the bottom with labels. Active tab is filled, others are muted."),
        ],
        "extra_8a": [
            ("Detail sheet slides up", "Tap a list row", "Sheet rises from the bottom of the phone", "300ms cubic-bezier(.16, 0, .13, 1)", "V"),
            ("Tab switch", "Tap a tab", "Content cross-fades, active tab fills", "150ms ease", "V"),
            ("Pull to refresh", "Pull the list down", "Spinner appears, list updates", "1.5s linear infinite (spinner)", "V"),
        ],
    },
    "Portfolio": {
        "sections": [
            ("Navigation", "Name or monogram left, links right, one contact button."),
            ("Hero", "Name in large type, one line about the work, one link to the work grid."),
            ("Work grid", "Masonry-style grid of project cards. Hover reveals the project title and year."),
            ("Selected project", "One large feature project with a long caption and three detail images."),
            ("About", "Portrait on one side, two short paragraphs on the other."),
            ("Services", "Short list of services with one line each. No pricing."),
            ("Contact", "One large email link and social links. Footer with copyright."),
        ],
        "extra_8a": [
            ("Work card hover", "Hover a project", "Image scales slightly, title slides up", "150ms cubic-bezier(.4, 0, .2, 1)", "V"),
            ("Project images fade", "Scroll into view", "Each image fades in, one after another", "300ms cubic-bezier(.455, .03, .515, .955)", "V"),
        ],
    },
    "Blog": {
        "sections": [
            ("Navigation", "Wordmark left, section links, search icon, subscribe button."),
            ("Featured article", "One large article: big title, one-line summary, author and date, large visual."),
            ("Article list", "Rows with title, summary, tag, and reading time. Newest first."),
            ("Topic chips", "Horizontal row of topic pills that filter the list."),
            ("Newsletter", "One input + one button, success message inline."),
            ("Footer", "Sections, about line, copyright."),
        ],
        "extra_8a": [
            ("Topic filter", "Click a topic pill", "List cross-fades to matching articles", "300ms cubic-bezier(.455, .03, .515, .955)", "V"),
            ("Article row hover", "Hover a row", "Title underlines, arrow slides right", "150ms cubic-bezier(.4, 0, .2, 1)", "V"),
        ],
    },
    "SaaS": {
        "sections": [
            ("Navigation", "Logo left, product links, sign-in link, one primary button."),
            ("Hero", "Headline, subcopy, email input + button, small trust line underneath."),
            ("Onboarding steps", "Numbered steps in a row, each with a title and one sentence. A progress indicator shows step 1 of 4."),
            ("Feature grid", "Cards with a title and one sentence each, grouped by theme."),
            ("How it works", "Three panels with a short caption each, in order."),
            ("Pricing", "Monthly / yearly toggle, three tiers, middle highlighted."),
            ("FAQ", "Accordion, one open at a time."),
            ("Final CTA", "Headline, email input + button, no credit-card line."),
            ("Footer", "Product, company, resources, legal columns."),
        ],
        "extra_8a": [
            ("Onboarding step advances", "Complete a step", "Progress bar fills, next step highlights", "300ms cubic-bezier(.22, 1, .36, 1)", "V"),
            ("Billing toggle", "Switch monthly / yearly", "Prices cross-fade to the new billing period", "150ms ease", "V"),
            ("FAQ accordion opens", "Click a question", "Panel expands, chevron rotates", "200ms ease-out", "V"),
        ],
    },
    "Finance": {
        "sections": [
            ("Sidebar", "Fixed left rail: logo, nav, accounts list, settings at the bottom."),
            ("Top bar", "Month selector, search, add-transaction button."),
            ("Balance hero", "One big balance number, change since last month, and two quick actions."),
            ("Spending chart", "One chart with category breakdown and a legend."),
            ("Transactions", "Rows with merchant, category pill, date, and amount. Newest first."),
            ("Budgets", "Progress bars per category with spent vs planned amounts."),
            ("Goals", "Cards with a progress ring and a target date each."),
            ("Footer", "One quiet line with help and privacy links."),
        ],
        "extra_8a": [
            ("Progress bars fill", "Section enters viewport", "Bars grow from zero to their percentage", "700ms cubic-bezier(.22, 1, .36, 1)", "V"),
            ("Progress rings draw", "Section enters viewport", "Ring strokes draw clockwise to their value", "800ms ease-out", "V"),
            ("Transaction row hover", "Hover a row", "Row background lightens", "150ms cubic-bezier(.4, 0, .2, 1)", "V"),
        ],
    },
    "Health": {
        "sections": [
            ("Top bar", "Date, greeting, settings icon."),
            ("Today rings", "Three concentric progress rings: move, exercise, stand. Centre shows the day's summary."),
            ("Stat cards", "Sleep, steps, heart rate, recovery — one number and one label each."),
            ("Activity chart", "One bar chart of the last 7 days with the current day highlighted."),
            ("Workout list", "Rows with workout name, duration, and calories."),
            ("Goals", "Weekly goal cards with a progress bar each."),
            ("Footer", "Sync status line and privacy note."),
        ],
        "extra_8a": [
            ("Rings draw", "Screen loads", "Rings draw clockwise to today's values", "800ms ease-out", "V"),
            ("Chart bars grow", "Section enters viewport", "Bars rise from zero", "700ms cubic-bezier(.22, 1, .36, 1)", "V"),
            ("Workout row expands", "Tap a workout", "Row expands to show sets and notes", "200ms ease-out", "V"),
        ],
    },
    "Education": {
        "sections": [
            ("Navigation", "Logo left, browse link, search, progress ring, avatar."),
            ("Hero", "Headline, subcopy, search bar, popular topics as chips."),
            ("Course grid", "Cards with title, instructor, level pill, rating, and lesson count."),
            ("Continue learning", "Progress bars for in-progress courses with a resume button."),
            ("Lesson player", "Video area with chapter list beside it. No autoplay."),
            ("Instructors", "Row of instructor cards with a name and a one-line bio each."),
            ("Pricing", "Free vs Pro, one highlighted tier."),
            ("Footer", "Courses, company, help columns."),
        ],
        "extra_8a": [
            ("Progress bars fill", "Section enters viewport", "Bars grow to the learner's progress", "700ms cubic-bezier(.22, 1, .36, 1)", "V"),
            ("Course card hover", "Hover a card", "Card lifts, image scales slightly", "150ms cubic-bezier(.4, 0, .2, 1)", "V"),
            ("Chapter list expands", "Click a module", "Lessons list expands below it", "200ms ease-out", "V"),
        ],
    },
    "Apps and Games": {
        "sections": [
            ("Top bar", "Game logo, level indicator, coins, settings."),
            ("Hero", "Game title, one-line pitch, play button, daily challenge card."),
            ("Game board", "The playable board: grid of tiles. One move per tap, score updates live."),
            ("How to play", "Three short rules with a tiny diagram each."),
            ("Levels", "Grid of level buttons: unlocked, current, locked. Current level pulses gently."),
            ("Leaderboard", "Top five players with scores. The player row is highlighted."),
            ("Footer", "One line: version, sound toggle, privacy link."),
        ],
        "extra_8a": [
            ("Tile flips", "Tap a tile", "Tile flips to reveal its face", "300ms cubic-bezier(.22, 1, .36, 1)", "V"),
            ("Score counts up", "Score changes", "Number counts up to the new total", "500ms ease-out", "V"),
            ("Current level pulses", "Idle", "Current level button pulses softly", "2s ease-in-out infinite", "V"),
        ],
    },
    "Food": {
        "sections": [
            ("Navigation", "Logo left, recipe links, search, save button."),
            ("Hero", "Headline, subcopy, search bar with popular searches underneath."),
            ("Category chips", "Horizontal row: breakfast, mains, baking, drinks."),
            ("Recipe grid", "Cards with image, title, time, and difficulty pill."),
            ("Recipe detail", "Ingredients list with checkboxes, numbered steps, one tip box."),
            ("Collections", "Three collection cards with a photo and a count."),
            ("Newsletter", "One input + one button, success message inline."),
            ("Footer", "Recipes, about, social links, copyright."),
        ],
        "extra_8a": [
            ("Ingredient checks off", "Tap an ingredient", "Checkbox fills, item strikes through", "150ms ease", "V"),
            ("Recipe card hover", "Hover a card", "Card lifts, image scales slightly", "150ms cubic-bezier(.4, 0, .2, 1)", "V"),
            ("Step highlights", "Scroll the steps", "Current step highlights as it enters view", "300ms cubic-bezier(.455, .03, .515, .955)", "V"),
        ],
    },
    "Travel": {
        "sections": [
            ("Navigation", "Logo left, destinations link, search, plan button."),
            ("Hero", "Full-width visual, headline, search bar with destination, dates, travellers."),
            ("Destination grid", "Cards with place name, country, and price-from line."),
            ("Itinerary", "Day-by-day timeline with one activity per day."),
            ("Reviews", "Two or three short traveller quotes with a name and trip each."),
            ("Booking strip", "Price summary, dates, one book button."),
            ("Footer", "Destinations, company, help columns."),
        ],
        "extra_8a": [
            ("Destination card hover", "Hover a card", "Image scales, price chip appears", "150ms cubic-bezier(.4, 0, .2, 1)", "V"),
            ("Itinerary reveals", "Scroll", "Each day fades in as it enters view", "300ms cubic-bezier(.455, .03, .515, .955)", "V"),
        ],
    },
    "Design": {
        "sections": [
            ("Navigation", "Wordmark left, index link, about link, search icon."),
            ("Hero", "One large statement line and a project count."),
            ("Filter bar", "Filter pills by type and by year."),
            ("Masonry gallery", "Staggered grid of project images with title and year on hover."),
            ("Project detail", "Large images, one paragraph, facts list: client, year, location."),
            ("About", "Two short paragraphs and a portrait."),
            ("Footer", "Index, contact, social links, copyright."),
        ],
        "extra_8a": [
            ("Gallery filter", "Click a filter pill", "Grid cross-fades to matching projects", "300ms cubic-bezier(.455, .03, .515, .955)", "V"),
            ("Project hover", "Hover a project", "Title and year fade in over the image", "150ms cubic-bezier(.4, 0, .2, 1)", "V"),
        ],
    },
    "Content & Media": {
        "sections": [
            ("Masthead", "Large wordmark centred, date line, section links underneath."),
            ("Headline story", "One large story: big title, standfirst, byline, large visual."),
            ("Story grid", "Cards with title, section label, and reading time."),
            ("Topics", "Row of topic pills that filter the grid."),
            ("Newsletter", "One input + one button, success message inline."),
            ("Footer", "Sections, about, social links, copyright."),
        ],
        "extra_8a": [
            ("Topic filter", "Click a topic pill", "Grid cross-fades to matching stories", "300ms cubic-bezier(.455, .03, .515, .955)", "V"),
            ("Story card hover", "Hover a card", "Title underlines, image scales slightly", "150ms cubic-bezier(.4, 0, .2, 1)", "V"),
        ],
    },
    "Components": {
        "sections": [
            ("Sidebar", "Fixed left rail: logo, component groups, search, theme switch."),
            ("Top bar", "Breadcrumb, search, version pill, GitHub link."),
            ("Component gallery", "Grid of component previews, each with a name and a variant count."),
            ("Component detail", "Live preview, props table, and a code block with a copy button."),
            ("Tokens", "Colour and spacing tokens as swatches with their values."),
            ("Footer", "Docs, resources, version line."),
        ],
        "extra_8a": [
            ("Code block copies", "Click copy", "Button label changes to Copied for 2 seconds", "150ms ease", "V"),
            ("Theme switch", "Toggle theme", "Colours cross-fade to the new theme", "300ms cubic-bezier(.455, .03, .515, .955)", "V"),
            ("Component card hover", "Hover a card", "Card lifts, border darkens", "150ms cubic-bezier(.4, 0, .2, 1)", "V"),
        ],
    },
}

# Shared motion rows every prompt carries (v0.app, measured 27 Nov 2026).
COMMON_8A = [
    ("Page enters", "First load / navigation", "Content fades in and rises slightly", "300ms cubic-bezier(.455, .03, .515, .955)", "V"),
    ("Section reveal", "Scroll, as a section enters the viewport", "Section fades in and rises into place", "300ms cubic-bezier(.455, .03, .515, .955)", "V"),
    ("Card hover", "Hover any card", "Card lifts 2px, shadow deepens", "150ms cubic-bezier(.4, 0, .2, 1)", "V"),
    ("Button hover", "Hover any button", "Opacity drops to 85%", "150ms cubic-bezier(.4, 0, .2, 1)", "V"),
    ("Link hover", "Hover a nav or text link", "Colour darkens to ink", "150ms cubic-bezier(.4, 0, .2, 1)", "V"),
    ("Dropdown opens", "Click a sort / filter control", "Menu slides down and fades in", "300ms cubic-bezier(.16, 0, .13, 1)", "V"),
    ("Skeleton loading", "While content loads", "Placeholder shimmer sweeps left to right", "1.5s ease-in-out infinite reverse", "V"),
    ("Shimmer", "While an image loads", "Shimmer sweeps across the placeholder", "2s linear infinite", "V"),
    ("Caret blink", "Typing in a text field", "Caret blinks", "1.25s ease-out", "V"),
]

# ---------------------------------------------------------- prompt composer

def compose_prompt(rec):
    """Full Agot/Tole-shaped generation prompt for one seed record."""
    slug = rec["slug"]
    s = SLUGS[slug]
    pal = STYLES[rec["style"]]
    cat = CATEGORIES[rec["category"]]
    brand = s["brand"]
    nav_links = ", ".join(x[0] for x in cat["sections"][:4])
    lines = []
    A = lines.append

    A(f"# GENERATION PROMPT — REBUILD THIS WEBSITE: {rec['title']}")
    A("")
    A("You are a Senior UI/UX Designer and front-end developer. Rebuild the "
      f"\"{rec['title']}\" website exactly as described below. This is a 1:1 "
      "replication prompt: same layout top to bottom, same sections, same copy, "
      "same colours, same spacing, same interactions. Do not add sections, "
      "colours, or components beyond this description. Do not invent a real "
      "brand, logo, or photograph — every name and visual below is a generic "
      "placeholder.")
    A("")
    A("## Role")
    A("Rebuild one single-page website from this prompt only. Output one HTML "
      "file with inline CSS and JS, ready to open in a browser.")
    A("")
    A("## Goal")
    A(f"A faithful rebuild of a {rec['category'].lower()} website in the "
      f"{rec['style']} style, as listed in the {rec['sourceGallery']} gallery. "
      "A visitor must recognise the layout, the sections, and the interactions "
      "from the description alone.")
    A("")
    A("## Rules")
    A("- Copy the copy below verbatim. Do not paraphrase, do not fix typos, "
      "do not shorten sentences.")
    A("- Use only the colours listed in section 3. No other colours.")
    A("- Follow the section order in section 6 exactly, top to bottom.")
    A("- Animations must use the durations and easings in the §8A table. "
      "If a duration is not listed there, use the v0 motion defaults: "
      "150ms ease for enter/exit, 150ms cubic-bezier(.4, 0, .2, 1) for hover, "
      "200ms ease-out for accordions.")
    A("- No lorem ipsum. No fake brand logos. No stock photos with watermarks. "
      "Draw simple placeholders with CSS where a photo would go.")
    A("- The site must render fully with JavaScript and motion disabled, and "
      "stack cleanly at 390px width.")
    A("")
    A("## 1. IDENTITY")
    A(f"- Brand (placeholder): {brand}.")
    A(f"- Type: {rec['category']} website, {rec['style']} style, listed in the "
      f"{rec['sourceGallery']} gallery.")
    A(f"- Voice: plain, direct, confident. Short sentences. No marketing hype.")
    A(f"- Tags: {', '.join(rec['tags'])}.")
    A("")
    A("## 2. SITE MAP")
    A(f"- Home (`/`): {', '.join(x[0] for x in cat['sections'])}.")
    A("- No other pages. All navigation is anchor links on the one page.")
    A("")
    A("## 3. COLOUR PALETTE")
    A(f"- Background: {pal['bg']}. Text: {pal['ink']}. Muted text: {pal['muted']}.")
    A(f"- Accent: {pal['accent']} (buttons, links, highlights). Secondary accent: {pal['accent2']}.")
    A(f"- Surface (cards, panels): {pal['surface']}. Chip background: {pal['chip']}.")
    A("- Borders: #E4E4E7. Page background outside cards: #FAFAFA.")
    A("- No other colours. The accent is used sparingly — never as body text at small sizes.")
    A("")
    A("## 4. TYPOGRAPHY")
    A("- No font name is published for this site — do not invent one. Use the "
      "system sans (Geist, Inter, or system-ui) throughout.")
    A("- Display headlines: bold, tight leading, 24px on mobile / 32px on desktop.")
    A("- Section headings: semibold, 20px. Body copy: regular, 14px, relaxed leading.")
    A("- Labels and pills: small uppercase, letterspaced, 11–12px.")
    A("- Numbers and stats: bold, larger than the label beside them.")
    A("")
    A("## 5. GENERAL LAYOUT")
    A("- Container: max-width 1264px, padding 16px on mobile / 24px on desktop.")
    A("- Section gap: 40px on mobile / 72px on desktop. Card grid gap: 24px.")
    A("- Cards: white background, 1px #E4E4E7 border, 12px radius, no shadow at rest.")
    A("- Buttons: 12px radius, 14px medium text, padding 10px 20px. Primary button "
      "is ink (#171717) with white text; secondary is white with a border.")
    A("- Mobile: one column everywhere; navigation collapses to a menu button.")
    A("")
    A("## 6. SECTION ORDER (top to bottom)")
    for i, (name, spec) in enumerate(cat["sections"], 1):
        A(f"{i}. {name}: {spec}")
    A("")
    A("## 7. PER SECTION")
    for name, spec in cat["sections"]:
        A(f"### 7. {name}")
        A(f"- {spec}")
        if name == "Hero":
            A(f"- Headline, verbatim: \"{s['hero_h']}\"")
            A(f"- Supporting line, verbatim: \"{s['hero_sub']}\"")
            A(f"- Brand name in the navigation, verbatim: \"{brand}\".")
        if name in ("Features", "Stats row", "KPI stats", "Stat cards"):
            A(f"- Items, verbatim: {'; '.join(s['items'])}.")
        if name in ("Testimonials", "Reviews"):
            A("- Quotes are short, plain, and attributed to a first name and role only.")
        if name == "Pricing":
            A("- Prices are plain text. No strikethrough, no countdown, no fake discount.")
        if name in ("FAQ",):
            A("- One panel open at a time. Opening one closes the others.")
        A("")
    A("## 8. COMPONENTS & INTERACTIONS")
    A("- Buttons: primary (ink), secondary (white, bordered). Hover: opacity 85%, 150ms.")
    A("- Cards: hover lift 2px + shadow, 150ms cubic-bezier(.4, 0, .2, 1).")
    A("- Pills/chips: one active state (ink background, white text); inactive is white with a border.")
    A("- Accordion (FAQ): grid-rows animation, 200ms ease-out, chevron rotates 45 degrees.")
    A("- Dropdowns (sort/filter): slide down + fade in, 300ms cubic-bezier(.16, 0, .13, 1).")
    A("- Loading states: skeleton 1.5s ease-in-out infinite reverse; shimmer 2s linear infinite.")
    A("- Text fields: border-colour transition only, 200ms cubic-bezier(0.31, 0.1, 0.08, 0.96).")
    A("- Caret blink in text fields: 1.25s ease-out.")
    A("")
    A("### §8A Animation per individual movement")
    A("")
    A("| # | Movement | Trigger | Behaviour | Duration / Easing | Status |")
    A("|---|---|---|---|---|---|")
    rows = list(COMMON_8A) + list(cat["extra_8a"])
    for i, (mov, trig, beh, dur, st) in enumerate(rows, 1):
        A(f"| {i} | {mov} | {trig} | {beh} | {dur} | {st} |")
    A("")
    A("## 9. FLOWS")
    A(f"- Entry: page load → content fades in (300ms, cubic-bezier(.455, .03, .515, .955)) → hero visible.")
    A(f"- Browse: scroll → each section reveals as it enters the viewport → footer.")
    A(f"- Navigate: click a nav link ({nav_links}) → smooth scroll to that section.")
    A("- Primary action: click the main button → the action for that section (copy, open, or start). "
      "No redirect, no pop-up, no sign-in wall.")
    A("")
    A("## 10. RESPONSIVE")
    A("- 390px: one column, navigation collapses, grids become a single column, "
      "tables scroll horizontally, hero headline 24px.")
    A("- 768px: two-column grids where the section allows it.")
    A("- 1024px and up: full multi-column layout, sidebar visible where the section defines one.")
    A("- prefers-reduced-motion: all animation and smooth scrolling off.")
    A("")
    A("## 11. WHAT DOES NOT EXIST")
    A("- No sign-in wall, no paywall, no newsletter pop-up, no cookie banner.")
    A("- No likes, no follower counts, no social proof counters.")
    A("- No video autoplay, no sound, no chat widget.")
    A("")
    A("## BUILD")
    A("- One single-page site (HTML + CSS + JS).")
    A("- Use only the sections, copy, colours, and animations above.")
    A("")
    A("## VERIFY")
    A("- Every section from section 6 is present, in order, with the verbatim copy.")
    A("- Every §8A row has its duration and easing implemented as written.")
    A("- The page works with JavaScript disabled (content still visible) and at 390px width.")
    A("")
    A("## HONEST LIMITS")
    A("- This is a sanitised seed prompt: the brand name, copy, and visuals are "
      "generic placeholders, not the original site's brand, text, or photos.")
    A("- Real Agot/Tole prompts carry the original site's verbatim copy and "
      "measured CSS values; this seed carries the same structure with "
      "placeholder content.")
    return "\n".join(lines)


# -------------------------------------------------------- previewSite builder

def build_preview_site(rec):
    """Structured sections the live scrollable PreviewSite renders from."""
    slug = rec["slug"]
    s = SLUGS[slug]
    pal = STYLES[rec["style"]]
    cat = CATEGORIES[rec["category"]]
    sections = []
    for name, _spec in cat["sections"]:
        if name in ("Navigation", "Top bar", "Status bar", "Sidebar", "Footer", "Announcement bar"):
            continue
        if name == "Hero" or name in ("Balance hero", "Today rings"):
            sections.append({"type": "hero", "title": s["hero_h"], "text": s["hero_sub"],
                             "button": "Get started"})
        elif name in ("Features", "Feature grid", "Services"):
            sections.append({"type": "features", "title": name,
                             "items": [{"title": it, "text": "One plain sentence about " + it.lower() + "."}
                                       for it in s["items"]]})
        elif name in ("KPI stats", "Stats row", "Stat cards"):
            sections.append({"type": "stats",
                             "items": [{"value": v, "label": l} for v, l in s["stats"]]})
        elif name == "Product grid":
            sections.append({"type": "products", "title": "Best sellers",
                             "items": [{"name": it.rsplit(" — ", 1)[0],
                                        "price": it.rsplit(" — ", 1)[1] if " — " in it else ""}
                                       for it in s["items"]]})
        elif name in ("Main chart", "Spending chart", "Activity chart"):
            sections.append({"type": "chart", "title": name,
                             "bars": [{"label": w, "value": v} for w, v in
                                      [("Mon", 42), ("Tue", 68), ("Wed", 55), ("Thu", 80),
                                       ("Fri", 61), ("Sat", 90), ("Sun", 74)]]})
        elif name in ("Data table", "Transactions"):
            sections.append({"type": "table", "title": name,
                             "rows": [[it, "This week", "$" + str(20 + 17 * i)] for i, it in enumerate(s["items"])]})
        elif name in ("Testimonials", "Reviews"):
            sections.append({"type": "testimonials", "title": name,
                             "items": [{"quote": "Simple, fast, and it just works. I recommend it to everyone I know.",
                                        "name": "Maya", "role": "Regular user"},
                                       {"quote": "The first tool I open every morning. Nothing else comes close.",
                                        "name": "Dimas", "role": "Power user"}]})
        elif name == "Pricing":
            sections.append({"type": "pricing", "title": "Pricing",
                             "items": [{"name": "Free", "price": "$0",
                                        "features": ["Core features", "1 project", "Community support"]},
                                       {"name": "Pro", "price": "$12/mo",
                                        "features": ["Everything in Free", "Unlimited projects", "Priority support"]},
                                       {"name": "Team", "price": "$29/mo",
                                        "features": ["Everything in Pro", "5 seats", "Admin controls"]}]})
        elif name == "FAQ":
            sections.append({"type": "faq", "title": "Frequently asked questions",
                             "items": [{"q": "Do I need an account to try it?",
                                        "a": "No. The free tier works without signing up."},
                                       {"q": "Can I cancel anytime?",
                                        "a": "Yes. Cancel in one click, no emails, no calls."}]})
        elif name in ("Showcase", "Selected project", "Project detail", "Recipe detail", "Lesson player"):
            sections.append({"type": "showcase", "title": name,
                             "text": "One clear example of the work, with a short caption underneath."})
        elif name in ("Work grid", "Masonry gallery", "Destination grid", "Recipe grid", "Course grid",
                      "Gallery", "Article list", "Story grid", "Collections", "Levels", "Component gallery"):
            sections.append({"type": "grid", "title": name,
                             "items": [{"title": it, "meta": "View →"} for it in s["items"]]})
        elif name in ("Onboarding steps", "How it works"):
            sections.append({"type": "steps", "title": name,
                             "items": [{"n": i + 1, "title": it, "text": "Do this step, then move on."}
                                       for i, it in enumerate(s["items"])]})
        elif name in ("Logo strip",):
            sections.append({"type": "marquee", "items": ["Northwind", "Field & Co", "Paperplane", "Atlas", "Mono"]})
        elif name in ("Newsletter",):
            sections.append({"type": "newsletter", "title": "Get one email a week",
                             "text": "No spam. Unsubscribe anytime."})
        elif name in ("Final CTA", "Booking strip"):
            sections.append({"type": "cta", "title": s["hero_h"], "text": s["hero_sub"], "button": "Get started"})
        elif name in ("Activity feed", "Workout list", "List"):
            sections.append({"type": "list", "title": name,
                             "items": [{"title": it, "meta": "Today"} for it in s["items"]]})
        elif name in ("Budgets", "Goals"):
            sections.append({"type": "bars", "title": name,
                             "items": [{"label": it, "value": v} for it, v in zip(s["items"], [72, 45, 88, 60])]})
        elif name in ("About", "Instructors"):
            sections.append({"type": "about", "title": name,
                             "text": "Two short paragraphs. Plain, direct, no hype."})
        elif name in ("Itinerary",):
            sections.append({"type": "steps", "title": "Day by day",
                             "items": [{"n": i + 1, "title": it, "text": "One activity per day, unhurried."}
                                       for i, it in enumerate(s["items"])]})
        elif name in ("Game board",):
            sections.append({"type": "game", "title": "Play a round",
                             "tiles": ["A", "B", "C", "D", "E", "F", "G", "H"]})
        elif name in ("Phone frame", "Home screen"):
            sections.append({"type": "phone", "title": s["hero_h"], "text": s["hero_sub"],
                             "items": s["items"]})
        elif name in ("Detail sheet", "Tab bar"):
            continue
        elif name in ("Tokens",):
            sections.append({"type": "tokens", "title": "Design tokens",
                             "items": [{"label": "Accent", "value": pal["accent"]},
                                       {"label": "Background", "value": pal["bg"]},
                                       {"label": "Text", "value": pal["ink"]}]})
        elif name in ("Component detail",):
            sections.append({"type": "showcase", "title": "Button — Primary",
                             "text": "Live preview with props and a copy button."})
        else:
            sections.append({"type": "features", "title": name,
                             "items": [{"title": it, "text": "One plain sentence about " + it.lower() + "."}
                                       for it in s["items"]]})
    return {
        "brand": s["brand"],
        "palette": pal,
        "nav": [x[0] for x in cat["sections"][:4]],
        "sections": sections,
    }


# ------------------------------------------------------------------- main

def main():
    total_before = 0
    total_after = 0
    for path in sorted(glob.glob(os.path.join(ROOT, "shards", "*.json"))):
        with open(path, encoding="utf-8") as f:
            shard = json.load(f)
        for rec in shard["items"]:
            before = len(rec.get("promptExcerpt", "").split())
            rec["prompt"] = compose_prompt(rec)
            rec["previewSite"] = build_preview_site(rec)
            after = len(rec["prompt"].split())
            total_before += before
            total_after += after
            print(f"{rec['slug']}: excerpt {before} words -> full prompt {after} words, "
                  f"{len(rec['previewSite']['sections'])} preview sections")
        with open(path, "w", encoding="utf-8") as f:
            json.dump(shard, f, ensure_ascii=False, indent=2)
            f.write("\n")
    print(f"TOTAL: excerpt {total_before} words -> full prompt {total_after} words")


if __name__ == "__main__":
    main()
