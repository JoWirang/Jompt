# Synapse Forge — Wearable Tech Product Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds dark, poster-like product sites with tall condensed capitals, pointer parallax and scroll-driven reveals.

## Goal
Build a 1:1 replica of Synapse Forge (fictional maker of a wearable "respiration shell", https://synapseforge.example). One `index.html` with two views: the single-screen home (`#/`) and About (`#/about`, title "About — Synapse Forge"). All copy is uppercase English, verbatim.

## Rules
- Home is one fixed 100vh screen; scrolling reveals nothing more. "INDEX" does not navigate away from home.
- Colours (measured): near-black grainy page #000000, cream #efe6d2 / #fdf4df / #faf1dd, muted #c3bdb0 / #56524a, reds #ff0000 / #b30000 / #7a0000, burgundy #4a0303 / #3e0101 / #300000, green #01be5a (diagram branch only).
- Type: tall, narrow, heavy condensed capitals for logo and H1 (generic `"Arial Narrow", "Roboto Condensed", Impact, sans-serif-condensed, sans-serif`, use `font-stretch: condensed`); small wide-tracked caps for labels. Sizes 12px labels, 86/64/32/24px headings.
- Ticket numbers changed between loads; build only the first observed set "57", "83", "182", "76", "58", "70", "82", "268". Gauge "19" is static. "Model 2" is active. "ROLL THE TICKET" is text only.
- The 3D shape is an inline SVG / CSS stand-in (faceted mask with faint red and rainbow glow, halftone mask beside it). No cookie banner, no loader.

---

# Replica Specification

## §1 Identity
Fictional wearable-medicine brand "Synapse Forge®". Product: "NEURO" layered intelligence respiration shell.

## §2 Header
"Synapse Forge®" left; "ABOUT" and "INDEX" centre; cream filled bar with black "GET IN TOUCH" right. Hover on "ABOUT" scrambles letters (e.g. "ABYHG") then restores.

## §3 Home hero (one screen)
Left: "BUILT IN SOLITUDE" / "WORN IN THE NAME OF YOUR HEALTH"; "Choose a model" with "Model 1", "Model 2" (active), "Model 3"; "View in 3D" with a small cube icon.
Centre: large 3D mask shape that shifts with the pointer; floating labels shift too.
Right: "EXTREME ALTITUDE" / "ACTIVE ASSISTANCE" / "LAYER ENGAGED" / "ADAPTIVE OXYGEN SUPPORT" / "ALTITUDE RANGE" / "2 500 — 6 500" with small icons (mask, backpack, wheel).
Bottom left: "RESPIRATION SHELL" / "WEARABLE MEDICINE". Live pointer read-out such as "621 Y" / "X 234".
Bottom right H1 in three lines: "NEURO" / "LAYERED INTELLIGENCE /" / "●SYSTEM", with small recycle and warning-triangle icons below.

## §4 About — ticket
Big black "ABOUT" over a cream ticket with a large punched hole on a burgundy page; small "OXYGEN AND" word-image beside it. Ticket: "OXYGEN" left, "RESPIRATION LAYER" right, paragraph "ENGINEERED TO ASSIST THE LUNGS WHEN ENVIRONMENTAL OXYGEN LEVELS DECLINE. THE INTERFACE MAINTAINS RESPIRATORY STABILITY DURING ALTITUDE EXPOSURE AND TERRAIN STRESS."; thick black bar, small red square, numbers set; bottom edge "2026" and "ROLL THE TICKET".

## §5 About — numbered list (right side, burgundy)
"01 FILTRATION — MEMBRANE, MESH, CARBON, ELECTRET, VALVE"; "02 AIRFLOW — INTAKE EXHALE BAFFLE CHAMBER DIFFUSER VORTEX LAMINAR PRESSURE VELOCITY DUCT VENT INLET OUTLET GASKET SEAL PLENUM DRAFT"; "03 SATURATION — OXYGEN HEMOGLOBIN PLASMA ALVEOLI CAPILLARY PULSE RHYTHM CADENCE TIDAL VOLUME THRESHOLD BASELINE"; "04 SHELL — POLYMER SILICONE FABRIC LATTICE WEAVE FIBER STRAP BUCKLE LINING CONTOUR VISOR HOUSING"; "05 SENSING — OPTODE THERMISTOR GYROSCOPE STRAIN IMPEDANCE PHOTODIODE PROBE TELEMETRY CALIBRATION DRIFT"; "06 ALTITUDE — ASCENT SUMMIT RIDGE THINNESS BAROMETER HYPOXIA ACCLIMATION ELEVATION DESCENT PLATEAU GRADIENT CEILING"; "07" (heading not captured) — "PADDING CUSHION CONTACT WEIGHT BALANCE FIT HINGE CLASP RELEASE BREATHABILITY WARMTH QUIET GRIP REST"; "08 STANDBY — WAKE MONITOR ASSIST OVERRIDE ALERT RECOVERY LOGGING SYNC REVIEW ARCHIVE".

## §6 About — headings, gauge, photos
On cream: "ASSISTED OXYGEN SATURATION" / "ADAPTIVE AIRFLOW REGULATION" / "DYNAMIC AIR INTAKE CONTROL". Black gauge with red ticks, red "19" centre, "EN 149", "001", "002", "003"; "THE SYNAPSE FORGE RESPIRATION INTERFACE ENHANCES OXYGEN DELIVERY BY STABILIZING AIRFLOW AND SUPPORTING HEMOGLOBIN SATURATION IN REDUCED-OXYGEN ENVIRONMENTS." Red-toned photos captioned "0003.PNG", "0024.PNG", "0010.PNG" and the line "YOU MIGHT BE THE NEXT ONE". Then a long empty burgundy stretch.

## §7 About — black section
"OPEN ◆ ◆ ◆ THE 3 HIDDEN MODULES" / "REVEAL A SECRET ANIMATION"; heading "OXYGEN DELIVERY FRAMEWORK" with a three-branch diagram (green, cream, red); "HIDDEN MODULES" bottom right. Scrolling past it reveals a huge tilted cream bar filling the screen.

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Shape + labels parallax, live X/Y read-out | pointer | verified (JS, no CSS timing) |
| 2 | "ABOUT" letter scramble | hover | verified (JS) |
| 3 | "GET IN TOUCH" | hover | no visible change |
| 4 | Model buttons | hover | not recordable |
| 5 | Ticket numbers change per load | load | recorded only; one set built |
| 6 | Huge tilted cream bar reveal | scroll (About) | verified, timing unknown |

## Responsive
Only desktop observed. Under 800px stack hero labels above and below the shape and reduce H1 size.

## What Does Not Exist
Home scroll sections, cookie banner, loader, forms, the "07" heading word, roll-the-ticket interaction, the hidden module animation itself.

## Build
One `index.html`, inline CSS/JS, hash routing, inline SVG shape and gauge, grain via CSS gradients; reduced motion disables parallax, scramble and reveal.

## Verify
Home never scrolls; Model 2 active; ticket shows the first number set; About scroll reveals the tilted bar; no external requests.
