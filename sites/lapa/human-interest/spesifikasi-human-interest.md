# SPESIFIKASI REPLIKA — Beacon Labs 90 (#769, Lapa, batch 154)

## 1. IDENTITAS
- Situs: Beacon Labs 90 — https://beaconlabs90.example
- Nomor: #769 (fase 2 Lapa)
- Folder: `lapa/human-interest/`
- Judul tab homepage: "Beacon Labs 90 - Copywriting, Feature Writing, Editing & Communications"

## 2. RINGKASAN
Beacon Labs 90 adalah bisnis copywriting/feature-writing Selandia Baru (Webflow). Layout editorial hitam-putih, tipografi sans besar. Homepage: hero wordmark raksasa di atas foto hitam-putih; About Heather (25+ tahun); Services; Portfolio 9 buku/proyek; Latest; footer hitam. /pricing dan /careers 404. /about memakai judul + copy template generik "Brave - Webflow Ecommerce website template". /blog hanya 1 artikel. TIDAK ADA cookie dialog, video, iframe, harga, atau statistik.

## 3. STRUKTUR NAVIGASI
- Header: "ABOUT", "SERVICES", "PORTFOLIO", "LATEST", "CONTACT"; badge melingkar "LET'S TALK • SAY HELLO •" di kanan atas.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS Webflow): #fff, #3898ec, #ddd, #fafafa, #999, #e6e6e6, #222, #000, #333, #ffdede.
- Font (terminal): Overused-Grotesk (primer), Helvetica Neue / Arial.
- Ukuran teks tersering (terminal): 1.0625rem, 1rem, 1.25rem, 1.125rem, 14px, 1.5rem, 1.75rem. Radius tersering: 3px, 100%, 7rem. Breakpoint: max-width 479/767/991px. prefers-reduced-motion: 0 aturan.

## 5. URUTAN SECTION HOMEPAGE
1. Hero: foto hitam-putih wanita dengan bokeh + wordmark raksasa "Beacon Labs 90"; daftar FEATURE WRITING, COPYWRITING, EDITING, COMMUNICATIONS, PODCASTING.
2. About: potret Heather + copy (25+ tahun) + tombol "READ MORE ABOUT HEATHER" + gambar notebook "NOTES" ("READ ME …").
3. Services: "WRITE WITH INSIGHT FOR IMPACT" + copy + daftar 5 layanan + foto pria dengan kamera.
4. Portfolio: grid 9 buku/proyek + "EXPLORE ALL WORK".
5. Latest: "DISCOVER THE LATEST" + featured "Hernan Cattaneo: Lost in Sound" / "DECEMBER 16, 2025" + "SEE ALL ARTICLES" + 2 judul artikel lain.
6. Footer hitam.

## 6. HARGA & STATISTIK
- TIDAK ADA harga dan TIDAK ADA statistik numerik.
- Satu-satunya angka: "25 years", "©2020—2025", "DECEMBER 16, 2025", nomor telepon "+64 0223993175".

