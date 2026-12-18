# SPESIFIKASI REPLIKA — Ridgeline 142 (#846, SiteInspire, batch 170)

## 1. IDENTITAS
- Situs: Ridgeline 142 — https://ridgeline142.example (redirect ke https://ridgeline142.example)
- Nomor: #846 (fase 2 SiteInspire)
- Folder: `siteinspire/Ridgeline 142/`
- Judul tab homepage: "Ridgeline 142 | A technology-led brand, product, & marketing agency | Ridgeline 142"

## 2. RINGKASAN
Ridgeline 142 adalah agensi digital-first (brand, produk, marketing) — homepage TANPA H1 (hero statement bukan heading), recent work Google / H&M / PNC / Lululemon, client roster yang di-scroll, services 9 item, recognition Awwwards / Webby / Indigo / Fast Company / Shorty, purpose, testimoni nama saja (Justin Sanders, Matt McCracken), news, newsletter "Liner Notes". /pricing + /blog 404 ("Sorry, we can't find this page."); /about H1 "We make the complex simple."; /contact H1 "Contact Us" (Portland + New York); /careers H1 "Be yourself. Work wherever." TANPA harga di halaman mana pun. Cookie banner gelap inkonsisten antar halaman. Video /about "Unable to play media."; iframe reel homepage, cities loop /contact, affinity slideshow /careers. Banyak halaman tampil blank/hitam/oranye di screenshot padahal DOM ada isinya.

## 3. STRUKTUR NAVIGASI
- Header: logo "Ridgeline 142"; label navigasi tidak tercatat di laporan — build memakai navigasi replika sendiri ke enam halaman.
- Footer: H2 "GET IN TOUCH", "SEE MORE", "FOLLOW ALONG"; alamat Portland 415 SW 10th Ave, Suite 1200, Portland, OR 97205 dan New York 77 Greene Street, New York, NY 10012; "© 2026, Ridgeline 142. All Rights Reserved."

## 4. WARNA & TIPOGRAFI
- Warna (terminal, token CSS): #070708 (ink), #FFFFFF, #000000, #e8e8e9, #f1f1f1, #ffece8, #d7330f (aksen), #999999, #007aff.
- Font (terminal): Instrument-Mono, Instrument-Sans, Instrument-Serif, Instrument-Serif-Italic.
- Ukuran teks (terminal): font-size 1rem di CSS (ukuran display dari class tidak tercatat); container max-width 1024px (64rem); radius tersering 8px, lalu 50%, 999px, 24px; --border-radius 24px; header-height 60px; breakpoint 640 / 1024 / 1440 / 1920 px.
- Durasi/easing (terminal): --timing .3s; --easing cubic-bezier(.73,.24,.68,.82); background-color .35s/.25s ease-in-out; all .3s; opacity .33s/.3s ease; transform .2s; color .3s linear; splide-loading 1s linear infinite; swiper-preloader-spin 1s linear infinite.

## 5. URUTAN SECTION HOMEPAGE
1. Hero: hero statement (bukan H1) "We're a digital-first design agency where creativity meets technology." + iframe reel "[FINAL] Instrument_Reel_ambient-loop_0909_v02" (Play/Pause) + "View All Work".
2. "RECENT WORK": Google, H&M, PNC, Lululemon.
3. "CLIENT ROSTER": roster di-scroll; nama individual tidak tercatat.
4. "SERVICES": Brand, Campaigns, Content, Social, Design, Motion & 3D, Product, Technology, Analytics & Insights.
5. "RECENT RECOGNITION": Awwwards, Webby Awards, Indigo Design Awards, Fast Company, Shorty Awards.
6. "OUR PURPOSE": H3 "We make brands, products, and campaigns people love." + teks scroll besar "Shape a better future."
7. "NEWS & NOTEWORTHY": sidewalks / designing with communities; Brian Larson / AI; Ridgeline 142 Playspace; Jack De Caluwé returning as Chief Creative Officer.
8. Testimoni: nama saja — Justin Sanders, Matt McCracken + panel "quote text not verified".
9. "Keep up to date with our quarterly newsletter, “Liner Notes.”"
10. Footer (lihat §3).

## 6. HARGA & STATISTIK
- TANPA harga di halaman mana pun.
- Stats: tidak ada statistik angka yang tercatat.

