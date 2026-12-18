# SPESIFIKASI REPLIKA — Baseline Studio Co (#882, SiteInspire, batch 177)

## 1. IDENTITAS
- Situs: Baseline Studio Co — https://baselinestudioco.example
- Nomor: #882 (fase 2 SiteInspire)
- Folder: `siteinspire/Baseline Studio Co/`
- Judul tab: homepage "Baseline Studio Co. Multidisciplinary Creative Studio."; /pricing, /about, /blog "Page not found - Baseline Studio Co"; /contact "Contact. Drop a line to Baseline Studio Co."; /careers "Careers - Baseline Studio Co".

## 2. RINGKASAN
Baseline Studio Co adalah multidisciplinary creative studio. Homepage H1 "Baseline Studio Co" HANYA di struktur (u-visually-hidden); /pricing, /about, /blog SEMUA 404 identik (H1 "Ooh shit!"); /contact live; /careers live tanpa lowongan terbuka. Cookie banner ADA dan TIDAK PERNAH ditutup. Showreel player 1 video (01:38, tidak playing) = panel. Loader dark navy dengan logo anjing merah + progress ring merah bertahan lewat 8 scroll. Anjing 3D adalah canvas/WebGL, bukan HTML image. TIDAK ada harga (budget ranges adalah opsi form dalam €, bukan harga). Testimoni: hanya nama Jean Claude Van Damme di /careers, teks kutipan TIDAK dibangun.

## 3. STRUKTUR NAVIGASI
- Header: logo "Baseline Studio Co / DEPT." + "Our Showreel" + tombol "Toggle sound" + menu "The Studio", "Our Cases", "Careers", "Our Values", "Contact" (menu dilihat di struktur, tidak diklik).
- Footer: hello@baselinestudioco.example ("We'd love to hear from you"), kota "Chicago .", "Amsterdam .", "Paris .", "Privacy Policy", "Language:" English / Español, sosial "Fb", "Ins", "Dri", "Tw", "We Make Good Shit". TANPA alamat jalan / nomor telepon di footer.

## 4. WARNA & TIPOGRAFI
- Warna (terminal): #fff (×348), #000 (×127), #9194a8, #ff4940 (merah aksen, ×57), #d79a21, #ddbc6f, #00978c, #ff8f1d, #fcb140.
- Font (terminal): Heebo (400/700/500/300/200, file Heebo-Regular/Bold/Medium/Light/Thin.woff2), GT Sectra Display (GTSectraDisplay-Bold.woff2), Gilroy, Avenir / Avenir Next / Helvetica Neue.
- Durasi/easing (terminal, main.css 506.117 byte): loader sprite .7s steps(16) linear infinite; loader slide-in/out .7s cubic-bezier(.895,.03,.685,.22) both; loader content fade .7s cubic-bezier(.165,.84,.44,1); menu panel 1.6s cubic-bezier(.86,0,.07,1); home cases .4s/.6s; pulsing ring 1.6s linear infinite; careers description .3s .4s cubic-bezier(.55,.085,.68,.53) forwards; transisi umum .3s–1s; easing tersering cubic-bezier(.165,.84,.44,1) ×154, lalu (.25,.46,.45,.94) ×77, (.19,1,.22,1) ×54; keyframes: plyr-fade-in, plyr-popup, plyr-progress (library Plyr) + 11 keyframes hash situs (u2e54375a, u4adca01f, u571deb2c, u8edc4e88, ub2cf2481, ub8d47c1d, uba4b19ff, ud40f256c, udefbcafc, uecdad3ae, uf2ba92f5); breakpoint tersering max-width 47.99em / min-width 48em, max-width 50.9275em, max-width 64.365em, min-width 1024px; radius tersering 50%; font-size tersering .6428571429rem, .9285714286rem, 1rem, 3.5714285714rem.
- H1 mentah: 1 (`&lt;h1 class="u-visually-hidden"&gt;Baseline Studio Co&lt;/h1&gt;`); 0 &lt;video&gt;; 1 &lt;iframe&gt; (GTM noscript, tracking — BUKAN konten, lihat §12); 13 &lt;img&gt;; 0 USD.

## 5. URUTAN SECTION HOMEPAGE
1. Header.
2. Hero: H2 "We Make Good Shit" + anjing 3D + intro + "Watch our Showreel".
3. "FEATURED PROJECTS" + 7 proyek.
4. "THIS IS HOW WE DO IT" + H2 + 2 kolom copy + "Discover our values".
5. Footer (kota, email, sosial).

