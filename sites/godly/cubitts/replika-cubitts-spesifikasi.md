# SPESIFIKASI REPLIKA — Kanso Objects East (kansoobjectseast.example)
# URL: https://kansoobjectseast.example
# JENIS SITUS: E-commerce (kacamata / spectacles & sunglasses, Shopify)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site). Fase 0: 22 Nov 2026, 21:20–21:31 WIB (browser)
# Catatan: TIDAK ADA nilai hex atau nama font yang dipublikasikan di live site (teks yang di-fetch
# 22 Nov 2026 tidak memuatnya) dan TIDAK ADA analisis pihak ketiga yang dikutip di kedua sumber.
# Karena itu spesifikasi ini TIDAK memuat satu pun nilai hex atau nama font — warna dan tipografi
# hanya dideskripsikan. Nilai hex apa pun yang muncul di CSS replika adalah PERKIRAAN VISUAL
# semata, bukan nilai dari stylesheet situs asli, dan dicatat sebagai perbedaan di laporan verifikasi.
# Sumber: ~/workspace/handoff-tole-98-sites/godly/26-cubitts/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/godly-fase-0-batch3-2026-11-22.md section 5 (Fase 0).
# Harga/stok = SNAPSHOT 22 Nov 2026, bukan nilai live.

---

## 1. IDENTITAS
- Nama situs: Kanso Objects East
- URL: https://kansoobjectseast.example
- JENIS SITUS: E-commerce — toko kacamata (spectacles & sunglasses). Shopify storefront (file cdn.shop teramati di live fetch).
- Didirikan di King's Cross, London, pada 2013. ZEISS precision lenses sebagai standar.
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:31 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch live site (bukan screenshot visual); Fase 0 dari pembukaan homepage dan halaman anak di browser.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman.
- Homepage: https://kansoobjectseast.example
- Nav header (terverifikasi di Fase 0, browser): Shop, Discover, Visit; search, Account, Basket.
  - Shop mengarah ke /collections/shop-all.
  - Discover mengarah ke /blogs/journal (Journal).
  - Tujuan tautan "Visit" TIDAK tercatat — lihat section 12.
  - Tautan "Account" ada di header; tidak dibuka/dimasuki saat observasi. Tidak ada halaman login yang teramati.
- Footer (tiga kolom, terverifikasi di Fase 0):
  - "Help": Help Centre, Contact us, Shipping, Returns, Instagram, The Newsletter.
  - "Company": About, Journal, Stores, Eye exams, Press, Wholesale, Careers.
  - "Shop": Spectacles, Sunglasses, Clip-on sunglasses, Services, Accessories, Bespoke, Our frames, Our lenses.
  - Newsletter: "Join our newsletter".
  - Pemilih locale dengan ~80 negara; Indonesia ditampilkan sebagai GBP £.
  - URL tiap tautan footer TIDAK tercatat — lihat section 12.
- Halaman anak yang teramati:
  - /collections/shop-all — H1 "Shop" (lihat section 7.15).
  - /blogs/journal — H1 "Journal" (lihat section 7.17).
  - Halaman produk (nama produk + harga tercatat, lihat section 7.16) — URL tiap produk TIDAK tercatat.
- Urutan replikasi (per Fase 0): homepage, Shop All, satu halaman produk, Journal. Pada pass ini yang dibangun: homepage (index.html), Shop All (shop-all.html), satu halaman produk (product-herbrand.html — Herbrand £175, item pertama Bestsellers Shop All), Journal (journal.html).
- Sifat konten: editorial STATIS + commerce live (harga/stok). Tidak ada video, audio, peta, atau 3D yang teramati di homepage (video embed ada di halaman produk — lihat section 7.16). Bahasa: Inggris saja seperti yang teramati. Tema: terang; tidak ada toggle gelap/terang. Tidak ada halaman di balik login/paywall yang teramati (tautan Account tidak dibuka).

