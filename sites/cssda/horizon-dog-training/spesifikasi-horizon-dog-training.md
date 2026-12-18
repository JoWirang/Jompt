# Spesifikasi — Velora 75 (batch 251, #1251)

Situs: https://velora75.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (DIBLOKIR — curl empty reply rc=52, 2 percobaan; BELUM TERAMATI, tanpa bypass).

## §1 Ringkasan
- Homepage: https://velora75.example (tanpa redirect). Judul tab: "Get Private & Reactive Dog Velora 75 Classes in Home".
- Panel pemblokir: TIDAK ada banner cookie, modal, pop-up, sign-in wall, bot check, atau CAPTCHA yang muncul di titik mana pun — di beranda (sebelum atau sesudah reload) atau di atas satu pun dari kelima sub-halaman. "CLIENT LOG IN" hanya tautan header; tidak diklik dan tidak ada sign-in wall yang muncul.
- Yang tetap menempel saat scrolling: TIDAK ADA. Header TIDAK fixed: setelah scroll pertama ~0,7 layar, header sudah menghilang dan tidak muncul lagi di screenshot berikutnya; tidak ada elemen lain (banner, widget chat, tombol, atau footer) yang tetap fixed saat scrolling.
- Home bekerja: satu tekanan Home mengembalikan halaman ke atas, dengan header dan hero terlihat lagi, URL dan judul tidak berubah. Reload bekerja: halaman dimuat ulang ke URL dan judul yang sama dengan atas, header, hero, dan H1 yang sama; tidak ada banner, modal, atau varian lain yang muncul setelah reload.
- H1: "Life with your dog can be fun and easy." — level 1, SEEN.
- Semua heading dalam urutan halaman, semuanya SEEN: H1 "Life with your dog can be fun and easy."; H2 "It’s time to connect with your best friend."; H3 "It’s possible to…"; H4 "You don’t need a perfectly behaved dog to be happy."; H3 "Go beyond the basics"; H3 "If the old ways aren’t working, it’s time for a new way to train your dog."; H3 "Maybe it’s time for a different approach."; H2 "Velora 75 Behavior & Enrichment Center"; H3 "Transform your relationship with your dog into the bond you’ve always dreamed of having – regardless of where you’re starting from."; H2 "You want to do cool stuff with your dog!"; H3 "We’re a team of highly trained dog experts, who LOVE solving problems."; H4 "We Can Help With:"; H2 "Imagine a world where…"; H4 "Take your dog anywhere without worrying about the behavior issues."; H4 "Hang out with other dogs without getting into a fight."; H4 "Go hiking, travel, or walk to the coffee shop with your dog – without the anxiety."; H4 "Relax at home with your dog – with no barking, chewing, or destruction."; H4 "The problem is, that world is not your reality right now."; H2 "Learn to understand your dog… and how they learn."; H3 "Science-backed Velora 75 for real-life success."; H4 "Forge a stronger relationship with your dog."; H2 "Ready to connect with your best friend?"; H2 "Private dog Velora 75 and classes in the greater Southgate and Northfield area."; H3 "Our dog Velora 75 services are designed to fit your needs, your goals, your schedule and your budget."; H3 "Unleash your dog’s potential."; H4 "Certified and Committed To Ongoing Education".
- Produk/layanan unggulan: tidak ada produk dan tidak ada harga yang terlihat atau terdaftar di mana pun di beranda. Layanan yang dinamai di bawah "We Can Help With:" (tanpa harga): "Reactive Dog Velora 75", "Aggressive Dog Velora 75", "Puppy Velora 75", "Separation Anxiety Velora 75", "Recall Velora 75", "Loose Leash Walking Velora 75", "Leash Reactivity Velora 75", "Deaf Dog Velora 75", "Fearful Dog Velora 75". Formulir panduan gratis terlihat ("Ready to connect with your best friend?"), dengan field "Your Name", "Your Email" dan tombol "YES! SEND ME MY FREE GUIDE".
- NAMA testimoni saja, dalam urutan halaman: Mara T., Juno P., Callum V., Rosalind F., Petra N., Ines W., Odette L., Tamsin Q., Wren D. Teks kutipan testimoni tidak terverifikasi.
- Detail kontak footer, string persis: alamat pos — tidak ada yang ditampilkan; email — tidak ada yang ditampilkan; telepon — "SGT:" "(555) 010-2690" dan "NFD:" "(555) 010-1773". Footer juga menampilkan "© 2026 ALL RIGHTS RESERVED VELORA 75 | DEVELOPED BY NORTHWIND MEDIA AND STUDIO QUILL", tautan "Privacy Policy", "Terms & Conditions", "Cookie Policy", "Sitemap", dan tautan Facebook, Instagram, dan short-video app, di atas ilustrasi pegunungan/matahari terbenam biru gelap dengan siluet anjing/serigala melolong.
- Jumlah video dan iframe dari listing halaman: 1 iframe, berlabel "Velora 75" / "embedded video Video Player", dengan tombol "Play video"; tidak ada video atau iframe lain yang terdaftar. Video tidak diputar.
- Gerakan/animasi: tidak ada gerakan atau animasi yang jelas terlihat di screenshot diam — hero dan thumbnail video statis, satu-satunya perubahan antar tampilan adalah posisi scroll, dan tidak ada durasi yang dapat dinyatakan.
- Kegagalan pemuatan / area kosong: pemeriksaan gambar browser melaporkan 0 gambar tidak tersedia di beranda pada tampilan yang diambil sampelnya. Dua area kosong terlihat: pita kosong pucat besar di atas "Imagine a world where…" dan area pucat besar di bawah formulir panduan gratis; penyebabnya tidak dapat ditetapkan dan keduanya bukan kegagalan yang terkonfirmasi.

