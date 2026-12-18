# SPESIFIKASI REPLIKA — Northstack 94 (Marketplace, unggulan Microsoft Copilot)
# URL layar (Mobbin): https://northstack94.example
# URL situs asli: https://northstack94.example (halaman Apps & Northstack 94 — URL persis halaman
# marketplace tidak tercatat di kedua sumber; lihat section 12)
# JENIS SITUS: Marketplace / direktori — halaman marketplace "Apps & Northstack 94" Northstack 94
# (daftar listing add-on, filter, detail listing unggulan)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site). Fase 0:
# 22 Nov 2026, 21:20–21:24 WIB (browser, capture Mobbin batch 2)
# Catatan: TIDAK ADA nilai hex atau nama font yang dipublikasikan Northstack 94 di situsnya —
# catatan Fase 1 Tole menyatakan ini eksplisit ("no hex codes or font names are published
# by Northstack 94 itself on its site"). Semua hex di bawah ini adalah PERKIRAAN VISUAL dari
# capture dan ditandai sebagai perkiraan di tiap tempat muncul; tidak ada yang berasal
# dari stylesheet Northstack 94. Tidak ada nilai "third-party reported" yang dipakai di sini.
# Sumber: ~/workspace/handoff-tole-98-sites/mobbin/18-godaddy/prompt.md (catatan Fase 1
# Tole) dan ~/workspace/replika-website-tole/mobbin-fase-0-batch2-2026-11-22.md (Fase 0,
# bagian 8, Northstack 94).
# PENTING — KONFLIK SUMBER: catatan Fase 1 Tole mengaudit HOMEPAGE live northstack94.example
# (promo hero "$0.01/1ST YR", Airo AI Builder, FAQ panjang, footer) — BUKAN layar
# Mobbin "Apps & Northstack 94" yang menjadi target replika ini. Layar Mobbin itu sendiri
# (menurut Tole) "carries almost no screen copy" dan audit Tole "is built from the live
# site", yaitu homepage. Karena itu isi homepage Tole TIDAK DIBANGUN di replika ini;
# isi homepage itu hanya dicatat di section 12 sebagai konflik sumber. Spesifikasi dan
# build mengikuti FASE 0 (capture visual layar Mobbin), yang merupakan sumber kebenaran
# untuk layar ini. Chrome umum Mobbin (nav atas "MCP / Customers / Pricing / Log in /
# Join for free", breadcrumb "Explore › Sites › Screens", tombol "Save" / "Copy", chip
# tag, pil mengambang "See similar") BUKAN bagian layar itu sendiri — jangan dibangun.
# Pil "See similar" menutupi bagian tengah-bawah capture; teks yang tertutup pil itu
# ditandai tidak terlihat, jangan dikarang.

---