## 3. PALET WARNA (dideskripsikan saja — TIDAK ADA hex yang dipublikasikan)
- Latar: off-white / warm paper (kertas hangat), dominan di seluruh situs.
- Teks: near-black (hampir hitam).
- Warna produk: warm tortoiseshell browns, caramel, beechwood, dark turtle acetate; silver dan gold untuk finishing titanium.
- Warna datang terutama dari fotografi produk (acetate frames, lens tints), BUKAN dari UI chrome. Aksen warna UI minimal — situs membiarkan frame yang membawa warna.
- TIDAK ADA nilai hex yang dipublikasikan di live site dan tidak ada analisis pihak ketiga yang dikutip — jangan karang nilai hex. Nilai hex di CSS replika adalah perkiraan visual dan ditandai sebagai perbedaan di laporan verifikasi.

## 4. TIPOGRAFI
- Suara editorial yang refined: headline besar, tenang, sentence-case, dengan line length yang generous; body copy literate, witty, long-form.
- TIDAK ADA nama font yang dipublikasikan di live site — jangan karang nama font. Replika memakai serif editorial klasik untuk heading dan sans yang bersih dan mudah dibaca untuk body/UI, sebagai pendekatan deskriptif (bukan klaim font asli).
- Berat font: TIDAK tercatat — jangan asumsikan extra-bold atau light; pakai berat normal/medium yang tenang.
- Radius sudut: tidak tercatat. Bayangan: tidak tercatat. Divider: tidak tercatat — jangan tambah dekorasi yang tidak teramati.

## 5. LAYOUT UMUM
- Homepage editorial panjang (long editorial scroll), satu kolom, dengan blok gambar + teks long-form yang bergantian dan white space yang generous. Nuansa museum-catalogue, bukan hard-sell shop.
- Section demi section, satu ide per blok; gambar besar (portrait/landscape) fotografi frame, makers, dan workshops; dokumenter (workshops, Sabae di Jepang, Manchester mill) bercampur product shot bersih.
- Homepage sengaja text-heavy untuk sebuah e-commerce; TIDAK ADA harga di homepage (lihat section 11).
- Lebar maksimum container, padding sisi, dan jarak antar-section TIDAK tercatat — lihat section 12.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — SINTESIS dari kedua sumber; urutan bagian yang hanya ada di satu sumber dicatat di section 12:
1. Header / nav (Shop, Discover, Visit; search, Account, Basket)
2. Hero — "Digby and Hardwick" (hanya Fase 0; teks TERPOTONG — lihat section 7.2)
3. Collection feature — "Between Lines" (lihat section 7.3)
4. Brand promise — "Your eyes are magnificent; dress them accordingly." (lihat section 7.4)
5. Accessories (lihat section 7.5)
6. Sunglasses (lihat section 7.6)
7. The Speculator — virtual try-on, "Try now" (lihat section 7.7)
8. Workshops (lihat section 7.8)
9. Collection feature — "Introducing Athlone" (lihat section 7.9)
10. "WAWWA Solaris" (hanya Fase 0; copy TIDAK tercatat — lihat section 7.10)
11. "Our stores" (hanya Fase 0; copy TIDAK tercatat — lihat section 7.11)
12. Bespoke (hanya Fase 0; copy TIDAK tercatat — lihat section 7.12)
13. Editions index — heading "Editions", 11 kartu (lihat section 7.13)
14. Brand story — didirikan 2013 (lihat section 7.14)
15. Materials (lihat section 7.14)
16. Artist cleaning cloths (lihat section 7.14)
17. Workshop services (lihat section 7.14)
18. History — heading "London and a history of spectacle making" + "Read more" (lihat section 7.14)
19. Footer — tiga kolom + newsletter + pemilih locale (lihat section 7.18)

Halaman Shop All (/collections/shop-all):
1. Header / nav
2. H1 "Shop" + intro
3. Bestsellers
4. Spectacles
5. Sunglasses
6. New in
7. Bespoke frames
8. Titanium frames
9. Statement styles
10. Footer

Halaman produk (satu produk):
1. Header / nav
2. Galeri foto produk + nama + harga + "with ZEISS prescription lenses"
3. Benefit strip (4 item)
4. Model fit note
5. Video embed (craft/process film) — sebagai stand-in
6. Footer

Halaman Journal (/blogs/journal):
1. Header / nav
2. H1 "Journal" + intro
3. Tag: #Articles #Collaboration #History #Inspiration #Interviews
4. Daftar 89 post (judul tiap post TIDAK tercatat — lihat section 7.17)
5. Pagination 1 dari 5
6. Footer

