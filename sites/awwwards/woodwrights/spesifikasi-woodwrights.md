# SPESIFIKASI REPLIKA — Haven Supply Two

- URL: https://havensupplytwo.example
- Jenis situs: E-commerce furnitur Selandia Baru (hosted store platform) — NZ designed and crafted
- Tanggal observasi: 27 Nov 2026 (05:59–06:09 +03), viewport desktop 1919×998; homepage dibuka, di-reload sekali, di-scroll section demi section; kelima path dibuka di tab terpisah — observasi visual live desktop oleh observer via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Haven Supply Two
- URL: https://havensupplytwo.example
- Jenis situs: E-commerce furnitur — NZ designed and crafted (hosted store platform)
- Tanggal observasi: 27 Nov 2026 (05:59–06:09 +03), viewport desktop 1919×998

## §2. PETA SITUS

Homepage scrolling panjang. /pricing, /about dan /careers 404 bermerek yang sama. /blog redirect ke /collections/all (koleksi toko, BUKAN blog). /contact 404 polos BERBEDA yang tidak bermerek.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (tanpa redirect) |
| Pricing | /pricing | 404 bermerek ("404 Not Found – Haven Supply Two") |
| About | /about | 404 bermerek (identik dengan /pricing) |
| Blog | /blog | Redirect ke /collections/all — koleksi toko, BUKAN blog |
| Contact | /contact | 404 polos BERBEDA ("Something went wrong." — tanpa header/footer) |
| Careers | /careers | 404 bermerek (identik dengan /pricing) |

- TIDAK ADA banner cookie atau dialog cookie di titik mana pun di kedua sesi homepage.
- TIDAK ADA loader atau spinner di load awal atau reload tunggal; halaman ter-render langsung.
- TIDAK ADA harga, statistik atau harga produk di mana pun di homepage; pencarian teks untuk "$" tidak menghasilkan apa pun — JANGAN tampilkan harga.

## §3. PALET WARNA

