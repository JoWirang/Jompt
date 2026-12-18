# Prompt Final Replika 1:1 — Driftless 91

- **URL:** https://driftless91.example
- **JENIS SITUS:** Platform ticketing / event
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-12-siteinspire (laporan-inspeksi-batch-12.md) + replika-kaboodle-com-spesifikasi.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

# PERAN

Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, dan membangun ulang website agar sama persis 1:1 dengan aslinya.

# TUJUAN

Bangun ulang website Driftless 91 (https://driftless91.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Bangun HANYA dari spesifikasi di bawah ini. Jangan membuka situs asli lagi untuk "menambah-nambah" di luar spesifikasi.

# ATURAN DASAR

1. SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil, jangan ubah tanda baca.
2. JANGAN PERBAIKI TYPO/EJAAN ASLI.
3. JANGAN UBAH ANGKA, HARGA, TANGGAL. Angka disalin persis seperti di spesifikasi.
4. JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau hiasan lain yang tidak ada di spesifikasi. TIDAK ADA harga tiket di situs ini — jangan dibuatkan. Cookie dialog TAMPIL dalam keadaan terbuka seperti saat observasi (tidak diterima/ditolak). Form newsletter hanya ditampilkan, tidak berfungsi.
5. JANGAN TAMBAH EVENT ATAU TEKS. Hanya kartu event, slide fitur, dan testimoni yang tercantum di spesifikasi — 5 slide fitur lain dan slide testimoni lain TIDAK diisi; nama logo klien di "Trusted by" selain "moseley folk festival logo" TIDAK dikarang.
6. JANGAN UBAH MODEL INTERAKSI. Teks hero dan kartu fade-in saat load; carousel kartu hero berganti kartu; dialog cookie muncul beberapa detik setelah load dan tetap terbuka saat scroll.
7. JANGAN UBAH ARSITEKTUR HALAMAN. Situs ini BANYAK HALAMAN: homepage + Discover events. Jangan jadikan satu halaman. Catat redirect: URL yang dimasukkan https://driftless91.example redirect ke https://driftless91.example
8. JANGAN PINDAH ELEMEN. Teks yang aslinya di sebuah section tetap di section itu, bukan di footer.
9. JANGAN UBAH BERAT FONT. Kalau aslinya medium, jangan dibuat extra-bold — font yang terlalu berat akan memecah kata dan mengubah layout.
10. JANGAN BEKUKAN ANIMASI TRANSIEN. Animasi yang teramati di §8A harus tetap berjalan di build.
11. ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Deskripsikan foto asli sedetail mungkin; kalau harus memakai pengganti, catat itu sebagai perbedaan di laporan verifikasi.
12. JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
13. JANGAN PERNAH mengarang kode hex warna atau nama font. Warna dan font hanya deskripsi kata-kata; kalau tidak terpublikasi tulis "described, no hex published".
14. Durasi/easing animasi HANYA kalau teramati; kalau tidak, tulis "tidak tercatat" — jangan karang milidetik.
15. Yang BELUM TERAMATI tetap BELUM TERAMATI — jangan diisi dengan tebakan. Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli, JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

# SPESIFIKASI

# Spesifikasi Replika 1:1 — Driftless 91

- **URL:** https://driftless91.example (redirect ke https://driftless91.example)
- **JENIS SITUS:** Platform ticketing / event
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×, Asia/Riyadh)
- **Sumber:** laporan inspeksi batch-12-siteinspire (laporan-inspeksi-batch-12.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Driftless 91
- URL yang dimasukkan: https://driftless91.example — REDIRECT ke https://driftless91.example di kedua load. Semua observasi di bawah adalah halaman di driftless91.example.
- Jenis situs: Platform ticketing / event
- Tanggal observasi: 26 Nov 2026

## 2. PETA SITUS

- Banyak halaman.
- Halaman utama: homepage (https://driftless91.example)
- Halaman kedua: Discover events (https://driftless91.example) — dicapai dari nav "Discover events".
- "My tickets" ada di nav, tetapi TIDAK dibuka saat observasi — isinya BELUM TERAMATI.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Area atas dan hero: arang gelap / hitam, headline putih sangat besar dan tebal; kata "Driftless 91" di paragraf hero berwarna ungu.
- Tombol hero: ungu ("Organise events") dan putih ("Discover events").
- Kartu carousel hero: kartu putih lebar membulat dengan outline ungu; kartu pertama panel lilac muda/putih; kartu Shambala foto festival luar ruangan hijau; kartu Silverworks Island foto panggung gelap.
- Seksi event: latar putih, kartu event dengan foto.
- Seksi "Discover a world beyond ticketing": gelap.
- Seksi "Choose a partner in growth": latar terang.
- Testimoni: latar terang.
- CTA penutup: pita ungu besar.
- Footer: hitam.
- Cookie dialog: kotak hitam di kanan bawah.

## 4. TIPOGRAFI

(described, no font names published)

- Seluruh situs: sans-serif modern tebal dan membulat; sangat besar dan berat untuk headline hero, berat reguler lebih kecil untuk body copy.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Hero gelap: headline sangat besar di kiri, paragraf lebih kecil di kanan, dua tombol di bawah; di bawah hero, kartu putih lebar membulat (carousel 3 kartu).
- Lalu seksi putih dengan heading "Unrivalled festivals and live experiences" dan grid kartu event (foto, tanggal, nama artis/event, venue).
- Lalu seksi gelap "Discover a world beyond ticketing" dengan link fitur dan panel fitur besar.
- Lalu strip logo "Trusted by", frame Trustpilot, seksi "Choose a partner in growth" di latar terang, seksi testimoni, pita CTA ungu besar, lalu footer hitam dengan form newsletter dan kolom link.
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://driftless91.example)
1. Header (nav + tombol "Book a demo" dan "Create an event")
2. Hero ("Experience live together" + paragraf + 2 tombol)
3. Carousel kartu hero (3 kartu)
4. "Unrivalled festivals and live experiences" (grid kartu event)
5. "Discover a world beyond ticketing" (link fitur + panel slide)
6. "Trusted by" (strip logo) + Trustpilot
7. "Choose a partner in growth"
8. Testimoni
9. CTA penutup ("Want to see how we can power your event?")
10. Footer (newsletter + kolom link)
11. Cookie dialog (kotak hitam kanan bawah, muncul beberapa detik setelah load, tetap terbuka)

### Halaman Discover events (https://driftless91.example)
1. Header (sama)
2. Hero (foto panggung gelap + kerumunan) + heading "Discover events"
3. Filter + search
4. Daftar event (30 nama festival) + "View more events"
5. Footer (sama) + cookie dialog

## 7. PER SECTION

### 7.1 Header (homepage)
- Logo "Driftless 91" dengan "a weezevent company" di bawahnya.
- Nav: "Organise events" (panah dropdown), "Discover events" (panah dropdown), "Help centre", "My tickets"; ikon search; tombol "Book a demo" dan "Create an event" (ungu).

### 7.2 Hero
- Heading besar, verbatim: "Experience live together"
- Paragraf, verbatim: "Driftless 91 rallies the best tech, brands and talent in the entertainment and event industry for your live experience, helping you to bring people together."
- Tombol: "Organise events →" dan "Discover events →"
- Teks hero dan kartu fade-in saat load (teks hero abu-abu redup di sekejap pertama, lalu menjadi putih penuh).

### 7.3 Carousel kartu hero (3 kartu)
- Card 1: "Product update" — "Extras just got smarter" — "We've made extras more flexible for your customers and more profitable for you." — Panel lilac muda/putih dengan screenshot antarmuka pengaturan.
- Card 2: "Success story" — "Silverworks Island" — "Go behind the scenes and discover how Driftless 91 powered the ultimate summer festival series." — "20,000 Capacity per show", "3 Action-packed weekends", "Zero Downtime during ticket drops" — Foto panggung gelap.
- Card 3: "Client spotlight" — "Welcome to Driftless 91, Shambala!" — "Discover how we'll help them get ready for another eclectic August Bank Holiday weekend." — Tiga poin bernomor: "01 Fiercely independent" / "No corporate sponsors, employee-owned"; "02 Radically sustainable" / "Carbon footprint cut by around 90%"; "03 Seriously silly" / "25+ years of Adventures in Utopia" [baris ketiga sebagian terpotong di tepi kartu] — Foto festival luar ruangan hijau.

### 7.4 "Unrivalled festivals and live experiences"
- Heading, verbatim: "Unrivalled festivals and live experiences" (dengan link "View all events").
- Kartu event di homepage, urutan persis (tanggal, artis/event, venue):
  - "5th March 2027", "Chris Lorenzo", "26 Leake Street, London"
  - "4th July 2026", "Mabel", "KOKO, London"
  - "6th June 2026", "Eats Everything", "Motion, Bristol"
  - "27th June 2026", "Sugababes", "Dreamland Margate"
  - "2nd May 2026", "The Smyths", "O2 Academy Liverpool"
  - "30th May 2026", "Sister Sledge", "Dreamland Margate"
  - "18th April 2026", "Ministry of Sound Classical", "Dreamland Margate"
  - "28th March 2026", "Skepta", "Finsbury Park, London"
  - "14th August 2026", "Shambala Festival", "Northamptonshire"
  - "14th August 2026", "Boardmasters", "Newquay, Cornwall"
  - "8th August 2026", "Camp Bestival", "Lulworth Castle, Dorset"
  - "30th July 2026", "Lost Village", "Lincolnshire"
  - "21st August 2026", "Boomtown Fair", "Winchester"
  - "22nd August 2026", "Junction 2", "Boston Manor Park, London"
  - "27th June 2026", "Chase & Status", "Dreamland Margate"
  - "12th September 2026", "Rewind North", "Capesthorne Hall, Macclesfield"
  - "31st July 2026", "Rewind South", "Temple Island Meadows, Henley on Thames"
  - "6th June 2026", "Mighty Hoopla", "Brockwell Park, London"
  - "20th June 2026", "Kaleidoscope", "Alexandra Palace, London"
  - "3rd July 2026", "Shania Twain", "Scarborough Open Air Theatre"
  - "19th July 2026", "Madness", "Trentham Gardens, Stoke on Trent"
  - "6th August 2026", "Creamfields", "Daresbury, Cheshire"
  - "1st July 2026", "Becky Hill", "Engine Rooms, Southampton"
  - "18th July 2026", "Mabel", "Engine Rooms, Southampton"
  - "19th July 2026", "The Specials", "Trentham Gardens, Stoke on Trent"
  - "24th July 2026", "Nelly Furtado", "Trentham Gardens, Stoke on Trent"
  - "13th July 2026", "Busted", "Scarborough Open Air Theatre"
  - "12th July 2026", "Rizzle Kicks", "Engine Rooms, Southampton"
  - "28th July 2026", "Dizzee Rascal", "Engine Rooms, Southampton"
  - "13th July 2026", "Becky Hill", "Scarborough Open Air Theatre"
- Tiap kartu event: foto, tanggal, nama artis/event, venue. TIDAK ADA harga tiket di homepage.

### 7.5 "Discover a world beyond ticketing"
- Heading, verbatim: "Discover a world beyond ticketing"
- Subheading, verbatim: "Your all-in-one solution, from on sale to on site"
- Link fitur: "Advanced ticketing", "Self-service ticketing", "Access control", "Cashless payments", "Staff & accreditation", "CRM & marketing"
- Teks slide yang terlihat, verbatim: "Advanced ticketing" — "Your all-in-one solution, from on sale to on site" — "A simple and secure checkout that converts first-time buyers and keeps loyal fans coming back." — "Own your data" — "Our data dashboards give you live, real-time reporting on sales and customer insights so you can act fast." — "Easy payments" — "We have made it effortless for you to pay for your bookings and get set up — no hidden fees, no complex contracts and no upfront payments for your events." — "Book a demo" — "Create an event" — "1 of 6 slides" [ini slide "Own your data" dalam urutan]
- Panel kanan slide "Own your data" tampil sebagai kotak placeholder abu-abu polos tanpa gambar atau video yang dimuat.
- Slide lain (5 dari 6) TIDAK dibuka — isinya BELUM TERAMATI.

### 7.6 "Trusted by" + Trustpilot
- "Trusted by" — deretan logo klien; hanya satu logo yang terbaca teksnya di page data — "moseley folk festival logo", tampil dua kali — logo lain berupa gambar tanpa teks, sehingga namanya tidak terbaca.
- Trustpilot: frame review Trustpilot tersemat dengan "Review us on" dan logo Trustpilot.

### 7.7 "Choose a partner in growth"
- Heading, verbatim: "Choose a partner in growth"
- "The tech to scale, with the support to match."
- "Minimum friction, maximum revenue."
- "Seamless flow"
- "Integrated upsells"
- "Native payment plans"
- "Our fully white label booking portal lets you stack tickets, accommodation, transport, and extras in one smooth flow. Designed to feel like your brand and to convert like it too."
- "Book a demo"
- Tombol: "View slide 1" dan "View slide 2" (tiga set kontrol ini ada di page data).

### 7.8 Testimoni
- Testimoni pertama yang tampil, verbatim: "At Broadwick Live, our focus is always on creating seamless, guest-first experiences - from the moment a fan first visits our site, to the moment they arrive at our venue. Having a ticketing partner that shares that commitment makes all the difference." — "Bradley Thompson" — "Group MD, Broadwick Venues"
- Slide testimoni lain ada tetapi TIDAK dibuka — isinya BELUM TERAMATI.

### 7.9 CTA penutup
- Heading, verbatim: "Want to see how we can power your event?"
- Tombol: "Book a demo"

### 7.10 Footer (homepage)
- "Sign up to our newsletter"
- "Do you want to be notified about all the latest festivals in the UK and around the globe?"
- Form: field email dengan placeholder "hello@driftless91.example" (required), checkbox "Accept terms and conditions", tombol "Register" (nama form di page data adalah "Formulaire de contact"). Form TIDAK diisi saat observasi.
- "About" — link: "Blog", "Careers", "Work with us"
- "Support" — link: "Terms & conditions", "Privacy & cookies", "Help centre"
- "Follow us" — ikon sosial (Facebook "f", LinkedIn "in", dan ikon kamera Instagram terlihat; page data berisi tujuh link sosial, sebagian besar tanpa teks terlihat)
- "© Driftless 91 2026"
- "Website by Nouvelle Cuisine"
- Tidak ada harga tiket di homepage.

### 7.11 Cookie dialog (muncul di kedua load, tidak diterima atau ditolak)
- Kotak hitam di kanan bawah, heading "Cookies", tombol X "Close dialog", teks verbatim: "To analyse our visitor data, improve our website, and show personalised content to give you the best experience, we use cookies. For more information about cookies please visit the 'Privacy & cookies' page."
- Tombol: "Accept", "Deny", "View preferences", dan link "Privacy & cookies".
- Dialog muncul beberapa detik setelah halaman dimuat (tidak terlihat di sekejap pertama load 2, lalu muncul). Dialog tetap terbuka saat scroll dan menutupi sebagian footer di kanan bawah.

### 7.12 Halaman Discover events (https://driftless91.example)
- Heading: "Discover events"
- "Find your next unmissable moment with Driftless 91."
- Filter: "Location", "Date", "Popular", "Festival", "Family friendly", "Free", "Accessibility", "Price" — dan tombol "Apply filters".
- Filter Location berisi: "London", "South West", "Scotland", "North West", "South East", "North East", "East of England", "Midlands", "Wales", "Northern Ireland", "Europe", "Rest of the World".
- Field search: "Search for an event" (dengan tombol "Search") dan kontrol "Clear filters".
- Daftar event (31 nama sesuai urutan tampil; tanggal di 2026, sebagian besar Agustus 2026, sebagian Mei, Juni, Juli, dan September 2026 — tanggal per event tidak semuanya diverifikasi ulang di catatan): Shambala Festival, Victorious Festival, Rewind Festival, Boomtown Fair, Boardmasters, Reading Festival, Leeds Festival, Isle of Wight Festival, Camp Bestival, The Lost Village, Truck Festival, Y Not Festival, Kendall Calling, Latitude Festival, Wilderness Festival, Green Man Festival, End of the Road Festival, All Points East, TRNSMT Festival, Parklife Festival, Creamfields, Lovebox, We Are FSTVL, El Dorado Festival, Forbidden Forest, Snowbombing, The Great Escape, Live At Leeds, Dot To Dot, Slam Dunk Festival, Download Festival. Lalu link "View more events".
- Hero image di halaman ini: foto panggung gelap dengan kerumunan. TIDAK ADA harga tiket di daftar event. Cookie dialog yang sama muncul di halaman ini dan dibiarkan tidak disentuh.

## 8. KOMPONEN & INTERAKSI

- Header: tautan nav dan dropdown, ikon search dan field "Start searching", tombol "Book a demo" dan "Create an event".
- Hero: teks dan kartu fade-in saat load; carousel kartu hero berganti kartu.
- Kartu event: tautan (tidak diklik saat observasi).
- Link fitur: 6 link; kontrol slide "View slide 1" / "View slide 2".
- Frame Trustpilot tersemat.
- Form newsletter: field email, checkbox, tombol "Register" (tidak diisi).
- Link footer.
- Cookie dialog: "Accept" / "Deny" / "View preferences" / "Close" (tidak disentuh).
- Tidak ada sign-in; "My tickets" TIDAK dibuka.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Teks hero dan kartu fade-in saat load (abu-abu redup menjadi putih penuh) | Load — hero homepage | Terverifikasi | tidak tercatat |
| 2 | Carousel kartu hero berganti kartu | Otomatis / tampil — carousel hero | Terverifikasi | tidak tercatat |
| 3 | Dialog cookie muncul beberapa detik setelah load | Load — kanan bawah | Terverifikasi | 600ms (cmplz-fadein) |
| 4 | Slider fitur ("Discover a world beyond ticketing") berganti slide | Klik kontrol slide — seksi fitur | BELUM TERAMATI | tidak tercatat |
| 5 | Slider testimoni berganti testimoni | Klik / tampil — seksi testimoni | BELUM TERAMATI | tidak tercatat |
| 6 | Dropdown nav "Organise events" / "Discover events" terbuka | Klik — header | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 3 gerakan. Belum teramati: 3 gerakan/elemen.

## 9. ALUR

1. Buka homepage → hero fade-in (teks redup menjadi putih penuh) → carousel 3 kartu → grid event → seksi fitur (slide "Own your data") → "Trusted by" + Trustpilot → "Choose a partner in growth" → testimoni pertama → CTA ungu → footer + form newsletter.
2. Cookie dialog muncul beberapa detik setelah load dan tetap terbuka saat scroll, menutupi sebagian footer kanan bawah.
3. Klik nav "Discover events" → halaman Discover events → filter + search → daftar 31 festival → "View more events".
4. Alur slider fitur, slider testimoni, dropdown nav, dan "My tickets": BELUM TERAMATI (tidak diklik / tidak dibuka).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati (viewport screenshot 1919 x 998 piksel sumber). Tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- Tidak ada harga tiket di homepage maupun di halaman Discover events.
- Tidak ada sign-in / login.
- Tidak ada form yang diisi (form newsletter hanya ditampilkan).

## 12. YANG BELUM PASTI

- Isi 5 slide fitur lain (dari 6): BELUM TERAMATI (tidak dibuka).
- Isi slide testimoni lain: BELUM TERAMATI (tidak dibuka).
- Isi dropdown "Organise events" / "Discover events": BELUM TERAMATI (tidak dibuka).
- Isi halaman "My tickets": BELUM TERAMATI (tidak dibuka).
- Nama logo klien di "Trusted by" selain "moseley folk festival logo": BELUM TERAMATI (logo berupa gambar tanpa teks).
- Tanggal per event di halaman Discover events: tidak semuanya diverifikasi ulang di catatan observasi.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Durasi / easing sebagian besar animasi: tidak tercatat — kecuali dialog cookie (fade-in 600ms, keyframe cmplz-fadein), terukur dari CSS situs.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Driftless 91 — https://driftless91.example → https://driftless91.example

Sumber: https://driftless91.example (redirect ke https://driftless91.example) — dicek terminal 27 Nov 2026, homepage 311.544 byte, CSS 4 file, total 416.240 karakter (file CSS) + 14.545 karakter inline.
- CSS: 4 file (200; 2.947 + 2.782 + 410.447 + 60 byte — termasuk stylesheet Complianz + tema; 2 file ketemu via href tanda kutip tunggal). 0 gagal.
- Font: Graphik Regular + Medium (woff2 tema), SpaceMono.
- Warna token: `--adp-*` (datepicker Air): background #fff, hover #f0f0f0, active #eaeaea, color #4a4a4a, secondary #9c9c9c, border #dbdbdb. Hex tersering: #781fff (8×), #0f0f14 (7×), #f0f5fa (5×), #dedede (4×), #dc3232 (3×).
- Elemen utama / inline style: inline `style="...transition..."` 0. H1 tanpa class, teks "Experience live together". Container `max-w-[...]`: tidak ada (`max-w-30vw` 23×, `max-w-200px` 23×). Grid `grid-cols-*`: tidak ada.
- Durasi & easing (TERVERIFIKASI — dipakai mengisi §8A):
  - `cmplz-fadein` — animation-duration 600ms (dialog cookie Complianz) → §8A baris 3 (dialog cookie muncul).
  - Lainnya (bukan baris §8A): `moveline` .8s cubic-bezier(.785,.135,.15,.86) forwards (garis bawah link saat hover); `moveOut` .3s ease-in-out forwards (panah tombol prev/next carousel saat hover — BUKAN pergantian kartu baris 2); `spin` 1s linear infinite (spinner form kontak); `blink` 2000ms (hanya fallback `prefers-reduced-motion` untuk spinner form).
  - Duration classes: 200/300/500/1000ms. Easing tersering: cubic-bezier(.4,0,.2,1) 35×, linear 34×, ease-in-out 19×, cubic-bezier(.785,.135,.15,.86) 16×, cubic-bezier(.19,1,.22,1) 11×.
- Layout & mobile: breakpoint @media 480/600/768/783/1024/1280/1440/1920px. Radius tersering 4px (14×), 9999px (9×), 3px (4×), 1.5rem (3×), 50% (3×). Font-size tersering .875rem (14×), 1.125rem (7×), 14px (5×), 1rem (5×). Class `sm:`/`md:`/`lg:` tidak ada — ukuran HP/tablet/desktop tidak tercatat. `prefers-reduced-motion` 1 aturan.
- Yang BELUM TERAMATI: durasi §8A baris 1 (hero fade-in), 2 (carousel kartu — interval pergantian tidak ada di CSS; build memakai placeholder 5s), 4 (slider fitur), 5 (slider testimoni), 6 (dropdown nav).

# INSTRUKSI BUILD

Bangun situs HANYA dari spesifikasi di atas, sebagai HTML + CSS + JS dalam satu file (index.html). Homepage + halaman Discover events sebagai view terpisah dengan navigasi yang berfungsi (tautan nav "Discover events" membuka view Discover events). Homepage: hero gelap + carousel 3 kartu (berputar otomatis), grid kartu event lengkap dari spek, seksi fitur dengan slide "Own your data" yang terlihat (panel kanan berupa kotak placeholder abu-abu polos), strip "Trusted by", frame Trustpilot, seksi "Choose a partner in growth", testimoni pertama, CTA ungu, footer hitam dengan form newsletter, dan cookie dialog hitam kanan bawah dalam keadaan terbuka. Foto/gambar berhak cipta diganti blok placeholder berwarna deskriptif dan dicatat sebagai perbedaan di laporan verifikasi. Warna di build memakai nama warna CSS deskriptif (bukan kode hex karangan) dan font memakai keluarga generik (sans-serif / serif / monospace). Durasi transisi di build adalah nilai placeholder karena tidak tercatat di observasi — catat di laporan verifikasi.

# BATASAN YANG JUJUR

- Isi 5 slide fitur lain (dari 6) tidak teramati — build tidak mengarangnya.
- Isi slide testimoni lain tidak teramati — build tidak mengarangnya.
- Isi dropdown "Organise events" / "Discover events" dan halaman "My tickets" tidak teramati — build tidak menebaknya.
- Nama logo klien di "Trusted by" selain "moseley folk festival logo" tidak teramati — build tidak mengarangnya.
- Tanggal per event di halaman Discover events tidak semuanya diverifikasi ulang di catatan observasi.
- Foto/gambar berhak cipta tidak disalin mentah — replika ini untuk belajar.
- Perilaku mobile/tablet yang tidak teramati ditulis "not verified", bukan ditebak.
