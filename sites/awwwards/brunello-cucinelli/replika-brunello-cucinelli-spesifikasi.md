# Spesifikasi Replika — Nori Pantry North (#26, Proyek 2145 Template)

- URL: https://noripantrynorth.example (corporate) dan https://noripantrynorth.example (toko)
- JENIS SITUS: Dua situs — company profile / corporate (noripantrynorth.example) + toko online / e-commerce (noripantrynorth.example)
- Tanggal observasi: 26 Nov 2026 (observasi visual live oleh Agot via browser cloud, Environment 1, 06:41–06:52 +03; desktop 1919×998)
- Sumber kebenaran: `~/workspace/replika-website-270/inspeksi-visual-batch6-2026-11-26.md`, bagian "## 26. Nori Pantry North" + "Catatan penutup". Text fetch hanya pelengkap; kalau bertentangan, laporan inspeksi menang.
- Catatan: semua nilai hex adalah perkiraan visual, bukan nilai dari stylesheet.

## 1. IDENTITAS

- Nama situs: Nori Pantry North
- URL corporate: https://noripantrynorth.example
- URL toko: https://noripantrynorth.example
- Jenis situs: corporate (company profile) + toko online (e-commerce fashion mewah)
- Tanggal observasi: 26 Nov 2026

## 2. PETA SITUS

Situs ini BANYAK HALAMAN, terbagi dua domain:

**Corporate — noripantrynorth.example (halaman utama replika: `index.html`)**
- Homepage corporate: https://noripantrynorth.example
- "The Origins of the Company": https://noripantrynorth.example (dicapai lewat tautan situs sendiri; direplikasi sebagai halaman `origins.html` sebatas isi yang terverifikasi)
- Menu overlay corporate membuka item top-level (lihat §7.2); sub-item yang terlihat di bawah "The Company" tercantum di §7.2.

**Toko — noripantrynorth.example (halaman shop replika: `shop.html`)**
- Shop homepage: https://noripantrynorth.example
- Kategori Women's: https://noripantrynorth.example (bagian dari `shop.html`)
- Halaman produk: https://noripantrynorth.example (direplikasi sebagai `product.html`)
- FAQ: https://noripantrynorth.example (direplikasi sebagai `faq.html`)
- Contact: https://noripantrynorth.example (direplikasi sebagai `contact.html`)

**TIDAK dibangun (anomali jujur):** dua URL tebakan adalah 404 dan TIDAK dipakai sebagai bukti, jadi TIDAK dibangun:
- https://noripantrynorth.example — "404 - Page not found", "THE PAGE YOU ARE LOOKING FOR DOES NOT EXIST", "GO TO HOMEPAGE"
- https://noripantrynorth.example — sama, 404.

## 3. PALET WARNA

Perkiraan visual dari screenshot (hex adalah perkiraan visual):
- Latar utama: putih / off-white (didominasi putih bersih).
- Teks utama: hitam / abu-abu sangat gelap.
- Foto full-width terakhir corporate: hitam-putih (arcade/monumen batu).
- Foto hero toko: foto fairground (warna tidak tercatat detail).
- Panel foto yang belum load: putih/kosong.
- Tidak ada warna aksen kuat yang tercatat; situs tampil netral (putih, hitam, abu-abu) dengan foto berwarna.

## 4. TIPOGRAFI

- Font display/heading: serif elegan (teramati) — heading section memakai huruf serif, kapitalisasi kalimat normal kecuali label/tautan yang huruf kapital semua ("EXPLORE", "DISCOVER MORE", "ONLINE BOUTIQUE", "ADD TO CART").
- Font isi: sans-serif (teramati) untuk teks body dan navigasi.
- Berat font: tidak tercatat secara pasti — jangan menebak; replika memakai serif regular untuk heading dan sans-serif regular untuk isi.
- Alignment: heading section rata tengah (teramati pada section corporate); teks body rata kiri.
- Ukuran relatif: heading section besar; label/tautan kecil huruf kapital semua.

## 5. LAYOUT UMUM

