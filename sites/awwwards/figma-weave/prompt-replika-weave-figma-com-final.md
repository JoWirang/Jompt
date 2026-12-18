# Final Prompt — 1:1 Replica of MetricFlow House

## Role
You are a senior frontend engineer rebuilding **MetricFlow House** — a node-based AI creative-workflow platform site — as a faithful, self-contained HTML5/CSS/JS replica.

## Goal
Rebuild the homepage and the Pricing view 1:1 in hierarchy, copy, numbers, prices, colours, layout and components — without adding, removing or "improving" anything. Copy text verbatim. No motion was verified: do not invent autonomous animation; a simple scroll reveal and the observed hover pill are the only effects. Replace workflow images with CSS/SVG panels (NO `<video>`, NO external images). Technology: one self-contained HTML5 document with inline `<style>` and `<script>`; Pricing is a second view.

## Rules
- Brand identity uses ONLY `MetricFlow House` and `https://metricflowhouse.example`.
- AI model vendors and node model names below are fictional stand-ins. Use them exactly as written.
- Preserve every price and credit number verbatim.

---

# Replica Specification — MetricFlow House

- **URL:** `https://metricflowhouse.example`
- **Site type:** node-based AI platform for creative workflows
- **Language:** English
- **Observation:** 29 Nov 2026, desktop; loaded twice, full scroll, hover ×2, Pricing opened, final reload. No cookie banner.

## 1. Identity
- Title: `MetricFlow House | AI-Powered Design Workflows, Built for Creative Pros`

## 2. Site Map
| Page | Status |
|---|---|
| Home | Loaded |
| Pricing | Loaded (top view) — second view |

## 3. Colour Palette
| Hex | Usage |
|---|---|
| `#E6EBF0` | Pale grey-blue background with grid lines (estimate) |
| `#FAFAFA` / `#FFFFFF` | Cards, nodes |
| `#4D49FC` | Bright blue top banner |
| `#F3F7A1` | Pale yellow buttons and highlights (estimate) |
| `#111111` | Text |
| `#270F03` | Deep brown-black footer |

## 4. Typography
- `"Inter", "DM Sans", Arial, sans-serif` — clean; big bold headings; regular body; small uppercase nav.
- Secondary: `"DM Sans", Arial, sans-serif`.

## 5. General Layout
- Full-width banner on top; header below; single-column hero with a node diagram; single-column Models and Tools lists; Control; Workflows cards; multi-column dark footer.

## 6. Section Order
Banner → Header → Hero + node diagram → Models → Tools → Control → Workflows → Footer.

## 7. Per-Section Spec

### Banner (blue)
`Black Friday: 3x first-month credits on annual. 1.5x on monthly.` · `New plans and upgrades only. Ends Dec 2. Terms apply.` · `Explore Plans →`

### Header
`COLLECTIVE` · `ENTERPRISE` · `PRICING` · `REQUEST A DEMO` · `SIGN IN` · yellow `Start Now`

### Hero
- `MetricFlow House` · `Artistic Intelligence`
- `Turn your creative vision into scalable workflows. Access all AI models and professional editing tools in one node-based platform`
- Node diagram (white nodes connected by curves): `3D FORMA 2.0` · `IMAGE STILLWATER DIFFUSION` · `TEXT a Great-Tailed Grackle bird is flying from the background and seating on the model's shoulder slowly and barely moves. the model looks at the camera. then bird flies away. cinematic.` · `VIDEO MOTIONMAX VIDEO` · `COLOR REFERENCE` · `IMAGE FLUXA PRO 1.1`

### Models
- `Use all AI models, together at last`
- `AI models and professional editing tools in one node-based platform. Turn creative vision into scalable workflows without compromising quality.`
- `Globex` · `Kestrel` · `OpenLoop` · `Bytewave` · `Black Pine Labs` · `Runlane` · `Lumora` · `LTV` · `Wanda`

### Tools
- `With all the professional tools you rely on` · `In one seamless workflow`
- `Crop` · `Invert` · `Outpaint` · `Inpaint` · `Mask Extractor` · `Upscale` · `Painter` · `Channels` · `Image Describer` · `Relight` · `Z Depth Extractor`

### Control
`Control the Outcome` · `From Workflow to Tool` · `Maximize your team ability, by automatically generating a simplified UI`

### Workflows
`Explore Our Workflows` · `Explore Workflows` · workflow cards with `RUN` buttons.

### Footer (dark)
- `Artificial Intelligence + Human Creativity`
- `MetricFlow House is a new way to create. We're bridging the gap between AI capabilities and human creativity, to continue the tradition of craft in artistic expression. We call it Artistic Intelligence.`
- `Get Started` · `REQUEST A DEMO` `PRICING` `ENTERPRISE` · `Company`: `ABOUT` `CAREERS` `TRUST` `TERMS` `PRIVACY` · `Connect`: `COLLECTIVE` `AFFILIATES` · `Resources`: `KNOWLEDGE CENTER` `CHANGE LOG`
- `SOC 2 Type II Certified` · `Your data is protected with industry-standard security controls.`
- `MetricFlow House © 2026. ALL RIGHTS RESERVED.` · `Start Now`

### Pricing view
- `Choose the best plan for you` · toggles `Individuals` / `Teams` and `Monthly` / `Annual` + `Save 30%`
- `Free` — `Explore MetricFlow House's possibilities` — `$0 / Month` — `Start free` — `150 monthly credits` — `~ 375 images` — `Access to most AI image models` — `Professional-grade editing tools` — `Commercial license` — `5 workflows`
- `Starter` — `For occasional creative projects` — `$17 / Month` — `billed annually as $202` — `+3,000 credits in the first month` — `Get this plan` — `1,500 monthly credits` — `~7 min video or 3,750 images` — `Everything in Free, plus -` — `Full access to all AI models` — `Unlimited workflows` — `Top up at $10 / 1,000 credits`
- `Professional` — `For professionals creating regularly` — `$32 / Month` — `billed annually as $378` — `+8,000 credits in the first month` — `Get this plan` — `4,000 monthly credits` — `~18 min video or 10,000 images` — `3-month credit rollover` — `Top up at $10 / 1,200 credits` — `Gain +20%`
- `Max` — `For professionals creating at scale` — `$70 / Month` — `billed annually as $840` — `Best value` — `+20,000 credits in the first month` — `Get this plan` — `10,000 monthly credits` — `~46 min video or 25,000 images` — `4-month credit rollover` — `Lowest cost per credit of any plan`

## 8. Components & Interactions
- `PRICING` / `Explore Plans →` open the Pricing view; logo returns home.
- Footer `PRICING` hover: white pill background appears behind the word, instantly.

### §8A. Motion — Per-Animation Table
| # | Trigger | Element | Animation | Status | Duration |
|---|---|---|---|---|---|
| 1 | Time | Hero node diagram | No change | Not verified | — |
| 2 | Time | Video node | Still image | Not verified | — |
| 3 | Scroll | Models, tools, workflows | Sections change on scroll | Not verified | — |
| 4 | Hover | Footer `Start Now` | No change | Not verified | — |
| 5 | Hover | Footer `PRICING` | White pill appears, instant | Not verified | instant |

Verified: 0.

## Responsive
- Desktop only observed. Stack pricing cards 2 → 1 under `900px` / `600px`.

## What Does Not Exist
- No cookie banner, no font-selector panel contents, no autonomous animation, no sign-in flow.

## Build
- One `index.html`, inline CSS/JS, Home/Pricing views.

## Verify
- All prices and credits match; banner text verbatim; hover pill on footer `PRICING`.
