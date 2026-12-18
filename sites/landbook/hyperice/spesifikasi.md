# SPESIFIKASI REPLIKA — Arunika Digital

- URL: https://arunikadigital.example
- JENIS SITUS: Situs e-commerce — teknologi recovery & wellness (Normatec, Hypervolt, Venom)
- Tanggal observasi: 27 Nov 2026 (11:20–11:22 +03)
- Catatan: hex adalah perkiraan visual.

### §8A — ANIMASI & GERAKAN

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Announcement bar berputar 6 slide | Waktu / Load | Bar pengumuman hitam berputar melalui 6 slide ("Shop Black Friday sale"; "Hyperboot sale now live"; "Introducing Normatec Elite Heat Legs. Preorder now."; "Order online and pick up at Best Buy today."; "Use your FSA/HSA card at checkout."; "Free shipping on orders over $49.") | 3 detik (autoplay-delay='3000', swiper pengumuman) | Terverifikasi |
| 2 | Hero slideshow berpindah sendiri (slide 1 → 2) | Waktu / Scroll | Slideshow hero berpindah sendiri saat observasi: slide 1 "Your recovery era, for less" saat load, slide 2 "Introducing Normatec Elite Heat Legs" saat scroll | Tidak ditiming | Terverifikasi |
| 3 | Header pill sticky + berubah abu-abu transparan di seksi gelap | Scroll | Pill header putih tetap di atas viewport di setiap langkah scroll; di atas seksi gelap tampil sebagai pill abu-abu transparan, di atas seksi terang tampil putih | 0,5 detik (medium, opacity header) | Terverifikasi |
| 4 | Carousel reset ke slide 1 setelah reload | Reload | Setelah reload, carousel pengumuman dan hero kembali ke Slide 1 (sebelum reload hero sudah maju ke Slide 2) | Tidak ditiming | Terverifikasi |
| 5 | Slide pengumuman 2–6 terlihat di screenshot | Waktu | Hanya Slide 1 ("Shop Black Friday sale") yang terlihat di screenshot sebagai slide aktif; slide 2–6 hanya dari page text | Tidak ditiming | BELUM terverifikasi |
| 6 | Gambar/layout hero slide 3 | Waktu | Slide 3 ("Slide into recovery" / Nike Air Zoom Hyperslide) hanya dari page text; gambarnya TIDAK PERNAH menjadi slide yang terlihat di screenshot | Tidak ditiming | BELUM terverifikasi |
| 7 | Tombol chat membuka jendela pesan | Klik | Tombol chat bulat kiri-bawah TIDAK diklik — apa yang dibukanya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | Loader / splash screen | Load | Tidak ada loader, spinner, atau layar loading yang terlihat saat load pertama maupun reload | Tidak ada | TIDAK ada |
| 9 | Cookie dialog / banner | Load | Tidak ada cookie dialog, banner persetujuan, atau pop-up apa pun yang muncul di arunikadigital.example | Tidak ada | TIDAK ada |
| 10 | Pop-up / modal | Load / Scroll | Tidak ada pop-up newsletter, modal, atau dialog lain yang muncul selama observasi | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 3 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §1. IDENTITAS

- Nama situs: Arunika Digital
- URL: https://arunikadigital.example (tanpa redirect)
- Judul tab homepage: "Arunika Digital | Recovery & Wellness Technology"
- Bahasa: Inggris.
- Jenis: toko online produk recovery (kompresi udara, perkusi, panas/dingin, vibrasi) + blog Hyperhub.

## §2. PETA SITUS

- / (homepage).
- /pricing — 404 bermerek (satu 404 bersama dengan /about dan /careers).
- /about — 404 bermerek (satu 404 bersama dengan /pricing dan /careers).
- /blog — redirect ke /blogs/hyperhub (LOADS, H1 "Hyperhub").
- /contact — redirect EKSTERNAL ke Arunika Digital.zendesk.com (LOADS, H1 "Contact us").
- /careers — 404 bermerek (satu 404 bersama dengan /pricing dan /about).
- TIDAK ADA halaman pricing/about/careers yang berdiri sendiri.