## 7. PER SECTION
### 7.1 Header / nav
- Kiri/tengah: tautan teks "Shop", "Discover", "Visit" (urutan seperti tercatat di Fase 0).
- Kanan: search, Account, Basket.
- TIDAK ADA: pengalih bahasa di header, toggle gelap/terang, jam live, kolom pencarian yang terbuka.
- Logo: bentuk/teks logo TIDAK tercatat di kedua sumber — lihat section 12. Di replika, wordmark teks "Kanso Objects East" dipakai sebagai pendekatan dan ditandai sebagai perbedaan di laporan verifikasi.
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat — lihat section 12.
- Catatan sumber: catatan Fase 1 Tole TIDAK memverifikasi label nav (text fetch tidak mengembalikan label nav) — label nav di atas berasal dari Fase 0 (browser live). Build mengikuti Fase 0.

### 7.2 Hero — "Digby and Hardwick"
- Judul (verbatim): "Digby and Hardwick"
- Copy (verbatim, TERPOTONG seperti teramati di Fase 0 — JANGAN dilengkapi):
  - "The W bridge returns in titanium. Digby is a small oval that sits low on the face. Hardwick is a sma..."
- Sisa kalimat "Hardwick is a sma..." TIDAK tercatat — di replika ditampilkan terpotong persis seperti tercatat, dengan penanda.
- Foto hero: tidak dideskripsikan di kedua sumber — lihat section 12.

### 7.3 Collection feature — "Between Lines"
- Judul (verbatim): "Between Lines"
- Copy (verbatim, lengkap menurut catatan Tole):
  - "The W bridge returns in titanium. Digby is a small oval that sits low on the face. Hardwick is a small square with softened corners. Both are made by hand in Sabae, Japan, in around fifty stages. They're 99.7% pure titanium, weigh five grams."
  - "Every frame in Between Lines starts as a flat sheet of titanium, 0.7mm thick. The collection takes its lead from Isamu Noguchi's folded steel tables, which were cut, pierced and folded from a single sheet."
- KONFLIK SUMBER (lihat section 12): Fase 0 menampilkan paragraf kedua ini TERPOTONG ("...0.7mm thick...") karena tampilan halaman; catatan Tole (text fetch) merekam kedua paragraf lengkap. Build memakai teks lengkap Tole.
- Foto: fotografi produk/frame (deskripsi rinci tidak tercatat).

### 7.4 Brand promise
- Copy (verbatim):
  - "Your eyes are magnificent; dress them accordingly. Spectacles made for advanced vision and better living, from Extra Small to Extra Large. Including ZEISS precision lenses, as standard."

### 7.5 Accessories
- Copy (verbatim):
  - "Tools to keep your frame in fine fettle. Including clip-on sunglasses for the sun's fickle glow, the ultra-lightweight Kanso Objects East aluminium case, the compact vegetable tan leather 'REDUX case', and cleaning cloths featuring work by artists including David Shrigley, Tracey Emin, and Grayson Perry."

### 7.6 Sunglasses
- Copy (verbatim):
  - "Some see the world in black and white - you, however, demand a broader spectrum. Kanso Objects East sunglasses feature ZEISS lenses in a range of tinted colours, featuring full UV protection, with and without prescription."

### 7.7 The Speculator (virtual try-on)
- Judul (verbatim): "The Speculator"
- Copy (verbatim):
  - "The Speculator brings the fitting room to you. Try on Kanso Objects East frames on your own face, explore different shapes and proportions, and see how the smallest change can alter your whole expression. There's no hurry and no limit - try one, then another, then go back to the first. Finding the right spectacles is a matter of looking closely."
- Tombol/entry point (per Fase 0): "Try now".
- Antarmuka tool try-on itu sendiri TIDAK teramati (tidak di-render di fetch Tole; tidak dibuka saat Fase 0) — lihat section 12. Di replika hanya blok teks + tombol "Try now" yang dibangun; tool-nya tidak dibangun.

