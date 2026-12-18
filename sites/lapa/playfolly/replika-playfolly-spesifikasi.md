# Spesifikasi Replika — Northbound 671

- URL: https://northbound671.example
- Jenis situs: Company profile / landing page multi-halaman — produk playground modular (modular play tower / treehouse)
- Tanggal observasi: Kamis, 26 November 2026, 08:42–08:49 UTC (11:42–11:49 +03), desktop, observasi visual live di browser
- Sumber: `~/workspace/replika-website-270/inspeksi-visual-batch23-2026-11-26.md`, section "## Northbound 671" (satu-satunya sumber kebenaran visual)
- Panduan: `~/workspace/replika-website/prompt-umum-replika-1-1.md` (panduan replika v2)
- Catatan: nilai hex adalah perkiraan visual, bukan nilai dari stylesheet. Tidak ada harga sama sekali di situs — jangan tambahkan mata uang apa pun. Yang tidak terverifikasi live ditulis "tidak tercatat".

## 1. IDENTITAS

- Nama situs: Northbound 671
- URL: https://northbound671.example
- Judul homepage: "Northbound 671 - Play beautiful."
- Jenis situs: Company profile / landing page multi-halaman untuk produk playground modular (menara mainan modular).
- Tanggal observasi: 26 November 2026.

## 2. PETA SITUS

Situs BANYAK HALAMAN (Shopify). Halaman utama yang ditiru: homepage (+ /shop yang memuat konten yang sama), /products, /collections/frontpage, halaman 404 hitam bermerek (untuk /pricing, /about, /blog, /careers), dan /contact (halaman error generik putih).

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | https://northbound671.example | Logo / halaman utama |
| Shop | https://northbound671.example | URL langsung — memuat konten homepage itu sendiri (judul yang sama) |
| Collections | https://northbound671.example | URL langsung — judul "Collections – Northbound 671" |
| Product modules | https://northbound671.example | Link "Product modules" di /products |
| Pricing | https://northbound671.example | URL langsung = 404 hitam bermerek "Page not found" |
| About | https://northbound671.example | URL langsung = 404 hitam bermerek yang sama |
| Blog | https://northbound671.example | URL langsung = 404 hitam bermerek yang sama |
| Careers | https://northbound671.example | URL langsung = 404 hitam bermerek yang sama |
| Contact | https://northbound671.example | URL langsung = halaman error generik putih "Something went wrong." / "404 Not Found", tanpa form |
| Halaman 404 | (URL apa pun yang tidak ada, mis. /pricing, /about, /blog, /careers) | — |

Tidak ada link Pricing/About/Blog/Contact/Careers di header atau footer mana pun. Tidak ada halaman About, Blog, Contact, atau Careers yang berisi konten di URL-URL itu. /sitemap.xml ada (indeks sitemap Shopify yang mencantumkan sitemap_agentic_discovery.xml, sitemap_products_1.xml, sitemap_pages_1.xml, sitemap_collections_1.xml, sitemap_blogs_1.xml); sub-sitemap produk/halaman yang dibuka tanpa parameter query-nya mengembalikan Chrome "This page isn't working / HTTP ERROR 400", jadi URL produk individual tidak terverifikasi.

## 3. PALET WARNA

Perkiraan visual dari screenshot (bukan nilai stylesheet):

- Latar hero: pasir / sand, krem hangat — dipakai di hero penuh layar.
- Latar utama halaman: hitam — dipakai di header sticky, halaman 404, /products, dan /collections/frontpage.
- Teks utama: putih di atas latar hitam; hitam di atas latar pasir.
- Aksen: kuning cerah — dipakai pada menara 3D hero dan tombol pill "Get updates".
- Varian warna aksesori: Yellow, Blue, Green, Sand — dipakai pada swatch dan varian aksesori System.
- Foto footer: oranye — foto dua anak di menara di bawah heading "Play beautiful".
- Garis pemisah: tipis, tidak tercatat persis.