- Putih (#FFFFFF), cream/off-white (#F5F1E8 perkiraan), abu-abu (#8A8378 perkiraan), kayu cokelat
- Highlight merah gelap/cokelat (#7A2E1F perkiraan) untuk item aktif "01 LIVING ROOM"
- Footer putih; pop-up newsletter abu-abu-biru pucat

## §4. TIPOGRAFI

- Wordmark/heading: serif tipis ("Haven Supply Two", "Objects of craft, made to be lived with.", "404 Page Not Found")
- Nav/label: sans-serif uppercase kecil ("SHOP", "MATERIALS", "BROWSE BY SPACE")

## §5. LAYOUT UMUM

- Bar pengumuman putih tipis di atas; header transparan di atas hero (wordmark kiri, nav tengah, 3 ikon kanan); hero foto full-bleed; section putih dengan white space lapang; footer putih 4 kolom.
- Header TIDAK selalu terlihat: menghilang saat scrolling ke bawah, muncul kembali saat scrolling ke atas dengan latar cream/off-white solid dan teks gelap. Bar pengumuman TIDAK muncul kembali saat scroll-up.

## §6. URUTAN SECTION PER HALAMAN

- Homepage (index.html): Bar pengumuman → header transparan → hero foto + "Objects of craft, made to be lived with." → intro ("A new season at our Greystone showroom…" + "Explore our collection" + "BROWSE BY SPACE") → "Our approach" (4 item + 4 gambar) → "Ebb Bar Stool" → "FEATURED — Oliver Modular Sofa" (preset A/B/C + foto workshop) → "VISIT US" (kartu HARBOURSIDE SHOWROOM + kartu kedua sebagian terlihat) → footer putih 4 kolom + form newsletter. Pop-up newsletter fixed kanan bawah (muncul selama scrolling). Widget chat chat widget fixed kanan bawah.
- Koleksi (blog.html, dari /collections/all): Heading "All" → intro → filter "LIVING / DINING / BEDROOM" → grid produk 15 kartu (gambar + nama saja, TANPA harga) → "Load More" → 4 langkah (WORK WITH OUR TEAM / SAMPLING / CRAFTED TO ORDER / DELIVERED BY US) + foto besar → footer standar.
- 404 bermerek (404.html): Header putih solid + halaman abu-abu pucat + heading serif di tengah "404 Page Not Found" + "Continue exploring our collection here." — TIDAK ADA footer dan TIDAK ADA form, bahkan setelah scrolling ke bawah.
- 404 polos (contact-404.html): Halaman putih polos + segitiga peringatan kuning + "Something went wrong." + "What happened?" + "404 Not Found" + "What can I do?" + "Return to the previous page." — TIDAK ADA header, nav, footer, chat widget, dialog cookie atau form apa pun.

## §7. KONTEN TEKS (ringkasan per section — salin verbatim string pendek di bawah)

- Bar pengumuman (putih, teks kecil, × di kanan): "Visit our Greystone showroom" (tombol × non-fungsional; TIDAK muncul kembali saat scroll-up).
- Header: wordmark "Haven Supply Two" (serif tipis, abu-abu terang/putih — teks saja); nav tengah "SHOP / MATERIALS / ABOUT / JOURNAL / RESOURCES / SHOWROOM / CONTACT"; 3 ikon kanan (akun, search, tas) — TIDAK diklik.
- Hero: foto full-bleed ruang tamu yang terang (panel berlabel) — sofa modular bentuk L cream/off-white, lampu lantai hitam dengan kap kerucut cream di kiri, tirai putih tipis, meja kopi batu/marmer di kanan bawah dengan vas tulip oranye, buku dan selimut tan di lengan sofa; wordmark besar di tengah-kiri di atas gambar; di tengah dekat bawah hero, dalam serif: "Objects of craft, made to be lived with." — TIDAK ADA headline, subheadline atau tombol hero lain.
- Intro (latar putih, teks kiri, gambar tinggi kanan): heading "A new season at our Greystone showroom, shaped by texture, layering and pieces that gather character as they witness life."; tautan "Explore our collection"; di bawahnya "BROWSE BY SPACE" dengan 3 item bernomor: "01 LIVING ROOM" (di-highlight merah gelap/cokelat, aktif), "02 DINING ROOM", "03 BEDROOM" (abu-abu); gambar tinggi kanan close-up kain sofa beige dengan vas logam berisi bunga putih dan batang hijau, dan tepi meja kayu di bawah (panel berlabel).
- "Our approach" (latar putih): 4 item bernomor berjajar — "01 SPIRIT ETCHED IN PLACE", "02 WARMTH INTO EVERY SPACE", "03 BUILT TO AGE WITH GRACE", "04 DESIGN YOU FEEL, SERVICE YOU TRUST" — dengan "1 / 4" dst. dan teks pendek diringkas: (1) desain dipandu garis pantai dan kebun western sea dan karakter tempat; (2) "Each Haven Supply Two piece carries a quiet warmth that transforms the spaces we move through every day."; (3) furnitur dibuat tangan lokal memakai material yang awet dan teknik yang dihormati waktu, dibangun untuk bertahan bergenerasi; (4) perhatian, kejelasan dan integritas dari konsultasi pertama sampai pengiriman, dengan furnitur dibuat sesuai pesanan di Selandia Baru. Tautan "Read more" (item 1–3) dan "Visit our showroom" (item 4). Di bawah teks 4 gambar berjajar: yang pertama (garis pantai berbatu saat matahari terbenam emas) berwarna penuh, 3 lainnya pudar/desaturasi (interior workshop, dua bar stool, scene ruang tamu — panel berlabel) — konsisten dengan item 01 sebagai state aktif. TIDAK ADA timing untuk perubahan state apa pun.
- "Ebb Bar Stool" (gambar besar kiri, teks kanan): 3 bar stool berjajar di atas latar pucat — kulit tan, kulit cokelat gelap dengan kayu gelap, kain abu-abu terang dengan kayu pucat (panel berlabel); caption dengan tautan "Info": "Ebb Bar Stools, available in 650 & 750SH"; teks "Ebb pairs strong, simple forms with refined details. The single rear leg and T-shaped backrest give a distinctive silhouette that holds its own in a room. Available with or without a timber back and in two heights"; tautan "Explore further" — TIDAK ADA harga.
- "FEATURED — Oliver Modular Sofa": "Oliver is a modular sofa defined by its softened, continuous form and grounded presence. Sweeping arms create a sense of visual lightness, while generous cushioning invites relaxed, sink-in comfort." + "Designed in collaboration with Kirsten Bayliss."; tautan "Browse Collection"; gambar besar kanan close-up sofa Oliver cream (panel berlabel); di bawah 3 kartu preset, studio shot di atas putih, TANPA harga: "OLIVER SOFA - PRESET A" (bentuk U/sudut), "OLIVER SOFA - PRESET B" (bentuk L dengan chaise), "OLIVER SOFA - PRESET C" (bentuk L/chaise lebih kecil, di samping overhead shot meja kopi marmer dengan buku terbuka dan peony pink); di bawah preset foto workshop full-width (seseorang berpakaian gelap bekerja dengan selang/alat biru pada rangka kursi plywood terang dengan marking tulisan tangan, upholstery cream di kanan — panel berlabel).
- "VISIT US": "Visit our showroom to share the Haven Supply Two experience with us."; di kanan kartu "HARBOURSIDE SHOWROOM" di atas foto unit rak kayu gelap dengan keramik di bawah sinar matahari di atas sofa cream (panel berlabel); kartu/image showroom kedua sebagian terlihat di tepi kanan jauh (meja kayu dengan buku/majalah) dan sebagian besar tertutup pop-up newsletter — heading/teksnya TIDAK dapat diverifikasi dan TIDAK ADA nama atau alamat showroom kedua yang terlihat — JANGAN karang (replika tampilkan kartu pertama + kartu kedua sebagai panel berlabel kosong + catatan). TIDAK ADA alamat jalan, nomor telepon atau alamat email di mana pun di homepage.
- Footer (putih, HANYA 4 kolom, TIDAK ADA kolom brand/alamat): INFORMATION — "Ex Display", "Lead Times", "Delivery", "Warranty", "Care & Maintenance", "Terms & Conditions", "Privacy Policy", "Terms of Trade"; SUPPORT — "Design Resources", "Contact Us", "Showroom", "Trade Accounts", "FAQs"; INSPIRATION — "Journal", "Photogram", "Facespace"; "SIGN UP TO OUR NEWSLETTER" — field "Enter Name" dan "Enter Email Address" (keduanya required) + tombol "Subscribe" (TIDAK diisi — tampilkan form terlihat saja, tombol non-fungsional). Bar bawah: "© 2026, Haven Supply Two.All right reserved." (seperti diekstrak; dirender "© 2026, Haven Supply Two. All right reserved.") + "Privacy Policy" / "Terms & Conditions" / "Site by Studio Example".
- Pop-up newsletter (fixed kanan bawah, panel abu-abu-biru pucat): heading "Sign up to our newsletter", teks "Be one of the first to hear about our latest news, collections and product arrivals.", field "Name" dan "Email" + tombol "Subscribe" + × di kanan atas — TIDAK ada segera setelah load kedua (yang dibuka ulang) dan muncul selama scrolling; waktu pemicu pastinya TIDAK diukur — DIBIARKAN — menutupi kolom newsletter footer dan sebagian kartu showroom kedua (tombol non-fungsional).
- Widget chat chat widget (fixed kanan bawah): launcher bundar dengan badge merah "1" + bubble notifikasi "Hi, we’re online to assist you. Let us know if you have any questions." — "Bree • Just now" (kemudian "Bree • 5m/6m/7m/8m" di tab-tab berikutnya) — bubble tumpang tindih dengan field Email pop-up (tampilkan launcher + bubble statis + catatan).
- Koleksi (/collections/all): judul browser "All – Haven Supply Two", heading halaman "All"; intro "Browse our New Zealand designed and crafted furniture, all made locally in a wide range of solid timbers, upholstery options and finishes. Tailoring each piece in our factory allows for a personalised touch that reflects your lifestyle and space."; filter "LIVING / DINING / BEDROOM" (TIDAK diklik); grid produk 15 kartu bernama (gambar + nama saja, TIDAK ADA harga di bawah kartu mana pun): "EBB BAR STOOL - TIMBER BACK - 650SH", "EBB BAR STOOL - BACKLESS - 650SH", "EBB BAR STOOL - TIMBER BACK - 750SH", "TIDAL ARM CHAIR", "EBB BAR STOOL - BACKLESS - 750SH", "DRIFT COFFEE TABLE - TIMBER", "DRIFT SQUARE COFFEE TABLE - TIMBER", "OLIVER SOFA - PRESET J/I/H/A/B/G/F/E" + tautan "Load More" (TIDAK diklik); di bawah grid section 4 langkah: "01 WORK WITH OUR TEAM", "02 SAMPLING", "03 CRAFTED TO ORDER", "04 DELIVERED BY US" + foto besar kursi kulit tan di pantai berbatu saat matahari terbenam (panel berlabel); teks langkah tentang membantu dari konsep sampai selesai, library material, tailoring di pabrik, dan layanan pengiriman Haven Supply Two sendiri (diringkas); footer standar (4 kolom yang sama dan form newsletter: Name, Email, "Subscribe").

## §8. FORMULIR

- Footer newsletter: field "Enter Name" dan "Enter Email Address" (required) + tombol "Subscribe" — tampilkan terlihat saja, tombol non-fungsional, TIDAK diisi.
- Pop-up newsletter: field "Name" dan "Email" + tombol "Subscribe" — tampilkan terlihat saja, tombol non-fungsional.
- TIDAK ADA form lain (404 tanpa form).

## §9. POPUP / OVERLAY

- TIDAK ADA banner/dialog cookie.
- Pop-up newsletter fixed kanan bawah (muncul selama scrolling; waktu pemicu TIDAK diukur).
- Widget chat chat widget fixed kanan bawah (launcher badge "1" + bubble "Bree • Just now").

## §10. PERILAKU / INTERAKSI

- Header hide-on-scroll-down / show-on-scroll-up (latar transparan → cream solid + teks gelap saat muncul kembali).
- Bar pengumuman TIDAK muncul kembali saat scroll-up.
- Gambar pertama "Our approach" berwarna penuh, 3 lainnya pudar/desaturasi (state aktif item 01) — TIDAK ADA timing perubahan state.
- Pop-up newsletter muncul selama scrolling (waktu pemicu TIDAK diukur).
- TIDAK ADA carousel, video atau animasi bergerak lain. TIDAK ADA durasi yang dapat ditiming.

## §11. RESPONSIVE / CATATAN TEKNIS

- Desktop 1919×998. Insiden: tab homepage pertama tertutup tak terduga di tengah halaman; homepage dibuka ulang di tab baru dan di-scroll lagi dari atas ke footer.

## §12. ANOTASI / PERBEDAAN YANG DICATAT

- /blog redirect ke /collections/all — BUKAN blog; file blog.html berisi koleksi toko.
- /contact 404 polos BERBEDA yang tidak bermerek ("Something went wrong.") — file contact-404.html terpisah dari 404.html bermerek.
- Kartu showroom kedua di "VISIT US" sebagian terlihat dan sebagian besar tertutup pop-up newsletter — heading/teks TIDAK terverifikasi; replika tampilkan sebagai panel berlabel kosong + catatan, JANGAN karang nama/alamat.
- TIDAK ADA harga di mana pun — pencarian "$" kosong; replika tidak menampilkan harga.
- TIDAK ADA alamat jalan, nomor telepon atau alamat email di homepage.
- Pop-up newsletter menutupi kolom newsletter footer dan sebagian kartu showroom kedua di situs asli — replika menampilkannya sebagai panel fixed dengan catatan.
- Bubble chat widget tumpang tindih dengan field Email pop-up di situs asli — direplikasi apa adanya.


### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---

| 1 | Header hide/show + latar transparan → cream | Scroll | Header bersembunyi saat scroll-down, muncul kembali saat scroll-up dengan latar cream solid | Tidak ditiming | Terverifikasi |
| 2 | Gambar Our approach aktif berwarna penuh | Load halaman | Gambar pertama berwarna penuh, 3 lainnya pudar/desaturasi (state aktif item 01) | Tidak ditiming | Terverifikasi |
| 3 | Pop-up newsletter muncul saat scrolling | Scroll | Pop-up muncul selama scrolling (tidak ada segera setelah load kedua) | Tidak ditiming | Terverifikasi |
| 4 | Perubahan state Our approach saat klik | Klik | Tidak diklik — perubahan state tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 5 | Efek hover (tautan/kartu/produk) | Hover | Tidak diuji — hovering/klik dilarang saat observasi | Tidak ditiming | BELUM terverifikasi |
| 6 | Loader / spinner | Load halaman | Tidak ada loader atau spinner; halaman ter-render langsung | Tidak ada | TIDAK ada |
| 7 | Carousel / video | Load halaman | Tidak ada carousel, video atau animasi bergerak lain | Tidak ada | TIDAK ada |
| 8 | Dialog cookie muncul | Load halaman | Tidak ada banner/dialog cookie di titik mana pun | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 2 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.