# Spesifikasi Replika — Terra & Clay Craft (terraclaycraft.example)

- URL situs: https://terraclaycraft.example
- JENIS SITUS: Agensi web-design / ecommerce / email-marketing (company profile multi-halaman, portofolio layanan)
- Tanggal observasi: Kamis, 26 November 2026, 09:52–09:57 UTC (12:52–12:57 +03), observasi visual live desktop (1919×998)
- Sumber observasi: `~/workspace/replika-website-270/inspeksi-visual-batch28-2026-11-26.md`, section "Terra & Clay Craft"
- Catatan: semua nilai hex adalah perkiraan visual dari screenshot, bukan nilai dari stylesheet situs asli.
- Batch: 28, situs #139, proyek 2145 template

## §1 — IDENTITAS

- Nama situs: Terra & Clay Craft
- URL: https://terraclaycraft.example
- Jenis: agensi web-design / ecommerce / email-marketing yang berbasis di Baltimore; melayani "product-driven DTC brands" lewat ecommerce dan retention marketing.
- Judul halaman homepage: "Terra & Clay Craft | Web Design & Development, Ecommerce, Email Marketing"
- Tidak ada pricing, plan, free trial, atau angka uang di mana pun yang teramati.

## §2 — PETA SITUS

Situs BANYAK HALAMAN. Halaman yang teramati live:

| Halaman | URL | Status live |
|---|---|---|
| Homepage | https://terraclaycraft.example | Live |
| Work | https://terraclaycraft.example | Live ("Works Archive") |
| Studio | https://terraclaycraft.example | Live (padanan /about) |
| Approach | https://terraclaycraft.example | Live |
| Journal | https://terraclaycraft.example | Live (tujuan redirect /blog) |
| 404 | https://terraclaycraft.example /about, /careers | 404 situs ("Error 404: The page you are looking for cannot be found.") |
| Contact | https://terraclaycraft.example | TIDAK ada halaman kontak live yang teramati (lihat §12) |

- /blog redirect ke /journal/ (live).
- /pricing, /about, /careers semuanya 404 tanpa redirect; judul browser "Page not found - Terra & Clay Craft"; link "Go to the homepage."
- Nav "Contact ↗" adalah mailto:hello@terraclaycraft.example?subject=New%20Business — bukan halaman.
- Halaman utama untuk ditiru dulu: homepage + Work + Studio + Approach + Journal + halaman 404.
- Tidak ada halaman di balik login/paywall yang teramati; tidak ada sign-in.

## §3 — PALET WARNA

Semua hex adalah perkiraan visual.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam | #0d0d0d | Latar homepage dan halaman 404 |
| Putih | #ffffff | Teks utama di latar hitam; teks di halaman berwarna |
| Pink (flat) | #f0a8b8 | Latar halaman Studio |
| Hijau mint (flat) | #bfe0c3 | Latar halaman Approach |
| Mustard / emas (flat) | #d9a441 | Latar halaman Journal |
| Hitam | #111111 | Teks di atas latar pink / mint / mustard |

- Masing-masing halaman memakai SATU warna latar flat yang berbeda (homepage hitam, Studio pink, Approach hijau mint, Journal mustard/emas).
- Tidak ada gradien yang teramati; latar adalah warna flat.

## §4 — TIPOGRAFI

- Font display: grotesque / sans-serif tebal untuk kata raksasa yang diulang ("Terra & Clay Craft", "Studio…", "Approach…", "Journal…") — huruf sangat besar, meluber keluar layar.
- Font isi: sans-serif regular untuk subtext, nav, dan isi halaman.
- Berat: display extra-bold (teramati); isi regular (teramati).
- Alignment: rata kiri untuk sebagian besar teks; kata raksasa memenuhi lebar layar dan terpotong di tepi.
- Wordmark "Terra & Clay Craft" di tengah kiri bergaris bawah (underline).
- Tidak ada serif yang teramati sebagai font utama.

## §5 — LAYOUT UMUM

