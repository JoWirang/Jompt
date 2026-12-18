Bangun ulang website Cedar & Linen Prime agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Cedar & Linen Prime

- URL: https://cedarlinenprime.example
- Jenis situs: E-commerce skincare klinis (toko online)
- Tanggal observasi: 27 Nov 2026 (07:49–07:53 +03), viewport desktop 1919×998; homepage discroll penuh lalu direload sekali; kelima path dibuka di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Cedar & Linen Prime
- URL: https://cedarlinenprime.example
- Jenis situs: E-commerce skincare klinis — Everyday skin & lip care, clinically tested for daily use
- Bahasa: Inggris
- Tanggal observasi: 27 Nov 2026 (07:49–07:53 +03), viewport desktop 1919×998

## §2. PETA SITUS

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat |
| Pricing | /pricing | 404 (halaman 404 bermerek) |
| About | /about | 404 (halaman 404 bermerek) |
| Blog | /blog | 404 (halaman 404 bermerek) |
| Contact | /contact | 404 (halaman error polos BERBEDA) |
| Careers | /careers | 404 (halaman 404 bermerek) |

- TIDAK ADA halaman pricing/about/blog/contact/careers yang termuat — semuanya 404, tanpa redirect, URL tetap.
- /pricing, /about, /blog, /careers memakai halaman 404 bermerek yang sama — replika memakai SATU 404.html bersama.
- /contact memakai halaman error polos yang BERBEDA — replika memakai contact-404.html terpisah.
- Jurnal situs berlabel "JOURNAL"/"Journal" di nav dan footer, bukan "Blog".

## §3. DESAIN GLOBAL