## 1. IDENTITAS
- Nama situs: Northstack 94 — halaman "Apps & Northstack 94" (marketplace add-on), dengan produk unggulan Microsoft Copilot for Microsoft 365.
- URL layar (Mobbin): https://northstack94.example
- URL situs asli: https://northstack94.example — URL persis halaman "Apps & Northstack 94" tidak tercatat di kedua sumber (lihat section 12).
- JENIS SITUS: Marketplace / direktori — halaman marketplace yang menampilkan daftar add-on (kartu produk dengan harga), panel filter kategori + sort, dan satu kartu unggulan besar.
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:24 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch homepage live northstack94.example (bukan dari layar Mobbin ini — lihat konflik di atas); Fase 0 dari pembukaan capture Mobbin di browser.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (situs Northstack 94 multi-page). Yang ditiru pada pass ini: SATU LAYAR — halaman "Apps & Northstack 94" (marketplace) seperti yang tercapture di Mobbin. Halaman lain Northstack 94 (termasuk homepage yang diaudit Tole) TIDAK dibangun pada pass ini.
- Breadcrumb di layar (verbatim): "Home / Apps & Northstack 94 / Microsoft Copilot" — menunjukkan hierarki Home → Apps & Northstack 94 → Microsoft Copilot (halaman detail add-on).
- Nav atas layar (terverifikasi di Fase 0): logo "Northstack 94", "Home", "Products", "Help"; sisi kanan "Cart", "Sign in", avatar. URL tiap item nav TIDAK tercatat — lihat section 12.
- Halaman yang bisa dicapai dari layar ini (menurut elemen yang terlihat): "Home" (breadcrumb/nav), "Apps & Northstack 94" (breadcrumb), halaman detail "Microsoft Copilot" (breadcrumb), keranjang ("Cart"), halaman sign-in ("Sign in"). Isi halaman-halaman itu TIDAK tercatat dan tidak dibangun pada pass ini.
- Halaman di balik login/paywall: "Sign in" mengarah ke akun Northstack 94 yang di-gate — dicatat saja, tidak dimasuki, tidak dibangun.
- Sifat konten: konten katalog STATIS pada saat capture, dengan harga produk yang bersifat snapshot observasi 22 Nov 2026 (harga dapat berubah — lihat section 12). Tidak ada video, audio, peta, atau embed 3D yang teramati di layar ini. Bahasa: Inggris saja seperti yang teramati — tidak ditemukan pemilih bahasa di layar ini. Tema: terang (latar putih); tidak ditemukan toggle gelap/terang di layar ini.

## 3. PALET WARNA (semua hex = PERKIRAAN VISUAL dari capture — bukan nilai stylesheet)
- Canvas: putih — perkiraan visual #ffffff.
- Teks utama: hitam / near-black — perkiraan visual #111111.
- Teks sekunder: abu — perkiraan visual #6b7280 (tidak terverifikasi; hanya perkiraan dari tampilan teks abu di layar).
- Aksen brand: hijau Northstack 94 di logo — dideskripsikan Tole sebagai "dark green-teal brand accent" (kata-kata saja, tanpa hex yang dipublikasikan); perkiraan visual dari capture: hijau gelap — perkiraan #00838a. Tandai sebagai perkiraan visual.
- Badge promo: merah "Save 20%" — perkiraan visual #d92d20 (merah terang, tidak terverifikasi).
- Tombol utama "Add to cart": hitam — perkiraan visual #111111.
- Kartu produk: latar putih dengan border abu terang — perkiraan visual #e5e7eb.
- Ikon/ilustrasi kartu: berwarna kecil (warna persis tiap ikon tidak tercatat — lihat section 12).
- Tidak ada gradien yang teramati. Tidak ada warna lain yang tercatat.
- Peringatan: tidak ada nilai hex yang dipublikasikan Northstack 94 di situsnya (per catatan Tole) — semua hex di atas adalah perkiraan visual, bukan nilai dari stylesheet.

## 4. TIPOGRAFI
- Sans-serif yang bersih di seluruh layar (nama font TIDAK dipublikasikan Northstack 94 — jangan karang nama font).
- Heading "Apps & Northstack 94": sans besar, tebal (bold, teramati) — ukuran relatif besar dibanding body; berat persis tidak terverifikasi dari stylesheet, catat sebagai "bold (teramati)".
- Heading kartu unggulan "Microsoft Copilot for Microsoft 365": sans tebal, ukuran sedang-besar.
- Body/deskripsi kartu: sans regular, ukuran body normal.
- Harga "$29.99 / user / month": sans, angka menonjol (teramati lebih besar/tebal dari body).
- Label filter ("Categories", "Sort by"): sans, tebal sedang (medium/bold teramati).
- Item filter: sans regular.
- Breadcrumb: sans kecil, abu.
- Tidak ada serif atau mono yang teramati. Alignment: rata kiri di seluruh layar. Line-height: normal/lega — nilai persis tidak tercatat.
- Radius sudut: kartu produk membulat ringan (teramati); tombol membulat ringan. Bayangan: tidak ada bayangan kuat yang teramati — kartu memakai border tipis, bukan bayangan tebal (perkiraan visual).