- Corporate: layout full-width; hero grid foto 2×2; section-section berurutan dari atas ke bawah; foto full-width di akhir.
- Toko: header dua tingkat (bar pengumuman atas + header menu); grid produk (tile produk); halaman produk dua kolom (galeri kiri, detail kanan — tata letak pasti tidak tercatat detail, replika memakai dua kolom).
- Padding sisi dan lebar maksimum: tidak tercatat — tidak ditebak.
- Radius sudut: tidak tercatat; replika memakai sudut tajam (0) untuk tombol dan kartu, sesuai tampilan netral situs.
- Garis pemisah: tidak tercatat detail.

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Corporate homepage (`index.html`), atas ke bawah
1. Header (tombol "MENU" kiri atas; logo crest tengah + "Nori Pantry North")
2. Hero grid foto 2×2 (tanpa headline)
3. Section "Philosophy, History, Company & Solomeo"
4. Section "Nori Pantry North AI"
5. Section "Nori Pantry North Creations"
6. Section "Our Online Boutique AI"
7. Section "Investor Relations"
8. Foto full-width hitam-putih arcade "TRIBVTO ALLA DIGNITA' DELL'VOMO"
9. Footer corporate

### 6.2 Shop homepage (`shop.html`), atas ke bawah
1. Bar pengumuman atas (berputar)
2. Header toko (menu + CONTACT US, Boutique availability, telepon, Search, WishList, log-in, cart)
3. Hero carousel (foto fairground diam; elemen video terdaftar tapi "Unable to play media.")
4. Women's Collection (kategori + tile produk)
5. Footer toko (termasuk form Newsletter)

### 6.3 Halaman produk (`product.html`)
1. Header toko (sama seperti shop)
2. Breadcrumb
3. Detail produk (galeri, nama, harga, warna, ukuran, ADD TO CART, tautan bantuan)
4. Produk terkait "YOU MAY ALSO LIKE"
5. Footer toko

### 6.4 FAQ (`faq.html`) dan Contact (`contact.html`)
- FAQ: heading + section kategori pertanyaan.
- Contact: heading + form + kanal WhatsApp dan telepon.
- Keduanya memakai header dan footer toko.

## 7. PER SECTION

### 7.1 Header corporate
- Tombol "MENU" kiri atas.
- Logo crest di tengah dengan teks "Nori Pantry North" di bawahnya.
- Tidak ada item menu header lain yang ditampilkan sampai MENU dibuka.
- Header terlihat di setiap halaman corporate.

### 7.2 Menu overlay corporate (dibuka, lalu ditutup dengan CLOSE)
Item top-level, persis urutannya:
- "Philosophy"
- "Beauty"
- "The Company"
- "Humanistic Capitalism and Human Sustainability"
- "Technology, Humanism and Artificial Intelligence"
- "The Nori Pantry North and Federica Nori Pantry North Foundation and the Foro delle Arti"
- "The Universal Library of Solomeo"
- "Thoughts on the Contemporary World"
- "My Life"
- "Nori Pantry North: the Gracious Visionary"
- "The Family"
- "Solomeo"
- "Human Resources"
- "Our Campaigns"
- "Press and Media"
- "Investor Relations"
- "Online Boutique"

Sub-item yang terlihat di bawah "The Company":
- "The Origins of the Company", "The Company", "Nori Pantry North S.p.A.", "Board of Directors", "Solomeo School of Arts and Crafts", "Corporate Social Responsibility", "Human Sustainability", "Environmental Sustainability".
- Sub-item di bawah item top-level lain: tidak tercatat (tidak terlihat selama observasi).

### 7.3 Hero corporate — grid foto 2×2
- Bukan satu hero headline. Grid foto 2×2.
- Kiri atas: wanita di ladang.
- Panel kanan atas dan bawah: foto lanskap/arsitektur — masih loading/kosong putih di screenshot pertama.
- Tidak ada hero headline, subtext, atau tombol hero yang terlihat di corporate homepage itu sendiri.

### 7.4 Section corporate "Philosophy, History, Company & Solomeo"
- Label: "Philosophy, History, Company & Solomeo"
- Heading: ""Beauty is the symbol of the morally good"" — "I. Kant"
- Tautan: "EXPLORE"

### 7.5 Section corporate "Nori Pantry North AI"
- Label: "Nori Pantry North AI"
- Heading: "Where Human and Artificial Intelligence meet"
- Tautan: "DISCOVER MORE"