## §2 Struktur halaman
- `index.html` — beranda (header TIDAK fixed + hero "Life with your dog can be fun and easy." + 9 layanan + seksi "Imagine a world where…" + formulir panduan gratis + panel video berlabel + 9 nama testimoni + footer tel AVL/GVL; 0 video, 1 iframe).
- `pricing.html` — halaman 404 situs (H1 "No Results Found" + "The page you requested could not be found. Try refining your search, or use the navigation above to locate the post." + footer).
- `about.html` — H1 "Meet The Team" + subheading "Where The Love of Dogs Meets Cutting-Edge Canine Science" + tombol pink "GET STARTED" + foto besar + 2 bingkai headshot (pending saat capture).
- `blog.html` — halaman 404 situs, identik dengan /pricing (H1 "No Results Found").
- `contact.html` — TANPA H1; heading pertama H3 "Ready to Transform The Relationship With Your Dog?" + H4 "Don’t wait another day, get started now!" + foto hero + daftar "We can help with:" 8 layanan.
- `careers.html` — halaman 404 situs, identik dengan /pricing (H1 "No Results Found").
- `style.css` — gaya (header tidak fixed; panel foto/video; panel catatan).
- `script.js` — catatan (formulir panduan gratis tidak mengirim).

## §3 Homepage
- Atas seperti SEEN: header putih dengan, di kiri, logo "VELORA 75" / "Behavior & Enrichment Center" dengan dua siluet anjing, dan di kanan "ABOUT", "NORTHFIELD", "SOUTHGATE", "CLIENT LOG IN" dan tombol ungu-biru "GET STARTED". Di bawahnya, foto hero lebar penuh seorang wanita berambut pirang panjang, membelakangi kamera, memegang tali, dengan anjing hitam-putih, jembatan, dan pegunungan di belakang. Tertumpuk di kiri: H1 "Life with your dog can be fun and easy.", diikuti "It’s time to connect with your best friend.", tombol pink "LET’S GET STARTED" dan "Get Your Free Guide" di tepi fold.
- H1: "Life with your dog can be fun and easy." — SEEN.
- Heading dalam urutan halaman: lihat daftar lengkap di §1 (H1 + 7 H2 + 7 H3 + 11 H4).
- Sub-copy: lihat ringkasan di §1 (pelatihan anjing privat dan kelas di area Southgate dan Northfield; pendekatan berbasis sains; 9 layanan).
- Produk/layanan: 9 layanan di bawah "We Can Help With:" — tanpa harga.
- Testimoni: 9 nama saja (Mara T., Juno P., Callum V., Rosalind F., Petra N., Ines W., Odette L., Tamsin Q., Wren D.) — teks kutipan tidak terverifikasi.
- Footer: tel "SGT:" "(555) 010-2690" dan "NFD:" "(555) 010-1773"; "© 2026 ALL RIGHTS RESERVED VELORA 75 | DEVELOPED BY NORTHWIND MEDIA AND STUDIO QUILL"; tidak ada alamat pos atau email.
- Varian setelah reload: tidak ada.

