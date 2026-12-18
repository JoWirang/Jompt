# SPESIFIKASI REPLIKA — Ridgeline 54 (#708, Lapa, batch 142)

## 1. IDENTITAS
- Situs: Ridgeline 54 — https://ridgeline54.example
- Nomor: #708 (fase 2 Lapa)
- Folder: `lapa/Ridgeline 54/`
- Judul tab homepage: "Ridgeline 54 Agency"
- Meta description (terminal): "A Creative Design Studio that combines visual storytelling with unique ideas to help companies worldwide establish and grow their brands."

## 2. RINGKASAN
Ridgeline 54 adalah studio branding & web design (Vancouver, Kanada dan Hue, Vietnam; bekerja di seluruh dunia). Homepage krem dengan tipografi pixel warna-warni: intro wordmark "Ridgeline 54" gradien kuning-biru, hero scroll-linked (wordmark terbelah dan berubah warna biru/kuning/merah + pixel block kuning lalu biru), banyak H1 (Website, Branding, Good, Works, Pagoda, Mosaic, Maison Annam, Futures + Fringes), marquee layanan Branding, harga tanpa kode mata uang (Website "STARTING @ 4K", Branding "STARTING @ 1.5K"), karya Pagoda / Mosaic / Maison Annam / Futures + Fringes, section "Why Ridgeline 54?" (stat 472%), footer wordmark raksasa. /pricing live (4 paket $1700–$8000+); /contact live (H1 "Let's talk"); /about, /blog, /careers 404 Framer.

## 3. STRUKTUR NAVIGASI
- TIDAK ada bar header/logo konvensional. Tombol biru "MENU" di kanan atas tetap terlihat di hampir semua viewport homepage saat scroll (sticky secara visual). Tombol ini TIDAK ada selama intro loader dan selama transisi pixel-block full-screen.
- Menu overlay TIDAK dibuka (isinya tidak terverifikasi).
- Footer nav: "Home", "Studio", "Works", "Pricing", "Store", "Career", "Contact"; sosial "X", "Behance", "Instagram".
- /about, /blog, /careers: 404 tanpa header Ridgeline 54 / tombol "MENU" / footer.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS inline Framer): #f6f1eb (krem, 45×), #0443b5 (biru, 32×), #fbb833 (kuning), #1f1f1f, #e6e2dc, #bd0000, #e1223e.
- Font (terminal): "Bagoss Standard-TRIAL" (Medium/Regular), "Be Vietnam Pro", "Geist Mono", "Inter Display", "Inter", "PP Mondwest Regular".
- Ukuran teks tersering (terminal): 24px, 32px, 20px, 16px, 28px, 64px, 100px, 80px, 38px, 56px, 48px, 40px, 270px, 240px. Breakpoint: 810px / 1000px / 1440px / 1920px / 2500px.

## 5. URUTAN SECTION HOMEPAGE
1. Intro/loader: load pertama layar krem pucat kosong, lalu hero. Setelah reload: wordmark "Ridgeline 54" gradien kuning-biru di tengah pada krem, tanpa header, sebelum hero tampil.
2. Hero: wordmark "Ridgeline 54" besar (animasi scroll-linked: terbelah, bergerak, berubah warna — huruf biru, kuning, merah; pixel block kuning lalu biru mengembang di layar); label "BRANDING & WEB DESIGN STUDIO", "VANCOUVER,CANADA" [sic, tanpa spasi setelah koma], "HUE,VIETNAM" [sic], "WORKING WORLDWIDE"; grafik hero warna-warni (teks/posisi berubah antar tampilan: "Dream Bolder", "Get Cute", motif mata, lingkaran multicolor di hitam) — TIDAK terverifikasi apakah video, gambar animasi, atau gambar scroll; tanpa kontrol video.
3. Services: "(01)" H1 "Website" — desain dan development no-code di Framer; "(02)" H1 "Branding" — marquee layanan: "Brand Strategy", "Naming", "Voice Development", "Digital Design", "Brand Identity", "Visual Storytelling", "Campaign", "Packaging" (marquee bergerak dan sebagian terpotong — daftar mungkin tidak lengkap).
4. H2 "You bring the vision. We give it a face, a voice, and a future the world can’t ignore."; tombol "See pricing ↗" (di bawah Website dan di bawah Branding).
5. Harga homepage: Website — "STARTING @ 4K", "3 - 6 weeks delivery"; Branding — "STARTING @ 1.5K", "4 weeks delivery". TIDAK ada kode mata uang.
6. Works: H1 "Good" + label kecil "(seriously)" + H1 "Works" ("Good (seriously) Works"); tombol "Discover our projects ↗".
   - "Pagoda" (H1) — "WEBSITE DESIGN - BRANDING - GRAPHICS"; foto pagoda oranye/merah + mock-up website berisi "HÀ NỘI", "The ultimate Vietnam travel handbook.", "PAGODA".
   - "Mosaic" (H1) — "WEBSITE DESIGN - BRANDING - UX/UI"; area gambar sebagian besar hitam (pending — lihat §7).
   - "Maison Annam" (H1) — "COMMING SOON" [sic, double M]; foto gedung + grid 2 × 2 logonya dalam empat colourway.
   - "Futures + Fringes" (H1) — "COMMING SOON" [sic]; foto gedung beton hitam-putih + mock-up berisi "BRAIN CHAMBER", "IT'S MY FUTURE TORONTO", "ONLOCK", "RISING VR", "BRONZE RADIO", "FHIZOME", plus panel "Research" berjudul "Black Leisure: A Regenerative Cultural Temporality".
