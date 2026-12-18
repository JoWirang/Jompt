# SPESIFIKASI REPLIKA — Cinder Press Lab

Proyek 2145 template — situs #51 dari daftar-270-situs-baru.md (Landbook #51)
Sumber kebenaran tunggal: `~/workspace/replika-website-270/inspeksi-visual-batch11-2026-11-26.md`
(section "Cinder Press Lab" + "Catatan penutup"). Observasi live langsung oleh Agot,
Kamis 26 Nov 2026, ~07:59–08:10 +03, browser desktop, Environment 1.
Tidak ada pembelian, sign-in, atau pengisian form. Tidak ada tombol consent/cookie yang diklik.

## 1. IDENTITAS

- Nama situs: Cinder Press Lab
- URL: https://cinderpresslab.example
- Judul homepage: "Cinder Press Lab - The place for writers"
- Jenis: direktori submission penulis — submission calls, jobs, funding,
  magazines, presses, MFA, membership.
- Bahasa situs: Inggris.

## 2. PETA SITUS

| Rute | Judul | Dibangun sebagai |
|---|---|---|
| `/` | Cinder Press Lab - The place for writers | `index.html` |
| `/membership` | Membership - Cinder Press Lab | `membership.html` |
| `/submission-calls` | Submission Calls for Writers — Cinder Press Lab | `submission-calls.html` |
| `/jobs` | Jobs and Pitch Calls for Writers and Editors — Cinder Press Lab | `jobs.html` |
| `/funding` | Grants, Fellowships and Residencies for Writers — Cinder Press Lab | `funding.html` |
| `/browse/magazines` | Browse Literary Magazines - Cinder Press Lab | `magazines.html` |
| `/browse/presses` | Browse Indie Presses - Cinder Press Lab | `presses.html` |
| `/mfa-partners` | MFA Programs \| Cinder Press Lab | `mfa.html` |
| `/about` | About - Cinder Press Lab | `about.html` |
| `/blog` | Blog - Cinder Press Lab | `blog.html` |
| `/pricing` | 404 — "Page not found - Cinder Press Lab" | `not-found.html` (halaman 404, BUKAN halaman Pricing) |
| `https://cinderpresslab.example` | Cinder Press Lab Portal — Cinder Press Lab | `editor-portal.html` (subdomain terpisah, direplika sebagai halaman terpisah) |
| Nav "Pricing" | mengarah ke `/membership` | — |
| Nav "For Editors" | mengarah ke subdomain Cinder Press Lab Portal | — |
| Contact | TIDAK ADA halaman Contact | tidak dibangun |

## 3. PALET WARNA

- Latar utama: putih.
- Teks utama: hitam / abu-abu sangat gelap.
- Banner sale: hitam pekat dengan teks putih.
- Aksen: warna aksen situs tidak tercatat secara pasti dari laporan (tidak ada
  nilai hex yang diukur); replika memakai hitam-putih dengan satu aksen hangat
  yang kalem untuk tombol dan sorotan, dan ini dicatat sebagai asumsi di §12.
- Kartu statistik hero: latar terang, kartu tampak miring/terputar (kemiringan statis).

## 4. TIPOGRAFI

- H1 hero: "THE PLACE for WRITERS" — huruf besar tebal, dengan kata "for"
  dalam serif miring.
- Judul halaman lain: sans-serif tebal, huruf besar/kecil normal.
- Body: sans-serif yang mudah dibaca.
- Font persis (nama family dan ukuran px): tidak tercatat — replika memakai
  tumpukan font sistem (sans + serif untuk aksen miring).

## 5. LAYOUT UMUM

- Header di atas: logo "Cinder Press Lab" (ilustrasi segel) di kiri, nav di tengah/kanan,
  "Log in" dan "Join" di kanan.
- Nav: "Sub calls", "Jobs", "Funding", "Magazines", "Presses", "MFAs", "About",
  "Pricing", "Blog", "For Editors".
- Banner sale hitam tepat di bawah header (atau di atas hero), dengan tombol "Dismiss" (×).
- Hero homepage: H1, tiga kartu statistik, tombol "Browse opportunities →"
  (href `/browse/magazines`). TIDAK ada paragraf subtext di bawah H1.