## 5. LAYOUT UMUM
- Layar web desktop landscape, lebar penuh dengan konten dalam container berpadding sisi.
- Struktur: top bar satu baris (logo kiri, nav tengah-kiri, Cart/Sign in/avatar kanan) → breadcrumb satu baris → heading + subheading → baris pencarian → area konten dua kolom: panel filter kiri (sempit) + area kartu produk kanan (lebar).
- Kartu unggulan besar di kiri area produk; kartu-kartu lebih kecil di bawah/kanan (grid — jumlah kolom persis tidak terverifikasi karena kolom kanan sebagian di luar frame; lihat section 12).
- Latar putih polos, teks hitam, divider/border abu tipis. Whitespace lega khas halaman marketplace.
- Bawah capture terpotong — kartu produk bawah dan apa pun di bawahnya tidak ditampilkan (lihat section 12).

## 6. URUTAN SECTION PER HALAMAN
Halaman "Apps & Northstack 94" (atas ke bawah), mengikuti Fase 0:
1. Top bar / header (logo Northstack 94, Home, Products, Help | Cart, Sign in, avatar)
2. Breadcrumb ("Home / Apps & Northstack 94 / Microsoft Copilot")
3. Heading + subheading ("Apps & Northstack 94" / "Browse and add apps and Northstack 94 to your products.")
4. Baris pencarian ("Search apps & Northstack 94")
5. Panel filter kiri ("Categories" + "Sort by")
6. Kartu unggulan — Microsoft Copilot for Microsoft 365 (besar, kiri area produk)
7. Kartu produk lain — Microsoft 365 Email Essentials, Northstack 94 Website Security, Northstack 94 Email Marketing, Northstack 94 SEO (nama/tagline dan harga hanya sebagian terbaca; kartu bawah terpotong)
- Tidak ada footer yang teramati di capture (bawah terpotong) — footer tidak dibangun (lihat section 12).
- Tidak ada section lain yang teramati di layar ini.

## 7. PER SECTION
### 7.1 Top bar / header
- Kiri: logo "Northstack 94" (wordmark dengan aksen hijau brand).
- Tengah-kiri: tautan nav "Home", "Products", "Help" (urutan seperti tercantum).
- Kanan: "Cart", "Sign in", avatar (avatar berupa lingkaran kecil; nama/inisial tidak terbaca — lihat section 12).
- Satu baris header. Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat — lihat section 12.
- Tidak ada: kolom pencarian di header (pencarian ada di bawah heading, lihat 7.3), ikon keranjang berupa gambar (hanya teks "Cart" yang tercatat), pengalih bahasa, toggle gelap/terang.

### 7.2 Breadcrumb
- Teks (verbatim): "Home / Apps & Northstack 94 / Microsoft Copilot"
- "Home" dan "Apps & Northstack 94" adalah tautan (ke halaman induk); "Microsoft Copilot" adalah halaman saat ini (detail add-on). Pemisah: garis miring dengan spasi (" / ").

### 7.3 Heading + subheading + pencarian
- Heading (verbatim): "Apps & Northstack 94"
- Subheading (verbatim): "Browse and add apps and Northstack 94 to your products."
- Baris pencarian: field dengan placeholder/teks (verbatim): "Search apps & Northstack 94". Tombol pencarian di dalam/di samping field TIDAK tercatat — jangan ditambahkan (lihat section 12).

### 7.4 Panel filter kiri
- Label grup (verbatim): "Categories"
- Item kategori (verbatim, urutan seperti tercantum): "All categories", "Email & Office", "Marketing", "Security", "Website", "Commerce", "Productivity", "AI".
- Label grup (verbatim): "Sort by"
- Opsi sort (verbatim, urutan seperti tercantum): "Featured", "Price: Low to High", "Price: High to Low", "Name: A to Z", "Name: Z to A".
- Item yang aktif/terpilih saat capture: TIDAK tercatat (tidak disebutkan di Fase 0 mana yang terpilih — "Featured" adalah opsi pertama dan nama grup sort; jangan asumsikan mana yang aktif tanpa bukti; lihat section 12).
- Model interaksi filter/sort: TIDAK teramati di capture statis — apakah klik filter mengubah daftar tidak terverifikasi (lihat section 8 dan 12). Di replika, filter ditampilkan sebagai daftar statis; klik tidak mengubah daftar (tidak ada perilaku yang terverifikasi untuk direplikasi).

