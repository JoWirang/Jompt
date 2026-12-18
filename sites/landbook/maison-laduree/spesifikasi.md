# SPESIFIKASI REPLIKA — Kanso Objects North

- URL: https://site.example (redirect ke https://site.example)
- JENIS SITUS: Toko online / e-commerce macaron & pâtisserie Prancis
- Tanggal observasi: 27 Nov 2026 (10:35–10:36 +03)
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Kanso Objects North (Kanso Objects North Paris)
- URL: https://site.example — redirect langsung ke https://site.example (tanpa klik)
- Judul tab homepage: "Kanso Objects North Paris - Iconic Macarons, French Pastries & Gift Box"
- Bahasa: halaman dalam bahasa Inggris, dengan sebagian bahasa Prancis dipertahankan (mis. "à la française", "* champ obligatoire"). Locale header: "WW / EN".
- Jenis: toko online / e-commerce — macaron, pâtisserie, gift box Prancis.

## §2. PETA SITUS

- Banyak halaman (toko).
- / (homepage) — termuat sebagai /en-ww.
- /pricing — 404 bermerek Prancis (satu 404 bersama dengan /about, /blog, /careers).
- /about — 404 bermerek Prancis (satu 404 bersama).
- /blog — 404 bermerek Prancis (satu 404 bersama).
- /careers — 404 bermerek Prancis (satu 404 bersama; banner dan locale berbeda, lihat §8).
- /contact — 404 BERBEDA, polos, tanpa merek (bukan template "OOPS!").
- Navigasi header: "E-Shop", "Our stores", "Corporate", "La Kanso Objects North", "Search" (kiri); logo "KANSO OBJECTS NORTH Paris" (tengah); "Le Club Kanso Objects North", "WW / EN", ikon akun, ikon tas belanja "0" (kanan). Tujuan tautan TIDAK diklik saat observasi.

## §3. DESAIN GLOBAL

