# SPESIFIKASI REPLIKA — Pebble Craft West

- URL: https://pebblecraftwest.example
- Jenis situs: E-commerce lampu handmade (hosted commerce), Slate Hills, Kanada
- Tanggal observasi: 27 Nov 2026 (04:58–05:16 +03), viewport desktop 1919×998; homepage dibuka, di-reload sekali, di-scroll atas ke bawah section demi section dan kembali ke atas; kelima path dibuka di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Pebble Craft West
- URL: https://pebblecraftwest.example
- Jenis situs: E-commerce lampu handmade
- Tanggal observasi: 27 Nov 2026 (04:58–05:16 +03), viewport desktop 1919×998

## §2. PETA SITUS

Homepage etalase lengkap. Kelima sub-path 404 — empat halaman “Page not found” bermerek situs, /contact halaman error polos bergaya server.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (tanpa redirect) |
| Pricing | /pricing | 404 bermerek (“Page not found”) |
| About | /about | 404 bermerek (identik) |
| Blog | /blog | 404 bermerek (identik; navigasi situs menyebut section ini “Journal”, bukan “Blog”) |
| Contact | /contact | 404 BERBEDA tanpa merek (“Something went wrong.”) |
| Careers | /careers | 404 bermerek (identik) |

- TIDAK ADA dialog cookie di homepage atau kelima sub-page.
- Panel bawah persisten “FROM THE STUDIO” (~160 px) ada di homepage DAN halaman 404 — dibiarkan tidak disentuh.

## §3. PALET WARNA