## 6. HARGA & STATISTIK
- TANPA harga di halaman mana pun. Budget ranges di form /contact adalah opsi form, bukan harga: "Less than €10K", "€10K-€25K", "€25K-€50K", "€50K-€100K", "More than €100K" (€ ditulis apa adanya).
- Facts strip /careers (bukan harga): "543", "2K CALORIES", "0 TIMES", "5 TIMES", "3 LANGUAGES", "32 FREAKS &amp; GEEKS", "16 YEARLY PLANES".

## 7. DETAIL HOMEPAGE
- H1: 1 di struktur, "Baseline Studio Co" — structure-only sebagai teks (u-visually-hidden). Secara visual hanya muncul sebagai logo/wordmark image di kiri atas ("Baseline Studio Co / DEPT."). Tidak ada teks H1 yang terlihat di screenshot mana pun.
- H2s (4, wording persis): "We Make Good Shit" (terlihat, serif putih besar di hero; juga alt text sebuah image); "FEATURED PROJECTS" (terlihat di atas daftar proyek); "We're crafting emotional experiences aimed at improving results" (terlihat di section "THIS IS HOW WE DO IT", sebagian tertutup anjing 3D); "Contact us" (ada di struktur; tidak terlihat di screenshot footer — footer yang terlihat menampilkan heading kota, link sosial dan email).
- H3s termasuk heading kota "Chicago .", "Amsterdam .", "Paris ." dan tujuh nama proyek.
- Copy (diringkas): hero "We Make Good Shit" di atas background aurora biru gelap/ungu dengan anjing 3D sculptural raksasa, garis diagonal merah tipis dan daun-daun melayang. Top bar: "Baseline Studio Co / DEPT.", "Our Showreel", hamburger menu. Intro (kanan bawah hero) diringkas: Baseline Studio Co adalah multidisciplinary creative studio di persimpangan art, design dan technology, bertujuan menghadirkan experiences yang membuat orang membicarakannya dan membangun strategic value untuk brands, tech, entertainment, arts dan culture. Lalu "FEATURED PROJECTS", lalu "THIS IS HOW WE DO IT" dengan H2 di atas dan dua kolom body copy (diringkas: firma design dan technology yang bekerja global dari kantor di Belgia dan Chicago, fokus pada high-quality, emotional branding, digital products dan experiences; klien yang disebut termasuk Microsoft, The Museum of Science And Industry Of Chicago, The Kennedy Center of Washington, Dragone dan Quanta Magazine). Link: "Discover our values".
- Proyek (7, dengan tanggal dan kategori): "Tomorrowland" — 2020 - ONGOING, WEB (festival immersive experience); "Navy Pier" — 2018 - TODAY, STRATEGY ("Enchanted Waters" on Chicago and Lake Michigan); "MSI Chicago" — 2015 - TODAY, STRATEGY (Museum of Science and Industry website); "This Was Louise's Phone" — 2016, DESIGN (cyber-bullying education); "KIKK Festival 2018" — 2012 - TODAY, DESIGN (KIKK "Species and Beyond" edition); "The Kennedy Center" — 2017, DESIGN (JFK memorial site); "Royal Opera Of Wallonia" — 2016 - ONGOING, DESIGN (Belgian opera house season). Di scroll yang ter-render, nama proyek muncul sebagai teks outline besar, dengan nama di bawah kursor tampil putih solid (teramati pada "This Was Louise's Phone").
- Video/iframe: 1 showreel player di homepage ("Watch our Showreel" / "Our Showreel"), kontrol "Close showreel", "Play", "00:00", "01:38", "Mute", "Settings", "Enter fullscreen". Durasi 01:38, posisi 00:00, tidak playing — tidak ada yang dimainkan. Ada juga tombol "Toggle sound" di header. Iframe: 0 di struktur halaman mana pun yang dikunjungi (1 &lt;iframe&gt; GTM noscript di HTML mentah adalah tracking, bukan konten).
- Loading: load homepage pertama: loading screen bertahan lewat delapan scroll ~0,7 layar (sekitar 17:52–17:55) — seluruh viewport tetap dark navy dengan hanya logo anjing merah dan progress ring merah. Reload yang diinstruksikan sendiri mencapai deadline dan tidak mengembalikan view sampai tab diobservasi lagi; setelah reload loader restart dari hampir nol. Saat homepage dibuka ulang, halaman render penuh dalam sekitar satu interval observasi. HTML-image counts: view loader homepage (i1–i8, i11, i18): 0 decoded / 0 pending / 0 unavailable. Homepage ter-render: 1 decoded / 0 / 0 (hero sampai "how we do it", view i19–i23), naik ke 3 decoded / 0 / 0 di footer (i24–i25). Anjing 3D adalah canvas/WebGL, bukan HTML image. Halaman 404: 0 decoded / 0 pending / 1 unavailable di tiap view — image 1200 × 730 di sekitar (360, 130) di /pricing dan /about, dan (352, 130) di /blog, dilaporkan "loading or decoding failed". Secara visual ini area hitam besar dengan border dotted/dashed di mana ilustrasi 404 seharusnya ada. /contact: 0 / 0 / 0. /careers: 0 / 0 / 0, termasuk di hero yang ter-render (anjing 3D putih bukan HTML image). Tidak ada pending image di view mana pun. Observasi lain: di /blog halaman 404 tertangkap di tengah transisi, dengan panel gelap masih menutupi ~30% kiri dan heading terpotong ("oh shit!", "....", "...age"); di homepage H2 "We're crafting emotional experiences aimed at improving results" sebagian tersembunyi di balik anjing 3D foreground.
- Animasi/gerakan: loader arc merah progress tumbuh di sekitar logo anjing (arc kecil di atas, lalu hampir penuh, lalu ring merah penuh; restart dari hampir nol setelah reload); page-wipe transition di /blog yang menampilkan konten 404 dari balik panel gelap; anjing 3D berubah pose/sudut saat homepage di-scroll (kepala di kanan atas di hero, menghadap ke depan di section "how we do it", tampak belakang di footer) dengan daun/ranting melayang di sekitarnya; nama proyek featured berubah dari outline ke putih solid di bawah kursor; indikator scroll melingkar kecil di kanan bawah. Hero /careers statis di satu screenshot ter-render yang terlihat. Tidak ada durasi animasi yang diukur dari browser.
- Scrolling: bekerja setelah loader selesai; tidak ada elemen yang mengunci scroll.
- Cookie banner: ADA dan TIDAK PERNAH ditutup (tidak ada yang diklik). Teks persis: "We use functional cookies to make the website work properly and analytical cookies to measure your behavior. We collect data on how you use our website to make our website easier to use. By clicking accept you agree to this. More information? Read our cookie policy." Tombol: "Accept" dan "Deny" (tombol teks merah), plus link "Read our cookie policy". Banner fixed di kiri bawah dan terlihat di setiap screenshot homepage yang ter-render dan di /blog, /contact dan /careers. Catatan: banner tidak ada di struktur halaman di detik-detik pertama load homepage baru dan tidak tercantum di snapshot /pricing dan /about, jadi tampaknya dimuat setelah delay. Banner tidak ditutup di titik mana pun.
- Testimoni: tidak ada di homepage. /careers memuat satu endorsement yang diatribusikan ke Jean Claude Van Damme (nama saja — teksnya tidak dikutip). Tidak ada nama testimoni lain yang terlihat.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Loader dog sprite (red progress ring around the dog logo) | .7s steps(16) linear infinite (terukur di CSS, .site-loader-sprite:after) | linear infinite (terukur di CSS) | terverifikasi |
| 2 | Loader slide-in / slide-out | .7s (terukur di CSS, .site-loader.slide-in / .slide-out) | cubic-bezier(.895,.03,.685,.22) both (terukur di CSS) | terverifikasi |
| 3 | Loader content fade (opacity) | .7s (terukur di CSS, .site-loader-content) | cubic-bezier(.165,.84,.44,1) (terukur di CSS) | terverifikasi |
| 4 | Menu panel slide | 1.6s (terukur di CSS, .site-menu-panel) | cubic-bezier(.86,0,.07,1) (terukur di CSS) | terverifikasi |
| 5 | Home cases headline / line / picture reveal | .4s/.6s (terukur di CSS, .home-cases-scene) | tidak tercatat | terverifikasi |
| 6 | Transisi umum | .3s/.4s/.5s/.6s/.7s/.75s/.8s/1s (terukur di CSS) | cubic-bezier(.165,.84,.44,1) (easing tersering ×154, terukur di CSS) | terverifikasi |
| 7 | Pulsing ring (1.6s linear infinite) | 1.6s linear infinite (terukur di CSS) | linear infinite (terukur di CSS) | terverifikasi |
| 8 | 3D dog pose change saat scroll | terikat posisi scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Page-wipe transition (/blog 404) | tidak tercatat (durasi wipe tidak terverifikasi) | tidak tercatat | terverifikasi |
| 10 | 0 &lt;video&gt; di HTML mentah | 0 &lt;video&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Showreel player dibangun sebagai panel berlabel (bukan video): durasi 01:38, posisi 00:00, tidak playing.
- Cookie banner dibangun sebagai banner fixed kiri bawah dengan teks persis + tombol "Accept"/"Deny" + link "Read our cookie policy" (tidak ditutup).
- Form /contact dibangun sebagai field statis (tidak diisi): Name, Email, What about, Budget (5 opsi), Message, checkbox "Receive the Baseline Studio Co Newsletter", tombol "Send message".
- Endorsement /careers dibangun sebagai panel nama saja + "quote text not verified".
- Tidak ada interaksi lain yang tercatat — script.js hanya penanda.

