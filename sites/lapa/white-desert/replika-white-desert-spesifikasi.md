# Spesifikasi Replika — Alder Systems 46
- URL: https://aldersystems46.example
- Jenis situs: Company profile / landing page operator ekspedisi (banyak halaman)
- Tanggal observasi: Kamis, 26 November 2026, sekitar 09:10–09:15 UTC (observasi visual live desktop, viewport 1919×998)
- Sumber: ~/workspace/replika-website-270/inspeksi-visual-batch25-2026-11-26.md, section Alder Systems 46 (#121)
- Catatan: nilai hex di bawah adalah perkiraan visual, bukan nilai dari stylesheet.

## §1 — IDENTITAS
- Nama situs: Alder Systems 46
- URL: https://aldersystems46.example
- Jenis situs: Company profile / landing page operator ekspedisi Antartika (banyak halaman)
- Tanggal observasi: Kamis, 26 November 2026, sekitar 09:10–09:15 UTC
- Judul halaman homepage: "Luxury Adventures in Antarctica | Alder Systems 46"

## §2 — PETA SITUS
- Banyak halaman.
- Homepage: https://aldersystems46.example (halaman utama yang ditiru)
- /prices — "Dates & Rates" (pengganti halaman pricing; pemilih musim "2026 – 2027" / "2027 – 2028")
- /about/founders — "Founders" (pengganti /about)
- /enquire — "Enquire" (tujuan redirect /contact)
- Halaman 404 situs sendiri: /pricing dan /about mengembalikan halaman "NOT FOUND" / "The page you're looking for doesn't exist." tanpa redirect
- /blog redirect ke homepage (tidak ada halaman Blog terpisah)
- /contact redirect ke /enquire
- /careers redirect ke /about/founders
- Hierarki: homepage → /prices, /about/founders, /enquire; footer menautkan Itineraries, Camps, Antarctica, About, Social (halaman individual itinerary/camp/region tidak dibuka — tidak terverifikasi)
- Halaman utama yang ditiru: homepage + /prices + /about/founders + /enquire + halaman 404 situs

## §3 — PALET WARNA (perkiraan visual)
- Latar utama: putih / es sangat terang (#FFFFFF / #F7F8F7 perkiraan)
- Teks utama: hitam pekat / arang (#111111 perkiraan)
- Teks sekunder: abu-abu gelap (#555555 perkiraan)
- Aksen hover: oranye (teramati pada tombol header "Rates" saat hover; hex tidak tercatat)
- Hero: foto pemandangan dari jendela pesawat di atas gunung es / ice shelf (biru es, putih)
- Placeholder gambar saat load: abu-abu polos (teramati sebelum foto hero dan banner 404 dimuat)
- Tidak ada mode gelap/terang yang teramati.

## §4 — TIPOGRAFI
- Display: huruf kapital besar, sans-serif grotesque, berat medium–bold (teramati); H1 hero "ANTARCTICA" raksasa, rata tengah
- Isi: sans-serif, regular, ukuran relatif kecil–sedang
- Label/koordinat: huruf kapital kecil, tracking lebar (mis. koordinat camp, "CPT – WFR")
- Alignment: hero rata tengah; section isi rata kiri (teramati)
- Berat font tidak diukur dari stylesheet — dicatat dari pengamatan visual.

## §5 — LAYOUT UMUM
- Full-bleed hero dengan foto; konten section dalam container lebar
- Header: logo "Alder Systems 46" di tengah; kiri tiga tombol "Experience", "Operation", "About"; kanan link "Rates" dan "Enquire"
- Jarak antar-section besar, bernapas; garis pemisah tipis antar kelompok konten (teramati)
- Radius sudut: kecil / mendekati 0 pada kartu (teramati)
- Tidak ada sidebar.

## §6 — URUTAN SECTION PER HALAMAN

### Homepage (https://aldersystems46.example)
1. Header/nav
2. Hero — H1 "ANTARCTICA"
3. Intro — "VAST, MAJESTIC AND UNIMAGINABLY BEAUTIFUL — SETTING FOOT IN ANTARCTICA'S FABLED INTERIOR REMAINS A RARE AND EXTRAORDINARY EXPERIENCE." + "OUR SEASON"
4. "OUR TRIPS" — lima kartu
5. Quote — "Patrick Woodhead", "Co-Founder & CEO"
6. "OUR CAMPS" / "POLAR COMFORT" — tiga camp
7. Quote — "STANLEY STEWART"
8. Flight — "CPT – WFR", "TO THE END OF THE EARTH"
9. CTA — "START PLANNING YOUR ADVENTURE"
10. "HOW IT WORKS" — enam langkah
11. Footer

### /prices ("DATES & RATES")
1. Header/nav
2. Heading "DATES & RATES" + intro rates per person sharing + pemilih musim "2026 – 2027" / "2027 – 2028"
3. Enam kartu itinerary dengan harga
4. Footer

### /about/founders ("FOUNDERS")
1. Header/nav
2. H1 "FOUNDERS" / "HOW IT ALL STARTED" / "OUR STORY"
3. Tab/tombol "Founders" / "Foundation" / "Sustainability" / "Our Partner"
4. Ringkasan asal-usul + quote Patrick Woodhead ("Polar Explorer")
5. Kartu "FOUNDATION" / "OPERATION" / "SUSTAINABILITY" / "REGIONS" (masing-masing "Learn More")
6. Footer

### /enquire ("START PLANNING")
1. Header/nav
2. H1 "START PLANNING" + subtext Guest Relations
3. Form enquiry (tidak diisi)
4. Quote "NICK REMSEN"
5. Footer

### Halaman 404 situs (/pricing, /about)
1. Header/nav
2. H1 "NOT FOUND" + "The page you're looking for doesn't exist." + foto gunung
3. Footer

## §7 — PER SECTION

### Homepage — Header
- Logo "Alder Systems 46" di tengah (link)
- Kiri: tiga tombol bergaya dropdown — "Experience", "Operation", "About" (tidak diklik; isi menu tidak terverifikasi)
- Kanan: link "Rates" (ke /prices) dan "Enquire" (ke /enquire)

### Homepage — Hero
- H1 "ANTARCTICA"
- Subtext: "Luxury and adventure in the most remote place on Earth" dan "The Last Continent"
- Tombol "Watch Film" (berlabel "Video preview Watch Film")
- Gambar hero: pemandangan dari jendela pesawat di atas gunung es / ice shelf
- Hero pinned / scroll-driven: gambar hero dan teks "ANTARCTICA" tetap terlihat untuk jarak scroll yang panjang, dengan overlay kabut/awan ("Mist transition", "Clouds overlay", "Clouds overlay 2")

### Homepage — Intro
- Heading: "VAST, MAJESTIC AND UNIMAGINABLY BEAUTIFUL — SETTING FOOT IN ANTARCTICA'S FABLED INTERIOR REMAINS A RARE AND EXTRAORDINARY EXPERIENCE."
- Sub-heading: "OUR SEASON"
- Ringkasan: musim November–Februari, penerbangan dari Cape Town, camp terbatas 12 tamu, "a team of over 100 on the ground"

### Homepage — "OUR TRIPS"
- Lima kartu:
  - "Baby Penguins & Blue Tunnels" — US $75,250 — "Early Season"
  - "South Pole & Penguins" — US $115,500 — (tanpa label musim di homepage)
  - "South Pole & Blue Rivers" — US $115,500 — "Late Season"
  - "The Long Stay" — US $110,500 — "Late Season"
  - "Antarctica in a Day" — US $16,500 — "Entire Season"
- Harga ditulis persis "US $" seperti di situs (bukan "$" saja dan bukan "USD")
- Apakah kartu berada dalam carousel tidak tercatat

### Homepage — Quote Patrick Woodhead
- Nama "Patrick Woodhead", peran "Co-Founder & CEO"
- Quote tentang dua dekade Alder Systems 46; teks panjang diringkas, tidak dikutip penuh

### Homepage — "OUR CAMPS" / "POLAR COMFORT"
- Teks: "With only six suites per camp…"
- Tiga camp:
  - "WHICHAWAY" — "Our original camp, newly reimagined." — "[70º 48' 00\" S, 11º 23' 00\" E]"
  - "ECHO" — "Inspired by astronauts, used by explorers." — "[71°32'47\" S, 8°50'11\" E]"
  - "EXPLORER" — "Polar adventure meets chalet-style." — "[71º 31' 37\" S, 8º 51' 20\" E]"

### Homepage — Quote Stanley Stewart
- Nama "STANLEY STEWART"
- Quote: "…the coldest, driest, highest, windiest space on the planet. But its beauty is what will break your heart."

### Homepage — Flight "CPT – WFR"
- Heading: "TO THE END OF THE EARTH"
- "Cape Town" — "33º 58' 17\" S 18º 36' 13\" E"
- "Wolf's Fang Runway" — "71° 31' S, 08° 48' E"
- "Flying time" — "05:30 HRS"
- "Distance" — "4,220 KM / 2,610 MI"
- "Average summer temp. on ice" — "-5°C / 23° F"
- Tombol "Watch Film" kedua di sini

### Homepage — CTA
- "START PLANNING YOUR ADVENTURE", link "Get in touch"

### Homepage — "HOW IT WORKS"
- Enam langkah (teks ada di halaman): "1. Consultation", "2. Confirmation", "3. Planning", "4. On-Boarding", "5. Safety Briefing", "6. Departure"; tombol "Close" juga tercantum
- Disebutkan deposit (jumlah tidak dinyatakan), asuransi perjalanan / pemeriksaan medis "within 30 days", safety briefing Cape Town di "16 Loop Street", dan Boutique online
- Tidak diklik untuk membukanya, jadi apakah ini panel yang bisa diperluas atau section tidak tercatat

### Homepage — Footer
- Grup kontak:
  - "Guests Enquiries" — hello@aldersystems46.example, "+27 82 572 8582", "Schedule a call"
  - "Trade Enquiries" — hello@aldersystems46.example, "+27 64 890 1472"
  - "Other Enquiries" — hello@aldersystems46.example, hello@aldersystems46.example, hello@aldersystems46.example
- Kolom link:
  - "Itineraries" — lima trip di atas plus "Discovery Week", "View All"
  - "Camps" — "Whichaway Camp", "Echo Base", "Explorer Camp", "View All"
  - "Antarctica" — "The High Polar Plateau", "Ice Shelf Coast", "Emperor Penguin Ice Fields", "The Mountains", "The Rock Oasis", "Aviation", "View All"
  - "About" — "Founders", "Echo Charlie"
  - "Social" — "Instagram", "LinkedIn", "Facebook", "Youtube"
- Tombol/link: "Watch Film" ketiga, "Dates & Rates", "Enquire now", "Newsletter Signup"
- Gambar award/badge: "IAATO", "Carbon Neutral", "Global Vision Awards", "Condé Nast", "TripAdvisor", "20 Years"
- Quote: "“We all have our own white South”" — "SIR ERNEST SHACKLETON"
- Legal: "Website Terms of Use", "Booking Terms", "Privacy Policy", "Cookies Policy", "Website by Malvah"
- Copyright persis: "Whitedesert©2026. All rights reserved." (tanpa spasi setelah "White")
- Tombol live-chat bundar gelap (ikon chat-bubble) terlihat kanan bawah di tampilan footer homepage; tidak diklik

### /prices — "DATES & RATES"
- Intro: "Our trip dates are fixed, with rates priced per person, sharing. Solo travellers are welcome, as are exclusive-use families and groups, from age 10 to 85 years old."
- Pemilih musim "2026 – 2027" / "2027 – 2028" (2026–2027 ditampilkan; harga 2027–2028 tidak dicek)
- Enam itinerary, harga per orang sharing:
  - "Baby Penguins & Blue Tunnels" — Whichaway Camp/Echo Base US $75,250; Explorer Camp US $65,000. "See Emperor chicks take their first steps and explore the Blue Ice Tunnels on this early-season journey."
  - "South Pole & Penguins" — Whichaway/Echo US $115,500; Explorer US $95,000. "Our most popular itinerary, which includes a journey to the South Pole — visited by fewer than 500 people each year — and a visit to the Emperor Penguin colony."
  - "South Pole & Blue Rivers" — Whichaway/Echo US $115,500 (tidak ada harga Explorer yang tercantum). "Our newest itinerary."
  - "The Long Stay" — Whichaway/Echo US $110,500 (tidak ada harga Explorer yang tercantum). "Experience both of our main camps — Whichaway and Echo — on our longest itinerary".
  - "Antarctica in a Day" — US $16,500 (tanpa label camp). "Cape Town to Antarctica and back — descend into an ice cave, rappel down a glacier and toast with champagne in our ice bar".
  - "Discovery Week" — Explorer Camp US $45,000 (tidak ada harga Whichaway/Echo yang tercantum; tidak ditampilkan di daftar trip homepage, hanya di footer dan di /prices). "Join a one-of-a-kind week immersed in the awe-inspiring landscapes of Antarctica, led by renowned scientists".
- Setiap kartu /prices punya kontrol "Trip Dates", "More info"/"More Info", dan "Start planning" — tidak ada yang diklik, jadi tanggal trip spesifik tidak tercatat
- Yang termasuk (dari teks homepage/prices, tidak ada daftar inclusions terpisah yang terlihat): penerbangan Airbus business-class Cape Town–Wolf's Fang Runway, menginap di camp (enam suite per camp, pod berpemanas, air mengalir segar, makanan gourmet-chef, wine), aktivitas terpandu

### /about/founders — "FOUNDERS"
- Judul halaman: "About Alder Systems 46 | Founders"
- H1 "FOUNDERS" / "HOW IT ALL STARTED" / "OUR STORY"
- Tab/tombol "Founders", "Foundation", "Sustainability", "Our Partner" (tidak diklik)
- Ringkasan asal-usul: "a handful of tents" menjadi "world-leading Antarctic enterprise"
- Quote Patrick Woodhead ("Polar Explorer")
- Kartu "FOUNDATION" ("Making an impact at the edge of the world."), "OPERATION", "SUSTAINABILITY", "REGIONS", masing-masing "Learn More" (tidak diklik)

### /enquire — "START PLANNING"
- Judul halaman: "Enquire | Alder Systems 46"
- H1 "START PLANNING"
- Subtext: "Please share a few details, and our Guest Relations team will be in touch within 24 hours to discuss your Antarctic adventure."
- Form (TIDAK diisi). Field/section:
  - "When do you want to travel?" ("This Season Nov 2026 - Feb 2027", "Next Season Nov 2027 - Feb 2028")
  - "Travel Month?" ("November", "December", "January", "Not sure", "Day trip from Cape Town")
  - "What are you interested in?" ("Baby Penguins", "South Pole", "Ice Tunnels", "Blue Rivers", "Science Week", "Not sure")
  - "Contact Information" ("Name*", "Surname*", "Email Address*", dropdown "Country", "City / Zip / Time Zone", dropdown kode negara telepon "+ext" plus "Phone Number", "Tell us more about your trip: number of travellers, celebrations, aspirations, etc.")
  - Tombol "Submit Form" (terlihat disabled di tampilan halaman)
- Quote di halaman: "NICK REMSEN"

### Halaman 404 situs
- H1 "NOT FOUND"
- Teks: "The page you're looking for doesn't exist."
- Judul halaman: "Alder Systems 46 | Luxury adventures in Antarctica"
- Foto gunung (muncul setelah placeholder abu-abu sebentar)
- Berlaku untuk /pricing dan /about (tanpa redirect)

## §8 — KOMPONEN & INTERAKSI
- Header dropdown "Experience", "Operation", "About": bergaya dropdown, tidak diklik — isi dan perilaku tidak terverifikasi
- Hero pinned / scroll-driven (lihat §8A)
- Kartu trip dan camp: statis di tampilan yang terlihat; apakah carousel tidak tercatat
- "HOW IT WORKS": enam langkah tercantum sebagai teks; perilaku buka/tutup panel tidak terverifikasi
- Kontrol /prices "Trip Dates", "More info"/"More Info", "Start planning": tidak diklik — perilaku tidak tercatat
- Pemilih musim /prices "2026 – 2027" / "2027 – 2028": hanya musim 2026–2027 yang dicek
- Tombol "Watch Film" (3×): tidak diklik; tidak ada elemen video yang teramati di halaman mana pun
- Cookie banner: muncul di setiap halaman, kanan bawah; tombol "Accept"/"Reject" tidak diklik
- Tombol live-chat bundar gelap: tidak diklik
- "Newsletter Signup": tidak diklik
- Form /enquire: tidak diisi; "Submit Form" terlihat disabled
- Tidak ada marquee, carousel yang maju otomatis, counter animasi, headline kata berputar, atau efek kursor yang teramati

## §8A — TABEL GERAKAN ANIMASI

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Hero pinned / scroll-driven — gambar hero dan teks raksasa "ANTARCTICA" tetap terlihat untuk jarak scroll yang panjang, dengan overlay kabut/awan ("Mist transition", "Clouds overlay", "Clouds overlay 2") | Scroll | Hero tetap di layar saat scroll awal; konten utama lalu bergerak melalui section di atasnya | tidak tercatat | V |
| 2 | Gambar memudar / memuat — foto hero dan banner 404 muncul setelah placeholder abu-abu awal | Load halaman | Placeholder abu-abu polos, lalu foto muncul | 250ms ease-in-out (fadeIn, CSS) | V |
| 3 | Hover tombol header "Rates" tersorot oranye | Hover | Tombol "Rates" terlihat tersorot oranye saat kursor di atasnya | 300ms (transition: color .3s, CSS) | V |
| 4 | Panel "HOW IT WORKS" buka/tutup | Klik | Tidak tercatat — tidak diklik, apakah panel bisa diperluas atau section statis tidak terverifikasi | tidak tercatat | B |
| 5 | Kartu trip dan camp — carousel atau statis | Scroll / klik | Tidak tercatat — apakah kartu berada dalam carousel tidak terverifikasi | tidak tercatat | B |
| 6 | Kontrol "MORE INFORMATION" di /prices | Klik | Tidak tercatat — tidak diklik, apakah membuka modal/panel tidak terverifikasi | tidak tercatat | B |
| 7 | Tombol "Watch Film" (3×: hero, section flight, footer) — memutar film | Klik | Tidak tercatat — tidak diklik, tidak ada video yang diputar | tidak tercatat | B |
| 8 | Pemilih musim /prices "2026 – 2027" / "2027 – 2028" — ganti harga | Klik | Tidak tercatat — hanya musim 2026–2027 yang dicek | tidak tercatat | B |
| 9 | Kontrol kartu /prices "Trip Dates", "More info", "Start planning" | Klik | Tidak tercatat — tidak ada yang diklik; tanggal trip spesifik tidak tercatat | tidak tercatat | B |
| 10 | Cookie banner — tombol "Accept" / "Reject" menutup banner | Klik | Tidak tercatat — tidak ada tombol yang diklik | tidak tercatat | B |
| 11 | Tombol live-chat bundar gelap — membuka chat | Klik | Tidak tercatat — tidak diklik | tidak tercatat | B |
| 12 | Tombol footer "Newsletter Signup" | Klik | Tidak tercatat — tidak diklik | tidak tercatat | B |
| 13 | Menu dropdown header "Experience", "Operation", "About" — membuka menu | Klik / hover | Tidak tercatat — tidak dibuka | tidak tercatat | B |
| 14 | Scroll reveal — section muncul saat masuk viewport | Scroll | Tidak tercatat — konten hanya muncul saat scroll; tidak diverifikasi sebagai gerakan terpisah | 1.4s (reveal-opacity); 1.4s cubic-bezier(.16,1,.3,1) (reveal-transform, CSS) | B |
| 15 | Loader / preloader | Load halaman | Tidak ada di situs — tidak ada loading screen, spinner, atau preloader yang teramati di halaman mana pun | tidak tercatat | X |
| 16 | Marquee / ticker teks berjalan | Otomatis | Tidak ada di situs | tidak tercatat | X |
| 17 | Carousel yang maju otomatis | Otomatis | Tidak ada di situs | tidak tercatat | X |
| 18 | Counter animasi / angka menghitung naik | Scroll | Tidak ada di situs | tidak tercatat | X |
| 19 | Headline kata berputar | Otomatis | Tidak ada di situs | tidak tercatat | X |
| 20 | Efek kursor kustom | Gerakan mouse | Tidak ada di situs | tidak tercatat | X |
| 21 | Video autoplay | Load halaman | Tidak ada di situs — tidak ada elemen video yang teramati di halaman mana pun | tidak tercatat | X |

Terdokumentasi: 3 gerakan. Belum teramati: 18 gerakan.

## §9 — ALUR
- Enquiry (/enquire): pilih musim → pilih bulan travel → pilih minat → isi Contact Information → "Submit Form" (terlihat disabled; form tidak diisi/dikirim saat observasi)
- "HOW IT WORKS": "1. Consultation" → "2. Confirmation" (deposit, jumlah tidak dinyatakan) → "3. Planning" → "4. On-Boarding" (asuransi perjalanan / pemeriksaan medis "within 30 days") → "5. Safety Briefing" (Cape Town, "16 Loop Street") → "6. Departure"
- Tidak ada keranjang/checkout (bukan toko online); tidak ada sign-in yang terlihat atau dicoba

## §10 — RESPONSIF
- Hanya desktop yang teramati (screenshot 1919×998)
- Layout mobile/tablet tidak terverifikasi — tidak ditebak
- Perilaku header saat scroll tidak tercatat secara terpisah

## §11 — YANG TIDAK ADA
- Tidak ada halaman pricing (/pricing = 404)
- Tidak ada halaman /about (/about = 404)
- Tidak ada halaman Blog/Journal (/blog redirect ke homepage)
- Tidak ada halaman Careers terpisah (/careers redirect ke /about/founders; tidak ada daftar pekerjaan)
- Tidak ada loader/preloader
- Tidak ada elemen video di halaman mana pun yang dibuka
- Tidak ada marquee, carousel otomatis, counter animasi, headline kata berputar, efek kursor
- Tidak ada harga bulanan/tahunan, toggle billing, free plan/trial (bukan produk langganan)
- Tidak ada jumlah deposit, mata uang lain, angka pajak/biaya
- Tidak ada pop-up atau modal lain selain cookie banner

## §12 — YANG BELUM PASTI
- Menu header "Experience", "Operation", "About" (tidak dibuka)
- Halaman itinerary individual, halaman camp, halaman region Antarctica, link "View All" (tidak dibuka)
- Kontrol "Trip Dates" dan "More info", "Start planning", "Schedule a call" (tidak diklik)
- Link footer "Dates & Rates" / "Enquire now", "Newsletter Signup", link media sosial, halaman legal/policy (tidak diklik/dibuka)
- Tombol "Watch Film" (tidak diklik; autoplay/durasi video tidak tercatat)
- "MORE INFORMATION" di /prices (tidak diklik)
- Harga musim 2027–2028 (tidak dicek)
- Tab "Foundation" / "Sustainability" / "Our Partner" serta kartu "Learn More" di halaman Founders (tidak diklik)
- Tanggal trip spesifik (tidak tercatat; hanya musim dan catatan "specific to a week to week schedule")
- Durasi loader, durasi animasi, dan tanggal trip persis (tidak tercatat)
- Teks terpotong oleh tampilan browser di beberapa paragraf/quote panjang (diringkas, tidak dikutip penuh)
- Perilaku buka/tutup panel "HOW IT WORKS" (tidak terverifikasi dengan klik)
- Layout mobile (hanya desktop yang diamati)