- TIDAK ada footer yang teramati di halaman mana pun — replika TIDAK membangun
  footer (lihat §12).
- Cookie banner muncul di setiap halaman (lihat §7.9).

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Homepage (`/`)

1. Header (logo + nav + Log in / Join)
2. Banner sale hitam ("40% off Pro and Bundle" — tombol "Dismiss")
3. Hero: H1 "THE PLACE for WRITERS", kartu statistik (100,676+ registered writers;
   404,678+ tracked submissions; 5,424 literary magazines), tombol
   "Browse opportunities →"
4. TIDAK ADA section di bawah hero yang teramati — scroll, PageDown, dan End
   tidak berpengaruh; halaman muat dalam viewport dan DOM hanya berisi header,
   banner sale, dan hero.
5. TIDAK ADA footer yang teramati.

### 6.2 Membership (`/membership`)

1. Header + banner sale
2. H1 "Your writing life doesn't have to be so freaking exhausting"
3. Subtext: "Cinder Press Lab gives you the tools you need to submit, built by a team
   that's been there before."
4. "Free is forever — paid plans keep the free stuff free and unlock even more tools."
5. Toggle penagihan "Monthly" / "Yearly Save 20%"
6. Kartu harga: Free, Pro, Bundle ("Best value"), Inner Circle
   ("Limited – 38 spots left")
7. H2 "What upgrading gets you" + tombol "Next cards" (kontrol carousel)
8. H2 "Compare every plan" + tabel perbandingan
9. Layanan: "Personalized Submissions List", "Private Publishing Consultation",
   add-on Bundle "Premium access ($10/mo value)"
10. Catatan renewal (terpotong di tampilan): "Plans renew automatically until you
    cancel. Cancel anytime from your account — your access continues" — akhiran
    penuh: tidak tercatat.

### 6.3 Submission Calls (`/submission-calls`)

1. Header + banner sale
2. H1 "Submission Calls", "4,356 calls"
3. Field "Search calls", kontrol "Filters", "Show: All", "Sort by: Last added" /
   "Deadline" / "A-Z", "Card view" / "List view"
4. Filter: "All", "Short form", "Books", "Contests"
5. Daftar kartu dengan "Showing 20 of 4,356 calls", "Scroll for more", status
   "Loading" di akhir daftar (sentinel infinite-scroll)

### 6.4 Jobs (`/jobs`)

1. Header + banner sale
2. H1 "Jobs", "1,155 calls"
3. Subtext: "Paid work for writers and editors — staff jobs, internships and
   volunteer positions at magazines, presses and literary organisations, plus
   open pitch calls. Filter by employment type, setting and location, or by
   pitch topic."
4. Daftar kartu — secara visual kartu menampilkan ikon gembok dan
   "Upgrade to see details", meskipun teks halaman mencantumkan detailnya
   (lihat §12).

### 6.5 Funding (`/funding`)

1. Header + banner sale
2. H1 "Funding", "47 calls"
3. Subtext: "Money and time to write — grants, fellowships and residencies.
   Filter by funding type, eligibility and deadline."
4. Daftar kartu dengan gembok/"Upgrade to see details" yang sama seperti Jobs.

### 6.6 Magazines (`/browse/magazines`)

1. Header + banner sale
2. H1 "Magazines", "5,424 magazines"
3. Subtext: "Submitting doesn't have to be the worst. Use our database filters
   to cut through the bad stuff—sort by type, vibe, fees, or genre. Still stuck?
   Try our Collections."
4. Field "Search", "Sort by: Deadline", daftar kartu majalah.

### 6.7 Presses (`/browse/presses`)

1. Header + banner sale
2. H1 "Presses", "711 presses"
3. Subtext: "Finding the right press for your manuscript is half publishing,
   half matchmaking, all exhausting. Filter by genre, then narrow by acceptance
   rate or response time."
4. Field "Search", daftar kartu presses.

### 6.8 MFA (`/mfa-partners`)

