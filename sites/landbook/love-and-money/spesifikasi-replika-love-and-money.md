# SPESIFIKASI REPLIKA — Nolan Reyes Plus

- URL: https://nolanreyesplus.example → https://nolanreyesplus.example
- Jenis situs: Company profile / portofolio — design consultancy (brand, digital, ventures)
- Tanggal observasi: 27 Nov 2026 (08:54–08:59 +03), viewport desktop 1919×998; homepage discroll penuh lalu direload sekali; kelima path dibuka di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Nolan Reyes Plus (Nolan Reyes Plus | Design Consultancy, Melbourne)
- URL: https://nolanreyesplus.example (redirect ke https://nolanreyesplus.example redirect .agency → .com yang sama berlaku untuk kelima path, path dipertahankan, TIDAK ADA yang redirect ke homepage)
- Jenis situs: Company profile / portofolio — design consultancy
- Bahasa: Inggris
- Tanggal observasi: 27 Nov 2026 (08:54–08:59 +03), viewport desktop 1919×998

## §2. PETA SITUS

| Halaman | URL diminta | Status observasi |
|---|---|---|
| Homepage | / | Termuat (nolanreyesplus.example) |
| Pricing | /pricing | 404 bermerek (template 404 bersama /blog, /careers) |
| About | /about | Termuat |
| Blog | /blog | 404 bermerek (template 404 bersama) |
| Contact | /contact | Termuat |
| Careers | /careers | 404 bermerek (template 404 bersama) |

- /pricing, /blog, /careers memakai SATU 404.html bermerek bersama: latar merah-oranye terang, "404" / "THIS PAGE DOESN'T SEEM TO EXIST." + tautan "BACK TO HOME" dan "SEE WORK", "LAM™" hitam besar terpotong di bawah viewport. TIDAK ADA header, footer, navigasi, dialog cookie, atau harga di halaman 404.
- Homepage punya section "NEWS" dengan 3 kartu dan tautan "SEE ALL NEWS", tetapi /blog sendiri 404.
- /contact memuat baris "WANT A JOB?" / "hello@nolanreyesplus.example", tetapi /careers sendiri 404.

## §3. DESAIN GLOBAL

