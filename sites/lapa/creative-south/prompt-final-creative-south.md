# PROMPT FINAL — Camber Design North (#825, Lapa, batch 165)

Replika 1:1 homepage Camber Design North (https://camberdesignnorth.example) + 5 sub-halaman (semua 404 polos "Page not found"), dari laporan inspeksi visual batch 165 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. Build memakai daftar H1/H2/tanggal TERAKHIR terverifikasi (re-check); varian pass pertama dicatat di §12 spesifikasi dan TIDAK dibangun. JANGAN membangun &lt;video&gt; (2 &lt;video&gt; di HTML mentah tidak teramati di browser — link "PLAY VIDEO" dibangun sebagai link + panel catatan). JANGAN menulis ulang teks testimoni. Harga tampil "$247 – $647*" (tanpa kode mata uang); literal "USD" hanya di JSON-LD — TIDAK ada di build.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://camberdesignnorth.example — dicek terminal 28 Nov 2026, homepage 558.142 byte, 2 file CSS (66.433 + 3.383 byte) + 16 blok &lt;style&gt; inline (41.390 karakter).
- Font: "Caveat", cursive; "Open Sans", sans-serif; "Permanent Marker", cursive; "Ftgiorgio".
- Warna token: hero biru/hijau dengan side bar coral; footer hitam; blok coral/krem/biru (token hex tidak diekstrak spesifik).
- Durasi & easing: animation spin .8s linear infinite; transition all .3s cubic-bezier(.455,.03,.515,.955) (13×); transition opacity .3s ease (7×); transition transform .3s ease; transition transform .2s ease, box-shadow .2s ease. Easing tersering ease (26×), cubic-bezier(.455,.03,.515,.955) (13×). Keyframes: spin.
- Layout & mobile: breakpoint max-width 991/767/479/567; min-width 768/1280; radius 50%, 4px, 3px, 8px, 40px, 30px, 12px, 100%; ukuran teks 16px, 18px, 14px, 20px, 24px, 32px, 17px, 26px, 28px, 12px, 40px, 34px; prefers-reduced-motion 0 aturan.
- H1 di HTML mentah: 26 (2 hero + 18 nama speaker + 6 nama presenter workshop) — browser hanya mengekspos 2 H1 hero; build mengikuti browser (2 H1 homepage). Raw H1 "Come as friendsleave as family" (tanpa spasi — span split); browser membaca "Come as friends leave as family Stay rad. xoxo, CS". 2 &lt;video&gt; di HTML mentah (video1 autoplay muted playsinline; video2 loop muted display:none) — tidak teramati di browser, tidak dibangun sebagai video. 2 "USD" hanya di JSON-LD Offer (price 197 dan 597, priceCurrency "USD") vs harga tampil browser "$247 – $647*". 127 &lt;img&gt;; 0 iframe; 0 "cookie"; 0 "loader".
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Hero biru/hijau dengan side bar coral; footer hitam; panel gambar kosong coral/krem/biru. Font Permanent Marker untuk display, Open Sans untuk teks, Caveat untuk aksen tulisan tangan.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Camber Design North homepage (camberdesignnorth.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text. Use the LAST-verified (re-check) headings and dates.

HOMEPAGE (index.html):
- Header/nav: "GET TICKETS!", "GET TICKETS", "SPEAKERS", "WORKSHOPS", "SCHEDULE", "SPONSORS", "VENUES", "MERCH", "VENDORS".
- Hero: H1 "HUGGIN’ NECKS & BREAKIN’ BREAD"; H1 "Come as friends leave as family Stay rad. xoxo, CS"; date "APRIL 8-10 2027"; 4-item carousel (labelled panel); link "carousel PLAY VIDEO Best. Weekend. Ever." (not a video player — link + note panel); scrolling text strip "TICKETS ARE ON SALE NOW!"; buttons "GET TICKETS!", "GET TICKETS". Note panel: "On first load and again after the single reload, the hero was a large blank coloured graphic (blue/green, with coral side bars) with no headline, date, price or carousel image visible; the headline and carousel appeared only after scrolling down and back."
- Intro: summary "An introductory section about the conference and its community."; "CLASS OF '27"; "MOST LIKELY TO HUG NECKS". Price: "$247 – $647*" with "*PLUS TAX AND FEES".
- Speakers (H2 "Speakers: Class of 2027"): 18 labelled blank black portrait panels with names — Robert "RobZilla" Generette III, Mandi "Birdie" Caskey, Johnny Cupcakes, Gloria Umanah, Jason Craig, Rocky Roark, Lisa Quine, Temi Coker, Gemma O'Brien, Matt Dawson, Darold Pinnock, Anton Duong, Katrina J Lenzly, Jordan Giesler, Daniel Luft, Tyler Pate, Tina Touli, Dylan Menges. Note panel: "All 18 speaker portrait cards were black rectangles; names and roles were legible, photos were not."
- Workshops (H2 "Workshops: Meet the Faculty"): 6 labelled blank black portrait panels — presenters Johnny Cupcakes, Tina Touli, Gemma O'Brien, Swoop Nebula, Cole Friedman, Brooks Engel. Labels: "★ WORKSHOPS COMING SOON ★"; "WORKSHOPS ARE ON APRIL 8TH, 2027! CHECK BACK FOR MORE!". H2 "PORTFOLIO REVIEW" with a large blank coral block (labelled panel). H2s "WHAT WOULD JOHNNY DO?", "INSPIRATION FROM THE EVERYDAY", "THE POWER OF WORDS", "GETTING ANALOG IN AN AGE OF AI", "REVISION PROOF", "TSHIRT TIME!!".
- Evening events: H2 "BRIDGEPARTY" and H2 "GAME NIGHT", each with a blank cream rectangle (labelled panel). "FREE FOOD &DRINK, INK WARS, DJ &FELLOWSHIP &MORE!"; "BADGE REQUIRED".
- Schedule (H2 "SCHEDULE"): three-day schedule — "Thursday workshops/registration/Bridge Party", "Friday keynotes/Homecoming Game", "Saturday keynotes/closing". Times: "THURS APRIL 8 AT 8:00 PM EST", "FRI APRIL 9 AT 7:05PM EST". Note panel: "The schedule area included a large blank black block."
- Sponsors (H2 "MADE POSSIBLE BY"): a small dot grid in the centre (labelled panel). Note panel: "No sponsor logos were visible under 'MADE POSSIBLE BY' — only a small dot grid in the centre, with 20 sponsor links present in the page content." Buttons "BECOME A SPONSOR", "SPONSORSHIP DECK".
- Venues (H2 "WHERE IT ALL HAPPENS"): "COLUMBUS GEORGIA CONVENTION & TRADE CENTER", "801 Front Ave, Columbus, GA 31901 | 706.327.4522". Venue map as a large blank blue rectangle (labelled panel).
- Hotels: label "HOTELS"; six white/blank rectangles with text (labelled panels) — "DOWNTOWN MARRIOTT", "HOTEL INDIGO", "AC HOTEL BY MARRIOTT", "HAMPTON INN DOWNTOWN", "COURTYARD MARRIOTT - PHENIX CITY/RIVERFRONT", "CITY MILLS HOTEL".
- Slack (H2 "The Slack Club: all year, no hall pass needed"): "Join the Camber Design North Slack". Slack image area as a large blank cream rectangle 1080×558 pending (labelled panel).
- Newsletter: "Pass us a note" (first name and email fields), "SIGN ME UP"; "p.s. we’ll save you a seat!"; "SIGN UP COMING SOON".
- Testimonial note panel: "A testimonial/quote section was present in the first pass; no testimonial text is quoted here."
- Final CTA (H2 "COME JOIN OUR FAMILY OF CREATIVES"): "GET TICKETS".
- Footer (black): "POLICIES", "VOLUNTEERS", "CONVINCE YOUR BOSS", "THINGS TO DO", "CODE OF CONDUCT", "Ⓒ 2026 Camber Design North"; social links (Twitter, Dribbble, Instagram) as plain coral squares. Note panel: "In the footer, the logo and the Twitter, Dribbble and Instagram icons did not visibly render."

SUB-PAGES (pricing.html, about.html, blog.html, contact.html, careers.html — identical plain 404):
- Title "404 - Page not found". H1 "Page not found"; no H2s. Summary text: "An apology stating the page does not exist or has been moved", with a "Back to Home" link. No site navigation, footer, cookie banner, images, video, iframe or prices.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b165-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero carousel (4 items) | carousel hero 4 item (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Scrolling text strips | strip teks berjalan "TICKETS ARE ON SALE NOW!" berulang (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Hero appears only after scroll | konten hero muncul hanya setelah scroll turun-naik; hilang lagi setelah reload (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Speaker portraits pending | 18 kartu potret speaker kotak hitam; nama/role terbaca, foto tidak (terverifikasi observasi); 11 pending di area speaker | tidak tercatat | terverifikasi |
| 5 | Workshop + event images pending | 6 kartu workshop kotak hitam; Portfolio Review blok coral kosong; BridgeParty/Game Night persegi krem kosong (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 6 | Schedule/sponsors/venue/hotels/slack pending | schedule blok hitam besar; sponsor hanya dot grid (20 link, 0 logo terlihat); peta venue persegi biru kosong; 6 hotel kartu putih kosong; Slack area krem 1080×558 pending (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 7 | Footer icons not rendered | logo + ikon Twitter/Dribbble/Instagram tidak render, tautan sosial kotak coral polos (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 8 | Transitions (CSS) | transition all .3s cubic-bezier(.455,.03,.515,.955) (13×); opacity .3s ease (7×) ada di CSS | cubic-bezier(.455,.03,.515,.955) | terverifikasi |
| 9 | Spin (CSS) | animation spin .8s linear infinite ada di CSS | linear | terverifikasi |
| 10 | Video + USD di HTML mentah | 2 <video> di HTML mentah (video1 autoplay muted playsinline; video2 loop muted display:none); 2 "USD" hanya di JSON-LD Offer (197/597) vs harga browser "$247 – $647*" | tidak tercatat | terverifikasi |

§8A counts: 10 baris (8V/2B/0X); sel Durasi/Easing terisi: 10. H1 counts: 2/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
