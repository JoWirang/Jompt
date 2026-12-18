# SPESIFIKASI REPLIKA — Camber Design North (#825, Lapa, batch 165)

## 1. IDENTITAS
- Situs: Camber Design North — https://camberdesignnorth.example
- Nomor: #825 (fase 2 Lapa)
- Folder: `lapa/creative-south/`
- Judul tab homepage: "Camber Design North 2027"

## 2. RINGKASAN
Camber Design North 2027 adalah festival kreativitas di Columbus, Georgia — conference + community. Homepage: hero dengan inkonsistensi rendering antar pass (build memakai daftar TERAKHIR terverifikasi: H1 "HUGGIN’ NECKS & BREAKIN’ BREAD" + "Come as friends leave as family Stay rad. xoxo, CS"; tanggal "APRIL 8-10 2027"); harga "$247 – $647*" + "*PLUS TAX AND FEES"; 18 speaker; 6 workshop; BridgeParty + Game Night; schedule 3 hari; sponsor; venue + 6 hotel; Slack; newsletter. Cacat utama: gambar pending/tidak pernah render di mana-mana (portret speaker kotak hitam, dll) — dibangun sebagai panel kosong berlabel. Kelima sub-path 404 polos "Page not found". TIDAK ADA cookie banner; TIDAK ADA video player/iframe yang teramati. 2 &lt;video&gt; di HTML mentah (tidak teramati di browser — tidak dibangun sebagai video); 2 "USD" hanya di JSON-LD (bukan harga tampil).

## 3. STRUKTUR NAVIGASI
- Header/nav: "GET TICKETS!", "GET TICKETS", "SPEAKERS", "WORKSHOPS", "SCHEDULE", "SPONSORS", "VENUES", "MERCH", "VENDORS".
- Footer (hitam): "POLICIES", "VOLUNTEERS", "CONVINCE YOUR BOSS", "THINGS TO DO", "CODE OF CONDUCT", "Ⓒ 2026 Camber Design North"; link sosial (Twitter, Dribbble, Instagram) tampil sebagai kotak coral polos (ikon tidak render).

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS Webflow): hero biru/hijau dengan side bar coral; footer hitam; blok coral/krem/biru untuk panel gambar kosong. Token hex tidak diekstrak spesifik.
- Font (terminal): "Caveat", cursive; "Open Sans", sans-serif; "Permanent Marker", cursive; "Ftgiorgio"; Arial/Helvetica fallback.
- Ukuran teks (terminal): 16px, 18px, 14px, 20px, 24px, 32px, 17px, 26px, 28px, 12px, 40px, 34px. Breakpoint: max-width 991/767/479/567; min-width 768/1280. Radius: 50%, 4px, 3px, 8px, 40px, 30px, 12px, 100%. prefers-reduced-motion: 0 aturan.
- Easing tersering (terminal): ease (26×); cubic-bezier(.455,.03,.515,.955) (13×).

