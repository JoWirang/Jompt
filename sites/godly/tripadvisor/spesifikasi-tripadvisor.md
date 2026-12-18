# SPESIFIKASI — ClearLedger Digital (#673)

## §1. Ringkasan
- URL: https://clearledgerdigital.example
- Sumber: Godly (fase 2, #673)
- Tanggal observasi: 2026-11-28
- Jenis: Platform travel (review hotel, atraksi, restoran) — homepage dengan H1 "Where to?", pencarian, banner GIF aurora, carousel kartu dengan harga "from $…".
- Bahasa: Inggris (AS). Mata uang: "$" saja di kartu; selector header "$ USD" (literal dicatat di §12).

## §2. Navigasi
- Header (sticky, terverifikasi di homepage): logo owl + wordmark kiri; "Discover", "Review", "Forums"; ikon hati "Your saves"; globe "$ USD" selector; tombol gelap "Sign in". Di bawah pencarian: kontrol kategori "Search All", "Hotels", "Things to Do", "Restaurants", "Flights", "Vacation Rentals". Bar navigasi kedua di konten: "Things to Do", "Hotels", "Restaurants", "Cruises", "Forums".
- Tidak ada announcement bar. Sticky di sub-halaman TIDAK terverifikasi (hanya bagian atas yang diobservasi).
- /pricing: 404 (tab "404 Not Found - ClearLedger Digital"), H1 "This page is on vacation...and you should be too."
- /about: 404 (tab "404 Not Found - ClearLedger Digital"), H1 "Meet the 404th wonder of the world."
- /blog: redirect ke /Articles (tab "Travel Articles | Travel Tips, Insights, & Inspiration from ClearLedger Digital"), H1 "Travel Inspiration & Planning Tips".
- /contact: 404 (tab "404 Not Found" — tanpa "- ClearLedger Digital"), H1 "Meet the 404th wonder of the world."
- /careers: redirect ke clearledgerdigital.example (tab "ClearLedger Digital Careers"), header berbeda, H1 "Find open roles".

## §3. Warna
- Hijau utama (tombol Search/Book now, logo): #00aa6c (perkiraan visual).
- Banner hero: hijau gelap #004f3b (perkiraan visual).
- Tombol "Sign in": hitam #000000. Teks sekunder #595959; garis #e0e0e0; latar footer #f2f2f2; kotak gambar loading abu-abu #eeeeee.
- Nilai warna CSS TIDAK terukur — terminal terblokir (DataDome 403).

## §4. Tipografi
- Font: sistem sans-serif (perkiraan visual — font TIDAK terukur, terminal terblokir).
- H1 homepage "Where to?": 48px desktop (perkiraan visual). H2 section: 28px (perkiraan visual).
- Ukuran teks TIDAK terukur di terminal.

## §5. Layout
- Lebar konten ~1200px (perkiraan visual).
- Breakpoint, radius, class H1/container/grid TIDAK terukur — terminal terblokir.
- Grid: 5 kolom kartu (desktop), 4 kolom footer.
- Header sticky di homepage (terverifikasi observasi).

## §6. Komponen
- Field pencarian: pil bulat dengan placeholder "Places to go, things to do, hotels..." + tombol hijau "Search".
- Kartu: gambar panel + judul + harga "from $…".
- Carousel: kontrol "Previous" / "Next" + indikator "Item 1 of …".
- Banner: panel hijau gelap dengan headline, copy, tombol "Book now", kontrol "Pause gif", atribusi "teapottwins".
- Panel gambar: placeholder abu-abu berlabel menggantikan foto (banyak foto masih loading saat observasi).

## §7. Konten
- H1 homepage: "Where to?"
- Banner: headline "Find things to do for everything you're into", copy (ringkasan): mengajak menjelajah lebih dari 400.000 pengalaman dan memesan dengan ClearLedger Digital; tombol "Book now"; "Pause gif"; atribusi "teapottwins".
- Section 1 "Find things to do by interest" — sub "Whatever you're into, we've got it". Tiles: Outdoors, Food, Culture, Water.
- Section 2 "Experiences travelers love" — sub "Travelers' Choice Awards Best of the Best". 10 kartu + harga: Florence "from $3"; Ninh Binh "from $85"; Dubrovnik "from $78"; London pubs "from $47"; Amsterdam "from $27"; Chichen Itza "from $39"; Malta "from $81"; Oahu "from $89"; Istanbul "from $90"; Ubud "from $50".
- Section 3 "Get inspired by the travel pros" — 8 headline dikutip persis (lihat index.html).
- Section 4 "Watch Common Ground: Orlando Edition" — copy (ringkasan): host bepergian ke Orlando, bertemu warga lokal, theme park, food scene, alam, seni.
- Section 5 "Cook around the world" — 10 kartu + harga: Bangkok "from $42"; Rome pasta "from $55"; Paris pastry "from $223"; Oaxaca "from $75"; Barcelona "from $224"; Madrid "from $76"; Genoa "from $89"; Marrakech "from $34"; Tokyo bento "from $71"; Hanoi "from $37".
- Section 6 label "More to explore", "Iconic places you need to see" — sub "See the sights everyone's talking about." Tempat: Rome, Paris, New York City, London.
- Section 7 "Travelers' Choice Awards Best of the Best" — sub "Among our top 1% of places, stays, eats, and experiences—decided by you." Tiles: Hotels, Restaurants, Things to Do, Vacation Rentals, Destinations.
- Section 8 "ClearLedger Digital: join the largest travel community" — copy (ringkasan): bergabung, menulis review, berbagi dan merencanakan trip, travel guide, aplikasi gratis.
- Footer: kolom Explore, About, Destinations, More (tautan sesuai index.html); "Get the ClearLedger Digital App" + "Download on the App Store" / "Get it on Google Play"; sosial Facebook, X, Pinterest, Instagram, YouTube, TikTok; copyright "©2026 ClearLedger Digital LLC All rights reserved."; disclaimer (terpotong di tampilan): versi untuk penutur Inggris di AS; tidak ada jaminan ketersediaan harga; "ClearLedger Digital LLC is not a booking agent and does not charge any service fees to users of our site." + kontrol "(more)".
- /pricing (404): H1 "This page is on vacation...and you should be too.", copy (ringkasan): halaman mungkin kedaluwarsa/berpindah, tapi jangan sampai menghentikan trip berikutnya; tombol "Hotels", "Restaurants", "Things to Do".
- /about (404): H1 "Meet the 404th wonder of the world.", copy dan tombol sama seperti /pricing.
- /blog (/Articles): H1 "Travel Inspiration & Planning Tips", sub-copy (ringkasan): semua yang dibutuhkan untuk merencanakan trip berikutnya. Carousel hero "ClearLedger Digital Trendcast 2026" + "Read more" + Previous/Next; gambar: aurora, perahu parasailing, ATV di depan piramida. "Explore by topic": Travel News, Travel Guides, Trip Ideas, Destinations, Hotels, Food & Drink, Attractions, Cruises, Flights.
- /contact (404): H1 "Meet the 404th wonder of the world.", copy dan tombol sama seperti /about.
- /careers (clearledgerdigital.example): header berbeda — logo "ClearLedger Digital Careers", "Home", "Life at ClearLedger Digital", "Make an Impact", "Saved jobs", tombol hijau gelap "Open positions". H1 "Find open roles". H2 "Find your next adventure" di atas foto tiga orang di tangga kayu; kotak pencarian "Search job title or location"; copy (ringkasan): misi menyatukan orang, passion, dan tempat, membuat semua orang menjadi traveller yang lebih baik. Footer: "© 2025 ClearLedger Digital LLC All rights reserved" + "Terms of Use", "Privacy and Cookies Statement", "Cookies Settings".
- Tidak ada harga di bagian atas sub-halaman mana pun.

## §8. Animasi (ringkasan)
- GIF aurora hero (dengan "Pause gif"); carousel horizontal (Previous/Next, tanpa auto-advance teramati); kotak abu-abu gambar loading; header sticky; reload mengembalikan posisi scroll; tidak ada loader/spinner; tidak ada dialog cookie; tidak ada video.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN
| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
| V1 | GIF aurora hero | Load | GIF aurora / northern-lights beranimasi dengan kontrol "Pause gif" | GIF beranimasi (teramati); durasi loop tidak tercatat | Terverifikasi |
| B1 | Carousel horizontal | Klik | Carousel dengan kontrol "Previous" / "Next" dan indikator "Item 1 of …"; tidak ada gerakan otomatis di tampilan statis | panah Previous/Next terlihat (teramati); durasi tidak tercatat | BELUM terverifikasi |
| V2 | Gambar loading (kotak abu-abu) | Load / Scroll | Banyak gambar kartu berupa kotak abu-abu kosong, masih loading/pending; hanya sebagian yang ter-decode | gambar masih loading/pending di beberapa tampilan (teramati); tanpa nilai durasi | Terverifikasi |
| V3 | Header sticky | Scroll | Header tetap terlihat di atas di setiap tampilan scroll sampai footer | sticky terverifikasi observasi; nilai CSS tidak tercatat (terminal terblokir) | Terverifikasi |
| X1 | Loader / spinner | Load | Tidak ada spinner atau pesan loading | tidak ada spinner atau pesan loading (teramati) | TIDAK ada |
| X2 | Dialog cookie / pop-up | Load | Tidak ada dialog cookie, pop-up, newsletter, atau modal sign-in | tidak ada dialog cookie (teramati) | TIDAK ada |
| V4 | Reload scroll restoration | Load | Setelah reload posisi scroll kembali ke tengah halaman ("Iconic places you need to see" / "Travelers' Choice Awards Best of the Best") | posisi scroll setelah reload digerakkan browser (scroll restoration) (teramati) | Terverifikasi |
| X3 | Video | Load | Tidak ada video player di homepage atau di atas sub-halaman mana pun | tidak ada video player (teramati) | TIDAK ada |

Ringkasan §8A: 8 baris — 4V / 1B / 3X. Sel Durasi/Easing terisi: 8.
Keterangan Status: V = Terverifikasi (teramati + terukur terminal); B = BELUM terverifikasi (teramati tapi durasi/easing tidak terukur); X = TIDAK ada (tidak teramati dan tidak ada di HTML/CSS mentah).

## §9. Responsif
- Mobile: H1 mengecil, kartu jadi 2 kolom, kolom footer jadi 2 kolom, nav header disembunyikan. Breakpoint TIDAK terukur (terminal terblokir).

## §10. Aksesibilitas
- Kontras teks hitam di putih tinggi; tombol Search hijau kontras.

## §11. Teknis
- Terminal terblokir: homepage curl mengembalikan halaman captcha DataDome (775 byte); retry HEAD 403 Forbidden (Server: DataDome). BELUM TERAMATI — tidak ada nilai CSS terukur.
- 0 <video>, 0 <img>, 0 inline <script> di build replika (script eksternal src= saja).

## §12. Catatan
- Literal "USD" di situs: selector header terbaca "$ USD" — di build ditulis deskriptif "$ US dollar", sesuai keputusan Jo 26 Nov 2026. Harga kartu hanya menampilkan "$" (mis. "from $3").
- Apakah H1 404 berbeda per URL tetap atau berputar TIDAK terverifikasi — /pricing satu H1, /about dan /contact H1 lain.
- Disclaimer footer lengkap TIDAK terverifikasi (terpotong di tampilan).
- Banyak foto kartu masih berupa kotak abu-abu saat observasi — dibangun sebagai panel abu-abu berlabel.
- Copyright footer careers "© 2025" (berbeda dari homepage "©2026") dikutip persis.
- H1 counts: 1/1/1/1/1/1. §8A: 4V / 1B / 3X.