1. Header + banner sale
2. H1 "MFA Programs Database", "185 universities"
3. Tombol "FAQs", "Become an MFA Partner", "Subscribe to the MFA Newsletter"
4. Subtext: "Finding the right MFA program is a whole thing. Our database of MFA
   Programs helps writers compare creative writing programs—by genre, residency
   format, funding, deadlines, and more—without the usual research spiral. Come
   for the extra perks and tools. Stay for the community."
5. Daftar program MFA + FAQ (semua jawaban tertutup, tidak dibuka — tidak tercatat).

### 6.9 About (`/about`)

1. Header + banner sale
2. H1 "About"
3. Empat paragraf yang dimulai: "There are too many opportunities out there, and
   that's pretty damn overwhelming. Where to submit my work? Which magazines
   should I trust? Where are the real opportunities? …" — teks penuh paragraf
   2–4: tidak tercatat verbatim; replika memakai paragraf pembuka yang
   terverifikasi dan menandai sisanya sebagai ringkasan jujur (lihat §12).
4. Daftar 20 anggota tim, antara lain: "Karina Co-founder & Developer",
   "Ben Co-founder & Operations", "Shelby Co-founder & Business",
   "Nikita Co-founder & Design", "David Director of Data & Product Development",
   "Shannan Editorial Director", "Karan Director of Community & Services",
   "Justine Director of Partnerships", "Kailey First Draft November".

### 6.10 Blog (`/blog`)