### 7.5 Kartu unggulan — Microsoft Copilot for Microsoft 365
- Kartu besar di kiri area produk. Ikon/ilustrasi berwarna kecil di kartu (isi persis ilustrasi tidak tercatat — lihat section 12).
- Heading kartu (verbatim): "Microsoft Copilot for Microsoft 365"
- Deskripsi (verbatim): "Microsoft Copilot is your AI assistant for work. It helps you draft emails, create documents, build presentations, and analyze data — all within Microsoft 365."
- Harga (verbatim): "$29.99 / user / month"
- Badge promo (verbatim): "Save 20%" — badge merah di samping/di dekat harga.
- Harga coret (PERKIRAAN — berada di tepi keterbacaan di capture): "$37.50" — HARUS ditandai jelas sebagai perkiraan di spesifikasi dan build. Format persis (apakah "$37.50" saja atau dengan "/ user / month") tidak terverifikasi.
- Tombol (verbatim): "Add to cart" (hitam, tombol utama) dan "Learn more" (tombol/tautan sekunder).
- Tidak ada: rating bintang, jumlah review, atau label lain yang tercatat di kartu ini.

### 7.6 Kartu produk lain (sebagian terbaca / terpotong)
- Nama kartu yang terbaca (verbatim): "Microsoft 365 Email Essentials", "Northstack 94 Website Security", "Northstack 94 Email Marketing", "Northstack 94 SEO".
- Tagline dan harga tiap kartu HANYA SEBAGIAN TERBACA di capture — TIDAK tercatat verbatim; JANGAN dikarang (lihat section 12).
- Posisi: kartu lebih kecil di bawah/kanan kartu unggulan. Kolom kanan kartu sebagian di luar frame capture.
- Kartu produk bawah TERPOTONG di bawah capture — jumlah total kartu di halaman TIDAK diketahui (lihat section 12).
- Di replika, keempat kartu ditampilkan dengan nama saja + penanda "[tagline and price partially readable in capture — not recorded]" dan area bawah diberi penanda terpotong — jangan isi dengan harga/tagline karangan.

## 8. KOMPONEN & INTERAKSI
- Kartu produk: nama + deskripsi + harga + badge promo + tombol aksi (pola kartu unggulan; pola kartu kecil tidak lengkap karena sebagian terbaca).
- Badge promo: "Save 20%" (merah) di kartu unggulan.
- Tombol: "Add to cart" (hitam, utama), "Learn more" (sekunder). Perilaku klik (apakah "Add to cart" menambah ke keranjang / membuka panel) TIDAK teramati di capture statis — di replika tombol ditampilkan statis tanpa alur checkout (tidak ada alur yang terverifikasi).
- Field pencarian "Search apps & Northstack 94": perilaku pencarian (autocomplete? filter live?) TIDAK teramati — di replika field ditampilkan statis.
- Filter kategori + sort: daftar statis seperti tercatat di 7.4; perilaku klik TIDAK terverifikasi.
- Breadcrumb: tautan navigasi (tujuan persis di luar layar ini tidak dibangun).
- Animasi: tidak ada animasi yang teramati di capture statis (capture adalah gambar diam). Jangan tambahkan animasi reveal/hover yang tidak teramati.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 0 gerakan. Belum teramati: 8 gerakan/elemen.
Klaim Tole yang tidak terverifikasi: 6 gerakan.