## §4 Sub-halaman
- /pricing: H1 "No Results Found", level 1, SEEN; teks "The page you requested could not be found. Try refining your search, or use the navigation above to locate the post."; footer terlihat di viewport yang sama karena halaman pendek. Tidak ada konten pricing.
- /about (URL akhir /about-us/): H1 "Meet The Team", level 1, SEEN; subheading SEEN "Where The Love of Dogs Meets Cutting-Edge Canine Science"; tombol pink "GET STARTED"; foto besar di kanan. Dua bingkai headshot bundar di tepi bawah sebagian besar kosong/putih saat capture (2 gambar pending — kemungkinan pemuatan belum selesai saat pengambilan sampel).
- /blog: H1 "No Results Found", level 1, SEEN; halaman 404 identik dengan /pricing; footer terlihat di viewport yang sama. Tidak ada konten blog.
- /contact (URL akhir /contact/): TANPA H1. Heading pertama, H3 (SEEN) "Ready to Transform The Relationship With Your Dog?"; H4 (SEEN) "Don’t wait another day, get started now!"; foto hero wanita dan anjing di atas batu dengan pegunungan di belakang; daftar "We can help with:" berisi "Aggressive Dog Velora 75", "Deaf Dog Velora 75", "Fearful Dog Velora 75", "Leash Reactivity Velora 75", "Loose Leash Walking Velora 75", "Puppy Velora 75", "Reactive Dog Velora 75" dan "Separation Anxiety Velora 75".
- /careers: H1 "No Results Found", level 1, SEEN; halaman 404 identik dengan /pricing dan /blog; footer terlihat di viewport yang sama. Tidak ada konten careers.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; tidak tercatat di HTML mentah (terminal diblokir). Iframe: 1 di listing (embedded video "Velora 75"); tidak tercatat di HTML mentah (terminal diblokir). Gambar: tidak tercatat di HTML mentah (terminal diblokir).
- Gerakan: tidak ada gerakan yang dapat dikonfirmasi dari screenshot diam; hero dan thumbnail video statis.
- Loading: 0 gambar tidak tersedia di beranda; dua pita kosong pucat (di atas "Imagine a world where…" dan di bawah formulir panduan gratis) — penyebab tidak dapat ditetapkan.

