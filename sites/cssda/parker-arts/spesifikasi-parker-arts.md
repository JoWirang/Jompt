# Spesifikasi — Halcyon Co Lab (batch 244, #1216)

Situs: https://halcyoncolab.example Observasi visual 29 Nov 2026 (Environment 2; Environment 1 diblokir Cloudflare Turnstile); inspeksi terminal 29 Nov 2026 (DIBLOKIR — Cloudflare, BELUM TERAMATI).

## §1 Ringkasan
- Homepage: https://halcyoncolab.example — judul "Halcyon Co Lab | Shows, Events, Classes & Venues in Halcyon Co Lab".
- Banner teal gelap di paling atas ("SUPPORT THE Halcyon Co Lab IN Halcyon Co Lab >" / "BECOME A Halcyon Co Lab MEMBER >" + tombol "×"), tidak fixed; bar ungu di bawahnya ("search", "member login", "join our newsletter", "gift vouchers", "cart"); header putih fixed ("Halcyon Co Lab" + navigasi "shows & events", "classes & camps", "venue rentals", "support", "about").
- Hero: foto besar — putih kosong pada pemuatan pertama, setelah Home SEEN penari balet berkostum putih untuk The Nutcracker, 4 dot carousel di bawah, dot kedua terisi.
- H1 beranda: TIDAK ADA.
- Kategori beranda (H3): "shows & events", "classes & camps", "weddings", "gallery exhibits", "public art", "community events".
- Featured Events (H2): "The Nutcracker" (Dec 11-14, 2025, Lumen Hall), "A Snowbound Holiday Revue" (Dec 18-21, 2025, Lumen Hall), "Sunny Days" (Jan 16-18, 2026, Lumen Hall).
- Our Venues (H2): "Lumen Hall", "The Schoolhouse".
- Newsletter (H2 "be in the know"): "Sign up for our newsletter to stay up-to-date on all things Halcyon Co Lab!", kolom "EMAIL", tombol "Submit".
- Footer: H2 "Quick Links", H2 "Our Venues"; "Lumen Hall", "4200 Juniper Ridge Avenue", "Halcyon Co Lab, ST 00000", "555-0148", "hello@halcyoncolab.example"; "The Schoolhouse", "118 E. Orchard Street", "Halcyon Co Lab, ST 00000"; "© 2025 Halcyon Co Lab, Town of Halcyon Co Lab", "Privacy Policy".
- Jumlah video dan iframe dari listing halaman: 0 video, 0 iframe.
- /pricing, /about, /blog, /careers: halaman 404 (H1 TIDAK ADA; H2 listing-only "Sorry! The page you're looking for doesn't seem to be here anymore!").
- /contact: redirect ke /contact-us/ (H1 "Email Us" SEEN, H4 sub-heading, formulir Name/Email/Phone/Reason for Contacting Us).

## §2 Struktur halaman
- `index.html` — beranda (banner teal + bar ungu + header fixed + hero Nutcracker + kategori + Featured Events + Our Venues + newsletter + footer).
- `pricing.html` — halaman 404 (tanpa H1; H2 listing-only "Sorry! ...").
- `about.html` — halaman 404 (tanpa H1; H2 listing-only "Sorry! ...").
- `blog.html` — halaman 404 (tanpa H1; H2 listing-only "Sorry! ...").
- `contact.html` — halaman CONTACT (H1 "Email Us" + H4 + formulir + fakta kontak + H2 "Important info").
- `careers.html` — halaman 404 (tanpa H1; H2 listing-only "Sorry! ...").
- `style.css` — gaya (banner teal; bar ungu; header putih sticky; aksen tidak terukur — terminal diblokir).
- `script.js` — catatan + tombol tutup banner.