## 7. DETAIL HOMEPAGE
- H1: TIDAK ADA di accessibility tree browser. NAMUN HTML mentah memiliki 1 &lt;h1 class="hero-title"&gt;Human&lt;/h1&gt; dengan &lt;h2 class="hero-title"&gt;Beacon Labs 90&lt;/h2&gt; dalam struktur heading berputar (hero-heading-front/back, duplikat aria-hidden). Build memakai H1 "Human" + H2 "Beacon Labs 90" dari HTML mentah (preseden Juan Mora, batch 148); diskrepansi dicatat di §12 + laporan-beda.
- H2 (persis): "ACCOMPLISHED STORYTELLER, WORDSMITH AND JOURNALIST", "WRITE WITH INSIGHT FOR IMPACT", "SERVICES", "PORTFOLIO", "DISCOVER THE LATEST", "HAVE A PROJECT IN MIND? LET'S TALK". Wordmark footer terpisah sebagai H2 "HUMAN" / "Beacon Labs 90".
- About copy (ringkasan): Heather adalah jurnalis/storyteller berpengalaman 25+ tahun, dulu menulis untuk majalah dan koran, kini bekerja untuk bisnis, organisasi, dan individu.
- Services copy (ringkasan): menulis dengan insight, purpose, dan warmth.
- Portfolio (9, berurutan): "The Colourist", "Woven with Colour", "Art, Nature and Home", "My Life in Food", "The Natural Perfumer's Almanac", "Paddling Through Life", "The Story of the Natural Perfumer", "New Zealand's Great Walks", "The Little Book of Colour".
- Latest: featured "Hernan Cattaneo: Lost in Sound", "DECEMBER 16, 2025"; "The Art of Storytelling in a Digital Age: Why Human Connection Still Matters"; "The Power of Words: How Great Copywriting Transforms Brands".
- Footer: "HAVE A PROJECT IN MIND? LET'S TALK", "INSTAGRAM", "LINKEDIN", "BACK TO TOP", wordmark besar "Beacon Labs 90" terpotong, "by Form Digital".
- Services tampil pinned/sticky selama beberapa langkah scroll sebelum Portfolio masuk.
- Badge melingkar "LET'S TALK • SAY HELLO •" di footer tersusun sebagai teks melingkar bergaya rotasi.
- Gambar: sebagian besar ter-decode. Catatan sementara: di satu langkah scroll homepage 2 gambar dilaporkan tidak tersedia (termasuk gambar "NOTES" 470×709 di (1249, 499)) — gambar itu tetap tampak di screenshot; di /about, /blog, /contact masing-masing 1 gambar pending saat sampling, di /careers 2 pending — gambar tampak termuat di screenshot. TIDAK ADA gambar yang terkonfirmasi gagal permanen.
- Video/iframe: TIDAK ADA. Cookie dialog: TIDAK ADA. Loader/spinner: TIDAK ADA.
- Reload: reload 1x di footer; halaman reload bersih, tetap di posisi footer, konten sama, tanpa dialog/error.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero wordmark (rotasi) | rotasi heading teramati di browser; durasi tidak tercatat | tidak tercatat | terverifikasi |
| 2 | Header | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Services pinned/sticky | section Services pinned/sticky selama beberapa langkah scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Badge footer (teks melingkar) | teks melingkar bergaya rotasi (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 5 | Tombol/hover | transition color .2s linear; background-color .1s; all .3s ada di CSS | linear | terverifikasi |
| 6 | Spin keyframe | animation .8s linear infinite spin ada di CSS | linear | terverifikasi |
| 7 | Video | 0 <video> di HTML mentah | tidak tercatat | tidak terverifikasi |
| 8 | Gambar pending | 1 gambar pending per halaman (/about, /blog, /contact), 2 di /careers; semua tampak termuat di screenshot (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Cookie dialog | 0 "cookie" di HTML mentah; tidak ada dialog cookie teramati di browser | tidak tercatat | BELUM terverifikasi |
| 10 | Loader | 0 elemen loader/spinner di HTML mentah; tidak ada loader teramati di browser | tidak tercatat | BELUM terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Header nav + badge melingkar.
- Hero wordmark berputar (H1 "Human" + H2 "Beacon Labs 90").
- Services pinned/sticky saat scroll.
- Portfolio grid 9 item.
- Latest: featured + 2 judul.
- Footer hitam + badge melingkar.

## 9. SUBPAGE
- /pricing — 404. H1 "PAGE NOT FOUND". Copy: "The page you are looking for doesn't exist or has been moved." Link: "GO TO HOME PAGE ✦". Halaman putih polos, teks hitam di tengah; TIDAK ADA header/footer/harga. Judul tab "Not Found - Brave - Webflow Ecommerce website template".
- /about — live. H1 (DUA): "ABOUT" dan "Beacon Labs 90". H2 "HUMAN" / "Beacon Labs 90" di footer. Layout: "ABOUT" besar kiri atas, foto potret wanita kanan, paragraf pendek di bawah. Paragraf adalah copy template generik (ringkasan): tim mengkhususkan diri "transforming bold ideas into extraordinary digital experiences", memadukan kreativitas, strategi, teknologi, dengan passion desain, inovasi, storytelling — TIDAK menyebut Beacon Labs 90, Heather, copywriting, atau Selandia Baru. TIDAK ADA anggota tim/statistik/tanggal/harga. Footer sama dengan homepage. Judul tab "About - Brave - Webflow Ecommerce website template".
- /blog — live. H1 "LATEST /" + sub-teks "ARTICLES, NEWS, FEATURES," + "(©2020—2025)" + "SCROLL DOWN". H2 "HUMAN" / "Beacon Labs 90" di footer. Hanya 1 artikel: kartu featured "Hernan Cattaneo: Lost in Sound", "DECEMBER 16, 2025", foto DJ/performance. TIDAK ADA daftar artikel/kategori/search/pagination/post lain. Footer sama. Judul tab "Blog - Brave - Webflow Ecommerce website template".
- /contact — live. H1 "LET'S WORK / TOGETHER". H2 "EMAIL US", "HUMAN", "Beacon Labs 90". Hero putih besar + badge melingkar; form dengan field wajib "Name *", "Email *", "Message *" dan tombol "SEND MESSAGE" (disabled, form kosong). Kontak: "EMAIL US" — "hello@beaconlabs90.example"; telepon "+64 0223993175". Small print: "By submitting this form, you agree to our Terms & Conditions and Privacy Policy." Footer sama. Judul tab "Contact - Beacon Labs 90".
- /careers — 404, identik wording/layout dengan /pricing, link "GO TO HOME PAGE" (tanpa ✦). H1 "PAGE NOT FOUND". TIDAK ADA lowongan. Judul tab "Not Found - Brave - Webflow Ecommerce website template".

## 10. FOOTER
- Lihat §7.

## 11. ALUR PENGGUNA
- Hero → About → Services → Portfolio → Latest → footer. /pricing, /careers → 404; /about → template copy; /blog → 1 artikel; /contact → form.

## 12. YANG BELUM PASTI
- Diskrepansi H1 homepage: accessibility tree browser TIDAK menampilkan H1, tetapi HTML mentah memiliki &lt;h1 class="hero-title"&gt;Human&lt;/h1&gt; + &lt;h2 class="hero-title"&gt;Beacon Labs 90&lt;/h2&gt; (struktur rotasi, duplikat aria-hidden). Build memakai H1 "Human" dari HTML mentah (preseden Juan Mora, batch 148).
- Inkonsistensi template: /about, /blog, /pricing, /careers memakai suffix judul "Brave - Webflow Ecommerce website template", homepage dan /contact memakai judul "Beacon Labs 90".
- /about memakai copy template generik, bukan copy Beacon Labs 90.
- 0 <video> di HTML mentah; 0 <iframe>; 0 "loader"; 0 "cookie"; 1 <h1> di HTML mentah ("Human").
- H1 counts: 1/1/2/1/1/1 (index/pricing/about/blog/contact/careers — /about DUA H1).
- §8A counts: 10 baris (6V/3B/1X); sel Durasi/Easing terisi: 9.
