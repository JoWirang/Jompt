# SPESIFIKASI REPLIKA — Kestrel Works 59 (#752, Lapa, batch 151)

## 1. IDENTITAS
- Situs: Kestrel Works 59 — https://kestrelworks59.example
- Nomor: #752 (fase 2 Lapa)
- Folder: `lapa/Kestrel Works 59/`
- Judul tab homepage: "Kestrel Works 59 | Design & Marketing Agency New Plymouth & Napier"

## 2. RINGKASAN
Kestrel Works 59 adalah studio desain & marketing dari Taranaki (studio kedua di Napier), Selandia Baru. Homepage: hero "HERE FOR THE DISRUPTION", dialog WARNING tetap yang menutupi halaman saat scroll (TIDAK ditutup), daftar klien, layanan, featured work, tim, musings, CTA "Let's get the — party started!". TIDAK ADA H1 terlihat di homepage. TIDAK ADA harga (pricing di balik form download). TIDAK ADA cookie dialog. /contact redirect ke /contact-us/; /careers live.

## 3. STRUKTUR NAVIGASI
- Header: logo "Kestrel Works 59." kiri atas + tombol hamburger "Open Menu" kanan atas. Menu tertutup; link menu hanya ada di ekstrak halaman ("Home, Portfolio, Services, Facilitation, About, Merch, Blog, Contact") dan tidak terlihat tanpa membuka menu.
- Sticky header: tidak terverifikasi — dialog warning menutupi area header saat scroll, dan setelah reload header tidak terlihat di screenshot atas.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #f4ece6 (krem, 234×), #c03441 (merah, 145×), #31131b (marun gelap, 107×), #85a6d7 (42×), #d89cc6 (20×), #59152c (20×).
- Font (terminal): Aktiv Grotesk (body) + Denton Condensed Light (heading) + CCS Belvare, Marthi-Regular, Kafka Display, roc-grotesk.
- Ukuran teks tersering (terminal): 10vw (3×), 18px. Radius tersering: 2px. Breakpoint: max-width 1800 / 1600 / 1500 / 1400 / 1200 / 1024 / 991.98 / 767.98 / 575.98 / 460 px.
- prefers-reduced-motion: 0 aturan.

## 5. URUTAN SECTION HOMEPAGE
1. Hero: alt gambar "DARE TO DISRUPT", H2 "HERE FOR THE DISRUPTION", teks studio Taranaki/Napier.
2. "OUR CLIENTS" — daftar nama klien.
3. "THIS IS Kestrel Works 59" / "We dare to be" — deskripsi tim kreatif.
4. "OUR SERVICES" — Branding, Websites, Digital Marketing, Videography, Photography, Social Media.
5. "FEATURED WORK" — BARRICADE, CHICKEN BUTCHER, Taranaki Air Ambulance, Coastal, OOH-OH, Gallagher.
6. "OUR TEAM" — "Our disruptive little dream team." + daftar nama.
7. "OUR MUSINGS" — 5 judul artikel + "READ MORE".
8. "Let’s get the — party started!" — link "GET IN TOUCH".

## 6. HARGA & STATISTIK
- TIDAK ADA harga di mana pun. /pricing menampilkan form download panduan harga (tanpa angka).
- TIDAK ADA statistik numerik.

