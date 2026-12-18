# SPESIFIKASI REPLIKA — Lumen Craft Digital

- URL yang diminta: https://lumencraftdigital.example (TIDAK RESOLVE — ERR_NAME_NOT_RESOLVED)
- URL yang dibangun: https://lumencraftdigital.example (penerus Lumen Craft Digital — "Lumen Craft Digital — Lumen Craft Digital with Friends Online, Free Multiplayer Drawing")
- JENIS SITUS: Aplikasi menggambar multiplayer (collaborative canvas) — homepage satu layar + 5 path yang semuanya membuka ruang gambar (drawing room), bukan halaman konten
- Tanggal observasi: 28 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Lumen Craft Digital (penerus: lumencraftdigital.example)
- URL yang diminta: https://lumencraftdigital.example — tidak pernah termuat: "This site can't be reached", "lumencraftdigital.example's DNS address could not be found", "ERR_NAME_NOT_RESOLVED" (juga di lumencraftdigital.example dan kelima sub-path, bahkan setelah reload).
- URL penerus yang diobservasi: https://lumencraftdigital.example — ditemukan lewat pencarian Bing "Lumen Craft Digital Uruguay" (hasil pertama: lumencraftdigital.example, "Lumen Craft Digital — Lumen Craft Digital with Friends Online, Free …", snippet: "It lived at lumencraftdigital.example for years. Now it is at lumencraftdigital.example, rebuilt from the ground up to be what it w…").
- Judul tab penerus: "Lumen Craft Digital — Lumen Craft Digital with Friends Online, Free Multiplayer Drawing"
- Bahasa: Inggris (tagline juga tersedia dalam banyak bahasa di HTML mentah — hanya yang Inggris yang terlihat di observasi).
- Jenis: homepage satu layar yang sangat pendek dan sebagian besar kosong (bukan situs marketing): tanpa H1, tanpa H2, tanpa harga, tanpa announcement bar, tanpa cookie dialog, tanpa video, tanpa animasi yang terlihat. Kelima path (/pricing, /about, /blog, /contact, /careers) di lumencraftdigital.example BUKAN halaman konten — masing-masing membuka drawing room bernama path itu, dengan dialog tip "Scribbled over?" yang sama.

## §2. PETA SITUS

- / (homepage lumencraftdigital.example) — LOADED: baris atas (logo + tombol "sign in" / "new room") / tagline "Drawing with friends, for fun ツ" / "open rooms" + "connecting…" / footer ("your favorite infinite collaborative canvas" + link ikon Discord/Instagram/PayPal + "2015 - 2026"). Seluruh homepage muat dalam satu viewport; halaman tidak bergerak saat di-scroll.
- /pricing — ROOM: drawing room bernama "pricing" (bukan halaman pricing) + dialog "Scribbled over?". URL sempat menjadi https://lumencraftdigital.example (aplikasi menambah parameter view, bukan redirect).
- /about — ROOM: drawing room bernama "about" + dialog yang sama. URL: https://lumencraftdigital.example
- /blog — ROOM: drawing room bernama "blog" + dialog yang sama. URL: https://lumencraftdigital.example
- /contact — ROOM: drawing room bernama "contact" + dialog yang sama. URL: https://lumencraftdigital.example
- /careers — ROOM: drawing room bernama "careers" + dialog yang sama. URL: https://lumencraftdigital.example (parameter ?x=0&y=0&zoom=100 belum ditambahkan saat capture).
- lumencraftdigital.example (semua path): TIDAK TERMUAT — DNS error, bukan 404; tidak ada server response yang diterima.

## §3. PALET WARNA

