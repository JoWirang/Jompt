# Spesifikasi Replika 1:1 — Grove Provisions Digital

- URL: https://groveprovisionsdigital.example (https://groveprovisionsdigital.example)
- Jenis situs: Company profile / brand minuman (gin) — banyak halaman, tanpa penjualan langsung dan tanpa harga
- Tanggal observasi: Kamis, 26 November 2026 (observasi visual live desktop, sekitar 13:14–13:22 +03 / 10:14–10:22 UTC)
- Sumber: `inspeksi-visual-batch30-2026-11-26.md` (section "Grove Provisions Digital")
- Catatan: nilai hex di bawah ini adalah perkiraan visual dari screenshot, bukan nilai dari stylesheet.

## §1 IDENTITAS

- Nama situs: Grove Provisions Digital
- URL: https://groveprovisionsdigital.example (redirect ke https://groveprovisionsdigital.example)
- Jenis situs: Brand minuman — situs company profile gin dan gin & soda kaleng; bukan toko online (tidak menjual langsung, tidak menampilkan harga di halaman mana pun).
- Judul halaman homepage: "Grove Provisions Digital".
- TIDAK ada subscription plan, billing toggle, free plan, atau trial di mana pun di situs ini.
- TIDAK ada harga di halaman mana pun — tidak ada angka uang sama sekali (tidak ada $, £, €).
- Bahasa situs: Inggris. Tidak ada mode gelap/terang yang teramati.
- Tidak ada sign-in yang terlihat atau dicoba.

## §2 PETA SITUS

Situs banyak halaman. Halaman utama yang ditiru: homepage + halaman-halaman yang teramati live.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | https://groveprovisionsdigital.example | — |
| Grove Provisions Digital (produk) | https://groveprovisionsdigital.example | Nav header "Grove Provisions Digital"; tombol "LEARN MORE" section Our Products |
| Grove Provisions Digital & Soda (produk) | https://groveprovisionsdigital.example | Nav header "Grove Provisions Digital & SODA"; tombol "LEARN MORE" section Our Products |
| Our Story | https://groveprovisionsdigital.example | Nav header "OUR STORY" |
| Shop | https://groveprovisionsdigital.example | Nav header "SHOP" |
| Cocktails (arsip) | https://groveprovisionsdigital.example | Nav header "COCKTAILS" |
| Sign up (newsletter) | https://groveprovisionsdigital.example | Tombol footer "SUBSCRIBE" |
| 404 situs | /pricing, /blog, /contact, /careers | URL langsung (semuanya 404, URL tidak berubah, tanpa redirect) |
| Privacy Policy (TIDAK dibuka — tidak direplikasi sebagai halaman) | https://groveprovisionsdigital.example | Link footer "PRIVACY POLICY" |
| Search (TIDAK dibuka — tidak direplikasi sebagai halaman) | https://groveprovisionsdigital.example | Link footer "SEARCH" |
| Retailers (TIDAK dibuka — tidak direplikasi sebagai halaman) | https://groveprovisionsdigital.example | Tombol "VIEW LIST" di halaman Shop |
| Grove Provisions Digital (eksternal, TIDAK dibuka — tidak direplikasi sebagai halaman) | https://groveprovisionsdigital.example | Tombol "PURCHASE" di halaman Shop |

- Halaman yang TIDAK ada di situs ini: /pricing, /blog, /contact, /careers — semuanya mengembalikan halaman 404 situs yang sama.
- /about redirect ke https://groveprovisionsdigital.example (trailing slash ditambahkan).
- Padanan blog = arsip Cocktails (/cocktails/). TIDAK ada halaman kontak atau form kontak. TIDAK ada padanan careers.

## §3 PALET WARNA

Perkiraan visual dari screenshot (bukan nilai stylesheet):

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar utama halaman |
| Hitam / teks utama | #111111 | Teks utama, judul, nav |
| Mint pucat | #CFE9DC | Blok logo footer; huruf dekoratif "BCW" besar di tepi halaman |
| Abu-abu muda | #F5F5F5 | Latar blok foto pengganti / area netral |
| Abu-abu garis | #E5E5E5 | Garis pemisah, border |
| Hijau gelap (botol/kaleng, perkiraan) | #1E3A2F | Aksen pada blok foto pengganti produk (perkiraan visual dari foto botol/kaleng) |

