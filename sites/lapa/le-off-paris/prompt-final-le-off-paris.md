# PROMPT FINAL — Vespera 26 (#839, Lapa, batch 168)

Replika 1:1 homepage Vespera 26 (https://vespera26.example) + 5 sub-halaman, dari laporan inspeksi visual batch 168 dan nilai CSS terukur inspeksi terminal. Bahasa Prancis. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. Ciri utama: dialog cookie TENGAH di SEMUA halaman dan TIDAK ditutup — /pricing /about /blog /careers TIDAK menampilkan konten apa pun di baliknya (title kosong, tanpa H1 konten) — bangun halaman itu sebagai kosong+dialog, JANGAN mengarang konten. TANPA harga, video, iframe, atau testimoni. Ejaan footer "L’abus d’alccol est dangeureux pour la santé" dipertahankan apa adanya [sic].

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://vespera26.example — dicek terminal 28 Nov 2026, homepage 615.575 byte, 2 file CSS Nuxt (46.829 + 128.418 byte) + 30 inline <style> (108.144 karakter).
- Font: "Neulis Neue" (teks) + "Retail Display" (display). H1: font-title, warna --c-yellow (#fbed4f), fw-900, SplitText, --landscape-text-110 --portrait-text-60 --lh-100.
- Warna token: #7c80f6 (119×), #ff2e1e (100×), #fbed4f (96×), #fc87f6 (81×), #5eccad (79×), #4aa5ff (77×), #fcfaf5 (66×).
- Durasi & easing: rotate-85049b98 15s cubic-bezier(.455,.03,.515,.955) infinite; rotation 1s linear infinite; mapboxgl-spin 2s linear infinite; mapboxgl-user-location-dot-pulse 2s infinite; transition all .3s cubic-bezier(.165,.84,.44,1); background/color .5s; clip-path .5s/.8s + transform 1s/1.2s/1.4s; opacity .1s ease-in-out. Easing tersering cubic-bezier(.165,.84,.44,1) (192×). Keyframes: drift-535278c7, floating-e0c9372a, mapboxgl-spin, mapboxgl-user-location-dot-pulse, rotate-85049b98, rotate-f8980287, rotateSpec-f8980287, rotation-328cfe73, rotation-768bb057.
- Layout & mobile: breakpoint orientation-based (landscape/portrait); min-width 768–1024 portrait, 1920 landscape; radius 4rem, 50%, 100%, 1rem, 40rem, 12px, 8px, 30px, 14px, 22rem, 3rem, 4px; ukuran teks 4rem, 14px, 1.4rem, 1rem, 2.4rem, 1.6rem, 1.2rem, 12px, 16px, 6rem, 10px, 40px, 20px, 18px, 2rem, 2.8rem; prefers-reduced-motion 0.
- 0 video/iframe/USD di HTML mentah.
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Latar cream #fcfaf5; teks #111827; font Neulis Neue (teks) + Retail Display (display); radius 4rem; footer pink #fc87f6; hero pola kuning #fbed4f.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Vespera 26 homepage (vespera26.example) plus 5 sub-pages, from the inspection report. French copy only, taken from the report text. The centred cookie dialog appears on EVERY page and was never dismissed — build it exactly as observed on all 6 pages. Build /pricing, /about, /blog and /careers as blank+dialog only — do NOT invent content for them.

HOMEPAGE (index.html):
- Header/nav: logo "Vespera 26", links "Contact" and "Presse".
- Hero: large repeating yellow-and-blue "Vespera 26"/"off" pattern; H1 "Le meilleur des vins & des spi’ à Vespera 26"; "Le guide officiel du Vespera 26 officieux"; "140 bars, restaurants & plus sélectionnés avec ♡". Note panel: "No movement was visible in the still screenshots."
- Selection: H2 "Découvrez la sélection 2026 !" — summary text "140 bars, restaurants and caves were visited, tasted and selected."
- Addresses: H2 "Toutes les meilleures adresses sont dans Le OFF".
- Guide: H2 "Le Guide du OFF 2026"; button "Télécharger le guide".
- Committee: H2 "Les coups de ♡ du comité de sélection 2026"; names Laurent Chabrol, Julie Dupouy, Thomas Dufour; note panel "Note: the committee section names, among others, Laurent Chabrol, Julie Dupouy and Thomas Dufour; no other committee names were recorded."
- Map: H2 "Découvrez la carte du OFF 2026"; labelled map panel "Map panel — selected addresses on an interactive light-blue Vespera 26 map (image not built)"; buttons "Explorer la carte du OFF" and "Le Guide du OFF 2026".
- Footer (pink): "Le OFF est une initiative portée par Vinexposium, l'organisateur de Wine Vespera 26."; links "Contact", "Presse", "Mentions légales", "Politique de confidentialité", "Gestion des cookies", "Vinexposium", "Instagram", "Mapstr"; "L’abus d’alccol est dangeureux pour la santé, à consommer avec modération" [sic]; "© 2026 Vespera 26".
- Cookie dialog (on every page, centred, fixed): H1 "Les cookies sur vespera26.example"; "Bienvenue chez Le Off Gestion du consentement"; "Nous conservons votre choix pendant 13 mois"; buttons "Continuer sans accepter", "En savoir plus →", "Accepter"; links "politique de confidentialité" and "nos 1 partenaires". Note panel on the homepage: "Note: this consent dialog was present on every page, centred and not dismissed; it obscured the centre of every section while scrolling, but the page behind it was visible at the edges and scrolled normally."

SUB-PAGES:
- pricing.html, about.html, blog.html, careers.html — blank white page with the cookie dialog only. Empty <title>, no page-content H1/H2, no prices (careers: no jobs listing either). No 404 text or error message. Note panel on each: "Note: this page showed no page content at all behind the undismissed cookie dialog — blank title, no H1/H2, no prices. No 404 text or error message was shown. Whether that is because this route has no content or because content is gated by the dialog could not be established without dismissing it."
- contact.html — title "Contact". H1 "Contact". No H2. "Une question ? Une suggestion ? Envie de parler du OFF ?" — "Contactez-nous : hello@vespera26.example" (mailto link). Labelled illustration panel "Illustration panel — a woman holding the guide and cocktail glasses (image not built)". Note: "Note: no contact form was visible in the page content; only the email link was listed. Behind the dialog the pink page showed an illustration of a woman holding the guide and cocktail glasses." Standard header/footer.

TECHNICAL:
- 6 HTML files + style.css + script.js. No <img>, no <video>, no inline <script> (external script.js only). CSS marker "b168-base" exactly once in style.css. No preview images. The cookie dialog's H1 "Les cookies sur vespera26.example" is a level-1 heading on every page, so H1 counts include it.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Pola hero berulang | tidak ada pergerakan yang terlihat di still screenshot; durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Dialog cookie saat scroll | dialog tetap di tengah saat scroll; tidak ada durasi teramati; durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Rotate 15s (CSS) | animation rotate-85049b98 15s cubic-bezier(.455,.03,.515,.955) infinite ada di CSS | cubic-bezier(.455,.03,.515,.955) | terverifikasi |
| 4 | Rotation 1s (CSS) | animation rotation 1s linear infinite ada di CSS | linear | terverifikasi |
| 5 | Mapbox spin/pulse 2s (CSS) | animation mapboxgl-spin 2s linear infinite; mapboxgl-user-location-dot-pulse 2s infinite ada di CSS | linear | terverifikasi |
| 6 | Transitions .3s (CSS) | transition all .3s cubic-bezier(.165,.84,.44,1) ada di CSS | cubic-bezier(.165,.84,.44,1) | terverifikasi |
| 7 | Transitions .5s (CSS) | transition background/color .5s ada di CSS | cubic-bezier(.165,.84,.44,1) | terverifikasi |
| 8 | Clip-path/transform (CSS) | transition clip-path .5s/.8s + transform 1s/1.2s/1.4s ada di CSS | cubic-bezier(.165,.84,.44,1) | terverifikasi |
| 9 | Opacity .1s (CSS) | transition opacity .1s ease-in-out ada di CSS | ease-in-out | terverifikasi |
| 10 | Keyframes (CSS) | keyframes drift-535278c7, floating-e0c9372a, rotate-85049b98, rotate-f8980287, rotateSpec-f8980287, rotation-328cfe73, rotation-768bb057 ada di CSS; tidak ada gerakan lain yang teramati di browser | tidak tercatat | terverifikasi |

§8A counts: 10 baris (8V/2B/0X); sel Durasi/Easing terisi: 15. H1 counts: 2/1/1/1/2/1 (index/pricing/about/blog/contact/careers) — termasuk H1 dialog cookie di setiap halaman.
