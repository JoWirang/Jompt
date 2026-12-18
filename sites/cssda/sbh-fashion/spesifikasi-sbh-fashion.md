# Spesifikasi — Loom & Field Systems (batch 236, #1179)

- Situs: https://loomfieldsystems.example
- URL akhir homepage: https://loomfieldsystems.example (tidak ada redirect yang teramati). Judul: "Home - Loom & Field Systems".
- Observasi visual: 29 Nov 2026. Inspeksi terminal: 29 Nov 2026 (OK).

## §1 Panel pemblokir
- Hanya satu panel pemblokir yang terlihat, dan panel itu tidak pernah ditutup, diklik, atau ditutup paksa. Di homepage, About Us, dan halaman Contact, banner cookie biru gelap tetap menempel di bawah viewport sepanjang scrolling, tekanan tombol Home, dan reload. Teks: "We use cookies to improve your experience on our site. By using our site, you consent to cookies." Banner menampilkan tombol "Preferences", "Reject", dan "Accept All", serta tautan "consent plugin".
- Tidak ada banner cookie, modal, pop-up, sign-in wall, atau bot check lain yang muncul di keenam halaman mana pun. Ketiga sub-halaman yang gagal tidak menampilkan banner sama sekali, karena hanya halaman error the CMS polos yang dimuat.
- Pengguliran dalam langkah ~0,7 layar bekerja dari atas ke footer. Header tetap terlihat di atas saat scrolling. Menekan Home satu kali TIDAK mengembalikan tampilan ke atas: tampilan tetap di sekitar area testimoni/newsletter/footer. Reload homepage satu kali mengembalikannya ke atas.

## §2 URL akhir dan judul tab
- Homepage: https://loomfieldsystems.example — "Home - Loom & Field Systems".
- /pricing: https://loomfieldsystems.example — "Page Not Found - Loom & Field Systems".
- /about: redirect ke https://loomfieldsystems.example — "About Us - Loom & Field Systems".
- /blog: https://loomfieldsystems.example — "Page Not Found - Loom & Field Systems".
- /contact: redirect ke https://loomfieldsystems.example (trailing slash) — "Contact - Loom & Field Systems".
- /careers: https://loomfieldsystems.example — "Page Not Found - Loom & Field Systems".