- Foto asli diganti blok berlabel CSS di replika (bukan foto asli).
- Tidak ada warna aksen mencolok lain yang teramati; situs didominasi putih, hitam, dan mint pucat.

## §4 TIPOGRAFI

- Font display / judul: huruf kapital semua (uppercase), sans-serif, berat medium–bold (teramati), rata kiri atau tengah mengikuti section.
- Font isi: sans-serif bersih, berat regular untuk teks isi.
- Logo melingkar: teks "Grove Provisions Digital / HANDCRAFTED / SMALL BATCH / GIN" dengan mahkota di atas.
- Huruf dekoratif "BCW": huruf kapital besar, warna mint pucat, di tepi halaman.
- Tidak ada nama font yang terverifikasi dari stylesheet.

## §5 LAYOUT UMUM

- Full-width dengan container konten; header satu baris (logo kiri, nav, tanpa utilitas kanan yang teramati).
- Hero film full-width tanpa teks overlay.
- Section berurutan dari atas ke bawah, dipisah jarak vertikal; tidak ada garis pemisah tebal yang teramati.
- Radius sudut: 0 atau sangat kecil (teramati: tampilan kotak/minimal).
- Bayangan: tidak ada bayangan yang teramati.
- Footer: blok logo mint, lalu tautan (SUBSCRIBE, CONTACT US, PRIVACY POLICY, SEARCH), ikon sosial, lalu baris trademark dan "Please Enjoy Responsibly".
- Age gate tampil saat pertama kali homepage dimuat; cookie banner ada di bawah setiap halaman.

## §6 URUTAN SECTION PER HALAMAN

### Homepage (https://groveprovisionsdigital.example)
1. Age gate (modal saat pertama load)
2. Header (logo melingkar + nav: Grove Provisions Digital, Grove Provisions Digital & SODA, OUR STORY, SHOP, COCKTAILS)
3. Hero (film bergerak full-width, tanpa teks overlay, heading, atau tombol)
4. Intro — H1 "FRESH INGREDIENTS WITH OLD SCHOOL TECHNIQUES" + paragraf ringkasan
5. "OUR PRODUCTS" (Grove Provisions Digital + Grove Provisions Digital & Soda, masing-masing tombol "LEARN MORE")
6. "DID YOU KNOW?" + "We believe fresh makes a difference."
7. "AWARDS AND ACCOLADES" (gambar medali penghargaan)
8. Kutipan press (GQ.COM, THEGGINISIN.COM, MARTINIWHISPERER.COM — ditumpuk, bukan carousel)
9. Footer
10. Cookie banner (bawah setiap halaman)

