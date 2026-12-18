# PROMPT FINAL — Solstice Works 25 (#867, SiteInspire, batch 174)

Replika 1:1 homepage Solstice Works 25 (https://solsticeworks25.example) + 5 sub-halaman (/pricing, /blog, /careers 404 dengan H1 yang sama; /about redirect ke /capabilities; /contact redirect ke homepage), dari laporan inspeksi visual batch 174. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. Tidak ada testimoni dan tidak ada harga di situs ini.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- **TERMINAL DIBLOKIR — BELUM TERAMATI.** curl mengembalikan halaman captcha Sucuri (169 byte, HTTP 202, meta refresh ke /.well-known/sgcaptcha/) pada kedua percobaan. Tidak ada nilai CSS terukur (durasi, easing, font, warna, breakpoint, radius, ukuran teks, class H1/container/grid). Tanpa bypass.
- §8A di bawah hanya dari observasi browser; nilai "(teramati)" dipertahankan per aturan Moy 28 Nov 2026.
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Putih bersih, teks hitam; H1 homepage besar; hero hitam solid; panel "Magic + Logic" ungu; tile Figma hijau, Replit merah, Netflix ungu, Engine blok olive, Adobe blok lavender.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Solstice Works 25 homepage (solsticeworks25.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- Header: "REDUCE MOTION?" control top left + nav "Work", "About", "Contact" (last two as collapsed buttons).
- H1 "Builders of moving experiences".
- Hero video panel (labelled, NOT a real video): "[Video panel: Home — Frame Rate video — the hero area stayed uniformly solid black in every still screenshot, with no visible frames, controls or play button, across the initial load, all scroll steps and the reload. Ten seconds of listening at the top after the reload produced no audio. Playback could not be confirmed visually; on the evidence seen, the hero video appeared blank / not playing.]"
- H2 "We make motion design & animation that captures imaginations, moves hearts, and earns attention. We make it smart. We make it odd. We make it move."
- Work grid, 24 tiles in order, each H2 brand + H3 project title: Harvey — "A Bold Brand For A New Kind Of Law Firm"; Figma — "The Figma Rebrand"; Replit — "Make Something"; Google — "Weather Froggy"; Engine — "The Engine Brand"; Geo x Maps — "Google Maps x Geo"; Netflix — "Icons & Illustrations"; Airbnb — "Airbnb Icons"; Discord — "Discord Stickers"; Adobe — "Adobe Summit"; Notion — "Notion AI"; Airtable — "Airtable Brand"; Amazon — "Prime Video"; Vercel — "Next.js Conf"; Figma — "Figma Slides"; Figma — "Fig Config"; Number 0 — "Google Pixel Superfans"; Google — "Google Store"; Tableland — "We’re So Table"; Airtable — "Airtable Wrapped"; Figma — "Figma Variables"; Figma — "Figma AI"; Figma — "Made By Figma"; Figma — "Config 2022". "Figma" as H2 seven times. Tile states: Harvey decoded; Figma green; Replit red portrait; Netflix purple icons; Engine large olive block with no artwork; Adobe lavender block with no artwork; Airbnb, Discord, Tableland blank white with a small circular spinner. Other tiles: plain white tile, no state claimed.
- Note panel about slow/incomplete loading (images "pending" 1–9 per viewport, no image "unavailable" in any view) + pale-grey disc cursor-follower + no changing motion in still screenshots.
- Footer: H2 "Learn our secret handshake"; columns CONTACT hello@solsticeworks25.example; JOBS "The studio is not hiring right now." + hello@solsticeworks25.example; EXPLORE Home, Work, Capabilities, Team, Community; FOLLOW (social links not recorded); VISIT "523 SE 9th Ave", "Portland, OR 97214", "+1 503 278 5020"; "WE ARE CLOSED"; clock "05:50 AM" + note panel "Note: the footer clock is live — it ticked from 05:49 AM to 05:50 AM during the observation. It is built here as the last observed static time (05:50 AM)."; "©2026 Solstice Works 25."; link "Privacy & Cookies".
- Cookie banner fixed bottom-right on every page: "Our website uses cookies to ensure you receive the best experience." + buttons ACCEPT / REJECT / PRIVACY & COOKIES (markup only, not dismissed in the observation).

SUB-PAGES:
- pricing.html / blog.html / careers.html — 404: H1 "Oh! Thats odd — this page cannot be found." [sic, no apostrophe] + "RETURN HOME" link + note panel (pricing: /pricing does not exist, no prices, largely empty white space below the H1; blog: identical layout to /pricing; careers: identical layout to /pricing and /blog, consistent with the studio not hiring right now) + footer headings in the structure below the fold. Title "Page not found - Solstice Works 25".
- about.html — replicates /capabilities: note panel about the /about → /capabilities redirect + H1 "A known path to navigate the unknown." + summarised approach (magic + logic, process, services, industries) + purple "Magic + Logic" panel + note panel (only the H1 and the top edge of the panel were in the top viewport; other headings below were in the structure, below the fold and not visually verified at the top; service/industry names are H3s and were not recorded — not built) + H2s "Our Process", "Storytelling", "Visual Strategy", "Expertise", "Industries" with "Details — not recorded in the report." Title "Capabilities - Solstice Works 25".
- contact.html — replicates the homepage + note panel "Note: /contact redirects to the homepage — there is no separate contact page at this URL. This page replicates the homepage top view. Contact in practice is via the footer email hello@solsticeworks25.example and the header "Contact" button."

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b174-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero iframe "Home — Frame Rate video" | hero hitam solid persisten sepanjang load, scroll, dan reload (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | Hero tanpa audio | 10 detik listening setelah reload, tidak ada audio (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Jam footer live | tidak tercatat | tidak tercatat | terverifikasi |
| 4 | Tile pending / spinner | gambar pending 1–9 per viewport, tile blank putih + spinner kecil saat capture (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 5 | Tile blok warna solid | Engine blok olive besar, Adobe blok lavender, tanpa artwork saat capture (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 6 | Disc abu-abu pucat cursor-follower | tidak tercatat | tidak tercatat | terverifikasi |
| 7 | Tidak ada gerakan berubah | tidak ada gerakan berubah yang terlihat di still screenshot (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 8 | Kontrol REDUCE MOTION? | tidak tercatat | tidak tercatat | terverifikasi |
| 9 | H2 muncul saat scroll | tidak tercatat | tidak tercatat | terverifikasi |
| 10 | Cookie banner di semua halaman | tidak tercatat | tidak tercatat | terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 5. H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