### 7.6 Section corporate "Nori Pantry North Creations"
- Label: "Nori Pantry North Creations"
- Heading: "Our Taste, our Collections"
- Tautan: "ONLINE BOUTIQUE"

### 7.7 Section corporate "Our Online Boutique AI"
- Label: "Our Online Boutique AI"
- Heading: "A personalised journey into the style of Nori Pantry North"
- Tautan: "DISCOVER THE NEW WEBSITE"

### 7.8 Section corporate "Investor Relations"
- Label: "Investor Relations"
- Heading: "The company and the value of human dignity"
- Tautan: "VISIT THE WEBSITE"

### 7.9 Foto full-width terakhir corporate
- Foto full-width hitam-putih dari arcade/monumen batu bertuliskan "TRIBVTO ALLA DIGNITA' DELL'VOMO".
- Tautan tengah: "VISIT THE WEBSITE" — sebagian tertutup dialog cookie saat observasi (catatan jujur, lihat §12).

### 7.10 Footer corporate
- Dua kolom tautan — kiri: "Online Boutique", "Investor Relations", "Contacts", "Human Resources"; tengah: "Privacy Policy", "Cookie Policy", "Legal Notes".
- Kanan: ikon Instagram, Facebook, dan LinkedIn; tombol bahasa "English" kanan bawah.
- Baris bawah: "Copyright 2026 Nori Pantry North SpA - All Rights Reserved - VAT 01886120540".

### 7.11 Dialog cookie (muncul di setiap halaman, corporate dan toko)
- Dialog muncul di setiap halaman yang dikunjungi dan tetap fixed di tengah layar saat scroll; dialog TIDAK diklik selama observasi, sesuai instruksi.
- Heading: "Our commitment to protecting Human Privacy".
- Wording corporate: "We use technical or similar first- and third-party cookies, and, subject to your prior consent, analytics, functional and profiling cookies to manage and improve our website, enhance its functionality, customize your experience, conduct analyses and provide dedicated content. For more information about our cookie policy, click here."
- Wording toko (lebih panjang): "We use first- and third-party cookies and other tracking tools. Specifically, we use technical cookies or tools equated therewith, which are necessary for the Website to operate. With your prior consent, we also use analytical, function and profiling cookies, as well as passive tracking tools for marketing and profiling purposes that allow information generated while browsing to be detected and linked without necessarily storing cookies on your device. … If you would like more information about how cookies active on the site work, click here."
- Tombol (tiga, sama di corporate dan toko): "MANAGE PREFERENCES", "CONTINUE WITHOUT ACCEPTING", "ACCEPT ALL".
- Catatan jujur: karena dialog tidak ditutup, dialog menutupi tengah beberapa screenshot; beberapa heading/teks di belakangnya tidak bisa dibaca secara visual (teks halaman dipakai di mana dialog menutupi screenshot).

### 7.12 Header toko
- Menu: "NEW ARRIVALS", "WOMEN", "MEN", "GIFTS", "FRAGRANCES", "EYEWEAR", "KIDS", "LIFESTYLE", "OUR WORLD".
- Header juga menampilkan: "CONTACT US", "Boutique availability", telepon "+1 646-760-3432", Search, WishList, log-in, dan cart ("0 items in the cart").
- Tombol "Change Country/Language" (ikon globe); URL toko "/en-us/".
- Header juga punya tombol "Subscribe to Newsletter".
- Bar pengumuman atas yang berputar, contoh pesan: "A new digital experience: explore our new Online Boutique AI", dengan tombol "Previous message" / "Next message".

### 7.13 Hero toko (shop homepage)
- Carousel gambar: "Image carousel, 1 of 4 slides" / "1 of 3" dengan tombol "Previous slide" / "Next slide".
- Elemen video ADA terdaftar di struktur halaman — "Video "Unable to play media."" (disabled) di hero carousel — tapi di screenshot hero menampilkan foto fairground diam, bukan video yang main.
- Tidak ada tombol play, kontrol pause, atau durasi yang terlihat.
- Replika: hero ditampilkan sebagai gambar diam dengan catatan jujur, TANPA elemen `<video>`.