1. Header + banner sale
2. H1 "Blog"
3. Filter: "All", "Announcements", "For Editors", "For Everyone", "For Writers", "Archive"
4. Post terbaru: "Oct 21, 2026 2026 Winners of The Lit Mag Incubator Project"
   ("Six funded experiments from editors testing new ways to find readers, reach
   bookstores, spot AI, and clear the slush pile.").

### 6.11 Cinder Press Lab Portal (`cinderpresslab.example`)

1. H1 "Welcome to the Cinder Press Lab Portal"
2. Subtext: "Nearly 100,000 writers use Cinder Press Lab to find where to submit, so
   there's a good chance your magazine, press, or organization is already in our
   database."
3. H2 "Claim your page" — "Search for your page and manage what writers see
   about your next call for submissions." — textbox "Search pages" placeholder
   "Find your page..." + tombol "Search" — "or add new page" — "It's free and
   comes with six months of our Pro membership."
4. H2 "What editors get" — lima item: "Direct control of what writers see",
   "Unlimited submission calls, free", "Job openings and funding opportunities",
   "Your whole team", "Six months of Pro".
5. Cookie banner muncul di Cinder Press Lab Portal setelah scroll (heading "Cookie monster" yang sama).

### 6.12 Halaman 404 (`/pricing` → 404)

1. Judul: "Page not found - Cinder Press Lab"
2. H1: "This URL is no longer... or doesn't yet exist"
3. Tombol "Get support" dan "Go Home".
4. TIDAK ADA halaman Pricing — `/pricing` adalah 404, jadi replika membangun
   halaman 404 ini, bukan halaman Pricing.

## 7. PER SECTION

### 7.1 Loader — TIDAK ADA

Tidak ada preloader, layar logo, persentase, atau overlay spinner di load pertama
dan dua reload (plus reload verifikasi ketiga); header dan hero langsung muncul.
Satu-satunya indikator loading adalah elemen status "Loading" polos di akhir DOM
halaman/daftar pada beberapa load — itu sentinel lazy/infinite-scroll, BUKAN
preloader. Replika TIDAK membangun preloader. Durasi loader: tidak tercatat
(tidak ada timing stopwatch yang diambil).

### 7.2 Header / nav

- Logo "Cinder Press Lab" dengan ilustrasi segel (gambar logo persis tidak tersedia —
  replika memakai lencana segel CSS/typografi).
- Nav: "Sub calls" → `/submission-calls`; "Jobs" → `/jobs`; "Funding" →
  `/funding`; "Magazines" → `/browse/magazines`; "Presses" → `/browse/presses`;
  "MFAs" → `/mfa-partners`; "About" → `/about`; "Pricing" → `/membership`;
  "Blog" → `/blog`; "For Editors" → Cinder Press Lab Portal.
- Kanan: "Log in" dan "Join" — apa pun di balik keduanya: tidak tercatat
  (tidak dibuka); di replika keduanya tautan non-fungsional yang ditandai jujur.

### 7.3 Banner sale (WAJIB direplika)

- Banner hitam: "40% off Pro and Bundle" / "It's Not Even Black Friday Yet sales
  event." / "See the sale" (href `/membership`).
- Tombol "Dismiss" (×) — perilaku setelah diklik: tidak tercatat (tidak diklik
  saat observasi); di replika tombol menyembunyikan banner untuk sesi itu.

### 7.4 Hero homepage

- H1: "THE PLACE for WRITERS" ("for" dalam serif miring).
- Tidak ada paragraf subtext di bawah H1.
- Kartu statistik: "100,676+ registered writers", "404,678+ tracked submissions",
  "5,424 literary magazines". Kartu tampak miring/terputar — kemiringan statis,
  tanpa gerakan yang diukur.
- Tombol: "Browse opportunities →" (href `/browse/magazines`).

### 7.5 Harga / mata uang

- Simbol mata uang yang terlihat di seluruh situs adalah "$"; tidak ada kode mata
  uang ISO (mis. "USD") yang dinyatakan di mana pun — kode mata uang: tidak tercatat.
- Membership — Bulanan:
  - "Free" "$0" "free forever"
  - "Pro" "$6" "per month", "billed monthly ($6 / month)", dicoret "$10"
  - "Bundle" "$12" "per month", "billed monthly ($12 / month)", dicoret "$20",
    "Best value"
  - "Inner Circle" "$90" "per month", "billed monthly ($90 / month)",
    "Limited – 38 spots left"
- Membership — Tahunan ("Yearly Save 20%"):
  - Pro "$4.80" "per month", "billed yearly ($57.60 / year)", dicoret "$8"
  - Bundle "$9.60" "per month", "billed yearly ($115.20 / year)", dicoret "$16"
  - Inner Circle "$75" "per month", "billed yearly ($900 / year)"
- Header tabel perbandingan (bulanan): "Free $0", "Pro $10/mo", "Bundle $20/mo",
  "Inner Circle $90/mo"; (tahunan): "Pro $57.60/yr", "Bundle $115.20/yr",
  "Inner Circle $900/yr".
- Layanan: "Personalized Submissions List" "$100 / list", "$75 / list — member
  rate", "Included — 1 / month"; "Private Publishing Consultation" "$300 / session",
  "$200 — member rate", "Included — 1 / year"; add-on Bundle
  "Premium access ($10/mo value)".
- Angka "$" lain di halaman listing — fee submission: "Fee $7.99", "Fee $30",
  "Fee $12", "Fee $2.50", "Fee $4", "No fee"; "Pays $60 / piece".
- Jobs — "Pays $1 / word", "Pays $60,000 / year", "Pays $15-$18 / hour",
  "Pays $250 / week", "Pays $100-$400", "Pays $75,000-$90,000 / year",
  "Pays $52,000 / year", "Pays $20 / hour", "Pays $28 / hour",
  "Pays $300 / piece", "Pays $36.50-$40.80 / hour", "Pays $45 / hour",
  "Pays $50,000-$65,000 / year", "Pays $65,000-$75,000 / year",
  "Pays $58,095-$61,232 / year".
- Funding — "$4,600 one-time", "$35,000 one-time", "$1,400 / month",
  "$5,000 project-based", "$500 stipend", "$1,000 stipend",
  "$1,500 project-based", "$500 one-time", "$2,000"; fee "Fee $65", "Fee $15",
  "Fee $25", "Fee $35", "Fee $30", "Fee $40".
- Magazines — "a $100 prize", "Paid: $30 for one featured poem".
- Kutipan Blog — "$5,000 to fund experiments".

### 7.6 Kartu listing

- Kartu submission call menampilkan nama, genre/deadline, dan fee ("Fee $…" /
  "No fee").
- Kartu Jobs dan Funding menampilkan ikon gembok dan teks "Upgrade to see
  details" secara visual, meskipun teks halaman mencantumkan detailnya (mis.
  angka "Pays …" di atas) — replika menampilkan gembok + "Upgrade to see details"
  di atas kartu dengan detail tetap tercantum, dan mencatat anomali ini di §12.
