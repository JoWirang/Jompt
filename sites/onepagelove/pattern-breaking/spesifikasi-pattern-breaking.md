# Spesifikasi — Vespera 70 (batch 210, #1047)

Situs: https://vespera70.example — laporan tahunan long-form tentang deceptive design di fast fashion (OnePageLove).
Sumber: laporan inspeksi visual batch 210 (`inspeksi-visual-batch210-2026-11-29.md`, bagian #1047).

## §1 Ringkasan
Situs advokasi/storytelling satu halaman panjang (bukan toko): hero hitam, seksi THE BASICS, ATTENTION DEFICIT, tumpukan pakaian Atacama, statistik 4x/95%/70%, DECEPTIVE Vespera 70 CHARACTERISTICS (kartu cookie-consent ilustratif), LOOKING AHEAD, PROGRESS IS BEING MADE, WHAT CAN BE DONE, footer Driftime. Semua 5 sub-halaman adalah 404 (screenshot putih kosong + badge "Built with Webstudio"; "404 / PAGE NOT FOUND" listing-only). Semua heading di listing level 1 (34 H1 di homepage). 1 embedded video di listing homepage (tidak terlihat). Sticky bottom nav "RESOURCES / Vespera 70 / ABOUT". Tanpa produk/harga/testimoni/kontak.

## §2 Struktur halaman
- `index.html` — homepage lengkap (34 H1, semua level 1 sesuai listing).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — 404 yang sama: TANPA H1; teks biasa "404" / "PAGE NOT FOUND" (listing-only) + panel catatan + badge "Built with Webstudio" + sticky bottom nav.
- Judul tab: homepage "Vespera 70 - Fast Fashion's Dirty Tricks"; sub-halaman "Page not found".
- Environment 1 Cloudflare-blocked ("Just a moment..." / "Performing security verification", Ray ID a61d99052b5b5fdc) — homepage tidak pernah tercapai di rute itu; observasi dari Environment 2.

## §3 Homepage — top dan hero
- Atas halaman: seluruhnya HITAM di screenshot saat load, setelah scroll pertama, dan setelah reload — SEEN; 0 HTML image ter-decode saat itu (listing). Hero baru terlihat setelah scroll kedua: tangan memegang HP — SEEN — dengan teks ungu besar "PATTERNS" + label pendek di sekitarnya. Dibangun sebagai area gelap dengan konten hero.
- H1 "Vespera 70" — listing-only di atas (kata yang sama SEEN besar dalam outline type bertitik di footer).
- H1 "THE BASICS", "Patterns that pressure you to buy more", "FAST FASHION'S DIRTY TRICKS" — listing-only.
- H1 "PATTERNS" — SEEN.
- 1 embedded video di listing homepage (tidak teridentifikasi secara visual; atas hitam konsisten dengan hero video/canvas, tapi tidak terkonfirmasi) — dibangun sebagai panel berlabel, bukan elemen video.

## §4 Homepage — perhatian, statistik, Atacama
- H1 "ATTENTION DEFICIT" — SEEN; paragraf diringkas (orang suka tawaran murah, sibuk, menghargai perhatian; ultra-fast fashion menemui mereka di HP larut malam dengan sensasi menemukan sesuatu yang baru).
- H1 "Over the past 20 years the amount of clothes we throw away globally has doubled" — SEEN.
- H1 "This equals the emissions from 55.6M homes." — listing-only.
- H1 "As consumers scroll, more trucks arrive" — listing-only; truck counter naik saat scroll: 42 SEEN, lalu 65 SEEN, lalu 143, 231 dan 302 di listing.
- H1 "Fast fashion normalised cheap, disposable clothing; ultra-fast fashion leverages consumer data to predict both consumer behavior and microtrends, selling increasingly high volumes." — SEEN.
- H1 "THE CLOTHES PILE THAT CAN BE SEEN FROM SPACE, IN ATACAMA, CHILE. VIA SKYFI" — SEEN; paragraf diringkas (tumpukan pakaian terlihat di gurun); label "BURNED JAN 2022", "BURNED MARCH 2022", "BURNED / MOVED APR-MARCH 2022" (gambar satelit berubah antar tampilan).
- H1 "Behind every "limited stock" notification and personalised recommendation lies sophisticated tech that has little to do with fashion and everything to do with behavioural prediction." — SEEN; floating discount pills di atas paragraf: "Discount ends soon!", "Buy now", "Sign up for offers", "2 for 1*", "Free shipping", "1-click checkout", "Selling fast!!!", "Sale now on*", "Limited stock!!", "Super sale today only", "Free gift at checkout", "Spend more for free shipping", "SUPER SALE TODAY ON", "35% off", "20% off".
- Statistik: H1 "4x" + "People are 2 to 4 times more likely to buy when a discount timer is present"; H1 "95%" + "95% of social media users have followed a brand's page."; H1 "70%" + "70% of teens trust influencer recommendations." — semua SEEN.

## §5 Homepage — pola menipu, ke depan, aksi
- H1 "DECEPTIVE Vespera 70 CHARACTERISTICS" — SEEN; copy pendek: "SCARCITY TACTICS = Higher perceived value"; "SHEEP Social nudges play on our tendency to follow the crowd"; "Timer designed to make you... ANXIOUS"; "Hidden fees*"; "*Cost consumers £22bn each year"; "As of April 2025, fake reviews are banned in the UK".
- H1 "Intentional complexity" — SEEN; "An action designed to be unnecessarily complex and overwhelming to nudge consumers towards a specific action."; "Auto-selecting all cookies or making the option to decline less prominent."
- Kartu cookie-consent ILUSTRATIF (konten halaman, bukan banner pemblokir): "ACCEPT ALL", "ACCEPT ESSENTIAL", toggle Essential / Advertising / Analytical / Other; kartu bergeser/berputar antar tampilan scroll.
- "TRACK ME"; "GIVE ME PRIVACY"; "The bare minimum"; "Track your social media"; "Record your browsing"; "Let us know your locaiton" (ejaan seperti di situs).
- H1 "LOOKING AHEAD" — SEEN; paragraf diringkas (arus berbalik: 2025 tahun pertama mayoritas konsumen bilang ingin perubahan, deceptive design jadi berita utama, regulasi menyusul, brand merespons); H1 "There is still work to be done, but there are encouraging signs from all around the world." — listing-only.
- H1 "PROGRESS IS BEING MADE" — SEEN; "Public habits are shifting as regulation catches up" — SEEN; daftar regulasi: "UK 2025 REGULATING DECEPTIVE PATTERNS", "EU 2025 DIGITAL FAIRNESS ACT ADDRESSES DECEPTIVE DESIGN", "FRANCE 2025 BANNED ULTRA-FAST FASHION ADS", "FRANCE 2025 TAX ON ULTRA-FAST FASHION", "USA 2025 NYC PROPOSING FASHION ACCOUNTABILITY ACT", "USA 2025 FTC ISSUING GUIDANCE ON DECEPTIVE DESIGN", "INDIA 2025 REGULATING DECEPTIVE PATTERNS", "BRAZIL 2023 DATA PROTECTION LAW ADDRESSES 'DARK PATTERNS'", "AUSTRALIA 2025 PUSH TO BAN INFLUENCER FAST FASHION MARKETING".
- H1 "21" (listing-only), "77%" (listing-only), "2025" (listing-only), "2027" (SEEN), "44%" (SEEN), "60%" (SEEN); "2027 — EU Digital Fairness Act expected to be published"; "44% of consumers are more likely to shop second-hand"; "60% of consumers say they would consider repairing their clothes".
- H1 "WHAT CAN BE DONE" — SEEN; "Effective solutions combine public knowledge and policy to set a precedent for transparent interfaces that respect user autonomy" — SEEN; "Dive deeper into deceptive design" — SEEN; "Take action to slow down fast fashion" — SEEN.
- "The original website built to expose deceptive patterns"; "2010"; "HARRY BRIGNUL"; "READ THE THESIS"; "LEARN MORE ABOUT DRIFTIME®".

## §6 Homepage — footer dan navigasi
- Footer: paragraf diringkas (Vespera 70 adalah proyek hackathon eksperimental Driftime® memakai visual storytelling, terinspirasi tesis master UX Design anggota tim tentang deceptive design di ultra-fast fashion); "Copyright 2025"; "Made by Driftime®"; tautan "READ THE THESIS" dan "LEARN MORE ABOUT DRIFTIME®"; wordmark "Vespera 70" besar outline bertitik.
- Sticky bottom nav sepanjang scroll: "RESOURCES", "Vespera 70", "ABOUT".
- Tanpa email, alamat, atau telepon di footer/listing.

## §7 Warna dan tipografi (terminal DIBLOKIR)
- Terminal DIBLOKIR: curl homepage HTTP 403 (Cloudflare "Just a moment..."), retry juga 403 — tidak ada file CSS yang bisa diambil; semua nilai di bawah ini BELUM TERAMATI dari terminal.
- Warna (pilihan replica dari observasi browser): hero hitam #000000; aksen ungu "PATTERNS" #7c3aed; pill diskon kuning pucat.
- Font: tidak tercatat (terminal diblokir).

## §8 Animasi — ringkasan
Truck counter naik saat scroll (scroll-driven, tanpa durasi); pill diskon mengambang muncul di atas paragraf; kartu cookie bergeser/berputar antar tampilan; gambar satelit Atacama berganti antar tampilan; hero hitam di load/reload. Tidak ada autoplay video yang teramati; tidak ada durasi yang diukur di browser.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Hero hitam saat load/reload, baru terlihat setelah scroll kedua (delayed render, tanpa durasi) | tidak tercatat (teramati: hero hitam saat load dan reload) | tidak tercatat | BELUM TERAMATI |
| 2 | Truck counter naik saat scroll (42 → 65 → 143 → 231 → 302) | terkait posisi scroll (tanpa durasi tetap) | tidak tercatat | Terverifikasi |
| 3 | Floating discount pills muncul di atas paragraf | tidak tercatat (teramati: pill muncul saat scroll) | tidak tercatat | BELUM TERAMATI |
| 4 | Kartu cookie-consent bergeser/berputar antar tampilan scroll | tidak tercatat (teramati: kartu bergeser/berputar) | tidak tercatat | BELUM TERAMATI |
| 5 | Gambar satelit Atacama berganti antar tampilan (label BURNED berbeda) | tidak tercatat (teramati: gambar berubah antar tampilan) | tidak tercatat | BELUM TERAMATI |
| 6 | 1 embedded video di homepage (listing) | 1 embedded video di listing | 1 embedded video di listing | Terverifikasi |
| 7 | Rentang hitam kosong besar antar seksi saat scroll | tidak tercatat (teramati: rentang hitam kosong antar seksi) | tidak tercatat | BELUM TERAMATI |
| 8 | Sticky bottom nav tetap terlihat saat scroll (fixed) | nav bawah fixed saat scroll (teramati) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 9 | Halaman 404 statis (putih kosong + badge) | tidak tercatat (halaman 404 statis) | tidak tercatat | Terverifikasi |
| 10 | Tidak ada animasi berwaktu lain yang terukur | tidak ada animasi berwaktu lain yang terukur (teramati) | tidak ada animasi berwaktu lain yang terukur (teramati) | Terverifikasi |

§8A counts: V=5, B=5, X=0. Filled: 7/20.

## §9 Media
- Video: 1 embedded di listing homepage; 0 SEEN; 0 iframe di listing.
- Iframe: 0 di listing; 0 SEEN.
- Gambar: tidak ada hitungan `<img>` mentah (terminal diblokir).

## §10 Responsif
Breakpoint tidak terukur (terminal diblokir). Replica memakai 768px untuk H1.

## §11 Catatan teknis
- Terminal DIBLOKIR: homepage curl HTTP 403 (Cloudflare "Just a moment...", 5.524 byte) + retry HTTP 403 (3.288 byte) — STOP, tanpa bypass. Tidak ada file CSS yang bisa diambil; nilai CSS tidak bisa diambil.
- Raw: tidak tersedia (diblokir). Listing: 1 embedded video, 0 iframe di homepage; 0 video/iframe di tiap sub-halaman 404.
- Env 1 observasi browser juga Cloudflare-blocked (Ray ID a61d99052b5b5fdc); observasi berhasil di Env 2.

## §12 Perbedaan dan yang menunggu Moy
- Environment 1 Cloudflare-blocked di browser DAN terminal — observasi dari Env 2.
- Hero hitam saat load/reload — build mengikuti (area gelap).
- "404 / PAGE NOT FOUND" sub-halaman listing-only (tidak terbaca di screenshot) — dibangun sebagai teks biasa + panel catatan, bukan H1.
- Typo situs "locaiton" ditulis apa adanya.
- Truck counter: nilai 42 → 65 → 143 → 231 → 302 (listing/scroll-driven) — dicatat, bukan durasi.
- 1 embedded video hanya dari listing (tidak teridentifikasi visual) — panel berlabel.
