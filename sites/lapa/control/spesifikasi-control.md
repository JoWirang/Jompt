# SPESIFIKASI REPLIKA — Solstice Works 77 (#723, Lapa, batch 145)

## 1. IDENTITAS
- Situs: Solstice Works 77 — https://solsticeworks77.example
- Nomor: #723 (fase 2 Lapa)
- Folder: `lapa/Solstice Works 77/`
- Judul tab homepage: "Solstice Works 77 | Design Bespoke Websites"
- Meta description (terminal): "Create custom, fully-editable websites in your browser."

## 2. RINGKASAN
Solstice Works 77 adalah freehand website builder untuk kreator: desain website bespoke dari nol di browser. Homepage: hero H1 "Design Bespoke Websites" + tombol "START BUILDING", daftar fitur panjang yang ter-pin dengan kartu showcase miring (Olivia Perry, Charlotte Moor), section Typography / Shaders / Components / Responsive / Domain / Guided / Tutorials / Templates, FAQ (latar hitam), Integrations, "Need some help?", CTA "Make Your Website Happen", footer. Cookie dialog muncul di SETIAP halaman dan menutupi tengah layar (tidak ditutup saat observasi). Banyak rectangle showcase tampak kosong di screenshot. Kelima sub-halaman (/pricing, /about, /blog, /contact, /careers) semuanya 404 polos gaya Next.js.

## 3. STRUKTUR NAVIGASI
- Header: link "Solstice Works 77" (logo, ke /), link "LOGIN", tombol "TRY FREE". "TRY FREE" tetap terlihat di kanan atas di setiap screenshot scroll. Logo dan "LOGIN" terlihat di load awal dan sebagian besar view berlatar terang, tapi TIDAK terlihat di view berlatar hitam (FAQ / CTA / footer) — teks header hitam tidak terlihat di latar hitam. TIDAK diklaim seluruh header fixed; hanya "TRY FREE" yang bertahan di atas.
- Halaman 404: TIDAK ADA header, footer, harga, tombol, atau link yang terlihat — kecuali cookie dialog.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #00ea40 (hijau), #cd2316 (merah), #fac000 (kuning), #c4c4c4, #2d2d2d, #1ee65b.
- Font (terminal): ABC Favorit Mono, DepartureMono-Regular, Goudy Bookletter 1911, KMRMelangeGrotesk, Proto Mono (monospace), Waldenburg (sans-serif).
- Ukuran teks: tidak tercatat dari CSS utama (font-size memakai class Tailwind di HTML). Radius tersering: 50% (5×), 6px. Breakpoint: min-width 1024px (30×), max-width 1023px (22×).

## 5. URUTAN SECTION HOMEPAGE
1. Hero: H1 "Design Bespoke Websites"; tombol "START BUILDING"; teks "Solstice Works 77 is good for" + label use-case.
2. Daftar fitur panjang yang ter-pin dengan kartu showcase miring (Olivia Perry → Charlotte Moor).
3. "Animate" (Charlotte Moor).
4. "Solstice Works 77 Typography".
5. "Shaders".
6. "Components" (kartu "01 First"–"05 Fifth").
7. "Make it Responsive" / "Connect your domain".
8. "Get Guided" (mock-up situs Olivia Perry di gradient hijau).
9. "Tutorials" (ikon burung hantu, "My First Layout", Ross Sokolovski).
10. "Templates".
11. "Frequently Asked Questions" (latar hitam, accordion "+").
12. "Integrations" ("Slack", "Discord").
13. "Need some help?" / "Talk to us".
14. "Make Your Website Happen" + "START NOW".
15. Footer.

## 6. HARGA & STATISTIK
- TIDAK ADA harga di mana pun di homepage. TIDAK ADA harga, mata uang, nama paket, atau lama trial yang terlihat.
- TIDAK ADA statistik numerik.

