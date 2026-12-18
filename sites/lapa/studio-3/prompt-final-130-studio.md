# PROMPT FINAL — Monochrome Press West (#827, Lapa, batch 166)

Replika 1:1 homepage Monochrome Press West (https://monochromepresswest.example) + 5 sub-halaman (semua template 404 hitam yang sama), dari laporan inspeksi visual batch 166 dan nilai CSS terukur inspeksi terminal. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. JANGAN membangun &lt;video&gt; (9 &lt;video&gt; di HTML mentah, tidak ada video yang diputar di browser — showreel berupa still image + tombol).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://monochromepresswest.example — dicek terminal 28 Nov 2026, homepage 209.066 byte, 2 file CSS (swiper 18.454 byte + webflow 98.252 byte) + 10 blok &lt;style&gt; inline (12.130 karakter), total 128.836 karakter.
- Font: Skconcretica (display) + Tt Neoris (teks), fallback Tahoma/Arial.
- Warna token: hijau #66ff4d; pink #ff7fe5; merah #ff6868; hitam #000; abu #5d6c7b; latar #fafafa / #f3f3f3; biru #3898ec.
- Durasi & easing: animation spin .8s linear infinite; blink 1s step-start infinite; heartbeat 1.3s infinite; swiper-preloader-spin 1s infinite linear; transition .3s (13×), .5s (6×), .7s (6×), .2s (5×); easing tersering ease-in-out (20×), ease-out (5×); cubic-bezier(.4, 0, .2, 1) 1×. Keyframes: blink, heartbeat, spin, swiper-preloader-spin.
- Layout & mobile: breakpoint max-width 479 / 767 / 991; min-width 480 / 992; radius 50% (1×); prefers-reduced-motion 0 aturan.
- H1 di HTML mentah: 1 — "motion design studio that brings still to life" — BERBEDA dengan H1 browser "WE CRAFT MOTION THAT MOVES BRANDS FORWARD." (build mengikuti browser). 9 &lt;video&gt; di HTML mentah; 62 &lt;img&gt;; 7 iframe; 0 "USD"; 7 "loader"; 24 "cookie".
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Latar putih, teks hitam #141414; aksen hijau #66ff4d, pink #ff7fe5. Font Skconcretica untuk display, Tt Neoris untuk teks. Halaman 404 berlatar hitam.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Monochrome Press West homepage (monochromepresswest.example) plus 5 sub-pages (all the same black 404 template), from the inspection report. English copy as observed.

HOMEPAGE (index.html):
- Header: logo "Monochrome Press West"; links "Work", "About us", "Contact", "Start Project", "PDF", "RU".
- Hero: H1 "WE CRAFT MOTION THAT MOVES BRANDS FORWARD." Note panel: "A large black void appeared under the hero H1 before the showreel image; large black gaps also appeared between sections." Showreel labelled panel: "Showreel card: a cartoon boy. Button 'Play Showreel'. Label 'WATCH THE FULL VIDEO ON VIMEO'." Button "Play Showreel".
- Expertise (H2 "OUR EXPERTISE: FROM EXPLAINERS TO PROMOS, SHOWREELS, ADS, AND MORE —"; H2 "WITH PRECISION AND PURPOSE."): Production, Pre-production, Post-production, Showreel, Promo, Explainer, Product, Motion design, 2D/3D animation, Animated logos, Infographics, AI motion video. Note panel: "In the scrolled view the second section also showed, in large type, 'WE MOVE PIXELS WITH PRECISION AND PURPOSE.' — the heading list gives only the 'WITH PRECISION AND PURPOSE.' part."
- Studio (H2 "Monochrome Press West MAKES VIDEO PRODUCTION SIMPLE AND FUN."): stats "2019" / "Founded"; "350+" / "Projects"; "130" / "Clients"; "90%" / "Retention"; "$40,000" / "Figure shown without a clear label" + note "The '$40,000' figure appears in the studio stats row with no clear label visible; it is not presented as a service price."
- Work (H2 "WHAT'S YOUR MOVE?"): Yandex Eda, Alfa-Bank, Yandex Delivery, SETTERS, FINAM, MILE·ON·AIR, SCARLETT, A101, MOEX, Dodo Pizza.
- Team (H2 "TEAM IS THE HEART OF EVERYTHING"): "50+ experts"; roles Papa, Mama, Director, Senior Motion Designer. Note panel: "The team section is a horizontal carousel with a green hand cursor."
- Testimonials (H2 "WHO SAYS GOOD VIDEO COSTS A FORTUNE?"; H2 "WE HEAR YOU, BUT..."): names Michael Dumchev, Maxim Altukhov, Olesya Novikova. Note panel: "Testimonial quote text not verified — only the names above were recorded."
- Clients (H2 "EVERY CLIENT HOLDS A SPECIAL PLACE IN OUR HEARTS."; H2 "EACH PROJECT IS UNIQUE — A STORY WAITING TO BLOOM"): logos Yandex, hh, Wildberries, Alfa-Bank, FINAM, MOEX, SBER, drinkit, SCARLETT, DODO PIZZA, SETTERS, A101, MILE·ON·AIR, sensei. Note panel: "The client section is a pinned, scroll-driven green 3D blob that rotates/cycles logos as the page is scrolled, with a 'Skip' control." Button "Skip".
- Contact form (H2 "CHOOSE YOUR FIGHTER"): styles 3D, 2D, 2D+3D, Ai, Other; Name/Email fields; "Send request". Note panel: "The contact form shows a Google reCAPTCHA 'I'm not a robot' box ('protected by reCAPTCHA', 'Privacy', 'Terms') — it is not built as an active widget. A small image in the contact area carried a visible 'low memory warning' tag."
- Footer: giant "Monochrome Press West"; "CONTACT — hello@monochromepresswest.example — telegram"; "FOLLOW — behance, vimeo, instagram, facebook"; "KEEP TRACK OF TIME GMT+3" + live clock. Note panel: "The footer clock is live (GMT+3); it showed 2:06 PM, then 2:07 PM, then 2:08 PM after reload."
- Cookie pill (bottom right, green): "Cookies" + black button "No Problemo".

SUB-PAGES (pricing.html, about.html, blog.html, contact.html, careers.html — identical black 404):
- Title "Not Found". Header (Work / About us / Contact, "Start Project", "PDF", "RU") + cookie pill. Green cartoon face labelled panel. H1 "404"; text "No Page Found"; green button "Back to Home Page". Note panel: "This page is a 404; the site's real routes for About and Contact evidently differ from /about and /contact, but those links were not followed (direct URLs only, no clicking)."

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b166-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Intro loader pucat fullscreen | loader menutupi halaman sebentar lalu terangkat (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Client section pinned scroll-driven (green 3D blob) | scroll-driven, logo berganti saat scroll (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Team carousel horizontal | carousel horizontal (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 4 | Jam footer live GMT+3 | jam live, maju 1 menit per tick (2:06→2:07→2:08, terverifikasi observasi) | tidak tercatat | terverifikasi |
| 5 | Spin (CSS) | animation .8s linear infinite spin ada di CSS | linear | terverifikasi |
| 6 | Blink (CSS) | animation blink 1s step-start infinite ada di CSS | step-start | terverifikasi |
| 7 | Heartbeat (CSS) | animation heartbeat 1.3s infinite ada di CSS | tidak tercatat | terverifikasi |
| 8 | Transition (CSS) | transition .3s (13×), .5s (6×), .7s (6×), .2s (5×) ada di CSS | ease-in-out (20×, tersering) | terverifikasi |
| 9 | Video di HTML mentah | 9 <video> di HTML mentah; tidak ada video yang diputar di browser — tidak dibangun sebagai video | tidak tercatat | terverifikasi |
| 10 | Cookie pill | kehadiran banner cookie, bukan sel timing (terverifikasi observasi) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (7V/3B/0X); sel Durasi/Easing terisi: 10. H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