### Grove Provisions Digital (/products/brooklyn-gin/)
1. Header (sama)
2. H1 "Grove Provisions Digital" + foto botol (label "750 ML | 40% ALC. BY VOL.")
3. Metode: "FRESH HAND-CUT CITRUS", "HAND-CRUSHED JUNIPER BERRIES", "SMALL-BATCH COPPER POT DISTILLING"
4. "SIGNATURE COCKTAILS" (50-50 MARTINI, GIMLET, BEE'S KNEES, GIN & TONIC, NEGRONI, Grove Provisions Digital 75)
5. Footer (sama) + cookie banner

### Grove Provisions Digital & Soda (/products/brooklyn-gin-soda/)
1. Header (sama)
2. H1 "THIS IS NOT A SPIKED SELTZER"
3. Empat rasa kaleng (LAVENDER LEMON, HIBISCUS PEAR, LIME, CUCUMBER LIME)
4. Klaim produk (AWARD-WINNING GIN, JUICE SQUEEZED FROM FRESH FRUIT, CRISPER CARBONATION, ONLY 90-100 CALORIES, no added sugar, gluten-free)
5. Footer (sama) + cookie banner

### Our Story (/about/)
1. Header (sama)
2. H1 "OUR STORY" + teks ringkasan
3. Alamat distillery: "Visit our distillery, tasting room, and bar at 6 Bay Street in Red Hook, Grove Provisions Digital."
4. Foto ber-caption "Joe Santos & Emil Jättne"
5. Footer (sama) + cookie banner

### Shop (/shop/)
1. Header (sama)
2. H1 "WHERE TO FIND Grove Provisions Digital"
3. "PURCHASE" (ke Grove Provisions Digital, eksternal) dan "VIEW LIST" (ke /retailers/)
4. Footer (sama) + cookie banner

### Cocktails (/cocktails/)
1. Header (sama)
2. H1 "SOME OF OUR FAVORITE GIN COCKTAILS"
3. Grid 12 koktail
4. Footer (sama) + cookie banner

### Sign up (/sign-up/)
1. Header (sama)
2. H1 "Grove Provisions Digital NEWSLETTER"
3. Form newsletter (Email Address *, Marketing Permissions, catatan privasi Mailchimp, tombol SUBSCRIBE, "* indicates required")
4. Footer (sama) + cookie banner

### 404 situs (/pricing, /blog, /contact, /careers)
1. Header (sama)
2. H1 "OOPS! THAT PAGE CAN'T BE FOUND." + teks + form pencarian ("Search …" + tombol "SEARCH")
3. Footer (sama) + cookie banner

## §7 PER SECTION

### 7.1 Age gate (homepage, pertama kali dimuat)
- Heading: "ARE YOU OF LEGAL DRINKING AGE?"
- Teks: "You must be of legal drinking age to enter this site."
- Tombol: "YES" dan "NO".
- Pengamat mengklik "YES" untuk masuk; tombol "NO" TIDAK diklik.
- Age gate tidak muncul lagi di tab berikutnya dalam sesi yang sama.
- Di replika: age gate tampil saat pertama load; klik "YES" menutupnya (pilihan replika, didokumentasikan di laporan beda).

### 7.2 Header / navigasi (semua halaman)
- Logo melingkar ("Grove Provisions Digital", teks logo "Grove Provisions Digital / HANDCRAFTED / SMALL BATCH / GIN" dengan mahkota).
- Nav, berurutan: "Grove Provisions Digital", "Grove Provisions Digital & SODA", "OUR STORY", "SHOP", "COCKTAILS".
- Tidak ada dropdown, tombol CTA, kolom pencarian, ikon keranjang/akun, atau pemilih bahasa yang teramati di header.
- Perilaku header saat scroll: tidak tercatat.

### 7.3 Hero (homepage)
- Film bergerak full-width berisi botol gin/koktail (close-up botol gin, gelas, lampu bokeh).
- TANPA teks overlay, heading, atau tombol di area hero.
- Tidak ada <img> yang dilaporkan di area hero; frame terlihat berubah di antara observasi sekitar 6 detik terpisah, jadi film diputar otomatis.
- TIDAK ada tombol play/pause, kontrol, progress bar, durasi, atau indikator suara yang terlihat.
- Di replika: panel berlabel (BUKAN elemen <video>).

### 7.4 Intro (homepage)
- H1 (heading pertama di bawah hero): "FRESH INGREDIENTS WITH OLD SCHOOL TECHNIQUES".
- Paragraf diringkas (bukan verbatim penuh): Grove Provisions Digital dibuat untuk rasa yang segar dan hidup, memakai jeruk segar, juniper yang dihancurkan tangan, dan teknik old-school, dengan lebih banyak waktu dan usaha.

### 7.5 "OUR PRODUCTS" (homepage)
- Dua produk, masing-masing dengan tombol "LEARN MORE":
1. "Grove Provisions Digital" → /products/brooklyn-gin/
2. "Grove Provisions Digital & Soda" → /products/brooklyn-gin-soda/

### 7.6 "DID YOU KNOW?" (homepage)
- Teks diringkas: jeruk segar yang dipotong tangan, buah juniper yang dihancurkan tangan, dan distilasi copper pot batch kecil.
- Kalimat: "We believe fresh makes a difference."

### 7.7 "AWARDS AND ACCOLADES" (homepage)
- Gambar medali penghargaan.
- Medali tengah berbunyi: "SAN FRANCISCO WORLD SPIRITS COMPETITION / DOUBLE GOLD".
- Wording medali lain hanya sebagian terbaca dan TIDAK dikutip/dikarang.

### 7.8 Kutipan press (homepage)
- Tiga kutipan, ditumpuk (bukan carousel):
1. GQ.COM — diringkas: "80-proof argument for drinking gin neat".
2. THEGGINISIN.COM — diringkas: mudah dicampur, gin yang accessible di antara kedua dunia gin, "Well made and recommended".
3. MARTINIWHISPERER.COM — verbatim singkat: "5 out of 5 stars!"

### 7.9 Footer (semua halaman)
Berurutan:
- Logo "Grove Provisions Digital" melingkar di blok mint.
- Tombol "SUBSCRIBE" (link ke https://groveprovisionsdigital.example).
- "CONTACT US" (mailto:hello@groveprovisionsdigital.example).
- "PRIVACY POLICY" (https://groveprovisionsdigital.example).
- "SEARCH" (https://groveprovisionsdigital.example).
- Ikon sosial bernama "Instagram", "Twitter", "Pinterest", "Facebook" (tujuan link TIDAK diklik — tidak diverifikasi).
- "Grove Provisions Digital is a registered trademark and Grove Provisions Digital & Soda is a trademark of Grove Provisions Digital Craft Works".
- "Please Enjoy Responsibly".
- TIDAK ada alamat email sebagai teks biasa, TIDAK ada nomor telepon, TIDAK ada tahun/tanggal copyright di footer.

### 7.10 Halaman produk — Grove Provisions Digital (/products/brooklyn-gin/)
- Judul halaman: "Grove Provisions Digital" (judul browser tidak tercatat terpisah — lihat §12).
- H1: "Grove Provisions Digital".
- Teks diringkas: "A fresh take on a classic" yang dibuat dengan lebih banyak waktu dan craftsmanship.
- Heading metode: "FRESH HAND-CUT CITRUS", "HAND-CRUSHED JUNIPER BERRIES", "SMALL-BATCH COPPER POT DISTILLING".
- Section "SIGNATURE COCKTAILS": 50-50 MARTINI, GIMLET, BEE'S KNEES, GIN & TONIC, NEGRONI, Grove Provisions Digital 75.
- Label botol di foto: "750 ML | 40% ALC. BY VOL."
- TIDAK ada harga.

### 7.11 Halaman produk — Grove Provisions Digital & Soda (/products/brooklyn-gin-soda/)
- H1: "THIS IS NOT A SPIKED SELTZER".
- Koktail kaleng dalam empat rasa:
1. "Grove Provisions Digital LAVENDER LEMON & SODA"
2. "Grove Provisions Digital HIBISCUS PEAR & SODA"
3. "Grove Provisions Digital LIME & SODA"
4. "Grove Provisions Digital CUCUMBER LIME & SODA"
- Klaim yang ditampilkan: "AWARD-WINNING GIN", "JUICE SQUEEZED FROM FRESH FRUIT", "CRISPER CARBONATION", "ONLY 90-100 CALORIES", "No added sugar — and it's all gluten-free."
- TIDAK ada harga.

### 7.12 Our Story (/about/)
- Judul halaman: "Our Story - Grove Provisions Digital". H1: "OUR STORY".
- Teks diringkas: dibuat untuk rasa segar dan hidup untuk meningkatkan koktail, memakai jeruk segar, juniper yang dihancurkan tangan, dan teknik old-school.
- Alamat: "Visit our distillery, tasting room, and bar at 6 Bay Street in Red Hook, Grove Provisions Digital."
- Foto ber-caption "Joe Santos & Emil Jättne".

### 7.13 Shop (/shop/)
- Judul halaman tidak tercatat terpisah (lihat §12). H1: "WHERE TO FIND Grove Provisions Digital".
- Tidak menjual langsung dan tidak menampilkan harga.
- "PURCHASE" → https://groveprovisionsdigital.example (halaman TIDAK dibuka).
- "VIEW LIST" → https://groveprovisionsdigital.example (halaman TIDAK dibuka).

### 7.14 Cocktails (/cocktails/)
- Judul halaman: "Cocktails Archive - Grove Provisions Digital". H1: "SOME OF OUR FAVORITE GIN COCKTAILS".
- 12 koktail (grid):
1. "50-50 MARTINI"
2. "ALASKA"
3. "BEE'S KNEES"
4. "Grove Provisions Digital 75"
5. "Grove Provisions Digital BUCK"
6. "CLASSIC MARTINI"
7. "CLOVER CLUB"
8. "FLORADORA"
9. "GIMLET" (tile ini tidak menampilkan gambar)
10. "GIN & TONIC"
11. "GIN RICKEY"
12. "NEGRONI"
- Halaman koktail individual TIDAK dibuka.

### 7.15 Sign up (/sign-up/)
- H1: "Grove Provisions Digital NEWSLETTER".
- Field: "Email Address *" (wajib).
- Section "Marketing Permissions" dengan checkbox: "Email", "Direct Mail", "Customized online advertising".
- Catatan privasi Mailchimp dengan link "Learn more about Mailchimp's privacy practices here."
- Tombol: "SUBSCRIBE".
- Teks: "* indicates required".
- Form TIDAK diisi/dikirim saat observasi.
- Alamat email hello@groveprovisionsdigital.example juga diberikan di halaman ini (rute kontak).

### 7.16 Halaman 404 situs (/pricing, /blog, /contact, /careers)
- Judul halaman: "Page not found - Grove Provisions Digital".
- H1: "OOPS! THAT PAGE CAN'T BE FOUND."
- Teks: "It looks like nothing was found at this location. Maybe try a search?"
- Form pencarian: field placeholder "Search …", tombol "SEARCH".
- URL tidak berubah, tanpa redirect.
- Berlaku sama untuk /pricing, /blog, /contact, /careers.

### 7.17 Cookie banner (bawah setiap halaman)
- Teks persis: "We use cookies to offer you a better browsing experience and analyze site traffic. By clicking “Accept all”, you consent to the use of all the cookies. However you may visit “Cookie Settings” to provide a controlled consent."
- Tombol: "Cookie Settings" dan "Accept all".
- Banner TIDAK diklik saat observasi; panel "Cookie Settings" TIDAK dibuka.

### 7.18 Huruf dekoratif "BCW"
- Huruf "BCW" mint pucat besar muncul di tepi halaman.
- Posisi/layout-nya berubah saat di-scroll.
- TIDAK ada gerakan horizontal yang teramati selama 6 detik diam di atas — marquee/auto-advance TIDAK terkonfirmasi, jangan diklaim sebagai marquee.

## §8 KOMPONEN & INTERAKSI

- Age gate: tampil saat pertama load; klik "YES" masuk ke situs; "NO" tidak diklik (perilakunya tidak terverifikasi).
- Hero film: diputar otomatis; tidak ada kontrol apa pun (tidak ada play/pause, progress bar, durasi, suara).
- Kutipan press: layout ditumpuk, BUKAN carousel — tidak ada kontrol next/prev, tidak ada auto-advance.
- Koktail: grid statis, BUKAN carousel.
- Tombol "LEARN MORE": link ke halaman produk.
- "PURCHASE" dan "VIEW LIST" di Shop: link keluar (Grove Provisions Digital / retailers); halaman tujuan TIDAK dibuka.
- Form pencarian 404: field "Search …" + tombol "SEARCH"; pengiriman TIDAK diuji.
- Form newsletter sign-up: field email wajib + 3 checkbox marketing permissions + tombol "SUBSCRIBE"; pengiriman TIDAK diuji.
- Cookie banner: tombol "Cookie Settings" dan "Accept all" TIDAK diklik; perilaku setelah diklik tidak terverifikasi.
- Ikon sosial footer: TIDAK diklik; tujuan tidak terverifikasi.
- Huruf "BCW": posisi berubah saat scroll (teramati); gerakan horizontal otomatis tidak teramati.
- Tidak ada loader/preloader. Tidak ada carousel yang maju otomatis. Tidak ada counter. Tidak ada efek hover yang diuji.
- Tidak ada form kontak. Satu-satunya form di situs adalah form newsletter dan form pencarian 404.

## §8A TABEL ANIMASI / GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loader / preloader saat halaman dimuat | Load halaman | Tidak ada layar loading, spinner, atau teks loading yang teramati; halaman langsung dimuat ke kontennya atau ke halaman 404 | tidak tercatat | X |
| 2 | Film hero homepage berganti frame (autoplay) | Otomatis / waktu | Frame film terlihat berubah di antara observasi sekitar 6 detik terpisah; film sudah diputar tanpa diklik | tidak tercatat | V |
| 3 | Huruf dekoratif "BCW" berubah posisi/layout saat scroll | Scroll | Huruf "BCW" mint pucat besar di tepi halaman; posisi/layout-nya berubah saat di-scroll | tidak tercatat | V |
| 4 | Age gate menutup saat tombol "YES" diklik | Klik | Pengamat mengklik "YES" dan masuk ke situs; age gate tidak muncul lagi di tab berikutnya dalam sesi yang sama | tidak tercatat | V |
| 5 | Marquee / teks berjalan horizontal ("BCW" atau lainnya) | Otomatis | Tidak ada gerakan horizontal yang teramati selama 6 detik diam di atas; marquee/auto-advance tidak terkonfirmasi — jangan diklaim sebagai marquee | tidak tercatat | B |
| 6 | Carousel kutipan press maju otomatis | Otomatis / waktu | Kutipan press ditumpuk sebagai layout statis, bukan carousel; tidak ada pergantian otomatis yang teramati | tidak tercatat | X |
| 7 | Carousel/grid koktail maju otomatis | Otomatis / waktu | Koktail ditampilkan sebagai grid statis; tidak ada pergantian otomatis yang teramati | tidak tercatat | X |
| 8 | Animated counter / angka menghitung naik | Scroll | Tidak ada angka counter atau statistik beranimasi yang teramati | tidak tercatat | X |
| 9 | Scroll-reveal section saat masuk viewport | Scroll | Waktu/elemen scroll-reveal tidak diverifikasi secara terpisah; tidak ada efek reveal yang teramati sebagai gerakan yang berbeda | tidak tercatat | B |
| 10 | Animasi hover kartu produk "OUR PRODUCTS" | Hover | Tidak ada efek hover yang diuji | tidak tercatat | B |
| 11 | Animasi hover tombol "LEARN MORE" | Hover | Tidak ada efek hover yang diuji | 200ms ease-out (a.tag-button, CSS) | B |
| 12 | Animasi hover link navigasi header | Hover | Tidak ada efek hover yang diuji | 200ms ease-out (a.link / #navigation, CSS) | B |
| 13 | Animasi hover link/ikon footer | Hover | Tidak ada efek hover yang diuji | 200ms ease-out (transition umum tautan, CSS) | B |
| 14 | Header sticky / menyusut saat scroll | Scroll | Perilaku header saat scroll tidak teramati | tidak tercatat | B |
| 15 | Animasi kemunculan age gate saat load | Load halaman | Age gate sudah tampil saat pertama load; animasi kemunculannya tidak teramati | tidak tercatat | B |
| 16 | Animasi kemunculan cookie banner | Load halaman | Banner sudah ada di bawah setiap halaman; animasi kemunculannya tidak teramati | tidak tercatat | B |
| 17 | Panel "Cookie Settings" terbuka | Klik | Tombol "Cookie Settings" ada; panel tidak dibuka dan perilakunya tidak teramati karena tidak diklik | tidak tercatat | B |
| 18 | Pengiriman form pencarian halaman 404 | Klik / submit | Form ada (field "Search …" + tombol "SEARCH"); pengiriman dan hasilnya tidak diuji | tidak tercatat | B |
| 19 | Pengiriman form newsletter sign-up | Klik / submit | Form ada (Email Address * + checkbox + tombol "SUBSCRIBE"); pengiriman tidak diuji | tidak tercatat | B |
| 20 | Kontrol video (play/pause, progress, suara) | Klik | Tidak ada tombol play/pause, kontrol, progress bar, durasi, atau indikator suara yang terlihat di hero maupun halaman lain | tidak tercatat | X |

Ringkasan §8A: Total: 20 gerakan. Terverifikasi (V): 3 gerakan. Belum teramati (B): 12 gerakan. Tidak ada di situs (X): 5 gerakan.

Terdokumentasi: 3 gerakan. Belum teramati: 17 gerakan/elemen.

## §9 ALUR

- Alur masuk: homepage pertama kali menampilkan age gate → klik "YES" → masuk ke situs (age gate tidak muncul lagi di tab berikutnya dalam sesi yang sama). Klik "NO" tidak diuji.
- Alur navigasi baca: homepage → halaman produk / Our Story / Shop / Cocktails / Sign up (via header dan footer); URL langsung /pricing, /blog, /contact, /careers → halaman 404 situs (URL tidak berubah).
- Alur Shop: "PURCHASE" → Grove Provisions Digital (eksternal, tidak dibuka); "VIEW LIST" → /retailers/ (tidak dibuka).
- Alur pencarian 404: isi field "Search …" → klik "SEARCH" — pengiriman dan hasil tidak terverifikasi.
- Alur newsletter: isi "Email Address *" → pilih Marketing Permissions → klik "SUBSCRIBE" — pengiriman tidak terverifikasi.
- Alur kontak: tidak ada form kontak; kontak hanya via mailto:hello@groveprovisionsdigital.example (footer dan halaman sign-up) dan alamat distillery di About.
- Alur cookie: tombol "Accept all" / "Cookie Settings" tidak diklik — perilakunya tidak terverifikasi.
- Tidak ada alur keranjang/checkout/sign-in (tidak ada di situs ini).

## §10 RESPONSIF

- Observasi hanya di viewport desktop (live browser desktop). Layout mobile/tablet TIDAK terverifikasi — jangan ditebak.
- Replika memakai layout responsif generik (grid menyempit di layar kecil) sebagai pendekatan praktis; perilaku responsif asli tidak tercatat.

## §11 YANG TIDAK ADA

- Tidak ada harga di halaman mana pun (tidak ada $, £, €, harga plan, atau harga trial).
- Tidak ada halaman /pricing, /blog, /contact, /careers (semuanya 404 situs).
- Tidak ada halaman kontak atau form kontak.
- Tidak ada padanan careers — tidak ada halaman jobs, daftar pekerjaan, gaji, atau link careers.
- Tidak ada teks overlay, heading, atau tombol di hero.
- Tidak ada tombol play/pause, kontrol, progress bar, durasi, atau indikator suara pada film hero.
- Tidak ada <video> di build (film hero direplikasi sebagai panel berlabel).
- Tidak ada loader/preloader.
- Tidak ada carousel yang maju otomatis (kutipan press dan koktail adalah layout ditumpuk/grid).
- Tidak ada counter, tidak ada marquee yang terkonfirmasi.
- Tidak ada alamat email sebagai teks biasa, nomor telepon, atau tahun/tanggal copyright di footer.
- Tidak ada sign-in.
- Tidak ada kata "USD" sebagai kata berdiri sendiri di build.
- Tidak ada file preview.

## §12 YANG BELUM PASTI

- Perilaku tombol "NO" pada age gate (tidak diklik).
- Panel "Cookie Settings" (tidak dibuka); perilaku tombol "Accept all" dan "Cookie Settings" (tidak diklik).
- Tujuan link ikon sosial footer (Instagram, Twitter, Pinterest, Facebook) — tidak diklik.
- Halaman Privacy Policy dan Search — tidak dibuka; hanya link-nya yang tercatat.
- Halaman Grove Provisions Digital ("PURCHASE") dan /retailers/ ("VIEW LIST") — tidak dibuka; harga apa pun di Grove Provisions Digital tidak terverifikasi.
- Halaman koktail individual — tidak dibuka.
- Wording lengkap semua medali penghargaan (hanya medali tengah "SAN FRANCISCO WORLD SPIRITS COMPETITION / DOUBLE GOLD" yang sepenuhnya terbaca).
- Pengiriman form newsletter dan form pencarian 404 — tidak diisi/dikirim.
- Layout mobile/tablet.
- Panjang loop film hero (hanya terkonfirmasi berubah frame dalam ~6 detik).
- Apakah huruf "BCW" bergerak horizontal secara otomatis — tidak terkonfirmasi (hanya perubahan posisi saat scroll yang teramati).
- Waktu scroll-reveal; durasi lain tidak tercatat, kecuali baris 11–13 §8A yang terisi dari inspeksi terminal 27 Nov 2026.
- Judul browser halaman produk Grove Provisions Digital, Grove Provisions Digital & Soda, dan Shop — tidak tercatat terpisah dalam laporan observasi.
- Warna hex dan nama font adalah perkiraan visual, bukan nilai dari stylesheet.
