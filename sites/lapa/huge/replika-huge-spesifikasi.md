# Spesifikasi Replika — Papertrail House (#132)

- **Nama situs:** Papertrail House (Papertrail House)
- **URL:** https://papertrailhouse.example
- **Jenis situs:** Company profile / agensi desain dan teknologi (human-first, AI-native) + halaman Ideas (blog/pers) + halaman kontak (form) + halaman Careers
- **Tanggal observasi:** Kamis, 26 November 2026, 12:37–12:43 +03 (09:37–09:43 UTC, observasi visual live, desktop)
- **Sumber:** `~/workspace/replika-website-270/inspeksi-visual-batch27-2026-11-26.md` (section Papertrail House) — satu-satunya sumber kebenaran visual
- **Catatan:** hex adalah perkiraan visual, bukan nilai dari stylesheet. Teks disalin verbatim dari observasi; bagian yang terpotong oleh ekstraksi teks browser ditandai "…" dan dicatat sebagai belum pasti.

## 1. IDENTITAS

- Nama situs: Papertrail House
- URL: https://papertrailhouse.example
- Jenis situs: Agensi desain dan teknologi, human-first dan AI-native — tidak ada produk yang dikemas, tidak ada toko, tidak ada sign-in
- Tanggal observasi: 26 November 2026, 12:37–12:43 +03
- Judul homepage: "Papertrail House."
- Tagline: agensi desain dan teknologi human-first, AI-native

## 2. PETA SITUS

Situs BANYAK HALAMAN. Halaman utama yang direplikasi:

| Halaman | URL | Status observasi | File replika |
|---|---|---|---|
| Homepage | https://papertrailhouse.example | Live | `index.html` |
| Company | https://papertrailhouse.example | Live (redirect dari /about) | `company.html` |
| Ideas | https://papertrailhouse.example | Live (pengganti /blog) | `ideas.html` |
| Solutions | https://papertrailhouse.example | Live | `solutions.html` |
| Contact | https://papertrailhouse.example | Live | `contact.html` |
| Careers | https://papertrailhouse.example | Live | `careers.html` |
| 404 situs | https://papertrailhouse.example /blog | Keduanya 404 situs (teks sama), URL tidak berubah | `not-found.html` |

- /pricing TIDAK ada — menampilkan template 404 situs ("404.", "Lost the thread.", "This page doesn’t exist - or hasn’t been written yet.", tombol "Back to Hello."). Tidak ada nama plan, harga, toggle billing, free plan, atau free trial di halaman mana pun yang diperiksa.
- /about REDIRECT ke /company (judul "Company | Papertrail House").
- /blog = 404 situs yang sama seperti /pricing; pengganti yang setara adalah /ideas (judul "Ideas. | Papertrail House").
- /contact LIVE (judul "Contact | Papertrail House"). /careers LIVE (judul "Careers | Papertrail House").
- Halaman Work dan Approach ter-link di navigasi/homepage tetapi di luar cakupan observasi — tidak direplikasi sebagai halaman sendiri; tautannya mengarah ke section terkait di homepage.
- Halaman di balik login tidak ada — tidak ada link sign-in yang terlihat di header atau footer.

## 3. PALET WARNA

Perkiraan visual dari screenshot (hex adalah perkiraan visual):

