# SPESIFIKASI REPLIKA — Civic Press North (#798, Lapa, batch 160)

## 1. IDENTITAS
- Situs: Civic Press North — https://civicpressnorth.example
- Nomor: #798 (fase 2 Lapa)
- Folder: `lapa/Civic Press North/`
- Judul tab homepage: "Home // Civic Press North"

## 2. RINGKASAN
Civic Press North adalah studio produksi film London: hero gelap dengan wordmark raksasa "Civic Press North", tombol "SEE SHOWREEL" (video TIDAK terkonfirmasi — hanya tombol), section featured-work horizontal scroll-driven dengan 7 proyek, footer "LET'S COLLABORATE". TIDAK ADA H1 di homepage dan /about; keempat 404 (/pricing, /blog, /contact, /careers) punya H1 "Page not found". TIDAK ADA harga, cookie, video, atau iframe di halaman mana pun.

## 3. STRUKTUR NAVIGASI
- Header: wordmark "Civic Press North", link "ABOUT", "WORK", "CONTACT", "IG", "VIDEO", "IN".
- Footer: H2 "LET'S COLLABORATE", "If you'd like to chat about making a film, give us a shout.", "hello@civicpressnorth.example", "Civic Press North Ltd.", "1 Example Street, First Floor, London, EX1 0AA", "made with love by" / "studiothree.example".

## 4. WARNA & TIPOGRAFI
- Warna (terminal): latar krem #FCF8C9 (17× di CSS inline), biru #2C54C7 (area blank biru), near-black #080808. External CSS carousel library: #007aff, #fff, #000.
- Font (terminal): "a condensed display bold" (display), "a monospace" (monospace).
- Durasi & easing terukur (terminal, CSS inline): keyframe cCOioF 0.4s (delay 0.5s + 0.05s bertahap), keyframe bDdKQe 0.8s, keyframe bVyZCX 8s steps(10) infinite; easing dominan cubic-bezier(0.25,0.1,0.25,1) (34×); transisi all 0.5s cubic-bezier(0.25,0.1,0.25,1), all 0.2s ease-out, opacity .25s linear, transform 0.3s ease-in-out; carousel library preloader spin 1s linear infinite.
- Ukuran teks (terminal, satuan rem): 10rem (8×), 16rem (4×), 24rem (4×), 20rem (3×), 60rem (2×), 40rem (2×), 15vw (1×).
- Breakpoint (terminal): 768px, 922px (dan nilai kecil 314–470px).

## 5. URUTAN SECTION HOMEPAGE
1. Hero: wordmark raksasa "Civic Press North" (display text, BUKAN h1) di atas panel hero gelap/blur seperti film; tombol "SEE SHOWREEL"; intro kanan-bawah "LONDON BASED PRODUCTION COMPANY WITH A TIGHT CORE AND TRUSTED NETWORK, OFFERING TAILORED END TO END SERVICES FOR ANY PROJECT SCALE."
2. Tagline: "WE ARE A COLLECTIVE OF FILM DIRECTORS, CINEMATOGRAPHERS, PRODUCERS & POST PRODUCTION PROFESSIONALS."
3. Featured work: H2 "FEATURED WORK"; 7 proyek sebagai H2: "NORTHPLAY X SING ALONG 2025", "BASEMENT SESSIONS X JUNO GREY", "HALCYON HOTELS X DUNE RETREAT", "DOORLY X EAST SIDE FOUR", "ZARA-LINE X OLD MEDINA", "BASEMENT SESSIONS X SHERA", "STRIDEWORKS X THE CHAMPION"; kategori "01 Commercial", "02 Music", "03 Commercial", "04 Commercial", "05 Content", "06 Music", "07 Content"; link "VIEW ALL"; strip rasio aspek di tepi bawah: "2.76:1", "2.39:1", "2:1", "1.66:1", "1.19:1", "1.33:1", "1:1".
4. Footer: H2 "LET'S COLLABORATE" + blok footer (§3).

## 6. HARGA & STATISTIK
- TIDAK ADA harga di halaman mana pun, dalam mata uang apa pun.
- TIDAK ADA kode mata uang.