## §3. DESAIN GLOBAL

- Latar: putih untuk sebagian besar homepage; footer gelap (hampir hitam).
- Header: pill putih (menjadi abu-abu transparan di atas seksi gelap).
- Aksen: hitam untuk announcement bar; teal/biru pada foto hero (pria memegang bola basket + Hypervolt).
- Font: sans-serif modern; heading tebal.
- Layout: konten tengah lebar; kartu produk dalam grid/carousel.

## §4. HEADER / NAVIGASI

- Announcement bar hitam di paling atas, teks putih bergaris bawah, berputar 6 slide (hanya slide 1 terlihat di screenshot): "Shop Black Friday sale"; "Hyperboot sale now live"; "Introducing Normatec Elite Heat Legs. Preorder now."; "Order online and pick up at Best Buy today."; "Use your FSA/HSA card at checkout."; "Free shipping on orders over $49."
- Header pill putih STICKY di bawahnya: logo "Arunika Digital" kiri; tengah "Shop", "Therapy", "Explore" (masing-masing dengan kontrol "More … pages", TIDAK dibuka); kanan field/tombol "Search", ikon akun "Log in", ikon "Cart" (menampilkan 0 sepanjang observasi).
- Pill berubah menjadi abu-abu transparan di atas seksi gelap; putih di atas seksi terang/teal. Announcement bar scrolls away; header pill tetap.
- TIDAK ADA loader, cookie dialog, atau pop-up di arunikadigital.example. Tombol chat bulat kecil kiri-bawah di semua halaman ("Button to launch messaging window" / "Open messaging window") — TIDAK diklik.

## §5. URUTAN SECTION HOMEPAGE