## §3 Homepage
- Atas seperti SEEN: banner teal gelap "SUPPORT THE Halcyon Co Lab IN Halcyon Co Lab >" / "BECOME A Halcyon Co Lab MEMBER >" dengan "×" di kanan atas; bar ungu "search", "member login", "join our newsletter", "gift vouchers", "cart"; header putih dengan logo "Halcyon Co Lab" dan navigasi "shows & events", "classes & camps", "venue rentals", "support", "about"; di bawahnya foto hero besar.
- H1: TIDAK ADA. Tidak ada H1 yang SEEN dan tidak ada yang muncul di listing halaman.
- Ringkasan: beranda menampilkan Halcyon Co Lab sebagai sumber pertunjukan, acara, kelas, dan venue di Halcyon Co Lab, diorganisir per kategori, dengan sejumlah kecil acara musiman unggulan, dua venue, dan pendaftaran newsletter.
- Heading dalam urutan halaman: H3 "shows & events", H3 "classes & camps", H3 "weddings", H3 "gallery exhibits", H3 "public art", H3 "community events", H2 "Featured Events", H3 "The Nutcracker", H3 "A Snowbound Holiday Revue", H3 "Sunny Days", H2 "Our Venues", H3 "Lumen Hall", H3 "The Schoolhouse", H2 "be in the know", H2 "Quick Links" (footer), H2 "Our Venues" (footer, kemunculan kedua) — semua SEEN.
- Produk/layanan: kategori (6 nama di atas); Featured Events dengan tanggal dan venue (3 acara di atas); venue Lumen Hall dan The Schoolhouse. Harga: tidak ada — tidak ada harga yang SEEN untuk acara unggulan atau kategori mana pun, dan tidak ada yang muncul di listing halaman.
- Testimoni: tidak ada.
- Footer: string persis di §1; tidak ada email selain hello@halcyoncolab.example, tidak ada alamat selain dua alamat venue di atas.
- Area kosong: hero putih kosong pada pemuatan pertama; area banner gelap di halaman 404 tampak kosong di screenshot.

## §4 Sub-halaman
- /pricing: H1 TIDAK ADA — halaman 404. H2 listing-only "Sorry! The page you're looking for doesn't seem to be here anymore!" (tidak terlihat di screenshot). Tautan "TAKE ME HOME >" dan "CONTACT >" di listing.
- /about: H1 TIDAK ADA — halaman 404, identik dengan /pricing.
- /blog: H1 TIDAK ADA — halaman 404, identik dengan /pricing.
- /contact: redirect ke /contact-us/; H1 "Email Us" (level=1, SEEN); H4 "We would love to hear from you! Fill out the form below and we'll get back to you as soon as we can." (SEEN); kolom formulir "Name", "Email", "Phone", "Reason for Contacting Us" (SEEN); fakta kontak "Halcyon Co Lab", "4200 Juniper Ridge Avenue", "Halcyon Co Lab, ST 00000", "hello@halcyoncolab.example", "555-0148" (SEEN); heading "Important info" SEEN di tepi bawah screenshot atas, teks bodinya listing-only dan tidak diberikan di laporan.
- /careers: H1 TIDAK ADA — halaman 404, identik dengan /pricing.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; HTML mentah tidak dapat diambil (terminal diblokir). Iframe: 0 di listing; HTML mentah tidak dapat diambil.
- Animasi teramati browser: carousel hero ditandai 4 dot, dot kedua terisi setelah Home; tidak ada pergantian slide yang diamati antar screenshot dan tidak ada durasi yang diklaim. Tidak ada gerakan atau animasi lain yang diamati.
- Kegagalan: Environment 1 diblokir Cloudflare Turnstile (tidak pernah hilang, verifikasi lalu reset berulang, tab t1 lalu tidak terbaca); observasi selesai di Environment 2 tanpa bot check. Hero putih kosong pada pemuatan pertama. Area banner gelap halaman 404 tampak kosong di screenshot.

## §6 Warna dan tipografi (terukur dari terminal)
- Terminal DIBLOKIR (Cloudflare "Just a moment..." pada kedua percobaan) — tidak ada nilai CSS yang terukur. Warna di build dipilih mengikuti deskripsi observasi (banner teal gelap, bar ungu, header putih) dan BUKAN nilai terukur.
- Font: tidak tercatat (tidak ada CSS yang dapat diambil).

