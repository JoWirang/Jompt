# SPESIFIKASI REPLIKA — Alba Botanicals North
# URL: https://albabotanicalsnorth.example
# JENIS SITUS: e-commerce (toko studio produk)
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/design-prompts/lapa-research-2-2026-11-22.md ("## 10. Alba Botanicals North",
# observasi live 22 Nov 2026) dan ~/workspace/replika-website/lapa-fase-0-batch2-2026-11-22.md
# ("## 10. Alba Botanicals North", Fase 0). Research file adalah SATU-SATUNYA sumber fakta observasi.
# HARGA ADALAH SNAPSHOT 22 Nov 2026 — harga sale live bisa berubah; tulis sebagai snapshot,
# bukan harga permanen (lihat §3, §7 dan §12).

---

## 1. IDENTITAS
- Nama situs: Alba Botanicals North
- URL: https://albabotanicalsnorth.example
- JENIS SITUS: e-commerce (toko studio produk — "objects for your inner child").
- Lapa Ninja: https://albabotanicalsnorth.example
- Lapa: Categories Design, Art, Lifestyle, Home Living, eCommerce. Color: Multiple Colors.
  Typefaces listed: Generic Sans, Georgia, Display Serif. Collections: Sans-Serif, Serif Fonts.
  Published: 2026. Gallery tabs: Home, Policies, OG Image.
  Description: "objects for your inner child".
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: Efektif SATU homepage-toko, dengan halaman detail tertaut.
- Halaman utama (ditiru dulu): Homepage/toko — https://albabotanicalsnorth.example — semua section
  dicapai lewat scroll dalam satu halaman; tautan "shop ↓" di hero menggulir ke section Shop.
- Halaman detail produk (ditiru: satu): verse camera — halaman detail produk, dicapai dari
  kartu produk "verse camera" di Shop. URL detail produk TIDAK terverifikasi di catatan —
  jangan dikarang; di replika dipakai file lokal `poetry-camera.html` yang ditautkan dari
  kartu "verse camera".
- Halaman lain yang terverifikasi namanya saja (dari footer): Shipping, Returns, Warranty,
  Privacy — ini adalah halaman Policies (sesuai tab "Policies" di Lapa). URL-nya TIDAK
  terverifikasi di catatan; isinya TIDAK terverifikasi. Di replika, footer hanya menampilkan
  tautan-tautan itu sebagai teks/tautan (tanpa isi halaman yang dikarang) — lihat §12.
- Customiser "autumn moon": kartu "autumn moon" menaut ke customiser ("customize now") —
  customiser TIDAK terverifikasi; hanya tautannya yang dicatat (lihat §12).
- Tautan eksternal / nav: "photo feed" (tautan photo feed — URL profil tidak terverifikasi),
  "hello@albabotanicalsnorth.example" (email). Tidak ada login/paywall; keranjang via tombol
  "add to cart" (tidak dipakai saat observasi).
- Hirarki: Home/toko → halaman detail produk (verse camera) → halaman Policies
  (Shipping / Returns / Warranty / Privacy). Urutan replikasi: homepage/toko, lalu satu
  detail produk (verse camera).
- Sifat konten: COMMERCE DINAMIS — harga sale live, status stok/sold-out, dan banner
  Black Friday ("free U.S. shipping above $200"). Nilai-nilai di spesifikasi ini adalah
  SNAPSHOT 22 Nov 2026, bukan live. Tanpa video, audio, peta, atau 3D di homepage
  (Autumn Moon menaut ke customiser, tidak terverifikasi). Bahasa Inggris saja; hero
  fotografis terang, tema terang; tanpa toggle dark mode.

## 3. PALET WARNA (perkiraan visual)
- Top bar: hitam ~#000000–#111111 (perkiraan), teks putih ~#FFFFFF.
- Hero: foto full-bleed berwarna — ladang bunga hijau dan kuning, bunga merah, gaun biru
  muda, kain pink/putih (perkiraan dari deskripsi foto; bukan hex stylesheet).
- Logo dan nav di atas foto: putih ~#FFFFFF.
- Latar Shop / Press / About / Newsletter / Footer: putih ~#FFFFFF (perkiraan),
  teks utama hitam/abu gelap ~#111111–#333333 (perkiraan).
- Badge sale: teks gelap di atas latar terang — warna badge persis TIDAK terverifikasi
  di catatan; jangan dikarang sebagai nilai pasti.
- Harga coret: harga lama dicoret (strikethrough), harga sale tampil sebagai harga utama.
- SNAPSHOT HARGA 22 Nov 2026 (bukan harga permanen): verse camera $699 dicoret → $349;
  glowstone Lamp 3-stone "from $119" dicoret → "$99"; base selector: "3d-printed base
  $119 $99" (pressed/selected) dan "walnut base $139 $129". Harga sale live bisa berubah.

## 4. TIPOGRAFI
- Typeface menurut Lapa: Generic Sans, Georgia, Display Serif. (Lapa yang mencantumkan; tidak ada
  nama font lain yang diverifikasi live.)
- Logo/wordmark "Alba Botanicals North": soft white lowercase serif-style (serif lembut, huruf kecil
  semua, putih) — kiri-atas hero.
- Nav atas: small white sans-serif (sans-serif kecil, putih).
- Heading tengah hero (h1): "Alba Botanicals North" — huruf kecil semua.
- "shop ↓": handwritten-style (gaya tulisan tangan).
- Teks produk: small lowercase sans-serif (sans-serif kecil, huruf kecil semua).
- About: semua huruf kecil — pertahankan huruf kecil di seluruh paragraf about.
- Berat font: tidak ada berat font yang terverifikasi secara spesifik di catatan — catat
  yang teramati saja (regular untuk teks isi; jangan menebak bold/heavy). Jangan ubah
  berat font dari yang teramati.
- Radius sudut: tidak terverifikasi di catatan — jangan dikarang; replika memakai sudut
  yang netral/mendekati tampilan (lihat laporan verifikasi).
- Bayangan: tidak terverifikasi di catatan.

## 5. LAYOUT UMUM
- Full-bleed hero foto (satu layar, foto menutupi lebar penuh), diikuti section Shop,
  Press, About, Newsletter, dan Footer di atas latar putih.
- Top bar hitam satu baris di paling atas halaman.
- Logo kiri-atas di atas foto hero; nav kanan-atas di atas foto hero.
- Heading "Alba Botanicals North" (h1) di tengah hero; overlay "objects for your inner child";
  link "shop ↓" gaya tulisan tangan.
- Shop: grid kartu produk (5 kartu). Tiap kartu berisi: gambar produk, badge (bila ada),
  nama produk, harga (bila ada), deskripsi, kredit "made with …" (bila ada), dan tombol/
  tautan aksi (add to cart / inquire / customize now / "sold out").
- Press: strip kutipan pers dengan logo outlet.
- About: blok teks manifesto + tanda tangan "Kerin".
- Newsletter: judul + textbox email + tombol subscribe + teks penjelasan + link
  "read past letters".
- Footer: baris tautan toko/info + email.
- Jarak antar-section, lebar maksimum, dan padding sisi: TIDAK terverifikasi secara
  numerik di catatan — replika memakai jarak yang wajar/mendekati tampilan, dicatat
  di laporan verifikasi sebagai perkiraan.

## 6. URUTAN SECTION PER HALAMAN
Homepage/toko (atas ke bawah):
1. Top bar (hitam, sale)
2. Hero (foto full-bleed + logo + nav + h1 "Alba Botanicals North" + "objects for your inner child" + "shop ↓")
3. Shop (5 kartu produk)
4. "our work in the press" (8 kutipan pers)
5. "about" (manifesto + "Kerin")
6. Newsletter ("get newsletter updates")
7. Footer ("shipping", "returns", "warranty", "privacy", "hello@albabotanicalsnorth.example")
Halaman detail produk verse camera (poetry-camera.html):
1. Top bar (sama seperti homepage)
2. Header/nav (logo "Alba Botanicals North" + nav yang sama)
3. Detail produk: nama "verse camera", harga "$699" dicoret → "$349", badge
   "free shipping", deskripsi "promptable instant camera that writes poems, and more.",
   "made with rowan mallory & ezra shin kale", tombol "add to cart"
4. Footer (sama seperti homepage)
   — CATATAN: isi halaman detail produk di luar fakta-fakta di atas TIDAK terverifikasi
   di catatan (galeri foto detail, varian, deskripsi panjang, review, produk terkait
   tidak tercatat). Replika hanya membangun dari fakta homepage yang terverifikasi;
   yang tidak ada di catatan ditulis di §12, bukan dikarang.

## 7. PER SECTION
### 7.1 Top bar
- Latar hitam, teks putih, satu baris, di paling atas halaman:
  - "black friday sale · free U.S. shipping above $200"
- Teks disalin verbatim, termasuk "·" dan "U.S.".

### 7.2 Hero
- Foto full-bleed: a girl running through a field of flowers, hair and dress in motion
  blur. Ladang bunga hijau dan kuning, bunga merah, gaun biru muda, kain pink/putih.
  (Foto berhak cipta — di replika diganti pengganti paling mirip: gradien/siluet
  ladang bunga dengan figur berlari, berlabel sebagai pengganti; lihat laporan verifikasi.)
- Kiri-atas (di atas foto): logo "Alba Botanicals North" (lowercase, serif lembut, putih).
- Kanan-atas (di atas foto): nav, berurutan: "about", "newsletter", "photo feed",
  "hello@albabotanicalsnorth.example".
- Tengah (h1): "Alba Botanicals North"
- Overlay: "objects for your inner child"
- Link: "shop ↓" gaya tulisan tangan, mengarah ke bawah (ke section Shop).
- Loader: TIDAK ADA di catatan — tidak ada loader/preloader yang teramati atau
  tercatat; jangan ditambahkan.

### 7.3 Shop — pola kartu produk
- Pola umum: tiap kartu berisi gambar produk, badge (bila ada), nama produk, harga
  (bila ada — harga lama dicoret bila ada sale), deskripsi satu kalimat, kredit
  "made with …" (bila ada), dan satu aksi (tombol "add to cart" / tombol "inquire" /
  link "customize now" / label "sold out").
- Kartu 1 — "verse camera":
  - Badge: "free shipping"
  - Gambar: "a white and red instant camera"
  - Harga: "$699" struck through to "$349" (SNAPSHOT 22 Nov 2026)
  - Deskripsi: "promptable instant camera that writes poems, and more."
  - Kredit: "made with rowan mallory & ezra shin kale"
  - Tombol: "add to cart"
- Kartu 2 — "glowstone lamp · 3-stone edition":
  - Badge: "$20 off"
  - Gambar: "three glowing stones on a walnut base"
  - Harga: "from $119" struck through to "$99" (SNAPSHOT 22 Nov 2026)
  - Deskripsi: "modular stacking lamp."
  - Catatan pengiriman: "made to order in northport, ships within 1 week."
  - Kredit: "made with amelia lund"
  - Base selector: "3d-printed base $119 $99" (pressed/selected) dan
    "walnut base $139 $129" (SNAPSHOT 22 Nov 2026)
  - Tombol: "add to cart"
- Kartu 3 — "autumn moon":
  - Badge: "now available"
  - Gambar: "a glowing stone bowl lamp with a warm orange center"
  - Harga: TIDAK ADA harga yang tercatat — jangan ditambah.
  - Deskripsi: "sculpt and order your own custom stacking lamp."
  - Kredit: "made with jonah pell"
  - Link: "customize now" (customiser TIDAK terverifikasi — lihat §12)
  - TIDAK ADA tombol "add to cart" pada kartu ini.
- Kartu 4 — "verse camera · custom batch":
  - Badge: TIDAK ADA badge yang tercatat — jangan ditambah.
  - Gambar: "four custom poetry cameras in blue, terracotta, lavender and grey"
  - Harga: TIDAK ADA harga yang tercatat — jangan ditambah.
  - Deskripsi: "business poetry for business customers."
  - Tombol: "inquire"
  - TIDAK ADA tombol "add to cart" pada kartu ini.
- Kartu 5 — "glowstone lamp · 5-stone edition":
  - Badge: TIDAK ADA badge yang tercatat — jangan ditambah.
  - Gambar: "five stacked stones with one red"
  - Harga: TIDAK ADA — produk "sold out" dengan TANPA harga dan TANPA add-to-cart.
    JANGAN TAMBAH HARGA pada kartu ini.
  - Deskripsi: "modular stacking lamp. stack it, spin it, style it."
  - Kredit: "made with amelia lund"
  - Label: "sold out" (tanpa tombol "add to cart")

### 7.4 "our work in the press"
- Judul section: "our work in the press"
- 8 kutipan pers dengan outlet (kutipan disalin verbatim):
  - Swift Ledger — "Creative technologists are on a mission to make tech a little weirder—and a lot more fun."
  - The Margin — "It's a delightful object."
  - TechBeat — "Screens dominate our daily lives; the verse camera offers a refreshing departure from the norm."
  - Lens Planet — "I've never been more intrigued by a camera that doesn't actually take photos."
  - Maker Journal — "I actually really love this project."
  - Ping Pong Daily — "It's actually pretty cool."
  - GadgetScope — "Way more interesting than megapixels."
  - Device Weekly — "An ingenious device."
- Outlet ditampilkan dengan logo outlet (logo tidak bisa disalin mentah — di replika
  nama outlet ditulis sebagai teks; lihat laporan verifikasi).

### 7.5 "about"
- Judul section: "about"
- Teks (verbatim, SEMUA huruf kecil — pertahankan):
  - "Alba Botanicals North is a product studio based in northport and harborview. our products are actually the byproducts of our true focus — reinventing ourselves and embracing our humanity in the age of AI. let the robots do the boring stuff. now, we get to play."
- Ditandatangani: "Kerin"

### 7.6 Newsletter
- Judul: "get newsletter updates"
- Form: email textbox (required) + tombol "subscribe →" (TIDAK disubmit saat observasi —
  bangun form tanpa fungsi submit nyata; submit tidak mengirim ke mana-mana).
- Teks penjelasan: "occasional letters about what we're making, who we're making it with, and early access to drops."
- Link: "read past letters"

### 7.7 Footer
- Tautan/info, berurutan: "shipping", "returns", "warranty", "privacy",
  "hello@albabotanicalsnorth.example".
- TIDAK ADA baris copyright, alamat, atau kredit lain yang tercatat di catatan —
  jangan ditambah.

### 7.8 Halaman detail produk — verse camera (poetry-camera.html)
- Halaman ini dibangun dari fakta-fakta kartu "verse camera" di §7.3 (nama, badge
  "free shipping", harga "$699" dicoret → "$349" sebagai SNAPSHOT 22 Nov 2026,
  deskripsi "promptable instant camera that writes poems, and more.",
  "made with rowan mallory & ezra shin kale", tombol "add to cart").
- Gambar produk: "a white and red instant camera" (pengganti berlabel; gunakan mockup atau gambar generated sebagai pengganti foto.
- Top bar, nav, dan footer sama seperti homepage.
- TIDAK ADA galeri, varian, deskripsi panjang, review, atau produk terkait yang
  dibangun — tidak ada di catatan (lihat §12).

## 8. KOMPONEN & INTERAKSI
- Base selector (glowstone Lamp 3-stone): selector dengan state pressed/selected —
  "3d-printed base $119 $99" dalam keadaan pressed/selected, "walnut base $139 $129"
  tidak terpilih. Model interaksi: selector varian (memilih base mengubah harga yang
  tampil). Di replika: mengklik opsi base mengubah state pressed dan harga yang
  ditampilkan; TIDAK ada checkout.
- Tombol "add to cart": hanya tampilan — TIDAK dipakai saat observasi; di replika
  tombol tidak membuka keranjang/checkout dan tidak menyelesaikan transaksi.
  JANGAN bangun checkout sungguhan.
- Tombol "inquire" (verse camera custom batch): hanya tampilan; alur inquiry TIDAK
  terverifikasi — jangan bangun form inquiry.
- Link "customize now" (Autumn Moon): tautan ke customiser; customiser TIDAK
  terverifikasi — di replika tautan hanya tampil (tanpa customiser yang dibangun).
- Link "shop ↓": menggulir ke section Shop.
- Form newsletter: textbox email (required) + tombol "subscribe →"; TIDAK disubmit
  saat observasi; di replika form tidak mengirim ke mana-mana.
- Nav "about" / "newsletter": anchor ke section About / Newsletter di homepage.
  Nav "photo feed": tautan eksternal (URL profil tidak terverifikasi).
  Nav "hello@albabotanicalsnorth.example": email.
- Animasi: TIDAK ADA animasi/scrolling animation yang terverifikasi bergerak di
  capture. Base selector menunjukkan pressed state (3D-printed base selected).
  Jangan tambahkan animasi yang tidak tercatat.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 8 gerakan. Belum teramati: 5 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Base selector pressed/selected | klik | Opsi "3d-printed base $119 $99" dalam keadaan pressed/selected; mengklik "walnut base $139 $129" menjadi [pressed] dan harga yang ditampilkan berubah sesuai opsi yang dipilih | tidak tercatat | Terverifikasi |
| 2 | Link "shop ↓" — scroll ke Shop | klik | Tautan menggulir ke section Shop | tidak tercatat | Terverifikasi (sumber: riset) |
| 3 | Scroll halaman | scroll | Scroll normal, tidak pinned; satu scroll ke bawah mencapai grid Shop; tidak ada section pinned, parallax, atau scroll-jacking yang teramati | tidak tercatat | Terverifikasi |
| 4 | Video autoplay | auto | Tidak ada video autoplay — dua screenshot berjarak 5 detik identik | tidak tercatat | Terverifikasi |
| 5 | Hover "about" di nav atas | hover | Hover "about" tidak menunjukkan perubahan terlihat yang berbeda di frame yang terekam | tidak tercatat | Terverifikasi |
| 6 | Gerakan kontinu saat diam | diam | Tidak ada gerakan kontinu saat diam — dua screenshot 5 detik identik: tanpa video autoplay, marquee, drift, rotasi, atau counting | tidak tercatat | Terverifikasi |
| 7 | Section press | scroll/diam | Section press di bawah Shop adalah grid statis, bukan marquee | tidak tercatat | Terverifikasi |
| 8 | Load / preloader | load | Tidak ada preloader text/logo/counter; halaman termuat seketika dan sepenuhnya bisa dipakai pada tampilan pertama (banner Black Friday, "Alba Botanicals North", "objects for your inner child", foto hero, link "shop") | tidak tercatat | Terverifikasi |
| 9 | Perilaku "add to cart" | klik | Tombol hanya tampilan; tidak diklik saat observasi 23 Nov, alurnya tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "add to cart", catat alurnya |
| 10 | Halaman detail produk | klik | Halaman detail "verse camera, details" dan "glowstone lamp · 3-stone edition, details" tidak dibuka saat observasi 23 Nov | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka halaman detail produk, catat gerakan/interaksinya |
| 11 | "customize now" (Autumn Moon) dan "inquire" (verse camera custom batch) | klik | Kedua alur tidak diklik saat observasi 23 Nov | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "customize now" dan "inquire", catat alurnya |
| 12 | Subscribe newsletter | klik/submit | Form newsletter tidak disubmit saat observasi 23 Nov | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: isi email dan klik "subscribe →", catat alurnya |
| 13 | Link "shipping" / "returns" / "warranty" | klik | Tautan footer tidak diklik saat observasi 23 Nov | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tautan footer, catat halaman dan gerakannya |
- State komponen: pressed/selected teramati pada base selector (3D-printed base).
  Empty/no-data state, error state, loading state, disabled state: TIDAK ADA di
  catatan. Filter/sort/pencarian: TIDAK ADA di catatan. Pagination/load more/
  infinite scroll: TIDAK ADA di catatan.
## 9. ALUR (jika ada)
- Tidak ada alur keranjang/checkout/pencarian yang terverifikasi. Alur yang tercatat:
  1. Klik "shop ↓" → scroll ke section Shop.
  2. Klik kartu "verse camera" → halaman detail produk verse camera.
  3. Klik opsi base selector (glowstone Lamp 3-stone) → state pressed berpindah dan
     harga yang tampil berubah sesuai opsi yang dipilih.
  4. Klik "add to cart" → TIDAK ADA alur lanjutan yang terverifikasi; tombol hanya
     tampil (tidak dipakai saat observasi). Jangan bangun keranjang/checkout.
  5. Klik "customize now" → customiser Autumn Moon (TIDAK terverifikasi).
  6. Klik "inquire" → alur inquiry TIDAK terverifikasi.
  7. Isi email + klik "subscribe →" → TIDAK disubmit saat observasi; tidak ada alur
     konfirmasi yang terverifikasi.
- Tidak ada transaksi yang diselesaikan saat observasi; tidak ada form yang dikirim.

## 10. RESPONSIF
- Observasi dilakukan di desktop (ukuran viewport tidak dicatat secara numerik di
  research file). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari
  desktop. Replika memakai fallback responsif dasar (kartu produk menumpuk di layar
  sempit) dan mencatatnya sebagai asumsi di laporan verifikasi.

## 11. YANG TIDAK ADA
- Tidak ada loader/preloader yang tercatat.
- Tidak ada form pencarian, filter, atau sort di Shop.
- Tidak ada harga pada "autumn moon", "verse camera · custom batch", dan
  "glowstone lamp · 5-stone edition" (yang terakhir: "sold out", tanpa harga dan
  tanpa add-to-cart).
- Tidak ada tombol "add to cart" pada "autumn moon", "verse camera · custom batch",
  dan "glowstone lamp · 5-stone edition".
- Tidak ada badge pada "verse camera · custom batch" dan "glowstone lamp · 5-stone edition".
- Tidak ada keranjang/checkout yang terverifikasi; tidak ada popup, modal, atau banner
  persetujuan cookie yang tercatat; tidak ada pengalih bahasa; tidak ada toggle
  gelap/terang; tidak ada video player, audio, peta, penampil 3D, atau embed sosial
  di homepage; tidak ada komentar, widget chat, atau tombol "back to top" yang tercatat.
- Tidak ada baris copyright, alamat, atau kredit lain di footer yang tercatat.
- Tidak ada pagination, "load more", atau infinite scroll.

## 12. YANG BELUM PASTI
- HARGA ADALAH SNAPSHOT 22 Nov 2026: verse camera $699 → $349; glowstone Lamp
  3-stone from $119 → $99 (3D-printed base $119 $99; walnut base $139 $129). Harga
  sale live dan banner Black Friday bisa berubah setelah tanggal observasi — di
  replika, nilai-nilai ini adalah snapshot, bukan harga permanen/live.
- URL halaman detail produk (verse camera) tidak terverifikasi di catatan; di replika
  dipakai file lokal `poetry-camera.html`.
- URL halaman Policies (Shipping / Returns / Warranty / Privacy) dan isinya tidak
  terverifikasi; di replika footer hanya menampilkan tautan-tautan itu tanpa isi
  halaman yang dikarang.
- Customiser Autumn Moon ("customize now") TIDAK terverifikasi — isi, langkah, dan
  harganya tidak diketahui; jangan dikarang.
- Alur inquiry ("inquire") dan alur newsletter setelah submit TIDAK terverifikasi.
- Perilaku keranjang/checkout setelah klik "add to cart" TIDAK terverifikasi (tombol
  tidak dipakai saat observasi).
- Isi halaman detail produk di luar fakta kartu homepage (galeri foto, deskripsi
  panjang, varian lain, review, produk terkait) TIDAK terverifikasi.
- URL profil photo feed dan href persis tautan footer/nav TIDAK terverifikasi di catatan.
- Warna badge sale, radius sudut, bayangan, jarak antar-section, lebar maksimum, dan
  padding sisi TIDAK terverifikasi secara numerik — hex dan ukuran di replika adalah
  perkiraan visual.
- Layout tablet/mobile BELUM TERVERIFIKASI.
- Foto/gambar berhak cipta (foto hero, foto produk, logo outlet pers) tidak bisa
  disalin mentah — replika memakai pengganti paling mirip (gradien/siluet berlabel)
  dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Tidak ada halaman di balik login/paywall di situs ini (tidak ada login yang tercatat).