## §3 Homepage
- Bagian atas: header putih dengan "About Us", "Clients", "Our Offerings", dan "Job Board" di kiri, logo "LFS" di tengah, "LFS+" dan tombol gelap "Contact" di kanan. Di bawahnya, baris kecil "A BOUTIQUE STAFFING AGENCY FOR FASHION AND LIFESTYLE BRANDS.", diikuti H1 besar dan dua tombol "Find The Talent You Need" dan "Find Your Opportunity". Deretan foto potret sebagian terlihat di bawah viewport pertama.
- H1 teks persis: "WE CONNECT UNRIVALED TALENT WITH UNBELIEVABLE OPPORTUNITY." — SEEN.
- Ringkasan laporan: situs menyajikan Loom & Field Systems sebagai agensi staffing butik fashion dan lifestyle, bekerja dengan merek dan kandidat terkemuka di peran freelance, full-time, dan eksekutif, dengan pengalaman panjang, rekor penempatan besar, dan jangkauan internasional; bagian newsletter mengundang pengunjung bergabung untuk wawasan industri dan saran karier.
- Heading dalam urutan halaman: H1 "WE CONNECT UNRIVALED TALENT WITH UNBELIEVABLE OPPORTUNITY." (SEEN); H2 "WE WORK WITH THE BEST IN THE INDUSTRY" (SEEN); H2 "OUR OFFERINGS" (SEEN); H3 "Freelance" (SEEN — samar dulu, lalu lebih jelas); H3 "Full-Time" (SEEN); H3 "Executive Search" (SEEN); H2 "OUR IMPACT IN NUMBERS" (SEEN); H2 "CLIENTS" (SEEN); H2 "THEY CHOOSE LFS" (SEEN); H2 "FOR CANDIDATES AND EMPLOYERS" (SEEN); H2 "THE TEAM" (listing-only — tidak terlihat di screenshot); H2 "JOIN OUR NEWSLETTER" (SEEN); Footer H2 "LFS" (logo — SEEN); H2 "LFS+" (SEEN); H2 "Explore" (SEEN); H2 "Connect With Us" (SEEN); H2 "Stay In The Know" (SEEN).
- Produk/layanan: ini agensi staffing, bukan toko; tidak ada produk dan tidak ada harga yang ditampilkan di mana pun. Layanan unggulan adalah "Freelance", "Full-Time", dan "Executive Search", plus "LFS+". Fakta kunci: "40+ YEARS IN BUSINESS", "1.2K+ CANDIDATES PLACED", "35+ YEARS SERVING FASHION, BEAUTY & RETAIL", dan "12K+ CANDIDATES IN OUR DATABASE".
- Nama/logo klien di listing: Maison Verel, Northpine, Atelier Sorrow, Kestrel & Vane, Lumen Row, Corvo Studio, Halden Goods, Ivory Tide, Petal Works, Marlowe House, Brightfold, Saffron Lane, Oakmere, Velvet Ash, Quarry Club (terdaftar dua kali di listing halaman), dan lainnya.
- Nama testimoni saja (tidak ada teks testimoni yang dikutip): Ava Linden, Sela Marr, Cora Vance, Sofia Kerr, Lena Shore, Aria Celle, Hari Dane, Nia Soren, Jonah Ziel, Milo Hart, Remy Ash, Sunny Hale, Lin Brook. Yang terlihat secara visual di karusel selama scroll adalah Ava Linden (slide 1) dan Lena Shore (slide 5); nama-nama lain listing-only. Isi kutipan testimoni TIDAK dibangun — panel catatan "quote text not verified".
- Footer: "hello@loomfieldsystems.example", "LinkedIn", "Instagram", "Stay In The Know", "Subscribe", dan "© 2026 Loom & Field Systems - All Rights Reserved." Tidak ada alamat jalan dan tidak ada nomor telepon yang ditampilkan di footer.
- Video/iframe (listing halaman): Video: 0; Iframe: 0.
- Gerakan/animasi: huruf-huruf H1 tampak beranimasi masuk saat dimuat dan lagi setelah reload (di screenshot reload baris kedua dan ketiga sebagian terpotong/terdistorsi di tengah animasi); heading bagian, label offering, dan gambar fade-in saat di-scroll ke tampilan, awalnya tampak sangat samar atau sebagai persegi kosong pucat; karusel testimoni berubah sendiri dari slide 1 (Ava Linden) ke slide 5 (Lena Shore) tanpa klik apa pun.
- Kegagalan pemuatan: screenshot pertama adalah putih kosong sebelum halaman dirender; pada langkah scroll pertama sebuah bagian besar adalah area kosong beige pucat/abu-hijau tempat heading "WE WORK WITH THE BEST IN THE INDUSTRY" dan gambar seharusnya berada, dan baru terlihat di langkah berikutnya; beberapa gambar pertama kali muncul sebagai persegi placeholder pucat. Pemeriksaan gambar browser melaporkan 0 gambar tidak tersedia di homepage.
- Varian setelah reload: halaman kembali ke atas dengan header, hero, H1, dan banner cookie yang sama; H1 tertangkap di tengah animasi dengan huruf terpotong, dan deretan foto potret hero tidak terlihat di viewport atas saat penangkapan (1 gambar terdekod dilaporkan, berbanding 4 sebelum reload). Tidak ada perubahan konten.

## §4 Sub-halaman (bagian atas saja)
- /pricing — TIDAK ADA H1. Salinan atas: tidak ada. Halaman tidak dimuat sebagai halaman pricing sama sekali; halaman hanya menampilkan error the CMS polos "There has been a critical error on this website." dan tautan "Learn more about troubleshooting the CMS." Satu retry memberikan hasil yang identik.
- /about (URL akhir /about-us/) — H1: "THE ORIGINAL BOUTIQUE STAFFING AGENCY." — SEEN. Ringkasan laporan: LFS digambarkan sebagai agensi milik keluarga yang didirikan di Harbor City lebih dari 40 tahun lalu, kini bekerja internasional dari Harbor City, Eastvale, Westmere, Capitol Bay, Red Mesa, dan Eropa, di fashion, retail, perhiasan, aksesori, kecantikan, teknologi, dan LFS+. Fakta kunci: "40+ YEARS IN BUSINESS" diulang di listing halaman; foto besar seorang wanita terlihat di bawah H1.
- /blog — TIDAK ADA H1. Salinan atas: tidak ada. Halaman error kritis the CMS yang identik dengan /pricing; satu retry memberikan hasil yang identik.
- /contact (URL akhir /contact/) — H1: "LET'S CHAT." — SEEN. H2 "Whether you're looking to hire top talent, find your next opportunity, or just say hello — we'd love to hear from you." — SEEN. Ringkasan laporan: pengunjung diundang menghubungi LFS tentang perekrutan, mencari peran, atau sekadar menyapa, memakai email, telepon, atau formulir. Fakta kunci: email "hello@loomfieldsystems.example" dan telepon "+1 555-014-2200" SEEN; formulir menampilkan field "First and Last Name", "Email", "Message (optional)", "Choose file", dan tombol "Submit". Tidak ada yang diisi atau dikirim.
- /careers — TIDAK ADA H1. Salinan atas: tidak ada. Halaman error kritis the CMS yang identik dengan /pricing dan /blog; satu retry memberikan hasil yang identik.