Catatan batas: layar ini adalah SATU capture statis Mobbin (bukan video/situs live). Gerakan hanya bisa dinilai dari keadaan akhir yang terekam; tidak ada gerakan yang teramati berfungsi di capture ini. Jangan membangun gerakan apa pun dari tabel ini tanpa observasi ulang live.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Domain search live suggestions | klik | Pencarian domain menampilkan saran live saat mengetik | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 2 | Product picker cards lift | hover | Kartu picker produk terangkat saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 3 | Tiga langkah Airo reveal berurutan | scroll | Tiga langkah Airo muncul berurutan saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 4 | Trustpilot strip + stat lines count-up | scroll | Strip Trustpilot dan baris stat menghitung naik saat masuk viewport | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | FAQ accordion expand/collapse + aria-expanded | klik | Accordion FAQ mengembang/mengempis dengan animasi tinggi | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | Scroll-triggered section reveals | scroll | Section muncul saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 7 | Teks scramble/glitch saat load | load | Tidak ada teks scramble/glitch yang teramati di layar ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka live site dan amati teks headline saat load |
| 8 | Loader/preloader saat layar dimuat | load | Tidak ada loader yang teramati di capture statis ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati layar saat pertama dimuat di browser |
- State komponen: empty/no-data, loading, error, hover, aktif/terpilih — TIDAK tercatat di kedua sumber untuk layar ini.
- Pagination / "load more" / infinite scroll: TIDAK teramati — jangan ditambahkan.
- TIDAK ADA di layar ini (terkonfirmasi dari Fase 0): tidak ada carousel, accordion, tab, slider, counter, form (selain field pencarian), popup, atau modal.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian yang teramati di layar ini. Satu-satunya alur yang tersirat: navigasi — klik breadcrumb/nav → halaman terkait; klik "Add to cart" → (perilaku tidak terverifikasi); klik "Learn more" → (tujuan tidak tercatat).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.
- Catatan: generation prompt format lama Tole menyuruh membangun alur homepage (domain search dengan live suggestions, FAQ accordion, dsb.) — itu alur HOMEPAGE, bukan layar ini, dan aturan Moy melarang menambah alur yang tidak teramati. Alur-alur itu TIDAK dibangun (lihat section 11 dan 12).

## 10. RESPONSIF
- Diamati hanya di DESKTOP landscape (capture Mobbin, jendela browser lebar, tanpa frame ponsel).
- Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Replika dibangun untuk desktop landscape; tidak ada breakpoint tablet/mobile yang diobservasi — jangan klaim layout responsif terverifikasi.

## 11. YANG TIDAK ADA
- TIDAK ADA di layar "Apps & Northstack 94" ini (menurut Fase 0): tidak ada promo hero "$0.01/1ST YR", tidak ada domain search hero, tidak ada product picker "What's first up for your business?", tidak ada walkthrough Airo AI Builder, tidak ada testimonial, tidak ada stat "82+ million domains", tidak ada FAQ, tidak ada footer yang teramati — SEMUA itu adalah isi HOMEPAGE dari catatan Tole, BUKAN isi layar ini. Replika TIDAK membangunnya.
- Tidak ada rating bintang / jumlah review yang tercatat di kartu mana pun.
- Tidak ada carousel, accordion, tab, slider, counter, popup, modal, banner cookie, newsletter, atau video di layar ini.
- Tidak ada pengalih bahasa atau toggle gelap/terang di layar ini.
- Tidak ada footer yang teramati (bawah capture terpotong) — footer tidak dibangun.
- Tidak ada tombol pencarian terpisah yang tercatat di samping field "Search apps & Northstack 94" — jangan ditambahkan.
- Perbaikan audit format lama Tole (tampilkan renewal price di hero, pangkas FAQ jadi 4–5, deduplikasi footer, ubah hero ke sentence case, server-rendered search/nav) adalah rekomendasi untuk HOMEPAGE — BUKAN untuk layar ini. Aturan Moy melarang menambah/mengubah: replika TIDAK menerapkan perbaikan-perbaikan itu. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.
- Chrome umum Mobbin (nav atas Mobbin, breadcrumb "Explore › Sites › Screens", tombol "Save" / "Copy", chip tag, pil "See similar") BUKAN bagian layar — tidak dibangun.