## 7. DETAIL HOMEPAGE
- H1: TIDAK ADA yang terlihat. Heading dimulai dari level 2.
- H2 (persis, urut): "HERE FOR THE DISRUPTION"; "THIS IS Kestrel Works 59"; "We dare to be"; "OUR SERVICES"; "FEATURED WORK"; "OUR TEAM"; "OUR MUSINGS"; "Let’s get the — party started!".
- Hero: alt gambar "DARE TO DISRUPT"; teks "We’re a disruptive design & marketing studio based in Taranaki — with a second studio in Napier." dan "Disruptive design & marketing studio". Tidak ada tombol hero; satu-satunya tombol di area hero adalah "Open Menu" yang tertutup.
- Klien (persis): "Kiwifruit & Wine, Waihanga Contracting, NAKED, Zest, EASY AS, FATHOM, LIFEFUEL, NZ MEAT, TARANAKI AIR AMBULANCE, Taranaki DHB, DIVE SQUAD, EASIER, Kiwifruit & Wine, COASTAL, TUI, OOH-OH, GALLAGHER, PUREA, MCDONALD'S, Z Energy, BARRICADE".
- Layanan: "Branding, Websites, Digital Marketing, Videography, Photography, Social Media". Intro: "From branding and websites to marketing and motion — we build".
- Tim: "Our disruptive little dream team." Nama-nama (pertama yang terdaftar): Shay, Jono, Matt, Kate, Sophie, Sam, Tayla, Zoe, Emily, Josh, Hayley, Grace, Ella, Emma, Mia. Ekstrak halaman mengulang banyak nama; daftar di sini hanya nama-nama berbeda pertama.
- Musings (judul artikel, persis): "WE DON'T JUST TAKE BRIEFS, WE TAKE RISKS"; "DISRUPTIVE DESIGN: A LOVE STORY"; "The Power of Branding: Why Your Logo Matters More Than You Think"; "The Art of Social Media: How to Stand Out in a Crowded Digital Landscape"; "The Future of Web Design: Trends to Watch in 2026".
- Warning dialog (BUKAN dialog cookie; TIDAK ditutup): teks persis "WARNING! THE CONTENT OF THIS WEBSITE MAY CONTAIN SOME MATERIAL THAT COULD CAUSE AN INCONVENIENT TRUTH – SIDE EFFECTS MAY INCLUDE GENUINE MARKETING ADVICE AND BUSINESS DISRUPTION. PROCEED WITH CAUTION." Tombol: "UNDERSTOOD" dan "I WANT MY MUMMY". Dialog tetap di tengah dan menutupi section di bawahnya di setiap langkah scroll. Setelah reload, dialog tidak terlihat di view atas; hero menampilkan gambar (wanita memegang ponsel dengan bibir) di kiri dan area marun gelap di kanan, tanpa teks hero di screenshot itu.
- Loader: TIDAK ADA.
- Video: TIDAK ADA yang terlihat di browser.
- Gambar: 1 gambar tidak tersedia saat scroll (0,0), 952 × 72 px, "loading or decoding failed". Alt hero terlihat menggantikan gambar di beberapa view. Setelah reload, 1 gambar pending (0,0), 952 × 998 px, "loading was incomplete when sampled".
- Footer homepage: TIDAK terlihat — ekstrak berakhir di "Let’s get the — party started! / GET IN TOUCH" dan tidak mencantumkan footer; dialog warning menutupi halaman saat scroll. Footer di build diambil dari ekstrak sub-halaman (lihat §10) dan dicatat di sini.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero | animation fade-up 0.5s forwards ease-out ada di CSS | ease-out | terverifikasi |
| 2 | Header (sticky) | sticky tidak terkonfirmasi penuh (terverifikasi observasi) | tidak tercatat | BELUM terverifikasi |
| 3 | Warning dialog | dialog fixed terlihat di browser, menutupi halaman (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Marquee | animation marquee 70s / 90s / 120s / 240s linear infinite ada di CSS | linear | terverifikasi |
| 5 | Video | 3 <video> di HTML mentah (autoplay, loop, muted, playsinline); tidak terlihat di browser | tidak tercatat | tidak terverifikasi |
| 6 | Gambar gagal load | gambar gagal load / pending di browser (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 7 | Tombol/hover | transition all 0.3s / 0.5s ease ada di CSS | ease | terverifikasi |
| 8 | Menu fullscreen | animation slide-in / slide-out 0.5s ease-in-out ada di CSS | ease-in-out | terverifikasi |
| 9 | Animasi spin (CSS) | animation spin 4.5s linear infinite ada di CSS | linear | terverifikasi |
| 10 | Footer homepage | tidak tercatat | tidak tercatat | BELUM terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Warning dialog fixed di tengah; tombol di build menutup dialog (saat observasi tidak diklik).
- Tombol "Open Menu": menu tidak dibuka saat observasi; di build menampilkan daftar link dari ekstrak halaman.
- Marquee /about: strip "BRAND — WEBSITE DEVELOPMENT — MARKETING — VIDEOGRAPHY" berulang, animasi marquee 90s linear infinite.
- Video: TIDAK dibangun sebagai video (hanya panel berlabel).

## 9. SUBPAGE
- /pricing — redirect ke /pricing/. Title "Pricing Guide | Kestrel Works 59 Design Studio". H1: TIDAK ADA. H2 pertama: "Our Services". Teks: "Not all agencies are created equal, and neither are their pricing models. Our approach is to offer transparent pricing, upfront timelines and tailored solutions that fit your business, so you can plan with confidence." / "We want you to be absolutely clear about what you can expect when you invest in Kestrel Works 59, and how we can help you achieve your goals." Form: "Kestrel Works 59 Pricing Guide", "We wouldn’t invite ourselves into your home, but we will invite ourselves into your inbox.", field "Full Name", "Email", "Business", tombol "DOWNLOAD". Tidak ada harga/angka.
- /about — redirect ke /about/. Title "The Team | Kestrel Works 59 New Plymouth | Disruptive Design Studio". H1: TIDAK ADA. H2 pertama: "OUR PEOPLE". Teks: "A passionate team that genuinely cares about what we do. We go against the grain and push against the current, because that’s where the magic happens." / "We’re a diverse team of creatives, strategists, designers, developers and marketers." Strip marquee merah/merah muda di atas: "BRAND — WEBSITE DEVELOPMENT — MARKETING — VIDEOGRAPHY" (berulang). Foto grup: alt "A group photo of the Kestrel Works 59 team standing against a pink backdrop, wearing dark tops and beige bottoms, showing a modern studio team." Logo dan 1 gambar dilaporkan tidak tersedia di atas halaman.
- /blog — redirect ke /blog/. Title "Blog | Kestrel Works 59 Disruptive Design Studio New Plymouth". H1: TIDAK ADA. H2: TIDAK ADA di atas. Banner merah muda "OUR MUSINGS" huruf krem besar, kepala wanita terlihat; di bawahnya area marun gelap kosong di screenshot, gambar pending (0,0), 1904 × 1026 px. Judul artikel (H4): "WE DON’T JUST TAKE BRIEFS, WE TAKE RISKS", "DISRUPTIVE DESIGN: A LOVE STORY", "The Power of Branding: Why Your Logo Matters More Than You Think", "The Art of Social Media: How to Stand Out in a Crowded Digital Landscape", "The Future of Web Design: Trends to Watch in 2026", "The Ultimate Guide to SEO: How to Rank Higher on Google". Pagination: "1, 2, Next Page »".
- /contact — redirect ke /contact-us/. Title "Contact Kestrel Works 59 | New Plymouth + Napier". H1: "CONTACT". H2: "Please fill the form below to get in touch". H4: "LET US ROCK YOUR SOCKS OFF". Kontak: "06 242 1120", "hello@kestrelworks59.example", "220 Devon Street East, New Plymouth NZ". Strip checker merah muda/merah di bawah view atas.
- /careers — redirect ke /careers/. Title "Careers | Work at Kestrel Works 59 Design Studio New Plymouth". H1: "Careers". H2: TIDAK ADA di atas. H3: "Senior Graphic Designer". Teks: "We’re always looking for thriving creatives to join our team. Below is our current list of jobs – but if you don’t see a position for you, but think you’d be a great asset to our team, please email Shay at hello@kestrelworks59.example with your CV". Intro lowongan: "Hey, creative genius. Stuck on projects that don’t excite you? Or just ready to join the coolest agency in town?" / "Good news – we’re hiring. This is ideally a full-time role, but we’re open to discussing hours for the right person." Tidak ada gaji/angka.

## 10. FOOTER
- Footer homepage TIDAK terlihat (lihat §7). Footer di build diambil dari ekstrak sub-halaman (bukan hasil scroll): blok newsletter "ENTER: YOUR EMAIL EXIT: BRAINWASHED" dengan field "Name" / "Email" dan tombol "Subscribe", plus "Disruptive Design Studio ©", "Head Office 220 Devon Street East New Plymouth, NZ", "06 242 1120", "hello@kestrelworks59.example", "Located in Taranaki, Napier, and Whanganui", "Servicing across NZ and AU". Di /careers ekstrak hanya memuat blok newsletter, tanpa blok alamat/footer — footer careers dibangun demikian.

## 11. ALUR PENGGUNA
- Hero → Clients → This is Kestrel Works 59 → Services → Featured Work → Team → Musings → CTA → Footer.
- /contact → /contact-us/; sub-halaman lain menambah trailing slash; tidak ada 404.

## 12. YANG BELUM PASTI
- H1 "Design & Marketing Agency in New Plymouth & Napier" ADA di HTML mentah dengan class "visually-hidden" (hanya untuk screen reader) — TIDAK terlihat di browser, jadi TIDAK dibangun sebagai H1 terlihat; dicatat di sini.
- 3 <video> di HTML mentah (autoplay, loop, muted, playsinline, termasuk class "header__video-bg" dan "footvideo") TIDAK terlihat di browser; TIDAK dibangun sebagai video, hanya panel berlabel.
- Footer homepage tidak terverifikasi visual (tertutup dialog warning); footer di build dari ekstrak sub-halaman.
- Daftar nama tim di ekstrak mengulang banyak nama; hanya nama berbeda pertama yang dibangun.
- Apakah ada animasi lain di hero — tidak terverifikasi dari screenshot diam.
- H1 counts: 0/0/0/0/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (7V/2B/1X); sel Durasi/Easing terisi: 13.
