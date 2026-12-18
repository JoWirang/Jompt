# Spesifikasi — Alder Systems 359 (#913, SiteInspire)

- Situs: Alder Systems 359 — https://aldersystems359.example
- Redirect: /blog → /articles (404); /contact → aldersystems359.example (live help centre); /careers → /pages/careers
- Judul tab: homepage "Alder Systems 359"; /pricing, /about, /blog "404 Not Found"; /contact "Home | Alder Systems 359"; /careers "Careers"
- H1 per halaman: homepage 0 (TIDAK TERVERIFIKASI), /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Video per halaman (browser): homepage 0, /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Iframe per halaman (browser): semua 0
- Gambar per halaman (browser): homepage 7 decoded, 1 pending (195 × 235 px di semua screenshot); /pricing 5 decoded, 4 pending; /about 8 decoded, 1 pending; /blog 8 decoded, 1 pending; /contact 6 decoded, 0 pending; /careers 6 decoded, 1 pending

## Inspeksi terminal
- Sumber: https://aldersystems359.example — dicek terminal 28 Nov 2026, homepage 543.725 byte, CSS 3 file, total 428.023 karakter.
- CSS: index.DNBE0l4G.min.css (366.239 byte), vendor.Drrt2W8t.min.css (48.041 byte), compiled_assets/styles.css (13.750 byte).
- Font: var(--font-family-primary, "CircularXX"); var(--font-family-secondary, "Dutch801 Rm BT"), serif.
- Durasi & easing terukur di CSS: transition "opacity .4s cubic-bezier(.33,1,.68,1), transform .4s cubic-bezier(.33,1,.68,1)"; "transition-duration: .15s, .5s, .2s, 75ms, 50ms, .3s"; animasi: product-sticky-atc-row-enter .4s cubic-bezier(.33,1,.68,1) both, product-sticky-atc-text-slide .4s cubic-bezier(.33,1,.68,1) both, fadeAndPopRoot .5s ease-in-out forwards, animation-starburst 30s infinite, animation-starburst-2 20s infinite, product-cta-tooltip-pulse 2s ease-out infinite, marquee var(--animate-marquee), pulse var(--animate-pulse), spin var(--animate-spin). Easing tersering: ease (30x), ease-in-out (10x), cubic-bezier(.33,1,.68,1) (6x), ease-out (5x), cubic-bezier(.4,0,.2,1) (5x).
- Breakpoint: min-width 64rem (158x), 48rem, 1024px, 768px, 40rem, 80rem; prefers-reduced-motion: reduce ada (5 aturan).
- Hitungan mentah homepage: 8 <video>, 76 <img>, 1 <h1>, 0 <iframe>. Literal "USD" 15x di HTML mentah (3x di luar script/style: atribut data-currency="USD" + copy penawaran "(a $29 USD value)" dan "(a $54 USD value)" — lihat §12).
- Mentah-vs-browser (menunggu Moy): 8 <video> mentah vs 0 video browser; 76 <img> mentah vs gambar browser (7 decoded + 1 pending homepage); 0 <iframe> mentah = 0 iframe browser; 1 <h1> mentah vs H1 homepage TIDAK TERVERIFIKASI visual (pop-up menghalangi).

## Halaman utama (index.html) — HANYA BAGIAN ATAS YANG TERAMATI
- Top bar: "Black Friday Sale—Get 40% Off Sitewide + Free Gifts." Header: "Menu" kiri, "Alder Systems 359" tengah, "Our Standards" kanan, ikon search, account, bag.
- Hero: heading "Black Friday Sale" (level TIDAK terverifikasi — dibangun sebagai teks display, bukan H1); copy "Get 40% off sitewide, plus free gifts when you stack your support." Hero image: wanita berbaju kuning pucat berbaring di sofa terang, lukisan abstrak berbingkai emas, dua botol suplemen.
- Kartu kanan bawah: "40% Off + Free Exclusive Gift", "Get a free Alder Systems 359 Travel Case when you bundle 3+ items.", "$29 Free", tombol "Shop Sale".
- Pop-up Black Friday: "Black Friday Sale", "40% Off Sitewide", "Plus, get a free gift ($25 value) with any Starter Set. Everything you need to get started, for less." Field "Email Address"; tombol "Sign Up →"; small print "By clicking 'Subscribe', I acknowledge I have read and agree to the Terms and Privacy Policy, including to receive marketing emails from Alder Systems 359."; tombol tutup "×" (tidak digunakan).
- Banner privasi: H2 "We Value Your Privacy"; teks persis "Alder Systems 359 and third party partners use cookies, pixels, and similar tracking technologies on this website to make the site work as you expect it to and for business purposes, including heatmapping, analytics and performance, and to personalize content and advertising, including for targeted ads. To opt out of certain cookies, click "Manage Cookies" and click "Save My Choices" to save your preferences."; tautan "Read more in our Privacy Policy"; tombol "Accept All" dan "Manage Cookies"; tutup "×". Muncul saat load pertama dan lagi setelah reload; tidak pernah didismiss.
- BATAS OBSERVASI (penting): homepage di bawah hero TIDAK TERAMATI — pop-up dan banner privasi menghalangi scroll; viewport macet di hero meski 6 percobaan scroll ~0,7 layar dan 2x PageDown. Daftar heading homepage, grid produk, testimonial, dan footer TIDAK TERAMATI dan TIDAK dibangun.
- Harga yang terlihat: "40% Off Sitewide", free gift "($25 value)", Travel Case "$29 Free". Tidak ada harga produk yang terlihat di atas homepage.

