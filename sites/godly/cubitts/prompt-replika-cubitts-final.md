# PROMPT FINAL — REPLIKA 1:1 Kanso Objects East (kansoobjectseast.example)
# URL: https://kansoobjectseast.example
# JENIS SITUS: E-commerce (kacamata / spectacles & sunglasses, Shopify)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch) | Fase 0: 22 Nov 2026, 21:20–21:31 WIB (browser)
# Catatan: TIDAK ADA nilai hex atau nama font yang dipublikasikan di live site dan tidak ada
# analisis pihak ketiga yang dikutip — spesifikasi tidak memuat satu pun hex/nama font; nilai
# hex di CSS replika adalah PERKIRAAN VISUAL semata, bukan nilai stylesheet.
# Harga/stok = SNAPSHOT 22 Nov 2026, bukan nilai live.
# Spesifikasi lengkap: replika-cubitts-spesifikasi.md. Laporan perbedaan:
# replika-cubitts-laporan-beda.md. Replika hasil build:
# Kanso Objects East/index.html (+ shop-all.html, product-herbrand.html, journal.html).
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
Kanso Objects East (https://kansoobjectseast.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks,
angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah,
atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "Your eyes are magnificent; dress them accordingly." tetap
  begitu. "Hardwick is a sma..." tetap TERPOTONG seperti tercatat — jangan dilengkapi.
  "Made from the highest quality materials include Mazzuchelli and Takiron acetate"
  tetap memakai "include" — jangan "diperbaiki" menjadi "including".
- JANGAN PERBAIKI TYPO/EJAAN ASLI. "include" di atas adalah contohnya.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "99.7% pure titanium, weigh five grams" jangan
  diubah. "0.7mm thick" jangan diubah. "£175" jangan jadi "£170". "89 post" dan
  "1 dari 5" jangan diubah. Harga adalah snapshot 22 Nov 2026, bukan nilai live.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah baris harga
  "from £175" di bawah kartu Editions dan JANGAN tambah shop-by-shape product strip
  di dekat atas halaman — situs asli TIDAK punya harga di homepage, meskipun audit
  format lama merekomendasikannya. JANGAN tambah form newsletter yang berfungsi —
  situs asli hanya menampilkan teks "Join our newsletter". JANGAN tambah keranjang/
  checkout yang berfungsi.
- JANGAN UBAH MODEL INTERAKSI. "Read more" di section History aslinya blok yang bisa
  diperluas — bangun sebagai expandable, bukan teks statis. The Speculator aslinya
  tool try-on yang antarmukanya TIDAK teramati — bangun hanya blok teks + tombol
  "Try now"; JANGAN bangun frame-shape switcher oval/square (itu karangan format
  lama, bukan perilaku teramati). Pagination Journal aslinya "1 dari 5" — jangan
  dibuat infinite scroll.
- JANGAN UBAH ARSITEKTUR HALAMAN. Multi-page tetap multi-page: homepage + Shop All +
  satu halaman produk + Journal; jangan jadikan satu halaman panjang, jangan tambah
  halaman yang isinya tidak tercatat.
- JANGAN PINDAH ELEMEN. Harga Bespoke Frames £675 tercatat dari halaman produk —
  jangan dipindah ke section Bespoke di homepage. Fit note Stoella tercatat sebagai
  contoh pola halaman produk — jangan diklaim sebagai milik produk tertentu tanpa
  verifikasi.
- JANGAN UBAH BERAT FONT. Berat font tidak tercatat — pakai berat normal/medium yang
  tenang; jangan dibuat extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Tidak ada animasi transien yang terverifikasi di
  situs ini — jangan karang animasi fade/slide-in/crossfade/hover-lift sebagai perilaku
  situs asli.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Foto produk/workshop dan video craft/process
  berhak cipta — pakai stand-in (blok warna + label deskriptif) dan catat sebagai
  perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

# SPESIFIKASI (ringkas — versi lengkap: replika-cubitts-spesifikasi.md)

## Identitas & peta situs
- Kanso Objects East — https://kansoobjectseast.example — E-commerce kacamata (Shopify), didirikan di King's
  Cross, London, 2013. ZEISS precision lenses sebagai standar.
- Multi-page. Header: Shop, Discover, Visit; search, Account, Basket. Shop →
  /collections/shop-all; Discover → /blogs/journal. Footer 3 kolom: Help (Help Centre,
  Contact us, Shipping, Returns, Instagram, The Newsletter), Company (About, Journal,
  Stores, Eye exams, Press, Wholesale, Careers), Shop (Spectacles, Sunglasses, Clip-on
  sunglasses, Services, Accessories, Bespoke, Our frames, Our lenses); newsletter
  "Join our newsletter"; pemilih locale ~80 negara (Indonesia ditampilkan sebagai GBP £).
- Dibangun: homepage, Shop All, satu halaman produk (Herbrand £175), Journal.

## Warna & tipografi (dideskripsikan — TIDAK ADA hex/nama font yang dipublikasikan)
- Latar off-white / warm paper; teks near-black; warna produk tortoiseshell browns,
  caramel, beechwood, dark turtle acetate, silver/gold titanium. Warna datang dari
  fotografi, bukan UI chrome; aksen UI minimal.
- Headline besar, tenang, sentence-case; body copy literate, witty, long-form.
  TIDAK ADA nama font yang dipublikasikan — pakai serif editorial klasik untuk heading
  dan sans bersih untuk body/UI sebagai pendekatan deskriptif.

## Layout
- Homepage editorial panjang, satu kolom, blok gambar + teks long-form bergantian,
  white space generous, nuansa museum-catalogue. TIDAK ADA harga di homepage.

## Homepage (atas ke bawah)
1. Header/nav. 2. Hero "Digby and Hardwick" — "The W bridge returns in titanium.
   Digby is a small oval that sits low on the face. Hardwick is a sma..." (TERPOTONG —
   jangan dilengkapi). 3. "Between Lines" — "The W bridge returns in titanium. Digby is
   a small oval that sits low on the face. Hardwick is a small square with softened
   corners. Both are made by hand in Sabae, Japan, in around fifty stages. They're
   99.7% pure titanium, weigh five grams." + "Every frame in Between Lines starts as a
   flat sheet of titanium, 0.7mm thick. The collection takes its lead from Isamu
   Noguchi's folded steel tables, which were cut, pierced and folded from a single
   sheet." 4. Brand promise — "Your eyes are magnificent; dress them accordingly.
   Spectacles made for advanced vision and better living, from Extra Small to Extra
   Large. Including ZEISS precision lenses, as standard." 5. Accessories — "Tools to
   keep your frame in fine fettle. Including clip-on sunglasses for the sun's fickle
   glow, the ultra-lightweight Kanso Objects East aluminium case, the compact vegetable tan leather
   'REDUX case', and cleaning cloths featuring work by artists including David Shrigley,
   Tracey Emin, and Grayson Perry." 6. Sunglasses — "Some see the world in black and
   white - you, however, demand a broader spectrum. Kanso Objects East sunglasses feature ZEISS
   lenses in a range of tinted colours, featuring full UV protection, with and without
   prescription." 7. The Speculator — "The Speculator brings the fitting room to you.
   Try on Kanso Objects East frames on your own face, explore different shapes and proportions, and
   see how the smallest change can alter your whole expression. There's no hurry and no
   limit - try one, then another, then go back to the first. Finding the right
   spectacles is a matter of looking closely." + tombol "Try now". 8. Workshops — "Two
   UK workshops, three hundred miles apart. Frames handmade at the Yard. The Sunglasses
   Sling, cut and sewn at WAWWA's own factory, Phoenix Mill, in Manchester."
   9. "Introducing Athlone" — "Steeped in the glamour and bravado of the Mediterranean
   jet set, Athlone reinterprets a distinctive mid-century silhouette. Its generous
   proportions are punctuated by bent lugs." 10. "WAWWA Solaris" (nama saja — copy tidak
   tercatat). 11. "Our stores" (nama saja — copy tidak tercatat). 12. Bespoke (nama saja
   — copy homepage tidak tercatat). 13. "Editions" — 11 kartu: Rimless ("Almost nothing,
   carefully engineered."), Acetate, Titanium ("Five times lighter than acetate, and
   built to endure."), A Golden Age Edition, A New Tomorrow Edition, Chrome Waves
   Edition, Chamfer Edition, Raw Edge Edition, Featherweight Edition ("Spectacles
   reduced to their essentials. Just 8 grams"), Ivy League Edition, Popism Edition
   ("More colour. More shape. More spectacle."). 14. Brand story — "We were founded in
   King's Cross, London, in 2013. We make frames with a respect for the city's long
   history of spectacle making, using fine materials, precise engineering and details
   designed to be noticed slowly. We believe good spectacles should feel considered in
   every sense: useful, beautiful and built for a long life." 15. Materials — "A pair of
   spectacles should accentuate the beauty of human form, not conceal it. Made from the
   highest quality materials include Mazzuchelli and Takiron acetate, pure titanium, and
   custom OBE hardware." 16. Artist cloths — "Our spectacle cleaning cloths are
   pocket-sized artworks, created in collaboration with a new artist every six months.
   Designed to delight the eye as much as clean it — a canvas of care as much as
   function, with all proceeds donated to charity." 17. Workshop services — "The Kanso Objects East
   workshop is designed to welcome spectacles and sunglasses that have seen a lot of
   life and make them feel young again. Discover a range of services to help your
   well-loved frame last a lifetime." 18. History — heading "London and a history of
   spectacle making" + "Read more" (expandable) + "London is a city steeped in the
   history of spectacle design. From the earliest pair of spectacles ever discovered —
   the 15th century 'Trig Lane' bone spectacles — to Kanso Objects East' 'Frame for London',
   composed of detritus gathered 'mudlarking' along the river Thames." 19. Footer.

## Shop All (/collections/shop-all)
- H1 "Shop" + intro "Browse our collection of spectacles, sunglasses, services, and
  glasses accoutrements." Bestsellers: Herbrand £175, Judd £175, Jim Moir cloth £10,
  Panton £175 (daftar terpotong seperti tercatat). Section lain (nama saja): Spectacles,
  Sunglasses, New in, Bespoke frames, Titanium frames, Statement styles.

## Halaman produk (Herbrand £175)
- Herbrand £175 "with ZEISS prescription lenses". Benefit strip: "ZEISS ClearView
  Lenses, with DuraVision® coatings and UV protection", "Free shipping and returns on
  all frames", "2-year frame and lens warranty", "Available in 3 sizes". Fit note:
  "Stoella has a medium head and a medium nose. She wears a Medium in Caramel."
  Video craft/process film sebagai stand-in. Harga lain tercatat (snapshot): Wheeler
  £275, Barlow £275, Prasutagus £175, Bespoke Frames £675, clip-ons £100, frame rehab
  £35, lens replacement £125.

## Journal (/blogs/journal)
- H1 "Journal" + intro "Peripheral vision happens away from the centre of your gaze.
  Outside the 'point of fixation' as optometrists would have it. The fuzzy edges.
  Discover how far these fuzzy edges stretch in The Spectacle. Interviews with curious
  folk, design and architecture that inspires and bespoke spectacle design." 89 post.
  Tag: #Articles #Collaboration #History #Inspiration #Interviews. Pagination 1 dari 5.
  Judul tiap post tidak tercatat — hanya penanda.

## Yang tidak ada
- Tidak ada harga di homepage; tidak ada tombol CTA di hero; ADA newsletter popup
  (bottom sheet, muncul tertunda ~5–11 detik, ditutup Close — terverifikasi live 23 Nov 2026);
  tidak ada popup/modal/banner cookie lain; tidak ada form newsletter atau keranjang/checkout yang berfungsi;
  tidak ada toggle gelap/terang; tidak ada video/audio/peta/3D di homepage; tidak ada
  testimonial/quote; tidak ada pemilih bahasa di header.


### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 6 gerakan. Belum teramati: 11 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Fade/slide-in lembut tiap blok editorial saat scroll | scroll | Blok editorial memudar/menggeser masuk saat scroll | tidak tercatat | BELUM TERAMATI — observasi live 23 Nov 2026: scroll reveal tidak tertangkap; section muncul sudah utuh (sumber klaim: catatan Tole / generation prompt lama, bukan fakta) |
| 2 | Hero statis (bukan crossfade) — foto close-up wajah berkacamata | load / auto | Foto yang sama tampil selama 11 detik; tidak ada elemen video di halaman; tidak ada auto-rotation antara dua heading hero (Digby and Hardwick / Between Lines) | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) — crossfade pelan yang diklaim catatan Tole DIBANTAH |
| 3 | Hover lift + zoom halus kartu Edition dan gambar produk | hover | Kartu Edition dan gambar produk terangkat dan membesar halus saat hover | tidak tercatat | TIDAK DAPAT DIVERIFIKASI terhadap homepage live saat ini — section "Editions" TIDAK ADA di homepage live 23 Nov 2026 (lihat §12); hover produk juga BELUM TERAMATI — browser menolak hover sebagai "covered", gambar masih placeholder abu (perlu Chrome Jo) |
| 4 | "Read more" expandable blok history | klik | Blok history bisa diperluas dengan "Read more" | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | Smooth anchor scrolling | klik | Klik anchor menggulir halaman dengan halus | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | Speculator frame-shape switcher (oval/square) ganti frame unggulan | klik | Kartu Speculator dengan switcher bentuk frame (oval/square) yang menukar frame unggulan | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 7 | Carousel produk homepage geser | klik | Carousel produk disebutkan Fase 0; isi dan perilaku tidak tercatat rinci | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 8 | Video craft/process di halaman produk | auto | Video craft/process ada di halaman produk (stand-in); isi tidak tercatat | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 9 | Toggle gelap/terang | klik | Tidak ada toggle gelap/terang; tema terang | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 10 | Elemen video/audio/peta/3D di homepage | auto | Tidak ada video/audio/peta/3D di homepage | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset; dikuatkan observasi live 23 Nov 2026: tidak ada elemen video) |
| 11 | Loader/preloader | load | Tidak diketahui apakah ada loader saat halaman dimuat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang homepage dan amati frame pertama |
| 12 | Perilaku header saat scroll | scroll | Tidak diketahui apakah header fixed, menyusut, atau hilang saat scroll | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll homepage dan amati header |
| 13 | Antarmuka The Speculator | klik | Antarmuka The Speculator (virtual try-on) tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka The Speculator, catat interaksi dan perilakunya |
| 14 | Newsletter bottom sheet muncul tertunda | load (tertunda) | Bottom sheet "Join our newsletter — 10% off your first order…" tidak ada saat load, ada pada ~11 detik; klik Close (X) menghilangkannya | Muncul antara ~5–11 detik; penutupan selesai di screenshot sesudah klik; easing tidak tercatat | Terverifikasi (observasi live 23 Nov 2026; entry slide tidak tertangkap) |
| 15 | Announcement ticker | load (auto, diduga) | Dua pesan ("Frames in extra small to extra large. Goldilocks would have a lovely time." / "9.5 out of 10 people would recommend Kanso Objects East. We're working on the other 0.5.") masing-masing diduplikasi 2× (markup ticker); posisi teks terlihat tidak berubah dalam pengecekan 5 dan 11 detik | tidak tercatat | BELUM TERAMATI — gerakan kontinu tidak terkonfirmasi |
| 16 | Hover kartu produk (zoom/swap/overlay) | hover | Hover pada gambar frame Romilly (£175, Madder) | tidak tercatat | BELUM TERAMATI — browser menolak hover dua kali sebagai "covered", gambar masih placeholder abu; perlu Chrome Jo |
| 17 | Pop-in gambar produk saat decoded | load / scroll | Gambar produk pertama render sebagai placeholder abu, lalu pop in saat termuat; section lain muncul sudah utuh, tanpa fade/slide tertangkap | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026 — pop-in saat load saja) |

## Yang belum pasti (jangan dikarang — lihat replika-cubitts-spesifikasi.md §12)
- Sisa kalimat "Hardwick is a sma..."; copy WAWWA Solaris / Our stores / Bespoke;
  copy 7 kartu Editions; judul/isi ke-89 post Journal; isi 6 section Shop All;
  galeri/varian/stok/deskripsi/review produk; bentuk logo; tujuan tautan "Visit";
  antarmuka The Speculator; carousel produk homepage; produk pemilik fit note Stoella;
  urutan relatif section Fase 0-only vs Editions; loader; layout tablet/mobile;
  KONFLIK Editions/Journal (observasi live 23 Nov 2026): TIDAK ADA heading 'Editions' atau 'Journal' di homepage live saat ini — baris §8A no. 3 tidak dapat diverifikasi; lihat §12 spesifikasi.
  semua hex dan nama font.
