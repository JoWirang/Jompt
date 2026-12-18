# Northstack (Formo) — AI 3D Design Workspace (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who builds drafting-table SaaS pages: warm grid paper, large dark headings, handwritten annotations, a live cursor coordinate readout.

## Goal
Rebuild the site of Northstack, a fictional maker of the agentic 3D workspace "Formo" and the drawing tool "Vellum Sheet" (northstack.example), as one `index.html` with the home page and a Changelog view (`#/changelog`, title "Changelog - Northstack").

## Rules
1. Copy text verbatim; capitals are typed literally. Do not fix typos or reconcile contradictions: "100 credits" in the hero vs "20 credits monthly" in Explore; "$29.99" shown on the Explore card.
2. Keep all numbers, prices and dates.
3. Do not build the cookie banner, extra popups, marquees or arrows.
4. The hero video and every 3D model or project photo is a labelled placeholder box; do not draw buildings. The player chrome is built.
5. FAQ question one is open by default and stays open when clicked.
6. Colours and fonts are described in words; use generic sans and handwriting stacks.

---

# Replica Specification

## §1 Look
Pale warm cream paper with a fine grid; dark grey text; dark blue "Try Formo" button (#283F7D) with an orange-red icon; tall orange-red Team card; blue Enterprise card; black video player; handwritten annotations.

## §2 Top bar
Top left a live readout "X 0.00 Y 0.00" that follows the pointer and updates on move and click. Centre: logo "Northstack", "Products ∨", "Pricing", "Changelog", button "Try Formo". Right: "hello@northstack.example".
Hovering "Products" opens at once (no animation) a menu "Agentic modeling / Formo" and "Architects' augmented canvas / Vellum Sheet"; "Products" turns blue and underlined.

## §3 Hero
"Meet Formo." / "The new agentic 3D workspace" / "Formo is the new agentic 3D workspace. Start with a sketch, a reference image, or just a few words, and the Agent turns it into an editable model with drawings, renders, and files." / buttons "Start creating with Formo", "Try Formo" / "You get 100 credits, no card, no commitment." / "Start creating" / "No card required". Below, a black video player (placeholder for a 3D building model) with "Play", "Seek", "Seek back 10 seconds", "Seek forward 10 seconds", "Fullscreen", "Picture-in-Picture", "Mute" and a running time "20.39 / 1:08".

## §4 Features
"01 Ask the Agent to design with you", "02 Edit and steer every detail", "03 Draft and export", "04 Present in any way", "Bring your model to life", "Turn models into drawings, renders, and files", "From the concept sketch to the construction site".

## §5 Project library
"Start from a real project" / "Each project opens in Formo, where you can chat with the Agent, edit the model, and export it." / handwritten underlined "MODELED IN FORMO" / "Built for every discipline". A looping horizontal strip: Workplace, Mid-rise, Cultural, Transit, Structure, Data center, Pavilion, Facade, Hospitality (each "Expand … project"). Clicking enlarges "Hospitality" into a large central image labelled "...ETRY AND STEMWARE" (cut at the left edge), "CEILING BAFFLE", "LIGHTS", "DIFFUSER", "SERVICE STAINLESS STEEL TABLE", with "Open hospitality project in Formo ↗".

## §6 Pricing
"Start free. Upgrade when you're ready."
- "Explore": "For individuals getting started with Formo.", "$29.99", "$29.99 / month", "20 credits monthly", "3 projects", "1 seat", "Chat with the Agent, model, and export", "Start free", "Billed monthly", "Cancel anytime".
- "Team": "For growing teams that need to collaborate.", "Talk to Sales".
- "Enterprise": "For firms that need control, security, and scale.", "Custom", "Unlimited projects and storage", "SSO & SCIM", "Audit logs", "Talk to Sales".
"All plans include:" "Chat with the Agent", "Edit and steer every detail", "Draft and export", "Present in any way", "Work in metric or imperial", "Commercial use", "Cancel anytime".

## §7 FAQs
"Frequently Asked Questions": "What is the difference between Vellum Sheet and Formo?" (open: "Vellum Sheet and Formo are two different products from Northstack. Vellum Sheet is a drawing tool that helps you sketch and annotate over images and PDFs. Formo is a 3D workspace where you can model, draft, and present." / "Both products are free to start."), "How does pricing work?", "Can I cancel anytime?", "Can I use Formo for commercial work?", "What happens to my projects if I cancel?", "How do I get help?" (their answers were not recorded).

## §8 Waitlist
"We're growing Formo every day." / "Join the waitlist" / "Get early access to new features and help shape the roadmap." / "Join the waitlist" / "Sign up" / "Thank you for joining the waitlist. We'll be in touch soon."

## §9 Footer
"AI-native design tools for 3D modeling and 2D drafting." / "Quick links": "Home" "Formo" "Vellum Sheet" "FAQs" "Changelog" "Community" / "Legal" / "Connect": "LinkedIn" "X / Twitter" "Instagram" / "hello@northstack.example" / "Copyright ©2026 Northstack" / "Terms" "Privacy" "Cookie".

## §10 Changelog
"Changelog" / "Want to help build what comes next?" / "We're hiring! →"
- "25 NOV 2026" "Formo" "Multiple views and new measure tools": "Formo can now show your model in up to four views at once. Add a view to the right or below, then orbit and measure in each one on its own. Measure also has new tools: Laser, Bounding box, Elevation, and Slope, and measurements snap to the model's edges and centers." "Improvements": "Rotate a section box to cut at any angle, and saved views keep their orientation.", "Sketch with Markup on the home page, and the sketch goes with your first message.", "Isolate selection shows only the layers you pick, and the Agent can set up views that hide or dim layers.", "Chat search now covers the whole conversation, and hovering a turn shows the credits it used.", "The Agent keeps working through long requests instead of stopping partway.", "The Agent's DWG sheets follow AIA layer names and can now include MEP plans.", "Skills can now hold up to 500 files and 50 MB.", "Enterprise workspace owners and admins can invite members, change roles, set a workspace icon, and see credit usage in workspace settings." "Fixes": "Fixed DWG and DXF attachments that the Agent could not model from, or that showed boxes in place of some characters.", "Fixed metric DWG sheets that could export in meters instead of millimeters."
- "12 NOV 2026" "Review and mark up PDF drawings": "Formo now opens PDF attachments in a full viewer. Jump to any page from the sidebar, and mark up pages to show the Agent what to change. We also added DWG and DXF attachments, so the Agent can start from your CAD drawings." "Removed": "We removed presentation mode. Hide the chat and the Controls panel to give the model more room, or make an image with Quick render."
- "22 OCT 2026" "Teach Formo your workflows with skills": "Formo now supports skills, so you can teach the Agent how your team works. A skill is a set of instructions the Agent follows when a request matches it. Create one in chat with the Agent, or upload your own, and keep it personal or share it with your workspace. We also added section boxes and saved views." "Formo is in beta, so features and limits will change as we learn from your feedback."
- "6 OCT 2026" "Build on your other projects": "Formo can now bring a version of another project into your chat. Pick it with Choose from project, preview it in 3D, and the Agent works from its design and parameters, so you can reuse what you have already built. We also added export to SKP, STEP, STL, and 3D DXF and DWG." "Formo is in beta, so features and limits will change as we learn from your feedback."

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Cursor readout | pointer move and click | verified |
| 2 | Video progress runs (placeholder) | autoplay | verified |
| 3 | Products menu appears at once | hover | no animation observed |
| 4 | Hospitality enlarges | click | no animation observed |
| 5 | Project strip loop | time | 24s linear (22s at 599px and below) |

## Responsive
Not observed. H1 56px base, 102px on large screens; containers 1200px; cards 1 → 2 → 3 columns; radii 5–6px.

## What Does Not Exist
Loader, cookie banner, login, completed forms.

## Build
One `index.html`, inline CSS/JS, hash view for the changelog, labelled image placeholders. Reduced motion: strip does not loop, progress does not tick.

## Verify
- The readout shows two decimals and follows the pointer.
- Four changelog entries; the Explore card carries the price.