- Full-bleed: kata raksasa dan kolase gambar meluber keluar layar, tanpa container sempit.
- Header/nav kiri atas bertumpuk (bukan satu baris): "Work", "Studio", "Approach", "Journal", "Contact ↗".
- Kanan atas: "16—26".
- Wordmark "Terra & Clay Craft" di tengah kiri, bergaris bawah.
- Kiri bawah: "New Business? Contact Chris Walbert, hello@terraclaycraft.example".
- Kanan bawah tagline: "A few skilled humans doing the work of many.™"
- Bar footer bawah fixed di homepage.
- Radius sudut: tidak tercatat (tidak ada elemen membulat yang teramati).
- Bayangan: tidak teramati.

## §6 — URUTAN SECTION PER HALAMAN

### Homepage (https://terraclaycraft.example) — HORIZONTAL-SCROLL, bukan tumpukan vertikal
1. Nav/tagline/hero (nav kiri atas, "16—26" kanan atas, wordmark, subtext, label "What We Do")
2. Heading raksasa "Terra & Clay Craft" yang diulang (26 kali di teks yang diekstrak) + kolase gambar yang bergeser menyamping saat scroll vertikal
3. Bar footer bawah fixed (Connect + HQ + "Cookie Settings")
4. Cookie banner di bawah halaman

### Work (/work/)
1. Header/nav (sama seperti homepage)
2. "Works Archive" + toggle tampilan "Z-Scroll" / "Grid"
3. Daftar case study (yang dinamai: "eero", "cue", "ceremony")
4. Footer (sama seperti homepage)
5. Cookie banner

### Studio (/studio/)
1. Header/nav
2. Kata raksasa "Studio…" yang diulang di seluruh layar
3. "Since 2009, we’ve been creating digital platforms for clients of all sizes"
4. "Based in Baltimore" + HQ "4339 Harford Road, Baltimore, Maryland 21214" + link "[Map]"
5. Daftar penghargaan
6. Heading "Team" (tidak ada nama anggota tim individual yang ditampilkan)
7. Quote Studio (lihat §7)
8. Footer + cookie banner

### Approach (/approach/)
1. Header/nav
2. Kata raksasa "Approach…" yang diulang di seluruh layar
3. Kelompok layanan Web / Email / Beyond
4. Proses "01 Research", "02 Strategy", "03 Visual", "04 Implementation"
5. "Design is at the center of everything we do."
6. Footer + cookie banner

### Journal (/journal/)
1. Header/nav
2. Kata raksasa "Journal…" yang diulang di seluruh layar
3. "Recent Articles" — 21 judul (7 tercatat, 14 tidak tercatat)
4. Tombol "Load More"
5. Footer + cookie banner

### Halaman 404 (/pricing, /about, /careers)
1. "Error 404: The page you are looking for cannot be found."
2. Link "Go to the homepage."
3. Judul browser: "Page not found - Terra & Clay Craft"

## §7 — PER SECTION (teks verbatim)

### Homepage
- Subtext hero: "We help product-driven DTC brands grow through ecommerce and retention marketing."
- Label setelah subtext: "What We Do"
- Tidak ada tombol hero yang teramati.
- Heading raksasa: kata "Terra & Clay Craft" diulang (26 kali di teks yang diekstrak, meluber keluar layar).
- Kolase gambar yang bergeser (panning) digerakkan oleh scroll vertikal — terlihat bergantian: perangkat putih kecil (eero) dengan tangan, tangan memegang kaleng kuning, dan kaki pelari.
- Tidak ada section About, Services, Pricing, Testimonials, Stats, atau case-study terpisah yang teramati di homepage.
- Tidak ada harga, statistik, atau nama orang di homepage kecuali Chris Walbert.
- Footer: "Connect [→] Instagram (@terraclaycraft), LinkedIn (/Terra & Clay Craft), Email (hello@terraclaycraft.example), or Call us at 410-929-1981" dan "Terra & Clay Craft HQ [→] 4339 Harford Road, Baltimore, MD 21214", plus link "Cookie Settings".
- Tidak ada baris copyright di homepage atau halaman mana pun yang dikunjungi.

### Work (/work/)
- Judul: "Works Archive"
- Toggle tampilan: "Z-Scroll" / "Grid"
- Case study yang dinamai: "eero", "cue" (Cue Health), "ceremony" (Ceremony Coffee).
- Link yang tercantum tapi tidak diklik: "View Case Study: eero / Cue Health / Ceremony Coffee", "View our work".

