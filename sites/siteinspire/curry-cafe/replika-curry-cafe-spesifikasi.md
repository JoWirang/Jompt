# Spesifikasi Replika 1:1 — Fennel & Rye (fennelrye.example)

- Nomor gabungan: 461 (DPS-500 #261)
- Sumber: SiteInspire
- Jenis: Restoran India satu lokasi — Northcote, Melbourne. Homepage + halaman Takeaway Menu.
- URL yang diminta: https://fennelrye.example
- Diobservasi live: 28 November 2026, ~00:53–01:02 Asia/Riyadh (batch 53, Environment 1, desktop). Homepage dimuat 2×, di-scroll penuh atas-bawah, hover 2×, scroll naik-turun dan reload, satu halaman kedua dibuka (Takeaway Menu).
- Status: hidup, tidak butuh login.

## §1 Headline / Hero

- Teks putih besar "Fennel & Rye" di atas foto split (kiri: papan toko bertuliskan "AKRITI JEWELLERS"; kanan: pegunungan, pohon palem, dan seorang perempuan bersari biru).
- Aksara non-Latin muncul di atas wordmark (tidak ditranskripsi).
- Ticker atas: "[terpotong]NORTHCOTE, MELBOURNE! SERVING Fennel & Rye SINCE 1995! VEGETARIAN, VEGAN & MEAT OPTIONS! STAY SPICY! Fennel & Rye! INDIAN RESTAURANT IN NORTHCOTE, MELBOUR[terpotong]".
- Ticker bawah: "[terpotong].30PM–9.30PM! DINE IN, INDIAN TAKEAWAY & DELIVERY! ORDER ONLINE! STAY SPICY! NORTHCOTE! OPEN 7 DAYS 5.30PM–9.30PM! DINE IN, INDIAN TAKEAWAY & D[terpotong]".

## §2 Teks Lain (Verbatim)

- "Fennel & Rye IS AN INDIAN RESTAURANT IN NORTHCOTE, MELBOURNE, SERVING Fennel & Rye SINCE 1995. LOCATED AT 73 HIGH STREET, NORTHCOTE, WE ROAST & GRIND OUR OWN SPICES & USE LOCAL & FRESH PRODUCE WHERE POSSIBLE. ALL OF OUR MEAT IS FREE RANGE. WE TAKE PRIDE IN OUR [VEGETARIAN, VEGAN & MEAT] OPTIONS. MILD, MEDIUM OR HOT, SO YOU CAN BE FOREVER BLESSED. DINE IN, ORDER INDIAN TAKEAWAY & DELIVERY."
- "BROUGHT TO YOU BY THE KIND FOLK AT"
- "SNAKECHARMER PRODUCTIONS"
- "STAY SPICY, MELBOURNE, MCMXX ©"
- "— Locations —"
- "73 HIGH STREET, NORTHCOTE VIC 3070"
- "OPENING HOURS"
- "MONDAY → SUNDAY"
- "5.30PM TO 9.30PM"
- "03 9489 9066"
- "$10 HAPPY HOUR Fennel & Rye MENU"
- "SUNDAY 6.00–7.00PM"
- "— Menus —"
- "— BOOKINGS —"
- "— ORDER TAKEAWAY —"
- "ORDER ONLINE"
- "OUR TAKEAWAY HOURS ARE:"
- "5.30PM—9.30PM"
- "MON–SUN"
- "ORDER DIRECT FOR TAKEAWAY OR DELIVERY FROM Fennel & Rye NORTHCOTE. CHOOSE YOUR Fennel & Rye MILD, MEDIUM OR HOT, SO YOU CAN BE FOREVER BLESSED. PICK UP FROM OUR RESTAURANT, OR WE'LL DELIVER HOT AND FRESH TO YOU."
- "— FREQUENTLY ASKED QUESTIONS —"
- "WHERE CAN I PARK? −"
- "WHAT ARE YOUR OPENING HOURS? +"
- "WHERE IS Fennel & Rye? +"
- "HOW DO I BOOK A TABLE? +"
- "CAN I ORDER TAKEAWAY OR DELIVERY? +"
- "DO YOU HAVE GLUTEN-FREE OPTIONS? +"
- "DO YOU HAVE VEGAN OPTIONS? +"
- "DO YOU HAVE A PLANT-BASED MEAT ALTERNATIVE? +"
- "CAN I CHOOSE HOW SPICY MY Fennel & Rye IS? +"
- "You'll find street parking along High Street and off-street parking on [terpotong]"
- "STAY SPICY"
- "It's extra spicy"

## §3 Struktur

- Ticker atas dan ticker bawah yang berjalan (scrolling).
- Rel kiri vertikal oranye (LOCATIONS, MENU, SHOP, SPICY NEWSLETTER, ikon Facebook/Instagram) dan rel kanan hijau (ORDER TAKEAWAY, RESERVATIONS).
- Foto hero; paragraf intro; blok locations dengan foto; blok menus/bookings; blok order dengan foto-foto makanan; FAQ accordion (item pertama terbuka); band "STAY SPICY" dengan starburst badges; footer bersponsor.

## §4 Warna / Tipografi (Kata-Kata Saja)

- Background halaman kuning terang; teks dan rel oranye-merah; satu rel samping hijau; teks putih dan hitam.
- Huruf besar tebal condensed uppercase untuk heading dan body; huruf kecil miring bergaya serif untuk beberapa baris (mis. "SNAKE CHARMINGLY GOOD." di halaman menu); wordmark putih ber-outline di hero.
- Warna dideskripsikan dengan kata-kata di sini; nilai terukur dari stylesheet ada di section INSPEKSI TERMINAL pada prompt final (described, no hex published di teks deskriptif ini).

## §5 Tombol / Link

- "View menu", "Call 03 9489 9066", "Get directions", "VIEW MENU", "MAKE A BOOKING", "Fennel & Rye CAFE-NORTHCOTE", "Follow Fennel & Rye on Instagram", tautan FAQ ke Google Maps, "Website design by MORE Studio", "Artwork by Kyle Mac".
- Hover ×2 (MENU, ORDER TAKEAWAY): tidak ada perubahan yang terlihat di screenshot.

## §6 Footer

- "STAY SPICY" dengan starburst badges, "— SPONSORED BY —", "@fennelrye", "CALL US", "GOOD TIMES", "DRINK THUMBS UP", "MORE", "MISTER KYLE MAC", "SNAKECHARMER PRODUCTIONS"; huruf grafis besar di bawahnya, terpotong di screenshot: "[terpotong]".

## §7 Loading / Defek

- Pada kedua load, hero dan foto-foto besar sempat blank kuning, dan browser melaporkan gambar gagal dimuat (1–2 gambar tidak tersedia per tampilan); foto baru muncul setelah scroll naik-turun / menunggu.
- Beberapa gambar seksi tetap berupa kotak kuning kosong pada lintasan pertama.

## §8A — Status Terverifikasi / BELUM (2/3)

| No. | Animasi | Trigger | Status | Durasi | Easing |
| --- | --- | --- | --- | --- | --- |
| 1 | Ticker atas — scroll horizontal | Load / tampil | Terverifikasi | 25s linear infinite (terukur CSS, keyframes tickerRight) | linear |
| 2 | Ticker bawah — scroll horizontal | Load / tampil | Terverifikasi | 25s linear infinite (terukur CSS, keyframes tickerLeft) | linear |
| 3 | Foto besar scroll/load — muncul/fade-in hanya setelah scroll (load lambat) | Scroll / load | BELUM | tidak tercatat | tidak tercatat |

## §9 Halaman Kedua — Takeaway Menu

- URL: https://fennelrye.example
- Terlihat: "STAY SPICY", "← BACK TO WEBSITE", "ORDER T/A ↗", "CALL US", "— NORTHCOTE · TAKEAWAY MENU —", "Fennel & Rye", "73 HIGH STREET, NORTHCOTE", "SERVING Fennel & Rye SINCE 1995", "TAKEAWAY MENU", "SNAKE CHARMINGLY GOOD.", "CLASSIC CURRIES, CHARCOAL BBQ & VEGGIE FAVOURITES.", "OPEN 7 DAYS · 5.30PM–9.30PM · DINE IN, TAKEAWAY & DELIVERY", tab kategori "SMALL", "INDIAN BBQ", "CLASSIC CURRIES", "CLASSIC VEGGIE CURRIES", "CUSTOM CURRIES", "BREAD", "RICE", "FOR THE SIDE", "DRINKS", "PICKUP PRICES IN AUSTRALIAN DOLLARS. ORDER ONLINE FOR CURRENT AVAILABILITY, OPTIONS & FINAL PRICES.", "CHAAP IS OUR SOY-BASED MEAT ALTERNATIVE — ASK ABOUT A VEGETARIAN SWAP IN MOST DISHES.", "VEGETARIAN SAMOSA", "$12.00", "TRADITIONAL PASTRY STUFFED WITH SPICED POTATOES & GREEN [terpotong]".

## §10 Catatan

- Satu restoran, satu lokasi, buka 7 hari 5.30–9.30pm. Tidak butuh login.
- Tombol "View menu" di rel kiri tidak bernavigasi; tautan "View Fennel & Rye menu" di seksi Menus membuka takeaway menu di tab baru.
- Kedua ticker pause saat hover (animation-play-state: paused, terukur CSS — lihat INSPEKSI TERMINAL pada prompt final).
- Kontradiksi internal (dicatat dua arah, tidak direkonsiliasi): (a) footer menulis "STAY SPICY, MELBOURNE, MCMXX ©" — MCMXX = 1920 — sedangkan ticker dan teks intro menulis "SERVING Fennel & Rye SINCE 1995". Kedua versi dicatat apa adanya; tidak ada yang diubah. (b) Tidak ada tag h1–h6 di HTML mentah (konten dirender Vue), sedangkan CSS mendefinisikan h1 36px (lihat INSPEKSI TERMINAL pada prompt final). Build memakai headline browser "Fennel & Rye" (§1); tidak ada H1 mentah yang dibangun.

## §11 Link

- Homepage: https://fennelrye.example
- Halaman kedua: https://fennelrye.example

## §12 Cookie / Consent + Batasan Yang Jujur

- Cookie/consent: Tidak ada banner cookie atau consent yang terlihat pada kedua load.
- BELUM TERAMATI: aksara non-Latin di atas wordmark hero tidak ditranskripsi; huruf grafis besar di bawah footer terpotong dan tidak terbaca; jawaban FAQ selain item pertama tidak terlihat (hanya pertanyaan yang tercatat — jawaban-jawaban itu tidak dibangun); teks ticker yang terpotong di kedua ujung tidak dilengkapi; foto-foto makanan di blok order tidak dideskripsikan satu per satu; perilaku tablet/mobile tidak diamati (observasi hanya satu ukuran desktop); efek klik tombol-tombol selain yang dicatat di §10 tidak diamati.
