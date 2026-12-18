# SPESIFIKASI REPLIKA — Pebble Craft Nine

- URL: https://pebblecraftnine.example
- Jenis situs: Spesialis pencahayaan — toko/produk pencahayaan Northmere (sejak 1982)
- Tanggal observasi: 27 Nov 2026 (04:59–05:08 +03), viewport desktop 1919×998; homepage dibuka, di-reload sekali; kelima path dibuka di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Pebble Craft Nine
- URL: https://pebblecraftnine.example
- Jenis situs: Spesialis pencahayaan (produk lampu, Northmere, sejak 1982)
- Tanggal observasi: 27 Nov 2026 (04:59–05:08 +03), viewport desktop 1919×998

## §2. PETA SITUS

Homepage scrolling panjang. /pricing, /about, /blog dan /careers 404 bermerek yang sama. /contact 404 polos yang berbeda (tanpa header/footer Pebble Craft Nine).

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (tanpa redirect) |
| Pricing | /pricing | 404 bermerek (“404 Not Found – Pebble Craft Nine”) |
| About | /about | 404 bermerek (identik dengan /pricing) |
| Blog | /blog | 404 bermerek (identik dengan /pricing) |
| Contact | /contact | 404 polos BERBEDA (“Something went wrong.” — tanpa header/footer) |
| Careers | /careers | 404 bermerek (identik dengan /pricing) |

- TIDAK ADA dialog cookie di homepage maupun kelima path.
- TIDAK ADA harga/angka uang di homepage; angka dolar hanya ada di data “COMPARE PRODUCTS” yang tersembunyi (50 item, tidak ditampilkan) — JANGAN tampilkan sebagai harga.
- TIDAK ADA loader yang terlihat di tampilan yang di-capture (tidak dapat dikatakan apakah loader sempat berkedip di antara capture).

## §3. PALET WARNA