### Studio (/studio/)
- Judul halaman: "Terra & Clay Craft | Uncommon Strategies, Innovative Design, New Technologies"
- "Since 2009, we’ve been creating digital platforms for clients of all sizes"
- "Based in Baltimore"
- HQ: "4339 Harford Road, Baltimore, Maryland 21214", link "[Map]"
- Daftar penghargaan (link tidak diklik): Awwwards, Communication Arts, CSS Design Awards, Type Directors Club (62).
- Heading "Team" — TIDAK ada nama anggota tim individual yang ditampilkan di teks yang diekstrak.
- Quote Studio: "From day one Terra & Clay Craft has been such an integral part of Cue's marketing team and successes." — "Rebecca Mendoza, Email Marketing Manager"

### Approach (/approach/)
- Judul halaman: "Terra & Clay Craft | Strategically Led and Creatively Driven"
- Web: "Ecommerce", "Content Managed Platforms", "Product UI/UX", "Campaign Microsites", "Interactive Experiences", "Landing Pages"; "We use" — "Shopify, WooCommerce, WordPress, Sanity & More."; "We love" — "Web Animation, Javascript, CSS, AR, & More."
- Email: "Strategy & Planning", "Design", "Copywriting", "Development", "Testing & Optimization", "Analytics"; "We use" — "Salesforce, Klaviyo, Mailchimp. HTML, CSS, & More."
- Beyond: "Campaign Creative", "Brand Design & Collateral", "Product & Packaging Design", "3D Design for the Web", "In-Person Activations"
- Proses: "01 Research", "02 Strategy", "03 Visual", "04 Implementation"
- "Design is at the center of everything we do."

### Journal (/journal/)
- Judul halaman: "Terra & Clay Craft | Journal, Strategy, Design, Development"
- Heading: "Recent Articles" — 21 judul.
- 7 judul tercatat:
  1. "Shopify Plus is a retention platform even though most brands don’t build it that way"
  2. "How to Build an Email Lifecycle for a High-Ticket, Long-Consideration Purchase"
  3. "The Lifecycle Marketing Flows Every DTC Klaviyo Program Needs"
  4. "What Makes a Great Shopify Ecommerce Experience?"
  5. "We Want You (to join our team)"
  6. "What We’ve Learned in 10+ Years of Ecommerce Email Marketing"
  7. "Ceremony Coffee Nominated for Awwwards Ecommerce of the Year"
- 14 judul lainnya tidak tercatat — jangan dikarang.
- Tombol: "Load More"
- Tidak ada tanggal artikel yang ditampilkan di teks yang diekstrak.

### Halaman 404
- "Error 404: The page you are looking for cannot be found."
- Link: "Go to the homepage."
- Judul browser: "Page not found - Terra & Clay Craft"

### Kontak (pengganti)
- TIDAK ada halaman kontak live yang teramati dan TIDAK ada form kontak.
- Link nav "Contact ↗" adalah mailto:hello@terraclaycraft.example?subject=New%20Business
- Footer: Email (hello@terraclaycraft.example), telepon 410-929-1981.
- Kiri bawah homepage: "New Business? Contact Chris Walbert, hello@terraclaycraft.example"

### Angka (non-uang) yang teramati
- Telepon "410-929-1981", "Since 2009", "16—26", "(2018)", "Type Directors Club (62)".
- Tidak ada angka uang, simbol mata uang, harga plan, tarif per jam, atau penawaran "free" di halaman mana pun.

## §8 — KOMPONEN & INTERAKSI