- Homepage: latar abu-abu sangat pucat / nyaris putih, kolom tengah sempit, area kosong besar antara "connecting…" dan footer.
- Logo: kotak biru gelap dengan mark "D"/kuas kuning, diikuti kata "Lumen Craft Digital" biru gelap.
- Tombol "sign in" dan "new room": outline biru, latar putih.
- Room: kanvas abu-abu pucat/putih, panel alat biru gelap di kanan, strip warna vertikal di ujung kanan (palet gambar: hijau #0f0, kuning #ff0, cyan #0ff, biru #00f, magenta #f0f, hitam #000, putih #fff), toolbar di bawah, "Chat here..." di kanan bawah.
- Dialog "Scribbled over?": panel putih di tengah kanvas.

## §4. HEADER

- Tidak ada header/nav konvensional. Baris atas halaman: kiri logo (kotak biru gelap dengan "D"/kuas kuning + kata "Lumen Craft Digital" biru gelap); kanan dua tombol outline "sign in" dan "new room". Tidak ada link Pricing/About/Blog/Contact/Careers di mana pun di halaman.
- Sticky atau tidak: tidak dapat diverifikasi — homepage tidak bisa di-scroll (muat satu viewport), dan room page hanya diobservasi bagian atasnya tanpa scroll.
- Room page: tidak ada header situs; yang ada panel alat biru gelap di kanan + strip warna vertikal + toolbar bawah.

## §5. URUTAN SECTION HOMEPAGE

1. Baris atas: logo ("Lumen Craft Digital") di kiri; tombol "sign in" dan "new room" di kanan.
2. Tagline: "Drawing with friends, for fun ツ" (teks abu-abu tepat di bawah logo).
3. Area utama: "open rooms" (teks biasa, bukan heading) dengan satu baris "connecting…" di bawahnya. Tidak ada room yang pernah terdaftar di view mana pun.
4. Footer (di bagian bawah layar pertama yang sama): "your favorite infinite collaborative canvas", lalu tiga link ikon saja (Discord, Instagram, Lumen Craft Digital), lalu "2015 - 2026".
- Tidak ada H2 di mana pun. Tidak ada statistik. Tidak ada copy lain di luar baris di atas. Tidak ada link lain di homepage.
- Scroll: halaman tidak bergerak sama sekali saat di-scroll ~0,7 layar — view sebelum dan sesudah scroll identik, footer sudah terlihat di viewport pertama.
- Reload: homepage identik setelah reload (judul, URL, tagline, "connecting…" dan footer sama). Di view reload, browser sempat melaporkan logo kecil sebagai "loading or decoding failed" (1 gambar tidak tersedia); di observasi berikutnya decoded normal lagi — artefak load gambar sesaat, bukan fitur desain.

## §6. HARGA & STATISTIK

- Harga: TIDAK ADA. Tidak ada harga, mata uang, plan, atau angka harga "free" yang ditampilkan di halaman itu sendiri. Kata "Free" hanya muncul di judul tab ("Free Multiplayer Drawing").
- Statistik: tidak ada.
- Tidak ada harga lain di situs yang terobservasi.

## §7. DETAIL HOMEPAGE

- H1: TIDAK ADA H1. Halaman tidak mencantumkan heading sama sekali. Kata "Lumen Craft Digital" adalah teks/gambar logo, bukan heading.
- Tagline: "Drawing with friends, for fun ツ" (teks abu-abu di bawah logo). Di HTML mentah tagline yang sama tersedia dalam banyak bahasa (Spanyol, Portugis, Prancis, Indonesia, Jepang, dan puluhan lainnya) — hanya versi Inggris yang terlihat di observasi browser.
- "open rooms" + "connecting…": "connecting…" tidak pernah berubah di view mana pun selama observasi (~2 menit).
- Footer: "your favorite infinite collaborative canvas"; link ikon: discord — https://lumencraftdigital.example instagram — https://lumencraftdigital.example Lumen Craft Digital — https://lumencraftdigital.example (tujuan dibaca dari link tanpa mengklik; ikonnya sendiri tidak menampilkan teks di halaman); baris "2015 - 2026".
- Room page (kelima path): kanvas abu-abu pucat/putih, panel alat biru gelap di kanan, strip warna vertikal di ujung kanan, toolbar di sepanjang bawah, "Chat here..." di kanan bawah, dan dialog tip di tengah (lihat §8).
- Dialog "Scribbled over?" (hanya di room page, bukan di homepage): heading "Scribbled over?"; body "Is someone scribbling over your drawing? Click their name and choose Ignore: everything they did goes away, for you alone."; checkbox "do not show again"; tombol "close (5)" di awal — tombol disabled selama angka menghitung mundur, lalu terbaca "close" dan enabled. Dialog tetap terbuka; tidak diklik dan checkbox tidak dicentang. Di /pricing dialog diamati ulang setelah countdown dan masih ada, tombol sudah enabled dan terbaca "close". Dialog yang sama, dengan countdown di nilai berbeda (mis. "close (4)", "close (3)", "close (2)" di capture berbeda), muncul di kelima room page.
- Tidak ada cookie dialog, announcement bar, video, atau pop-up lain di halaman mana pun yang diobservasi.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Countdown tombol close dialog room | Load | Angka di tombol close dialog menghitung mundur (nilai teramati 5, 4, 3, 2 di capture berurutan), tombol berubah dari disabled ("close (5)", "close (4)", dst.) menjadi enabled ("close") | 0 @lumencraftdigital di CSS — countdown digerakkan JS (durasi tidak ada di CSS) | Terverifikasi |
| 2 | Penambahan parameter view ke URL room | Load | Setelah room termuat, "?x=0&y=0&zoom=100" ditambahkan ke URL (terlihat di /pricing saat observasi ulang, langsung di /about, /blog dan /contact) — ini perubahan URL, bukan gerakan terlihat di halaman | tidak tercatat | Terverifikasi |
| 3 | Animasi di homepage lumencraftdigital.example | Load | Tidak ada animasi di homepage: dalam view berulang selama ~2 menit screenshot identik — tidak ada fade, slide, pulse, carousel, logo bergerak, atau teks berubah; "connecting…" tetap "connecting…" di semua view | 0 animation, 0 @lumencraftdigital di CSS | TIDAK ada |
| 4 | Animasi di lumencraftdigital.example | Load | Tidak ada animasi yang dapat diobservasi — halaman tidak pernah termuat (DNS error) | tidak tercatat | BELUM terverifikasi |
| 5 | Loader / spinner | Load | Tidak ada spinner atau grafik loading yang terlihat; satu-satunya teks mirip loading adalah "connecting…" di bawah "open rooms" yang tidak pernah berubah | 0 elemen loader/spinner di HTML mentah | TIDAK ada |
| 6 | Cookie dialog | Load | Tidak ada cookie dialog di homepage; tidak ada teks cookie, tombol consent, tidak ada yang muncul atau hilang | 0 "cookie" di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 2 gerakan. Belum teramati: 1 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §8. KOMPONEN & INTERAKSI

- Dialog "Scribbled over?": tetap terbuka; tidak diklik, checkbox "do not show again" tidak dicentang. Apakah dialog hilang sendiri setelah countdown atau hanya saat "close" diklik tidak terverifikasi (tidak diklik, dialog masih ada di view terakhir tiap room page).
- Tombol "sign in" dan "new room": tidak diklik — tujuannya tidak terverifikasi.
- Link footer Discord/Instagram/PayPal: tidak diklik — hanya alamat tujuannya yang dibaca.
- "connecting…" di bawah "open rooms": apakah akhirnya menjadi daftar room terbuka atau koneksinya gagal tidak terverifikasi — tetap "connecting…" di semua view, tidak ditunggu di luar periode observasi dan tidak diinteraksikan.
- Hover effects tidak diuji (observasi saja, dilarang berinteraksi dengan halaman).
- Tidak ada field isian di homepage; "Chat here..." di room page tidak diisi.

## §9. SUBPAGE

- /pricing (lumencraftdigital.example): BUKAN halaman pricing — drawing room bernama "pricing" + dialog "Scribbled over?". Tab title sama seperti homepage. NO H1. Harga: tidak ada. Konten: kanvas + panel alat biru gelap kanan + strip warna vertikal + toolbar bawah + "Chat here..." + dialog.
- /about (lumencraftdigital.example): drawing room bernama "about" + dialog yang sama. NO H1. Harga: tidak ada.
- /blog (lumencraftdigital.example): drawing room bernama "blog" + dialog yang sama. NO H1. Harga: tidak ada.
- /contact (lumencraftdigital.example): drawing room bernama "contact" + dialog yang sama. NO H1. Harga: tidak ada.
- /careers (lumencraftdigital.example): drawing room bernama "careers" + dialog yang sama. NO H1. Harga: tidak ada.
- lumencraftdigital.example /about, /blog, /contact, /careers: semuanya gagal identik — DNS error "This site can't be reached" / "lumencraftdigital.example's DNS address could not be found" / "ERR_NAME_NOT_RESOLVED", final URL chrome-error://chromewebdata/, tab title "lumencraftdigital.example". Bukan 404 — domainnya sendiri tidak resolve, tidak ada server response yang diterima. H1, harga, konten: tidak dapat diverifikasi (tidak ada halaman yang termuat).
- Tidak ada halaman pricing/about/blog/contact/careers terpisah di lumencraftdigital.example di bawah URL lain — kelima path yang diminta semuanya drawing room, dan tidak ada navigasi ke halaman semacam itu di homepage.

## §10. FOOTER

- Teks: "your favorite infinite collaborative canvas".
- Link ikon saja (tanpa teks): Discord — https://lumencraftdigital.example Instagram — https://lumencraftdigital.example Lumen Craft Digital — https://lumencraftdigital.example
- Baris: "2015 - 2026".
- Footer hanya ada di homepage; room page tidak menampilkan footer ini.

## §11. ALUR (FLOW)

- lumencraftdigital.example: request → error DNS (chrome-error://chromewebdata/) → reload → error DNS yang sama.
- Pencarian Bing "Lumen Craft Digital Uruguay" → hasil pertama lumencraftdigital.example → navigasi langsung ke https://lumencraftdigital.example → homepage satu layar → scroll tidak menggerakkan halaman → reload → halaman identik.
- lumencraftdigital.example + path (/pricing, /about, /blog, /contact, /careers): masing-masing membuka drawing room bernama path itu + dialog "Scribbled over?" dengan countdown tombol close.

## §12. YANG BELUM PASTI

- Apa pun tentang desain, konten, harga, section, atau animasi https://lumencraftdigital.example itu sendiri — domain tidak resolve di browser ini (apex, www, dan kelima sub-path, bahkan setelah reload). Tidak dapat dikatakan apakah situsnya hilang permanen, down sementara, atau hanya tidak terjangkau dari jaringan ini; hanya bahwa di sini tidak resolve.
- Apakah "connecting…" di homepage lumencraftdigital.example akhirnya menjadi daftar open rooms atau koneksinya gagal — tetap "connecting…" di semua view.
- Apakah header lumencraftdigital.example sticky: homepage tidak bisa di-scroll, room page hanya diobservasi bagian atasnya tanpa scroll.
- Apakah dialog "Scribbled over?" hilang sendiri setelah countdown atau hanya saat "close" diklik — tidak diklik, dialog masih ada di view terakhir tiap room page.
- Tujuan tombol "sign in" dan "new room", dan apa di balik ikon footer Discord/Instagram/PayPal selain alamat linknya — tidak ada yang diklik.
- Apakah lumencraftdigital.example punya halaman pricing/about/blog/contact/careers terpisah di bawah URL berbeda — kelima path yang diminta semuanya drawing room, dan tidak ada navigasi ke halaman semacam itu di homepage.
- Interval hitungan mundur tombol close dialog tidak diukur (hanya nilai 5→4→3→2 yang teramati di capture berurutan).
- Tagline dalam banyak bahasa ada di HTML mentah lumencraftdigital.example — hanya versi Inggris yang terlihat di observasi browser, jadi hanya itu yang dibangun.
- H1 counts: 0/0/0/0/0/0. §8A: 2V / 1B / 3X.