- Latar utama: putih bersih
- Teks utama: hitam / abu-abu sangat gelap
- Logo "Papertrail House": pink terang (perkiraan visual #FF2E7E)
- Huruf "H" jelly di hero: merah terang di atas latar abu-abu hijau (sage/grey-green)
- Pola "H" pink di kartu "Play showreel"
- Teks sekunder: abu-abu sedang
- Garis pemisah: abu-abu muda
- Cookie banner: latar terang dengan tombol gelap/terang

## 4. TIPOGRAFI

- Font display: sans-serif geometris/modern, sangat besar untuk "Hello.", "Bye.", "Since ’99.", "Want in?", "Let’s build what’s next.", "Make it.", "On record."
- Font isi: sans-serif bersih, ukuran reguler
- Judul section memakai titik di akhir ("Our work.", "Solutions.", "Ideas & news.", "Bye.", "Talk soon.", "Doors open.", "Made it.", "Still going.")
- Berat font: medium–bold untuk heading, regular untuk isi (berat persis tidak tercatat — jangan menebak extra-bold)
- Alignment: rata kiri (teramati)

## 5. LAYOUT UMUM

- Container tengah dengan padding sisi; section berurutan dari atas ke bawah
- Header satu baris: logo pink "Papertrail House" kiri, nav tengah ("Work", "Solutions", "Approach", "Company", "Ideas", "Careers"), tombol CTA "Let’s talk" kanan
- Footer: newsletter "Get Papertrail House in your DMs." + link footer + "Copyright © 2026 Papertrail House. All rights reserved"
- Radius sudut: tombol dan kartu membulat lembut (perkiraan visual)
- Cookie banner fixed di bawah setiap halaman
- Tidak ada loader; tidak ada elemen video

## 6. URUTAN SECTION PER HALAMAN

### Homepage (`index.html`)

1. Header (logo pink "Papertrail House", nav "Work", "Solutions", "Approach", "Company", "Ideas", "Careers"; CTA "Let’s talk")
2. Hero (H1 "Hello.", subtext, canvas jelly "H")
3. H2 "We make things that matter to people." (kata terakhir berputar)
4. Papertrail House statement + link: "See the work.", "Discover our solutions.", "Check our approach.", "Latest ideas & news.", "This is Papertrail House.", "Want to join us?"
5. Logo klien: Planet Fitness, Rapha, PepsiCo, UNC Health, Darling Ingredients, Hand & Stone
6. "Our work." — 5 klien (kartu mengambang "Play showreel" muncul setelah scroll melewati hero, di atas section ini)
7. "Never one and done."
8. "Solutions." — 6 layanan bernomor 01–06
9. "Ideas & news." — unggulan "The hidden costs of convenience."
10. Call to action: "Work." / "Check our latest work." / "Explore."; "Contact." / "Ready to talk?" / "Contact."
11. Penutup: "Bye."
12. Footer (newsletter "Get Papertrail House in your DMs.")

### Company (`company.html`)

1. Header (sama)
2. H1 "Since ’99." + intro (terpotong di ekstraksi — lihat §12)
3. "Papertrail House by numbers." — 4 angka
4. Nilai — 4 nilai
5. Penutup: "Still going."
6. Footer (sama)

### Ideas (`ideas.html`)

1. Header (sama)
2. H1 "On record." + subtext
3. Filter: "All", "Ideas", "News", "Makers" + 5 item pertama + tombol "Load more"
4. Footer (sama)

### Solutions (`solutions.html`)

1. Header (sama)
2. H1 "Make it." + intro
3. 6 layanan (2 tagline berbeda dari homepage — lihat §7)
4. Carousel "Leadership."
5. Prinsip "Working with us." — 4 prinsip
6. Penutup: "Made it."
7. Footer (sama)

### Contact (`contact.html`)

1. Header (sama)
2. H1 "Let’s build what’s next." + intro (terpotong di ekstraksi)
3. Form kontak (toggle "Inquiry type", 4 field wajib, tombol "Submit")
4. "How else can we help?" — 3 alamat email + link "Want a job?"
5. 7 kantor dengan alamat + telepon
6. Penutup: "Talk soon."
7. Footer (sama)

### Careers (`careers.html`)

1. Header (sama)
2. H1 "Want in?" + intro + tombol "See open roles"
3. Marquee nilai
4. "Make something that matters."
5. Accordion "Benefits." (hanya "Papertrail House Holidays" yang diperluas)
6. "The axe."
7. Carousel "Remote + Offices." — 14 kantor
8. "It matters how we show up." — 4 nilai
9. "Your next job." — tertulis "14 roles", filter, 7 judul role ter-render
10. Penutup: "Doors open."
11. Footer (sama)

### 404 situs (`not-found.html`)

1. Header (sama)
2. "404.", "Lost the thread.", "This page doesn’t exist - or hasn’t been written yet.", tombol "Back to Hello."
3. Footer (sama)

## 7. PER SECTION

### 7.1 Homepage — Header

- Logo/link home: "Papertrail House" (pink)
- Nav: "Work", "Solutions", "Approach", "Company", "Ideas", "Careers"
- Tombol CTA: "Let’s talk"
- Tidak ada link sign-in di header

### 7.2 Homepage — Hero

- H1: "Hello."
- Subtext: "Hope this beats your last meeting. Working hard or avoiding Slack? Just another perfectly normal weekday."
- Tidak ada tombol CTA hero di DOM; sebagai gantinya ada canvas "Interactive jelly H. Press and drag to poke, or press Space" — huruf "H" besar berwarna merah seperti jelly di latar abu-abu hijau. Replika memakai elemen canvas interaktif sederhana (bukan foto).
- H2 berikutnya: "We make things that matter to people." — kata terakhir berputar; "people", "teams", "culture", dan "users" semuanya terlihat.

### 7.3 Homepage — Papertrail House statement

- "Anyone can make. Creating experiences that resonate with culture and business is the hard part."
- Link: "See the work.", "Discover our solutions.", "Check our approach.", "Latest ideas & news.", "This is Papertrail House.", "Want to join us?"
- Logo klien: Planet Fitness, Rapha, PepsiCo, UNC Health, Darling Ingredients, Hand & Stone

### 7.4 Homepage — "Our work."

- "NBCU." — "Enabling friction-free discovery of Olympics scheduling with AI."
- "CoinTracker." — "Crypto tax reporting, made effortless."
- "Big Green Egg." — "Enabling a blend of commerce and cooking for a luxury BBQ brand."
- "Darling Ingredients." — "Reimagining a brand to drive investor and talent appeal."
- "Google." — "A 14+ year partnership driving their biggest bets."
- Foto asli tiap klien diganti blok CSS berlabel di replika (bukan gambar hasil generate).

### 7.5 Homepage — "Never one and done."

- "We co-create the future with our clients, measure the impact and do it again."
- Google: "14 years. Multiple businesses. Constant reinvention."
- Hublot: "Disrupting tradition with a new digital brand expression."
- Juga tercatat (tanpa atribusi klien yang terverifikasi di tampilan yang diperiksa): "Enabling a suite of intelligent digital products.", "Composable commerce for a luxury BBQ brand.", "Building a brand that can carry the weight of clinical science.", "Engaging gamer audiences for blockbuster releases."

### 7.6 Homepage — "Solutions."

- Intro: "AI-native. Systems-driven. Expert-led. The capabilities that turn ideas into impact."
- 01 "Brand strategy & design." — "Brands that move with culture."
- 02 "Marketing & content." — "Insight and creative that cut through."
- 03 "Products & platforms." — "From idea to adoption, fast."
- 04 "Composable commerce." — "Commerce built around your business."
- 05 "Customer experience." — "Experiences that meet every moment."
- 06 "AI activation." — "Transforming how teams work, today."

### 7.7 Homepage — "Ideas & news."

- Unggulan: "The hidden costs of convenience.", "8 min read", "November 18, 2026"
- Item lain tidak tercatat judulnya — jangan dikarang.

### 7.8 Homepage — Call to action + penutup + footer

- "Work." / "Check our latest work." / "Explore."
- "Contact." / "Ready to talk?" / "Contact."
- Penutup: "Bye."
- Footer newsletter: heading "Get Papertrail House in your DMs.", field "Company email", tombol "Subscribe", "We respect your inbox. See our privacy policy." (Juga tercatat field tersembunyi "Do not fill this in" — dicatat tapi tidak dipakai; replika TIDAK mereplikasinya sebagai field aktif.)
- Link footer: "Work.", "Solutions.", "Approach.", "Company.", "Ideas.", "Newsletter.", "Join us.", "Contact us.", "Linkedin.", "Instagram.", "X.", "Legal notices.", "Privacy."
- Tidak ada email atau nomor telepon yang ditampilkan di footer.
- Copyright: "Copyright © 2026 Papertrail House. All rights reserved"

### 7.9 Company (/company)

- Judul halaman: "Company | Papertrail House"
- H1: "Since ’99."
- Intro (diringkas dari ekstraksi yang terpotong): "We’re Papertrail House, a human-first, AI-native design and technology company built for moments when technology [changes]…" — teks lengkap tidak tercatat.
- "Papertrail House by numbers.": "600+ Papertrail House humans.", "14 Offices and hubs.", "9 Industries and sectors.", "100+ Clients served."
- Nilai: "Give a shit.", "Cultivate curiosity.", "Speak authentically.", "Build together."
- Penutup: "Still going."

### 7.10 Ideas (/ideas)

- Judul halaman: "Ideas. | Papertrail House"
- H1: "On record."
- Subtext: "Fresh thinking, company news and practical perspectives from the people making what matters."
- Filter: "All", "Ideas", "News", "Makers"; tombol "Load more" (tidak diklik)
- Lima item pertama:
  - "Adobe Partner Papertrail House named a Semrush Enterprise Partner for AIO and SEO." (News, 4 min read, 18 Nov 2026)
  - "Makers #12: Hiroki Murakami and Liam Grant." (11 min, 9 Nov 2026)
  - "The culture marketing flywheel." (Ideas, 7 min, 12 Nov 2026)
  - "Papertrail House named Contentstack’s 2026 Agency Partner of the Year." (News, 2 min, 30 Oct 2026)
  - "Claude made me buy that." (Ideas, 2 min, 23 Oct 2026)
- Item di luar lima pertama tidak tercatat — jangan dikarang.

### 7.11 Solutions (/solutions)

- H1: "Make it."
- Intro: "Decades of know-how codified, orchestrated by AI, led by experts who know how to make your work matter."
- 6 layanan — 4 tagline sama seperti homepage; 2 berbeda:
  - Brand: "Living brands shaped with taste and intelligence." (homepage: "Brands that move with culture.")
  - Customer experience: "Interactions that meet every moment." (homepage: "Experiences that meet every moment.")
  - Marketing & content: "Insight and creative that cut through."
  - Products & platforms: "From idea to adoption, fast."
  - Composable commerce: "Commerce built around your business."
  - AI activation: "Transforming how teams work, today."
- Carousel "Leadership." — hanya nama depan yang tercatat: Josh — Chief Executive Officer; Lauren — Chief Client Officer; Angela — Chief Growth Officer; Peter — Chief Strategy Officer; Marc — Chief Technology Officer; Anna — Executive VP, Program Delivery; Adrienne — Chief Talent Officer. Nama belakang tidak tercatat.
- Prinsip "Working with us.": "Shared vision of success.", "Own your intelligence.", "A better way to work.", "Real-world outcomes."
- Penutup: "Made it."

### 7.12 Contact (/contact)

- Judul halaman: "Contact | Papertrail House"
- H1: "Let’s build what’s next."
- Intro (terpotong di ekstraksi): "We work with bold companies to design, build and operate the products and experiences that define th[eir future]."
- Form (TIDAK diisi/dikirim saat observasi):
  - Toggle "Inquiry type": "New Business" (terpilih default) / "Press"
  - Field wajib: "Name", "Email address", "Company name", "Message"
  - Tombol: "Submit"
- "How else can we help?":
  - "Become a client." — hello@papertrailhouse.example
  - "Press inquiries." — hello@papertrailhouse.example
  - "Everything else." — hello@papertrailhouse.example
  - Link: "Want a job?"
- Kantor (7):
  - New York — Headquarters — "53 W 23rd St New York, NY 10010", +1 (718) 625-4843
  - London — "16 Brunswick Place London N1 6DZ", +44 20 3356 1900
  - Chicago — "500 W Madison, Suite 850 Chicago, IL 60661", +1 (800) 760-4376
  - Philadelphia — "10 Shurs Lane #201 Philadelphia, PA 19127", +1 (800) 760-4376
  - Austin — "2535 Brockton Dr. #475 Austin, TX 78578" seperti ditampilkan, +1 (800) 760-4376
  - Medellín — "Carrera 43E #5-106 Medellín, CO 050015", +57 4 576 0900
  - Bogota — "Calle 97A #13A-57, Suite 202 Bogotá, CO 110221", +57 1 621 8080
- Penutup: "Talk soon."

### 7.13 Careers (/careers)

- Judul halaman: "Careers | Papertrail House"
- H1: "Want in?"
- Intro: "Bring your best to a place that backs your ambition, respects your life and trusts you to do great work."
- Tombol: "See open roles"
- Marquee nilai: "Give a shit." / "Cultivate curiosity." / "Speak authentically." / "Build together." / "Make something that matters." (berulang — gerakannya tidak diukur)
- "Make something that matters."
- Accordion "Benefits." — "Papertrail House Holidays" (diperluas: "We pause together so we can recharge together. Enjoy company-wide extended holidays and long weekend[s]…"), "Summer Fridays", "Flex Vacation Time", "Sick and Safe Leave", "The GOAT (Go Away Time)", "Life Essentials". Item yang tertutup tidak dibuka — isinya tidak tercatat.
- "The axe." — "After five years at Papertrail House, you get a real axe. It doesn’t get anyone fired; it’s a symbol for never s[ettling]."
- "Remote + Offices." — "A global network of 14 offices and hubs, built around how people actually work.", carousel 14 (New York — Headquarters; London; Chicago; Ho Chi Minh City; Medellín; Bogotá; Philadelphia; Austin; Atlanta; Bay Area; Los Angeles; Toronto; Detroit — Hub; Washington, D.C. — Hub). Kontrol carousel "Previous slide" / "Next slide" tidak diklik.
- "It matters how we show up." (empat nilai yang sama seperti §7.9)
- "Your next job." — tertulis "14 roles", filter "All", "Client Partnership", "Creative", "Growth", "Strategy", "Technology & Data". Hanya 7 link role yang terlihat di tampilan yang diperiksa:
  - "Associate Creative Director, Art" (Creative, United States)
  - "Creative Director" (Growth, United States)
  - "Design Director, Visual Design" (Creative, United States)
  - "Director, AI Product Strategy" (Strategy, United States)
  - "Director, Alliances" (Growth, United States)
  - "Director, Growth" (Growth, United Kingdom)
  - "Director, Technology" (Technology & Data, Colombia)
  - 7 role lainnya tidak tercatat judulnya — jangan dikarang. TIDAK ada gaji yang ditampilkan untuk role mana pun.
- Penutup: "Doors open."

### 7.14 Halaman 404 situs (/pricing dan /blog)

- "404."
- "Lost the thread."
- "This page doesn’t exist - or hasn’t been written yet."
- Tombol: "Back to Hello."
- URL tidak berubah (tidak ada redirect).

### 7.15 Cookie banner (di setiap halaman)

- Banner fixed di bawah setiap halaman, TIDAK diklik.
- Teks: "By clicking “Accept All Cookies”, you agree to the storing of cookies on your device to enhance site navigation, analyze site usage, and assist in our marketing efforts."
- Tombol: "Cookies Settings", "Reject All", "Accept All Cookies", dan tombol "Close" (×); banner membawa logo pink "Papertrail House".

### 7.16 Harga / mata uang

- Tidak ada. Tidak ada angka uang yang ditemukan di homepage, /pricing (404), /company, /ideas, /solutions, /contact, atau /careers seperti yang diperiksa — tidak ada harga plan, gaji, atau fee.
- Angka yang ada hanya jumlah/durasi, mis. "600+", "14", "9", "100+", "14 years", "14+ year partnership". Nomor telepon di §7.12 adalah nomor kontak, bukan harga.

## §8A — TABEL GERAKAN ANIMASI

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Canvas jelly "H" di hero berubah bentuk/posisi (tegak di atas, meregang/berputar setelah scroll); label mengajak drag/poke | Load halaman / drag / Space | "H" merah berubah bentuk/posisi antar tampilan; label: "Interactive jelly H. Press and drag to poke, or press Space" | tidak tercatat | V |
| 2 | Kata headline berputar di "We make things that matter to …" ("people", "teams", "culture", "users") | Otomatis | "people", "teams", "culture", dan "users" masing-masing terlihat di tampilan yang berbeda | tidak tercatat | V |
| 3 | Kartu mengambang "Play showreel" muncul setelah scroll melewati hero | Scroll | Kartu muncul di atas "Our work." setelah scroll melewati hero | tidak tercatat | V |
| 4 | Section terungkap saat scroll (heading besar seperti "Hello.", "Our work.", "Bye.", "Talk soon.", "Doors open.", "Made it." memenuhi viewport) | Scroll | Heading/section terlihat saat scroll | tidak tercatat | V |
| 5 | Marquee nilai di Careers ("Give a shit." / "Cultivate curiosity." / "Speak authentically." / "Build together." / "Make something that matters.", berulang) | Otomatis | tidak tercatat — region marquee ada; gerakannya tidak diukur | tidak tercatat | B |
| 6 | Carousel Careers "Remote + Offices." — "Previous slide" / "Next slide" | Klik | tidak tercatat — kontrol tidak diklik; gerakan slide tidak terverifikasi | tidak tercatat | B |
| 7 | Carousel Solutions "Leadership." | Klik | tidak tercatat — kontrol tidak diklik | tidak tercatat | B |
| 8 | Tombol "Load more" di /ideas | Klik | tidak tercatat — tombol tidak diklik | tidak tercatat | B |
| 9 | Toggle "Inquiry type" Contact — varian "Press" | Klik | tidak tercatat — varian "Press" tidak diverifikasi | tidak tercatat | B |
| 10 | Accordion "Benefits." — buka/tutup item (selain "Papertrail House Holidays") | Klik | tidak tercatat — hanya "Papertrail House Holidays" yang diperluas; item tertutup tidak dibuka | tidak tercatat | B |
| 11 | Filter role Careers ("All", "Client Partnership", "Creative", "Growth", "Strategy", "Technology & Data") | Klik | tidak tercatat — filter tidak diklik | tidak tercatat | B |
| 12 | Filter /ideas ("All", "Ideas", "News", "Makers") | Klik | tidak tercatat — filter tidak diklik | tidak tercatat | B |
| 13 | Hover state (tombol, nav, kartu) | Hover | tidak tercatat — hover tidak diuji | 700ms cubic-bezier(.625,.05,0,1) (lingkaran + warna teks tombol, CSS) | B |
| 14 | Form newsletter — submit ("Subscribe") | Klik "Subscribe" | tidak tercatat — form tidak diisi/dikirim | tidak tercatat | B |
| 15 | Form Contact — submit ("Submit") | Klik "Submit" | tidak tercatat — form tidak diisi/dikirim | tidak tercatat | B |
| 16 | Cookie banner — tombol "Cookies Settings" / "Reject All" / "Accept All Cookies" / "Close" | Klik | tidak tercatat — tombol tidak diklik | tidak tercatat | B |
| 17 | Kartu "Play showreel" — klik / pemutaran | Klik | tidak tercatat — kartu tidak diklik; tujuan, format, perilaku autoplay, dan durasi tidak terverifikasi | 450ms cubic-bezier(.33,1,.68,1) (fade-in lightbox showreel saat expanding, CSS) | B |
| 18 | Loader / preloader | Load halaman | Tidak ada di situs — tidak ada loading screen, spinner, atau indikator progres yang teramati | tidak tercatat | X |
| 19 | Elemen video — autoplay | Load halaman | Tidak ada di situs — tidak ada elemen video di DOM yang diperiksa di halaman mana pun | tidak tercatat | X |
| 20 | Counter animasi statistik ("600+", "14", "9", "100+") | Scroll | Tidak ada di situs — angka adalah teks statis | tidak tercatat | X |
| 21 | Carousel — gerakan otomatis (auto-advance) | Otomatis | Tidak ada di situs — tidak ada gerakan otomatis carousel yang teramati | tidak tercatat | X |

Terdokumentasi: 4 gerakan. Belum teramati: 17 gerakan/elemen.

Catatan §8A: Baris 1 (jelly H) dan baris 2 (kata berputar) adalah dua gerakan yang benar-benar terverifikasi live. Replika mengimplementasikannya dengan canvas/JS sederhana dan rotasi kata; durasi yang dipakai di build adalah stand-in karena durasi asli tidak tercatat — ini dicatat jujur di laporan beda. Marquee Careers (baris 5) direplikasi bergerak dengan CSS animation sebagai stand-in karena region marquee ada, tetapi gerakannya tidak diukur.
## §9 — ALUR

- Contact: pilih "Inquiry type" ("New Business" default / "Press") → isi "Name" → "Email address" → "Company name" → "Message" → "Submit" (form tidak diisi/dikirim saat observasi; perilaku setelah submit tidak terverifikasi)
- Newsletter footer: isi "Company email" → "Subscribe" (tidak diisi/dikirim; perilaku setelah submit tidak terverifikasi)
- Ideas: pilih filter ("All" / "Ideas" / "News" / "Makers") → klik "Load more" (tidak diklik; perilaku tidak terverifikasi)
- Careers: klik "See open roles" → filter role → buka role (filter dan 7 link role tidak diklik; 7 role lain tidak tercatat)
- 404: klik "Back to Hello." → kembali ke homepage
- Tidak ada keranjang/checkout (bukan toko online); tidak ada sign-in yang dicoba
- "Play showreel", "See the work.", "Discover our solutions.", "Check our approach.", "Latest ideas & news.", "This is Papertrail House.", "Want to join us?" — tujuan tidak diklik/diverifikasi

## §10 — RESPONSIF

- Hanya desktop yang teramati (viewport 1919×998)
- Layout mobile/tablet tidak terverifikasi — tidak ditebak
- Perilaku header saat scroll tidak tercatat secara terpisah

## §11 — YANG TIDAK ADA

- Tidak ada halaman pricing (/pricing = 404 situs)
- Tidak ada halaman /about mandiri (/about redirect ke /company)
- Tidak ada halaman /blog mandiri (/blog = 404 situs; penggantinya /ideas)
- Tidak ada harga produk, plan, toggle billing, free plan/trial, atau gaji di mana pun
- Tidak ada loader/preloader
- Tidak ada elemen video di halaman mana pun yang diperiksa
- Tidak ada pop-up atau modal lain selain cookie banner
- Tidak ada email/telepon di footer homepage
- Tidak ada halaman sign-in
- Tidak ada counter animasi atau carousel yang maju otomatis
- Tidak ada field newsletter aktif "Do not fill this in" (hanya tercatat sebagai field tersembunyi; tidak direplikasi sebagai field aktif)

## §12 — YANG BELUM PASTI

- Teks lengkap intro Company ("…when technology [changes]…") dan intro Contact ("…define th[eir future]") terpotong di ekstraksi teks browser — lanjutannya tidak dikarang
- Ringkasan artikel Ideas terpotong di ekstraksi — teks lengkap tidak tercatat
- Tujuan "Play showreel" (tujuan, format, durasi, autoplay) — tidak diklik
- "Load more" di /ideas; filter Careers dan 7 link role, dan 7 role lain dari "14 roles" yang dinyatakan (hanya 7 judul yang ter-render, tanpa gaji)
- Varian "Press" dari form Contact; item accordion Benefits yang tertutup; kontrol carousel "Previous slide"/"Next slide" (Careers dan Leadership)
- Link footer/sosial/legal ("Linkedin.", "Instagram.", "X.", "Legal notices.", "Privacy."), "Subscribe" newsletter, dan "Submit" Contact — tidak diklik
- Halaman Work dan Approach (ter-link tapi di luar cakupan observasi)
- Nama belakang leadership di /solutions (hanya nama depan yang tercatat)
- Durasi jelly H, interval kata berputar, dan kecepatan marquee Careers — semuanya tidak tercatat
- Hover, animasi counter, atau waktu loader apa pun