- Homepage adalah HORIZONTAL-SCROLL: scroll vertikal menggerakkan pan horizontal — heading raksasa "Terra & Clay Craft" yang diulang dan kolase gambar bergerak menyamping di viewport; scroll lebih lanjut (termasuk End) mencapai posisi akhir yang sama dengan tangan memegang kaleng kuning dan kaki pelari yang terlihat.
- Studio, Approach, dan Journal memakai perangkat yang sama: kata raksasa yang diulang di seluruh layar ("Studio…", "Approach…", "Journal…") yang bergeser saat scroll, masing-masing dengan warna latar flat berbeda.
- Cookie banner ada di bawah setiap halaman live; TIDAK diklik. Heading: "We value your privacy"; body: "We use cookies to improve your experience. You can choose which categories to allow."; tombol: "Manage preferences", "Reject all", "Accept all". Link "Cookie Settings" juga ada di footer.
- Toggle "Z-Scroll" / "Grid" di /work/: tampil di halaman; perilaku klik tidak terverifikasi (tidak diklik).
- Tombol "Load More" di /journal/: tampil di halaman; perilaku klik tidak terverifikasi (tidak diklik).
- Link nav Work / Studio / Approach / Journal dicapai lewat URL langsung, bukan lewat klik — perilaku klik tidak terverifikasi.
- Tidak ada loader / preloader. Tidak ada elemen <video>. Tidak ada marquee, carousel, animated counter, atau gerakan auto-play yang teramati. Efek hover tidak diuji.

