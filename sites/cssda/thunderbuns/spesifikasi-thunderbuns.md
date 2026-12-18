# Spesifikasi — Harbor Craft North (batch 250, #1250)

Situs: https://harborcraftnorth.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://harborcraftnorth.example (tanpa redirect). Judul tab: "Harbor Craft North | Smashburgers Delivered".
- Panel pemblokir: hanya dialog cookie, beranda + setiap sub-halaman. Heading "FANCY A COOKIE?", teks: "We only use what's needed to make the website work. With your consent, we also load our live chat, which places a cookie to remember your conversation, and use Google Analytics to see how the website is used." Juga tautan "Privacy Policy" + tombol "DECLINE" dan "ACCEPT". TIDAK terlihat di screenshot langsung pada pemuatan pertama atau reload, muncul setelah splash pembuka; setelah itu fixed kanan bawah selama scrolling, menutupi apa pun di belakangnya. Tidak ada modal, pop-up, sign-in wall, bot check, atau CAPTCHA.
- Yang tetap menempel saat scrolling: bar ticker atas yang mengulang "ORDER Harbor Craft North ONLINE - ORDER Harbor Craft North ONLINE - …" tetap di atas; dialog cookie fixed kanan bawah. Header utama (logo, bendera bahasa, "ORDER", "MENU") TIDAK tetap terlihat di tengah halaman di screenshot scroll; muncul kembali di atas.
- Home bekerja; reload bekerja (URL/judul tidak berubah, tetapi halaman kembali menampilkan splash pembuka layar penuh terlebih dahulu — pola petir lime di atas video dengan logo "THUNDER BUNS" di tengah, tanpa header/headline/dialog cookie di capture langsung — sebelum menampilkan tampilan atas normal, dialog cookie muncul kembali; tidak ada varian konten/URL/judul setelah reload).
- H1: "BURGERS THAT HIT LIKE LIGHTNING." — level 1, SEEN (sebagian besar terbaca dalam huruf kapital putih di atas video hero; huruf terakhir "LIGHTNING." sebagian tertutup dialog cookie di screenshot atas).
- Semua heading dalam urutan halaman (SEEN = terbaca jelas di screenshot; listing-only = ada di listing halaman tetapi tidak terbaca jelas di screenshot): H1 "BURGERS THAT HIT LIKE LIGHTNING." — SEEN; H2 "WHO ARE WE? WHAT DO WE DO? WHERE ARE WE?" — SEEN; H3 "WINNER THUISBEZORGD.NL AWARD 2025 "BEST NATIONAL CHAIN"" — listing-only; H2 "BEST NATIONAL CHAIN" — SEEN (teks lime besar di hijau gelap); H3 "BIG GROOVE" — listing-only (gambar kartu video terlihat, judul tidak terbaca jelas); H3 "GTA VI" — listing-only; H3 "DELIVERY GRANNY" — listing-only; H3 "VAN BARNEVELD" — listing-only (kartu juga sebagian tertutup dialog cookie); H2 "WHAT'S ON THE TABLE?" — SEEN (teks hijau gelap besar di lime); H3 "THE BACON BUN", "THE TRUFFLE BUN", "THE THUNDER BUN", "THE CLASSIC BUN" — SEEN; H2 "WHERE DO WE DELIVER?" — SEEN; H2 "FOLLOW US" — SEEN; H2 "OR OPEN YOUR OWN Harbor Craft North" — SEEN (ujung kanan sebagian tertutup dialog cookie); H2 "FANCY A COOKIE?" — SEEN (heading dialog cookie).
- Sub-copy, DIRINGKAS: copy "WHO ARE WE?" menyajikan Harbor Craft North sebagai smashburger — pilihan daging sapi, ayam, veggie yang di-smash, roti kentang, kentang goreng, saus — dipesan online untuk delivery; klaim lebih dari 1.000.000 smashburger dipesan dan delivery di 30 kota, diikuti daftar panjang tombol kota Belanda (Aachen sampai Zwolle di listing) dan tautan "ORDER ONLINE"; seksi penghargaan tentang kemenangan Thuisbezorgd.nl Award 2025 untuk "BEST NATIONAL CHAIN"; seksi franchise berjudul "OR OPEN YOUR OWN Harbor Craft North" dengan tautan "LEARN MORE".
- Produk: "THE BACON BUN", "THE TRUFFLE BUN", "THE THUNDER BUN", "THE CLASSIC BUN"; TANPA harga untuk apa pun di beranda, screenshot, atau listing. Area menu berlabel "Testimonial slider" di listing, tetapi konten terlihatnya adalah item menu — TIDAK dibangun konten testimoni.
- NAMA testimoni saja: tidak ada nama testimoni; empat kartu penghargaan adalah judul video ("BIG GROOVE", "GTA VI", "DELIVERY GRANNY", "VAN BARNEVELD"), bukan nama orang.
- Detail kontak footer, string persis: TANPA pos/tel/email; tautan Instagram, Facebook, TikTok, "ALL RIGHTS RESERVED TO Harbor Craft North™", "Privacy Policy", "Cookie settings", "CREDITS".
- Jumlah video/iframe dari listing: 0 elemen berlabel eksplisit video/iframe (listing berisi tautan, tombol, heading, gambar, dialog cookie); secara visual, hero dan empat kartu penghargaan berperilaku seperti video yang diputar — frame berubah antar capture, kartu penghargaan punya kontrol "Sound" di listing.
- Gerakan/animasi: splash pembuka memudar/menampilkan halaman di setiap pemuatan; video hero berubah frame antar capture; ticker berulang di atas; kartu penghargaan menampilkan still video yang berbeda; tidak ada durasi yang diukur/diestimasi.
- Kegagalan pemuatan: tidak ada yang teramati di beranda; pemeriksaan gambar hanya decoded (0 pending, 0 tidak tersedia); dialog cookie terus-menerus menutupi konten sisi kanan (akhir H1, kartu penghargaan/menu keempat, sebagian heading franchise, sebagian footer).