## 4. TIPOGRAFI

- Font display / judul besar: sans-serif grotesque, berat medium (teramati) — wordmark "Northbound 671" putih raksasa di hero, H1 "A new way to play.", heading raksasa "Play beautiful" di footer. Tidak ditebak sebagai extra-bold.
- Font isi: sans-serif, regular, ukuran relatif lebih kecil dari judul, rata kiri (teramati).
- Font mono/label: tidak tercatat secara pasti.
- Alignment: hero dan judul section rata kiri (teramati); wordmark hero memenuhi lebar layar.
- Line-height / ukuran persis: tidak tercatat (tidak diukur dari stylesheet).

## 5. LAYOUT UMUM

- Full-bleed; hero penuh layar (warna pasir) di atas, lalu konten di bawahnya.
- Tidak ada menu nav konvensional. Header hitam sticky muncul setelah scroll.
- Section berurutan dari atas ke bawah (lihat §6).
- Carousel horizontal di section Features, "Take a look around.", dan System.
- Radius sudut: tombol "Get updates" berbentuk pill; field signup berbentuk pill; radius lain tidak tercatat persis.
- Bayangan: tidak tercatat secara pasti.

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://northbound671.example dan /shop — konten yang sama)
Hero (scene pasir penuh layar + wordmark raksasa + menara 3D kuning) → toggle siang/malam + colour swatch → H1 "A new way to play." + H2 "Designed for imagination. Built for real life." + subtext hero → Features (8 kartu horizontal) → "Take a look around." (photo viewer) → "The Northbound 671 System." (5 aksesori) → "Big enough for adventure." / "Small enough for real gardens." (teks + diagram dimensi) → "Want one?" (form signup email) → Footer ("@myplayfolly", "Email us", paragraf trademark, heading raksasa "Play beautiful").

### Collections (/products)
Header → heading "Collections" → satu link "Product modules" (/collections/frontpage) → halaman hitam dengan panah putih raksasa.

### Product modules (/collections/frontpage)
Halaman hitam KOSONG total — judul "Product modules – Northbound 671", nol elemen interaktif.

### Halaman 404 hitam bermerek (/pricing, /about, /blog, /careers)
Header (logo + "Get updates") → H1 "Page not found" → "404". Judul halaman: "404 Not Found – Northbound 671".

### Contact (/contact)
Halaman error generik putih polos: "Something went wrong." / "What happened?" / "404 Not Found" / "What can I do?" / link "Return to the previous page." — tetap 404, tanpa form kontak.

## 7. PER SECTION

### 7.1 Header sticky (muncul setelah scroll)

- Logo kiri: "Northbound 671®" (link ke "/").
- Kanan: tombol pill kuning "Get updates".
- Header hitam sticky; tidak ada link Pricing/About/Blog/Contact/Careers di header.
- Dua tombol tanpa nama dengan haspopup=dialog ada di homepage (terkait kontrol header/dialog, mis. "Get updates") — tidak diklik, jadi isi dialognya tidak terverifikasi.

### 7.2 Hero (homepage)

- Scene penuh layar warna pasir dengan wordmark "Northbound 671" putih raksasa di atas menara mainan 3D kuning.
- Tidak ada menu nav konvensional di atas hero.
- Subtext hero (verbatim): "Northbound 671 is what happens when architecture meets a treehouse. Modular, customisable, and built to last. Designed for beautiful play."
- H1: "A new way to play."
- H2: "Designed for imagination. Built for real life."
- Di bawah hero ada ikon toggle matahari/bulan (siang/malam) dan colour swatch berlabel "Yellow", "Blue", "Green", "Sand" plus swatch pelangi. Toggle dan swatch tidak diklik — efeknya tidak terverifikasi.

### 7.3 Features — delapan kartu horizontal

Pola: kartu horizontal dengan judul + paragraf. Isi tiap kartu:

1. "A treehouse, without a tree." — "Lifted off the ground to create the feeling of climbing high, with a tall, slender form that fits neatly into real gardens."
2. "Dangerously safe." — "An inherently stable conical form and broad stance resist toppling by design, with ground anchors for added assurance — designed to ISO 8124-4, with New Zealand certification pending."
3. "Match your mood. Or your moodboard." — "Choose almost any colour to complement your home or express your child's personality — then configure your layout and swap accessories…"
4. "Weather the weather, whatever the weather." — "Made from powder-coated aluminium and marine-grade ply, wrapped in a macrocarpa rainscreen, Northbound 671 is built for life outdoors — built to last"
5. "Grows with your family." — "Designed for ages three and up — a place to climb and imagine, and later to sit, read, and escape. From little adventures to bigger ones."
6. "Good for your kids. Good for the planet." — "Made with sustainably sourced timber and some of the world's lowest-carbon aluminium — no plastic, no screens, just real-world play"
7. "Mow with the flow." — "Aluminium legs provide clearance for mowing and trimming, allowing sunlight and rain to reach the grass below. Your lawn never looked better."
8. "Play today. Pass it on tomorrow." — "Designed for over a decade outdoors, with a modular system that can evolve, be repurposed, or be passed on."

### 7.4 "Take a look around." — photo viewer

- Photo viewer lebar (terlihat foto malam rumah dan menara Northbound 671 yang menyala) dengan tombol "Run", delapan indikator dot, dan panah prev/next.
- Tombol "Run" tidak diklik, jadi perilaku persisnya tidak terverifikasi. Tombol "Run" adalah milik carousel foto, bukan video.
- Panah prev pertama disabled di awal (teramati pada carousel secara umum).

### 7.5 "The Northbound 671 System."

- Judul: "The Northbound 671 System."
- Subjudul: "One adapter, endless ways to play."
- Teks: "Available now, with more to come — built to keep evolving."
- Lima aksesori, masing-masing "Coming soon." dalam varian Yellow/Blue/Green/Sand:
  1. "Adapter." — "A precision-engineered aluminium connection point that allows accessories to attach and swap securely"
  2. "Hoop." — "A robust hoop attachment set at an ideal height for shooting practice and active outdoor play."
  3. "Canopy." — "A powder-coated aluminium roof that provides shade and directs rain away, while keeping Northbound 671 open"
  4. "Pulley." — "A durable pulley attachment designed for lifting, hauling, and inventive play."
  5. "Mast." — "A powder-coated aluminium mast for flags, signals, and markers."

### 7.6 "Big enough for adventure." / "Small enough for real gardens."

- Judul: "Big enough for adventure." / "Small enough for real gardens."
- Teks: "At over 2.4m high, Northbound 671 is tall and slender, with a compact footprint and elevated platform. Powder-coated aluminium, marine-grade ply, and macrocarpa timber form a durable structure built for life outdoors. Supplied with ground anchors for secure installation."
- Teks: "Delivered flat-packed as a modular system, it can be assembled by two adults in a morning."
- Diagram dimensi berlabel "2450 mm", "1000 mm", "500 mm", "1200 mm", "1700 mm" (plus satu label vertikal yang terpotong di tepi viewport, tidak sepenuhnya tercatat).

### 7.7 "Want one?" — form signup email

- Judul: "Want one?"
- Teks: "Northbound 671 is released in limited production runs. Join the list to hear when the next release opens."
- Field: "Your email" (wajib) dan tombol "Submit" (dengan tombol panah melingkar hitam di field pill).
- Form tidak diisi atau dikirim saat observasi; pesan sukses tidak terverifikasi. Di build, form tidak mengirim ke mana-mana (catat jujur).

### 7.8 Footer

