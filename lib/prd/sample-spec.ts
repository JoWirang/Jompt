// The sample Spec shown on the "Coming soon" page (app/prd/new). It is a shortened excerpt of a
// real Spec for an invented business, so visitors can see what the generator will write. It is
// fixed text: nothing here is generated, stored or sent anywhere. Keep it English (Specs are
// always written in English; only the website copy inside follows the chosen site language).
//
// Sections 1 to 7 appear in full (shortened); 8 to 11 and the build prompt are only listed
// (SAMPLE_SPEC_MORE), which keeps the page light and the full Spec worth generating.

export const SAMPLE_SPEC_NAME = "Kopi Senja";

export const SAMPLE_SPEC_MD = `# Website Spec — Kopi Senja

## 1. Overview

Kopi Senja is a 5-page food and drink website. The main thing a visitor should be able to do: get in touch.

- **In the owner's words:** A small specialty coffee shop in Bandung that roasts its own beans, serves breakfast and sells beans online. Regulars come for the cold brew.
- **Audience:** Customers who find us online and nearby
- **Primary action:** Get in touch
- **Voice:** clear and friendly. **Site language:** English.
- **Built on:** the template you pick. It supplies the layout rhythm, grid and motion; every brand, line of copy and image from it is replaced.
- **How complete the brief was:** 86/100 (strong brief). Biggest gap: logo and pictures. A sample marked *(Example — replace)* fills it until you reply.

## 2. Goals and success metrics

These are starting targets, each with the reasoning behind it. Replace them with your real numbers after the first 30 days.

| Goal | Target | Why this number | How to measure |
|---|---|---|---|
| Get in touch — main action | 8% of visitors use the main button within 90 days | The page has one clear action, shown twice. At 1,000 visits a month, 8% is 80 actions: enough to see a pattern. | Click events on the main button ÷ unique visitors |
| Visits and orders | 5% of mobile visitors tap directions, call or order within 90 days | People look up a food place on their phone minutes before they go. 5% of 1,000 mobile visits is 50 people deciding to come or order. | Taps on directions, phone and order links |
| Speed on phones | Largest Contentful Paint of 2.5 s or less for 75% of mobile visits | 2.5 s is the “good” threshold in Google's Core Web Vitals, and most visitors arrive on a phone. | PageSpeed Insights field data |

## 3. Users and key journeys

- **The careful first-timer** — A first-time visitor deciding whether to come.
  1. Opens the home page and scans the three reasons to stay.
  2. Goes on to “Menu” to see the dishes, the prices and where the place is.
  3. Comes back to the home page.
  4. Presses “Send a message”.

## 4. Sitemap

- **Home** (\`/\`) — hero, introduction, three reasons to stay, best sellers.
- **Menu** (\`/menu\`) — hero, menu list, notes.
- **About** (\`/about\`) — hero, story, principles.
- **Gallery** (\`/gallery\`) — hero, photo grid.
- **Contact** (\`/contact\`) — intro, contact form, direct details.

Header navigation on every page: Home · Menu · About · Gallery · Contact. The wordmark links to Home. The footer repeats the same links.

## 5. Pages and sections

Draft copy is a starting point: edit it so every statement is true for Kopi Senja. Header and footer are defined once and shared by all pages.

### Home (\`/\`)

1. **Hero**
   - **Purpose:** Say who this is for and make the main action obvious.
   - **Headline:** “Kopi Senja, made to be shared”
   - **Copy:** “A small specialty coffee shop in Bandung that roasts its own beans, serves breakfast and sells beans online. See what is on the menu and find your way to us.”
   - **Button:** “Get in touch”
   - **Template layout:** the reference's hero block

2. **Three reasons to stay**
   - **Purpose:** Give three scannable reasons, each one concrete.
   - Card 1 — **On the menu**: Our most ordered items with photos and prices, one tap from the menu page.
   - Card 2 — **Come by**: Address, opening hours and a map, so planning a visit takes seconds.
   - Card 3 — **Take it home**: Order ahead or have it delivered, depending on what Kopi Senja offers.

3. **Best sellers**
   - **Purpose:** Help first-time visitors choose.
   - **Headline:** “Not sure what to try?”
   - Item 1: “Cold brew — Rp 28.000”
   - Item 2: “Es kopi susu — Rp 22.000”
   - Item 3: “Nasi goreng kampung — Rp 35.000”

*The full Spec goes on like this for every section of every page.*

## 6. Features and functional requirements

1. **Main action: “Get in touch”**
   - Acceptance criteria:
     - The button appears in the header, in the hero and in the closing block, with different wording in the closing block.
     - It opens a link stored once as a setting.
     - Every use is tracked as one named event.
2. **Responsive layout**
   - Acceptance criteria:
     - No horizontal scrolling at 320 px wide.
     - Multi-column blocks stack into one column on phones; tap targets are at least 44 × 44 px.
3. **WhatsApp chat button**
   - Acceptance criteria:
     - A floating button on every page that opens WhatsApp with a pre-filled message.
     - The number is stored once in a setting, in international format.

## 7. Design direction

**Design translation.** The template you pick supplies the *structure*: its layout rhythm, grid, type scale and motion character. The *mood* comes from your subject and your wishes.

- **Mood:** Warm and appetising. Food sites work best with warm, earthy colours that feel like the product: roast, crust, leaf.
- **Colour tokens:**

| Token | Hex | Use |
|---|---|---|
| \`--color-ink\` | \`#2B1B12\` | Headings and body text |
| \`--color-bg\` | \`#FBF5EC\` | Page background |
| \`--color-muted\` | \`#75655A\` | Secondary text and captions |
| \`--color-accent\` | \`#B4561F\` | Buttons and highlights (button label: #FFFFFF) |
| \`--color-accent-2\` | \`#3F6B4F\` | Secondary highlights, tags and illustrations |

- **Contrast:** body text on background: 15.3:1 ✓; button label on accent: 4.9:1 ✓.
- **Alternative palettes** (equally readable, in case the main one is not quite right): **Fresh and leafy** and **Dark and moody**.
- **Typography:** **DM Serif Display** for headings and **DM Sans** for body text; both are free on Google Fonts. Body 16–18 px with a 1.6 line height.
`;

// What the full Spec also holds. English and Indonesian labels for the page; the Spec itself stays English.
export const SAMPLE_SPEC_MORE: { en: string; id: string }[] = [
  { en: "8. Content checklist", id: "8. Daftar konten" },
  { en: "9. Technical notes", id: "9. Catatan teknis" },
  { en: "10. Launch plan", id: "10. Rencana peluncuran" },
  { en: "11. Suggestions and open questions", id: "11. Saran dan pertanyaan terbuka" },
  { en: "Build prompt (ready to paste)", id: "Prompt build (siap tempel)" },
];