## §2 Struktur halaman
- `index.html` — beranda (splash pembuka + ticker fixed + header + hero video layar penuh hijau gelap + H1 "BURGERS THAT HIT LIKE LIGHTNING." + H2 "WHO ARE WE? WHAT DO WE DO? WHERE ARE WE?" + seksi penghargaan (H2 "BEST NATIONAL CHAIN" + 4 kartu video) + H2 "WHAT'S ON THE TABLE?" (4 menu) + H2 "WHERE DO WE DELIVER?" + H2 "FOLLOW US" + H2 "OR OPEN YOUR OWN Harbor Craft North" + footer + dialog cookie fixed; 0 video/iframe berlabel di listing).
- `pricing.html` — 404 identik (H1 "WELL, DAMN, PAGE NOT FOUND" + tombol pink "BACK TO HOME" + foto burger besar dengan "4" lime besar; nav "OUR STORY", "OUR MENU", "ORDER ONLINE", "WORK WITH US", "YOUR OWN BUNS", "FAQ & REVIEWS", "CONTACT").
- `about.html` — 404 identik (H1 "WELL, DAMN, PAGE NOT FOUND").
- `blog.html` — 404 identik (H1 "WELL, DAMN, PAGE NOT FOUND").
- `contact.html` — 404 identik (H1 "WELL, DAMN, PAGE NOT FOUND").
- `careers.html` — 404 identik (H1 "WELL, DAMN, PAGE NOT FOUND").
- `style.css` — gaya (ticker fixed; header fixed; dialog cookie fixed).
- `script.js` — catatan (tombol dialog cookie).

## §3 Homepage
- Atas seperti SEEN: pemuatan pertama dan reload menampilkan splash pola petir lime dengan logo "THUNDER BUNS" di tengah; setelah hilang, atas menampilkan ticker, header (logo Harbor Craft North di oval putih, tombol bahasa Union Jack, pill "ORDER", pill lime "MENU"), hero video layar penuh di atas latar hijau gelap.
- Hero: frame berubah antar capture (tangan memegang kotak Harbor Craft North hijau; wanita makan burger di mobil; wanita berpakaian gym maroon duduk bersila dengan tumbler pink).
- H1: "BURGERS THAT HIT LIKE LIGHTNING." — SEEN.
- Heading dalam urutan halaman: lihat daftar lengkap di §1.
- Sub-copy: lihat ringkasan di §1 (smashburger; 1.000.000+ dipesan; 30 kota; daftar kota Aachen–Zwolle; penghargaan Thuisbezorgd.nl 2025; franchise).
- Produk: 4 menu, TANPA harga. Tidak ada testimoni.
- Footer: lihat §1 (TANPA pos/tel/email; Instagram/Facebook/TikTok; "ALL RIGHTS RESERVED TO Harbor Craft North™"; "Privacy Policy"; "Cookie settings"; "CREDITS").
- Varian setelah reload: tidak ada (splash muncul kembali).

