# PROMPT FINAL — Cinder Works 70 (#830, Lapa, batch 166)

Replika 1:1 homepage Cinder Works 70 (https://cinderworks70.example) + 5 sub-halaman (/about dan /contact hidup dengan redirect trailing-slash; /pricing, /blog, /careers 404 yang sama), dari laporan inspeksi visual batch 166 dan nilai CSS terukur inspeksi terminal. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. JANGAN membangun &lt;video&gt; (9 &lt;video&gt; di HTML mentah, tidak ada video yang terlihat di browser — area hero tetap hitam).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://cinderworks70.example — dicek terminal 28 Nov 2026, homepage 99.156 byte, 1 file CSS 66.188 byte + 3 blok &lt;style&gt; inline (66.803 karakter), total 132.995 karakter.
- Font: ABC Monument Grotesk (teks) + GT America Mono Trial Rg (mono); file woff2 ABCMonumentGrotesk-Medium/Regular.
- Warna token: hitam #030303 (8×); latar terang #f2f2f2 (8×); abu gelap #161616 / #121212; biru #007aff; hijau muda #d2fd78; hijau gelap splash #283828.
- Durasi & easing: animation scroll-left 10s linear infinite; swiper-preloader-spin 1s linear infinite; transition-duration .2s–.9s (langkah .05s, masing-masing 2×); transition .3s (10×), .2s/.75s/.4s/.65s (6×); inline style "transition:opacity 500ms linear" (2× di HTML); easing tersering ease (48×), ease-in (20×), ease-out (20×), ease-in-out (20×); cubic-bezier(.55,.055,.675,.19) 2×, cubic-bezier(.215,.61,.355,1) 2×, cubic-bezier(.645,.045,.355,1) 2×, cubic-bezier(.6,.04,.98,.335) 2×, cubic-bezier(.075,.82,.165,1) 2×, cubic-bezier(.785,.135,.15,.86) 2×, cubic-bezier(.95,.05,.795,.035) 2×, cubic-bezier(.19,1,.22,1) 2×, cubic-bezier(1,0,0,1) 2×, cubic-bezier(.55,.085,.68,.53) 2×, cubic-bezier(.25,.46,.45,.94) 2×, cubic-bezier(.455,.03,.515,.955) 2×, cubic-bezier(.895,.03,.685,.22) 2×, cubic-bezier(.165,.84,.44,1) 2×, cubic-bezier(.77,0,.175,1) 2×, cubic-bezier(.755,.05,.855,.06) 2×. Keyframes: scroll-left, swiper-preloader-spin.
- Layout & mobile: breakpoint max-width 768px (12×); radius 50% (2×); ukuran teks 12px (8×), 44px (4×), 66px (2×), 48px, 32px, 14px, 11px; prefers-reduced-motion 0 aturan.
- H1 di HTML mentah: 0 (H1 di-render JS) — H1 browser "Field-Proven Solutions." dipakai di build. 9 &lt;video&gt; di HTML mentah; 8 &lt;img&gt;; 0 iframe; 0 "USD"; 11 "loader"; 0 "cookie".
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Latar putih; teks hitam #030303; aksen hijau muda #d2fd78; splash hijau gelap #283828; footer abu gelap #161616. Font ABC Monument Grotesk untuk teks, GT America Mono untuk H3.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Cinder Works 70 homepage (cinderworks70.example) plus 5 sub-pages, from the inspection report. English copy as observed.

HOMEPAGE (index.html):
- Dark-green intro splash "(Cinder Works 70) FIELD-PROVEN SOLUTIONS". Note panel: "Every page load first shows this dark-green intro splash for several seconds before content appears."
- Header: logo "(Cinder Works 70)"; links "SOLUTIONS", "USE CASES", "ABOUT US", "CONTACT".
- Marquee: "We help energy companies optimise their operations — We help energy companies optimise their operations —".
- Hero: H1 "Field-Proven Solutions."; tagline "THE FUTURE OF ENERGY STARTS HERE"; black hero panel + note "The hero has a very large black block below the H1 in every view, apparently a hero video/image area that stayed black."; "Powered by Cinder Works 70"; "Peak Performance. Delivered."
- "About Cinder Works 70" + note "A large white space appears in the About section (the heading sits low in the viewport)."
- "Cinder Works 70 at a Glance": "2017" / "ESTABLISHED"; "6" / "GLOBAL OFFICES"; "4" / "CONTINENTS"; "1" / "TEAM MEMBERS"; "5" / "PATENTS".
- "Featured Use Cases": Moranbah Mine image panel (left half) + black right half; "Our work, our proof." Note panel: "The 'Featured Use Cases' panel shows the Moranbah Mine image on the left half with the right half black; the use-case area above the footer is mostly empty black."
- Solutions (H2 "Smart, Scalable Solutions."): H3s "Monitoring Systems", "Drilling & Completions", "Fluid Management", "Telemetry & Control", "Automation & AI", "Data & Analytics".
- "Why Choose Cinder Works 70": tall grey cards with text only at the top + note "The 'Why Choose Cinder Works 70' cards are tall grey boxes with text only at the top."
- "Recent Media Coverage": "Media coverage items — details not recorded."
- Testimonials: "Testimonial 1 of 4" + Previous/Next buttons. Note panel: "Testimonial quote text not verified — 4 testimonials in a carousel, no speaker names were visible, so none are reported."
- "FAQ'S": "FAQ items — questions not recorded."
- "Work With Us": button "Let's Work Together."
- Footer: "© 2025 Cinder Works 70"; "T&C"; "hello@cinderworks70.example"; "SITE BY GROUNDCREW".

SUB-PAGES:
- about.html (redirect /about/): title "About | Cinder Works 70". Blank-top note "The top ~55% of the viewport is blank white above the heading." Heading "Cinder Works 70" (H2) + note "The heading level of 'Cinder Works 70' was not recorded in the inspection report, so it is built as an H2, not an H1." Tagline "Innovation that holds Up. Service that shows up." Dark photograph panel "Dark photograph with a solid black rectangle overlay." H2s "ABOUT Cinder Works 70", "LOCATIONS AUS · USA · UAE · IND", "ESTABLISHED 2017", "Dependable Technology, Hands-on Service.", "OUR HISTORY" (2017, 2019, 2021, 2022, 2023, 2024), "OUR LEADERSHIP TEAM" — Toby Cook, Tim Dabrowski, Dalton Betts, Hannah McConnell, Ben Schurman, Michael Siefert, Jordan Ryan, Timothy Thomas, Trent Rogers, Nicholas Dawson, Jazmin Montoya.
- contact.html (redirect /contact/): title "Contact | Cinder Works 70". Blank-top note (same). Heading "We’re Ready to Assist You." (H2) + note "The heading level of 'We’re Ready to Assist You.' was not recorded in the inspection report, so it is built as an H2, not an H1." Phones "AUS HQ +61 414 657 718", "USA HQ +1 307-262-9067". Form fields First Name, Last Name, Email, Phone, Enquiry Type (General / Consulting / Collaborations & Partnerships), Location, Message, "SUBMIT".
- pricing.html, blog.html, careers.html (identical 404): title "404: Not Found | Cinder Works 70". Intro splash + header. H1 "404: Not Found" (clipped style). Text "You've just hit a page that doesn't exist... the sadness." Note panel: "The H1 is clipped at the left viewport edge (leading '4' cut off) with the '(Cinder Works 70)' logo overlapping it, and most of the page is blank white above a black lower half." Black lower block.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b166-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Splash intro hijau gelap | splash intro beberapa detik di setiap load (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | Heading hero menganimasikan masuk | menganimasikan masuk (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Marquee atas bergulir (CSS) | animation scroll-left 10s linear infinite ada di CSS | linear | terverifikasi |
| 4 | Inline transition opacity (HTML) | transition opacity 500ms linear (2×, inline style) ada di HTML mentah | linear | terverifikasi |
| 5 | Transition-duration bertahap (CSS) | transition-duration .2s–.9s (langkah .05s) ada di CSS | tidak tercatat | terverifikasi |
| 6 | Transition shorthand (CSS) | transition .3s (10×), .2s/.75s/.4s/.65s (6×) ada di CSS | ease (48×, tersering) | terverifikasi |
| 7 | Swiper preloader spin (CSS) | animation swiper-preloader-spin 1s linear infinite ada di CSS | linear | terverifikasi |
| 8 | Video di HTML mentah | 9 <video> di HTML mentah; tidak ada video yang terlihat di browser | tidak tercatat | terverifikasi |
| 9 | Hover nav/tombol | item nav dan tombol berubah saat hover (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 10 | Blok hero hitam | area hero hitam di semua tampilan (terverifikasi observasi) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (8V/2B/0X); sel Durasi/Easing terisi: 12. H1 counts: 1/1/0/1/0/1 (index/pricing/about/blog/contact/careers).