## 5. URUTAN SECTION HOMEPAGE
1. Hero: H1 "HUGGIN’ NECKS & BREAKIN’ BREAD"; H1 "Come as friends leave as family Stay rad. xoxo, CS"; tanggal "APRIL 8-10 2027"; carousel 4 item + link "carousel PLAY VIDEO Best. Weekend. Ever." (tidak diklik — panel berlabel, bukan video); strip teks berjalan "TICKETS ARE ON SALE NOW!"; tombol "GET TICKETS!", "GET TICKETS". Panel catatan: hero berupa grafik berwarna besar kosong (biru/hijau, side bar coral) saat load; headline dan carousel muncul hanya setelah scroll turun-naik.
2. Intro: section tentang conference dan komunitasnya (diringkas); "CLASS OF '27"; "MOST LIKELY TO HUG NECKS". Harga "$247 – $647*" + "*PLUS TAX AND FEES".
3. Speakers (H2 "Speakers: Class of 2027"): 18 speaker — Robert "RobZilla" Generette III, Mandi "Birdie" Caskey, Johnny Cupcakes, Gloria Umanah, Jason Craig, Rocky Roark, Lisa Quine, Temi Coker, Gemma O'Brien, Matt Dawson, Darold Pinnock, Anton Duong, Katrina J Lenzly, Jordan Giesler, Daniel Luft, Tyler Pate, Tina Touli, Dylan Menges. Semua 18 kartu potret berupa persegi hitam (panel berlabel kosong); nama dan role terbaca.
4. Workshops (H2 "Workshops: Meet the Faculty"): 6 workshop termasuk portfolio review; presenter Johnny Cupcakes, Tina Touli, Gemma O'Brien, Swoop Nebula, Cole Friedman, Brooks Engel. Semua 6 kartu potret kotak hitam (panel berlabel). Label: "★ WORKSHOPS COMING SOON ★"; "WORKSHOPS ARE ON APRIL 8TH, 2027! CHECK BACK FOR MORE!"; H2 "PORTFOLIO REVIEW" (area gambar classroom blok coral kosong — panel berlabel).
5. Evening events: H2 "BRIDGEPARTY" dan "GAME NIGHT" (gambar blank persegi krem — panel berlabel). "FREE FOOD &DRINK, INK WARS, DJ &FELLOWSHIP &MORE!"; "BADGE REQUIRED".
6. Schedule (H2 "SCHEDULE"): 3 hari — Kamis workshop/registrasi/Bridge Party; Jumat keynote/Homecoming Game; Sabtu keynote/penutup. Waktu: "THURS APRIL 8 AT 8:00 PM EST", "FRI APRIL 9 AT 7:05PM EST". Area schedule termasuk blok hitam besar kosong (panel berlabel).
7. Sponsors (H2 "MADE POSSIBLE BY"): TIDAK ADA logo sponsor terlihat — hanya dot grid kecil di tengah; 20 link sponsor ada di page content (panel catatan). "BECOME A SPONSOR", "SPONSORSHIP DECK".
8. Venues (H2 "WHERE IT ALL HAPPENS"): "COLUMBUS GEORGIA CONVENTION & TRADE CENTER", "801 Front Ave, Columbus, GA 31901 | 706.327.4522". Peta venue persegi biru kosong (panel berlabel).
9. Hotels: "DOWNTOWN MARRIOTT", "HOTEL INDIGO", "AC HOTEL BY MARRIOTT", "HAMPTON INN DOWNTOWN", "COURTYARD MARRIOTT - PHENIX CITY/RIVERFRONT", "CITY MILLS HOTEL" — kartu putih kosong tanpa foto (panel berlabel). Label section "HOTELS" (H2 di pass pertama; tidak ada di daftar H2 re-check — dibangun sebagai label teks, bukan H2).
10. Slack (H2 "The Slack Club: all year, no hall pass needed"): "Join the Camber Design North Slack". Area gambar Slack persegi krem kosong 1080×558 pending (panel berlabel).
11. Newsletter: "Pass us a note" (first name + email), "SIGN ME UP"; "p.s. we’ll save you a seat!"; "SIGN UP COMING SOON".
12. Final CTA (H2 "COME JOIN OUR FAMILY OF CREATIVES"): "GET TICKETS".
13. Footer hitam (lihat §3).

## 6. HARGA & STATISTIK
- Harga: "$247 – $647*" + "*PLUS TAX AND FEES" (satu-satunya harga; tanpa kode mata uang — hanya simbol "$"). TIDAK ADA harga lain.
- 18 speaker; 6 workshop; 20 link sponsor; 6 hotel.

## 7. DETAIL HOMEPAGE
- H1 (daftar TERAKHIR terverifikasi): "HUGGIN’ NECKS & BREAKIN’ BREAD"; "Come as friends leave as family Stay rad. xoxo, CS". INKONSISTENSI: pass pertama hero menampilkan H1 "April 9-11, 2027" dengan H2 "A festival of creativity in the heart of the Camber Design North.", "Come for the Conference, stay for the community!", "Camber Design North 2027 is on! — See you in Columbus!", "What is Camber Design North?", "SPEAKERS", "WORKSHOPS", "SCHEDULE", "VENUES", "HOTELS", "SLACK" — dicatat di §12, TIDAK dibangun (build memakai daftar terakhir).
- H2 (daftar terakhir): "Speakers: Class of 2027", "Workshops: Meet the Faculty", "WHAT WOULD JOHNNY DO?", "INSPIRATION FROM THE EVERYDAY", "THE POWER OF WORDS", "GETTING ANALOG IN AN AGE OF AI", "REVISION PROOF", "TSHIRT TIME!!", "PORTFOLIO REVIEW", "BRIDGEPARTY", "GAME NIGHT", "SCHEDULE", "MADE POSSIBLE BY", "WHERE IT ALL HAPPENS", "The Slack Club: all year, no hall pass needed", "COME JOIN OUR FAMILY OF CREATIVES".
- Testimonial/quote section ada di pass pertama; teks testimoni TIDAK dikutip (nama tidak tercatat di laporan — hanya panel catatan).
- Loading/blank (cacat utama): image check berulang melaporkan 0 unavailable tetapi banyak pending (mis. 11 pending di area speaker, 19 pending di satu posisi scroll, 20 pending 0×0 sponsor). Visual: hero grafik kosong saat load pertama dan setelah reload; 18 potret speaker kotak hitam; 6 potret workshop kotak hitam; Portfolio Review blok coral kosong; BridgeParty dan Game Night persegi krem kosong; schedule blok hitam besar; sponsor hanya dot grid; peta venue persegi biru kosong; 6 kartu hotel putih kosong tanpa foto; Slack area krem kosong (1080×558 pending); footer logo + ikon Twitter/Dribbble/Instagram tidak render (kotak coral polos).
- Animasi/gerakan: tidak ada gerakan yang tertangkap di screenshot diam. Carousel hero 4 item dan strip teks berjalan ("TICKETS ARE ON SALE NOW!") ada di halaman — mengimplikasikan gerakan carousel/marquee, tetapi tidak ada animasi yang teramati berubah antar tampilan. Perilaku dinamis paling jelas: konten hero muncul hanya setelah scroll, dan hilang lagi saat reload.
- Reload: satu reload dilakukan; hero kembali grafik kosong.
- Cookie banner: TIDAK ADA — tidak ada teks atau tombol cookie di homepage, saat scroll, setelah reload, atau di kelima sub-page.
- Video/iframe: TIDAK ADA video player dan iframe yang teramati. Hanya link "carousel PLAY VIDEO Best. Weekend. Ever." — tidak diklik, tidak ada video yang terlihat diputar. 2 &lt;video&gt; di HTML mentah (video1 autoplay muted playsinline; video2 loop muted playsinline display:none) — tidak dibangun sebagai video; dicatat di §12.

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