1. Hero slideshow (3 slide): Slide 1 (terlihat saat load dan setelah reload): H2 "Your recovery era, for less", copy "The best time to invest in feeling your best. Shop our lowest prices of the year, with up to $250 off.", tombol "Shop Black Friday sale". Slide 2 (terlihat saat scroll — slideshow maju sendiri): "Introducing Normatec Elite Heat Legs" — "The compression you trust, now with heat. Plus a new deflate button." — tombol "Shop now". Slide 3 (HANYA page text — gambar TIDAK terlihat di screenshot): "Slide into recovery" — "Heat + vibration massage combine in the comfiest slide this season." — tombol "Shop Nike Air Zoom Hyperslide". Foto hero slide 1: pria di latar teal/biru memegang bola basket dan perangkat Hypervolt, panel copy putih di kiri bawah. PENTING: TIDAK ADA H1 headline yang terlihat — H1 di page data adalah kata "Home" (tautan logo). Headline hero adalah H2 — JANGAN bangun H1 karangan; bangun H2 + catat.
2. "Top Black Friday deals" — tombol/tautan "Shop all sale". 5 kartu produk: "Normatec Elite Legs" — "Say goodbye to hoses and separate control units and experience the pinnacle of recovery with Normatec Elite Legs."; "Hypervolt 3 Pro" — "Our most powerful massage gun with 6 speeds of percussion and 5 head attachments."; "Normatec Elite Hips" — "Treat your hips, IT bands, and lower back with a fully portable and hoseless dynamic air compression massage."; "Normatec 3 Full Body" — "A full body massage. Normatec 3 Full Body increases circulation in your arms, hips, and legs."; "Venom 2 Back" — "The perfect combination of heat and vibration to soothe sore lower back muscles and relax tension." Kelimanya bertanda "FSA/HSA eligible". Harga lihat §6.
3. "Recover better, for less" — "Save on compression technology designed to help tired muscles recharge and come back ready." Tombol "Save on Normatec". Nama produk (TANPA harga di teks): "Normatec Elite Legs", "Normatec Elite Hips", "Normatec 3 Legs", "Normatec 3 Lower Body", "Normatec 3 Full Body", "Normatec Go".
4. "Hot. Cold. On sale." — "Black Friday savings are here on contrast therapy for targeted recovery." Tombol "Shop Contrast line". Produk: "Arunika Digital X 2 Knee", "Arunika Digital X 2 Shoulder" (TANPA harga).
5. "Shop by therapy" — 5 kartu: "Air compression" — "Dynamic air compression flushes fatigue, boosts circulation, and accelerates recovery between and after training." ("Shop Normatec"); "Percussion" — "Rapid, targeted pulses drive deep into muscle to release tension, increase circulation, and help you move more freely." ("Shop Hypervolt"); "Contrast" — "Alternating heat and cooling with air compression stimulates circulation to reduce soreness and help the body recover faster." ("Shop Arunika Digital X"); "Heat" — "Consistent, controlled heat loosens tight muscles and increases blood flow to prep the body for movement." ("Shop Venom"); "Vibration" — "High-frequency vibration wakes up muscles, improves activation, and enhances range of motion before and after activity." ("Shop Vyper + Hypersphere").
6. "Deep muscle relief" — "Powerful heat and vibration massage to help increase range of motion and improve mobility." Tombol "Shop Venom line". Produk: "Venom 2 Leg", "Venom 2 Shoulder", "Venom Go", "Venom 2 Back", semua "FSA/HSA eligible". Harga lihat §6.
7. "Bundle and save" — tautan "Shop all". 4 pack: "Warm Up Pack" — "The Warm Up Pack: Prime your body from the ground up with the Hyperboot by Nike × Arunika Digital and the Venom 2 Back."; "Elite Pack" — "The ultimate portable recovery bundle, including Normatec Elite Legs and Normatec Elite Hips."; "Legacy Pack" — "Unleash your full potential with this pro-level recovery bundle that includes: Hypervolt 3 Pro, Normatec 3 Legs, and Normatec Backpack."; "Venom Go Pack" — "The Venom Go Pack includes Venom Go, Venom Go Case, and Venom Go Refill Pack." Semua "FSA/HSA eligible". Harga lihat §6.
8. "Why it’s best to buy direct" — 4 benefit: "FSA/HSA eligible technology" — "Use your FSA/HSA card at checkout."; "Order online and pick up from Best Buy" — "Shop with us and enjoy same-day pick up at Best Buy."; "Free shipping straight to your door" — "Fast, reliable delivery straight to your door on all orders over $49."; "30 day returns and 1 year warranty" — "If anything goes wrong (it won’t, but if it does…) you’re covered."
9. Footer — lihat §9. TIDAK ADA seksi lain setelahnya.

## §6. HARGA & STATISTIK

- Harga $ (sale/reguler, apa adanya): Top Black Friday deals — Normatec Elite Legs $899.00 / $1,099.00; Hypervolt 3 Pro $299.00 / $349.00; Normatec Elite Hips $524.00 / $599.00; Normatec 3 Full Body $1,299.00 / $1,549.00; Venom 2 Back $209.00 / $269.00. Deep muscle relief — Venom 2 Leg $209.00 / $269.00; Venom 2 Shoulder $209.00 / $269.00; Venom Go $99.00 / $129.00; Venom 2 Back $209.00 / $269.00. Bundle and save — Warm Up Pack $808.00 / $1,068.00; Elite Pack $1,423.00 / $1,698.00; Legacy Pack $1,198.00 / $1,428.00; Venom Go Pack $149.00 / $187.00. TIDAK ADA harga lain di teks homepage. TIDAK ADA halaman pricing (/pricing adalah 404).
- Statistik: TIDAK ADA statistik di teks homepage — tanpa jumlah pelanggan, review, persentase, atau tahun berdiri. Klaim angka lain: "up to $250 off", "6 speeds of percussion and 5 head attachments" (Hypervolt 3 Pro), "Free shipping on orders over $49", "30 day returns and 1 year warranty".
- Pencarian populer di page text (search TIDAK dibuka): "Hypervolt", "Venom", "Hyperboot", "Elite".