### 7.8 Workshops
- Copy (verbatim):
  - "Two UK workshops, three hundred miles apart. Frames handmade at the Yard. The Sunglasses Sling, cut and sewn at WAWWA's own factory, Phoenix Mill, in Manchester."

### 7.9 Collection feature — "Introducing Athlone"
- Judul (verbatim, per Fase 0): "Introducing Athlone" (catatan Tole menamai section ini "Collection feature — Athlone").
- Copy (verbatim, menurut catatan Tole):
  - "Steeped in the glamour and bravado of the Mediterranean jet set, Athlone reinterprets a distinctive mid-century silhouette. Its generous proportions are punctuated by bent lugs."

### 7.10 "WAWWA Solaris"
- Nama section seperti teramati di Fase 0. Copy/isi TIDAK tercatat — di replika hanya judul + penanda. Lihat section 12.

### 7.11 "Our stores"
- Nama section seperti teramati di Fase 0. Copy/isi TIDAK tercatat — di replika hanya judul + penanda. Lihat section 12.

### 7.12 Bespoke
- Nama section seperti teramati di Fase 0. Copy/isi TIDAK tercatat di homepage — di replika hanya judul + penanda. Harga Bespoke Frames £675 tercatat dari halaman produk (lihat section 7.16) dan TIDAK dipindah ke section homepage ini. Lihat section 12.

### 7.13 Editions index
- Heading (verbatim): "Editions"
- Pola kartu (berulang, 11 kartu): judul + paragraf deskriptif singkat + gambar.
- Isi tiap kartu (verbatim; yang tanpa copy berarti copy TIDAK tercatat):
  1. Rimless — "Almost nothing, carefully engineered."
  2. Acetate — (copy tidak tercatat)
  3. Titanium — "Five times lighter than acetate, and built to endure."
  4. A Golden Age Edition — (copy tidak tercatat)
  5. A New Tomorrow Edition — (copy tidak tercatat)
  6. Chrome Waves Edition — (copy tidak tercatat)
  7. Chamfer Edition — (copy tidak tercatat)
  8. Raw Edge Edition — (copy tidak tercatat)
  9. Featherweight Edition — "Spectacles reduced to their essentials. Just 8 grams"
  10. Ivy League Edition — (copy tidak tercatat)
  11. Popism Edition — "More colour. More shape. More spectacle."
- TIDAK ADA harga di kartu Editions (lihat section 11).

### 7.14 Brand story, Materials, Artist cloths, Workshop services, History
- Brand story (verbatim):
  - "We were founded in King's Cross, London, in 2013. We make frames with a respect for the city's long history of spectacle making, using fine materials, precise engineering and details designed to be noticed slowly. We believe good spectacles should feel considered in every sense: useful, beautiful and built for a long life."
- Materials (verbatim):
  - "A pair of spectacles should accentuate the beauty of human form, not conceal it. Made from the highest quality materials include Mazzuchelli and Takiron acetate, pure titanium, and custom OBE hardware."
  - (Kalimat di atas disalin apa adanya, termasuk "include" — jangan "diperbaiki" menjadi "including".)
- Artist cleaning cloths (verbatim):
  - "Our spectacle cleaning cloths are pocket-sized artworks, created in collaboration with a new artist every six months. Designed to delight the eye as much as clean it — a canvas of care as much as function, with all proceeds donated to charity."
- Workshop services (verbatim):
  - "The Kanso Objects East workshop is designed to welcome spectacles and sunglasses that have seen a lot of life and make them feel young again. Discover a range of services to help your well-loved frame last a lifetime."
- History (verbatim):
  - Heading: "London and a history of spectacle making"
  - Tautan: "Read more" (expandable history block, lihat section 8).
  - Copy: "London is a city steeped in the history of spectacle design. From the earliest pair of spectacles ever discovered — the 15th century 'Trig Lane' bone spectacles — to Kanso Objects East' 'Frame for London', composed of detritus gathered 'mudlarking' along the river Thames."

### 7.15 Shop All (/collections/shop-all)
- H1 (verbatim): "Shop"
- Intro (verbatim): "Browse our collection of spectacles, sunglasses, services, and glasses accoutrements."
- Section Bestsellers — item tercatat (nama + harga, snapshot 22 Nov 2026):
  - Herbrand £175, Judd £175, Jim Moir cloth £10, Panton £175 (daftar terpotong dengan "..." seperti tercatat — item Bestsellers lain TIDAK tercatat).