- Latar: tekstur cream / kertas perkamen hangat (#F4EEDC perkiraan)
- Teks: slate-blue/grey gelap (#3A4550 perkiraan)
- Aksen: script/italic hangat; tombol gelap; panel bawah cream

## §4. TIPOGRAFI

- Heading: tipe display serif elegan
- Label: sans-serif small-capitals
- Aksen script/italic pada kata “shopping”, “All”, “Here”, “More”, “dreaming”

## §5. LAYOUT UMUM

- Berpusat, lapang, editorial, margin lebar; header sticky; foto full-width; daftar produk horizontal; footer newsletter + kolom tautan + strip bawah (tertutup panel bawah).

## §6. URUTAN SECTION PER HALAMAN

- Homepage (index.html): Header sticky → hero foto workshop → “Pebble Craft West” + intro → “OUR BESTSELLERS” (5 produk) → “FEATURED EDIT” → “THE INDEX” → “DINNER PARTY” → “TRADE PROGRAM” → “JOURNAL” → footer/newsletter → panel bawah “FROM THE STUDIO” persisten.
- 404 bermerek (404.html): header (tanpa switch dreaming-mode) → “404” + “Page not found” + “CONTINUE shopping” → newsletter/footer → panel bawah.
- 404 tanpa merek (contact-404.html): halaman putih polos “Something went wrong.”

## §7. PER SECTION

### Header (sticky — masih terlihat di bawah halaman)
- Kiri: “Shop 50”, “Collections”, “About”, “Journal 04”, “Trade” (TIDAK diklik)
- Tengah: wordmark “Pebble Craft West”
- Kanan: “World:” dengan switch “Toggle dreaming mode” diatur ke “AWAKE” (TIDAK digunakan — replika tampilkan switch non-fungsional + catatan), lalu “Search”, “Account”, “Cart” (TIDAK diklik)
- Tautan “SKIP TO content” ada di struktur halaman.

### Hero
- Foto full-width, hampir setinggi penuh: rak workshop penuh cetakan plester putih, kendi dan bentuk sculptural dalam nuansa beige/cream hangat, cetakan besar di foreground (panel berlabel). TIDAK ADA heading yang ditumpangkan di atas foto itu sendiri.
- Saat load pertama foto hero sangat blur/lembut; setelah reload dan kembali ke atas foto tampak lebih tajam, meskipun tetap bergaya soft-focus — konsisten blur-up/fade-in saat load; TIDAK ADA layar loader, spinner atau durasi yang ditiming — replika pakai efek blur-ke-tajam CSS sederhana + catatan.
- Tepat di bawahnya, heading “Pebble Craft West” dan “An artful approach to lighting — made among the orchards and escarpments of the Slate Hills, our collections find their origins in the gardens, and the fields beyond.”

### “OUR BESTSELLERS”
- Slider/daftar horizontal berisi lima produk bernomor, masing-masing foto produk di atas cream (panel berlabel) + nama + HARGA NYATA:
- 01. “ARTIST'S EDITION - NOELLE SCONCE” — “Regular price From $665.00”
- 02. “ADELE CHANDELIER” — “Regular price From $1,166.00”
- 03. “MARGOT” — “Regular price $637.00”
- 04. “ROSALIE TABLE LAMP” — “Regular price $451.00”
- 05. “CELINE PENDANT” — “Regular price From $737.00”
- TIDAK ADA harga sale yang ditampilkan. Footer menyatakan “UNITED STATES ( US dollar)” — per keputusan Jo, literal “USD” ditulis deskriptif “US dollar” di build; literal dicatat di spec §12 + laporan beda.
- TIDAK ADA kontrol carousel yang digunakan dan TIDAK ADA gerakan otomatis baris ini yang teramati saat scrolling.

### “FEATURED EDIT”
- Heading “FEATURED EDIT”, teks diringkas: koleksi sconce dirancang membawa kehangatan dan karakter ke tempat berkumpul dan sconce “leans in”, menerangi sudut, karya seni, cermin dan ruangan dengan cahaya lembut; tombol/tautan “” (TIDAK diklik).
- Foto pendamping, terlihat jelas: interior dapur/ruang makan hangat dengan meja kayu, bangku, sideboard bermuka marmer hijau, pendant/sconce plester, tanaman dan seni berbingkai (panel berlabel).
- Dua hotspot “Show product” ada di struktur halaman (TIDAK diklik — replika tampilkan hotspot non-fungsional + catatan).

### “THE INDEX”
- Daftar serif berpusat di atas cream polos, dengan jumlah: “Sconces 24”, “Pendants 15”, “Flush Mounts 08”, “Table Lamps 09”, “Floor Lamps 04”, “Candlelight 03”, tautan “” (TIDAK diklik).
- Ilustrasi kecil bergaris kucing di keranjang terlihat di kanan atas di beberapa tampilan yang di-scroll. Bingkai gambar kosong yang ornate muncul di kanan section ini di satu tampilan.

### “DINNER PARTY”
- Heading “DINNER PARTY”, teks “Guests will be arriving in 30 minutes! Let's set the table before they get here. How would you like to decorate it? Simply drag the objects and place them in the room.”
- Objek-objek kecil yang difoto — vas, lampu, candelabra, buah, buku, kursi dan objek meja serupa — tersebar di latar cream, siap di-drag. TIDAK ADA yang di-drag, jadi TIDAK ADA gerakan yang terlihat — replika tampilkan objek sebagai item statis + catatan.
- Gambar ruangan besar di belakang section ini dilaporkan masih loading (“pending”) saat capture dan TIDAK ter-render di screenshot — replika pakai panel berlabel kosong + catatan.

### “TRADE PROGRAM”
- Heading “TRADE PROGRAM”, teks diringkas: program tersedia untuk interior designer, arsitek, hotelier dan profesional kreatif, menawarkan jalur langsung ke studio dari konsep hingga instalasi; tautan “” (TIDAK diklik).
- Saat di-scroll melewatinya teks tampak sangat pucat/kontras rendah terhadap cream, dan gambar full-width besar di bawahnya dilaporkan masih loading dan tampak sebagai cream kosong — tidak dapat dikonfirmasi apakah itu mid-fade-in, gambar lambat, atau keduanya — replika pakai teks pucat + panel berlabel kosong + catatan.

### “JOURNAL”
- Heading “JOURNAL”, teks “A collection of readings, series, and notes exploring the art of lighting.”, label “THE LIGHT EDIT”, heading artikel “A New World of Pebble Craft West”, teks pembuka tentang Tahun Baru sebagai waktu untuk merangkul awal yang segar, tautan “” dan “” (TIDAK diklik).
- Gambar artikel pusat TIDAK ter-render di screenshot — tampil sebagai persegi placeholder abu-abu-cream datar, browser melaporkan gambar itu masih loading — replika pakai panel berlabel kosong + catatan.

### Footer / newsletter
- Heading “NEWSLETTER” — “Be the first to discover new collections, studio updates, and stories from behind the scenes.” “Enjoy 10% off your first order.”, field “Email Address” dan tombol “” (TIDAK diisi/dikirim), catatan “By clicking ‘Submit’ you agree to our Privacy Policy and Terms and Conditions.”
- Kolom tautan: “SHOP” (All Products, Collections, New Arrivals, Finishes, Lighting, Merch, Gift Card), “DISCOVER” (About, Journal, Trade, Contact, Instagram), “CUSTOMER CARE” (FAQ, Pebble Craft West Policy, Warranty, Material & Care) — tautan TIDAK diklik.
- Strip bawah, dalam teks halaman: “UNITED STATES ( US dollar)”, “TERMS & CONDITIONS”, “PRIVACY POLICY”, “HANDMADE IN SMALL BATCHES”, “SLATE HILLS, CANADA”, “hello@pebblecraftwest.example”, “BY APPOINTMENT ONLY”, “© 2026 Pebble Craft West |”, “SITE BY NORTHLIGHT STUDIO” — strip bawah dapat dibaca di teks halaman tetapi TIDAK terlihat secara visual karena panel bawah.

### Panel bawah PERSISTEN (bukan dialog cookie)
- Dialog “BANNER Form” di sepanjang bawah viewport di homepage dan halaman 404, menutupi kira-kira 160 px bawah termasuk strip bawah footer.
- Isi: “FROM THE STUDIO”, “Occasional letters from our workshop—new collections, behind-the-scenes moments, and thoughtful updates from Pebble Craft West.”, field “Your Email”, tombol “SIGN UP” dan “×” penutup di kanan atas. DIBIARKAN TIDAK DISENTUH — replika tampilkan dengan tombol non-fungsional + tombol close berfungsi + catatan.

### 404 bermerek (dipakai /pricing, /about, /blog, /careers)
- Judul tab “404 Not Found – Pebble Craft West”. Halaman 404 cream bermerek dengan header dan footer yang sama: “404” kecil, heading serif besar “Page not found”, tautan “” (TIDAK diklik), lalu newsletter/footer dan panel “FROM THE STUDIO”.
- Catatan: header 404 TIDAK menyertakan switch “World: AWAKE” dreaming-mode yang terlihat di homepage.
- /blog: navigasi situs sendiri menyebut section ini “Journal”, bukan “Blog”. TIDAK ADA konten pricing/about/blog/careers.

### 404 tanpa merek (dipakai /contact → contact-404.html)
- Judul tab hanya “404 Not Found”. Halaman putih polos dengan segitiga peringatan kuning dan teks “Something went wrong.”, “What happened?” / “404 Not Found”, “What can I do?” / “• Return to the previous page.” Tanpa header, footer, branding atau panel newsletter situs.

## §8. KOMPONEN & INTERAKSI

- Header sticky; switch dreaming-mode non-fungsional (tetap “AWAKE”).
- Hero blur-ke-tajam saat load (CSS).
- Scroll reveal sederhana (durasi tidak ditiming).
- Hotspot “Show product”: non-fungsional. Objek DINNER PARTY: statis.
- Panel bawah: tombol “SIGN UP” non-fungsional; tombol “×” menutup panel.
- Form newsletter: terlihat saja, tombol non-fungsional.

## §9. ALUR

- Load (hero blur → tajam) → scroll melalui bestseller, featured edit, index, dinner party, trade, journal → footer/newsletter → panel bawah persisten → kelima path = 404 (4 bermerek, 1 tanpa merek).

## §10. RESPONSIF

- Tidak teramati di luar viewport desktop 1919×998. Replika memakai layout desktop; di layar kecil kolom menumpuk.

## §11. YANG TIDAK ADA

- TIDAK ADA dialog cookie, TIDAK ADA loader, TIDAK ADA carousel autoplay, TIDAK ADA video, TIDAK ADA efek hover yang teramati, TIDAK ADA harga sale, TIDAK ADA konten nyata di /pricing /about /blog /contact /careers (hanya 404).

## §12. YANG BELUM PASTI

- Durasi animasi tidak ada yang ditiming. Teks Trade pucat: mid-fade-in vs gambar lambat tidak dapat dikonfirmasi. Gambar ruangan DINNER PARTY, gambar Trade dan gambar artikel Journal masih loading (“pending”) saat capture.
- Literal footer situs: “UNITED STATES ( USD)” — di build ditulis deskriptif “US dollar” per keputusan Jo.
- Strip bawah footer dibaca dari teks halaman, tidak terlihat secara visual (tertutup panel bawah).

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Hero blur-up / fade-in saat load | Page load | Foto hero sangat blur/lembut saat load pertama, lebih tajam setelah reload dan kembali ke atas — konsisten blur-up/fade-in; tidak ada layar loader/spinner/durasi yang ditiming | tidak tercatat | Terverifikasi |
| 2 | Section muncul saat scroll | Scroll | Section muncul ke tampilan saat di-scroll | 0.6s cubic-bezier(0, 0, .3, 1) fade-in/slide-in (.scroll-trigger, --duration-extra-long) | Terverifikasi |
| 3 | Teks Trade pucat (scroll fade-in?) | Scroll | Teks Trade tampak sangat pucat/kontras rendah saat di-scroll melewatinya; gambar di bawahnya cream kosong (mid-fade-in vs gambar lambat tidak dapat dikonfirmasi) | 0.6s cubic-bezier(0, 0, .3, 1) (scroll-trigger fade-in generik — sama seperti baris 2; tidak dapat dipastikan apakah teks pucat itu mid-fade atau gambar lambat) | BELUM terverifikasi |
| 4 | Drag-and-drop DINNER PARTY | Drag | Objek tersebar siap di-drag; TIDAK ADA yang di-drag, jadi TIDAK ADA gerakan yang terlihat | tidak tercatat | BELUM terverifikasi |
| 5 | Slider bestseller auto-advance | Page load / scroll | Tidak ada kontrol carousel yang digunakan dan tidak ada gerakan otomatis baris ini yang teramati saat scrolling | tidak tercatat | BELUM terverifikasi |
| 6 | Loader screen | Page load | TIDAK ADA layar loader, spinner atau durasi yang ditiming yang terlihat | tidak tercatat | TIDAK ada |
| 7 | Video autoplay | Page load | TIDAK ADA video yang terlihat diputar | 6 <video> di HTML mentah: 2 ss-bg-video autoplay + muted + loop + playsInline (awake + dreaming), 1 c-image-list default-video autoplay + muted + loop + playsInline, 1 dreaming-video loop + muted + playsInline tanpa autoplay, 2 video muted + playsInline preload="none" tanpa autoplay | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 2 gerakan. Belum teramati: 3 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.