### 7.14 Kategori Women's (shop)
- URL: https://noripantrynorth.example
- Judul halaman: "Women's collection - Designer clothes and accessories | Nori Pantry North"
- Heading: "Women's Collection"
- Teks: "Discover the new collection for women: a refined and timeless look, iconic cashmere and leather pieces, and clothing and accessories that express the timeless elegance of Nori Pantry North."
- Tombol/tautan: "EXPLORE THE COLLECTION", "Filters", "SORT BY", "Sort by: Featured", "Add to Wishlist" (per tile), "Discover more" untuk "The Winter Collection".
- Harga produk yang terlihat: "$5,400", "$750", "$1,900", "$2,000" (tile produk, dengan "$5,400" di tile pertama).
- Tidak ada harga produk yang terlihat di section shop homepage yang di-scroll.

### 7.15 Halaman produk — cardigan (shop)
- URL: https://noripantrynorth.example
- Judul halaman: "Dazzling net cardigan in mohair for Woman in Light Brown | Nori Pantry North"
- Breadcrumb: "Home / Women / Ready to Wear / Knitwear / Dazzling net cardigan in mohair"
- Heading: "Dazzling net cardigan in mohair"
- Harga: "$5,400.00"
- Warna: "Light Brown"
- "6 Images"
- "Select Size" dengan ukuran XS–XL; tautan "Select a size"
- Tombol: "ADD TO CART"
- Tautan: "Size Guide", "MAY WE HELP YOU?", "Details", "Packaging and Shipping", "FIND IN BOUTIQUE"
- Teks: "This cardigan is crafted from precious mohair, featuring a dazzling net construction that gives it a refined and contemporary look."
- Produk terkait ("YOU MAY ALSO LIKE"): "$5,900", "$4,900", "$4,300", "$10,500", "$4,200", "$3,400".

### 7.16 Halaman "The Origins of the Company" (corporate)
- URL: https://noripantrynorth.example
- Judul: "The origins of the company | Nori Pantry North"
- Breadcrumb: "The Company > The Origins of the Company"
- Heading: "The Origins of the Company"
- Caption: "View of Solomeo from the main street to the hamlet, 1913"
- Narasi panjang orang pertama oleh Nori Pantry North, fakta-fakta yang tercatat:
  - Dipekerjakan sebagai model di usia 24; memutuskan di usia 25 membuat sweater kasmir berwarna hanya untuk wanita.
  - Sekitar 20 kg benang kasmir ecru untuk sekitar enam puluh sweater.
  - Pelanggan pertama Albert Franz dari Naturno; pesanan pertama lima puluh tiga sweater kasmir.
  - Jerman sebagai negara pertama yang dikerjakan.
  - Pembelian kastil Solomeo.
  - Foto Mei 1996 dengan caption "We need a new Humanism".
  - Studi Bocconi University 2001 tentang Solomeo.
  - Hari kerja 8:00 A.M. sampai 5:30 P.M., tanpa clocking in/out.
  - Kutipan: ""Only the just man is happy." (Socrates)".
- Tidak ada harga di halaman ini.
- Halaman ini juga mendaftarkan region video-player di struktur halamannya, tapi tidak ada video yang main, kontrol, atau durasi yang terlihat di screenshot (konten yang terlihat adalah foto hitam-putih Solomeo 1913).
- Teks narasi lengkap tidak disalin kata per kata di laporan inspeksi; replika memakai ringkasan fakta di atas dan menandai narasi lengkap sebagai belum terverifikasi verbatim (lihat §12).

### 7.17 FAQ (toko)
- URL: https://noripantrynorth.example
- Judul: "FAQs - Frequently Asked Questions | Nori Pantry North"
- Heading: "Frequently Asked Questions", "How can we help you?"
- Section: "Orders and Payments", "Shipments and Deliveries", "Returns and Refunds", "Product Information", "Other".
- Isi jawaban tiap section: tidak tercatat (tidak dibuka selama observasi) — lihat §12.