- Section lain (nama saja, isi TIDAK tercatat): Spectacles, Sunglasses, New in, Bespoke frames, Titanium frames, Statement styles.
- Filter/sort, jumlah total produk, dan pola kartu produk di Shop All TIDAK tercatat — lihat section 12.

### 7.16 Halaman produk (satu produk: Herbrand £175)
- Nama produk: Herbrand. Harga (snapshot 22 Nov 2026): £175 "with ZEISS prescription lenses".
- Harga produk lain yang tercatat (snapshot 22 Nov 2026, BUKAN di halaman Herbrand): spectacles £175, sunglasses £275, Wheeler £275, Barlow £275, Prasutagus £175, Bespoke Frames £675, clip-ons £100, frame rehab service £35, lens replacement £125.
- Benefit strip (verbatim, pola yang sama di semua halaman produk):
  - "ZEISS ClearView Lenses, with DuraVision® coatings and UV protection"
  - "Free shipping and returns on all frames"
  - "2-year frame and lens warranty"
  - "Available in 3 sizes"
- Model fit note (verbatim, contoh pola size guidance di halaman produk):
  - "Stoella has a medium head and a medium nose. She wears a Medium in Caramel."
  - Produk yang memakai fit note ini TIDAK terverifikasi — lihat section 12.
- Video embed (craft/process films) ada di halaman produk — video aslinya berhak cipta; replika memakai stand-in dan mencatatnya sebagai perbedaan.
- Galeri foto produk, varian warna/ukuran, stok, deskripsi panjang, review, produk terkait: TIDAK tercatat — lihat section 12.

### 7.17 Journal (/blogs/journal)
- H1 (verbatim): "Journal"
- Intro (verbatim): "Peripheral vision happens away from the centre of your gaze. Outside the 'point of fixation' as optometrists would have it. The fuzzy edges. Discover how far these fuzzy edges stretch in The Spectacle. Interviews with curious folk, design and architecture that inspires and bespoke spectacle design."
- Jumlah post: 89 post.
- Tag (verbatim): #Articles #Collaboration #History #Inspiration #Interviews
- Pagination: 1 dari 5.
- Judul, tanggal, author, dan ringkasan tiap post TIDAK tercatat — di replika daftar post hanya penanda. Lihat section 12.

### 7.18 Footer
- Tiga kolom (lihat section 2). Label tautan dalam urutan seperti tercatat di Fase 0:
  - Help: Help Centre, Contact us, Shipping, Returns, Instagram, The Newsletter.
  - Company: About, Journal, Stores, Eye exams, Press, Wholesale, Careers.
  - Shop: Spectacles, Sunglasses, Clip-on sunglasses, Services, Accessories, Bespoke, Our frames, Our lenses.
- Newsletter: "Join our newsletter".
- Pemilih locale: ~80 negara; Indonesia ditampilkan sebagai GBP £.
- Baris copyright / baris bawah footer (teks hak cipta, tahun): TIDAK tercatat — tidak dibangun.
- URL tiap tautan footer TIDAK tercatat — di replika tautan footer menunjuk ke halaman yang relevan bila ada (Journal → journal.html, Shop → shop-all.html), sisanya penanda tanpa URL karangan.

## 8. KOMPONEN & INTERAKSI
- Blok editorial gambar + teks long-form (bergantian, spacing generous).
- Kartu Editions: judul + paragraf singkat + gambar (11 kartu, format konsisten).
- Benefit strip halaman produk: 4 item teks (lihat section 7.16).
- "Read more" — blok history yang bisa diperluas (expandable) di section History.
- The Speculator: tool virtual try-on — antarmukanya TIDAK teramati; hanya blok teks + tombol "Try now" yang direplikasi. TIDAK dibangun frame-shape switcher (oval/square) — itu karangan dari generation prompt format lama Tole, bukan perilaku teramati (lihat section 11).
- Carousel produk di homepage: disebutkan di Fase 0 ("carousel produk") — isi dan perilaku carousel TIDAK tercatat rinci; di replika tidak dibangun carousel yang berfungsi, hanya daftar produk tercatat. Lihat section 12.
- Filter/sort/pencarian: tidak ada yang tercatat di Shop All maupun homepage.
- Pagination: Journal — 1 dari 5 (statis, seperti tercatat).
- Animasi: TIDAK ada animasi yang terverifikasi di kedua sumber. Fade/slide-in on scroll dan crossfade hero yang diminta generation prompt format lama Tole adalah karangan — TIDAK dibangun (lihat section 11).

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

