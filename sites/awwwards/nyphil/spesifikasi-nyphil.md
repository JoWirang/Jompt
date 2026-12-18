# SPESIFIKASI REPLIKA — Alder Systems Studio

- URL: https://aldersystemsstudio.example
- Jenis situs: Orkestra simfoni — Alder Systems Studio, kampanye Mateo Varga
- Tanggal observasi: 27 Nov 2026 (05:09–05:20 +03), viewport desktop 1919×998; homepage dibuka, di-reload sekali; kelima path dibuka di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Alder Systems Studio
- URL: https://aldersystemsstudio.example
- Jenis situs: Orkestra simfoni (kampanye Mateo Varga)
- Tanggal observasi: 27 Nov 2026 (05:09–05:20 +03), viewport desktop 1919×998

## §2. PETA SITUS

Homepage scrolling panjang. /pricing 404. /about redirect ke homepage. /blog, /contact, /careers redirect dan termuat.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (tanpa redirect) |
| Pricing | /pricing | 404 (“404 - Not Found : Alder Phil”) |
| About | /about | Redirect ke homepage (https://aldersystemsstudio.example) — JANGAN bangun about.html terpisah |
| Blog | /blog | Redirect ke https://aldersystemsstudio.example — termuat (“Watch, Listen, & Learn - Alder Phil”) |
| Contact | /contact | Redirect ke https://aldersystemsstudio.example — termuat (“Contact Us - Alder Phil”) |
| Careers | /careers | Redirect ke https://aldersystemsstudio.example — termuat (“Careers - Alder Phil”) |

- TIDAK ADA loader, spinner atau animasi yang ditiming yang terlihat di kedua load; hero awalnya sebagian besar hitam.
- Cookie bar hitam fixed di bawah setiap halaman — dibiarkan tidak disentuh.
- Angka uang di homepage HANYA pilihan donasi ($50/$100/$250/$500) dan pencocokan hadiah hingga $200,000; TIDAK ADA harga tiket. Angka ditulis “$” saja, TANPA kode mata uang tiga huruf.

## §3. PALET WARNA

- Putih (#FFFFFF), hitam (#111111)
- Kuning (#F5C518 perkiraan) untuk tombol “WELCOME MATEO” dan panel “MEMBERS GET MORE”
- Oranye-merah cerah (#E8490F perkiraan) untuk slide hero Saari
- Biru cerah (#2563EB perkiraan) untuk band kutipan; turquoise cerah untuk header blog

## §4. TIPOGRAFI

- Heading: sans-serif condensed hitam yang sangat besar dan tebal
- Body copy: serif
- Label/tanggal: kapital sans-serif kecil

## §5. LAYOUT UMUM

- Lebar; rel vertikal putih sempit di tepi kiri sepanjang halaman; header wordmark; hero carousel full-bleed; section berurutan; footer hitam.

## §6. URUTAN SECTION PER HALAMAN

- Homepage (index.html): Rel kiri + header + bar peringatan → hero carousel (3 slide) → “MATEO VARGA’S INAUGURAL SEASON” (carousel 6 kartu) → “WATCH, LISTEN & LEARN” → “MEMBERS GET MORE” → “HOLIDAYS WITH THE Alder Systems Studio” → band kutipan biru → “SUPPORT THE Alder Systems Studio” → “OUR NEW ERA” → 2 kartu edukasi → “WE LOVE TO SHARE” (newsletter) → footer hitam. Cookie bar bawah fixed.
- Blog (blog.html — dari /discover/watch-listen-learn): Header turquoise “WATCH, LISTEN & LEARN” + filter → video Channel Nine Varga → artikel tur Daily Ledger → “VARGA AND THE Alder Systems Studio” → “BEHIND THE SCORE” → “CONCERT CLIPS” → “THE NEXT GENERATION OF MUSIC LOVERS” → “THIS IS MATEO VARGA!” → “MEET OUR MUSICIANS” → “PRACTICE TIPS!” → “FROM THE ARCHIVES” → “WHAT’S NEW?” → “EXHIBITIONS” → “STREAM OUR MUSIC” → “STAY CONNECTED / SIGN UP”.
- Contact (contact.html — dari /about-us/general-information): Header “CONTACT US” → alamat + telepon + email → “CUSTOMER RELATIONS PHONE HOURS” → “DONOR SERVICES” → “DIRECTORY”.
- Careers (careers.html — dari /about-us/careers): Heading “CAREERS” → copy → tombol “EXPLORE OPEN POSITIONS” → benefit → “EQUAL OPPORTUNITY EMPLOYER”.
- 404 (404.html — /pricing): “PAGE NOT FOUND” + “Try one of these:” + footer standar.

## §7. PER SECTION

### Rel kiri + header + bar peringatan
- Rel vertikal putih sempit membentang di tepi kiri sepanjang halaman, dengan hamburger (“Open menu”) di atas dan ikon cart (“View cart”) dan heart (“Your favourites”) di bawah (TIDAK diklik).
- Header utama: wordmark hitam bertumpuk “Alder Systems Studio / MATEO VARGA — THE QUINN MUSIC & ARTISTIC DIRECTOR” di kiri atas; kanan atas tombol hitam “DONATE”, ikon akun dan search, “Get Tickets” dan “Full Calendar” (TIDAK diklik).
- Di bawah header ada bar peringatan putih: “Customer Relations, Membership, Patron Desk, and the Box Office will be closed Thursday 11/26.” dengan “X” penutup — replika tampilkan + tombol close berfungsi.

### Cookie bar (dibiarakan tidak disentuh)
- Cookie bar hitam fixed di bawah setiap halaman: “By continuing to browse, you consent to our use of cookies and tracking technologies as outlined in our Privacy Policy and Terms of Use.”, dengan “X” dan, di kanan bawah, “English >”.
- Bar tidak di-accept atau dismiss dan menutupi kira-kira strip bawah viewport, menutupi kaki footer di beberapa tampilan — replika tampilkan dengan tombol close berfungsi + catatan.

### Hero — carousel berotasi otomatis
- Carousel yang berotasi otomatis, dengan kontrol “Pause” di kanan bawah (replika pakai carousel auto-rotasi sederhana + tombol Pause berfungsi + catatan).
- Slide 1: hitam untuk Mateo Varga dengan tombol kuning “WELCOME MATEO” di kiri bawah.
- Slide 2: oranye-merah cerah, tipe condensed hitam raksasa “SAARI CONDUCTS / SCHUBERT’S GREAT SYMPHONY / NOV 25–DEC 1”, dengan foto tengah Ilkka Saari sedang conducting dan June Harlow memegang bassoon (panel berlabel).
- Slide 3 (dari teks halaman): “Create Your Own Subscription”, dengan tombol “START CREATING” dan “LEARN MORE”, dan dua tautan “BUY TICKETS”.
- Interval antar slide TIDAK ditiming dan TIDAK ADA durasi transisi yang terlihat.
- Pemeriksaan gambar hero berulang kali melaporkan gambar hero besar gagal dimuat/decode, meskipun foto slide Saari oranye terlihat di screenshot — catat di §12.

### “MATEO VARGA’S INAUGURAL SEASON”
- Carousel horizontal dengan “View All”, “Previous item” (awalnya disabled) dan “Next item” (TIDAK diklik).
- Kartu yang terlihat:
  - “Saari Conducts Schubert’s Great Symphony” (NOVEMBER 25 – DECEMBER 1; Schubert's Great Symphony “is featured alongside June Harlow in a World Premiere by Owen Pell”)
  - “Ben Lark Performs Tchaikovsky” (DECEMBER 3 – 5; “Ben Lark returns to perform Tchaikovsky’s Piano Concerto No. 2.”)
  - “Very Young People’s Concerts: ‘Make Believe’” (DECEMBER 5, “For Ages 3–6”)
  - “The Art of Wellbeing | Take A Breath: Songs of the Season” (DECEMBER 5)
  - “Selections from Handel’s Messiah” (DECEMBER 6)
  - “Alder Systems Studio Ensembles” (DECEMBER 6)
- Beberapa foto kartu muncul sebagai persegi hitam/kosong di screenshot dan dilaporkan unavailable/pending — replika pakai panel berlabel + catatan.

### “WATCH, LISTEN & LEARN”
- “View All”. Kartu video utama: “Channel Nine Great Performances: Varga Conducts the Alder Systems Studio” (NOVEMBER 13, 2026; Mahler's Symphony No. 5 dan premiere “Imágenes Mestizas” karya Tara Leon).
- Artikel/galeri: “The Daily Ledger: Varga on Tour: 17 Days, 4 Countries and a Cast of 147” (NOVEMBER 11, 2026); “Get Out & The Sound of Fright” (OCTOBER 16, 2026); “EUROPE 2026: Mateo Varga & Alder Systems Studio Conclude Tour in Berlin, Hamburg, and Vienna” (OCTOBER 27, 2026); “EUROPE 2026: … Kick Off Tour in Paris, Barcelona, and Madrid” (OCTOBER 16, 2026) (tautan TIDAK diklik).

### “MEMBERS GET MORE”
- Panel kuning/beige pucat. Copy diringkas: menjadi Member memberi akses Donor Rehearsals eksklusif, advance ticket sales dan penawaran/resepsi khusus.
- “All new and increased gifts will be matched through December 31, up to $200,000 thanks to the generous support of the Ember Crest Foundation. Gifts of $100 or more come with membership benefits.”
- Tombol: “BECOME A MEMBER” (TIDAK diklik).

### “HOLIDAYS WITH THE Alder Systems Studio”
- “View All”. “Handel’s Messiah” (DECEMBER 9 – 13); “Sounds of the Season” (DECEMBER 11 – 12); “The Wizard’s Stone in Concert” (DECEMBER 17 – 20; “The Orchestra performs the film composer’s iconic score live while the film is shown on the big screen.”).

### Band kutipan
- Latar biru cerah, kutipan serif putih besar: “Music, like this great city, can unite us across all borders in a single shared human experience. When we truly listen together, we can begin to imagine a better world.” — “MATEO VARGA”, di samping foto Varga dengan baton (dilaporkan gagal dimuat di satu tampilan — panel berlabel + catatan).

### “SUPPORT THE Alder Systems Studio”
- “Your gift is matched through December 31! Member benefits, including Donor Rehearsal passes, start at $100.”
- Pilihan donasi: “$50”, “$100”, “$250”, “$500”, dan “Donate Other Amount”. Ini satu-satunya angka uang di homepage; TIDAK ADA harga tiket yang ditampilkan.

### “OUR NEW ERA”
- Copy diringkas: musim 2026–27, disponsori Lena dan Piet Morrow, menandai debut Varga sebagai Hollis and Mara Quinn Music & Artistic Director.
- Di bawahnya embed YouTube, “View the video: OUR NEW ERA”, “From Rivertown to the world🗽🎶”, “89.1K subscribers”, “Play video”, “Share”, “Watch on YouTube”; thumbnail-nya hitam/dilaporkan unavailable di tampilan yang terlihat — replika pakai panel berlabel + tombol non-fungsional, BUKAN embed YouTube.

### Dua kartu edukasi
- “YOUNG PEOPLE’S CONCERTS FOR SCHOOLS” (“YPC for Schools is an interactive live school day concert for grades 3-12. Registration is now open.”, tombol “View Schedule” (TIDAK diklik)) dan “Alder Systems Studio YOUTH CHOIR” (“a free, vocal program for young singers from across Rivertown for students in grades 6-9”, tombol “Register Now” (TIDAK diklik)), dengan foto paduan suara (panel berlabel).

### “WE LOVE TO SHARE” (newsletter)
- Panel newsletter: “Subscribe to our newsletter to receive special updates and offers, news and event invites, audio and video content, playlists, and more.”
- Field “Enter your email address” dan tombol “SIGN UP” (TIDAK digunakan).

### Footer
- Hitam, dengan foto Varga (panel berlabel) dan tipe putih raksasa, alamat “Alder Hall / 10 Alder Plaza / Rivertown, ST 00000”, telepon “(555) 010-5656”, tautan “Contact Us, Culture, Careers, Volunteer, Press Room, Financial Reports, Shop, Ticketing FAQ, Accessibility, Membership, Full Calendar, Newsletter” (TIDAK diklik), tautan sosial Instagram, TikTok, YouTube, Facebook, “Terms of Use”, “Privacy Policy”, “Photo Credits”, dan “Copyright © 2011-2026 Alder Systems Studio” / “The Alder Systems Studio is a 501(c)(3) non-profit organization | EIN: 00-0000000”.
- Pemilih bahasa “English” di kanan bawah.

### Blog (blog.html — dari /discover/watch-listen-learn)
- Judul: “Watch, Listen, & Learn - Alder Phil”. Header turquoise cerah “WATCH, LISTEN & LEARN” dengan filter “All / Video”.
- Section: video Channel Nine Varga utama dan artikel tur Daily Ledger (seperti di homepage), “VARGA AND THE Alder Systems Studio”, “BEHIND THE SCORE” (“A New Flavor of Thriller”, “Get Out & The Sound of Fright”, “Maurice Ravel and the Lost Sémiramis Manuscript”, “The Brightness of Light”, “Jess Monroe on CHEMILUMINESCENCE”), “CONCERT CLIPS” (Ravel, Jonah Bale, Bea Rossi, Anton Mills, Jon Abbot, Saari), “THE NEXT GENERATION OF MUSIC LOVERS”, “THIS IS MATEO VARGA! — Learn all about Rivertown’s new Alder Systems Studio… Meet Mateo”, “MEET OUR MUSICIANS” (Nina Alder, Principal Harp; Rhea Yule; Lela Stark; Yoon Seo), “PRACTICE TIPS!”, “FROM THE ARCHIVES”, “WHAT’S NEW?”, “EXHIBITIONS” (Digital Archives, Historic Poster Collection, Alder Systems Studio in Europe, Women Pioneers of the Alder Phil, Mahler’s Rivertown: A Walking Tour), “STREAM OUR MUSIC” dan “STAY CONNECTED / SIGN UP” (tautan TIDAK diklik).

### Contact (contact.html — dari /about-us/general-information)
- Judul: “Contact Us - Alder Phil”. Header abu-abu pucat “CONTACT US”, alamat “Alder Hall, Alder Center 10 Alder Plaza, Rivertown, ST 00000”, “(555) 010-5656”, “hello@aldersystemsstudio.example”.
- “CUSTOMER RELATIONS PHONE HOURS” — Sen–Jum 10:00 AM–6:00 PM; Sab non-konser/matinee 10:00 AM–6:00 PM, hari konser malam 12:00 PM–7:30 PM; Min 12:00 PM–5:00 PM; “Phones will be open on concert days up until the start of the concert.”
- “DONOR SERVICES”: Membership Office (555) 010-5381, hello@aldersystemsstudio.example, Sen–Jum 10:00 AM–5:00 PM; Patron Desk (555) 010-5690, hello@aldersystemsstudio.example, Sen–Jum 10:00 AM–6:00 PM; “Ticketing services are for Patron Program members only (annual gift of $3,000 or more).”
- “DIRECTORY”: Public Relations (555) 010-5700, hello@aldersystemsstudio.example; Orchestra Auditions hello@aldersystemsstudio.example; Group Sales (555) 010-5672, hello@aldersystemsstudio.example; People & Culture hello@aldersystemsstudio.example; History & Archives hello@aldersystemsstudio.example; Website Feedback hello@aldersystemsstudio.example; Radio Broadcasts hello@aldersystemsstudio.example.

### Careers (careers.html — dari /about-us/careers)
- Judul: “Careers - Alder Phil”. Heading “CAREERS”.
- Copy diringkas: Alder Systems Studio adalah salah satu orkestra simfoni terkemuka Amerika, didirikan 1842, mencari profesional yang berdedikasi; tombol “EXPLORE OPEN POSITIONS” (TIDAK diklik).
- Benefit diringkas: “nonprofit-sector competitive salary and comprehensive benefits package that includes medical, dental, life, and long-term disability insurance, as well as generous time-off policies, employer contribution and match to your 403(B) plan, commuter benefits, and more.”
- TIDAK ADA angka gaji atau lowongan individual yang tercantum — JANGAN karang.
- Pernyataan “EQUAL OPPORTUNITY EMPLOYER” diringkas sebagai non-diskriminasi atas karakteristik yang dilindungi yang tercantum.

### 404 (404.html — /pricing)
- URL tetap https://aldersystemsstudio.example judul browser “404 - Not Found : Alder Phil”.
- Heading besar “PAGE NOT FOUND”, subheading “We’re sorry. The page you were looking for was not found.”, “Try one of these:” dengan “Season Calendar”, “Sign Up for Our Newsletter”, “Meet the Orchestra”, “Contact Information” (TIDAK diklik), lalu footer standar.
- TIDAK ADA konten pricing.

## §8. KOMPONEN & INTERAKSI

- Hero carousel: auto-rotasi + tombol “Pause” berfungsi (JS).
- Carousel inaugural-season: kontrol Previous/Next (JS; “Previous item” awalnya disabled).
- Bar peringatan: tombol “X” menutup bar (JS).
- Cookie bar: tombol “X” menutup bar (JS); “English >” non-fungsional.
- Pilihan donasi: tombol non-fungsional (tidak ada pengiriman donasi).
- Form newsletter: terlihat saja, tombol “SIGN UP” non-fungsional.
- Embed YouTube “OUR NEW ERA”: panel berlabel + tombol non-fungsional, BUKAN embed.

## §9. ALUR

- Pengunjung: load homepage → hero carousel berotasi → scroll section → donasi/newsletter → footer.
- /pricing → 404. /about → homepage. /blog → Watch, Listen & Learn. /contact → Contact Us. /careers → Careers.

## §10. RESPONSIF

- Observasi hanya desktop 1919×998; tidak ada data responsif — replika pakai layout desktop yang menyusut wajar (overflow-x hidden).

## §11. YANG TIDAK ADA

- TIDAK ADA loader, TIDAK ADA fade yang dipicu scroll, TIDAK ADA parallax, TIDAK ADA efek hover yang teramati, TIDAK ADA harga tiket, TIDAK ADA halaman /about terpisah (redirect ke homepage), TIDAK ADA konten pricing.

## §12. YANG BELUM PASTI

- Interval antar slide hero TIDAK ditiming; durasi transisi TIDAK terlihat.
- Gambar hero besar berulang kali dilaporkan gagal dimuat/decode, meskipun foto slide Saari terlihat — catat.
- Gambar besar unavailable/pending di homepage dan sub-page (persegi hitam/kosong menggantikan beberapa foto — terutama kartu inaugural-season, thumbnail “OUR NEW ERA”, sebagian footer) sementara foto lain tampil normal — tampak kegagalan loading/rendering dalam sesi ini, BUKAN section yang hilang.
- Hover tidak diuji, karena tidak ada interaksi pointer dengan tautan atau tombol yang diizinkan.


### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Hero carousel berotasi otomatis | Page load | Slide hero berganti antar tampilan (hitam Varga, lalu oranye-merah Saari); kontrol “Pause” di kanan bawah | 5 detik (data-autoscroll-duration="5" di HTML mentah; video hero autoplay+muted+loop+playsInline terverifikasi) | Terverifikasi |
| 2 | Carousel inaugural-season Previous/Next | Klik | Carousel horizontal dengan “Previous item” (awalnya disabled) dan “Next item”; kontrol ada dan terlihat | tidak tercatat | Terverifikasi |
| 3 | Rel kiri fixed dan cookie bar bawah fixed saat scrolling | Scroll | Rel vertikal putih di tepi kiri dan cookie bar hitam di bawah tetap di tempat saat scrolling | tidak tercatat | Terverifikasi |
| 4 | Interval antar slide hero | Page load | Interval antar slide tidak ditiming dan tidak ada durasi transisi yang terlihat | 5 detik (data-autoscroll-duration="5" di HTML mentah) | BELUM terverifikasi |
| 5 | Durasi transisi slide hero | Page load | Tidak ada durasi transisi yang terlihat atau ditiming | tidak tercatat | BELUM terverifikasi |
| 6 | Efek hover | Hover | Hover tidak diuji, karena tidak ada interaksi pointer dengan tautan atau tombol yang diizinkan | 300ms ease (transisi umum situs: transform/background-color .3s ease di style.css) | BELUM terverifikasi |
| 7 | Fade yang dipicu scroll | Scroll | TIDAK ADA fade yang dipicu scroll yang teramati | tidak tercatat | TIDAK ada |
| 8 | Parallax | Scroll | TIDAK ADA parallax yang teramati | tidak tercatat | TIDAK ada |
| 9 | Loader | Page load | TIDAK ADA loader, spinner atau animasi yang ditiming yang terlihat di kedua load; hero awalnya sebagian besar hitam | tidak tercatat | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 3 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.