## §4 Sub-halaman
- /pricing, /about, /blog, /contact, /careers: kelimanya identik di atas — halaman 404, bukan konten yang diminta; masing-masing menampilkan ticker, header/nav yang sama ("OUR STORY", "OUR MENU", "ORDER ONLINE", "WORK WITH US", "YOUR OWN BUNS", "FAQ & REVIEWS", "CONTACT", plus Instagram, Facebook, TikTok), H1 "WELL, DAMN, PAGE NOT FOUND" (SEEN, huruf kapital putih besar), tombol pink "BACK TO HOME", foto burger besar dengan "4" lime besar (sisa "404" di bawah lipatan / di balik dialog cookie di tampilan atas), dialog "FANCY A COOKIE?" yang sama; tidak ada fakta pricing/about/blog/contact/careers di atas halaman mana pun; screenshot langsung setelah setiap entri URL langsung hanya menampilkan splash/logo lime, seperti beranda, sebelum atas 404 menjadi terlihat.

## §5 Media dan animasi — ringkasan
- Video: 0 berlabel di listing; 0 di HTML mentah (hero video di-load JS — tidak ada `<video>`/mp4 di HTML mentah). Iframe: 0 di listing; 0 di HTML mentah. Gambar: 16 `<img>` di HTML mentah.
- Gerakan: splash pembuka memudar/menampilkan halaman di setiap pemuatan; hero video berubah frame antar capture; ticker berulang di atas; kartu penghargaan menampilkan still video yang berbeda; tidak ada durasi yang diukur/diestimasi.
- Loading: tidak ada kegagalan yang teramati di beranda; dialog cookie menutupi konten sisi kanan secara persisten.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: Satoshi, Anton, Bowlby One, Haffer, Haffer Mono.
- Warna: token warna spesifik tidak dicatat dari CSS inline (176.681 karakter).
- Elemen utama: header `header{position:fixed;top:0;left:0;z-index:1030;pointer-events:none}` — FIXED di CSS mentah (browser mengamati header utama tidak terlihat di tengah scroll, ticker tetap di atas — §12); ticker marquee-advanced digerakkan JS (tanpa animasi CSS; teks "ORDER Harbor Craft North ONLINE" TIDAK ada di HTML mentah); dialog cookie "FANCY A COOKIE?" TIDAK ada di HTML mentah (di-render JS, vanilla-cookieconsent #cc-main); hero video: tidak ada `<video>`/mp4 di HTML mentah — di-load JS.

## §7 Animasi — ringkasan
- Animasi terukur (CSS inline): chat-facade-in .35s cubic-bezier(.34,1.56,.64,1) backwards; chat-facade-wait 1s ease-in-out infinite alternate; chat-icon-in .25s 50ms cubic-bezier(.33,1,.68,1) both; chat-icon-out .25s cubic-bezier(.33,1,.68,1) both; checkbox-jump .4s cubic-bezier(.35,1.5,.6,1); form-error-in .35s cubic-bezier(.625,.05,0,1); form-error-out .25s ease forwards; store-locator-marker-float .8s ease-in-out .4s infinite alternate (+ varian shadow); store-locator-pin .8s ease-in-out infinite alternate (+ shadow); store-locator-shimmer 1.6s ease-in-out infinite.
- Transisi tersering: cubic-bezier(.625,.05,0,1) ×26, cubic-bezier(.33,1,.68,1) ×18.
- prefers-reduced-motion: ADA (11 penyebutan di CSS).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Ticker atas mengulang "ORDER Harbor Craft North ONLINE" tetap di atas (teramati, tanpa aturan CSS) | tidak tercatat (tetap di atas saat scroll — teramati langsung, aturan position ticker tidak teridentifikasi di CSS) | tidak tercatat | Belum terverifikasi |
| 2 | Header fixed (position:fixed di CSS) tetapi tidak terlihat di tengah scroll (teramati) | tidak berlaku (position:fixed, terverifikasi di CSS — tetapi tidak terlihat di tengah scroll, teramati langsung) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 3 | Splash pembuka (pola petir lime + logo) memudar/menampilkan halaman di setiap pemuatan | tidak tercatat (splash menghilang — durasi tidak tercatat) | tidak tercatat | Belum terverifikasi |
| 4 | Hero video layar penuh (frame berubah antar capture) | tidak tercatat (frame berubah antar capture — durasi tidak tercatat) | tidak tercatat | Belum terverifikasi |
| 5 | Animasi chat-facade-in .35s | 0,35 detik (animation:chat-facade-in .35s cubic-bezier(.34,1.56,.64,1) backwards, terverifikasi di CSS) | cubic-bezier(.34,1.56,.64,1) | Terverifikasi |
| 6 | Animasi store-locator-shimmer 1.6s infinite | 1,6 detik (animation:store-locator-shimmer 1.6s ease-in-out infinite, terverifikasi di CSS) | ease-in-out | Terverifikasi |
| 7 | Animasi chat-facade-wait 1s infinite alternate | 1 detik (animation:chat-facade-wait 1s ease-in-out infinite alternate, terverifikasi di CSS) | ease-in-out | Terverifikasi |
| 8 | Animasi form-error-in .35s | 0,35 detik (animation:form-error-in .35s cubic-bezier(.625,.05,0,1), terverifikasi di CSS) | cubic-bezier(.625,.05,0,1) | Terverifikasi |
| 9 | 0 `<video>` di HTML mentah (hero video di-load JS) | tidak berlaku (0 `<video>` di HTML mentah — hero video di-load JS, terverifikasi) | tidak berlaku (tidak ada video mentah) | Terverifikasi |
| 10 | prefers-reduced-motion di CSS | ADA (11 penyebutan di CSS) | tidak berlaku (aturan motion terkurangi ada) | Terverifikasi |

§8A counts: V=7, B=3, X=0. Filled: 14/20.

## §9 Media
- Video: 0 berlabel di listing; 0 di HTML mentah (hero video di-load JS). Iframe: 0 di listing; 0 di HTML mentah.
- Gambar: 16 `<img>` di HTML mentah.
- Hero + kartu penghargaan berperilaku seperti video yang diputar — dibangun sebagai panel video berlabel, tanpa elemen `<video>`.

## §10 Testimoni
- Tidak ada nama testimoni. Tidak ada testimoni. Area menu berlabel "Testimonial slider" di listing tetapi konten terlihatnya adalah item menu.

## §11 Harga
- Tidak ada harga untuk menu apa pun di beranda, screenshot, atau listing.
- Literal "USD" ×0 di HTML mentah.

## §12 Perbedaan dan catatan
- Raw vs browser — H1: mentah ×1 sentence case ("Burgers that hit like lightning."), listing ALL-CAPS ("BURGERS THAT HIT LIKE LIGHTNING.") — build mengikuti listing (ALL-CAPS).
- Raw vs browser — H2: mentah ×7, listing H2 ×8 (termasuk H2 dialog cookie "FANCY A COOKIE?" yang di-render JS) — build mengikuti listing.
- Raw vs browser — video: mentah 0, listing 0 berlabel — konsisten; hero video di-load JS (tidak ada `<video>`/mp4 di HTML mentah) — build sebagai panel video berlabel.
- Raw vs browser — iframe: mentah 0, listing 0 — konsisten.
- Raw vs browser — gambar: mentah 16 `<img>`, listing hanya decoded — build memakai panel berlabel, tanpa `<img>`.
- Raw vs browser — header: mentah `position:fixed`, browser "tidak terlihat di tengah scroll" — build memakai fixed (mentah) dengan catatan konflik di sini; ticker tetap di atas di kedua lingkungan.
- Raw vs browser — ticker: teks "ORDER Harbor Craft North ONLINE" TIDAK ada di HTML mentah (marquee-advanced digerakkan JS) — build mengikuti browser.
- Raw vs browser — dialog cookie "FANCY A COOKIE?" TIDAK ada di HTML mentah (di-render JS, vanilla-cookieconsent #cc-main) — build mengikuti browser.