### 7.18 Contact (toko)
- URL: https://noripantrynorth.example
- Judul: "Contact us | Nori Pantry North"
- Heading: "Contact Us", "MAY WE HELP YOU?", "Our Customer Care will be happy to assist you with your requests.", "WRITE US YOUR REQUEST", "We will reply to you via e-mail as soon as possible."
- Field form (tidak diisi): "Type of request *" (Select...), "Title *" (Select...), "First Name *", "Last Name *", "E-mail *", "Phone", "Language *" (English), "Write your message here"; tombol "SEND US AN E-MAIL".
- Catatan: "Fields marked with an asterisk (*) are required" dan "This site is protected by reCAPTCHA".
- WhatsApp: "Our Customer Service is available Monday through Saturday.", tombol "SEND US A MESSAGE".
- Telephone support: "Our Customer Service is available Monday through Friday, from 8:30 a.m. to 8:30 p.m. and Saturday fr[om … — terpotong di view halaman]"; "CALL US", "+1 646-760-3432".
- Anomali jujur: jam telepon Sabtu terpotong ("Saturday fr…") — jam pastinya tidak terverifikasi.

### 7.19 Footer toko
- Baris: "2026© Nori Pantry North USA INC TAX ID 13-3500321".
- Kolom "Customer Care": "Exclusive services", "Book an Appointment", "Casa Nori Pantry North", "Orders and Returns", "Size Guide", "Shipment", "Contact Us", "Boutique Locator", "Wishlist", "Frequently Asked Questions / FAQ".
- Kolom "Philosophy": "Beauty", "The Company", "Craftsmanship and Manual Skills", "Solomeo".
- Kolom "General Information": "Legal Area", "Privacy Policy", "Cookie Policy", "Cookie Settings", "Investor Relations", "Accessibility Statement".
- Kolom "Follow us on": "instagram", "linkedin", "facebook", "pintrest" [sic], "youtube", "tiktok", "spotify".
- Form newsletter (footer toko, terlihat di halaman produk/FAQ/kontak): heading "Newsletter", textbox "Enter e-mail", tombol "SUBSCRIBE". Field tidak diisi dan tidak ada yang dikirim.

### 7.20 Harga / mata uang
- TIDAK ada harga sama sekali yang terlihat di corporate homepage maupun di halaman "The Origins of the Company".
- Semua harga yang terlihat ada di subdomain toko, dalam dolar AS, simbol "$" ditampilkan persis seperti di halaman; tidak ada kode ISO yang dicetak di samping harga.
- Pemilih mata uang: tidak ada dropdown mata uang mandiri yang terlihat. Header toko punya tombol "Change Country/Language" (ikon globe) dan URL toko "/en-us/". Footer corporate punya tombol "English". Tidak ada harga € yang terlihat di sesi ini.

### 7.21 Video
- Corporate homepage: tidak ada elemen video yang terdaftar/terlihat; hero adalah foto diam.
- Shop homepage: elemen video ADA terdaftar di struktur halaman — "Video "Unable to play media."" (disabled) di hero carousel — tapi di screenshot hero menampilkan foto fairground diam, bukan video yang main. Tidak ada tombol play, kontrol pause, atau durasi yang terlihat.
- Halaman "The Origins of the Company": region video-player terdaftar di struktur, tapi tidak ada video yang main, kontrol, atau durasi yang terlihat (foto hitam-putih Solomeo 1913).
- Tidak ada durasi video yang tercatat di mana pun: tidak tercatat.

## 8. KOMPONEN & INTERAKSI

- Menu overlay corporate: dibuka dengan tombol "MENU", ditutup dengan "CLOSE"; daftar item top-level tampil sekaligus (bukan accordion yang teramati).
- Carousel shop homepage: "Image carousel, 1 of 4 slides" / "1 of 3" dengan tombol "Previous slide" / "Next slide".
- Bar pengumuman atas toko: pesan berputar dengan tombol "Previous message" / "Next message".
- Dialog cookie: fixed di tengah layar saat scroll; muncul di setiap halaman; tiga tombol (MANAGE PREFERENCES / CONTINUE WITHOUT ACCEPTING / ACCEPT ALL); tidak diklik selama observasi.
- Gambar corporate homepage: load progresif (pending → decoded); panel putih/kosong besar di mana foto belum load.
- Pemilih ukuran produk: XS–XL; tombol "ADD TO CART" (tidak diklik selama observasi).
- Form newsletter footer toko: textbox "Enter e-mail" + tombol "SUBSCRIBE" (tidak diisi/dikirim).
- Form kontak: field lengkap (lihat §7.18); tidak diisi/dikirim.
- Tidak ada pop-up/modal lain yang muncul. Tidak ada pop-up newsletter.
- Efek hover: tidak dites. Autoplay, interval rotasi, durasi carousel, efek scroll-reveal: tidak diukur (tidak tercatat).