- Listing menampilkan "Showing 20 of 4,356 calls" (Sub calls),
  "Showing 20 of 1,155 calls" (Jobs), "Showing 20 of 47 calls" (Funding),
  dengan "Scroll for more" dan status "Loading" di akhir daftar.

### 7.7 Form dan kontrol (terlihat, tidak diisi)

- Field pencarian: "Search calls" (Sub calls / Jobs / Funding), "Search"
  (Magazines / Presses), "Search MFA programs"; di Cinder Press Lab Portal textbox
  "Search pages" placeholder "Find your page..." + tombol "Search".
- Kontrol: "Filters", "Show: All", "Sort by: Last added" / "Deadline" / "A-Z",
  "Card view" / "List view", toggle penagihan Membership "Monthly" /
  "Yearly Save 20%".
- Tidak ada form sign-in, join, atau pembayaran yang dibuka.

### 7.8 Video — TIDAK ADA

Tidak ada elemen video, tombol play, autoplay, atau durasi di halaman mana pun;
pencarian teks "video" di homepage tidak menghasilkan apa pun. Replika: 0 elemen
`<video>`.

### 7.9 Cookie banner (WAJIB direplika)

- Muncul di setiap halaman cinderpresslab.example (dan di Cinder Press Lab Portal setelah scroll).
- Heading: "Cookie monster".
- Body: "We use cookies to optimize our website and improve your experience."
- Link: "Manage preferences" dan "here" (privacy policy).
- Tombol: "Accept".
- Banner tidak diklik saat observasi, jadi isi modal "Manage preferences" tidak
  tercatat — replika menampilkan banner + tombol "Manage preferences" yang
  membuka catatan jujur bahwa isi modal tidak terverifikasi, bukan isi karangan.
- Tidak ada pop-up atau modal lain yang muncul.

### 7.10 Footer — TIDAK ADA yang teramati

Tidak ada konten footer, link, atau copyright di DOM homepage atau halaman mana
pun yang dicek (Membership, About, Cinder Press Lab Portal juga di-scroll sampai ujung).
Replika TIDAK membangun footer.

## 8. KOMPONEN & INTERAKSI

### §8A — Gerakan individual