## §7. DETAIL HOMEPAGE

- Announcement bar dan hero slideshow sama-sama berganti slide sendiri selama observasi. Durasi, jenis transisi, dan interval autoplay TIDAK diukur.
- Reload: browser mempertahankan posisi scroll di footer; carousel pengumuman dan hero reset ke Slide 1; konten, harga, header, footer sama; cart tetap 0; TIDAK ADA cookie dialog/loader/pop-up setelah reload.
- Gambar mark pembayaran di footer (Visa, Mastercard, Amex, Paypal, Applepay) sempat "pending" di tampilan bawah pertama, lalu terlihat di screenshot footer berikutnya.
- Area bergambar saat scroll ("Trusted by" / logo-strip dan promosi aplikasi) tidak bisa dicocokkan dengan heading persis di page text — tidak ada heading/copy yang diklaim untuk area itu selain seksi di atas.

## §8. SUBPAGE

- /pricing, /about, /careers — SATU 404 bermerek bersama (tanpa redirect; judul tab "404 Not Found"; H1 "Page not found"): teks besar "Sorry. We can’t find the page you’re looking for.", tombol "Shop all". Header standar (announcement "Shop Black Friday sale", Shop / Therapy / Explore, Search, Log in, Cart) + footer gelap standar hadir. TIDAK ADA konten pricing/plan/harga, about, atau lowongan di URL ini (meskipun footer menautkan "About us").
- /blog — redirect ke https://arunikadigital.example judul tab "Hyperhub"; H1 "Hyperhub"; hero copy: "The latest news, training, education hub, and partner updates from Arunika Digital". Grid 3 kolom kartu artikel + pill filter "All". Pagination bawah: "Page 1", "Page 2", "Page 3", "…", "Page 6", "Next". 12 artikel di halaman 1 (judul TERPOTONG "…" di page data — JANGAN lengkapi): "Ultimate gifts for sports lovers: Find the perf…" (Performance); "Sciatica relief unveiled: The power of foam rol…" (Treatment); "Power of percussion therapy for muscles and joints" (Treatment); "Is a foam roller good for your back? Benefits +…" (Recovery); "5 ways to ease post-workout muscle recovery" (tanpa kategori); "Ultimate recovery blueprint: Healing after your…" (tanpa kategori); "Remedies for sore muscles after a workout" (Recovery); "How to do hot and cold therapy at home: Injury …" (Recovery); "Top health and wellness gifts for him" (Recovery); "15 gifts for health-conscious women" (Recovery); "How neck heat therapy can relieve soreness + improve relaxation" (Recovery); "Master your fitness: Key actions for optimal po…" (Recovery). TIDAK ADA artikel yang dibuka — tanggal, penulis, kutipan, dan isi artikel TIDAK terverifikasi. TIDAK ADA harga di halaman ini. Header + footer sama dengan homepage.
- /contact — redirect EKSTERNAL ke https://arunikadigital.example judul tab "Contact us – Arunika Digital". Header/footer Arunika Digital DIGANTI header Zendesk polos: logo Arunika Digital kiri; "SUBMIT A REQUEST", "SIGN IN", ikon Facebook / Twitter / Instagram kanan. Breadcrumb: "Arunika Digital > Contact us". H1: "Contact us". Baris kontak persis: "Email: hello@arunikadigital.example - Phone: +1 (949) 565-4994 - Live Chat". H2: "How do I contact the HyperCare® team?" + kartu/tautan "Connect with one of our Customer Care Specialists" (TIDAK diklik). Seksi bawah: H2 "Still need help?" + tombol "EMAIL" (TIDAK diklik). Footer halaman ini: "PRIVACY POLICY", "TERMS & CONDITIONS", "©Arunika Digital", "Powered by Zendesk". Cookie notice di bawah halaman Zendesk: "In order to provide you with the best service, our website uses cookies. By continuing to browse the site you are agreeing to our use of cookies" + tautan "Read more" dan tombol "Accept" — TIDAK diterima/ditutup. TIDAK ADA alamat pos.