- State komponen (kosong/loading/error/hover/aktif/nonaktif): TIDAK tercatat.
- Hover lift / zoom pada kartu: TIDAK terverifikasi — tidak dibangun sebagai perilaku yang diklaim dari situs asli.
## 9. ALUR (jika ada)
- Navigasi: klik "Shop" → /collections/shop-all; klik "Discover" → /blogs/journal; klik tautan footer → halaman terkait.
- Alur belanja (keranjang/checkout): TIDAK teramati — keranjang (Basket) dan checkout tidak dibuka saat observasi; tidak dibangun. Jangan pernah menyelesaikan transaksi sungguhan saat observasi.
- Alur try-on (The Speculator): antarmuka TIDAK teramati — tidak dibangun.
- Alur newsletter ("Join our newsletter"): field dan perilaku form TIDAK tercatat — di replika hanya teks "Join our newsletter" yang ditampilkan, tanpa form yang berfungsi (lihat section 11).
- Tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Replika memakai fallback responsif dasar (kolom ditumpuk di layar sempit) — layout ini ASUMSI, bukan hasil observasi, dan dicatat sebagai perbedaan di laporan verifikasi.

## 11. YANG TIDAK ADA
- TIDAK ADA harga di homepage (terkonfirmasi catatan Tole: "no prices on the homepage at all") — replika TIDAK menambahkan harga di homepage atau di kartu Editions.
- TIDAK ADA tombol CTA di hero "Digby and Hardwick" maupun di section lain yang copy-nya tercatat tanpa tombol — kecuali "Try now" di The Speculator (terverifikasi Fase 0) dan "Read more" di History.
- ADA newsletter popup (bottom sheet): "Join our newsletter — 10% off your first order…" muncul tertunda (antara ~5–11 detik setelah load; terverifikasi observasi live 23 Nov 2026, §8A baris 14); tombol Close (X) menghilangkannya. TIDAK ADA popup/modal lain atau banner cookie yang teramati.
- TIDAK ADA kolom pencarian yang terbuka, keranjang/checkout yang berfungsi, atau form yang berfungsi (newsletter di footer hanya teks "Join our newsletter" — popup bottom sheet terpisah, lihat baris di atas).
- TIDAK ADA toggle gelap/terang; tidak ada video/audio/peta/3D di homepage; tidak ada testimonial/quote.
- TIDAK ADA pemilih bahasa di header (hanya pemilih locale negara/mata uang di footer).
- Catatan format lama Tole (bagian "ROBUSTNESS" dan "ANIMATIONS & INTERACTIONS" di generation prompt-nya) merekomendasikan MENAMBAH: (1) baris harga "from £175" di bawah tiap kartu Editions, (2) shop-by-shape product strip di dekat atas halaman, (3) fade/slide-in on scroll, crossfade hero, hover lift/zoom, (4) Speculator frame-shape switcher oval/square. Itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah/mengubah: replika TIDAK menambahkan satu pun dari keempat hal itu. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.
- TIDAK ADA logo situs yang terverifikasi — wordmark teks "Kanso Objects East" di replika adalah pendekatan, bukan logo asli (lihat section 7.1).