Ringkasan §8A: Total: 19 gerakan. Terverifikasi (V): 5 gerakan. Belum teramati (B): 10 gerakan/elemen. Tidak ada di situs (X): 4 elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loader / preloader | Load halaman | Tidak ada preloader, layar logo, persentase, atau overlay spinner; header dan hero langsung muncul | tidak tercatat | X |
| 2 | Gambar ter-decode bertahap setelah load | Load / reload halaman | Gambar dilaporkan loading/tidak tersedia segera setelah load/reload, lalu ter-decode di tampilan berikutnya | tidak tercatat | V |
| 3 | Infinite scroll listing | Scroll ke akhir daftar | Menampilkan "Showing 20 of … calls", "Scroll for more", dan status "Loading" polos di akhir daftar (sentinel lazy/infinite-scroll) | tidak tercatat | V |
| 4 | Tombol "Next cards" (Membership, "What upgrading gets you") | Klik | Kontrol carousel teramati di halaman; perilaku pergantian kartunya tidak diuji, jadi tidak tercatat | tidak tercatat | V |
| 5 | Kemiringan statis kartu statistik hero | — (statis) | Kartu tampak miring/terputar; ini kemiringan statis, tanpa gerakan yang diukur | tidak tercatat | V |
| 6 | Toggle penagihan Monthly / Yearly (Membership) | Klik toggle | Harga kartu dan header tabel perbandingan berganti antara tarif bulanan dan tahunan ("Yearly Save 20%") | tidak tercatat | V |
| 7 | Banner sale "Dismiss" (×) | Klik "Dismiss" | Banner sale hitam disembunyikan; perilaku persis setelah diklik tidak tercatat (tidak diklik saat observasi) | tidak tercatat | B |
| 8 | Cookie banner "Accept" | Klik "Accept" | Banner cookie ditutup; perilaku persis tidak tercatat (tidak diklik saat observasi) | tidak tercatat | B |
| 9 | Modal "Manage preferences" (cookie) | Klik "Manage preferences" | Modal tidak dibuka saat observasi; isinya tidak tercatat | tidak tercatat | B |
| 10 | Filter kategori listing (All / Short form / Books / Contests) | Klik filter | Daftar tersaring menurut kategori; perilaku persis tidak tercatat (tidak diuji saat observasi) | tidak tercatat | B |
| 11 | Sort by (Last added / Deadline / A-Z) | Pilih opsi sort | Urutan kartu berubah; perilaku persis tidak tercatat (tidak diuji saat observasi) | tidak tercatat | B |
| 12 | Card view / List view | Klik toggle tampilan | Tampilan kartu berubah antara grid kartu dan daftar; perilaku persis tidak tercatat (tidak diuji saat observasi) | tidak tercatat | B |
| 13 | Field pencarian (Search calls / Search / Search MFA programs) | Ketik + submit | Hasil tersaring menurut kata kunci; perilaku persis tidak tercatat (tidak diisi saat observasi) | tidak tercatat | B |
| 14 | Hover state (link, kartu, tombol) | Hover | Efek hover tidak tercatat (tidak diukur saat observasi) | tidak tercatat | B |
| 15 | Scroll-reveal / fade-in konten saat scroll | Scroll | Tidak ada scroll-reveal yang terukur; homepage muat dalam viewport dan scroll tidak berpengaruh | tidak tercatat | B |
| 16 | FAQ MFA mengembang / menutup | Klik pertanyaan FAQ | Semua jawaban FAQ MFA tertutup dan tidak dibuka saat observasi; perilaku expand tidak tercatat | 200ms ease-out (accordion-down/up, CSS) | B |
| 17 | Marquee | — | Tidak ada marquee yang teramati | tidak tercatat | X |
| 18 | Autoplay carousel | — | Tidak ada carousel, marquee, atau autoplay yang teramati | tidak tercatat | X |
| 19 | Video / pemutaran video | — | Tidak ada elemen video, tombol play, autoplay, atau durasi di halaman mana pun | tidak tercatat | X |

Catatan §8A: V = terverifikasi (teramati di laporan inspeksi), B = belum teramati,
X = tidak ada di situs. Semua durasi "tidak tercatat" karena tidak ada durasi
animasi yang benar-benar diukur saat observasi. Baris 4 berstatus V karena kontrol
"Next cards" itu sendiri teramati di halaman, meskipun perilaku pergantiannya
tidak diuji — perilaku itu dicatat jujur di kolom Perilaku. Durasi yang terisi di tabel berasal dari inspeksi terminal 27 Nov 2026 (nilai CSS terukur); sel yang masih "tidak tercatat" berarti nilainya tidak ada di CSS/HTML mentah.

## 9. ALUR