## §7 Animasi — ringkasan
- Keyframes di CSS: tidak tercatat (tidak ada CSS yang dapat diambil — terminal diblokir).
- Durasi terukur: tidak ada — terminal diblokir, dan browser tidak mengamati durasi apa pun.
- Easing: tidak tercatat.
- prefers-reduced-motion: tidak tercatat (tidak ada CSS yang dapat diambil).
- Header: fixed teramati di browser (bar ungu + header putih tetap di atas saat scroll); banner teal atas TIDAK fixed (tidak terlihat setelah scroll pertama). Tidak ada aturan position di CSS yang dapat diverifikasi — terminal diblokir.
- Carousel hero: 4 dot, dot kedua terisi setelah Home; interval auto-advance tidak tercatat; dot di replika statis.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header tetap di atas (fixed) | tidak tercatat (header fixed teramati di browser; tidak ada aturan position di CSS — terminal diblokir Cloudflare) | tidak tercatat | Belum terverifikasi |
| 2 | Banner teal atas (tidak fixed) | tidak berlaku (banner tidak fixed — tidak terlihat setelah scroll pertama, teramati di browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 3 | Carousel hero (4 dot) | tidak tercatat (tidak ada pergantian slide yang diamati; interval tidak tercatat) | tidak tercatat | Belum terverifikasi |
| 4 | 0 `<video>` di listing | tidak tercatat (0 video di listing, terverifikasi di listing; HTML mentah tidak dapat diambil — terminal diblokir) | tidak tercatat | Belum terverifikasi |
| 5 | 0 `<iframe>` di listing | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 6 | prefers-reduced-motion di CSS | tidak tercatat (tidak ada CSS yang dapat diambil — terminal diblokir Cloudflare, BELUM TERAMATI) | tidak tercatat | Belum terverifikasi |
| 7 | Foto hero kosong saat pemuatan pertama | tidak tercatat (hero putih kosong lalu muncul setelah Home; durasi tidak tercatat) | tidak tercatat | Belum terverifikasi |
| 8 | H2 404 listing-only | tidak tercatat (hitungan heading bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 9 | Formulir newsletter ("be in the know") | tidak tercatat (formulir statis; bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 10 | Tidak ada animasi lain yang teramati | tidak berlaku (tidak ada animasi lain yang teramati di luar carousel hero, teramati di browser) | tidak berlaku (tidak ada gerakan lain) | Terverifikasi |

§8A counts: V=2, B=8, X=0. Filled: 4/20.

## §9 Media
- Video: 0 di listing; HTML mentah tidak dapat diambil (terminal diblokir). Iframe: 0 di listing; HTML mentah tidak dapat diambil.
- Area kosong: hero putih kosong pada pemuatan pertama; area banner gelap halaman 404 tampak kosong di screenshot.

## §10 Testimoni
- TIDAK ADA testimoni dan TIDAK ADA nama testimoni yang SEEN atau listing-only.

## §11 Harga
- TIDAK ADA harga yang SEEN atau listing-only.

## §12 Perbedaan dan catatan
- Terminal DIBLOKIR — Cloudflare Turnstile ("Just a moment...") di Environment 1 dan di curl terminal pada kedua percobaan (homepage yang terambil hanya 1.949 / 3.316 byte halaman challenge); tidak ada nilai CSS, H1 mentah, video mentah, atau iframe mentah yang dapat diambil. Build mengikuti observasi browser Environment 2.
- Raw vs browser — tidak ada perbandingan mentah yang dapat dibuat (terminal diblokir).
- H2 404 "Sorry! The page you're looking for doesn't seem to be here anymore!" listing-only (tidak terlihat di screenshot) — build memakai teks listing sebagai heading halaman 404, menunggu Moy.
- Per-visit Ray ID Cloudflare (Environment 1) tidak dibangun dan tidak dimasukkan ke SPOT.
- /contact redirect ke /contact-us/ — build memakai konten halaman itu untuk contact.
- Tidak ada literal "USD" di situs ini; tidak ada harga dengan simbol "$" di situs ini.