## 7. DETAIL HOMEPAGE
- Hero: H1 "Design Bespoke Websites". Tombol/link "START BUILDING" (tampil sebagai tombol dan link). Di bawah hero: teks "Solstice Works 77 is good for" dengan label use-case (label tidak tercatat di laporan — hanya teks pengantar yang dibangun).
- H2 section utama (berurutan): "Design your website from scratch", "Animate", "Solstice Works 77 Typography", "Shaders", "Components", "Make it Responsive", "Connect your domain", "Get Guided", "Tutorials", "Templates", "Frequently Asked Questions", "Integrations", "Need some help?", "Make Your Website Happen".
- H2 lain di kartu showcase: "Olivia Perry", "Charlotte Moor".
- H3 (termasuk pertanyaan FAQ): "Is Solstice Works 77 free?", "What is Solstice Works 77?", "Can I use my own domain?", "Can I cancel anytime?", "What happens after the trial?"; label komponen "01 First", "02 Second", "03 Third", "04 Fourth", "05 Fifth".
- Nama: "Olivia Perry" — "Photographer, Art-Director", "NYC - VIENNA", baris pendek "Born in New York City, I'm drawn"; "Charlotte Moor" — "Creative Writer, Digital Designer" (juga tampil sebagai "Content Writer, Digital Designer" di struktur kartu — keduanya dicatat); "Ross Sokolovski" — "A photographer portfolio" / "A photographer based in NYC"; "My First Layout" (tutorial).
- Tombol/link lain: "VIEW SITE", "Contact" (showcase Olivia Perry), "Start building", "Get started", "Explore templates", "Templates", "Talk to us" (di "Need some help?"), "START NOW" (CTA akhir); footer "TERMS OF SERVICE", "PRIVACY POLICY", "DISCORD", "INSTA", "hello@solsticeworks77.example", "BUILT IN Solstice Works 77" (hijau, kanan bawah).
- Cookie dialog — ADA di setiap view, teks persis: "WE USE COOKIES TO ANALYZE SITE TRAFFIC. READ OUR PRIVACY POLICY." — link "PRIVACY POLICY" (hijau), tombol "REJECT" (abu-abu) dan "ACCEPT" (oranye), dalam kotak gelap di tengah. TIDAK ditutup saat observasi; menutupi tengah setiap screenshot.
- Loader/animasi yang benar-benar terlihat bergerak: spinner melingkar terlihat di rectangle abu-abu besar tepat di bawah hero. Saat scroll, daftar fitur abu-abu besar bergerak dan kartu ungu miring berputar/bergerak ke tengah, lalu berubah menjadi kartu Olivia Perry dan kemudian Charlotte Moor — gerakan itu scroll-driven (perubahan antar langkah scroll, bukan gerakan kontinu saat halaman diam). Strip horizontal gambar template dan strip kartu komponen ("01 First"–"05 Fifth") juga terlihat. TIDAK ADA video player, tombol play, atau video yang terus bermain.
- Yang gagal/gagal tampil: banyak rectangle besar abu-abu biru pucat tetap kosong secara visual selama scroll — di bawah hero, di "Animate", "Shaders", "Components", "Make it Responsive", "Get Guided", dan separuh kanan "Templates". Tidak ada gambar, video, teks, atau pesan error di screenshot. Pemeriksaan gambar browser melaporkan HTML image ter-decode dan 0 tidak tersedia, jadi dari screenshot saja tidak bisa dipastikan apakah rectangle itu iframe, canvas, atau video; secara visual isinya tidak muncul. Dibangun sebagai rectangle kosong berlabel.
- Footer: H2 "Make Your Website Happen", tombol "START NOW", link "TERMS OF SERVICE", "PRIVACY POLICY", "© Solstice Works 77 SOFTWARE GMBH", "DISCORD", "INSTA", "hello@solsticeworks77.example", "BUILT IN Solstice Works 77".
- Reload: homepage di-reload 1× setelah mencapai footer. Setelah reload halaman TIDAK kembali ke atas; posisi scroll pulih di sekitar section "Components", cookie dialog muncul lagi. Tidak ada perubahan lain.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Cookie dialog | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Spinner (di bawah hero) | spinner terlihat di browser; keyframe splide-loading 1s linear infinite ada di CSS | linear | terverifikasi |
| 4 | Showcase cards (scroll-driven) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 5 | Tombol/hover | transition .15s / .2s / .3s ease-in-out ada di CSS | ease-in-out | terverifikasi |
| 6 | LightBox fade/slide | keyframe lbFadeIn/lbSlideIn ada di CSS; durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 7 | Pricing fadeIn | animation Pricing_fadeIn .1s ease / ease-in-out ada di CSS | ease; ease-in-out | terverifikasi |
| 8 | Video | 63 <video> di HTML mentah (muted, loop; 0 autoplay); durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 9 | Strip template / komponen | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 10 | Footer | tidak tercatat | tidak tercatat | BELUM terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Cookie dialog: kotak gelap di tengah di SETIAP halaman (tombol REJECT/ACCEPT tidak diklik saat observasi).
- Daftar fitur ter-pin dengan kartu showcase miring yang berganti saat scroll (Olivia Perry → Charlotte Moor).
- FAQ accordion latar hitam dengan "+".
- Rectangle showcase kosong: dibangun sebagai rectangle abu-abu kosong berlabel (isinya tidak terlihat saat observasi).
- Spinner melingkar di rectangle abu-abu di bawah hero.