## §9. KOMPONEN & INTERAKSI

- Footer gelap: kolom kiri "Gift Cards", "Accessories", "Outlet", "Shop all". Di bawahnya: "Have any other questions?" / "Our HyperCare team is here to help." + selector negara "United States US" / "US" dengan bendera US. Tengah/kanan: "Stay in touch and be notified about our latest tech." + field "Email" dan tombol "Subscribe" (TIDAK dipakai) + "By submitting your email address you are agreeing to the Privacy policy and Terms of service." Sosial (ikon di screenshot, nama di page text): Twitter, Facebook, Instagram, YouTube, TikTok. Kolom tautan: "Shop by technology" — Percussion, Dynamic air compression, Heat, Contrast, Vibration; "Company" — About us, Blog, Recovery rooms, Corporate gifting, Retail partners; "Support" — Contact us, FAQs, Shipping, Returns, Warranty, HyperClub. Baris bawah: logo Arunika Digital, mark pembayaran Visa, Mastercard, Amex, Paypal, Applepay, lalu "Arunika Digital © 2026 All Rights Reserved" + "Do not sell or share my info", "Privacy policy", "Terms of service". TIDAK ADA email, telepon, atau alamat di footer homepage.
- Semua foto diganti panel berlabel. TIDAK ADA tag <video> atau <img>. JavaScript hanya di script.js eksternal.

## §10. ALUR

- Homepage → scroll → Top Black Friday deals → Recover better → Hot. Cold. → Shop by therapy → Deep muscle relief → Bundle and save → Why buy direct → footer.
- Header "Shop / Therapy / Explore" → menu TIDAK dibuka (isi tidak terverifikasi).
- Footer "Blog" → /blogs/hyperhub (12 artikel, judul terpotong).
- Footer "Contact us" → redirect eksternal ke Zendesk (email + telepon terverifikasi di sana).
- /pricing, /about, /careers → 404 bermerek dengan tombol "Shop all".

## §11. YANG TIDAK ADA

- TIDAK ADA H1 headline yang terlihat di homepage (H1 page data = kata "Home" pada tautan logo).
- TIDAK ADA halaman pricing/about/careers yang berdiri sendiri.
- TIDAK ADA email, telepon, atau alamat pos di arunikadigital.example sendiri; satu-satunya email dan telepon ada di halaman Zendesk (hello@arunikadigital.example; +1 (949) 565-4994). TIDAK ADA alamat di mana pun.
- TIDAK ADA statistik di homepage.
- TIDAK ADA loader, cookie dialog, atau pop-up di arunikadigital.example.

## §12. YANG BELUM PASTI

- Slide pengumuman 2–6 dan slide hero 3 hanya dari page text (gambar/layout tidak terlihat di screenshot).
- Kartu produk di luar baris pertama yang terlihat di carousel "Top Black Friday deals", "Deep muscle relief", dan "Bundle and save", serta nama produk di "Recover better, for less" dan "Hot. Cold. On sale." TIDAK punya harga di teks yang terbaca — tidak ada harga yang diklaim untuk mereka.
- Judul artikel blog yang terpotong "…" di page data, serta semua tanggal, penulis, kutipan, dan isi artikel: TIDAK ADA artikel yang dibuka.
- Isi di balik kontrol yang tidak diklik: menu Shop / Therapy / Explore, tombol "More … pages", Search, Log in, Cart, form Subscribe di footer, tombol "Shop all" / produk / bundle, kartu Zendesk "Connect with one of our Customer Care Specialists" dan tombol "EMAIL", pagination blog dan filter "All", tombol chat.
- Animasi: hanya pergantian slide pengumuman dan hero yang terlihat. Durasi, efek transisi, hover, dan gerakan scroll-triggered TIDAK diukur.
- Area bergambar saat scroll ("Trusted by" / logo-strip) tidak bisa dicocokkan dengan heading persis — tidak ada klaim di luar seksi yang tercantum.