## §6 Warna dan tipografi (terukur dari terminal)
- BELUM TERAMATI — terminal diblokir (curl empty reply rc=52, 2 percobaan); tidak ada nilai CSS yang dapat diambil. Warna yang dipakai di build (putih, navy #16324f, plum, pink) adalah perkiraan dari observasi visual, bukan nilai CSS terukur.

## §7 Animasi — ringkasan
- BELUM TERAMATI — terminal diblokir; tidak ada durasi atau easing CSS yang terukur.
- Browser: tidak ada gerakan atau animasi yang jelas terlihat di screenshot diam.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header TIDAK fixed (teramati langsung, tanpa aturan CSS) | tidak berlaku (header tidak fixed, terverifikasi) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Hero foto statis (tidak ada gerakan teramati) | tidak tercatat (tidak ada gerakan teramati dari screenshot diam) | tidak tercatat | Belum terverifikasi |
| 3 | Video embedded video (iframe, tidak diputar) | tidak tercatat (video tidak diputar, durasi tidak tercatat) | tidak tercatat | Belum terverifikasi |
| 4 | 0 `<video>` di listing | tidak berlaku (0 video di listing, terverifikasi) | tidak berlaku (tidak ada video) | Terverifikasi |
| 5 | 1 iframe di listing | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 6 | Pita kosong pucat di atas "Imagine a world where…" | tidak tercatat (area kosong, durasi tidak tercatat) | tidak tercatat | Belum terverifikasi |
| 7 | Headshot bundar /about-us/ pending | tidak tercatat (gambar pending saat capture, status tidak terverifikasi) | tidak tercatat | Belum terverifikasi |
| 8 | Tombol "YES! SEND ME MY FREE GUIDE" | tidak tercatat (durasi tidak tercatat) | tidak tercatat | Belum terverifikasi |
| 9 | prefers-reduced-motion di CSS | tidak tercatat (terminal diblokir — curl empty reply, CSS tidak dapat diambil) | tidak tercatat | Belum terverifikasi |
| 10 | Tidak ada animasi lain yang teramati | tidak berlaku (tidak ada animasi lain teramati, terverifikasi di browser) | tidak berlaku (tidak ada gerakan lain) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0 di listing; tidak tercatat di HTML mentah (terminal diblokir). Iframe: 1 di listing; tidak tercatat di HTML mentah (terminal diblokir). Gambar: tidak tercatat di HTML mentah (terminal diblokir).
- Area kosong: dua pita kosong pucat (di atas "Imagine a world where…" dan di bawah formulir panduan gratis) — penyebab tidak dapat ditetapkan; dibangun sebagai bagian dari layout, tanpa panel khusus.

## §10 Testimoni
- 9 nama testimoni saja, dalam urutan halaman: Mara T., Juno P., Callum V., Rosalind F., Petra N., Ines W., Odette L., Tamsin Q., Wren D. Teks kutipan testimoni tidak terverifikasi — dibangun sebagai panel catatan "quote text not verified", tanpa isi kutipan.

## §11 Harga
- Tidak ada harga yang ditampilkan di mana pun di beranda atau sub-halaman; 9 layanan tanpa harga.
- Literal "USD" ×0 di listing; tidak tercatat di HTML mentah (terminal diblokir).

## §12 Perbedaan dan catatan
- Terminal DIBLOKIR — curl homepage mengembalikan empty reply (rc=52) pada 2 percobaan; tidak ada nilai CSS, jumlah `<video>`/`<img>`/`<iframe>` mentah, atau jumlah heading mentah yang dapat diambil. Semua nilai §8A berasal dari observasi browser saja. Tanpa bypass.
- Raw vs browser — H1: mentah tidak tercatat (terminal diblokir); listing ×1 ("Life with your dog can be fun and easy.") — build mengikuti listing.
- Raw vs browser — video/iframe: mentah tidak tercatat (terminal diblokir); listing 0 video / 1 iframe (embedded video "Velora 75") — build memakai panel berlabel untuk iframe, tanpa elemen `<video>`/`<iframe>`.
- Anomali listing-only: tautan navigasi "OFFSITE-LINK.EXAMPLE" muncul di setiap listing halaman di antara "ABOUT" dan "NORTHFIELD", tetapi TIDAK PERNAH terlihat di screenshot mana pun, tidak pernah diklik, dan tujuannya tidak dapat diverifikasi secara visual — TIDAK dibangun sebagai tautan nav yang terlihat; hanya dicatat di sini.
- /about di-redirect ke /about-us/; /contact mendapat trailing slash (/contact/).
- /pricing, /blog, /careers adalah halaman 404 situs yang sama ("No Results Found"), bukan konten yang diminta.
- Headshot bundar /about-us/ pending saat capture — dibangun sebagai bingkai kosong berlabel dengan catatan.