## 9. SUBPAGE
- /pricing — final URL https://baselinestudioco.example title "Page not found - Baseline Studio Co". 404. H1 "Ooh shit!", subheading "YOU'RE LOST...", link "Back to homepage". Ilustrasi 404 gagal load (1 unavailable) — dibangun sebagai area hitam berpanel border dotted. Identik dengan /about dan /blog.
- /about — final URL https://baselinestudioco.example title "Page not found - Baseline Studio Co". 404, identik dengan /pricing.
- /blog — final URL https://baselinestudioco.example title "Page not found - Baseline Studio Co". 404, identik dengan /pricing. Tertangkap di tengah transisi: panel gelap menutupi ~30% kiri, heading terpotong.
- /contact — final URL https://baselinestudioco.example title "Contact. Drop a line to Baseline Studio Co.". Live. H1 "Contact Us"; "Say hello to the pack"; field Name, Email, What about, Budget, Message; checkbox "Receive the Baseline Studio Co Newsletter"; tombol "Send message". Alamat kantor: "1 S Wacker Dr. Suite 2250 Chicago, IL 60606, USA"; "Generaal Vetterstraat 66, 1059 BW Amsterdam, Netherlands"; "5 rue Moret, 75011 Paris, France". Tidak ada nomor telepon di halaman mana pun.
- /careers — final URL https://baselinestudioco.example title "Careers - Baseline Studio Co". Live. Eyebrow "CAREERS"; H1 "Wanna join the greatest band of misfits around these parts?"; H2 "Now, our famous never-seen-on-tv "Seven Reasons Why Not""; H2 lokasi: "Chicago" ("Midwest is best"), "Netherlands" ("Bikes and Bitterballen"), "Mexico" ("Te gusta la Cerveza?"), "Namur" ("Where it all began"). Ringkasan: tidak ada lowongan terbuka — "We're not hiring right now, but we're always on the lookout for talented people", dengan "Spontaneous application" dan aplikasi ke hello@baselinestudioco.example. Facts strip: "543", "2K CALORIES", "0 TIMES", "5 TIMES", "3 LANGUAGES", "32 FREAKS &amp; GEEKS", "16 YEARLY PLANES". Hero ter-render: background mint pucat dengan anjing 3D putih besar dan ranting/daun; kiri atas "Baseline Studio Co / DEPT.".