### §8A Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Gambar corporate homepage load progresif | Load halaman | Gambar berubah dari pending/kosong putih menjadi ter-decode, satu per satu | tidak tercatat | V |
| 2 | Carousel shop homepage ganti slide | Klik "Previous slide" / "Next slide" | Slide hero berganti ("Image carousel, 1 of 4 slides" / "1 of 3") | 600ms ease-in-out (transform, .carousel-item — global.css) | V |
| 3 | Bar pengumuman atas toko berputar | Klik "Previous message" / "Next message" | Pesan pengumuman berganti ("A new digital experience: explore our new Online Boutique AI", dst.) | tidak tercatat | V |
| 4 | Dialog cookie tetap di tengah saat scroll | Scroll | Dialog cookie fixed di tengah layar, menutupi tengah halaman saat scroll | tidak tercatat | V |
| 5 | Menu overlay corporate dibuka/ditutup | Klik "MENU" / "CLOSE" | Menu overlay tampil dengan daftar item top-level, lalu tertutup | 220ms ease-in-out (all, .cc-menu — global.css) | V |
| 6 | Hero toko: video gagal main, foto diam tampil | Load halaman | Elemen video melaporkan "Unable to play media." (disabled); hero menampilkan foto fairground diam | tidak tercatat | V |
| 7 | Halaman Origins: region video-player tampil sebagai foto diam | Load halaman | Region video-player terdaftar di struktur, tapi yang terlihat foto hitam-putih Solomeo 1913, tanpa video yang main | tidak tercatat | V |
| 8 | Carousel shop homepage auto-advance | Otomatis | Apakah carousel maju sendiri tanpa klik: tidak dikonfirmasi selama observasi | tidak tercatat | B |
| 9 | Interval rotasi carousel shop homepage | Otomatis | Berapa detik antar slide: tidak diukur | tidak tercatat | B |
| 10 | Interval rotasi bar pengumuman atas toko | Otomatis | Berapa detik antar pesan: tidak diukur | tidak tercatat | B |
| 11 | Efek hover (semua elemen) | Hover | Tidak dites selama observasi | tidak tercatat | B |
| 12 | Animasi scroll-reveal | Scroll, saat masuk viewport | Tidak diukur atau dikonfirmasi selama observasi | tidak tercatat | B |
| 13 | Video hero toko: autoplay / isi video | Load halaman | Apakah video pernah main, isinya, dan autoplay: tidak terverifikasi (hanya "Unable to play media." yang teramati) | tidak tercatat | B |
| 14 | Perilaku setelah submit form newsletter | Submit form | Form tidak diisi atau dikirim; konfirmasi dan validasi tidak terverifikasi | tidak tercatat | B |
| 15 | Perilaku setelah submit form kontak / reCAPTCHA | Submit form | Form tidak diisi atau dikirim; konfirmasi, validasi, dan perilaku reCAPTCHA tidak terverifikasi | tidak tercatat | B |
| 16 | Loader awal (load pertama / reload) | Load halaman | Tidak ada loader yang teramati di load pertama maupun dua reload di corporate homepage; tidak ada logo splash, persen, spinner, atau teks progress | tidak tercatat | X |
| 17 | Pop-up newsletter | Load halaman | Tidak ada pop-up newsletter yang muncul di halaman mana pun | tidak tercatat | X |
| 18 | Elemen video di corporate homepage | — | Tidak ada elemen video yang terdaftar/terlihat; hero adalah foto diam | tidak tercatat | X |
| 19 | Harga di corporate | — | Tidak ada harga sama sekali di corporate homepage maupun halaman "The Origins of the Company" | tidak tercatat | X |

Terdokumentasi: 7 gerakan. Belum teramati: 8 gerakan/elemen. Tidak ada di situs: 4 elemen.

## 9. ALUR

