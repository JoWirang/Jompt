# Spesifikasi — Alder Systems North (batch 237, #1185)

Situs: https://aldersystemsnorth.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://aldersystemsnorth.example — tanpa redirect. Judul: "Alder Systems North Arlen Coast Enterprises | Trusted Business Group in Marivale".
- TIDAK ADA banner cookie, modal, pop-up, sign-in wall, atau bot check di homepage atau di kelima sub-halaman, di tahap mana pun. Satu-satunya elemen persisten adalah bar header/navigasi situs, yang tetap menempel di atas sepanjang scrolling. Tombol scroll-to-top bundar biru (panah ke atas) muncul di kanan bawah setelah scrolling ke bawah.
- TIDAK ADA H1 di homepage di listing halaman, dan tidak ada yang terlihat. Heading utama "Building Future, Together" adalah level 2.
- Hero, kiri: eyebrow "ARLEN COAST ENTERPRISES", heading besar "Building Future, Together", dan dua counter, "6 BUSINESS VERTICALS" dan "50+ YEARS OF LEGACY". Hero, kanan: visual besar berbentuk berlian yang berubah antar tangkapan (kosong pada pemuatan pertama, lalu berlian logo Alder Systems North besar, lalu kolase foto dalam segmen segitiga/berlian).
- Enam layanan unggulan (tanpa harga): Real Estate; Manufacturing; Automobile; Hospitality; Logistics; Research & Development. Tujuh merek (tanpa harga): ALDERFINE; ALDERPAVE; Aldertech; Grande Delvane; RONEL COAST; Lifestyle Villa; Coqueval. Tiga item berita: "Grand opening of Alder Systems North Enclave in Nuvara"; "Alder Systems North launches “Wings of Wonder” at Grand Delvane Resort"; "Alder Systems North Organises Free Health Check-up in Colvane". TANPA harga di mana pun. TANPA testimoni.
- Footer TANPA detail kontak: hanya logo Alder Systems North, tagline "The diversified business group focused on Building Communities and Shaping the future.", dan tiga kolom tautan — "QUICKLINKS" (Home, Who We Are, Careers, Contact Us), "WHAT WE DO" (Real Estate, Manufacturing, Automobile, Hospitality, Logistics, Research & Development), dan "GIVING BACK" (Mushtifund Saunstha, Disha Foundation, Sustainable Practices, Alder Systems North Community Connect). Tidak ada alamat, nomor telepon, alamat email, atau baris copyright di listing footer.
- Homepage: 0 video, 0 iframe di listing.
- /pricing /about /blog 404 situs H1 "This page doesn't seem to exist." SEEN + "Click here to go to the homepage"; /contact → /contact-us/ TANPA H1, H2 "Contact us" listing-only; /careers → /careers/ TANPA H1, H2 "Careers" SEEN.