- Latar krem/off-white (#F7F2E9 perkiraan); bar pengumuman coral/salmon-pink (#F2A594 perkiraan); hero dengan foto split + wordmark "Cedar & Linen Prime" putih raksasa + border samping emas gelap/coklat; footer krem pucat lalu bar bawah emas gelap/coklat.
- Tipografi serif untuk headline besar; sans-serif untuk teks isi dan label produk.
- TIDAK ADA loader, TIDAK ADA dialog cookie.

## §4. ANNOUNCEMENT BAR + HEADER

- Bar pengumuman coral/salmon-pink di paling atas. Dua pesan terlihat di load berbeda: "Free Le Chouchou in Château Rose on orders $100+ | SHOP NOW" (screenshot di load pertama dan setelah reload/scroll ke atas) dan "FREE SHIPPING ON US ORDERS ABOVE $45 USD | SHOP NOW" (teks halaman di load pertama dan di tab 404). Timing/durasi rotasi bar TIDAK teramati dan tidak dinyatakan.
- CATATAN MATA UANG: pesan kedua situs menampilkan literal "USD" ("ABOVE $45 USD"). Sesuai larangan brief (jangan tulis kode mata uang tiga huruf di build), replika menulis pesan kedua secara deskriptif sebagai "FREE SHIPPING ON US ORDERS ABOVE $45 | SHOP NOW" dan mencatat literal aslinya di sini + laporan beda (keputusan Jo 26 Nov 2026: lanjut tanpa menunggu Jo untuk kasus literal "USD").
- Header/nav, latar krem/off-white: kiri "SHOP", "JOURNAL", "OUR STORY"; kanan "LOGIN" dan ikon tas dengan ": 0".
- Perilaku: bar pengumuman bergulir menjauh; setelah scroll pendek ke bawah nav tetap di atas; saat scroll lebih jauh ke bawah nav tidak terlihat lagi; saat scroll naik 0,5 halaman dekat footer nav muncul lagi di atas, tanpa bar pengumuman. Jadi: hide-on-scroll-down, show-on-scroll-up (bar pengumuman tidak kembali).

## §5. HOMEPAGE — URUTAN SECTION

1. Hero.
2. Strip gambar full-width (gambar berlabel di teks halaman "ROUTINE | Cedar & Linen Prime"): foto close-up kulit/bibir, tanpa teks headline yang terlihat di screenshot.
3. "SCIENCE MEETS SOUL." (latar krem).
4. Produk — tiga kolom, kartu krem pucat.
5. Pledge — "EVERY PRODUCT EARNS ITS PLACE."
6. "THE Cedar & Linen Prime STANDARD:" — empat item.
7. Reviews (bintang lima).
8. Journal — "FROM THE JOURNAL".
9. Footer (krem pucat) lalu bar bawah emas gelap/coklat.

## §6. HOMEPAGE — ISI PER SECTION

### Hero
- Foto split — kiri: wanita berkepang mengaplikasikan produk bibir; kanan: close-up bibir berkilau — dengan wordmark "Cedar & Linen Prime" putih raksasa di kedua belahan dan border samping emas gelap/coklat.
- Heading level-1: "BLACK FRIDAY Free gift, up to 30% off bundles, 15% off skincare".
- Tombol: "SHOP NOW" (persegi putih, kanan bawah hero).

### Science Meets Soul
- Latar krem. Heading: "SCIENCE MEETS SOUL."
- Paragraf persis: "Cedar & Linen Prime began with something personal: we never believed you should have to fit neatly into one box, and we didn't think your skincare should either. We wanted proven results without sacrificing pleasure. Beautiful objects with a reason for being beautiful. Award-winning formulas, clinically proven across skin tones, where every ingredient, texture and detail is intentional."
- Tautan: "→ EXPERIENCE THE DIFFERENCE".
- Gambar kecil tumpang tindih teks: bola putih (kiri atas), potret hitam-putih (kanan atas), potret hitam-putih (kiri, di atas teks), dan tetesan putih (kanan).

### Produk — tiga kolom, kartu krem pucat
- "→ Exfoliates and Unclogs", lingkaran coral "15% OFF", segel bundar merah "allure BEST OF BEAUTY 2024 AWARD WINNER" (di gambar botol), botol berlabel "Cashmere Peel MILKY EXFOLIANT & HYDRATING ESSENCE Cedar & Linen Prime". Di bawah: "CASHMERE PEEL", "Milky Exfoliant & Hydrating Essence", $35.50.
- "→ Softens and Plumps", foto tengah wanita dengan tube lip balm perak "Cedar & Linen Prime" di depan wajahnya. Di bawah: "LE CHOUCHOU", "Lip Softening Balm", $24.
- "NEW", "→ Repairs and Soothes", lingkaran coral "15% OFF", tube coklat berlabel "Cloud Cushion DEWY PLUMPING MOISTURIZER Cedar & Linen Prime". Di bawah: "CLOUD CUSHION", "Dewy Plumping Moisturizer", $40.50.

### Pledge
- Kiri: foto hitam-putih mirip thistle dengan botol putih dan olesan krim. Kanan: heading "EVERY PRODUCT EARNS ITS PLACE."
- Paragraf persis: "We don't launch for novelty. We start with what your skin actually needs, then obsess over everything else: proven actives, clinical results, exceptional textures and every considered detail. It has to work beautifully —and earn its place in your routine."

### The Cedar & Linen Prime Standard
- Heading: "THE Cedar & Linen Prime STANDARD:" — empat item, masing-masing dengan gambar/ikon kecil di atas label (detail ikon tidak terbaca di screenshot): "CLINICALLY TESTED", "PROVEN ACTIVES", "VEGAN", "CRUELTY-FREE".

### Reviews (bintang lima, ★★★★★, nama produk lalu kutipan; TIDAK ADA nama author yang terlihat)
- "CASHMERE PEEL ★★★★★" — "My husband thought I had foundation on. I didn't."
- "MAMI WATA ★★★★★" — "My skin has never felt more balanced."
- "LE CHOUCHOU LIP BALM ★★★★★" — "One application leaves my lips soft for the entire day."
- "SUNSUEDE SPF 50+ ★★★★★" — "So smooth and buttery on my skin. I use it every day."
- "CLOUD CUSHION MOISTURIZER ★★★★★" — "It's somehow light AND thick, and doesn't pill under makeup."
- (Baris review terlihat dalam strip horizontal; gambar review individual tidak semuanya terlihat penuh sekaligus.)

### Journal
- Heading: "FROM THE JOURNAL". Subheadline: "POVs, essays, and conversations on beauty, identity, and becoming."
- Artikel terlihat:
  - "Topic of Conversation ESSAY How I learned self-care despite my immigrant mother's asceticism" (dengan "READ" dan foto wanita berbaju oranye) — artikel pertama/featured.
  - "Beauty The Parisian Gaze: On Beauty, Identity, and Becoming Enough"
  - "Beauty How to Achieve Skin Balance for a Healthy Complexion"
  - "Topic of Conversation POV On Turmeric, the Root of Love and Healing in My Bengali Home"
  - "Unsung Icons WOMEN Brown Girl Hands Makes Space for Black Individuality in Beauty"
- Tautan: "READ OUR POVS". TIDAK ADA tanggal atau author artikel yang terlihat di screenshot.

## §7. HARGA DAN PENAWARAN (ditulis dengan "$" saja, seperti di halaman)

- $35.50 (Cashmere Peel), $24 (Le Chouchou), $40.50 (Cloud Cushion); "15% OFF" di Cashmere Peel dan Cloud Cushion; hero "up to 30% off bundles, 15% off skincare"; pengumuman "orders $100+" (Le Chouchou gratis warna Château Rose) dan "ORDERS ABOVE $45" (gratis ongkir untuk pesanan AS — teks halaman untuk pesan ini berbunyi "FREE SHIPPING ON US ORDERS ABOVE $45 USD | SHOP NOW"; literal "USD" dicatat di §4 dan TIDAK ditulis di build); footer "10% OFF YOUR FIRST ORDER".
- TIDAK ADA harga lain dan TIDAK ADA statistik lain (tidak ada jumlah pelanggan, persentase hasil, atau angka serupa) yang terlihat.

## §8. FOOTER

- Kolom "COMPANY" — About, Journal, Beauty Burden; "HELP" — FAQ, Recycling, Shipping & Returns, Contact Us; "COMMUNITY" — Instagram, TikTok, Careers.
- Newsletter: "10% OFF YOUR FIRST ORDER — Signup for the latest product news, first-person essays, and expert skin tips.", field "ENTER YOUR EMAIL" dengan submit panah (→).
- Bar bawah: "© 2026 Cedar & Linen Prime LLC" (kiri), dan "Terms & Conditions", "Privacy Policy", "Accessibility", "Site Credits" (kanan).
- Detail kontak: TIDAK ADA — tidak ada alamat email, nomor telepon, atau alamat pos yang muncul di footer atau di tempat lain di homepage.
- Hanya di teks halaman (tidak diklik, tidak terlihat di screenshot): teks panel "Site Credits" — "Designed by Lotta Nieminen" dan "Built by Baggy", dan teks "Incorrect format, please try again." di bawah field email.

## §9. HALAMAN 404 BERMEREK (/pricing, /about, /blog, /careers)

- Judul tab: "404 Not Found". Halaman 404 bermerek Cedar & Linen Prime (wordmark "Cedar & Linen Prime" emas besar, header dan footer normal).
- Pesan persis: "hmm! Looks like something got lost in translation. Were you looking for one of these?"
- TIDAK ADA tautan saran yang terlihat di bawah baris itu di screenshot.
- Catatan: ada tautan footer berlabel "About" — tetapi alamat /about itu sendiri 404; tujuannya tidak diklik dan tidak terverifikasi. Jurnal situs berlabel "JOURNAL"/"Journal", bukan "Blog"; tujuan /blog tidak terverifikasi di luar 404 ini. Ada tautan footer berlabel "Careers" — tetapi alamat /careers itu sendiri 404; tujuannya tidak diklik dan tidak terverifikasi.

## §10. HALAMAN ERROR /contact (BERBEDA)

- Judul tab: "404 Not Found". BERBEDA dari empat lainnya: halaman error putih polos tanpa header, footer, atau branding Cedar & Linen Prime, dengan ikon segitiga peringatan kuning, dan teks persis: "Something went wrong." / "What happened?" / "404 Not Found" / "What can I do?" / "• Return to the previous page." (tautan, tidak diklik).

## §11. KOMPONEN & INTERAKSI

- Announcement bar: berganti pesan antar load (timing rotasi tidak teramati).
- Header: hide-on-scroll-down / show-on-scroll-up (bar pengumuman tidak kembali).
- Popup: TIDAK ADA yang terlihat. Teks halaman juga memuat blok "WAITLIST" ("Don't miss out. Signup below and get early access to the restock.", field "ENTER YOUR EMAIL", tombol "NOTIFY ME", dan "YOU'RE IN / Thanks for signing up. We will notify you when is back in stock."), tetapi blok itu tidak terlihat sebagai popup di screenshot dan tidak terverifikasi.
- TIDAK ADA loader, TIDAK ADA dialog cookie.
- TIDAK ADA animasi yang terlihat bergerak di screenshot; TIDAK ADA durasi yang teramati atau dinyatakan. Gambar kecil yang tumpang tindih teks "SCIENCE MEETS SOUL." statis di screenshot; efek parallax/fade apa pun tidak terverifikasi.

## §12. RELOAD

- Homepage direload sekali. TIDAK ADA loader yang teramati. Halaman kembali ke posisi scroll yang sama (area journal/footer) bukan ke atas; setelah scroll kembali ke atas, hero dan pengumuman "Free Le Chouchou in Château Rose on orders $100+ | SHOP NOW" tampil lagi.

## §13. RESPONSIF

- Hanya viewport desktop 1919×998 yang diamati. Perilaku tablet/mobile TIDAK terverifikasi.

## §14. YANG TIDAK ADA

- TIDAK ADA halaman pricing/about/blog/contact/careers yang termuat (semua 404), TIDAK ADA loader, TIDAK ADA dialog cookie, TIDAK ADA popup yang terlihat, TIDAK ADA detail kontak (email/telepon/alamat), TIDAK ADA statistik selain harga/penawaran di §7.

## §15. YANG BELUM PASTI

- Menu SHOP (teks halaman mencantumkan HOLIDAY SHOP, LIP CARE, SKIN CARE, BEST SELLERS dan kontrol "CONCERN" yang terlipat — menu tidak dibuka).
- Apakah label "COMPANY" / "HELP" / "COMMUNITY" di footer mengembangkan/menutup sesuatu (tercantum bisa diklik di teks halaman; di desktop kolomnya sudah terlihat).
- Detail "Site Credits", blok "WAITLIST", teks validasi "Incorrect format, please try again.", dan kontrol "Use Website In a Screen-Reader Mode" (semua hanya ada di teks halaman, tidak terlihat di screenshot dan tidak diklik).
- Tanggal/author artikel journal; nama author review; artwork ikon THE Cedar & Linen Prime STANDARD; durasi animasi apa pun; tujuan sebenarnya tautan footer/nav berlabel About, Journal, Contact Us, dan Careers.
### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header hide-on-scroll-down / show-on-scroll-up | Scroll | Nav hilang saat scroll ke bawah, muncul lagi saat scroll ke atas; announcement tidak kembali | Tidak ditiming | Terverifikasi |
| 2 | Announcement bar berganti pesan antar load | Load | Dua pesan berbeda di load berbeda; timing rotasi tidak teramati | Tidak ditiming | Terverifikasi |
| 3 | Animasi reveal / parallax gambar kecil di "SCIENCE MEETS SOUL." | Scroll | Gambar statis di screenshot; parallax/fade tidak terverifikasi | Tidak terverifikasi | BELUM terverifikasi |
| 4 | Menu SHOP terbuka (dropdown) | Klik | Menu tidak dibuka; isi hanya dari teks halaman | Tidak terverifikasi | BELUM terverifikasi |
| 5 | Loader / spinner saat load | Load | Tidak ada loader atau spinner | Tidak ada | TIDAK ada |
| 6 | Dialog cookie muncul | Load | Tidak ada dialog cookie | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 2 gerakan. Belum teramati: 2 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://cedarlinenprime.example — dicek terminal 27 Nov 2026, homepage mengembalikan 403 + halaman challenge Cloudflare "Verifying your connection..." (9.148 byte percobaan pertama, 7.781 byte setelah 1 retry yang diizinkan) — STOP sesuai panduan, tanpa bypass.
- BELUM TERAMATI — terminal diblokir (403/Cloudflare), nilai CSS tidak bisa diambil.
- Font: tidak tercatat (terminal diblokir).
- Warna token: tidak tercatat (terminal diblokir).
- Prompt box / elemen utama: tidak tercatat (terminal diblokir).
- Durasi & easing: tidak tercatat (terminal diblokir).
- Layout & mobile: tidak tercatat (terminal diblokir).
- Yang BELUM TERAMATI: semua nilai CSS — homepage diblokir Cloudflare, tidak ada file CSS yang bisa diunduh.