## 8. KOMPONEN & INTERAKSI
- Tombol "GET TICKETS", "GET TICKETS!", "SIGN ME UP", "BECOME A SPONSOR", "SPONSORSHIP DECK", "Back to Home" (statis).
- Newsletter: field first name + email (statis, tanpa submit).
- Carousel hero + strip teks: teks statis berulang + panel catatan (tanpa animasi berdurasi — durasi tidak tercatat).
- Semua gambar sebagai panel berlabel kosong (bukan &lt;img&gt;).

## 9. SUBPAGE
- /pricing, /about, /blog, /contact, /careers — semua 404 polos yang sama, tanpa redirect. Title "404 - Page not found". H1 "Page not found"; tanpa H2. Teks ringkasan: permintaan maaf bahwa halaman tidak ada atau telah dipindahkan, dengan link "Back to Home" (tidak diklik). TIDAK ADA navigasi situs, footer, cookie banner, gambar, video, iframe, atau harga di halaman mana pun.

## 10. FOOTER
- Lihat §3.

## 11. ALUR PENGGUNA
- Homepage live (dengan inkonsistensi rendering); kelima sub-path 404 polos; tanpa redirect.

## 12. YANG BELUM PASTI
- INKONSISTENSI RENDERING: pass pertama H1 "April 9-11, 2027" + H2 "A festival of creativity in the heart of the Camber Design North." / "Come for the Conference, stay for the community!" / "Camber Design North 2027 is on! — See you in Columbus!" / "What is Camber Design North?" / "SPEAKERS" / "WORKSHOPS" / "SCHEDULE" / "VENUES" / "HOTELS" / "SLACK" vs re-check H1 "HUGGIN’ NECKS & BREAKIN’ BREAD" + "Come as friends leave as family Stay rad. xoxo, CS" dan tanggal "APRIL 8-10 2027" — build memakai daftar TERAKHIR terverifikasi.
- 26 &lt;h1&gt; di HTML mentah (2 hero + 18 nama speaker + 6 nama presenter workshop) — browser hanya mengekspos 2 H1 hero; build mengikuti observasi browser (2 H1 di homepage). Raw H1 "Come as friendsleave as family" (tanpa spasi — span split); browser membaca "Come as friends leave as family Stay rad. xoxo, CS".
- 2 &lt;video&gt; di HTML mentah (video1 autoplay muted playsinline; video2 loop muted display:none) — browser hanya melihat link "PLAY VIDEO"; tidak dibangun sebagai video.
- 2 "USD" hanya di JSON-LD Offer (price 197 dan 597, priceCurrency "USD") vs harga tampil browser "$247 – $647*" — build memakai harga browser; literal "USD" dicatat di sini dan di laporan-beda, TIDAK ada di build.
- 127 &lt;img&gt; di HTML mentah; 0 iframe; 0 "cookie"; 0 "loader".
- H1 counts: 2/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (8V/2B/0X); sel Durasi/Easing terisi: 10.