- Pengunjung → homepage → klik "Browse opportunities →" → Magazines.
- Pengunjung → nav "Pricing" → `/membership` (bukan halaman Pricing).
- Pengunjung → mengetik URL `/pricing` → halaman 404 ("This URL is no longer...
  or doesn't yet exist") dengan tombol "Get support" dan "Go Home".
- Pengunjung → nav "For Editors" → Cinder Press Lab Portal (subdomain terpisah).
- Pengunjung → Membership → toggle Monthly/Yearly → harga berubah →
  klik "Next cards" → kartu benefit bergeser.
- Pengunjung → listing → ketik di "Search calls" / pilih filter / sort / ubah
  Card/List view → daftar tersaring; scroll → "Loading" sentinel memuat
  20 kartu berikutnya.
- Cookie banner muncul di setiap halaman sampai "Accept" diklik.

## 10. RESPONSIF

- Layout mobile: tidak tercatat (hanya browser desktop yang diobservasi).
- Replika memakai layout responsif standar (grid kartu mengecil, nav melipat di
  layar sempit) sebagai asumsi yang dicatat di §12 — bukan hasil observasi.

## 11. YANG TIDAK ADA

- Loader / preloader (hanya sentinel "Loading" infinite-scroll).
- Section di bawah hero homepage dan footer (tidak teramati di DOM).
- Halaman Pricing (rute `/pricing` adalah 404).
- Halaman Contact (tidak ada di nav dan tidak ada footer yang menautkannya).
- Video apa pun (0 elemen `<video>`).
- Pop-up atau modal lain selain cookie banner (modal "Manage preferences" tidak
  dibuka, isinya tidak tercatat).
- Form sign-in, join, atau pembayaran yang dibuka.

## 12. §12 — CATATAN ANOMALI / YANG BELUM PASTI

1. Homepage DOM hanya berisi header, banner sale, dan hero — TIDAK ada section
   di bawah hero dan TIDAK ada footer yang teramati. Scroll, PageDown, dan End
   tidak berpengaruh. Kemungkinan kegagalan lazy-load tidak bisa dikesampingkan:
   status "Loading" muncul pada beberapa load. Replika mengikuti DOM yang
   teramati (tanpa section bawah hero, tanpa footer) dan TIDAK mengarang
   section/footer.
2. Elemen status "Loading" di akhir DOM adalah sentinel infinite-scroll, BUKAN
   preloader — jangan bangun preloader.
3. `/pricing` adalah 404 ("This URL is no longer... or doesn't yet exist") —
   replika membangun halaman 404 itu, bukan halaman Pricing.
4. TIDAK ada halaman Contact — jangan buat halaman Contact.
5. Kartu listing Jobs/Funding menampilkan gembok "Upgrade to see details" secara
   visual meskipun teks halaman mencantumkan detailnya (angka "Pays …" dan fee
   tercatat di laporan). Anomali ini direplika apa adanya dan dicatat jujur.
6. Modal "Manage preferences" cookie tidak dibuka — isinya tidak tercatat dan
   tidak dikarang; tombolnya di replika membuka catatan jujur.
7. Tombol "Next cards" (carousel "What upgrading gets you") tidak diuji
   perilakunya — replika mengimplementasikan pergantian kartu sederhana dan
   mencatat bahwa perilaku aslinya tidak terverifikasi.
8. Catatan renewal Membership terpotong di tampilan ("Plans renew automatically
   until you cancel. Cancel anytime from your account — your access continues"
   — akhiran penuh tidak tercatat).
9. Tentang About: hanya paragraf pembuka yang tercatat verbatim; tiga paragraf
   berikutnya tidak tercatat penuh. Replika memakai paragraf pembuka yang
   terverifikasi dan menandai lanjutannya sebagai ringkasan.
10. Halaman detail individual (magazine, press, call, job, funding, blog post),
    jawaban FAQ MFA, apa pun di balik "Log in" / "Join" / "Sign Up" / "Get Pro" /
    "Get Bundle" / "Step inside" (termasuk detail listing yang dikunci Pro dan
    saved calls), dan tujuan "Archive", "Get support", "Become an MFA Partner",
    "add new page", "Subscribe to the MFA Newsletter": tidak dibuka — tidak tercatat.
11. Durasi apa pun (loader, animasi, waktu load halaman), layout mobile, dan
    hover state: tidak tercatat.
12. Palet warna persis (nilai hex) dan nama family font: tidak tercatat — replika
    memakai hitam-putih + aksen kalem dan tumpukan font sistem sebagai asumsi.
13. Jumlah kartu contoh di halaman listing replika (20 kartu pertama per halaman
    sesuai "Showing 20 of …") memakai nama/fee/pays yang tercatat di laporan;
    nama majalah/press/pekerjaan individual di luar yang tercatat adalah contoh
    yang ditandai sebagai contoh di laporan beda, bukan klaim observasi.
14. Preview tidak dibuat — atas perintah Jo 25 Nov 2026, preview tidak lagi digenerate.