- Putih (#FFFFFF), hitam (#111111), abu-abu hangat (#8A8378 perkiraan)
- Nuansa kayu/amber hangat di foto; langit biru di kartu 404
- Footer hitam (#111111) dengan wordmark abu-abu sangat besar

## §4. TIPOGRAFI

- Heading: serif besar (“Good Light.”, “Cevon M-Type”, “Latest Collections”)
- Navigasi/label/spesifikasi: sans-serif uppercase kecil (“PRODUCTS”, “LUMENS”, “WATTS”, “TILT ANGLE”)
- Intro hero: serif abu-abu pucat sangat besar

## §5. LAYOUT UMUM

- Lebar, white space lapang; header putih tipis fixed; hero foto full-bleed; baris produk grid horizontal; footer hitam satu-satunya section gelap.

## §6. URUTAN SECTION PER HALAMAN

- Homepage (index.html): Header putih fixed → hero foto + H1 “Good Light.” + intro → panel “dynamic browsing” (fixed kiri, persisten) → “Cevon M-Type” → “Latest Collections” → “Trade Flex Pro” → “Resources” → “Highlights” → Newsletter/footer hitam. Pop-up newsletter muncul terlambat (setelah scroll bawah lalu kembali atas).
- 404 bermerek (404.html): Heading “404 Page not found” + “BACK TO HOMEPAGE” + 3 kartu “VIEW RANGE” (Interior Pebble Craft Nine / Exterior Pebble Craft Nine / Wireless Systems) → panel OFF terlihat (kecuali di /pricing pada tampilan pertama).
- 404 polos (contact-404.html): Halaman putih + segitiga peringatan kuning + “Something went wrong.” + “What happened?” + “404 Not Found” + “What can I do?” + “Return to the previous page.” — tanpa header/footer.

## §7. PER SECTION

### Header putih fixed
- Kiri: wordmark “Pebble Craft Nine” hitam tebal + ikon kecil bergaya jam/cuaca + jam live “05:00 MORNING” saat load pertama, maju menit demi menit ke “05:08 MORNING” pada akhir — cocok dengan waktu lokal observer, BUKAN waktu Northmere. Replika pakai jam JS live dengan label MORNING/DAY/EVENING/NIGHT mengikuti jam lokal + catatan.
- Tengah: “PRODUCTS”, “ABOUT”, “HIGHLIGHTS”, “STOCKISTS”, “CONTACT” dalam kapital sans-serif hitam kecil (TIDAK diklik).
- Kanan: ikon search (kaca pembesar) dan heart/favourites + tombol “LOGIN” abu-abu pucat (TIDAK diklik).

### Hero
- Foto full-bleed rumah beton gelap modern saat senja/malam, dengan jendela ber-cahaya hangat, gerbang kaca, paving dan pakis — panel berlabel. TIDAK ADA teks headline yang ditumpangkan di atas foto itu sendiri.
- H1 halaman, “Good Light.”, dalam tipe serif abu-abu pucat yang sangat besar di atas kiri bawah hero, sebagian di belakang panel OFF.
- Intro lengkap: “At Pebble Craft Nine we make Pebble Craft Nine to perform, and we make Pebble Craft Nine to last. Designed in Northmere since 1982, our luminaires are manufactured to industry-leading standards using the best possible materials and components. From careful assembly to rigorous quality control, every detail matters in our pursuit of good light.”
- Tombol/tautan di bawahnya: “OUR STORY” (TIDAK diklik).

### Panel “dynamic browsing” (persisten, dibiarkan tidak disentuh)
- Panel abu-abu, lebar sekitar 585 px, di kiri atas di bawah header, mengikuti scrolling — menutupi sepertiga kiri setiap section homepage dan sebagian besar halaman 404.
- Heading: “OFF”. Teks: “This is a dynamic browsing experience that adapts to your time of day.” dan “You can turn off or adjust this experience using the controls below.”
- Baris: “SELECT MODE” diikuti “AUTO”, “MORNING”, “DAY”, “EVENING”, “NIGHT”, “OFF” (OFF ditampilkan dipilih/highlighted). Tombol “×” putih di kanan atas.
- Menutupi, bergantian: heading “Good Light.”, sebagian baris produk (misalnya M80-T1/M80-T5), heading newsletter dan field email, dan di halaman 404 kiri atas area heading “404 Page not found”.
- Latarnya berubah dari abu-abu opaque menjadi gelap semi-transparan di atas hero gelap saat kembali ke atas.
- Replika tampilkan panel dengan tombol non-fungsional + catatan.

### Pop-up newsletter (muncul terlambat, dibiarkan tidak disentuh)
- Tidak ada pop-up saat load pertama atau setelah satu reload. Setelah scroll ke bawah dan kembali ke atas, modal berpusat muncul di atas hero yang di-dim.
- Heading: “Pebble Craft Nine Highlights”; subheading: “AN INFREQUENT INDUSTRY NEWSLETTER”; teks: “Subscribe to our monthly email to keep up to date with new releases, tech tips and industry news.”
- Field: “First Name*”, “Last Name*”, “Email Address*”, dropdown “Occupation”, tombol hitam “SUBSCRIBE”, “×” penutup di kanan atas, foto malam rumah berlampu di atas form (panel berlabel).
- Replika: pop-up dengan tombol close berfungsi + form non-fungsional + catatan kemunculan terlambat.

### “Cevon M-Type”
- Heading serif hitam besar di atas putih. Paragraf diringkas: M-Type adalah sistem modular untuk interior refined di mana pencahayaan harus terintegrasi mulus; dirancang untuk visual comfort dan relevansi jangka panjang, menggabungkan precision engineering dengan colour quality, dan range M40, M60 dan M80 berbagi prinsip yang sama, mencakup discreet, feature dan ambient light.
- Baris produk (TIDAK ADA harga):
  - “M80-T1” — “Cevon M80 Type 1 Dark Art Adjustable Black, Gold 3000K”, “LUMENS 730LM”, “TILT ANGLE 25°”, “WATTS 9W”, “ROTATE ANGLE 355°”, swatch finish “View Black, Gold finish”, “View White finish”, “View Black finish” dan “+ 3”.
  - “M80-T10” — “Cevon M80 Type 10 Wallwasher White Trim 3000K”, “LUMENS 900LM”, “WATTS 12W”.
  - “M80-T5” — “Cevon M80 Type 5 Dark Art Adj Spot Black, High Gloss Black 3000K”, “LUMENS 700LM”, “TILT ANGLE 38°”, “WATTS 9.5W”, “ROTATE ANGLE 355°”.
  - “M80-T22” — “Cevon M80 Type 22 Dark Art Pendant Spot Black, Silver 3000K”, “LUMENS 1030LM”, “WATTS 12W”.
  - “M80-T16” — “Cevon M80 Type 16 Dark Art Sphere White 3000K”, “LUMENS 1050LM”, “TILT ANGLE 60°”, “WATTS 12W”, “ROTATE ANGLE 355°”.
- Foto produk berupa studio shot kecil downlight/pendant silinder dan sferis hitam/putih di atas putih (panel berlabel).
- Tautan di akhir: “VIEW ALL M-TYPE SERIES” (TIDAK diklik).

### “Latest Collections”
- Heading serif hitam. Empat tombol bergaya tab: “MINI MARINER” (ditampilkan dipilih), “KESTREL FLOOD SERIES”, “PROLINE PANELS”, “OCULAR DOWNLIGHTS”.
- Di bawah Mini Mariner, empat fitting kuningan kecil di atas putih: “X980” — “Mini Mariner Elbow Brass 2700K”, “X981” — “Mini Mariner Wedge Brass 2700K”, “X982” — “Mini Mariner Dome Brass 2700K”, “X983” — “Mini Mariner Block Brass 2700K”, masing-masing “LUMENS 110LM”, “WATTS 1.5W”, opsi “View Brass finish”, “View Black finish”, “View Stainless Steel finish”.
- Tiga tab koleksi lainnya TIDAK diklik, isinya TIDAK terlihat — replika tampilkan hanya isi Mini Mariner + 3 tab lain non-fungsional dengan catatan.

### “Trade Flex Pro”
- Heading serif hitam, latar pucat, foto diagonal besar strip LED tape (panel berlabel). Teks diringkas: solusi pencahayaan LED linear premium dan serbaguna yang dirancang untuk profesional, dengan panjang custom dan kit.
- Dua produk, TANPA harga: “LT-TFP-5W” — “5W/m 3000K Trade Flex Pro Tape - Custom Length”, “LUMENS 665 LM/M”, “WATTS 5W/M”; “LT-TFP-10W” — “10W/m 4000K Trade Flex Pro Tape - 5m Trade Kit”, “LUMENS 1390LM/M”, “WATTS 10W/M”.
- Tautan: “VIEW TRADE FLEX PRO RANGE” (TIDAK diklik).

### “Resources”
- Heading serif hitam di atas putih, teks ringkasan: “Knowledge at your fingertips. From range information to technical guides, you'll find everything you need in one place.” Tautan: “BROWSE Pebble Craft Nine RESOURCE HUB” (TIDAK diklik).
- TIDAK ADA kartu atau tile resource yang terlihat di section ini di tampilan mana pun — replika tampilkan heading + teks + tautan saja, jangan karang kartu.

### “Highlights”
- Heading serif hitam. Teks ringkasan: inspirasi, ide dan yang terbaru dalam inovasi pencahayaan, menyatukan proyek, konten teknis dan lainnya.
- Satu kartu fitur besar, kiri: “The Art of Bedroom Reading Light: Precision Over Power”, foto kamar tidur hangat (panel berlabel).
- Dua kartu lebih kecil, kanan, keduanya berlabel “GUIDES”: “How Good Pebble Craft Nine Transforms a Garden?” (foto rumah dan taman saat senja, panel berlabel) dan “What Should You Consider When Selecting Pebble Craft Nine for a Warehouse?” (foto interior gudang besar dengan lampu high-bay, panel berlabel).
- Gambar lazy-load: di satu tampilan Highlights ketiga gambar kartu masih kosong putih/pending, di tampilan berikutnya sudah termuat — catat di §12.

### Newsletter / footer
- Latar hitam dengan pola hatch diagonal halus dan, di kanan bawah, wordmark “Pebble Craft Nine” abu-abu yang sangat besar.
- Heading (sebagian tertutup panel OFF): “Stay in the loop.” Teks: “A monthly digest from Pebble Craft Nine to keep up to date with the latest products, tech tips and industry news.”
- Field: “ENTER EMAIL”, panah submit, checkbox “I consent to being contacted by Pebble Craft Nine” (TIDAK diisi).
- Kolom footer: “SHOP” — “CATEGORIES”, “LIGHT FINDER”, “STOCKISTS”, “ACCOUNT”; “HELP” — “FAQ”, “RESOURCES”, “ABOUT”, “CONTACT US”.
- Bar bawah: “© 2026, Pebble Craft Nine. ALL RIGHTS RESERVED.”, “PRIVACY POLICY”, “TERMS & CONDITIONS”, “SITE BY STUDIO N”, ikon Instagram dan Facebook di kiri bawah (tautan TIDAK diklik).

### 404 bermerek (404.html — /pricing, /about, /blog, /careers)
- Judul browser: “404 Not Found – Pebble Craft Nine”. Heading: “404 Page not found”, tombol/tautan: “BACK TO HOMEPAGE” (TIDAK diklik).
- Tiga kartu besar, masing-masing “VIEW RANGE”: “Interior Pebble Craft Nine” (eksterior rumah modern, langit biru), “Exterior Pebble Craft Nine” (dinding gelap dengan lampu dinding silinder kecil), “Wireless Systems” (lanskap gunung dengan rumah angular berlampu hangat saat senja), di atas latar putih dengan pola garis diagonal tipis (panel berlabel).
- Panel OFF terlihat di /about, /blog dan /careers; di /pricing panel TIDAK terlihat di tampilan pertama yang di-capture — catat di §12.
- Catatan: header sendiri berisi tautan “ABOUT”, tetapi path /about langsung tetap 404.

### 404 polos (contact-404.html — /contact)
- Judul browser: “404 Not Found”. Halaman putih dengan segitiga peringatan kuning dan: “Something went wrong.”, heading “What happened?”, teks “404 Not Found”, heading “What can I do?”, tautan bullet “Return to the previous page.”
- Tanpa header, footer, gambar atau navigasi Pebble Craft Nine.
- Catatan: header sendiri berisi tautan “CONTACT”, tetapi path /contact langsung mengembalikan halaman error polos ini.

## §8. KOMPONEN & INTERAKSI

- Jam live di header (JS): label MORNING/DAY/EVENING/NIGHT mengikuti jam lokal; saat observasi “05:00 MORNING” maju ke “05:08 MORNING”.
- Panel OFF: tombol mode non-fungsional (dibiarakan tidak disentuh saat observasi); tombol “×” menutup panel di replika.
- Pop-up newsletter: muncul setelah scroll bawah lalu kembali atas; tombol close berfungsi; form non-fungsional.
- Tab Latest Collections: hanya Mini Mariner yang terisi; 3 tab lain non-fungsional + catatan.
- Tautan “OUR STORY”, “VIEW ALL M-TYPE SERIES”, “VIEW TRADE FLEX PRO RANGE”, “BROWSE Pebble Craft Nine RESOURCE HUB”, “BACK TO HOMEPAGE” — tidak diklik saat observasi; replika tampilkan sebagai tautan non-fungsional.

## §9. ALUR

- Pengunjung: load homepage → scroll (panel OFF tetap menutupi kiri) → pop-up newsletter muncul setelah scroll bawah + kembali atas → footer.
- /pricing, /about, /blog, /careers → 404 bermerek. /contact → 404 polos.

## §10. RESPONSIF

- Observasi hanya desktop 1919×998; tidak ada data responsif — replika pakai layout desktop yang menyusut wajar (overflow-x hidden).

## §11. YANG TIDAK ADA

- TIDAK ADA loader, TIDAK ADA carousel auto-rotate, TIDAK ADA harga, TIDAK ADA dialog cookie, TIDAK ADA konten /pricing /about /blog /contact /careers (hanya 404), TIDAK ADA kartu/tile resource di section Resources.

## §12. YANG BELUM PASTI

- Apakah loader sempat berkedip di antara capture — tidak dapat dikatakan.
- Panel OFF tidak terlihat di tampilan pertama /pricing — catat.
- Gambar Highlights lazy-load (kosong putih/pending lalu termuat) — catat.
- Teks di belakang panel OFF dan pop-up newsletter tidak dapat dibaca secara visual.
- Isi 3 tab Latest Collections selain Mini Mariner tidak terlihat — jangan karang.
- Data “COMPARE PRODUCTS” (50 item) tersembunyi — bukan harga yang terlihat.


### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header tetap fixed di atas saat scrolling | Scroll | Bar putih tipis tetap di atas sepanjang scrolling | tidak tercatat | Terverifikasi |
| 2 | Panel OFF tetap fixed di kiri saat scrolling | Scroll | Panel abu-abu ~585 px mengikuti scrolling dan menutupi sepertiga kiri setiap section | tidak tercatat | Terverifikasi |
| 3 | Pola garis diagonal berubah sudut/panjang mengikuti posisi scroll | Scroll | Hampir horizontal di atas halaman 404 dan diagonal di bawah, dan sebagai hatch diagonal di footer | tidak tercatat | Terverifikasi |
| 4 | Gambar Highlights lazy-load | Scroll | Di satu tampilan ketiga gambar kartu masih kosong putih/pending, di tampilan berikutnya sudah termuat | tidak tercatat | Terverifikasi |
| 5 | Pop-up newsletter muncul setelah scroll bawah lalu kembali atas | Scroll | Modal berpusat muncul di atas hero yang di-dim; tidak muncul saat load awal atau reload | 300ms ease (modal .contact-modal di main.css; overlay 300ms ease-out) | Terverifikasi |
| 6 | Jam live maju menit demi menit | Page load | Jam header membaca “05:00 MORNING” saat load pertama, maju ke “05:08 MORNING” pada akhir — cocok dengan waktu lokal observer | tidak tercatat | Terverifikasi |
| 7 | Latar panel OFF berubah abu-abu opaque menjadi gelap semi-transparan | Scroll | Di atas hero gelap saat kembali ke atas, latar panel berubah menjadi gelap semi-transparan | 2s ease (transisi mode warna, --transition-speed: 2s di main.css) | Terverifikasi |
| 8 | Efek hover pada produk/tab | Hover | Tidak ada hovering atau klik yang dilakukan, sesuai penugasan — hover tidak diuji | 500ms ease (hover kartu produk, .product-card:hover .card-image__hover di main.css) | BELUM terverifikasi |
| 9 | Loader | Page load | TIDAK ADA loader atau spinner yang terlihat di tampilan yang di-capture saat load pertama atau setelah satu reload | tidak tercatat | TIDAK ada |
| 10 | Carousel berotasi otomatis | Page load | TIDAK ADA carousel yang berotasi otomatis yang terlihat; baris M-Type dan Latest Collections tidak menunjukkan panah atau auto-advance | tidak tercatat | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 7 gerakan. Belum teramati: 1 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.