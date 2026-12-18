# Clover Mill Prime — Taco Dining Room (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds colourful big-type restaurant sites exactly as observed.

## Goal
Build a 1:1 replica of the Clover Mill Prime homepage, a fictional two-floor taco bar and dining room built on native corn. One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`). The site is in Spanish only: keep the Spanish copy exactly.

## Rules
- Copy text verbatim, including the em dash in "#12—34", the final full stop in "COLOMBIANAS." and the truncated paragraph.
- Full-height vertical gradient: dark teal ~#0E4F4A → green ~#2E7D32 → bright yellow ~#FFD400 → cream ~#FFF8E7. Pink accent ~#FF5C8A on the hero pill outline and the round badge. White text on the dark part.
- Very large bold condensed uppercase display; small uppercase sans for nav and labels. Generic font stacks only.
- Add nothing. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Brand "Clover Mill Prime" (clovermillprime.example). Type: restaurant landing page; pages Nosotros, Barra de Tacos, Comedor, Social; "MENÚS" is a dropdown button.

## §2 Header
Home link; nav "NOSOTROS" / "BARRA DE TACOS" / "COMEDOR" / "SOCIAL"; dropdown button "MENÚS".

## §3 Hero
Arched pill photo with a pink outline (people under a wooden pergola). Headline "COMEDOR DE TACOS Y TORTILLAS DE COL & MX". Address "CARRERA 00 #12—34, SEGUNDO PISO Y TERCER PISO, ESQUINA SUR ORIENTE DE LA PLAZA DEL MOLINO, CIUDAD ARCILLA, COLOMBIA". Round pink badge bottom right: "Reserva restaurante".

## §4 Two floors
"SEGUNDO PISO — BARRA DE TACOS: Un destino obligado para tacos fuera de serie. Conoce más" and "TERCER PISO — COMEDOR: Un espacio donde usted y el maíz son protagonistas. Conoce más".

## §5 Manifesto
One word per line: "EN Clover Mill Prime" / "LA TRADICIÓN" / "MEXICANA" / "SE" / "ENCUENTRA" / "CON" / "LAS" / "COSTUMBRES" / "COLOMBIANAS." Then "MAÍCES 100% NATIVOS CULTIVADOS POR AGRICULTORES COLOMBIANOS Y TACOS QUE FUSIONAN LO MEJOR DE AMBAS C…" and link "CONOCE MÁS".

## §6 Marquee
Continuous band repeating "PURO MAÍZ NACIONAL" / "CULTIVADO POR MANOS COLOMBIANAS" / "100% COLOMBIANO" twelve times.

## §7 Barra / Comedor cards
"BARRA DE TACOS — Los tacos que redefinen la tradición. Conoce más" and "COMEDOR — Una experiencia culinaria con puro maíz colombiano. Conoce más" (no floor labels).

## §8 Social and footer
"@clovermillprime — SÍGUENOS" with five image tiles. Footer: "COMEDOR DE MAÍZ DE COLOMBIA Y DE MÉXICO"; nav "Nosotros", "Barra de Tacos", "Comedor", "Social" (Title Case); address; "WEBSITE HECHO X TRAZO STUDIO"; "© 2025 Clover Mill Prime. TODOS LOS DERECHOS RESERVADOS."; "Contacto", "Política de Privacidad", "Términos de Servicio".

## §8A Motion Table
| # | Motion | Trigger | Behaviour |
|---|---|---|---|
| 1 | Marquee | auto | Band scrolls continuously |
| 2 | Badge | auto | Round badge text rotates slowly |
| 3 | MENÚS | click | Dropdown opens under the button |
| 4 | Hero photo | load | Pill photo fades in after the gradient |
Durations were not measured.

## Responsive
Desktop observed. Under 800px the headline and photo stack, the cards stack in one column.

## What Does Not Exist
No language toggle, live clock, search, cart, cookie banner, video or map.

## Build
Single `index.html`, inline CSS/JS; photos as CSS gradient scenes inside pill frames.

## Verify
- Spanish copy verbatim; marquee runs; dropdown toggles. No external requests; reduced motion respected.