## §5 Ringkasan kegagalan
- /pricing, /blog, dan /careers tidak dapat diamati sama sekali, bahkan setelah satu retry masing-masing: masing-masing mengembalikan halaman the CMS yang sama yang menyatakan "There has been a critical error on this website.", tanpa header, footer, H1, salinan, atau banner cookie.
- Di homepage, heading "THE TEAM" dan sebagian besar slide testimoni tidak dapat dilihat secara visual: heading ada di listing halaman tetapi tidak di screenshot mana pun, dan karusel hanya menampilkan slide 1 dan 5 selama scroll, jadi nama testimoni lain dilaporkan dari listing saja.
- Tekanan tombol Home tidak dapat diverifikasi mengembalikan ke atas, karena viewport tetap di sekitar area footer/newsletter; reload yang mengembalikan ke atas.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header menempel di atas (terverifikasi di CSS) | Header menetap (position:fixed, terverifikasi di CSS: .header) | tidak berlaku (header menetap) | Terverifikasi |
| 2 | Banner cookie biru gelap menempel di bawah (tidak pernah ditutup) | tidak tercatat (tidak ada aturan position khusus banner cookie di CSS) | tidak tercatat | Belum terverifikasi |
| 3 | Huruf H1 beranimasi masuk (tertangkap di tengah animasi setelah reload) | tidak tercatat (durasi animasi masuk huruf H1 tidak terukur) | tidak tercatat | Belum terverifikasi |
| 4 | Karusel testimoni berubah sendiri (slide 1→5, interval tidak terukur) | tidak tercatat (interval auto-advance karusel testimoni tidak terukur) | tidak tercatat | Belum terverifikasi |
| 5 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 6 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 7 | prefers-reduced-motion di CSS | ADA (1 aturan) di CSS | ADA (1 aturan) di CSS | Terverifikasi |
| 8 | Preloader Swiper (swiper-preloader-spin) | 1s (swiper-preloader-spin, terukur di CSS) | linear | Terverifikasi |
| 9 | Transisi umum di CSS | .5s (terukur di CSS) | cubic-bezier(.73,.1,.36,1) | Terverifikasi |
| 10 | Tidak ada gerakan lain teramati | tidak ada gerakan teramati (teramati browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=7, B=3, X=0. Filled: 12/20.

## §12 Catatan lain
- Terminal OK: homepage 107.827 byte, HTTP 200. CSS: tema style.css 66.501 byte + contact-form-7 2.979 byte + gaya inline 10.804 byte + webfont kit 6.874 byte = 80.287 karakter. vendor.css hanya 2 byte (kosong). Stylesheet memakai tanda kutip tunggal sehingga skrip inspeksi pertama hanya mencatat 1 href (webfont kit); dikoreksi dengan unduhan ulang (bukan bypass).
- H1 mentah ×1: "WE CONNECT UNRIVALED TALENT WITH UNBELIEVABLE OPPORTUNITY." <title> "Home - Loom & Field Systems". Video mentah 0 = 0 di listing browser; iframe mentah 0 = 0 di listing browser.
- Font (terukur): display-serif (serif), text-sans (sans-serif). Warna token: #2e4c7e (biru gelap, 26×), #fd6464 (koral, 13×), #8099c3, #243921, #ccd3c9, #1e2f4d, #f0ebdc, #f8f2e2.
- Keyframes terukur: blink, spin, swiper-preloader-spin. Animasi terukur: swiper-preloader-spin 1s linear infinite.
- Transisi terukur: .2s/.3s/.5s cubic-bezier(.73,.1,.36,1); opacity .3s/.5s; transform .5s (dengan delay .1s–.5s pada beberapa aturan).
- Aturan position terverifikasi: .header (fixed), .mobile-menu (fixed), .fixed-form-mobile-wrapper (fixed), .fixed-mobile-form (fixed). TIDAK ada aturan position khusus banner cookie di CSS (banner consent plugin; gaya inline hanya variabel warna: latar #04194e, z-index 900000) — banner menempel hanya teramati browser (preseden 8peach b229 → R2 = 0).
- prefers-reduced-motion: ADA (1 aturan) di CSS.
- /pricing, /blog, /careers dibangun sebagai halaman error the CMS polos TANPA H1 (sesuai observasi — halaman tanpa H1 dibangun tanpa elemen <h1>).
- H2 "THE TEAM" dibangun dari listing (tidak terlihat di screenshot) dengan catatan di sini.
- Nama klien dibangun sebagai daftar nama dari listing halaman (tanpa logo, tanpa klaim visual).