7. "Why Ridgeline 54?": H2 "Look" / "10x" / "bigger" (tiga H2 membentuk satu headline "Look 10x bigger"); H2 "Strategic storytelling"; H2 "Transparent pricing"; H2 "Design for conversion" (stat "472% return on investment within just 3 months"); label "ABOUT", "SERVICES", "(03)", "(04)".
8. H2 "Have a seat"; H2 "Ready to build something great?" (fade-in huruf demi huruf).
9. Footer (lihat §10).

## 6. HARGA & STATISTIK
- Homepage: Website "STARTING @ 4K" ("3 - 6 weeks delivery"); Branding "STARTING @ 1.5K" ("4 weeks delivery"). Tanpa kode mata uang — ditulis apa adanya.
- /pricing: "Essential" $1700; "Landing page" $4000; "Start-up" $5000; "Ultimate" $8000 +. Tanpa kode mata uang — ditulis apa adanya.
- Stat: "472% return on investment within just 3 months" (blok "Design for conversion").

## 7. DETAIL HOMEPAGE
- Custom cursor: kotak hitam kecil dengan sudut kuning terlihat di posisi pointer di banyak screenshot, menggantikan kursor panah biasa di frame-frame itu.
- Paragraf panjang (ringkasan laporan, BUKAN verbatim): About — studio kecil dengan ambisi besar, membuat karya untuk perusahaan di seluruh dunia, bertujuan membuat brand tampak siap menjadi hal besar berikutnya. Website — situs dibangun cepat, responsif, mudah dikelola. Branding — kesan pertama yang memorable dan mencerminkan kualitas serta ambisi perusahaan. "Why Ridgeline 54?" — tampil mapan dan kredibel sejak hari pertama; cerita khas yang tidak bisa ditiru kompetitor; harga paket tetap dan transparan tanpa biaya tersembunyi; desain yang bertujuan mengubah pengunjung menjadi pelanggan (stat 472%).
- Yang gagal load: area gambar "Mosaic" sebagian besar hitam di screenshot, browser melaporkan 1–2 gambar pending (1872 × 1492) di beberapa posisi scroll; masih hitam/pending setelah menunggu 3 detik. Di section "Why Ridgeline 54?", beberapa gambar strip tipis (1840 × 197) juga dilaporkan pending, menyisakan pita hitam/merah kosong. TIDAK ada kegagalan lain; homepage tidak redirect.
- Cookie dialog: TIDAK ADA di halaman mana pun. Video player / kontrol play: TIDAK ADA di halaman mana pun.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Intro/loader (wordmark gradien) | 0 "loader" di HTML mentah; intro wordmark teramati di browser; durasi tidak tercatat di CSS | tidak tercatat | BELUM terverifikasi |
| 2 | Hero wordmark scroll-linked (terbelah, berubah warna) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Transisi pixel-block (biru/krem, full-screen) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 4 | Headline fade-in huruf demi huruf | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 5 | Marquee layanan (Branding) | tidak tercatat; 0 keyframe di CSS | tidak tercatat | BELUM terverifikasi |
| 6 | Grafik hero ("Dream Bolder" / "Get Cute" / mata) | 9 <video> di HTML mentah; bukan video terverifikasi di browser; durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 7 | Tombol "MENU" (sticky) | MENU button sticky (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 8 | Custom cursor (kotak hitam, sudut kuning) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 9 | Gambar Mosaic pending/hitam | gambar Mosaic pending (1872 × 1492) teramati di browser | tidak tercatat | BELUM terverifikasi |
| 10 | Cookie dialog | 0 "cookie" di HTML mentah; tidak ada dialog teramati di browser | tidak tercatat | BELUM terverifikasi |
| 11 | Footer | tidak tercatat | tidak tercatat | BELUM terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Intro wordmark gradien kuning-biru di krem (setelah reload).
- Hero scroll-linked: wordmark terbelah/bergerak/berubah warna + pixel block mengembang.
- Transisi pixel-block full-screen (biru/krem) antar section.
- Fade-in huruf demi huruf pada headline utama dan "Ready to build something great?".
- Marquee layanan horizontal di section Branding.
- Grafik hero warna-warni (bukan video terverifikasi — panel berlabel).
- Custom cursor kotak hitam + sudut kuning.
- Tombol "MENU" biru kanan atas (sticky; hilang saat intro/transisi).
- Gambar "Mosaic" pending/hitam (panel berlabel + catatan).

## 9. SUBPAGE
- /pricing: H1 "Pricing" (huruf pixel putih di biru), label kecil "(04)". TIDAK ada H2 di atas. Empat kartu paket (H4): "BRANDING" / "Essential" $1700; "WEBSITE" / "Landing page" $4000; "WEBSITE" / "BRANDING" / "Start-up" $5000; "WEBSITE" / "BRANDING" / "Ultimate" $8000 +. Fitur awal tiap kartu: Essential "Logo suite", "Brand colors"; Landing page "1-3 pages", "Custom illustrations"; Start-up "Brand identity", "5-page website"; Ultimate "Brand identity", "Multi-page website". Tombol "MENU" putih kanan atas; grafik pixel-step biru memisahkan heading dan kartu. Harga berada di kaki kartu (di bawah tepi viewport pertama; dicatat dari page text tanpa scroll). TIDAK ada cookie dialog; TIDAK ada loader/animasi di atas selain grafik pixel-step statis; TIDAK ada video. Footer dan konten bawah TIDAK teramati (tidak di-scroll).
- /about: 404 Framer. Judul tab "Page Not Found | Framer". H1 "Page not found"; "This page doesn’t exist or has moved."; link "Back to home". Logo Framer hitam kecil di tengah atas, halaman putih polos. TIDAK ada header Ridgeline 54, tombol "MENU", footer, cookie dialog, loader, atau video.
- /blog: 404 Framer, identik dengan /about.
- /contact: H1 "Let's talk" (huruf pixel biru di krem). TIDAK ada H2 di atas. Grafik pixel abstrak biru besar di atas (bentuknya tidak terbaca sebagai teks). Tombol "MENU" (kanan atas, biru); "SOCIALS" dengan "X", "Behance", "Instagram" di kiri; tiga baris bernomor: "(01) Email us >", "(02) Send us a message >", "(03) Book a call >". TIDAK ada alamat email di atas. TIDAK ada harga di atas; TIDAK ada cookie dialog; TIDAK ada loader/animasi di atas; TIDAK ada video. Form/footer di bawah TIDAK teramati (tidak di-scroll).
- /careers: 404 Framer, identik dengan /about dan /blog.

## 10. FOOTER
- Wordmark "Ridgeline 54" sangat besar; teks vertikal "DESIGN BY Ridgeline 54"; "SOCIALS" ("X", "Behance", "Instagram"); "EMAIL" ("hello@ridgeline54.example"); grid navigasi "Home", "Studio", "Works", "Pricing", "Store", "Career", "Contact". Di screenshot footer terakhir, sel "Studio" tampak terisi biru dengan teks putih sementara yang lain krem, dengan pointer di tepi atasnya — TIDAK terverifikasi apakah itu hover atau active state (tidak dibangun sebagai active).

## 11. ALUR PENGGUNA
- Intro → hero scroll-linked → services (Website/Branding + marquee) → harga teaser → Works (4 proyek) → Why Ridgeline 54? → "Have a seat" → "Ready to build something great?" → footer.
- "See pricing ↗" → /pricing; /about, /blog, /careers → 404 Framer; /contact → halaman kontak.

## 12. YANG BELUM PASTI
- Apakah grafik hero adalah video — TIDAK terverifikasi (tanpa kontrol); 9 elemen <video> ada di HTML mentah tetapi TIDAK dibangun sebagai video.
- Isi menu overlay "MENU" — tidak dibuka, tidak terverifikasi.
- Bagian bawah /pricing dan /contact — tidak di-scroll, tidak teramati.
- Daftar marquee Branding mungkin tidak lengkap (sebagian terpotong saat bergerak).
- Sel footer "Studio" biru — tidak terverifikasi hover vs active.
- Harga tanpa kode mata uang — ditulis apa adanya (angka + "$" di /pricing, "@ 4K" / "@ 1.5K" di homepage).
- "COMMING SOON" dieja dengan double M di situs — ditulis apa adanya.
- "VANCOUVER,CANADA" dan "HUE,VIETNAM" tanpa spasi setelah koma — ditulis apa adanya.
- Tidak ada nilai durasi/easing di CSS (Framer JS-driven; 0 keyframe, 0 transition di CSS inline) — §8A hanya terisi dari temuan terminal negatif + observasi.
- H1 counts: 8/1/1/1/1/1 (index/pricing/about/blog/contact/careers — about/blog/careers 404 masing-masing punya H1 "Page not found").
- §8A counts: 11 baris (1V/9B/1X); sel Durasi/Easing terisi: 6.