## §2 Struktur halaman
- `index.html` — homepage (strip navy + header + hero tanpa H1 + counter + visual berlian + Who We Are/Our Legacy + What We Do + Our Brands + Our Partners + Giving Back + Careers + News and Updates + footer tanpa kontak; tombol scroll-to-top).
- `pricing.html` — 404 situs (H1 "This page doesn't seem to exist." + "Click here to go to the homepage"; judul "Page not found – Alder Systems North").
- `about.html` — 404 yang sama.
- `blog.html` — 404 yang sama.
- `contact.html` — TANPA H1; H2 "Contact us" listing-only + "Every business. Every contact. One page." + blok Group Head Office + formulir + pencarian + embed peta tertanam (1 iframe).
- `careers.html` — TANPA H1; H2 "Careers" SEEN + sub-nav + H2 "Your Career. Our Legacy." + "Our Visions and Mission" + "Six reasons people choose Alder Systems North".
- `style.css` — gaya (putih, biru #0274be; token terukur dari terminal).
- `script.js` — catatan + counter 2000ms + tombol scroll-to-top.

## §3 Homepage
- Strip navy gelap di paling atas, lalu header putih dengan logo "Alder Systems North ARLEN COAST ENTERPRISES" di kiri dan navigasi "Home, Who We Are, What We Do, Giving Back, Careers, Contact us".
- Hero kiri: eyebrow "ARLEN COAST ENTERPRISES"; H2 "Building Future, Together"; ringkasan (grup terpercaya terdiversifikasi, warisan lebih dari 50 tahun di real estate, manufaktur, otomotif, hospitality, logistik, dan research and development, membangun komunitas dan membentuk masa depan Marivale); counter "6 BUSINESS VERTICALS" dan "50+ YEARS OF LEGACY" (menghitung naik saat dimuat dan lagi setelah reload; tertangkap 0 dan 4+ segera setelah reload, lalu menetap di 6 dan 50+).
- Hero kanan: visual berlian (kosong → berlian logo Alder Systems North → kolase foto) — dibangun sebagai panel berlabel.
- H2 "Who We Are" — SEEN; H2 "Our Legacy" — SEEN (ringkasan: perjalanan grup dari awal yang sederhana, nilai-nilai, orang-orang, bisnis yang dibangun di Marivale; tautan "Discover More").
- H2 "What We Do" — SEEN (6 layanan, tanpa harga); H2 "Our Brands" — SEEN (7 merek, tanpa harga); H2 "Our Partners" — SEEN (5–6 logo mitra dilaporkan pending, baris tampak sebagai ruang putih kosong — dibangun sebagai area berlabel kosong).
- H2 "Giving Back" — SEEN (pendidikan, kesehatan, lingkungan); H3 "Education", "Health", "Environment" — SEEN.
- H2 "Careers" — SEEN; H2 "Join our team" — SEEN (gambar di kanan teks 540×254 dilaporkan pending, tetap menjadi persegi putih kosong — dibangun sebagai area berlabel kosong).
- H2 "News and Updates" — SEEN (3 item berita, tanpa harga).
- Footer: logo + tagline + H2 "GIVING BACK" + H2 "QUICKLINKS" + H2 "WHAT WE DO" + H2 "GIVING BACK" (kolom kedua) — TANPA detail kontak.

## §4 Sub-halaman
- /pricing: H1 "This page doesn't seem to exist." (level 1, SEEN). Salinan atas diringkas: tautan yang mengarah ke sini tampaknya rusak atau halaman mungkin telah dihapus, dengan tautan "Click here to go to the homepage". Halaman 404; header dan footer seperti di homepage; tidak ada pricing, rencana, atau harga. Dicoba ulang satu kali, hasil yang sama.
- /about: H1 "This page doesn't seem to exist." (level 1, SEEN). Kata-kata 404 yang sama seperti /pricing, dengan tautan ke homepage. Tidak ada konten about di alamat ini. Dicoba ulang satu kali, hasil yang sama.
- /blog: H1 "This page doesn't seem to exist." (level 1, SEEN). Kata-kata 404 yang sama, dengan tautan ke homepage. Tidak ada listing blog di alamat ini. Dicoba ulang satu kali, hasil yang sama.
- /contact (URL akhir /contact-us/, redirect dari /contact): TIDAK ADA H1. Heading atas di listing adalah "Contact us" (level 2), terdaftar tetapi tidak terlihat di screenshot — bagian atas halaman menampilkan area putih kosong besar di atas baris "Every business. Every contact. One page." Salinan atas diringkas: tempat menemukan orang atau tim yang tepat di semua perusahaan Alder Systems North; direktori kontak membawa setiap bisnis dan tim ke satu halaman. Blok Group Head Office (dari HTML mentah — lihat §12): "First Floor, Harbour Mansion, Main Road, opposite City Press, Old Quarter, Marivale 000001"; telepon "000 - 0000451"; email "hello@aldersystemsnorth.example"; jam "Monday – Friday: 9:00 AM – 6:00 PM IST; Saturday: 9:00 AM – 1:00 PM IST". Formulir "General Enquiry Form": Full Name, Email, Mobile Number, Organisation / Company, Enquiry Type (Real Estate, Manufacturing, Automobile, Hospitality, Inland Logistics, R&D Centre), Message (0/180); kotak pencarian "Search businesses, teams, or people…"; tautan "VIEW ALL"; embed peta tertanam (1 iframe) untuk head office.
- /careers (URL akhir /careers/, trailing slash): TIDAK ADA H1. Heading atas "Careers" (level 2, SEEN) dalam teks putih besar di atas foto banner lima orang di sekitar laptop. Bar sub-nav biru gelap: "Overview", "Working at Alder Systems North", "Learning Opportunities". H2 "Your Career. Our Legacy." Salinan atas diringkas: jadilah bagian dari warisan dan bangun karier yang membuat perbedaan; selama hampir lima dekade Alder Systems North telah tumbuh di real estate, manufaktur, otomotif, hospitality, logistik, dan research and development. Heading lanjutan: "Our Visions and Mission" dan "Six reasons people choose Alder Systems North"; tautan "Your journey starts here."

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 1 di HTML mentah (logo-video.mp4, autoplay muted loop playsinline — video logo). Iframe homepage: 0 di listing; 0 di HTML mentah. Gambar: 22 `<img>` di HTML mentah.
- Animasi teramati browser: dua counter hero menghitung naik saat dimuat dan lagi setelah reload (tertangkap 0 dan 4+ sebelum menetap di 6 dan 50+); visual berlian hero berubah antar tangkapan (kosong → berlian logo → kolase foto); kartu fade-in bertahap saat scrolling (Real Estate dan Manufacturing sepenuhnya opak sementara Automobile semi-transparan, lalu sepenuhnya terlihat; sama untuk kartu Giving Back); header tetap menempel di atas; tombol scroll-to-top muncul setelah scrolling. Durasi/timing persis tidak dapat diamati dari browser.
- Kegagalan pemuatan: pada pemuatan homepage pertama hero dan sebagian besar halaman di bawah header kosong putih/abu-abu; baris "OUR PARTNERS" 5–6 logo pending (ruang putih kosong); gambar bagian "Careers" homepage (540×254) pending (persegi putih kosong).
- Varian setelah reload: URL dan judul sama; header, heading hero, salinan, dan counter sama; visual hero pada saat tangkapan reload adalah berlian logo Alder Systems North besar bukan kolase foto; counter tertangkap di tengah hitungan (0 dan 4+) sebelum menetap di 6 dan 50+.

## §6 Warna dan tipografi (terukur dari terminal)
- Warna tersering di CSS (cache gabungan): #fff (65×), #ccc (25×), #000 (22×), #444 (15×), #0274be (biru, 9×), #06c, #db4c4c.
- Font: (nama font disamarkan: grotesk geometris, sans humanis, slab, sans netral).
- Container: max-width 1140px (tema) / 1024px / 1200px.
- Header: TIDAK ADA aturan position fixed/sticky untuk header di CSS situs; tidak ada class sticky di HTML mentah (header menempel di browser kemungkinan via JS tema).

## §7 Animasi — ringkasan
- Keyframes: CSS gabungan memuat ratusan nama @aldersystemsnorth dari library page builder/ekit (daftar lengkap di laporan terminal) — sebagian besar definisi library yang tidak dipakai halaman ini; animasi yang terpasang: eicon-spin 1.5s/2s linear infinite; ekit_ajax_spinner_rotation 1s linear infinite; fa-spin 1s steps(8)/2s linear; menu-animation .8s ease-out forwards; open-frame/open-toast 0.3s linear.
- Counter: data-duration="2000" (2 detik) di HTML mentah untuk kedua counter (data-to-value 6 dan 50, data-from-value 0).
- Kartu: data-settings animation "fadeInUp" (page builder, JS-driven, durasi tidak tercatat).
- Transisi: .4s (54×), .3s (30×), .15s, .2s, 1s, 0.5s, .6s, 5s, 2s. Easing tersering: ease-out (148×), ease-in (146×), ease (107×), ease-in-out (35×), linear (23×).
- prefers-reduced-motion: ADA (2 aturan) di CSS (no-preference + reduce).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header/nav menempel di atas (teramati browser) | tidak tercatat (tanpa aturan position di CSS) | tidak tercatat | Belum terverifikasi |
| 2 | Counter menghitung naik (6 dan 50+) | 2000ms (data-duration, terukur di HTML mentah) | tidak tercatat | Terverifikasi |
| 3 | 1 `<video>` di HTML mentah (logo-video.mp4, autoplay muted loop) | 1 `<video>` di HTML mentah | 1 `<video>` di HTML mentah | Terverifikasi |
| 4 | 0 `<iframe>` di HTML mentah (homepage) | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 5 | prefers-reduced-motion di CSS | ADA (2 aturan) di CSS | ADA (2 aturan) di CSS | Terverifikasi |
| 6 | Kartu fade-in bertahap saat scrolling (fadeInUp, JS-driven) | tidak tercatat (JS-driven) | tidak tercatat | Belum terverifikasi |
| 7 | Visual berlian hero berubah antar tangkapan | tidak tercatat (durasi tidak terukur) | tidak tercatat | Belum terverifikasi |
| 8 | Transisi umum di CSS | .4s / .3s (terukur di CSS) | ease-out | Terverifikasi |
| 9 | Tombol scroll-to-top muncul setelah scrolling (JS-driven) | tidak tercatat (JS-driven) | tidak tercatat | Belum terverifikasi |
| 10 | Tidak ada gerakan lain teramati | tidak ada gerakan teramati (teramati browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=6, B=4, X=0. Filled: 9/20.

## §9 Media
- Video: 0 di listing; 1 di HTML mentah (`<video data-id="c0728cb" ... autoplay muted loop playsinline><source src="https://aldersystemsnorth.example"></video>`). Iframe homepage: 0 di listing; 0 di HTML mentah. Gambar: 22 `<img>` di HTML mentah.
- Halaman contact: 1 iframe (embed peta tertanam untuk head office) — dibangun sebagai panel berlabel.

## §10 Testimoni
- Tidak ada bagian testimoni dan tidak ada nama testimoni di homepage.

## §11 Harga
- Tidak ada produk dan tidak ada harga di mana pun di homepage maupun sub-halaman.

## §12 Catatan dan perbedaan
- **Terminal OK:** homepage 201.306 byte; CSS 1 file (cache gabungan), 561.218 karakter. H1 mentah ×0; video mentah 1; iframe mentah 0 (homepage); img mentah 22. Halaman contact 297.389 byte.
- **Raw vs browser — video:** listing 0 video; HTML mentah 1 video (logo-video.mp4, autoplay muted loop) — dibangun sebagai panel berlabel.
- **Raw vs browser — blok kontak:** laporan observasi merangkum "Group Head Office di Alder Systems North House, Northbay, Marivale; jam Senin–Sabtu 9:00 AM–6:00 PM; email hello@aldersystemsnorth.example; formulir Full Name/Email/Phone Number/Message". TIDAK SATU PUN versi itu yang muncul di HTML mentah halaman contact: yang ada adalah "Group Head Office Address First Floor, Harbour Mansion, Main Road, opposite City Press, Old Quarter, Marivale 000001; Telephone 000 - 0000451; Email hello@aldersystemsnorth.example; Working Hours Monday – Friday: 9:00 AM – 6:00 PM IST, Saturday: 9:00 AM – 1:00 PM IST; formulir Full Name / Email / Mobile Number / Organisation / Company / Enquiry Type / Message". ("Alder Systems North House" adalah Registered Office Manufacturing & Microfine, 4th Floor, Lagoon Road, Marivale — bukan Group Head Office; "Northbay, Marivale" tidak muncul sebagai alamat head office; "hello@aldersystemsnorth.example" 0 kemunculan di HTML mentah.) Build mengikuti HTML mentah.
- **Header:** tetap menempel di browser tetapi TIDAK ADA aturan position untuk header di CSS → §8A R1 = 0 per preseden 8peach b229.
- **Counter:** durasi 2000ms terukur dari data-duration di HTML mentah (bukan tebakan interval browser).
- **Judul tab:** homepage "Alder Systems North Arlen Coast Enterprises | Trusted Business Group in Marivale"; /pricing /about /blog "Page not found – Alder Systems North"; /contact "Contact Us & Office Locations | Alder Systems Northbay"; /careers "Careers & Job Opportunities | Alder Systems Northbay".
- **Redirect:** /contact → /contact-us/; /careers → /careers/ (trailing slash); /pricing /about /blog tanpa redirect.
- **§8A counts:** V=6, B=4, X=0. Filled: 9/20.