## 9. SUBPAGE
- /pricing, /about, /blog, /contact, /careers — SEMUANYA 404 identik, tanpa redirect; URL akhir tetap URL yang diminta. Judul tab: "404: This page could not be found". H1: "404". H2: "This page could not be found." Halaman putih polos; "404" dan "This page could not be found." di tengah, dipisah garis vertikal. TIDAK ADA header, footer, harga, tombol, atau link yang terlihat — kecuali cookie dialog (teks sama seperti homepage). H1 counts sub-page: 1 masing-masing.

## 10. FOOTER
- Lihat §7. H2 "Make Your Website Happen", tombol "START NOW", "TERMS OF SERVICE", "PRIVACY POLICY", "© Solstice Works 77 SOFTWARE GMBH", "DISCORD", "INSTA", "hello@solsticeworks77.example", "BUILT IN Solstice Works 77".

## 11. ALUR PENGGUNA
- Hero → daftar fitur ter-pin → Animate → Typography → Shaders → Components → Responsive/Domain → Guided → Tutorials → Templates → FAQ → Integrations → Need some help? → CTA → Footer.
- Semua tautan sub-halaman menuju 404 Next.js yang sama.

## 12. YANG BELUM PASTI
- H1 di HTML mentah BERBEDA dari H1 observasi browser: "Freehand website builder for creatives by creatives." — build mengikuti observasi browser ("Design Bespoke Websites").
- Apakah seluruh header fixed — hanya "TRY FREE" yang terverifikasi tetap di atas; logo/"LOGIN" tidak terlihat di view berlatar hitam.
- Apakah rectangle kosong itu iframe, canvas, atau video — tidak bisa dipastikan dari screenshot; 63 elemen <video> ada di HTML mentah (muted, loop; 0 autoplay) tapi TIDAK terlihat sebagai video player di browser; TIDAK dibangun sebagai video.
- Durasi keyframe LightBox (lbFadeIn/lbSlideIn) tidak ada di CSS — hanya nama keyframe yang tercatat.
- 5 kemunculan "loader" di HTML mentah semuanya kode GTM loader (JavaScript), BUKAN loader halaman.
- Isi di balik cookie dialog (menutupi tengah setiap view) dan di dalam rectangle kosong tidak bisa dilihat; teks/media di sana tidak terverifikasi.
- Apakah ada route lain selain 5 URL yang diuji — tidak bisa dicek (hanya top tiap sub-page yang dibaca, tidak ada klik).
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (3V/6B/1X); sel Durasi/Easing terisi: 8.
