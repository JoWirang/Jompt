# Spesifikasi Replika 1:1 — Driftless 12

- **URL:** https://driftless12.example
- **JENIS SITUS:** SaaS kartu tulisan tangan (layanan kartu ucapan tulisan tangan + automasi)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-13-siteinspire (inspection report)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Driftless 12
- URL: https://driftless12.example
- Judul tab: "Driftless 12 | Handwritten Notes Service and Card Automation"
- Jenis situs: SaaS kartu tulisan tangan (layanan kartu ucapan tulisan tangan + automasi)
- Tanggal observasi: 26 Nov 2026

## 2. PETA SITUS

- Banyak halaman.
- Halaman utama: homepage (https://driftless12.example)
- Halaman kedua: Pricing (https://driftless12.example) — dicapai dari nav "Pricing".
- Halaman lain di nav ("Business", "Features", "Integrations", "Resources", "About") TIDAK dibuka saat observasi — isinya BELUM TERAMATI.
- CATATAN BOT-CHECK (WAJIB): dua widget bot-check di page data berbunyi "Verification failed" di SETIAP load (kadang sempat "Verifying..." lalu kembali gagal); percobaan bot-challenge (reload, tunggu 30 detik, link "Troubleshoot" — browser error, reload kedua, klik widget — tidak terlihat di layar) TIDAK berhasil membersihkannya — verifikasi TIDAK TERSELESAIKAN (uncleared). NAMUN konten homepage TERLIHAT termuat di screenshot di setiap load dan page data di load pertama mengekspos teks homepage lengkap — catatan di bawah berasal dari konten yang terlihat termuat itu.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Keseluruhan: krem pucat dan putih, dengan tombol oranye-merah dan aksen teal.
- Panel amplop besar: kuning pucat.
- Heading: serif hitam besar (kata "or" di heading kartu bergaya script).
- Body: sans-serif polos.
- Logo dan kata "Driftless 12": gaya tulisan tangan (script).
- Footer: latar arang gelap dengan teks putih; area newsletter di atasnya di latar krem pucat.
- Ilustrasi: gaya doodle gambar tangan (garis putus-putus, bintang dan titik kecil); pena robot teal di pop-up.

## 4. TIPOGRAFI

(described, no font names published)

- Heading: serif hitam besar.
- Body: sans-serif polos.
- Logo dan wordmark "Driftless 12": gaya tulisan tangan (script).
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Atas: header (kiri: logo "h" oranye + wordmark script; tengah: nav dengan dropdown; kanan: "Sign In" + tombol oranye-merah "SIGN UP").
- Hero: headline serif hitam besar di kiri, foto kartu di kanan, latar krem pucat, garis putus-putus jalur pena.
- Di bawahnya: "HOW IT WORKS" (3 langkah) + tombol "MORE FEATURES"; panel amplop kuning pucat ("Choose from our cards or design your own.") + tombol "OUR CARDS"; "Driftless 12 Resources" (4 artikel) + tombol "MORE RESOURCES"; testimoni ("Written words from our customers.", carousel "1 of 8"); seksi akhir (hero diulang) + tombol "BUSINESS INTEGRATIONS"; newsletter + footer gelap.
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://driftless12.example)
1. Header (logo "h" oranye + nav dropdown + "Sign In" / "SIGN UP")
2. Banner cookie (muncul saat load; "Reject" diklik)
3. Hero ("Your words. In pen + ink." + "Handwritten. AI-powered." + "START WRITING" + strip "Connections atScale!")
4. "HOW IT WORKS" (3 langkah: "You Type" / "We Write" / "Stamped and delivered for you!") + "MORE FEATURES"
5. Panel amplop ("Choose from our cards or design your own.") + "OUR CARDS"
6. "Driftless 12 Resources" (4 artikel) + "MORE RESOURCES"
7. Testimoni ("Written words from our customers." — carousel "1 of 8")
8. Seksi akhir ("Your words. In pen + ink." diulang) + "BUSINESS INTEGRATIONS"
9. Newsletter ("Subscribe to our newsletter") + footer gelap
10. Pop-up "Want to learn more?" (kanan bawah, menutupi heading panel amplop saat seksi itu terlihat) + tombol chat oranye bulat kanan bawah

### Halaman Pricing (https://driftless12.example)
1. Header (sama; wordmark script "Driftless 12", nav dengan "Pricing" digarisbawahi)
2. Hero ("Pricing + Plans" + body + "BROWSE OUR COLLECTION" + baris harga kartu)
3. "Business Plans" (3 kartu: Small Business / Professional / Enterprise)
4. "Consumer Plans" (tabel 6 tier)
5. "Frequently asked questions" (5 pertanyaan)
6. Footer (sama seperti homepage)

## 7. PER SECTION

### 7.1 Header (homepage)
- Logo bulat oranye dengan huruf "h" putih kecil di kiri atas; di bawah / di atasnya wordmark "Driftless 12" tampil dengan gaya tulisan tangan (script) di halaman Pricing.
- Nav: "Business" (dropdown), "Features", "Integrations" (dropdown), "Pricing", "Resources" (dropdown), "About" (dropdown). Kanan: "Sign In", dan tombol oranye-merah "SIGN UP".
- (Header di load pertama homepage hanya menampilkan mark "h" oranye, dengan item nav yang sama; wordmark script lengkap terlihat di header halaman Pricing.)

### 7.2 Banner cookie
- Teks banner, verbatim: "This website uses cookies to ensure you get the best experience on our website."
- Tombol: "Accept" dan "Reject". "Reject" diklik.
- (Di load pertama, screenshot awal kosong putih selagi gambar masih loading — 4 gambar tercantum sebagai pending saat itu — lalu halaman tampil penuh.)

### 7.3 Hero
- Heading, verbatim: "Your words. In pen + ink." (page data juga merender ini sebagai "Your words. In pen+ink." di satu tempat — kedua render dicatat apa adanya).
- Subheading / strapline: "Handwritten. AI-powered."
- Tombol / link: "START WRITING" (tombol oranye-merah).
- Di bawah hero, strip berbunyi "Connections atScale!" — page data merender area strapline hero sebagai "Handwritten. AI-powered." dan baris terpisah "Connections atScale!" (kata "at" dan "Scale" menyatu). Keduanya dicatat seperti tercapture.
- Hero menampilkan kipas kartu ucapan tulisan tangan di latar krem pucat, dengan garis putus-putus gambar jalur pena.
- Layout: headline serif hitam besar di kiri, foto kartu di kanan; palet keseluruhan krem pucat / putih dengan aksen oranye-merah dan teal serta gaya ilustrasi doodle gambar tangan (garis putus-putus, bintang dan titik kecil).

### 7.4 "HOW IT WORKS"
- Tiga langkah, dikepalai "You Type" / "We Write" — heading seksi di page data berbunyi "You Type" dan "We Write" dengan heading gabungan "We Write" sebagai judul seksi:
  - "You Type" — "Simply type your note, or use our AI to perfect your message. Then choose from our beautiful selecti" [terpotong oleh capture; tidak dilengkapi di sini]. (Nama "Kell" tampil di page data dekat langkah ini, sebagai bagian dari caption gambar kartu.)
  - "We Write" — "Driftless 12 uses custom-designed handwriting robots that hold real pens to write out the notes in th" [terpotong oleh capture; tidak dilengkapi di sini].
  - "Stamped and delivered for you!" — "We send all notes via First Class postage. Domestic postage and delivery in the US and Canada. We al" [terpotong oleh capture; tidak dilengkapi di sini] — screenshot pada posisi scroll ini menampilkan kalimat lengkap sebagai: "We send all notes via First Class postage. Domestic postage and delivery in the US and Canada. We also deliver to 190 other countries. Sending real cards online has never been easier!"
- Tombol: "MORE FEATURES".

### 7.5 Panel amplop — "Choose from our cards or design your own."
- Panel besar berbentuk amplop kuning pucat dengan heading, verbatim: "Choose from our cards or design your own." (page data merender ini sebagai "Choose from our cards or design your own." dan juga sebagai "cardsordesign" dalam bentuk terkompresi — kedua render dicatat apa adanya).
- Body, verbatim: "Over 100 designs to choose from or design your own. Our online card customizer makes it simple. All" [terpotong oleh capture; tidak dilengkapi di sini].
- Tombol: "OUR CARDS".
- Pop-up "Want to learn more?" menutupi heading ini di screenshot (lihat §7.8), menutupi kata "our" di heading pada posisi scroll itu.

### 7.6 "Driftless 12 Resources"
- Heading, verbatim: "Driftless 12 Resources": "As the world leading handwriting service, we are always writing on the power of handwritten outreach. Here are some of our latest thoughts."
- Artikel (urutan persis):
  - "AUG 27, 2026" — "Best Handwritten Card Service-Top 10 Companies Compared for 2026"
  - "NOV 1, 2023" — "Sending Handwritten Notes Using a CRM platform and Driftless 12"
  - "JUL 27, 2026" — "How to Send Handwritten Cards with an AI assistant"
  - "JUN 30, 2025" — "How to Set Up Birthday Card Automations"
- Tombol: "MORE RESOURCES".

### 7.7 Testimoni — "Written words from our customers."
- Heading, verbatim: "Written words from our customers." (heading ini dirender di page data juga sebagai "fromour customers.").
- Carousel testimoni, "1 of 8", dengan kontrol previous/next.
- Testimoni pertama seperti tercapture (terpotong oleh capture tool): "I always want to send thank you cards, but I typically don't get around to it. Until now. Driftless 1" [terpotong; tidak dilengkapi di sini] — dikaitkan ke "RENN OKAFOR".

### 7.8 Seksi akhir + pop-up
- Seksi akhir: heading "Your words. In pen + ink." (diulang) — "Companies of all sizes use Driftless 12 to scale their outreach. We make it easy with our web site, a" [terpotong oleh capture; tidak dilengkapi di sini].
- Tombol: "BUSINESS INTEGRATIONS".
- Pop-up (terlihat di kanan bawah di beberapa screenshot): "Want to learn more?" / tombol "BOOK A DEMO!" / link "No Thanks". Pop-up ditopang ilustrasi kecil pena robot teal. Pop-up ini menutupi heading "Choose from our cards..." saat seksi itu terlihat.

### 7.9 Footer / newsletter
- Heading "Subscribe to our newsletter" — form "Contact form" — field email "My Email" (required) — field kedua berlabel "Please leave this field empty." (field honeypot) — tombol "SUBSCRIBE" (tidak diisi).
- Kolom footer: "Company" — "Business", "Gift Cards", "Pricing", "Trust Center", "Affiliate Program"; "Connect" — alamat "100 Example Way" / "Suite 134" / "Fernbrook, ST 00000" / "Phone: +1 (555) 010-0000" / "Email: hello@driftless12.example"; "App" — ikon app-store (dua link, ditampilkan sebagai ikon); ikon sosial (Facebook, X/Twitter, LinkedIn, Instagram, Pinterest, YouTube — link tidak membawa label teks yang terlihat, hanya ikon).
- Link bawah: "Sign In", "SIGN UP", "© 2026 Driftless 12. All Rights Reserved.•" / "Privacy Policy" • "Terms of Use" • "The Driftless 12 Guarantee" • "FAQ" • "API".
- Gambar seal / badge ditampilkan di atas kolom footer. Latar footer arang gelap dengan teks putih; area newsletter di atasnya di latar krem pucat.
- Tombol chat / support bulat oranye di kanan bawah, dan kontrol "Toggle Customer Support" tercantum di page data.

### 7.10 Halaman Pricing (https://driftless12.example)
- Header sama seperti homepage (wordmark script "Driftless 12", nav dengan "Pricing" digarisbawahi).
- Hero di latar krem pucat: heading "Pricing + Plans". Body, verbatim: "Driftless 12 works with both businesses and consumers to provide a solution that fits your specific needs. Find a cost-effective consumer plan for personal use, or explore our business plans for high-volume orders with fixed rates."
- Tombol: "BROWSE OUR COLLECTION".
- Baris: "Cards retail at $3.75. Discounts lower pricing to $1.19 or even less. Postage extra." (dengan "$1.19" digarisbawahi).
- Ilustrasi di kanan: kartu / dokumen teal di atas dudukan dengan label harga bertanda "$", tas belanja berisi koin, dan pipa oranye.
- Heading berikutnya: "Business Plans". Kartu plan (dari page data yang tercapture saat pertama membuka halaman ini; screenshot saat itu kosong putih selagi halaman masih tampil, dan detail plan di bawah berasal dari page data pada load yang sama):
  - "Small Business" — "For small teams getting started" — "$3.75/card" — "Includes: 1 user, 100 cards per month, Standard card designs, US & Canada delivery" — tombol "GET STARTED".
  - "Professional" — "For growing teams" — "$2.75/card" — "Includes: 5 users, 500 cards per month, Custom card designs, US, Canada & International delivery, Priority support" — tombol "GET STARTED".
  - "Enterprise" — "For large organizations" — "Custom pricing" — "Includes: Unlimited users, Unlimited cards, Dedicated account manager, Custom integrations, SLA & priority support" — tombol "CONTACT SALES".
- "Consumer Plans" (heading): "For personal use" — "Cards retail at $3.75. Discounts lower pricing to $1.19 or even less. Postage extra." — page data mencantumkan tabel plan konsumen dengan "1 card $3.75", "10 cards $3.50/card", "25 cards $3.00/card", "50 cards $2.50/card", "100 cards $1.99/card", "500 cards $1.19/card" (label tier persis seperti tercapture: "1 card", "10 cards", "25 cards", "50 cards", "100 cards", "500 cards" dengan harga per kartu "$3.75", "$3.50/card", "$3.00/card", "$2.50/card", "$1.99/card", "$1.19/card" — baris tier tercantum di page data dalam urutan itu).
- "Frequently asked questions" (heading) di halaman Pricing — pertanyaan yang tercantum di page data: "How does Driftless 12 work?", "What is the delivery time?", "Can I send cards internationally?", "Can I use my own handwriting?", "What is the Driftless 12 Guarantee?" — jawaban tidak sepenuhnya tercapture di page data untuk halaman ini dan tidak direproduksi di sini.
- Footer sama seperti homepage. Visual: gaya ilustrasi krem / oranye / teal yang sama; kartu plan putih dengan teks gelap dan tombol oranye-merah.

## 8. KOMPONEN & INTERAKSI

- Dropdown nav ("Business", "Integrations", "Resources", "About"), "START WRITING", "MORE FEATURES", "OUR CARDS", "MORE RESOURCES", "BUSINESS INTEGRATIONS", kontrol carousel testimoni ("1 of 8"), pop-up "BOOK A DEMO!" / "No Thanks", tombol newsletter "SUBSCRIBE", "Sign In" / "SIGN UP", link app-store dan sosial, toggle customer-support.
- Tidak ada yang dipakai selain menolak cookie.
- HARGA: kartu retail $3.75; diskon menurunkan harga ke $1.19 atau kurang; ongkos kirim tambahan. Business: Small Business $3.75/card; Professional $2.75/card; Enterprise Custom pricing. Consumer: 1 card $3.75; 10 cards $3.50/card; 25 cards $3.00/card; 50 cards $2.50/card; 100 cards $1.99/card; 500 cards $1.19/card.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Pop-up "Want to learn more?" terlihat di kanan bawah (menutupi heading panel amplop) | Tampil saat scroll — homepage | Terverifikasi | tidak tercatat |
| 2 | Banner cookie muncul di bawah | Load — homepage | Terverifikasi | tidak tercatat |
| 3 | Carousel testimoni berganti slide ("1 of 8") | Klik kontrol prev/next — seksi testimoni | BELUM TERAMATI | tidak tercatat |
| 4 | Ilustrasi garis putus-putus jalur pena bergerak | Tampil — hero / seksi amplop | BELUM TERAMATI | tidak tercatat |
| 5 | Dropdown nav terbuka ("Business" / "Integrations" / "Resources" / "About") | Klik — header | BELUM TERAMATI | tidak tercatat |
| 6 | Alur "START WRITING" / "SIGN UP" | Klik — tombol "START WRITING" | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 2 gerakan. Belum teramati: 4 gerakan/elemen.

## 9. ALUR

1. Buka homepage → header → banner cookie muncul ("Reject" diklik) → hero ("Your words. In pen + ink." + "Handwritten. AI-powered." + "START WRITING" + "Connections atScale!") → "HOW IT WORKS" (3 langkah) → panel amplop ("Choose from our cards or design your own.") → "Driftless 12 Resources" (4 artikel) → testimoni ("1 of 8") → seksi akhir ("Your words. In pen + ink." diulang) → newsletter + footer gelap → pop-up "Want to learn more?" terlihat di kanan bawah.
2. Klik nav "Pricing" → halaman Pricing ("Pricing + Plans" → "Business Plans" 3 kartu → "Consumer Plans" 6 tier → FAQ 5 pertanyaan → footer).
3. Dropdown nav, carousel testimoni, alur "START WRITING" / "SIGN UP", dan halaman nav lain ("Business", "Features", "Integrations", "Resources", "About"): BELUM TERAMATI (tidak diklik / tidak dibuka).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati (viewport screenshot 1919 x 998 piksel sumber). Tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- Tidak ada harga lain di luar yang tercantum di §7.10.
- Tidak ada form yang diisi di homepage (email tidak dimasukkan).
- Tidak ada sign-in / login.
- Tidak ada transaksi / pembelian.

## 12. YANG BELUM PASTI

- Verifikasi bot-check: TIDAK TERSELESAIKAN (uncleared) — dua widget "Verification failed" di setiap load; percobaan bot-challenge tidak berhasil membersihkannya. Konten yang dicatat di atas berasal dari konten yang TERLIHAT termuat di screenshot.
- Kalimat lengkap langkah "You Type" ("...beautiful selecti") dan "We Write" ("...notes in th"): BELUM TERAMATI (terpotong di capture).
- Body panel amplop ("...makes it simple. All"): BELUM TERAMATI (terpotong di capture).
- Isi testimoni pertama lengkap ("...Driftless 1") dan testimoni 2–8: BELUM TERAMATI (terpotong / tidak dibuka).
- Body seksi akhir ("...with our web site, a"): BELUM TERAMATI (terpotong di capture).
- Jawaban FAQ halaman Pricing: BELUM TERAMATI (tidak tercapture).
- Dropdown nav, carousel testimoni, alur "START WRITING" / "SIGN UP", dan isi halaman nav lain: BELUM TERAMATI (tidak diklik / tidak dibuka).
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Durasi / easing semua animasi: tidak tercatat.
