# Driftless House — Unified Access SaaS Landing Page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds enterprise SaaS homepages exactly — light type weights, dark gradient hero, product-UI panels — with nothing added or "improved".

## Goal
Rebuild the Driftless House homepage (driftlesshouse.example): a password, passkey and secrets manager now positioned as a Unified Access platform for humans, AI agents and machines. One self-contained `index.html`, inline CSS/JS, product screenshots rebuilt as neutral stand-in panels (gradients + rows), no external assets, no `<video>`.

## Rules
- Copy verbatim; truncated fragments stay truncated ("…acr…").
- Do not change numbers or dates: "200,000 businesses", "18 June 2026", "$3.99/mo".
- No hero CTA buttons, no header "Get started", no hero pricing anchor, no closing CTA, no extra capability cards — none exist on the source.
- The hero animation must keep moving and must be pausable with "Pause animation"; while paused the label reads "Play animation".
- Headlines use weight 300 — never bold.
- Header is light; hero and body are dark; footer is dark navy. No theme toggle.
- The "English" language picker stays in the footer. Do not invent a copyright line.

---

# Replica Specification

## §1 Identity
Driftless House — SaaS landing page for password, passkey and secrets management and a Unified Access platform. Multi-page: home, /pricing/enterprise, /platform; "Sign in" leads to a gated app (not built). Founded 2005, Toronto (per notes).

## §2 Palette & Type (third-party reported)
Charcoal canvas `#1d1d21`; text `#ffffff`; panels `#3c3d44`; muted white 80% `#d2d2d3`; blue `#145fe4`; pale blue `#99beff`; tan `#cbb88e`; dark label grey `#303136`; navy `#1a2860`; primary button `#0364d3`. Hero gradient: charcoal 0–25% → blue `#145fe4` at 70% → deeper blue. One light grotesque (generic stack): display ~88px weight 300, line-height 1.1, tracking −0.02em; section headlines ~64px weight 300; body 16px weight 300; mono for credential labels. Container 1248px.

## §3 Announcement bar & header
Announcement (third-party reported): "Driftless House for Agents: Give AI Agents access, not your passwords. Learn more". Light header: wordmark left; Products, Solutions, Resources, Developers, Pricing, Enterprise centre; "Sign in" right.

## §4 Hero
Eyebrow "Driftless House® Unified Access". Headline "One secure platform for humans, AI agents, and machines". Subhead "The only way to manage all your passwords, passkeys, and secrets. Now with the world’s first access management platform, purpose-built to secure every app, every identity, every device—wherever work happens." Product panel (Admin Console stand-in) whose inner list — Directory, Developer, SSH & Git — scrolls slowly upward. Button "Pause animation" at the panel's right edge.

## §5 Body sections
- Trusted band: "Trusted by 200,000 businesses and millions of families" (logos not verified — not built).
- "Credential Broker" — "Verify AI agents and machine workloads at runtime, then deliver only the credentials each is authorized to receive." Link "Explore Credential Broker". Stand-in panel.
- Authority band: "Analystra, Magic Quadrant for SaaS Management Platforms, T. Carrow, T. Lanvers, L. Aldaine, 18 June 2026."
- "Bring modern access under control" — "Keep people and AI agents moving with clarity and speed, while control and accountability are built into every action."
- Product variants block: content not captured — placeholder only.
- Quote: "At an organizational level, Driftless House helped impose discipline and clarity on access management acr…" — "Ivan Brentley, Senior IT Infrastructure Engineer, Crimson Hare Racing".

## §6 Footer (ten columns)
Unified Access Platform · Products and Tools · Features · Solutions · Resources · Developers · Support · Company · Partners · Downloads (links per spec), language picker "English".

## §7 Pricing reference (/pricing/enterprise)
"Find the right plan for your business" — Individual $3.99/mo billed annually; Families $5.99/mo (5 members); Teams Starter Pack $24.95/mo for up to 10 members; Business $8.99/user/mo; Enterprise custom. 14-day free trial on every plan.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Hero panel content scroll | auto | Inner Admin Console list drifts upward inside a fixed frame | Verified |
| 2 | Pause / Play animation | click | Stops hero motion; label becomes "Play animation" | Verified |
| 3 | Trusted logos | auto | Reported slow scroll; live showed a rotating carousel | Conflicting |
| 4 | Section fade and rise | scroll | Not captured live | Not observed |
| 5 | Screenshot / card / button hover | hover | Reported subtle scale, lift, brighten | Not observed |
| 6 | Video autoplay | auto | None | Verified absent |

## Responsive
Not recorded. Fallback: nav collapses to wordmark + Sign in under 900px; panels full width; footer columns wrap to two.

## What Does Not Exist
No hero CTAs, header "Get started", pricing in the hero, closing CTA, video, audio, maps, 3D, theme toggle, copyright line. Product variant content and trusted logos were not captured.

## Build
Single `index.html`: announcement → light header → dark gradient hero with animated panel + pause button → trusted line → Credential Broker → authority band → positioning → variants placeholder → quote → navy footer. `prefers-reduced-motion` starts with the animation paused.

## Verify
Compare side by side. Report No. | Section | Source | Replica | Fix | Priority (Critical/High/Medium/Low).