## 10. FOOTER
- Semua halaman: hello@baselinestudioco.example ("We'd love to hear from you"), kota "Chicago .", "Amsterdam .", "Paris .", "Privacy Policy", "Language:" English / Español, sosial "Fb", "Ins", "Dri", "Tw", "We Make Good Shit". TANPA alamat jalan / nomor telepon di footer (alamat jalan lengkap hanya di /contact).

## 11. CATATAN TERMINAL
- Homepage 58.237 byte (curl 28 Nov 2026, HTTP 200). CSS 1 file: main.css 506.117 byte, total 506.114 karakter.
- 0 &lt;video&gt;, 1 &lt;iframe&gt; (GTM noscript — tracking, bukan konten), 13 &lt;img&gt;, 1 &lt;h1&gt; (u-visually-hidden), 0 USD di HTML mentah.
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## 12. PERBEDAAN & BATASAN
- Raw vs browser: 0 &lt;video&gt; di HTML mentah, sementara browser menampilkan 1 showreel player (dibangun JS/Plyr) — player dibangun sebagai panel, bukan video. 1 &lt;iframe&gt; mentah adalah GTM noscript (tracking, display none) — TIDAK dibangun sebagai konten.
- Ilustrasi 404 gagal load di browser (1 unavailable) — dibangun sebagai area hitam berpanel.
- Loader homepage bertahan lewat 8 scroll di load pertama; reload me-restart loader dari hampir nol — dicatat di panel, dibangun sebagai konten normal.
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 15.