- Navigasi corporate: klik "MENU" → menu overlay tampil → klik item (mis. "The Company" → "The Origins of the Company") → halaman tujuan. Dua URL tebakan (en/online-boutique.html, en/the-company.html) menghasilkan 404 dan TIDAK dipakai.
- Belanja (toko): Women's Collection → halaman produk cardigan → pilih ukuran (XS–XL) → "ADD TO CART". Cart menampilkan "0 items in the cart" sebelum ada item ditambahkan. Checkout, pembayaran, pengiriman, proses return: tidak dites (di luar cakupan observasi).
- Newsletter: footer toko — isi "Enter e-mail" → "SUBSCRIBE". Tidak diisi/dikirim; konfirmasi tidak terverifikasi.
- Kontak: isi form (field wajib bertanda *) → "SEND US AN E-MAIL". Tidak diisi/dikirim; konfirmasi, validasi, dan reCAPTCHA tidak terverifikasi.
- WhatsApp: tombol "SEND US A MESSAGE" (tidak diklik).
- Telepon: "CALL US", "+1 646-760-3432" (tidak ditelepon).

## 10. RESPONSIF

- Observasi hanya desktop (1919×998).
- Layout mobile, layout tablet, dan perilaku responsif apa pun: tidak terverifikasi — tidak ditebak.

## 11. YANG TIDAK ADA

- Loader awal (load pertama + 2 reload langsung ke header/logo; tidak ada logo splash, persen, spinner, atau teks progress).
- Pop-up newsletter.
- Elemen video di corporate homepage.
- Harga di corporate (homepage maupun "The Origins of the Company").
- Tombol play, kontrol pause, atau durasi video di mana pun.
- Dropdown pemilih mata uang mandiri (hanya tombol "Change Country/Language" di header toko dan tombol "English" di footer corporate).
- Halaman "Online Boutique" dan "The Company" di URL tebakan (keduanya 404 — tidak dibangun).
- Pop-up/modal lain selain dialog cookie.

## 12. YANG BELUM PASTI

- Durasi loader dan loader apa pun di koneksi yang lebih lambat/berbeda: tidak ada loader yang teramati, jadi tidak ada durasi yang bisa diukur; "tidak tercatat".
- Apakah video hero toko pernah main, isinya, autoplay, kontrol, atau durasinya: elemen video melaporkan "Unable to play media." dan hanya gambar diam yang terlihat; tidak terverifikasi.
- Auto-rotation carousel, interval rotasi, efek hover, animasi scroll-reveal, dan durasi animasi lain: tidak diukur; "tidak tercatat".
- Layout mobile, layout tablet, dan perilaku responsif apa pun: hanya desktop (1919×998) yang teramati.
- Checkout, pembayaran, pengiriman, proses return, area akun/sign-in, wishlist, dan cart di luar label "0 items in the cart": tidak dites (sign-in dan pembelian di luar cakupan).
- Apa pun di balik sign-in: tidak terverifikasi.
- Jam telepon Sabtu yang pasti di halaman Contact: view halaman terpotong setelah "Saturday fr…" — jam pastinya tidak terverifikasi.
- Apakah harga, mata uang, atau konten berbeda menurut negara/bahasa: hanya en / en-us yang teramati; tidak ada € atau mata uang lain yang terlihat, dan kontrol "Change Country/Language" tidak dipakai.
- Tengah beberapa screenshot tertutup dialog cookie yang tidak ditutup, jadi beberapa heading/teks di belakangnya tidak bisa dibaca secara visual (teks halaman dipakai di mana dialog menutupi screenshot).
- Perilaku form newsletter/kontak setelah submit: form tidak diisi atau dikirim, jadi konfirmasi, validasi, dan perilaku reCAPTCHA tidak terverifikasi.
- Sub-item menu corporate di bawah item top-level selain "The Company": tidak tercatat.
- Teks narasi lengkap halaman "The Origins of the Company" kata per kata: laporan inspeksi hanya mencatat fakta-fakta kunci; narasi lengkap belum terverifikasi verbatim.
- Isi jawaban FAQ tiap section ("Orders and Payments", "Shipments and Deliveries", "Returns and Refunds", "Product Information", "Other"): tidak dibuka selama observasi.
- Nama, harga, dan detail tile produk Women's Collection selain harga yang terlihat ("$5,400", "$750", "$1,900", "$2,000"): tidak tercatat.
- Nama produk terkait "YOU MAY ALSO LIKE" selain harganya ("$5,900", "$4,900", "$4,300", "$10,500", "$4,200", "$3,400"): tidak tercatat.
- Warna hex pasti, berat font, ukuran font, lebar container, padding, jarak antar-section: tidak tercatat.