## §8A — TABEL GERAKAN ANIMASI

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Homepage horizontal-scroll pan — heading raksasa "Terra & Clay Craft" yang diulang dan kolase gambar bergerak menyamping saat scroll vertikal | Scroll vertikal | Pan horizontal: kata raksasa dan kolase (perangkat putih kecil eero dengan tangan, tangan memegang kaleng kuning, kaki pelari) bergeser menyamping di viewport; posisi akhir (termasuk End) menampilkan tangan memegang kaleng kuning dan kaki pelari | tidak tercatat | V |
| 2 | Kata raksasa yang diulang di Studio / Approach / Journal ("Studio…", "Approach…", "Journal…") bergeser saat scroll | Scroll | Kata raksasa di seluruh layar bergeser mengikuti scroll, masing-masing halaman dengan warna latar flat berbeda (Studio pink, Approach hijau mint, Journal mustard/emas) | tidak tercatat | V |
| 3 | Cookie banner muncul di bawah setiap halaman live saat load | Load halaman | Banner tampil di bawah halaman dengan heading "We value your privacy" dan tombol "Manage preferences", "Reject all", "Accept all" | tidak tercatat | V |
| 4 | Link nav Work / Studio / Approach / Journal — navigasi antar-halaman | Klik | Tidak tercatat — halaman dicapai lewat URL langsung, link nav tidak diklik | tidak tercatat | B |
| 5 | Toggle tampilan /work/ "Z-Scroll" / "Grid" — mengganti tampilan arsip | Klik | Tidak tercatat — tidak diklik, perilaku ganti tampilan tidak terverifikasi | tidak tercatat | B |
| 6 | Tombol "Load More" di /journal/ — memuat artikel tambahan | Klik | Tidak tercatat — tidak diklik; 14 dari 21 judul artikel tidak tercatat | tidak tercatat | B |
| 7 | Link "View Case Study: eero / Cue Health / Ceremony Coffee" — membuka studi kasus | Klik | Tidak tercatat — tidak diklik | tidak tercatat | B |
| 8 | Tombol cookie banner "Manage preferences" / "Reject all" / "Accept all" — menutup atau mengatur banner | Klik | Tidak tercatat — tidak ada tombol yang diklik | tidak tercatat | B |
| 9 | Link footer "Cookie Settings" — membuka pengaturan cookie | Klik | Tidak tercatat — tidak diklik | tidak tercatat | B |
| 10 | Link "[Map]" di /studio/ — membuka peta HQ | Klik | Tidak tercatat — tidak diklik | tidak tercatat | B |
| 11 | Link nav "Contact ↗" (mailto:hello@terraclaycraft.example?subject=New%20Business) — membuka email | Klik | Tidak tercatat — tidak diklik | tidak tercatat | B |
| 12 | Efek hover (nav, link, tombol) | Hover | Tidak tercatat — efek hover tidak diuji | 500ms cubic-bezier(.28,0,.18,1) (color/opacity — transisi umum hover situs, main.min.css) | B |
| 13 | Perilaku server /contact — membuka https://terraclaycraft.example dan /contact/ (3 percobaan) tidak me-render halaman Terra & Clay Craft; browser menampilkan tab baru kosong | Load halaman | Tidak tercatat — perilaku server /contact TIDAK ditentukan | tidak tercatat | B |
| 14 | Loader / preloader | Load halaman | Tidak ada di situs — tidak ada loading screen, spinner, atau preloader yang teramati di halaman mana pun | tidak tercatat | X |
| 15 | Marquee / ticker teks berjalan | Otomatis | Tidak ada di situs | tidak tercatat | X |
| 16 | Carousel yang maju otomatis | Otomatis | Tidak ada di situs | tidak tercatat | X |
| 17 | Counter animasi / angka menghitung naik | Scroll | Tidak ada di situs | tidak tercatat | X |
| 18 | Video autoplay / elemen video | Load halaman | Tidak ada di situs — tidak ada elemen video, tombol play, atau durasi video yang teramati di halaman mana pun | tidak tercatat | X |
| 19 | Headline kata berputar | Otomatis | Tidak ada di situs — kata raksasa adalah pengulangan statis yang bergeser saat scroll (lihat #1–#2), bukan kata yang berputar | tidak tercatat | X |
| 20 | Efek kursor kustom | Gerakan mouse | Tidak ada di situs | tidak tercatat | X |

Terdokumentasi: 3 gerakan. Belum teramati: 17 gerakan/elemen.

## §9 — ALUR

- Tidak ada form kontak, form newsletter, keranjang, atau checkout di situs — tidak ada alur form untuk didokumentasikan.
- Kontak hanya lewat email: nav "Contact ↗" → mailto:hello@terraclaycraft.example?subject=New%20Business; footer → hello@terraclaycraft.example atau telepon 410-929-1981.
- /blog → redirect ke /journal/; /pricing, /about, /careers → halaman 404 situs dengan link "Go to the homepage."
- /contact → perilaku tidak ditentukan (tab baru kosong, 3 percobaan); replika menampilkan halaman 404 situs dengan catatan jujur.

## §10 — RESPONSIF

- Hanya desktop yang teramati (viewport 1919×998).
- Layout mobile/tablet tidak terverifikasi — tidak ditebak.
- Perilaku header saat scroll tidak tercatat secara terpisah.

## §11 — YANG TIDAK ADA

- Tidak ada halaman pricing (/pricing = 404); tidak ada nama plan, harga, toggle billing, free plan, atau trial.
- Tidak ada halaman /about (/about = 404; padanannya /studio/).
- Tidak ada halaman kontak live dan TIDAK ada form kontak.
- Tidak ada halaman careers terpisah (/careers = 404); satu-satunya item mirip careers adalah judul artikel Journal "We Want You (to join our team)".
- Tidak ada baris copyright di halaman mana pun.
- Tidak ada loader/preloader.
- Tidak ada elemen video di halaman mana pun yang dibuka.
- Tidak ada marquee, carousel otomatis, counter animasi, headline kata berputar, efek kursor.
- Tidak ada form newsletter, pop-up, atau modal lain selain cookie banner.
- Tidak ada angka uang di mana pun.

## §12 — YANG BELUM PASTI

- Perilaku server /contact yang persis (mengapa ia me-render sebagai tab baru kosong di browser ini daripada 404) tidak ditentukan.
- Varian trailing-slash dari /pricing, /about, dan /careers tidak dicoba.
- Link nav Work/Studio/Approach/Journal (dicapai lewat URL langsung), toggle "Z-Scroll"/"Grid", "Load More", "View Case Study: eero / Cue Health / Ceremony Coffee", "View our work", "get in touch", "[Map]", link penghargaan (Awwwards, Communication Arts, CSS Design Awards, Type Directors Club (62), dst.), link Instagram/LinkedIn, artikel "We Want You (to join our team)" dan setiap artikel Journal individual lainnya, link mailto: Contact, dan "Cookie Settings" / "Manage preferences" — semuanya tidak diklik.
- 14 dari 21 judul artikel Journal tidak tercatat.
- Tidak ada nama anggota tim individual yang ditampilkan di /studio/.
- Tidak ada tanggal artikel Journal yang ditampilkan di teks yang diekstrak.
- Semua durasi animasi: tidak tercatat.
- Layout mobile/tablet (hanya desktop yang diamati).
- Warna hex adalah perkiraan visual dari screenshot, bukan nilai dari stylesheet situs asli.
- Foto asli (kolase homepage, foto case study, foto artikel) tidak disalin; di replika diganti blok berlabel CSS.
