# Spesifikasi Replika — Cinder Works House

- **URL:** https://cinderworkshouse.example
- **JENIS SITUS:** Galeri inspirasi
- **Tanggal observasi:** 26 Nov 2026 (Kamis, 09:44–09:54 +03 Asia/Riyadh, viewport desktop 1919×998, observasi live oleh Agot)
- **Catatan:** hex adalah perkiraan visual.
- **Sumber:** ~/workspace/replika-website-270/inspeksi-visual-batch17-2026-11-26.md, bagian Cinder Works House (Godly #85, proyek 2145 template).
- **Bahasa laporan:** laporan inspeksi ditulis dalam bahasa Inggris British; string halaman yang dikutip di bawah ini adalah verbatim (Bahasa Inggris), dan "tidak tercatat" dipakai di mana laporan meminta itu.

## 1. IDENTITAS

- **Nama situs:** Cinder Works House
- **URL:** https://cinderworkshouse.example
- **JENIS SITUS:** Galeri inspirasi
- **Tanggal observasi:** 26 Nov 2026
- **Judul homepage:** "Cinder Works House"
- **Deskripsi singkat:** Tempat menyimpan dan membagikan inspirasi visual — referensi yang dikurasi desainer, disimpan dalam satu klik dan disusun ke dalam boards; juga ada Cinder Works House template, Design Masterclass, Portfolio, Teams, dan Cinder Works House MCP.

## 2. PETA SITUS

Situs BANYAK HALAMAN. Halaman utama yang direplikasi:

| Halaman | URL asli | File replika |
|---|---|---|
| Homepage | https://cinderworkshouse.example | index.html |
| Pricing / Upgrade | https://cinderworkshouse.example dan https://cinderworkshouse.example (memuat halaman yang sama; judul "Plans and pricing – Cinder Works House"; link "Pricing" di header menunjuk ke /upgrade/?source=nav_bar) | pricing.html |
| Contact | https://cinderworkshouse.example (judul "Contact us – Cinder Works House") | contact.html |
| Blog | https://cinderworkshouse.example (judul "Cinder Works House Blog") | blog.html |
| About ("How it started") | https://cinderworkshouse.example — terbuka sebagai OVERLAY artikel di atas daftar blog, dengan tombol "Close article" | Bagian overlay di blog.html (bukan halaman terpisah) |
| Cinder Works House | https://cinderworkshouse.example dialihkan ke https://cinderworkshouse.example (judul "Cinder Works House") | marketplace.html |
| Not found (404 hitam) | https://cinderworkshouse.example dan https://cinderworkshouse.example — keduanya menampilkan halaman hitam "Not found" | not-found.html |

Hierarki / cara mencapai halaman:

- Header homepage: logo "Cinder Works House", "Features", "Teams", "Pricing" (href /upgrade/?source=nav_bar), ikon Instagram dan X, "Log in", tombol pil hitam "Join for free".
- Footer homepage: kolom "About us" (How it started, Features, Pricing, Keyboard Shortcuts, Students Discount, Blog, FAQ, Contact us); "Downloads" (iOS App, Android App, Figma Plugin, Chrome Extension, Safari Extension, Firefox Extension, Edge Extension); "Features" (Create your site, For Teams, Cinder Works House, Design Workshop, Cinder Works House MCP); "Social" (Instagram, X, Threads, YouTube, plus tiga link hanya ikon). Bawah: "Terms", "Privacy", "Copyright", "Made with love by Immigrants." TIDAK ada link "Careers" di footer mana pun.
- Header Contact (halaman gelap): "Cinder Works House", "Features", "Cinder Works House", "MCP", "Log in", "Join for free".
- Header Blog: "Blog", "Inspiration" (link ke https://cinderworkshouse.example), "Cinder Works House" (link ke https://cinderworkshouse.example), logo "Cinder Works House" di tengah, "cinderworkshouse.example ↗".
- Header Cinder Works House: H1 "Cinder Works House"; kotak pencarian "Search"; link "Favorites", "Log in", "Cart".
- Halaman di balik sign-in: halaman detail Save individual (mis. https://cinderworkshouse.example tertaut dari galeri homepage) mengembalikan halaman hitam "Page not found" ("Back to Home") saat dibuka tanpa sign-in — item galeri itu sendiri tidak bisa dilihat publik tanpa sign-in. Alur "Log in" / "Join for free" tidak dibuka.
- /about/ dan /careers/ = 404 HITAM ("This may have been deleted, or it's private.", "Back to Home") — TIDAK ada halaman "About us" yang tertaut; link footer "How it started" adalah padanan About. Tidak ada link Careers yang ditemukan di header atau footer mana pun yang dibuka.

## 3. PALET WARNA

Hex adalah perkiraan visual (bukan nilai dari stylesheet).

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar utama homepage, Pricing, Blog, Cinder Works House |
| Hitam | #000000 | Tombol pil "Join for free" / "Get Pro", teks utama, halaman 404, halaman Contact |
| Hitam pekat / arang | #111111 | Halaman Contact (gelap/hitam), header pil gelap Contact, halaman 404 |
| Abu-abu sangat muda | #F5F5F5 | Panel placeholder / latar kartu |
| Abu-abu muda | #E5E5E5 | Garis pemisah, border kartu |
| Abu-abu sedang | #888888 | Teks sekunder, label |
| Abu-abu gelap | #333333 | Teks isi sekunder |

Tidak ada warna aksen terang yang tercatat sebagai warna dominan; situs didominasi hitam-putih dengan foto/thumbnail berwarna sebagai aksen visual. Foto asli diganti panel placeholder berlabel di replika.

## 4. TIPOGRAFI

- **Font display / judul:** sans-serif grotesque, berat medium–bold (teramati), H1/H2 besar, rata kiri (hero) dan rata tengah pada beberapa section penutup — berat persis tidak tercatat, jangan dibuat extra-bold.
- **Font isi:** sans-serif, berat regular, ukuran relatif lebih kecil dari judul, line-height nyaman dibaca.
- **Font mono/label:** tidak tercatat ada font mono yang menonjol.
- **Alignment:** hero rata kiri; kartu pricing rata kiri; H2 penutup rata tengah (teramati pada "Your library, without limits.").
- **Huruf besar/kecil:** salin verbatim — mis. "Go Pro. Save without limits.", "The best place to save and share inspiration", "Cinder Works House — Made for visual minds".

## 5. LAYOUT UMUM

- Container tengah dengan lebar maksimum (teramati desktop 1919×998); padding sisi; jarak antar-section lega.
- Header satu baris; homepage header terang, Contact header pil gelap di atas latar gelap.
- Kartu dengan sudut membulat (radius sedang–besar pada tombol pil dan kartu); garis pemisah tipis antar-section.
- Grid kartu: kartu plan Pricing 3 kolom; kartu Cinder Works House grid produk; daftar artikel Blog satu kolom / daftar.
- Tidak ada preloader, tidak ada cookie banner.

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Homepage (index.html)

1. Header
2. Hero — H1 "The best place to save and share inspiration" + subtext + tombol "Join for free" dan "See plans" + baris logo "Trusted by designers at"
3. Carousel review (tablist "Reviews", 8 tab)
4. H2 "Finding the right reference took hours. Now it's one search." + 6 link galeri "Save"
5. H2 "Give your AI agents taste." + logo Claude / ChatGPT / Cursor / Figma / Flora
6. H2 "More than a place to save." — kartu Cinder Works House + Design Masterclass
7. H2 "Turn your saves into your portfolio." + H3 "Get hired as a designer on Cinder Works House."
8. H2 "One library for the whole team." + 4 H3 + tombol "Sound on" di samping foto potret
9. H2 "Go Pro. Save without limits." — kartu ringkasan 3 plan + link "Compare all plans"
10. Footer "Cinder Works House — Made for visual minds"
11. Kartu melayang "Get the app" (kanan bawah)

### 6.2 Pricing (pricing.html)

1. Header
2. H1 "Go Pro. Save without limits." + subtext + toggle "Yearly, save 25%" (default) / "Monthly"
3. Kartu 3 plan (Pro / Portfolio / Team)
4. Baris logo "Trusted by designers at" (sama, berputar)
5. Carousel review (8 reviewer yang sama)
6. Media "Sound on"
7. H2 "Join a community built and maintained by designers who love inspiration. No ads. No algorithms. Your membership keeps it that way."
8. H2 "Every plan, side by side." — tabel perbandingan
9. Heading FAQ "Frequently asked questions" (8 pertanyaan terlipat) + "Still have questions? Contact us."
10. H2 penutup "Your library, without limits." + tombol "Get Pro"
11. Footer

### 6.3 Contact (contact.html)

1. Header pil gelap
2. H1 "Contact us"
3. H2 "We'll get back to you as soon as we're ready for you!"
4. Kotak tip
5. Form (name / email / Message + reCAPTCHA + tombol "Contact us")
6. Teks bawah form
7. Footer (gelap)

### 6.4 Blog (blog.html)

1. Header Blog
2. H1 "Design, taste & new features" + subtext
3. Carousel unggulan 3 artikel (navigasi dot)
4. Daftar 20 artikel
5. Footer Blog
6. Overlay artikel "How it started" (dibuka dari daftar artikel; tombol "Close article")

### 6.5 Cinder Works House (marketplace.html)

1. Header Cinder Works House + H1 "Cinder Works House" + kotak "Search" + "Favorites", "Log in", "Cart"
2. Kategori All / Figma / After Effects / Collections / Bundles + tombol "Filter"
3. Grid produk (kartu video di situs asli — di replika panel berlabel)
4. Section "Figma", "Jitter", "Collections"
5. H2 "All templates bundle" ("Best value") + H2 "Choose a bundle size"
6. H2 "Used by designers at the world's leading studios and brands." + statistik
7. Footer Cinder Works House
8. Toast atas-tengah "All templates bundle"

### 6.6 Not found (not-found.html)

1. Halaman hitam: "Not found" / "This may have been deleted, or it's private." + "Back to Home" (untuk /about/ dan /careers/; varian detail Save signed-out: "Page not found" + "Back to Home")

## 7. PER SECTION

### 7.1 Homepage — Header

Logo "Cinder Works House"; "Features", "Teams", "Pricing" (href /upgrade/?source=nav_bar); ikon Instagram dan X; "Log in"; tombol pil hitam "Join for free".

### 7.2 Homepage — Hero

- H1: "The best place to save and share inspiration" — dengan tiga thumbnail gambar kecil yang tertanam di headline, masing-masing dengan tombol "Show another save" (3×). Tombol TIDAK diklik saat observasi.
- Subtext verbatim: "References curated by designers, saved in one click and sorted into boards."
- Tombol: "Join for free" dan "See plans".
- Foto/thumbnail: foto asli diganti panel placeholder berlabel di replika.

### 7.3 Homepage — "Trusted by designers at"

Baris logo BERPUTAR OTOMATIS: set 8 logo berganti antar observasi. 5 set teramati di laporan:

- Set 1: Samsung, Disney, Microsoft, TikTok, Intuit, Atlassian, Square, Revolut
- Set 2: Nubank, L'Oréal, Puma, Wix, Squarespace, Wieden+Kennedy, Ogilvy, AKQA
- Set 3: R/GA, Frog, Mucho, Pentagram, Base, Monks, Instrument, &Walsh
- Set 4: Apple, Google, Porto Rocha, Nike, Adobe, Pentagram, Airbnb, Plaid
- Set 5: Red Antler, Meta, Instagram, Shopify, Amazon, Spotify, Netflix, Adidas

Interval rotasi tidak tercatat di situs asli. Replika memakai kelima set bergantian dengan interval 5 detik sebagai pilihan build yang diungkap (lihat §8A dan laporan beda).

### 7.4 Homepage — Carousel review

Tablist "Reviews", 8 tab: Andre Souza, Ashley Gaunt-Seo, James Casey, Fabio Sasso, Mily McClelland, Michael Lashford, Ray Sison, Manvydas Kūgis.

Kutipan yang teramati (3):

- Fabio Sasso, "Founder of Abduzeedo" — "A visual feast curated by one of the most talented communities of designers, photographers and artists…" [terpotong — tidak tercatat]
- Andre Souza, "Product Designer at Apple" — "Rare to see an idea executed with this much restraint. Finding inspiration used to mean ads, noise a…" [terpotong — tidak tercatat]
- Ashley Gaunt-Seo, "Staff Product Designer at Monarch Money" — "Say goodbye to Pinterest. Cinder Works House is a game-changer for design inspiration, and with the templates and…" [terpotong — tidak tercatat]

5 reviewer lainnya (James Casey, Mily McClelland, Michael Lashford, Ray Sison, Manvydas Kūgis): nama saja + "kutipan tidak tercatat" — jabatan dan kutipan mereka tidak tercatat di laporan.

Carousel BEROTASI OTOMATIS (Fabio Sasso → Andre Souza → Ashley Gaunt-Seo antar load); interval tidak tercatat. Replika memakai interval 6 detik sebagai pilihan build yang diungkap.

### 7.5 Homepage — "Finding the right reference took hours. Now it's one search."

- H2 verbatim: "Finding the right reference took hours. Now it's one search."
- Teks (terpotong di tampilan): "Every designer has a folder of screenshots nobody can find anything in. Cinder Works House turns it into a librar…" [terpotong — tidak tercatat]
- Enam link galeri "Save". Link galeri homepage mengarah ke not-found.html dengan catatan jujur (halaman detail Save individual = 404 saat signed out).

### 7.6 Homepage — "Give your AI agents taste."

- H2: "Give your AI agents taste."
- Teks: "Cinder Works House MCP connects Claude, Cursor and any MCP-compatible tool to your library and to 6M+ curated ref…" [terpotong — tidak tercatat]
- Link "Connect MCP"; "Available on Pro & Team plans"; logo Claude, ChatGPT, Cursor, Figma, Flora.

### 7.7 Homepage — "More than a place to save."

- H2: "More than a place to save."
- Teks: "Templates to start from and a masterclass to sharpen your eye, made by the people who curate Cinder Works House."
- Kartu "Cinder Works House" — "150+ motion and design templates made by Cinder Works House, ready to drop into your own work."
- Kartu "Design Masterclass" — "Nine episodes on visual design and craft, taught through real projects. Included with Pro."

### 7.8 Homepage — "Turn your saves into your portfolio."

- H2: "Turn your saves into your portfolio."
- Teks: "Pick a template in Cinder Works House's easy-to-use portfolio editor, put your work next to the references that s…" [terpotong — tidak tercatat]
- Link "Create your site"; "Included in Portfolio".
- H3: "Get hired as a designer on Cinder Works House."
- Teks H3: "Turn on Available for work and the studios looking at your saves and your site can reach you from yo…" [terpotong — tidak tercatat]

### 7.9 Homepage — "One library for the whole team."

- H2: "One library for the whole team."
- Teks: "Shared boards everyone saves to, comments where the reference is, and a space that stays the team's…" [terpotong — tidak tercatat]
- Link "Create a team"; "Starts with 2 seats"; tombol "Sound on" di samping foto potret (media "Sound on" — tidak ada elemen <video> terverifikasi: replika sebagai panel berlabel dengan tombol "Sound on", durasi tidak tercatat).
- H3 "Shared boards" — "Everyone saves into the team's boards, from the site, the extension or the app, and it's there for t…" [terpotong — tidak tercatat]
- H3 "Comments on saves" — "Talk about a reference where it sits: what works, which project it's for, what to try next."
- H3 "A team feed" — "A feed curated by your own people: what the team is saving, next to your own library."
- H3 "Seats and roles" — "Start with two seats and add one at a time. Admins invite members and manage roles; the team's name…" [terpotong — tidak tercatat]

### 7.10 Homepage — "Go Pro. Save without limits." (kartu ringkasan)

Kartu ringkasan homepage, 4 fitur masing-masing — lebih pendek dari halaman Pricing:

- Pro "$9 /mo, Billed yearly" — "Unlimited saves and boards", "Private saves and boards", "Comments", "Right click save to desktop", tombol "Get Pro"
- Portfolio "$15 /mo, Billed yearly" — "All Pro features", "Create your site in minutes", "Made for creatives", "Exclusive templates", tombol "Get Portfolio"
- Team "$12 /seat/mo, Billed yearly" — "Starts with 2 seats", "+$12 / month per extra seat", "Admin roles", "Team customization", tombol "Create team"
- Link "Compare all plans".

### 7.11 Homepage — Footer

"Cinder Works House — Made for visual minds". Kolom: "About us" (How it started, Features, Pricing, Keyboard Shortcuts, Students Discount, Blog, FAQ, Contact us); "Downloads" (iOS App, Android App, Figma Plugin, Chrome Extension, Safari Extension, Firefox Extension, Edge Extension); "Features" (Create your site, For Teams, Cinder Works House, Design Workshop, Cinder Works House MCP); "Social" (Instagram, X, Threads, YouTube, plus tiga link hanya ikon). Bawah: "Terms", "Privacy", "Copyright", "Made with love by Immigrants." Tidak ada link "Careers" di footer mana pun.

### 7.12 Homepage — Kartu melayang "Get the app"

Kartu melayang kanan bawah: "Get the app" / "Scan with your phone." dengan kode QR dan tombol "Close". Tombol tutup tidak diklik saat observasi; di replika kartu bisa ditutup, QR sebagai panel placeholder berlabel.

### 7.13 Pricing — H1 dan toggle

- H1: "Go Pro. Save without limits."
- Subtext verbatim: "Unlimited saves and boards, private collections, search by color or image, right-click saving from anywhere and MCP for your AI tools. Portfolio adds a site built from your saves; Team gives a studio one library."
- Toggle penagihan: "Yearly, save 25%" (default, terpilih) / "Monthly" (diklik sekali untuk mencatat harga bulanan; tidak ada pembelian).
- Semua harga dalam dolar AS — situs menulis literal "All prices in US dollars ($, USD)". Di build, tulis "$" saja (jangan tulis "USD" di HTML/CSS/JS).

### 7.14 Pricing — Harga

TAHUNAN (ditagih tahunan):

- Pro "$9 /mo" ("Popular", "For individual creatives") — Unlimited saves and boards, Private saves and boards, Comments, Right click save to desktop, Figma plugin access. Tombol "Get Pro".
- Portfolio "$15 /mo" ("For creatives who need a site") — All Pro features, Create your site in minutes, Made for creatives, Exclusive templates, Connect your own domain. Tombol "Get Portfolio".
- Team "$12 /seat/mo" ("For studios & agencies") — Starts with 2 seats, "+$12 / month per extra seat", Admin roles, Team customization, All Pro features. Tombol "Create team".

BULANAN (ditagih bulanan):

- Pro "$12 /mo", Portfolio "$19 /mo", Team "$16 /seat/mo" ("+$16 / month per extra seat"). Fitur bulanan sama dengan tahunan (tidak ada daftar fitur bulanan terpisah yang tercatat).

Tidak ada €, £, atau mata uang lain yang ditampilkan di halaman mana pun yang dibuka.

### 7.15 Pricing — Tabel perbandingan "Every plan, side by side."

H2: "Every plan, side by side."

- "Browsing and saving": Saves "Unlimited" (semua plan), Boards "Unlimited" (semua plan), "Private saves and boards", "Right click save to desktop", "Dropbox backup".
- "Collaboration": "Comments", "Collaborative boards" ("Up to 4 people" Pro/Portfolio, "Whole team" Team), "Seats" ("1", "1", "From 2"), "Admin roles" (— / — / termasuk), "Team customization" (— / — / termasuk).
- "Site and tools": "Portfolio site with your own domain" (— / termasuk / —), "Figma plugin", link "API and MCP access" dan "Design course".
- Alokasi centang per plan untuk Private saves, Right click save, Dropbox backup, Comments, Figma plugin, API/MCP, dan Design course TIDAK dijabarkan di tampilan teks halaman — tidak tercatat. Di replika tulis "tidak tercatat", jangan dikarang.

### 7.16 Pricing — FAQ dan penutup

- Heading FAQ: "Frequently asked questions" dengan 8 pertanyaan terlipat: "What is Cinder Works House?", "How often does inspiration get updated?", "Do you offer discounts for students or educators?", "What forms of payment do you accept?", "Can I cancel my subscription?", "How do I switch my plan?", "What's the difference between the Team plan and the Enterprise plan?" (plan Enterprise hanya disebut di sini; tidak ada harga Enterprise yang terlihat — jangan buat halaman Enterprise), "What is your refund policy?"; "Still have questions? Contact us."
- Jawaban FAQ tidak dibuka — tidak terverifikasi. Di replika tulis pertanyaan saja + "jawaban tidak terverifikasi".
- H2 penutup: "Your library, without limits." — "Every save stays yours, and you can change plans or cancel anytime." Tombol "Get Pro".
- Section lain di Pricing: "Trusted by designers at" (baris logo berputar yang sama); carousel review (8 reviewer yang sama); media "Sound on"; H2 "Join a community built and maintained by designers who love inspiration. No ads. No algorithms. Your membership keeps it that way."

### 7.17 Contact

- Halaman GELAP/HITAM; header pil gelap: "Cinder Works House", "Features", "Cinder Works House", "MCP", "Log in", "Join for free".
- H1: "Contact us"
- H2: "We'll get back to you as soon as we're ready for you!"
- Kotak tip: "Tip: As you describe your question, we'll suggest relevant help articles that might solve your issue instantly."
- Form (hanya terlihat, TIDAK diisi): "What's your name?" (textbox "name", wajib), "What's your email address?" (textbox "email", wajib), "Message" (textbox, placeholder "Describe your question or issue. We'll suggest relevant help articles as you type..."), widget reCAPTCHA "I'm not a robot", tombol kirim "Contact us".
- reCAPTCHA di replika sebagai PLACEHOLDER statis berlabel, BUKAN challenge yang bisa diselesaikan. Form tidak dikirim di replika.
- Di bawah: "You can also browse our complete FAQ or check out our community guidelines."
- Tidak ada harga.

### 7.18 Blog

- Header: "Blog", "Inspiration" (link ke https://cinderworkshouse.example), "Cinder Works House" (link ke https://cinderworkshouse.example), logo "Cinder Works House" di tengah, "cinderworkshouse.example ↗".
- H1: "Design, taste & new features"; subtext: "This is where we share the latest with our community."
- Carousel unggulan 3 artikel dengan navigasi dot (pertama: "Give your agent taste" oleh Andre; kedua: "Built by immigrants in America" oleh Andre; ketiga tidak tercatat namanya di laporan — tulis "artikel ketiga — judul tidak tercatat" di spesifikasi ini; di replika, slide ketiga memakai "The making of the new Cinder Works House app" sebagai artikel unggulan ketiga yang tercatat di daftar, dengan catatan jujur bahwa urutan unggulan ketiga tidak terverifikasi).
- Daftar artikel (judul — tanggal), 20 artikel:
  1. "Give your agent taste — Aug 26, 2026"
  2. "Built by immigrants in America — Aug 21, 2026"
  3. "The making of the new Cinder Works House app — Jul 20, 2026"
  4. "Cinder Works House MCP — Aug 26, 2026"
  5. "Cinder Works House on iOS 26 — Jul 18, 2026"
  6. "Behind the Design Workshop — Jul 14, 2026"
  7. "10 Years of Cinder Works House — May 2, 2026"
  8. "A brand new Cinder Works House app is here — Apr 28, 2026"
  9. "One more thing… — Apr 27, 2026"
  10. "The making of the Cinder Works House brand — Apr 21, 2026"
  11. "An early look at Cinder Works House's new app — Apr 4, 2026"
  12. "Cinder Works House at Adobe MAX 2025 — Oct 29, 2025"
  13. "Make it move — Oct 24, 2025"
  14. "Inspiration, not algorithms — Oct 10, 2025"
  15. "Introducing Cinder Works House MCP — Oct 6, 2025"
  16. "Say hello to Cinder Works House's new app — Sep 29, 2025"
  17. "Cinder Works House at Figma Config 2025 — May 7, 2025"
  18. "The story behind how we built Cinder Works House — Mar 24, 2018"
  19. "How to build a better moodboard — Mar 16, 2018"
  20. "How we use Cinder Works House internally — Jan 23, 2018"
- Footer Blog: "© Cinder Works House, Inc. 2026", "Don't forget to have fun.", "Made with love by Immigrants".
- Tidak ada harga, tidak ada form, tidak ada elemen video yang terlihat di Blog.

### 7.19 About — "How it started" (overlay artikel)

- URL: https://cinderworkshouse.example (judul: "The story behind how we built Cinder Works House — Cinder Works House Blog"). Terbuka sebagai overlay artikel di atas daftar blog, dengan tombol "Close article".
- H1: "The story behind how we built Cinder Works House", "Mar 24, 2018", "How we started our product in December 2015 and launched it in 18 months."
- Section (semua heading level-1): "The Idea", "Execution", "The future".
- Statistik verbatim: "close to 11,000 active users, 1.2M images", "probably spending around 3000+ hours in the past 18 months", "around 80 beta testers", "these guys are nuts" / "…and honestly, we probably are."
- Ditandatangani: "Cheers, Andre and Ramon".
- Link: "Join Cinder Works House", "Download Extension", "Download Mobile App".
- "Read next": "Give your agent taste — Aug 26, 2026", "Built by immigrants in America — Aug 21, 2026", "The making of the new Cinder Works House app — Jul 20, 2026".
- Isi artikel di luar heading/statistik TIDAK tercatat: di replika tulis heading + statistik + catatan jujur bahwa isi paragraf tidak tercatat.
- Tidak ada harga di halaman ini.
- Cerita About: embed iframe YouTube, "Cinder Works House - The best way for you to save and share inspiration." — tidak diputar; durasi tidak tercatat. Di replika, embed diganti panel berlabel (tidak ada iframe YouTube yang dimuat).

### 7.20 Cinder Works House

- URL: https://cinderworkshouse.example dialihkan ke https://cinderworkshouse.example (judul: "Cinder Works House").
- H1: "Cinder Works House"; kotak pencarian "Search"; link "Favorites", "Log in", "Cart".
- Kategori: "All", "Figma", "After Effects", "Collections", "Bundles"; tombol "Filter".
- Grid produk berupa kartu video di situs asli — di replika sebagai PANEL BERLABEL (TIDAK ADA tag <video>), dengan nama + harga:
  - Figma Motion: "Stack", "Feel the Scroll", "Scale", "Swipe", "Mask", "Grid", "Cards", "Backdrop", "Browse Stack", "Zoom", "Carousel" — masing-masing "$39" dengan "$59" dicoret.
  - Item After Effects: "$49"–"$69" (dicoret "$59"–"$99"). Nama item After Effects individual tidak tercatat di laporan (hanya contoh nama video "Resize", "Gate" yang disebut di § Video).
  - Item Figma: "$19" (dicoret "$29").
  - Collections/Bundles: "$99"–"$1,499" (dicoret "$119"–"$3,599").
- Section bundle: H2 "All templates bundle" ("Best value") — "Get every After Effects and Figma template, plus exclusive soundtracks." "$3,599" dicoret, "$1,499", "Save $2,100", link "Get the bundle".
- H2 "Choose a bundle size" — "15 Templates Bundle $399 $459, $27 each", "30 templates Bundle $799 $999, $27 each", "40 templates Bundle $899 $1,099, $22 each", "50 templates Bundle $999 $1,099, $20 each", "All templates bundle $1,499 $3,599, $10 each". (Harga pertama adalah harga jual, harga kedua adalah harga coret, sesuai laporan.)
- Section "Figma", "Jitter", "Collections" (isi detail section ini tidak tercatat di laporan — tulis nama section saja).
- H2: "Used by designers at the world's leading studios and brands."
- Statistik: "1.4M+ Cinder Works House users", "100+ Templates", "Lifetime Access", "Instant Delivery".
- Footer Cinder Works House: "Beauty for everyone by Cinder Works House.", Link (About us, Licenses, Blog, Refunds Policy, Contact us, Privacy Policy, Terms of Services), Sosial (Instagram, TikTok, X, Facebook, Threads, YouTube), link aplikasi/ekstensi, "Terms", "Privacy", "Refunds", "© 2026 Cinder Works House".
- Toast atas-tengah Cinder Works House: "All templates bundle" / "Every template for $1,499 · Save $2,100" dengan tombol "Close the bundle offer" — di replika bisa ditutup.
- Semua harga dalam $ (USD); tidak ada €/£ yang terlihat.

### 7.21 Not found (404 hitam)

- /about/: halaman hitam "Not found", "This may have been deleted, or it's private." dengan "Back to Home".
- /careers/: halaman hitam "Not found" yang sama ("This may have been deleted, or it's private.", "Back to Home").
- Detail Save signed-out: halaman hitam "Page not found" ("Back to Home").
- Tidak ada harga.

## 8. KOMPONEN & INTERAKSI

- **Toggle penagihan Pricing:** "Yearly, save 25%" (default) / "Monthly" — mengganti harga plan (Pro $9 ↔ $12, Portfolio $15 ↔ $19, Team $12 ↔ $16 per seat; Team "+$12 / month per extra seat" ↔ "+$16 / month per extra seat").
- **Carousel review:** 8 tab; klik tab mengganti kutipan; rotasi otomatis antar load (interval tidak tercatat).
- **Baris logo "Trusted by designers at":** set 8 logo berganti otomatis antar observasi (interval tidak tercatat).
- **Carousel unggulan Blog:** 3 artikel, navigasi dot; auto-advance TIDAK terverifikasi — replika manual saja.
- **Tombol "Show another save" (hero, 3×):** menukar thumbnail headline; TIDAK diklik — replika sebagai tombol yang menukar thumbnail placeholder, animasi penukaran tidak teramati.
- **Tombol "Sound on":** di samping foto potret di media "Why upgrade?" (Homepage dan Pricing); tidak ada elemen <video>, tombol play, status autoplay, atau durasi yang terverifikasi.
- **FAQ Pricing:** 8 pertanyaan terlipat (accordion); jawaban TIDAK dibuka saat observasi.
- **Kategori + "Filter" Cinder Works House:** kategori All / Figma / After Effects / Collections / Bundles; tombol "Filter" tidak diklik saat observasi.
- **Toast Cinder Works House:** "Close the bundle offer" menutup toast (tidak diklik saat observasi; di replika bisa ditutup).
- **Kartu "Get the app":** tombol "Close" menutup kartu (tidak diklik saat observasi; di replika bisa ditutup).
- **Overlay artikel About:** tombol "Close article" menutup overlay.
- **Form Contact:** tidak diisi/dikirim; reCAPTCHA placeholder statis di replika.
- **Pencarian Cinder Works House:** kotak "Search" tidak diisi/dikirim saat observasi.
- **Hover/scroll:** efek scroll/fade tidak diukur — tidak tercatat.

### §8A: Gerakan animasi yang teramati/disebut di laporan

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Rotasi baris logo "Trusted by designers at" (set 8 logo berganti) | Otomatis, tanpa klik | Set logo berganti antar observasi (5 set teramati) | tidak tercatat | B |
| 2 | Rotasi otomatis carousel review (8 tab) | Otomatis antar load, tanpa klik | Review terpilih berubah (Fabio Sasso → Andre Souza → Ashley Gaunt-Seo) | tidak tercatat | B |
| 3 | Auto-advance carousel unggulan Blog (3 artikel, navigasi dot) | Otomatis (diduga) | Tidak terverifikasi apakah maju otomatis | tidak tercatat | B |
| 4 | Autoplay video kartu produk Cinder Works House (frame berubah antar screenshot) | Otomatis saat halaman dimuat | Frame video berubah terus-menerus, tanpa tombol play/kontrol | tidak tercatat | V |
| 5 | Penukaran thumbnail headline hero ("Show another save", 3×) | Klik tombol "Show another save" | Thumbnail ditukar; tombol tidak diklik saat observasi, animasi penukaran tidak teramati | 300ms cubic-bezier(.16,1,.3,1) (image-swap-in) | B |
| 6 | Media "Sound on" di samping foto potret (Homepage & Pricing) | Tombol "Sound on" (tidak diklik) | Menunjukkan klip video/audio; tidak ada elemen <video>, status autoplay, atau durasi yang terverifikasi | tidak tercatat | B |
| 7 | Pemutaran embed YouTube cerita About ("Cinder Works House - The best way for you to save and share inspiration.") | Klik play (tidak diputar) | Embed iframe YouTube, tidak diputar saat observasi | tidak tercatat | B |
| 8 | Loader / preloader | Load halaman | Tidak ada loader yang terlihat di halaman mana pun | tidak tercatat | X |

Terdokumentasi: 1 gerakan. Belum teramati: 7 gerakan/elemen.

## 9. ALUR

- **Join / upgrade:** Header "Join for free" / tombol plan "Get Pro" / "Get Portfolio" / "Create team" — alur di balik klik tidak dibuka (sign-up tidak dilakukan).
- **Pricing toggle:** Yearly (default) → Monthly → harga plan berubah; kembali ke Yearly → harga kembali.
- **Contact:** Isi name → email → Message → reCAPTCHA "I'm not a robot" → tombol "Contact us" — form TIDAK diisi/dikirim saat observasi; di replika form tidak dikirim.
- **Cinder Works House:** Search / pilih kategori / Filter → kartu produk → bundle → "Get the bundle" — pembelian tidak dilakukan; produk individual tidak dibuka.
- **Blog → About:** Klik artikel "The story behind how we built Cinder Works House" → overlay artikel terbuka → tombol "Close article" menutup overlay kembali ke daftar blog.
- **Galeri homepage → detail Save:** Klik link galeri "Save" → halaman hitam "Page not found" saat signed out.

## 10. RESPONSIF

- Hanya desktop yang teramati (viewport 1919×998). Layout mobile/tablet BELUM terverifikasi — tidak tercatat, jangan ditebak.
- Replika memakai layout responsif dasar (grid melipat di layar sempit) sebagai pilihan build, bukan sebagai klaim observasi.

## 11. YANG TIDAK ADA

- Loader / preloader: TIDAK ada di halaman mana pun.
- Cookie banner / consent: TIDAK ada di halaman mana pun yang dibuka; tidak ada tombol cookie/consent yang diklik.
- Halaman Enterprise: TIDAK ada (plan Enterprise hanya disebut di FAQ Pricing, tanpa harga).
- Link Careers: TIDAK ada di header atau footer mana pun yang dibuka; /careers/ = 404 hitam.
- Halaman About terpisah: TIDAK ada (/about/ = 404 hitam); padanannya adalah artikel "How it started" di Blog.
- Elemen <video> di Homepage, Pricing, Blog, Contact: TIDAK ada yang muncul di tampilan halaman.
- Newsletter / form berlangganan: TIDAK tercatat di halaman yang dibuka.
- Harga dalam €/£ atau kode mata uang lain: TIDAK ada di halaman mana pun yang dibuka.

## 12. YANG BELUM PASTI

- Durasi apa pun (loader, rotasi logo, rotasi review, panjang video, timing animasi apa pun): tidak tercatat.
- Layout mobile/tablet: hanya desktop yang teramati.
- Apa pun di balik sign-in (halaman Save individual, alur "Log in" / "Join for free"): tidak dibuka.
- Halaman/link yang tidak dibuka: Features, Teams, Keyboard Shortcuts, Students Discount, FAQ, Terms, Privacy, Copyright, link unduh aplikasi/ekstensi, produk Cinder Works House individual, "Design Workshop", "Cinder Works House MCP", "Create your site".
- Kontrol yang tidak diklik: tombol "Show another save" hero, jawaban accordion FAQ, "Sound on", "Filter" Cinder Works House, dot carousel blog, tombol tutup kartu "Get the app", tombol tutup toast Marketplace.
- Teks terpotong di mana ditandai "[terpotong — tidak tercatat]" di atas.
- Alokasi centang per plan untuk Private saves, Right click save, Dropbox backup, Comments, Figma plugin, API/MCP, dan Design course di tabel perbandingan.
- Isi persis artikel "How it started" di luar heading dan statistik yang dikutip.
- Nama artikel ketiga carousel unggulan Blog.
- Nama item After Effects individual di Cinder Works House (hanya rentang harga yang tercatat).
- Isi detail section Cinder Works House "Figma", "Jitter", "Collections".
- Jabatan 5 reviewer yang kutipannya tidak tercatat (James Casey, Mily McClelland, Michael Lashford, Ray Sison, Manvydas Kūgis).
- Status autoplay/muted/loop dan durasi video produk Marketplace.