- Latar: krem / beige pucat (#F5EFE6 perkiraan) untuk header dan announcement bar; putih untuk konten; footer hijau gelap (#1E3D2F perkiraan).
- Teks: hitam / hijau gelap di atas krem dan putih; huruf kapital untuk heading section.
- Font: serif elegan untuk logo "KANSO OBJECTS NORTH Paris" dan heading; sans-serif untuk isi dan nav.
- Layout: full-bleed untuk hero (foto macaron lebar penuh); konten tengah dengan padding sisi.
- Radius sudut: 0 (tajam) untuk sebagian besar elemen; dialog dan pop-up persegi.
- Ikon aksesibilitas: lingkaran biru (simbol orang) tetap di sudut kanan bawah di setiap tampilan. Page text diawali "Press Alt+1 for screen-reader mode, Alt+0 to cancel" dan "Accessibility Screen-Reader Guide, Feedback, and Issue Reporting | New window".

## §4. HEADER / NAVIGASI / DIALOG

- Announcement bar (krem pucat, teks di tengah): "PLEASE SELECT YOUR COUNTRY USING THE COUNTRY SELECTOR IN THE TOP-LEFT CORNER." Ada kontrol tutup "X" di ujung kanan (TIDAK dipakai). Bar ini TIDAK sticky — hilang setelah langkah scroll pertama.
- Header (krem pucat) di bawah announcement bar: kiri "E-Shop", "Our stores", "Corporate", "La Kanso Objects North", "Search" (ikon kaca pembesar); tengah wordmark/logo "KANSO OBJECTS NORTH Paris"; kanan "Le Club Kanso Objects North", "WW / EN", ikon akun, ikon tas belanja "0". Header STICKY — tetap di atas viewport di setiap langkah scroll.
- Dialog negara dan bahasa — hadir sejak load pertama, di tengah, putih, meredupkan halaman di belakangnya, tetap di tengah saat halaman di-scroll:
  - Heading/logo: "KANSO OBJECTS NORTH Paris"
  - Teks: "Select your country and language."
  - "SELECT YOUR DELIVERY COUNTRY" — dropdown menampilkan "Rest of the world"
  - "SELECT YOUR LANGUAGE" — dropdown menampilkan "English"
  - Tombol gelap: "Submit"; "X" tutup di kanan atas (TIDAK dipakai).
  - Daftar negara lengkap di page text: Austria, Belgium, Bulgaria, Canada, Czechia, Denmark, Egypt, Estonia, France, Germany, Hungary, India, Ireland, Italy, Japan, Latvia, Lithuania, Luxembourg, Netherlands, Poland, Portugal, Slovakia, Slovenia, Spain, Switzerland, United Arab Emirates, United Kingdom, United States, Rest of the world.
  - Teks bantuan: "Choose your country to update currency and shipping options" dan "Choose your language to update the content".
- Pop-up newsletter — TIDAK ada saat load pertama; muncul sendiri setelah sekitar 2–3 langkah scroll (tanpa klik), panel hijau pucat, tetap di tengah saat scroll berlanjut:
  - Heading: "LOOKING FOR A SWEET TREAT?"
  - Teks: "Step into the world of Kanso Objects North: news, gourmet creations, and the latest events in our stores."
  - "* champ obligatoire"
  - Label field: "Email address*"
  - Teks persetujuan (sebagian terpotong oleh dialog negara di tampilan akhir): "I agree to the Data Protection Policy and authorize the use of tracking pixels for the purpose of optimizing communications."
  - Tombol: "Subscribe"; "X" tutup di kanan atas (TIDAK dipakai).
  - Pemicu dan waktu muncul persis TIDAK terukur.
- Karena kedua overlay tetap di tengah dan fixed, kolom tengah homepage tertutup sepanjang scroll. Teks di tepi kiri/kanan dan page text masih terbaca; bagian tengah yang tertutup dicatat di §12.

## §5. HOMEPAGE — URUTAN SECTION

1. Hero — H1 "THE ART OF GOURMET DELICACIES since 1862" ("since 1862" dalam huruf script kecil di bawah baris utama), di kiri atas hero, di atas foto macaron dan kotak Kanso Objects North lebar penuh. Tombol: "Shop now". TIDAK ADA subheading hero lain yang terlihat. TIDAK ADA nama produk, harga produk, atau carousel produk yang terlihat di hero.
2. "LA Kanso Objects North" — heading: "THE ART OF LUXURY à la française"; copy: "Born on Rue Fictive in Paris, Kanso Objects North celebrates the elegance of taste through its exceptional macarons and pastries, symbols of its craftsmanship and art of living."; tombol: "Discover". Foto kotak macaron / macaron di sisi.
3. "SINCE 1862, Kanso Objects North" — copy: "Since 1862, Kanso Objects North has embodied indulgence within the French art of living. An iconic institution, it rises to the challenge each day of blending tradition and innovation with excellence through its creations."
4. "OUR ADRESSES AND RESTAURANTS" — tombol: "Discover Now". Di balik overlay terlihat foto full-bleed interior tea-room / restoran Kanso Objects North (meja, kursi, pastry); TIDAK ADA teks alamat yang terlihat di tepi.
5. Service strip (empat kolom, latar pucat):
   - "HOME DELIVERY" — "In France and Europe. Free over 75€ in Métropolitain France (see conditions)."
   - "COLD CHAIN" — "Orders shipped fresh the day before the delivery."
   - "PROTECTED PRODUCTS" — "Packaging made from recyclable materials for perfect preservation and protection."
   - "CUSTOMER SERVICE" — "Monday to Friday, from 9 a.m to 5 p.m by : - Mail to hello@kansoobjectsnorth.example - Form on our website"
6. Footer (hijau gelap) — lihat §9.
7. Bottom legal bar — lihat §9.
- TIDAK ADA grid produk / toko, testimonial, review, press, atau section statistik yang terlihat di homepage.

## §6. HARGA & STATISTIK

- Harga: TIDAK ADA harga untuk produk apa pun. Satu-satunya angka uang / ambang di homepage ada di service strip: "Free over 75€ in Métropolitain France (see conditions)." — yaitu 75€, euro, seperti tertulis.
- Statistik: TIDAK ADA. Tidak ada jumlah, persentase, jumlah toko, jumlah pelanggan, atau rating. Satu-satunya angka adalah tanggal / waktu: "1862", "75€", dan "Monday to Friday, from 9 a.m to 5 p.m".

## §7. HOMEPAGE — DETAIL LAIN

- Tombol yang terlihat di page text: "Shop now" (hero), "Discover" (La Kanso Objects North), "Discover Now" (Our Addresses and Restaurants), "Subscribe" (newsletter footer), ditambah navigasi header "E-Shop", "Our stores", "Corporate", "La Kanso Objects North", "Search", "Le Club Kanso Objects North" dan tautan footer di bawah. TIDAK ADA tombol lain yang terlihat.
- Reload (sekali, dari bawah halaman): judul dan URL TIDAK berubah ("Kanso Objects North Paris - Iconic Macarons, French Pastries & Gift Box", https://site.example). Browser memulihkan posisi scroll di dekat footer (tampilan setelah reload menunjukkan area footer, bukan hero). Dialog negara/bahasa muncul lagi, di tengah, dalam bahasa Inggris, teks sama ("Rest of the world" / "English" / "Submit"). Pop-up newsletter TIDAK hilang saat reload: tetap terlihat di belakang / bergeser ke kanan dialog negara, sehingga kedua overlay tumpang tindih. Saat load pertama hanya dialog negara yang ada. Isi homepage TIDAK berubah: page text setelah reload berisi H1, section, service strip, tautan footer, dan "© Copyright Kanso Objects North Paris 2026" yang sama seperti sebelum reload.
- Animasi / gerakan: TIDAK ADA durasi animasi yang terukur dan TIDAK ADA durasi yang diklaim. TIDAK ADA gerakan carousel, autoplay, fade, atau gerakan lain yang terlihat jelas selama scroll. Foto dan teks hanya bergerak mengikuti scroll. Satu-satunya perubahan sepanjang waktu: (a) pop-up newsletter muncul sendiri saat scroll, dan (b) saat reload, dialog negara muncul lagi dan pop-up newsletter tetap terlihat. Apakah ada fade-in tidak dapat diverifikasi, karena overlay sudah ada di screenshot.

## §8. SUBPAGE

### /pricing, /about, /blog, /careers — SATU 404 bermerek Prancis bersama

- Semua dibuka sebagai https://site.example<path>. TIDAK ADA redirect — address bar tetap di URL yang diminta di setiap kasus.
- Judul tab: "404 Page introuvable – Kanso Objects North"
- H1, persis: "OOPS!"
- Pesan 404, persis: "La page que vous recherchez n'existe pas ou n'est plus disponible."
- Tautan di bawahnya: "Retour à la boutique"
- Halaman 404 bermerek dalam bahasa Prancis (header "E-Shop", "Nos boutiques", "Entreprises", "La Kanso Objects North", "Recherche", "Le Club Kanso Objects North", "WW / FR"; banner: "AVANT DE COMMENCER VOS ACHATS, SÉLECTIONNEZ VOTRE PAYS DE DESTINATION EN HAUT À GAUCHE."), dengan service strip dan footer yang sama seperti homepage, dalam bahasa Prancis ("LIVRAISON À DOMICILE", "En France et en Europe. Offerte à partir de 75€ en France Métropolitaine (voir conditions).", dst.). TIDAK ADA halaman pricing di path ini.
- Perbedaan antar path (dicatat, bukan disamakan):
  - /pricing: TIDAK ADA dialog negara/bahasa dan TIDAK ADA pop-up newsletter; area utama latar beige polos dengan kartu putih — gambar 404 ("Coffret de 42 macarons "Filigree"") terdaftar sebagai pending dan TIDAK terlihat di screenshot.
  - /about: dialog negara/bahasa ADA, dalam bahasa Prancis: "Choisissez votre pays et votre langue." / "CHOISIR VOTRE PAYS DE LIVRAISON" ("Reste du monde") / "CHOISIR VOTRE LANGUE" ("Anglais") / "Valider". Di balik dialog terlihat foto full-bleed kotak macaron terbuka (macaron berwarna, mawar pink).
  - /blog: identik teks dan screenshot dengan /about — 404 Prancis yang sama, service strip dan footer yang sama, dialog negara Prancis yang sama ("Choisissez votre pays et votre langue." / "Valider"), foto kotak macaron yang sama di belakangnya.
  - /careers: identik teks dengan /about dan /blog dalam judul 404, H1, dan pesan; banner atas BERBEDA — bar gelap bertuliskan "✨ CRAQUEZ POUR NOS BÛCHES DE NOËL !" (page text juga mencantumkan dua baris banner lain, "PRÉPAREZ LES FÊTES AVEC NOS CRÉATIONS EXCLUSIVES ✨" dan "LIVRAISON OFFERTE DÈS 75€ D'ACHAT", yang TIDAK terlihat di screenshot); dan locale header terbaca "FR / FR" (bukan "WW / FR" seperti di /about dan /blog).
- Di build, keempat path memakai 404.html yang sama (satu 404 bersama) dengan catatan perbedaan di atas di laporan beda.

### /contact — 404 BERBEDA, polos, tanpa merek

- URL: https://site.example — TIDAK ADA redirect. Judul tab: "404 Page introuvable" (catatan: tanpa "– Kanso Objects North", tidak seperti keempat path lain).
- H1: TIDAK ADA. Halaman ini tidak punya H1; heading-nya level 3 (lihat di bawah).
- Ini 404 yang BERBEDA dan tidak bermerek — bukan template "OOPS!" Kanso Objects North. Halaman putih polos, tanpa header, tanpa footer, tanpa logo, tanpa dialog negara, tanpa pop-up newsletter.
- Teks lengkap, persis:
  - "Un problème est survenu." (dengan ikon segitiga peringatan kuning)
  - Heading: "Que s’est-il passé?"
  - "404 Page introuvable"
  - Heading: "Que puis-je faire?"
  - Tautan bullet: "Retourner à la page précédente."
- TIDAK identik dengan path lain. TIDAK ADA halaman kontak, form, email, atau nomor telepon di path ini.
- Di build, /contact memakai contact-404.html (tanpa H1; heading memakai h3).

## §9. FOOTER

- Footer (hijau gelap), kolom-kolom:
  - "KANSO OBJECTS NORTH": "Macarons boxes", "Elodie boxes", "Gourmet assortments", "Chocolates", "Store Experiences", "Le Club Kanso Objects North"
  - "MORE INFORMATION": "Our collections", "Kanso Objects North history", "Kanso Objects North macarons", "Our Macarons in Paris", "Our Macarons in the French Riviera", "Allergens & Packagings", "Kanso Objects North Café"
  - "CORPORATE": "Corporate gifts", "Supplier offer", "Personalized gifts", "Sweet and savory offer", "Events & receptions"
  - "HELP": "Contact us", "FAQ", "Le Club Kanso Objects North conditions"
  - "JOIN OUR NEWSLETTER": "* champ obligatoire", "Email address*", teks persetujuan: "I would like to receive Kanso Objects North news and exclusive creations by email, phone, ChatApp, and Wallet. I accept the Data Protection Policy and authorize the use of tracking pixels for the purpose of optimizing communications.", tombol: "Subscribe"
  - "FOLLOW US": Snapgram, ClipTok dan LinkedLine (ikon / tautan saja, masing-masing ditandai "Opens in a new window" — TIDAK ADA handle atau username yang terlihat).
- Bottom bar: "Terms & Conditions", "Legal Notice", "Data Protection Policy", "Accessibility", "Cookies Policy", "Cookie settings", dan di tengah: "© Copyright Kanso Objects North Paris 2026".
- Email: hello@kansoobjectsnorth.example (hanya di blok CUSTOMER SERVICE di atas footer; TIDAK ADA alamat email lain yang ditampilkan).
- Telepon: TIDAK ADA yang ditampilkan di mana pun di homepage.
- Alamat pos / jalan: TIDAK ADA yang ditampilkan di footer. Satu-satunya referensi tempat adalah "Born on Rue Fictive in Paris" di copy La Kanso Objects North, dan heading "OUR ADRESSES AND RESTAURANTS" tanpa alamat yang tercantum di bawahnya di teks yang terlihat.

## §10. KOMPONEN & INTERAKSI

- Dialog negara/bahasa: tetap di tengah, meredupkan halaman; tombol "Submit" dan "X" TIDAK diklik.
- Pop-up newsletter: muncul sendiri saat scroll; tombol "Subscribe" dan "X" TIDAK diklik; field email TIDAK diisi.
- Header sticky; announcement bar TIDAK sticky (hilang setelah scroll pertama).
- Ikon aksesibilitas biru tetap di kanan bawah.
- Menu / pencarian / CART / tautan footer: TIDAK diklik.
- Loader: TIDAK ADA. Cookie banner: TIDAK ADA.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Dialog negara/bahasa tetap di tengah saat scroll | Load | Dialog putih "Select your country and language." hadir sejak load pertama, tetap di tengah viewport dan meredupkan halaman sementara halaman di belakangnya di-scroll | 0,4 detik cubic-bezier(.16,1.08,.38,.98) (.modal-translate/.modal-scale/.modal-opacity, main.css) | Terverifikasi |
| 2 | Pop-up newsletter muncul sendiri saat scroll | Scroll | Pop-up hijau pucat "LOOKING FOR A SWEET TREAT?" TIDAK ada saat load pertama; muncul sendiri setelah sekitar 2–3 langkah scroll (tanpa klik) lalu tetap di tengah viewport | 0,4 detik cubic-bezier(.16,1.08,.38,.98) (.modal-translate/.modal-scale/.modal-opacity, main.css) | Terverifikasi |
| 3 | Header sticky | Scroll | Header utama (navigasi, logo, Le Club Kanso Objects North, WW / EN, ikon akun dan tas) tetap di atas viewport di setiap langkah scroll | Tidak ditiming | Terverifikasi |
| 4 | Announcement bar hilang saat scroll | Scroll | Bar pengumuman "PLEASE SELECT YOUR COUNTRY…" hanya terlihat di atas halaman; hilang dari pandangan setelah langkah scroll pertama | Tidak ditiming | Terverifikasi |
| 5 | Pemicu / waktu muncul pop-up newsletter | Scroll / waktu | Apakah pop-up dipicu kedalaman scroll, waktu, atau hal lain TIDAK terukur — hanya terlihat muncul saat scroll, tanpa klik | Tidak ditiming | BELUM terverifikasi |
| 6 | Animasi fade-in saat load / scroll | Load / scroll | Tidak ada gerakan yang terlihat jelas di screenshot; transisi halus (fade-in) tidak bisa dikesampingkan dari foto diam | fade-in 1 detik cubic-bezier(.16,1.08,.38,.98) forwards (animate-fade-in/fade-y-in, main.css) | BELUM terverifikasi |
| 7 | Dropdown negara / bahasa | Klik | Dropdown "SELECT YOUR DELIVERY COUNTRY" (Rest of the world) dan "SELECT YOUR LANGUAGE" (English) TIDAK diklik — daftar lengkap hanya dari page text; perilaku pilih TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | Form newsletter (pop-up dan footer) di-submit | Isi | Field "Email address*" + tombol "Subscribe" di pop-up dan footer TIDAK diisi / dikirim — hasil submit TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Loader / splash screen | Load | Tidak ada spinner, progress bar, atau layar loading saat load pertama maupun reload | Tidak ada | TIDAK ada |
| 10 | Cookie banner / dialog | Load | Tidak ada banner persetujuan cookie di homepage sebelum maupun sesudah reload; referensi cookie hanya tautan footer "Cookies Policy" dan "Cookie settings" | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 4 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §11. ALUR

- Homepage: TIDAK ADA alur form / transaksi yang diuji. Pop-up newsletter dan newsletter footer — TIDAK diisi / dikirim. Dialog negara/bahasa — TIDAK di-submit.
- TIDAK ADA sign-in atau transaksi.

## §12. YANG BELUM PASTI

- Apa pun di kolom tengah homepage di balik dialog negara dan lalu pop-up newsletter: heading, tombol, dan gambar di tengah kolom itu TIDAK bisa dilihat langsung di screenshot, meskipun teksnya ada di page text. Ini terutama memengaruhi bagian tengah section "SINCE 1862" / "OUR ADRESSES AND RESTAURANTS", di mana teks yang terlihat di tepi terpotong ("Since … withi… rises t… in …").
- Apakah pop-up newsletter dipicu kedalaman scroll, waktu, atau hal lain; pemicu dan waktunya TIDAK terukur.
- Apakah ada fade-in atau animasi lain saat load atau scroll; TIDAK ADA gerakan yang terlihat jelas, tapi transisi halus tidak bisa dikesampingkan dari foto diam.
- Apakah gambar 404 di /pricing gagal load atau hanya belum load saat screenshot diambil (dilaporkan sebagai pending); halaman 404 lain menampilkan foto kotak macaron.
- TIDAK ADA konten di balik klik yang diperiksa: tautan navigasi, tombol "Discover" / "Shop now", tautan footer, dropdown negara/bahasa, dan form newsletter TIDAK dibuka, diperluas, atau di-submit. Tujuan dan daftar negara/bahasa lengkap di luar teks di atas TIDAK terverifikasi lewat interaksi.
- TIDAK ADA nomor telepon, alamat jalan, atau harga produk di homepage seperti yang teramati; ketiadaan itu dilaporkan dari teks homepage dan footer yang terlihat, bukan dari pencarian seluruh situs.
- Tampilan mobile / tablet TIDAK terverifikasi.