## Sub-halaman
- /pricing (pricing.html): 404 live. Heading "The formula for this page didn't quite meet our standards, but here are some other places to explore:" (level TIDAK terverifikasi — teks display). Tautan: "Pregnancy", "Daily Health", "Gut Health", "Stress Relief", "Sleep", "Skin Health", "Protein", "Omega-3", "Creatine Greens", "Fertility Support", "Iron", "Magnesium+", "Hair", "Energy", "Bundle & Save", "Take the Quiz", "Our Standards", "Alder Systems 359 Science", "Made Traceable™", "The Alder Systems 359 Journal", "Community", "About Us", "Careers". Area krem besar di atas yang kosong (ilustrasi belum render); 4 gambar pending. Banner privasi muncul kembali. 0 video, 0 iframe.
- /about (about.html): 404 live, SAMA seperti /pricing (heading + daftar tautan sama). Gambar sudah load (gambar kehamilan, wanita memegang kapsul); 1 gambar pending. Banner privasi muncul kembali. 0 video, 0 iframe.
- /blog → /articles (blog.html): 404 live, SAMA seperti /pricing dan /about. Strip footer "Get 25% off your first order…" sebagian terlihat di bawah. 1 gambar pending. Banner privasi muncul kembali. 0 video, 0 iframe.
- /contact → aldersystems359.example (contact.html): help centre live. Heading "You've Got Questions. We Love Questions." (level TIDAK terverifikasi — teks display). Field "Search for articles...". Kategori + jumlah artikel: "Account Support" 46, "Our Philosophy" 4, "Made Traceable" 25, "Multivitamin" 42, "Pregnancy" 13, "Natalbiotic" 16, "Natal Choline" 8, "Fertility Support" 9, "Stress Relief" 14, "Omega-3" 7, "Synbiotic+" 16, "HyaCera" 11, "Sleep BioSeries Melatonin" 10, "Protein" 14, "Chocolate Protein" 5, "Magnesium+" 7, "Iron" 9, "Perimenopause Health" 9, "Creatine Greens" 13, "International" 4. Footer: "Terms of Service", "Privacy Policy". Tidak ada cookie banner. 0 video, 0 iframe.
- /careers → /pages/careers (careers.html): heading "Calling all skeptics, risk takers, science nerds, to-do list checkers" (level TIDAK terverifikasi — teks display). Foto dua wanita di luar ruangan, salah satunya memegang mug. Intro diringkas (sebagian tertutup banner privasi): pendiri mencari merek vitamin yang dipercaya, merakit tim ilmiah; skeptisisme dan tekad membentuk cara kerja Alder Systems 359. Tidak ada lowongan yang terlihat di tampilan atas. Banner privasi muncul kembali. 0 video, 0 iframe.
- Kontak footer: TIDAK ADA email/alamat/telepon yang terlihat (footer penuh tidak tercapai karena scroll homepage terhalang).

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

## §12 Catatan / perbedaan mentah-vs-browser
- Mentah-vs-browser (menunggu Moy): 8 <video> mentah vs 0 video browser; 76 <img> mentah vs gambar browser; 0 <iframe> mentah = 0 iframe browser; 1 <h1> mentah vs H1 homepage TIDAK TERVERIFIKASI visual.
- Harga katalog (BUKAN pengamatan visual — dari katalog toko, tidak terverifikasi visual, TIDAK dibangun sebagai kartu produk): Women's Multivitamin 18+ $37.50; Prenatal Multivitamin $44.32; Women's Multivitamin 50+ $44.32; Men's Multivitamin 18+ $37.50; Postnatal Multivitamin $44.32; Synbiotic+ $61.36; HyaCera™ $61.36; Omega-3 DHA & EPA $37.50; Daily Shake $50.00; Sleep $28.41; Iron $25.00; Natal Choline $32.95; Magnesium+ $56.82; Creatine Greens $65.91; Fertility Support $112.50. Semua dolar; tidak ada harga sale di katalog.
- Literal "USD" di copy mentah: "(a $29 USD value)" dan "(a $54 USD value)" (teks penawaran travel case / water bottle) — di build ditulis deskriptif "US dollar" bila muncul; kartu homepage dibangun "$29 Free" sesuai laporan visual. Literal "USD" dicatat di sini dan di laporan beda, bukan di build.
- Homepage di bawah hero TIDAK TERAMATI — grid produk, testimonial, footer tidak dibangun; situs ini kandidat penggantian wholesale bila observasi penuh berhasil.
- Tidak ada nama testimonial yang terlihat — tidak ada testimonial yang dibangun.
- Banner privasi muncul di homepage, /pricing, /about, /blog, /careers; TIDAK ADA di help centre /contact.

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 8/20.