## 12. YANG BELUM PASTI
- KONFLIK SUMBER (paling penting): catatan Fase 1 Tole mengaudit HOMEPAGE live northstack94.example (promo hero "YOUR DOMAIN UNLOCKS EVERYTHING, GET A .COM FOR JUST $0.01/1ST YR.", "Save $23 when you lock in 3/yr term.", trust strip Trustpilot "4.4 out of 5 stars based on 143,701 reviews", product picker "What's first up for your business?", walkthrough Airo "Create. Publish. Take a bow.", testimonial "Airo every day, all the way", scale proof "Everyone works with Northstack 94" / "82+ million domains, 20+ million customers", FAQ 9 pertanyaan, footer dengan grup "Why Choose Northstack 94?" / "Trusted Worldwide" / "Grow Your Own Business" / "Websites Made Easy" / "Social Made Simple", telepon "1-480-366-3546"). Semua itu adalah halaman LAIN, bukan layar Mobbin "Apps & Northstack 94". Build mengikuti Fase 0. Bila homepage juga diminta, itu pekerjaan terpisah dengan spesifikasi sendiri.
- Harga coret "$37.50" di kartu Microsoft Copilot: PERKIRAAN — berada di tepi keterbacaan di capture. Di spesifikasi dan build ditandai sebagai perkiraan. Format persis (apakah disertai "/ user / month") tidak terverifikasi. Perlu cek ulang live.
- Kartu produk kecil (Microsoft 365 Email Essentials, Northstack 94 Website Security, Northstack 94 Email Marketing, Northstack 94 SEO): tagline dan harga hanya sebagian terbaca — TIDAK tercatat verbatim. Jumlah total kartu di halaman tidak diketahui (kartu bawah terpotong, kolom kanan sebagian di luar frame).
- Teks yang tertutup pil mengambang "See similar" Mobbin di tengah-bawah capture: tidak terlihat, jangan dikarang. Bagian layar mana yang persis tertutup pil tidak dirinci di Fase 0.
- Ikon/ilustrasi berwarna kecil di tiap kartu produk: isi dan warna persis tidak tercatat.
- Avatar di kanan atas top bar: nama/inisial tidak terbaca.
- Item filter/sort yang aktif saat capture: tidak tercatat (mana dari "All categories" / "Featured" yang terpilih).
- Perilaku klik "Add to cart", "Learn more", filter kategori, sort, dan field pencarian: tidak teramati di capture statis.
- Tombol pencarian di samping field "Search apps & Northstack 94": tidak tercatat apakah ada.
- URL persis halaman "Apps & Northstack 94" dan URL tiap item nav ("Home", "Products", "Help", "Cart", "Sign in"): tidak tercatat.
- Judul halaman (title tag): tidak tercatat.
- Perilaku header saat scroll (fixed? menyusut? hilang?): tidak tercatat.
- Footer halaman "Apps & Northstack 94": tidak teramati (bawah capture terpotong) — isi, tautan, dan baris copyright tidak diketahui.
- Loader/preloader: tidak disebutkan di kedua sumber untuk layar ini — tidak terverifikasi apakah ada; jangan asumsikan.
- Layout tablet/mobile: belum terverifikasi.
- Semua nilai hex di section 3: perkiraan visual dari capture, bukan dari stylesheet Northstack 94 (Northstack 94 tidak mempublikasikan hex — per catatan Tole). Nama font: tidak dipublikasikan Northstack 94; jangan karang.
- Harga "$29.99 / user / month" dan badge "Save 20%": snapshot observasi 22 Nov 2026 — harga live dapat berubah; bukan live data.
- Halaman di balik login ("Sign in") dan keranjang ("Cart"): isi tidak teramati, tidak dibangun.
- Foto/gambar berhak cipta: ikon/ilustrasi produk Northstack 94/Microsoft tidak bisa disalin mentah — replika memakai stand-in (kotak berwarna + inisial) dan mencatatnya sebagai perbedaan di laporan verifikasi.
