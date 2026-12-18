# PROMPT FINAL — Beacon Labs 32 (#837, Lapa, batch 168)

Replika 1:1 homepage Beacon Labs 32 / Stream (https://beaconlabs32.example) + 5 sub-halaman (/pricing, /blog, /contact 404 krem polos; /about redirect ke /press; /careers hidup), dari laporan inspeksi visual batch 168 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. JANGAN membangun <video> (video dibangun sebagai panel berlabel). JANGAN membangun popup "Stay Updated" sebagai popup (hanya panel catatan + blok footer). TIDAK ADA harga di situs ini; TIDAK ADA testimoni.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://beaconlabs32.example — dicek terminal 28 Nov 2026, homepage 233.597 byte, CSS Webflow 224.717 byte + lenis 191 + swiper 18.454 + plyr 32.455 byte + 9 blok <style> inline (23.776 karakter).
- Font: "Messina Sans", Arial, sans-serif.
- Warna token: krem #dedbca (9×) / #e9e6d7; latar terang #faf8f0; aksen biru #00b2ff (18×); biru link #3898ec; abu-biru #4a5464 (10×); teks gelap #0c0b0b.
- Durasi & easing: animation plyr-fade-in .3s ease; plyr-popup .2s ease; plyr-progress 1s linear infinite; spin .8s linear infinite; swiper-preloader-spin 1s infinite linear; transition all 0.2s linear, all 0.6s cubic-bezier(0.625,0.05,0,1), all 350ms, opacity 0.3s/0.4s, transform 0.15s ease-in-out, 0.3s, 0.5s ease-out. Easing tersering ease (44×), cubic-bezier(.215,.61,.355,1) (22×). Keyframes: plyr-fade-in, plyr-popup, plyr-progress, spin, swiper-preloader-spin.
- Layout & mobile: breakpoint max-width 479/991/767, min-width 480/768/1024; radius 50% (19×), 10px (19×), 100px (17×), 20px, 8px; ukuran teks 1.6rem (48×), 2.2rem (32×), 2rem, 1.4rem, 1.3rem, 1.8rem, 14px, 4rem, 3rem; prefers-reduced-motion 0 aturan.
- H1 di HTML mentah: 1 (<h1 class="h1">Think free</h1> — tanpa titik; browser "Think free."). Sub-line hero di HTML mentah: "The private voice ring for everything on your mind". 8 <video> di HTML mentah (bunny-bg, muted, playsinline); browser hanya mengekspos 1 video + 1 disabled. 1 "USD" di HTML mentah (JSON __WEBFLOW_CURRENCY_SETTINGS, bukan harga tampil). 0 <iframe>.
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Latar krem #dedbca; teks gelap #0c0b0b; aksen biru #00b2ff; font Messina Sans; radius 10px/100px.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Beacon Labs 32 / Stream homepage (beaconlabs32.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- Header/nav: logo "Beacon Labs 32", links "Our Thinking", "Press", "Careers", "Contact Us", "Shop", button "Order Stream".
- Hero: H1 "Think free."; sub "The private voice ring for everything on your mind"; labels "Scroll to Explore", "Explore Stream", "Shop Stream", "Get early access".
- "Get to know Stream": summary "Stream is a private voice ring — capture thoughts by speaking."
- "The mind moves fast. Speak it." Note panel: "Large empty cream bands appeared between sections while scrolling, with text and images fading/sliding in as scrolling continued; this looked like tall, scroll-triggered sections rather than a failed page load."
- "Introducing: A Day With Stream": labelled video panel — "Video panel — “A Day With Stream”, shown as a close-up mouth image with a play control (video not built, not played)".
- "Make a note, chat, dictate".
- "Connect anywhere.": labelled video panel — "Video panel — disabled, “Unable to play media.” (video not built)".
- "Hear it. Don't miss it."
- "Your Second Brain, Always Listening".
- "Capture Anything, Keep Everything".
- "Speak Naturally, In Any Language".
- "Private Mic".
- "Capture Anything, Keep Everything" (second occurrence).
- "Think It. Speak It."
- Modes: "Notes", "Chat", "Dictation".
- Note panel about the popup: "A centred “Stay Updated” popup appeared during the homepage scroll (email field, “Submit”, “No, thanks”, close control) and was not dismissed; it is NOT built as a popup here — see the footer “Stay Updated” block instead. After the single reload, the popup was not visible in the restored view."
- Footer: "Stay Updated", "Early updates and exclusive drops", email field + "Submit"; columns "About" (Our Thinking, Press, Careers, Contact Us), "Stream" (Shop, Building Stream, A Day with Stream), "Resources" (FAQs, Support Hub, Security, Downloads); social Instagram, X, Youtube, LinkedIn, Discord; "© 2026 Beacon Labs 32".
- Cookie banner (black, bottom right, every page): summary "Cookies are used to optimise functionality, analyse performance and personalise the experience; some cookies are essential." Buttons "Accept", "Preferences", link "Learn more".

SUB-PAGES:
- pricing.html, blog.html, contact.html — identical bare cream 404: title "Not Found", H3 "Page Not Found", summary "The page does not exist or has moved.", link "Go Home". No site header/footer, no prices. Only the cookie banner. Note panel stating the live 404 has no header/footer and no price information.
- about.html — the /press page (/about redirects there): title "Press: Stream, the Private Voice Ring | Beacon Labs 32". NO H1. H2 "Awards" (labelled panel — award badges) and H2 "Press" (labelled panel — row of press logos; note "8 press-logo images were still pending at first sampling"). Note panel: "The live /about URL redirects to /press. No H1 was observed at the top of this page."
- careers.html — title "Careers | Beacon Labs 32". NO H1/H2 at the top (note panel). Centred paragraph summarising Beacon Labs 32 as a New York City interface company founded in 2023 by Mina Fahmi and Kirak Hong, with experience across Meta, Apple, Peloton and Equinox, backed by Adjacent, Kindred, True, Upfront and Betaworks, aiming to help people think more freely, with “self extension” as its north star. Labelled photo panel (hand holding a phone while wearing the ring). Link "Open Roles". Note: "No individual roles were listed at the top of the live page — only an “Open Roles” link."

TECHNICAL:
- 6 HTML files + style.css + script.js. No <img>, no <video>, no inline <script> (external script.js only). CSS marker "b168-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Video hero "A Day With Stream" | elemen video dengan kontrol play, tidak diputar (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Video Connect disabled | video kedua berstatus disabled "Unable to play media." (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Fade/slide-in saat scroll + pita krem kosong | teks/gambar fade/slide-in saat scroll; pita krem kosong besar antar section (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 4 | Popup "Stay Updated" muncul saat scroll | popup muncul di tengah saat scroll, tetap di tengah sementara halaman scroll di belakang (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 5 | Logo press pending (8 pending) | 8 logo press masih pending saat sampling pertama di /press (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 6 | Plyr fade-in/popup (CSS) | animation plyr-fade-in .3s ease; plyr-popup .2s ease ada di CSS | ease | terverifikasi |
| 7 | Plyr progress + spin (CSS) | animation plyr-progress 1s linear infinite; spin .8s linear infinite ada di CSS | linear | terverifikasi |
| 8 | Swiper preloader spin (CSS) | animation swiper-preloader-spin 1s infinite linear ada di CSS | linear | terverifikasi |
| 9 | Transitions (CSS) | transition all 0.2s linear; all 0.6s cubic-bezier(0.625,0.05,0,1); all 350ms; transform 0.5s ease-out ada di CSS | cubic-bezier(0.625,0.05,0,1) | terverifikasi |
| 10 | Video di HTML mentah | 8 <video> di HTML mentah (bunny-bg, muted, playsinline); browser hanya mengekspos 1 video + 1 disabled | tidak tercatat | terverifikasi |

§8A counts: 10 baris (7V/3B/0X); sel Durasi/Easing terisi: 11. H1 counts: 1/0/0/0/0/0 (index/pricing/about/blog/contact/careers).
