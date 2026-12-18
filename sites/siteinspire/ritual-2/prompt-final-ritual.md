# Prompt Final — Alder Systems 359 (#913, SiteInspire)

Replikakan situs Alder Systems 359 (https://aldersystems359.example) sebagai situs statis 6 halaman: index.html, pricing.html, about.html, blog.html, contact.html, careers.html, plus style.css dan script.js. Judul tab homepage: "Alder Systems 359".

PENTING: homepage di bawah hero TIDAK TERAMATI (pop-up Black Friday + banner privasi menghalangi scroll; viewport macet di hero). Bangun HANYA bagian atas homepage yang teramati. JANGAN buat grid produk homepage, footer lengkap, atau daftar heading homepage.

## Halaman utama (hanya bagian atas yang teramati)
- Top bar: "Black Friday Sale—Get 40% Off Sitewide + Free Gifts." Header: "Menu" kiri, "Alder Systems 359" tengah, "Our Standards" kanan, ikon search, account, bag.
- Hero: heading "Black Friday Sale" (level TIDAK terverifikasi — teks display, bukan H1); copy "Get 40% off sitewide, plus free gifts when you stack your support." Hero image panel (wanita kuning pucat di sofa terang). Catatan: 1 gambar (195 × 235 px) tetap pending di semua screenshot.
- Kartu kanan bawah: "40% Off + Free Exclusive Gift", "Get a free Alder Systems 359 Travel Case when you bundle 3+ items.", "$29 Free", tombol "Shop Sale".
- Pop-up Black Friday: "Black Friday Sale", "40% Off Sitewide", "Plus, get a free gift ($25 value) with any Starter Set. Everything you need to get started, for less." Field "Email Address"; tombol "Sign Up →"; small print "By clicking 'Subscribe', I acknowledge I have read and agree to the Terms and Privacy Policy, including to receive marketing emails from Alder Systems 359."; tombol tutup "×" (tidak digunakan).
- Banner privasi: H2 "We Value Your Privacy"; teks persis "Alder Systems 359 and third party partners use cookies, pixels, and similar tracking technologies on this website to make the site work as you expect it to and for business purposes, including heatmapping, analytics and performance, and to personalize content and advertising, including for targeted ads. To opt out of certain cookies, click "Manage Cookies" and click "Save My Choices" to save your preferences."; tautan "Read more in our Privacy Policy"; tombol "Accept All" dan "Manage Cookies"; tutup "×". Muncul saat load pertama dan lagi setelah reload.
- Harga yang terlihat: "40% Off Sitewide", free gift "($25 value)", Travel Case "$29 Free". Tidak ada harga produk yang terlihat di atas homepage. Harga katalog TIDAK dibangun sebagai kartu produk (lihat §12).

## Sub-halaman
- /pricing (pricing.html): 404 live. Heading "The formula for this page didn't quite meet our standards, but here are some other places to explore:" (level TIDAK terverifikasi — teks display). 24 tautan kategori/tempat. Area krem besar kosong di atas (ilustrasi belum render); 4 gambar pending. Banner privasi muncul kembali. 0 video, 0 iframe.
- /about (about.html): 404 live, SAMA seperti /pricing. Gambar sudah load (gambar kehamilan, wanita memegang kapsul); 1 gambar pending. Banner privasi muncul kembali. 0 video, 0 iframe.
- /blog → /articles (blog.html): 404 live, SAMA seperti /pricing dan /about. Strip footer "Get 25% off your first order…" sebagian terlihat. 1 gambar pending. Banner privasi muncul kembali. 0 video, 0 iframe.
- /contact → aldersystems359.example (contact.html): help centre live. Heading "You've Got Questions. We Love Questions." (level TIDAK terverifikasi — teks display). Field "Search for articles...". 20 kategori dengan jumlah artikel. Footer: "Terms of Service", "Privacy Policy". Tidak ada cookie banner. 0 video, 0 iframe.
- /careers → /pages/careers (careers.html): heading "Calling all skeptics, risk takers, science nerds, to-do list checkers" (level TIDAK terverifikasi — teks display). Foto dua wanita di luar ruangan, salah satunya memegang mug. Intro diringkas (sebagian tertutup banner privasi). Tidak ada lowongan yang terlihat di tampilan atas. Banner privasi muncul kembali. 0 video, 0 iframe.

## Aturan build
- 0 elemen <video>, 0 elemen <img>, 0 inline <script> — video dan gambar sebagai panel berlabel; script eksternal saja.
- Harga memakai "$" apa adanya; TIDAK ADA token "USD" di HTML/CSS/JS. Literal "USD" mentah "(a $29 USD value)" / "(a $54 USD value)" dicatat di §12, bukan di build.
- JANGAN pernah membuat <h1> di halaman yang tidak ada H1 live-nya — Alder Systems 359 TIDAK ADA H1 di halaman mana pun (semua 0).
- JANGAN invent testimonial, produk, harga, atau teks apa pun yang tidak ada di laporan.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://aldersystems359.example — dicek terminal 28 Nov 2026, homepage 543.725 byte, CSS 3 file, total 428.023 karakter.
- CSS: index.DNBE0l4G.min.css (366.239 byte), vendor.Drrt2W8t.min.css (48.041 byte), compiled_assets/styles.css (13.750 byte).
- Font: var(--font-family-primary, "CircularXX"); var(--font-family-secondary, "Dutch801 Rm BT"), serif.
- Durasi & easing terukur di CSS: transition "opacity .4s cubic-bezier(.33,1,.68,1), transform .4s cubic-bezier(.33,1,.68,1)"; "transition-duration: .15s, .5s, .2s, 75ms, 50ms, .3s"; animasi: product-sticky-atc-row-enter .4s cubic-bezier(.33,1,.68,1) both, product-sticky-atc-text-slide .4s cubic-bezier(.33,1,.68,1) both, fadeAndPopRoot .5s ease-in-out forwards, animation-starburst 30s infinite, animation-starburst-2 20s infinite, product-cta-tooltip-pulse 2s ease-out infinite, marquee var(--animate-marquee), pulse var(--animate-pulse), spin var(--animate-spin). Easing tersering: ease (30x), ease-in-out (10x), cubic-bezier(.33,1,.68,1) (6x), ease-out (5x), cubic-bezier(.4,0,.2,1) (5x).
- Breakpoint: min-width 64rem (158x), 48rem, 1024px, 768px, 40rem, 80rem; prefers-reduced-motion: reduce ada (5 aturan).
- Hitungan mentah homepage: 8 <video>, 76 <img>, 1 <h1>, 0 <iframe>. Literal "USD" 15x di HTML mentah (3x di luar script/style: atribut data-currency="USD" + copy "(a $29 USD value)" dan "(a $54 USD value)").
- Mentah-vs-browser (menunggu Moy): 8 <video> mentah vs 0 video browser; 76 <img> mentah vs gambar browser; 0 <iframe> mentah = 0 iframe browser; 1 <h1> mentah vs H1 homepage TIDAK TERVERIFIKASI visual.

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
| 1 | Pop-up + banner privasi muncul saat load (dan setelah reload) | tidak tercatat (kemunculan tanpa durasi terukur; teramati) | tidak tercatat | Terverifikasi |
| 2 | Scroll homepage terkunci oleh pop-up | scroll terkunci oleh pop-up (teramati) | tidak tercatat | Terverifikasi |
| 3 | 8 <video> di HTML mentah vs 0 video browser | 8 <video> di HTML mentah | tidak tercatat | Terverifikasi |
| 4 | 0 <iframe> di HTML mentah vs 0 iframe browser | 0 <iframe> di HTML mentah | tidak tercatat | Terverifikasi |
| 5 | 1 gambar pending di semua screenshot homepage (195 × 235) | 1 gambar (195×235) pending di semua screenshot homepage (teramati) | tidak tercatat | Terverifikasi |
| 6 | 4 gambar pending di /pricing | tidak tercatat (4 gambar pending, teramati) | tidak tercatat | Terverifikasi |
| 7 | Banner privasi muncul kembali di 4 halaman | tidak tercatat (hanya kemunculan; teramati) | tidak tercatat | Terverifikasi |
| 8 | Animasi CSS starburst / fadeAndPopRoot / tooltip-pulse | 0.5 detik (fadeAndPopRoot) / 2 detik (tooltip pulse) / 20–30 detik (starburst), terukur di CSS | ease-in-out / ease-out (terukur di CSS) | Terverifikasi |
| 9 | Transition CSS .4s cubic-bezier(.33,1,.68,1) | 0.4 detik (terukur di CSS) | cubic-bezier(.33,1,.68,1) (terukur di CSS) | Terverifikasi |
| 10 | Animasi marquee var(--animate-marquee) | animasi marquee (var --animate-marquee; durasi tidak tercatat di CSS) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 8/20.