- Hero merah-oranye terang (#FF3D00 perkiraan visual) dengan "L.A.M™" hitam raksasa; intro latar abu-abu-hijau pucat / off-white; Playbook dan section lain latar pucat; footer latar pucat dengan logo "LAM™" hitam besar.
- Tipografi: sans-serif grotesque tebal; banyak teks huruf kapital semua; heading section besar.
- TIDAK ADA loader, dialog cookie, harga, atau baris copyright di mana pun.
- Satu-satunya "$" di situs adalah mark logo tulisan tangan (coretan mirip dollar) — BUKAN harga.

## §4. HEADER / NAVIGASI

- Saat load awal TIDAK ADA header/nav yang terlihat — hero merah mengisi viewport.
- Setelah scroll pertama, header minimal muncul lalu TETAP menempel di atas viewport selama scroll (fixed/sticky menurut pengamatan; apakah fixed atau sticky secara teknis TIDAK terverifikasi dari kode).
- Isi header: kiri logo coretan tulisan tangan kecil (mark mirip dollar dengan coretan, terbaca penuh di halaman About dan Contact); kanan satu tautan "WORK". TIDAK ADA item nav lain, tombol menu, kotak pencarian, atau kontrol sign-in.
- Saat konten discroll, heading section lewat di bawah header yang fixed dan sempat tertutupi di screenshot (mis. "OUR PLAYBOOK" dan "NEWS" di homepage, "YOU BUILD BUSINESSES?" di About).
- Di homepage, page text TIDAK mencantumkan elemen navigasi sama sekali; di About dan Contact, navigasi hanya berisi tautan "Go to home" dan "WORK".

## §5. HOMEPAGE — HERO & INTRO

- Hero: latar merah-oranye terang, "L.A.M™" hitam besar memenuhi lebar, teks hitam kapital di kanan bawah: "Nolan Reyes Plus IS" / "NOT WHAT YOU THINK IT IS".
- H1 di page text: "A DESIGN CONSULTANCY. MELBOURNE, LONDON, LOS ANGELES AND VANCOUVER." — ada di page text tetapi TIDAK terlihat jelas di screenshot mana pun, jadi penempatan di layar TIDAK terverifikasi. Di replika, teks ini ada sebagai h1 yang disembunyikan secara visual (hanya untuk DOM), BUKAN heading yang terlihat.
- Intro: area abu-abu-hijau pucat / off-white yang besar, sebagian besar kosong di screenshot, lalu heading "Nolan Reyes Plus BUILDS PRODUCTS, BRANDS AND BUSINESSES", lalu "Nolan Reyes Plus is not what you think it is" dan "Nolan Reyes Plus builds products, brands and businesses around a singular creative vision(ary)." — dengan dua gambar yang alt text-nya "THINK BIG" dan "FIND 1000 FANS".

## §6. HOMEPAGE — PLAYBOOK (SCROLL-DRIVEN)

- Heading: "OUR PLAYBOOK". Tombol "Step 1" sampai "Step 6" ada di page text (tombolnya sendiri TIDAK terlihat jelas sebagai kontrol terpisah di screenshot).
- Langkah berubah OTOMATIS saat scroll — langkah aktif/pressed berubah 1 ke 6 tanpa klik — dan konten tengah/kiri serta gambar berubah mengikuti langkah. Di transisi langkah, heading sempat tumpang-tindih di frame yang tertangkap.
- Enam langkah, persis seperti di page text:
  - "01 Find our humans" — "EVERYTHING WE DO IS DESIGNED AROUND THE LIVED EXPERIENCES OF REAL PEOPLE." — "E.G. RESEARCH, MARKET SIZING AND BRAND STRATEGY"
  - "02 THINK BIG" — "KNOWING THE EXPERIENCE WE WANT TO CREATE, WE COME UP WITH A BIG MEMETIC IDEA THAT ORIENTS EVERYTHING WE DO AND MAKES EVERY SUBSEQUENT DECISION FOR THE BUSINESS OBVIOUS." — "E.G. CREATIVE DIRECTION, TONE OF VOICE AND MESSAGING"
  - "03 Build a Product" — "WE BUILD THE OBJECT, TOOL, OR INTERFACE THAT DELIVERS ON THE EXPERIENCE WE WANT TO GIVE OUR PEOPLE. MORE OFTEN THAN NOT THIS IS A CREATIVE PRODUCT LIKE A CAMERA, KEYBOARD OR COMPACT." — "E.G. PROTOTYPING, PRODUCT DESIGN, MANUFACTURING AND LOGISTICS"
  - "04 BUILD A WORLD" — "WE BUILD A WORLD AROUND THAT PRODUCT AND IN DOING SO GIVE OUR PEOPLE A COMPELLING AND FLATTERING STORY ABOUT THEMSELVES THEY CAN SHARE WITH THEIR FRIENDS, AND THEIR MUMS." — "E.G. GO TO MARKET CAMPAIGNS, WEBSITE DESIGN AND CONTENT CREATION"
  - "05 FIND 1000 FANS" — "THE BEST THING ABOUT BUILDING A WORLD IS INVITING PEOPLE INTO IT. WE INVITE A SMALL GROUP OF OUR PEOPLE IN SO THEY CAN HELP US BUILD A COMMUNITY WITH US ONLINE AND IN REAL LIFE." — "E.G. SOCIAL STRATEGY, COMMUNITY MANAGEMENT AND CONTENT WRITING"
  - "06 PUT THEM TO WORK" — "IT’S EXPENSIVE AND BORING TO TELL THE WORLD HOW GREAT YOU ARE. SO WE DON’T. WE GET OUR FANS TO DO THE TALKING INSTEAD, AFTER ALL IT’S THEIR STORY TOO." — "E.G. EVENT CURATION AND ARTIST PARTNERSHIPS"
- Gambar di samping langkah (subjek TIDAK selalu terbaca pada ukuran screenshot): Step 1, strip vertikal gambar kecil bertumpuk di kanan dan diagram oval tinggi dengan huruf "H E P B M C" (dibaca atas ke bawah); Step 2, kolase foto bergaya Polaroid di kiri; Step 3, foto bertumpuk di kiri; Step 4, kolase Polaroid di kiri dan tangan memegang botol kecil di kanan; Step 5, foto besar kerumunan/acara komunitas di kanan; Step 6, foto dua orang (satu memakai headphone) dengan bunga/kelopak di kiri.
- Rentang latar pucat kosong yang panjang antara hero-intro dan intro-Playbook, konsisten dengan section pinned/scroll-driven dengan jarak scroll panjang.

## §7. HOMEPAGE — WORK & NEWS

- Work: heading "Our work spans consumer goods, technology, B2B, beauty, finance, food and beverage." diikuti 6 kartu kerja (teks tautan seperti di page text; "VIEW" / "VIEW →" muncul di sudut kanan atas gambar kartu saat kursor di atasnya — hover TIDAK diuji sengaja):
  - "Different" — "VIEW DIFFERENT BRAND DIGITAL" — ilustrasi balon udara di atas pegunungan/lanskap merah.
  - "Telepathic Instruments" — "VIEW TELEPATHIC INSTRUMENTS BRAND DIGITAL VENTURES" — perangkat mirip keyboard krem (Orchid) di latar hijau.
  - "Fluff" — "VIEW FLUFF BRAND DIGITAL VENTURES" — latar kuning, foto berbingkai oval sekelompok orang.
  - "Omega Yeast" — "VIEW OMEGA YEAST BRAND DIGITAL" — kaleng hijau berlabel "omega" dengan pola bunga; "NET 12.7 FL OZ (375ML)" terbaca di satu kaleng.
  - "Polaroid" — "VIEW POLAROID BRAND DIGITAL VENTURES" — tangan memegang kamera Polaroid Spectra di atas meja hijau, dengan kotak "Spectra Film" hitam-putih.
  - "Idealworks" — "VIEW IDEALWORKS BRAND DIGITAL" — latar hitam dengan pola kotak pixel putih dan "idealworks" putih huruf kecil. TIDAK ADA gambar terpisah yang tercantum untuk kartu ini di page text yang tertangkap.
- News: heading "NEWS", tautan "SEE ALL NEWS", 3 kartu:
  - "DIFFERENT’S WORLDS APART" — "Mindsparkle Mag on the monogram and Christopher Wormell’s hand-drawn worlds. Nolan Reyes Plus made Different’s brand in 4 weeks." (label tautan "OPEN")
  - "TIME NAMES THE ORCHID" — "Nolan Reyes Plus co-owns Telepathic Instruments and built the brand. The first 4,000 Orchids sold out in hours across two drops." (label tautan "OPEN ↗" — label muncul di sudut kanan atas gambar kartu tengah saat kursor di atasnya)
  - "OMEGA YEAST’S IDENTITY" — "Nolan Reyes Plus built the brand around fermentation science. The Brand Identity on the Chicago based brewing technology company." (label tautan "OPEN") — kalimat terakhir direproduksi persis seperti yang tampil; kalimat itu terbaca seperti kalimat tak lengkap di halaman.
- Harga: TIDAK ADA. TIDAK ADA harga, jumlah mata uang, plan, atau jumlah "$" di homepage. Satu-satunya "$" adalah mark logo tulisan tangan.
- Statistik/angka di homepage: "The first 4,000 Orchids sold out in hours across two drops."; "Nolan Reyes Plus made Different’s brand in 4 weeks."; "FIND 1000 FANS" (judul langkah Playbook 5). TIDAK ADA statistik lain.

## §8. SUBPAGE

### /about — termuat
- Judul tab: "Nolan Reyes Plus | About". URL: https://nolanreyesplus.example
- Heading dan teks: "ABOUT."; "Nolan Reyes Plus BUILDS PRODUCTS, BRANDS AND BUSINESSES. A DESIGN CONSULTANCY HQ’D IN MELBOURNE SPECIALISING IN BRAND, DIGITAL AND VENTURES."; lalu section tanya-jawab:
  - "WHAT WE DO" — "Not what you think. Some people describe us as a branding agency, others a design studio, sometimes a digital product company. The truth is we’re all of these things, rolled into one neat, expensive package."
  - "YOU BUILD BUSINESSES?" — "We’ve built brands and digital experiences for all sorts of businesses. We’ve also stuck around to help run them. We’ve co-operated businesses in beauty, fashion, food and beverage, technology… we worked up enough reps in enough categories to start co-founding companies ourselves, the best example of which is Telepathic Instruments."
  - "WHAT’S TELEPATHIC?" — "Telepathic Instruments a music technology company that we co-founded with Kevin Parker and friends. The Nolan Reyes Plus team play a huge role in the day to day operations of Telepathic, building products, marketing and Ecommerce. We also happen to share a CEO."
  - "WHO HAVE YOU WORKED WITH?" — "PepsiCo. Polaroid. CMC Markets. OTTO Motors. Coles. Karst Stone Paper. Westpac. Idealworks. HOKA. Denada. Fluff. Euphemia. Telepathic Instruments. Frank Body. Frank Darling. DIRTT. L’Oreal."
  - "WHERE ARE YOU?" — "Nolan Reyes Plus was founded in Melbourne, Australia. These days we have a team that spans the Globe (United States, Canada, New Zealand, United Kingdom and sometimes France)."
- Section tim (nama dan teks yang terlihat):
  - "CHARL LAUBSCHER" — "CHARL LAUBSCHER BUILDS AND SCALES CREATIVE COMPANIES. HE STUDIED AS A MUSICIAN, STARTED HIS CAREER AS A DESIGNER, REALISED HE WAS BETTER AS A WRITER, GRADUATED TO A STRATEGIST, AND FINALLY BECAME A RELUCTANT ENTREPRENEUR (HE STILL HATES THAT WORD.) 14 YEARS AGO HE FOUNDED THE DESIGN CONSULTANCY Nolan Reyes Plus, THAT EVENTUALLY BUILT TELEPATHIC INSTRUMENTS. NOW AS CEO OF TELEPATHIC, CHARL BRINGS HIS EXPERTISE IN BRANDING, BUSINESS BUILDING, AND CORPORATE STRATEGY TO THE WORLD OF MUSIC HARDWARE. IT’S A FULL CIRCLE MOMENT TO COME BACK TO MUSIC, AND FINALLY MAKE SOMETHING OUT OF THE JAZZ DEGREE HE DROPPED OUT OF. WHEN KEVIN WANTED HELP ON A BUSINESS HE THOUGHT IT WAS GOING TO BE DOING A LINE OF TAME IMPALA SOAPS. THIS TURNED OUT TO BE WAY BETTER."
  - "DANNY PEMBERTON" — "DANNY IS A DESIGNER AND DIRECTOR WHO PUTS IMPACT AT THE CENTRE OF HIS WORK. A CROSS-DISCIPLINE COLLABORATOR, HE’S AS COMFORTABLE DESIGNING A PHYSICAL STOP-MOTION ANIMATION AS HE IS THE USER EXPERIENCE OF A DIGITAL PRODUCT. HIS WORK HAS APPEARED IN MOMA’S NEW YORK STORE, AND HE’S COLLABORATED WITH GLOBAL BRANDS INCLUDING TEENAGE ENGINEERING, HAVAIANAS, DISNEY, STRANGER THINGS AND SAINT LAURENT. ALTHOUGH HIS ONE-TIME DREAM OF BECOMING A MAGNUM PHOTOGRAPHER DIDN’T WORK OUT, HE SPENT SEVERAL YEARS AS CREATIVE DIRECTOR FOR POLAROID GLOBALLY, AND TELLS HIMSELF THAT THIS IS ALMOST AS INTERESTING. FORMERLY A DESIGN LEAD AT IDEO IN SAN FRANCISCO, HE’S" — teks terpotong di bawah viewport; sisanya TIDAK terverifikasi.
  - "ADNAAN NAROT" dan "PATRICK BRIEN" — masing-masing hanya menunjukkan "MANAGING PARTNER AT Nolan Reyes Plus" di page text yang tertangkap; TIDAK ADA teks bio lebih lanjut yang terverifikasi.
  - "ELIZAVETA POGOSSOV" — "ELIZAVETA POGOSSOV IS OUR CREATIVE DIRECTOR, AND IN OUR OPINION THE BEST IN THE WORLD. SHE HAS OVER" — terpotong di tampilan page text; sisanya TIDAK terverifikasi.
  - TIDAK ADA foto tim yang terbaca di screenshot yang tertangkap.
- Lalu "GET IN TOUCH" dengan tautan "hello@nolanreyesplus.example" (tanpa spasi sebelum "@" di tautan ini), diikuti footer yang sama seperti homepage.
- TIDAK ADA harga, TIDAK ADA statistik selain "14 YEARS AGO" di bio Charl Laubscher, TIDAK ADA dialog cookie. Header fixed (logo tulisan tangan kiri atas, "WORK" kanan atas) ada dan menutupi heading saat halaman discroll.

### /contact — termuat
- Judul tab: "Nolan Reyes Plus | Contact". URL: https://nolanreyesplus.example
- Heading dan teks, persis: "CONTACT." / "FOUNDED DOWN UNDER." / "WORKING ALL OVER."; "Nolan Reyes Plus HAS AN OFFICE IN MELBOURNE, AND SENIOR TEAM MEMBERS LIVING AND WORKING IN CANADA, THE USA, THE UK AND NZ. NO, WE’RE NOT AFFILIATED WITH FIVE EYES."; "MELBOURNE" / "SUITE 7/LEVEL 4," / "54 WELLINGTON STREET" / "(03) 8415 0332"; "WORK WITH LAM" / "hello@nolanreyesplus.example"; "WANT A JOB?" / "hello@nolanreyesplus.example". Footer yang sama seperti homepage mengikuti.
- TIDAK ADA form kontak, peta, atau field form lain di page text yang tertangkap. TIDAK ADA harga dan TIDAK ADA dialog cookie. Header fixed ada.

### /pricing, /blog, /careers — 404 bermerek (SATU template bersama)
- Judul tab: "Nolan Reyes Plus | 404". URL tetap seperti diminta (redirect .agency → .com, path dipertahankan, TIDAK ADA redirect ke homepage).
- Pesan 404 persis, di tengah, hitam di latar merah-oranye terang: "404" / "THIS PAGE DOESN’T SEEM TO EXIST.", diikuti tautan "BACK TO HOME" dan "SEE WORK". "LAM™" hitam besar terpotong di bawah viewport. TIDAK ADA header, footer, navigasi, dialog cookie, harga, atau konten lain di page text halaman ini.

## §9. FOOTER (homepage; identik di /about dan /contact)

- Tombol: "BRAND STUDIO", "DIGITAL STUDIO", "VENTURES" (TIDAK diklik, jadi TIDAK terverifikasi apakah tombol itu membuka sesuatu); teks "Nolan Reyes Plus is not what you think it is" dengan tautan "Nolan Reyes Plus home"; tombol "CONTACT"; tombol "HELLO @nolanreyesplus.COM" (dengan spasi sebelum "@" pada label tombol ini); tautan "INSTAGRAM" dan "LINKEDIN"; logo "LAM™" hitam besar; kode kota "NZL SYD MEL LON VAN LA".
- TIDAK ADA baris copyright, tahun, nomor perusahaan, alamat jalan, nomor telepon, tautan privacy/terms, form newsletter, atau handle sosial media yang terlihat di footer. Footer berakhir dengan logo "LAM™" dan kode kota — TIDAK ADA lagi yang terlihat di bawahnya.

## §10. KOMPONEN & INTERAKSI

- Playbook scroll-driven: langkah 1–6 berganti saat scroll; gambar dan teks langkah berubah; heading sempat tumpang-tindih di transisi; durasi TIDAK terukur.
- Section pinned dengan jarak scroll panjang (area pucat kosong).
- Label "VIEW →" / "OPEN ↗" muncul di sudut gambar kartu saat kursor di atasnya — hover TIDAK diuji sengaja.
- Header minimal: TIDAK terlihat saat load awal, muncul setelah scroll pertama, lalu menempel.
- Anomali scroll: satu langkah scroll 0,5 halaman di dekat footer tampak menggerakkan tampilan kembali ke atas (gambar work) sebelum scroll berikutnya kembali ke news/footer; penyebab TIDAK terverifikasi.
- Hero "L.A.M™" TIDAK bergerak di screenshot diam.
- TIDAK ADA carousel, video autoplay, loader, dialog cookie, atau form.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Playbook scroll-driven: langkah 1→6 berganti saat scroll | Scroll | Langkah aktif berubah 1 ke 6 tanpa klik; konten dan gambar tengah/kiri berubah mengikuti langkah | transisi konten langkah 700ms, delay 0ms (inline style HTML mentah) | Terverifikasi |
| 2 | Heading tumpang-tindih sesaat di transisi Playbook | Scroll | Di frame transisi, heading sempat tumpang-tindih (mis. "OUR PLAYBOOK" menutupi teks Step 4; heading Step 6 menutupi baris "E.G. SOCIAL STRATEGY…") | transisi konten langkah 700ms, delay 0ms (inline style HTML mentah; tumpang-tindih terjadi selama transisi ini) | Terverifikasi |
| 3 | Section pinned dengan jarak scroll panjang (area kosong pucat) | Scroll | Rentang latar pucat kosong yang panjang antara hero-intro dan intro-Playbook, konsisten dengan section pinned/scroll-driven | Tidak ditiming | Terverifikasi |
| 4 | Label "VIEW →" / "OPEN ↗" muncul di sudut gambar kartu | Hover (kursor di atas gambar) | Label muncul di sudut kanan atas gambar saat kursor berada di atasnya; hover TIDAK diuji sengaja, jadi aturan hover TIDAK terverifikasi | transisi gambar kartu 700ms, delay 0ms (inline style HTML mentah, group-hover:brightness) | BELUM terverifikasi |
| 5 | Anomali posisi scroll di dekat footer homepage | Scroll | Satu langkah scroll 0,5 halaman tampak menggerakkan tampilan kembali ke atas (gambar work) sebelum scroll berikutnya kembali ke news/footer; penyebab TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 6 | Hero "L.A.M™" bergerak | Otomatis | Hero "L.A.M™" TIDAK bergerak di screenshot diam yang diambil | Tidak ada | TIDAK ada |
| 7 | Loader / spinner saat load | Load | Tidak ada loader, spinner, progress bar, atau loading screen di load pertama maupun reload | Tidak ada | TIDAK ada |
| 8 | Dialog cookie / banner persetujuan | Load | Tidak ada cookie banner, dialog, atau teks persetujuan di homepage maupun kelima path | Tidak ada | TIDAK ada |
| 9 | Carousel / video autoplay | Otomatis | Tidak ada carousel, video autoplay, atau elemen bergerak lain yang teramati | 22 <video> autoPlay muted loop playsInline di HTML mentah (Vimeo mp4) + 2 <video> muted playsInline tanpa autoplay (lamMark.mp4, footer) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 2 gerakan. Tidak ada: 4 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §11. ALUR

- Homepage: kartu Work ("VIEW …") dan kartu News ("OPEN") TIDAK diklik — tujuannya TIDAK terverifikasi.
- Tombol footer "BRAND STUDIO", "DIGITAL STUDIO", "VENTURES" TIDAK diklik — fungsinya TIDAK terverifikasi.
- TIDAK ADA form yang diisi, sign-in, atau transaksi.

## §12. YANG BELUM PASTI

- Penempatan H1 "A DESIGN CONSULTANCY. MELBOURNE, LONDON, LOS ANGELES AND VANCOUVER." di layar — ada di page text tetapi TIDAK terlihat jelas di screenshot.
- Fungsi tombol "Step 1"–"Step 6" di Playbook saat diklik — tombol TIDAK terlihat jelas sebagai kontrol terpisah di screenshot dan TIDAK diklik.
- Fungsi tombol footer "BRAND STUDIO", "DIGITAL STUDIO", "VENTURES" — TIDAK diklik.
- Sisa bio Danny Pemberton, sisa bio Elizaveta Pogossov, dan bio lebih lengkap Adnaan Narot dan Patrick Brien — terpotong di tampilan yang tertangkap, TIDAK terverifikasi.
- Subjek beberapa gambar Playbook dan work/news — TIDAK terbaca pada ukuran screenshot; hanya dideskripsikan secara umum; gambar intro "THINK BIG" dan "FIND 1000 FANS" diidentifikasi dari alt text saja.
- Apakah header secara teknis "fixed" atau "sticky" — TIDAK terverifikasi dari kode; hanya teramati tetap menempel di atas viewport saat scroll.
- Apakah label "VIEW →" / "OPEN ↗" dipicu hover — TIDAK diuji sengaja; hanya teramati saat kursor berada di atas gambar.
- Penyebab anomali posisi scroll di dekat footer homepage — TIDAK terverifikasi.
- TIDAK ADA harga, baris copyright, dialog cookie, dan loader yang terlihat; ketiadaan itu hanya dilaporkan untuk halaman dan keadaan yang benar-benar dilihat.
- Perilaku responsif (tablet/mobile) TIDAK terverifikasi — observasi hanya desktop.