## 7. DETAIL HOMEPAGE
- H1: 0 — tidak ada H1 di DOM maupun HTML mentah. Hero statement dibangun sebagai paragraf, bukan heading.
- H2: "RECENT WORK", "CLIENT ROSTER", "SERVICES", "RECENT RECOGNITION", "OUR PURPOSE", "NEWS & NOTEWORTHY", "Keep up to date with our quarterly newsletter, “Liner Notes.”", "GET IN TOUCH", "SEE MORE", "FOLLOW ALONG".
- H3: "We make brands, products, and campaigns people love.", "Shape a better future."
- Loading/blank: setelah reload, screenshot atas homepage seluruhnya putih kosong (navigasi, hero, cookie banner tidak terlihat) padahal DOM mencantumkannya; 0 decoded, 0 pending, 0 unavailable. Saat scroll tiap langkah 0 pending dan 0 unavailable (0–4 decoded per langkah).
- Animasi/gerakan: hero reel; client roster di-scroll; recognition carousel (logo award tumpang tindih di satu screenshot: Awwwards/Shorty Awards dan CLIO/Indigo); teks "Shape a better" sangat besar yang di-scroll.
- Reload: satu reload; screenshot atas blank putih (lihat atas).
- Cookie banner: bar gelap bawah "We use cookies to track website performance. View our Privacy Policy for details." + "ENABLE COOKIES" / "DISABLE COOKIES". Hadir saat load pertama homepage, /pricing, /blog (re-read), /careers (re-read); tidak ada di DOM setelah reload homepage, di /about (kedua read), dan di /contact saat tiba (muncul di DOM /contact saat re-read tapi tidak terlihat di screenshot). Tidak di-dismiss.
- Video/iframe: homepage iframe "[FINAL] Instrument_Reel_ambient-loop_0909_v02" (Play/Pause); /about dua video "Unable to play media." + iframe "Meet our founder, Jack De Caluwé"; /contact iframe "20230523_instrument_cities_loop"; /careers iframe "Career_Page_Affinity_Groups" (slideshow "1 of 6", play/pause). Tidak ada video/iframe di atas kedua halaman 404.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero reel (iframe) | tidak tercatat | tidak tercatat | terverifikasi |
| 2 | Client roster scrolling | bergerak mengikuti scroll (scroll-linked; tidak ada durasi jam) | tidak tercatat | terverifikasi |
| 3 | Recognition carousel | tidak tercatat | tidak tercatat | terverifikasi |
| 4 | Teks "Shape a better" scrolling | bergerak mengikuti scroll (scroll-linked; tidak ada durasi jam) | tidak tercatat | terverifikasi |
| 5 | splide-loading | 1s (terukur di CSS) | linear infinite | terverifikasi |
| 6 | swiper-preloader-spin | 1s (terukur di CSS) | linear infinite | terverifikasi |
| 7 | Transisi background-color (var --timing / --easing) | .3s (terukur di CSS) | cubic-bezier(.73,.24,.68,.82) | terverifikasi |
| 8 | Transisi tombol / hover | .35s / .25s (terukur di CSS) | ease-in-out | terverifikasi |
| 9 | Video cities loop /contact | tidak tercatat | tidak tercatat | terverifikasi |
| 10 | Slideshow affinity groups /careers | tidak tercatat (interval rotasi tidak tercatat) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Hero reel + carousel roster/recognition: statis (nilai observasi dibangun; durasi tidak tercatat).
- Panel video/iframe: bukan player.
- Semua gambar sebagai panel berlabel (bukan &lt;img&gt;).

## 9. SUBPAGE
- /pricing — 404, tanpa redirect. Title "404 Not Found | Ridgeline 142". H1 "Sorry, we can't find this page." H2 hanya heading footer. Tanpa konten harga dan tanpa harga. Re-read: area atas hitam + footer putih, teks 404 tidak terlihat di screenshot.
- /about — live. Title "About Ridgeline 142 | Design and Technology Agency | Ridgeline 142". H1 "We make the complex simple." Tanpa H2 di konten utama. H3: "We are Ridgeline 142.", "We make brands people love.", "We stay lean and scrappy.", "We make it personal.", "We get things done.", "We learn from our mistakes." Dua video "Unable to play media." + iframe "Meet our founder, Jack De Caluwé". Screenshot atas seluruhnya hitam di kedua read.
- /blog — 404, tanpa redirect. Title "404 Not Found | Ridgeline 142". H1 "Sorry, we can't find this page." H2 hanya heading footer. Tanpa konten blog dan tanpa harga. Re-read: hanya navigasi di atas latar hitam.
- /contact — live. Title "Contact us | Ridgeline 142". H1 "Contact Us". H2: "Portland, OR", "New York, NY" + heading footer. Alamat Portland dan New York seperti footer; link kontak untuk starting a project, careers, press, general enquiries (alamat email tidak tercatat). Iframe "20230523_instrument_cities_loop". Screenshot saat tiba solid oranye; re-read navigasi terlihat tapi sisanya solid oranye.
- /careers — live. Title "Careers at Ridgeline 142 | Design, Technology & Creative Jobs | Ridgeline 142". H1 "Be yourself. Work wherever." H2: "Find Your Next Job" + heading footer. Copy atas "Rather cut right to the chase?" + "See open roles". Tanpa angka gaji di atas; halaman menyebut transparent salary bands di section "How we hire, pay, and grow". Iframe "Career_Page_Affinity_Groups" (slideshow "1 of 6", play/pause). Screenshot saat tiba blank hijau mint pucat; re-read tampil penuh.

## 10. FOOTER
- Lihat §3.

## 11. ALUR PENGGUNA
- Homepage, /about, /contact, /careers live; /pricing + /blog 404; redirect hanya ridgeline142.example → ridgeline142.example.

## 12. YANG BELUM PASTI
- Label navigasi header tidak tercatat di laporan — build memakai navigasi replika sendiri.
- Judul proyek recent work (selain nama klien Google, H&M, PNC, Lululemon) tidak tercatat — tidak dibangun.
- Nama individual client roster tidak tercatat — tidak dibangun.
- Alamat email kontak (start a project / careers / press / general enquiries) tidak tercatat — tidak dibangun.
- Peran terbuka /careers tidak tercatat di atas — tidak dibangun.
- 0 &lt;video&gt; di HTML mentah; 10 &lt;img&gt;; 3 iframe; 0 "USD"; 7 "cookie".
- H1 counts: 0/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 10.