## 7. DETAIL HOMEPAGE
- H1: TIDAK ADA (0 h1 di HTML mentah; browser tidak mengamati H1). Wordmark "Civic Press North" dibangun sebagai display text, BUKAN h1.
- H2: "FEATURED WORK", 7 judul proyek, "LET'S COLLABORATE".
- Video/iframe: TIDAK ADA. 0 &lt;video&gt;, 0 &lt;iframe&gt; di HTML mentah; tidak ada video/iframe di struktur halaman. Tombol "SEE SHOWREEL" dibangun sebagai tombol berlabel saja — video di baliknya TIDAK terkonfirmasi (tidak diklik saat observasi).
- Cookie: TIDAK ADA. 0 "cookie" di HTML mentah; tidak ada teks/tombol cookie teramati.
- Loading: homepage saat first load menampilkan viewport biru solid sebelum hero muncul; di bawah section featured-work, panel work tampil sebagai persegi biru solid tanpa thumbnail (padahal thumbnail sempat terlihat di posisi scroll sebelumnya). Reload 1× mempertahankan posisi scroll dekat footer; konten tidak berubah.
- Animasi: section featured-work horizontal scroll-driven — scroll ke bawah menggerakkan gambar proyek berbeda ke samping (termasuk gambar oranye/awan dan "DOORLY X EAST SIDE FOUR"), dengan strip rasio aspek di tepi bawah. TIDAK ADA gerakan lain yang terkonfirmasi; tidak ada video yang diputar.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Reveal bertahap | cCOioF 0.4s, delay 0.5s + 0.05s bertahap (terukur di CSS inline) | cubic-bezier(0.25,0.1,0.25,1) | terverifikasi |
| 2 | Animasi bDdKQe | 0.8s (terukur di CSS inline) | cubic-bezier(0.25,0.1,0.25,1) | terverifikasi |
| 3 | Animasi bVyZCX | 8s infinite (terukur di CSS inline) | steps(10) | terverifikasi |
| 4 | Featured-work horizontal | scroll-driven horizontal (terverifikasi observasi); tanpa durasi tetap | tidak tercatat | terverifikasi |
| 5 | carousel library preloader spin | 1s linear infinite (terukur di CSS carousel library) | linear | terverifikasi |
| 6 | Area biru kosong | viewport biru solid saat first load sebelum hero muncul; panel work biru solid tanpa thumbnail (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 7 | Gambar "Label icon" | 4 gambar "Label icon" unavailable di /careers (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 8 | Video | 0 <video> di HTML mentah; "SEE SHOWREEL" hanya tombol, video tidak terkonfirmasi | tidak tercatat | terverifikasi |
| 9 | Cookie | 0 "cookie" di HTML mentah; tidak ada cookie dialog teramati di browser | tidak tercatat | terverifikasi |
| 10 | Transisi umum | all 0.5s (terukur di CSS inline) | cubic-bezier(0.25,0.1,0.25,1) | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Hero panel gelap + wordmark raksasa + tombol "SEE SHOWREEL" (tidak memutar video).
- Featured-work horizontal (JS: strip bergeser saat scroll).
- Link "VIEW ALL".
- TIDAK ADA video, cookie, atau iframe.

## 9. SUBPAGE
- /pricing — 404. Judul tab: "Not found". H1: "Page not found". H2: "LET'S COLLABORATE" (footer). Copy: "Sorry 😔, we couldn't find what you were looking for." dan "Go home". Footer sama seperti homepage. Area biru solid besar di atas dan di bawah footer. Harga: none. Cookie: none. Video/iframe: none.
- /about — redirect /about → /about/ (trailing slash). Judul tab: "Civic Press North". H1: none observed. H2: "A STUDIO THAT PUTS CREATIVITY FIRST", "WHAT WE DO", "CONTENT PRODUCTION", "POST-PRODUCTION", "PHOTOGRAPHY", "ON-SET EDITING", "OUR PEOPLE", "EVERY FRAME WITH CARE AND QUALITY OVER ALL.", "LET'S COLLABORATE". Top copy: foto hero tangan bertato menandatangani bel pintu (panel berlabel), overlay "WE'RE A COLLECTIVE WITH DECADES IN THE GAME, BRINGING BIG-SCREEN CRAFT TO EVERY PROJECT, FROM CONCEPT TO FINAL CUT." Layanan: "CONTENT PRODUCTION", "POST-PRODUCTION", "PHOTOGRAPHY", "ON-SET EDITING". Tim: "Scott", "Joe", "Charlie", "Jessi", "Adam", "Sam", "Ellie", "Will", "Dan", "Dasha". Area biru solid di atas saat first load; foto hero terlihat pada load berikutnya. Harga: none. Cookie: none. Video/iframe: none.
- /blog — 404, identik dengan /pricing. Judul tab: "Not found". H1: "Page not found". H2: "LET'S COLLABORATE" (footer).
- /contact — 404, identik dengan /pricing. Judul tab: "Not found". H1: "Page not found". H2: "LET'S COLLABORATE" (footer).
- /careers — 404, identik dengan /pricing. Judul tab: "Not found". H1: "Page not found". H2: "LET'S COLLABORATE" (footer). Catatan: 4 gambar "Label icon" unavailable di halaman ini (170 × 61 px dan 120 × 46 px, masing-masing dua kali) — dibangun sebagai panel catatan.

## 10. FOOTER
- H2 "LET'S COLLABORATE"; "If you'd like to chat about making a film, give us a shout."; "hello@civicpressnorth.example"; "Civic Press North Ltd."; "1 Example Street, First Floor, London, EX1 0AA"; "made with love by" / "studiothree.example". Footer sama di homepage, /about, dan keempat halaman 404.

## 11. ALUR PENGGUNA
- Hero → tagline → featured-work horizontal → footer. /about → /about/ (trailing slash). /pricing, /blog, /contact, /careers → 404 "Page not found".

## 12. YANG BELUM PASTI
- H1 counts: 0/1/0/1/1/1 (index/pricing/about/blog/contact/careers). Homepage dan /about TIDAK ADA H1; keempat 404 punya H1 "Page not found" (teramati di browser).
- Meta description raw HTML: "WE ARE A COLLECTIVE OF FILM DIRECTORS, CINEMATOGRAPHERS, PRODUCERS & POST PRODUCTION PROFESSIONALS. BORN IN LONDON." — frasa "BORN IN LONDON." hanya ada di meta description, tidak di copy yang dikutip laporan; tidak dibangun di body.
- "SEE SHOWREEL": 0 hit di HTML mentah (hanya 2 hit "showreel" di JS) — tombol dibangun berlabel saja.
- "Directors": 0 hit di HTML mentah (konten di-render JS).
- Hit "loader" di HTML mentah semuanya carousel library lazy-preloader + id site-script-loader — bukan elemen loader halaman.
- §8A No. 4 (scroll-driven): dihitung terisi per preseden scroll-driven (molecular-sound b150, tanaya b155, gic b156) — mekanisme scroll-driven menjawab pertanyaan timing (tanpa durasi tetap).
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 15.