## 12. YANG BELUM PASTI
- KONFLIK NAV: catatan Tole menyatakan header nav tidak terverifikasi dari text fetch; Fase 0 (browser live) mengamati Shop, Discover, Visit; search, Account, Basket. Build mengikuti Fase 0 (observasi live langsung, paling baru).
- KONFLIK EDITIONS/JOURNAL (observasi live 23 Nov 2026): TIDAK ADA heading "Editions" atau "Journal" di homepage live saat ini; section homepage live adalah Digby and Hardwick, Between Lines, Spectacles, Accessories, Sunglasses, The Speculator, Introducing Athlone, WAWWA Solaris, Our stores, Our frames, Artist-designed cloths, Services, "London and a history of spectacle making". Baris §8A yang merujuk Editions (no. 3) TIDAK DAPAT DIVERIFIKASI terhadap homepage live saat ini — ditandai, bukan dihapus. Harga katalog terverifikasi (Agar £175.00, Loomis £150.00, Cawley £275.00) berguna sebagai identitas Editions yang mungkin. Journal sebagai halaman terpisah (/blogs/journal, journal.html) tidak diobservasi ulang live pada pass ini.
- KONFLIK "Between Lines": Fase 0 menampilkan paragraf kedua terpotong ("...0.7mm thick..."); catatan Tole merekam kedua paragraf lengkap. Build memakai teks lengkap Tole (text fetch menangkap teks penuh; truncation Fase 0 adalah tampilan halaman).
- URUTAN SECTION HOMEPAGE: urutan di section 6 menggabungkan urutan Tole (Between Lines → brand promise → Accessories → Sunglasses → Speculator → Workshops → Athlone → Editions → brand story → Materials → artist cloths → workshop services → History) dengan temuan Fase 0-only ("Digby and Hardwick" di atas "Between Lines"; "Introducing Athlone", "WAWWA Solaris", "Our stores", Bespoke, History). Posisi relatif "WAWWA Solaris", "Our stores", dan Bespoke terhadap Editions TIDAK terverifikasi — penempatan di spesifikasi ini mengikuti urutan penyebutan Fase 0 dan merupakan pendekatan.
- "Digby and Hardwick": copy TERPOTONG di "Hardwick is a sma..." — sisa kalimat tidak tercatat; JANGAN dilengkapi. Foto hero tidak dideskripsikan.
- "WAWWA Solaris", "Our stores", Bespoke (homepage): hanya nama yang teramati di Fase 0; copy/isi TIDAK tercatat.
- Logo situs (bentuk/teks/posisi): tidak tercatat di kedua sumber.
- Perilaku header saat scroll: tidak tercatat.
- Tujuan tautan "Visit": tidak tercatat.
- URL tiap tautan footer dan tiap halaman produk: tidak tercatat.
- Antarmuka The Speculator (virtual try-on): tidak teramati — hanya teks + "Try now" yang dibangun.
- Carousel produk homepage: disebutkan Fase 0, isi dan perilakunya tidak tercatat rinci.
- Fit note "Stoella has a medium head and a medium nose. She wears a Medium in Caramel.": tercatat sebagai contoh pola size guidance; produk yang memakai note ini TIDAK terverifikasi.
- Galeri foto produk, varian, stok, deskripsi panjang, review, produk terkait: tidak tercatat.
- Shop All: filter/sort, jumlah total produk, pola kartu produk, dan isi section Spectacles/Sunglasses/New in/Bespoke frames/Titanium frames/Statement styles (selain nama) TIDAK tercatat; daftar Bestsellers terpotong ("...").
- Journal: judul, tanggal, author, dan ringkasan ke-89 post TIDAK tercatat; hanya H1, intro, tag, dan pagination 1 dari 5 yang dibangun.
- Baris copyright / baris bawah footer: tidak tercatat.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan asumsikan.
- Judul halaman (title tag): tidak tercatat.
- Lebar maksimum container, padding sisi, jarak antar-section, radius sudut, bayangan, divider: tidak tercatat.
- Layout tablet/mobile: belum terverifikasi.
- Semua nilai hex dan nama font: TIDAK ADA yang dipublikasikan di live site dan tidak ada analisis pihak ketiga yang dikutip — jangan klaim nilai apa pun sebagai nilai stylesheet. Hex di CSS replika adalah perkiraan visual.
- Konten dinamis: harga/stok adalah snapshot observasi 22 Nov 2026, bukan live.
- Foto/gambar berhak cipta: foto produk, foto workshop, dan video craft/process tidak bisa disalin mentah — replika memakai stand-in (blok warna + label deskriptif) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Halaman di balik login: tautan Account tidak dibuka — isi di baliknya tidak teramati, tidak dibangun.