- Tidak ada kolom link, tidak ada baris copyright, tidak ada alamat atau telepon.
- Hanya "@myplayfolly" (href https://northbound671.example), "Email us" (href mailto:hello@northbound671.example?subject=A question about Northbound 671), paragraf trademark "The Northbound 671 design and Northbound 671® trade mark are registered in New Zealand, Australia, the United Kingdom and the European Union. The Northbound 671 trade mark is also registered in the United States, where design protection is pending." dan heading raksasa "Play beautiful" di atas foto oranye dua anak di menara.

### 7.9 Pricing — TIDAK ADA

- TIDAK ada halaman pricing. https://northbound671.example mengembalikan halaman 404 hitam bermerek: H1 "Page not found", "404", hanya logo header dan "Get updates".
- Tidak ada matriks harga, toggle bulanan/tahunan, free plan, atau trial yang ditemukan di mana pun di situs. Tidak ada harga sama sekali yang ditampilkan di halaman mana pun yang dibuka — jangan tambahkan mata uang apa pun.
- Angka non-uang yang terlihat: "over 2.4m high", "ages three and up", "over a decade outdoors", label diagram "2450 mm", "1000 mm", "500 mm", "1200 mm", "1700 mm", dan "ISO 8124-4". Tidak ada gaji, statistik, atau contoh harga yang ditampilkan.

### 7.10 Halaman produk/konten

- Tidak ada halaman produk yang ter-link dari header atau footer.
- /shop memuat konten homepage itu sendiri (judul yang sama "Northbound 671 - Play beautiful.", 93 elemen halaman yang sama) di URL /shop.
- /products berjudul "Collections – Northbound 671", hanya menampilkan heading "Collections" dan satu link "Product modules" (/collections/frontpage) di halaman hitam dengan panah putih raksasa.
- /collections/frontpage berjudul "Product modules – Northbound 671" tapi tampil sebagai halaman hitam kosong total dengan nol elemen interaktif, bahkan setelah diobservasi ulang.

## 8. KOMPONEN & INTERAKSI

- Header hitam sticky muncul setelah scroll (logo "Northbound 671®" + tombol pill kuning "Get updates").
- Carousel horizontal di section Features, "Take a look around.", dan System, dengan panah prev/next (panah prev pertama disabled di awal) dan indikator dot (8 dot di photo viewer).
- Hero punya kontrol day/night dan colour swatch (tidak diklik, efeknya tidak terverifikasi).
- Tombol "Run" di photo viewer (tidak diklik, perilaku persisnya tidak terverifikasi).
- Dua tombol haspopup=dialog terkait "Get updates" (tidak diklik, isi dialog tidak terverifikasi).
- Form signup email "Want one?" — field "Your email" (wajib) + tombol "Submit" (tidak diisi/dikirim; pesan sukses tidak terverifikasi).
- Tidak ada marquee, counter, kata berputar, atau efek scroll/hover yang teramati, dan tidak ada durasi animasi yang diukur — durasi: tidak tercatat.

### §8A — Tabel per gerakan animasi

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Carousel horizontal section Features (8 kartu) — geser / panah prev/next | Klik panah / geser | Kartu bergeser horizontal; panah prev pertama disabled di awal | tidak tercatat | V |
| 2 | Photo viewer "Take a look around." — carousel foto, 8 dot, panah prev/next | Klik panah / dot | Foto berganti; dot aktif berpindah mengikuti foto yang tampil | tidak tercatat | V |
| 3 | Carousel horizontal section System (5 aksesori) — geser / panah prev/next | Klik panah / geser | Kartu aksesori bergeser horizontal | tidak tercatat | V |
| 4 | Header hitam sticky muncul setelah scroll | Scroll ke bawah melewati hero | Header hitam dengan logo "Northbound 671®" dan tombol "Get updates" muncul dan menempel di atas | tidak tercatat | V |
| 5 | Toggle siang/malam (ikon matahari/bulan) di bawah hero | Klik toggle (tidak diklik saat observasi) | Efek perubahan tampilan siang/malam tidak terverifikasi | tidak tercatat | B |
| 6 | Colour swatch "Yellow", "Blue", "Green", "Sand" + swatch pelangi | Klik swatch (tidak diklik saat observasi) | Efek perubahan warna tidak terverifikasi | tidak tercatat | B |
| 7 | Tombol "Run" di photo viewer "Take a look around." | Klik "Run" (tidak diklik saat observasi) | Perilaku persisnya tidak terverifikasi; bukan tombol video | tidak tercatat | B |
| 8 | Dialog "Get updates" (dua tombol haspopup=dialog) | Klik tombol (tidak diklik saat observasi) | Isi dialog tidak terverifikasi | tidak tercatat | B |
| 9 | Umpan balik submit form signup "Want one?" (field "Your email" + "Submit") | Submit form (tidak diisi/dikirim saat observasi) | Pesan sukses / perilaku setelah submit tidak terverifikasi | tidak tercatat | B |
| 10 | Loader / preloader | Saat halaman dimuat | Tidak ada loader yang teramati; homepage langsung tampil ke hero | tidak tercatat | X |
| 11 | Pemutaran video | — | Tidak ada elemen video di situs; tidak ada video yang diputar | tidak tercatat | X |
| 12 | Marquee / kata berputar / counter animasi | — | Tidak ada marquee, counter, atau kata berputar yang teramati | tidak tercatat | X |
| 13 | Efek reveal saat scroll / efek hover | Scroll / hover | Tidak ada efek scroll/hover yang teramati bergerak; tidak ada durasi yang diukur | tidak tercatat | X |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 9 gerakan/elemen.

## 9. ALUR

- Masuk homepage: langsung tampil ke hero (tidak ada loader, tidak ada entry gate).
- Scroll ke bawah: header hitam sticky muncul.
- Features / photo viewer / System: geser atau klik panah/dot untuk berpindah kartu/foto.
- Signup: isi "Your email" → "Submit" — pengiriman dan pesan sukses tidak tercatat (tidak diisi/dikirim).
- "Get updates": klik tombol (tidak diklik) — isi dialog tidak tercatat.
- /products → klik "Product modules" → /collections/frontpage (halaman hitam kosong).
- /pricing, /about, /blog, /careers → halaman 404 hitam bermerek. /contact → halaman error generik putih, tanpa form.

## 10. RESPONSIF

- Hanya desktop yang terverifikasi.
- Layout mobile/tablet: tidak tercatat (belum diverifikasi — jangan ditebak).

## 11. YANG TIDAK ADA

- Tidak ada halaman pricing (/pricing = 404 hitam bermerek).
- Tidak ada harga sama sekali di mana pun di situs; tidak ada matriks harga, toggle bulanan/tahunan, free plan, atau trial.
- Tidak ada halaman About, Blog, atau Careers yang berisi konten (/about, /blog, /careers = 404 hitam bermerek).
- Tidak ada form kontak di /contact (halaman error generik putih, tetap 404).
- Tidak ada loader / preloader.
- Tidak ada elemen `<video>` di halaman mana pun yang dibuka.
- Tidak ada cookie banner / pop-up / modal yang muncul; tidak ada tombol cookie/consent yang diklik.
- Tidak ada marquee, counter, kata berputar, atau efek scroll/hover yang teramati.
- Tidak ada kolom link, baris copyright, alamat, atau telepon di footer.
- Tidak ada menu nav konvensional; tidak ada link Pricing/About/Blog/Contact/Careers di header atau footer.

## 12. YANG BELUM PASTI

- Layout mobile.
- Dialog "Get updates" dan isinya.
- Efek toggle day/night dan colour swatch.
- Tombol "Run" dan interaksi carousel/viewer.
- Pesan sukses signup email.
- Isi sub-file sitemap dan URL produk/blog individual mana pun.
- Halaman di balik sign-in (tidak ada sign-in yang ditemukan atau dipakai).
- Label dimensi yang terpotong di tepi diagram "Big enough".
- Apa pun di halaman /collections/frontpage yang kosong di luar judul dan tampilan hitam kosongnya.
- Durasi animasi apa pun (tidak ada yang diukur).
