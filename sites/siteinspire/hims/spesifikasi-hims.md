# Spesifikasi — Vespera 82 (#915, SiteInspire)

- Situs: Vespera 82 — https://vespera82.example (redirect ke https://vespera82.example)
- Redirect: vespera82.example → vespera82.example
- Judul tab: "Vespera 82 | Men's Telehealth for Hair, ED, Weight Loss & Mental Health | Vespera 82"
- H1 per halaman: homepage 1, /pricing 1, /about 0, /blog 1, /contact 1, /careers 1
- Video per halaman (browser): homepage 0, /pricing 0, /about 1 (tidak diputar), /blog 0 (di atas), /contact 0, /careers 0
- Iframe per halaman (browser): semua 0
- Gambar per halaman (browser): homepage hero gradien coklat polos tanpa foto saat load pertama (foto pena weight-loss muncul setelah scroll); kartu produk blank krem dengan 5 gambar pending; gambar app/lab besar (1728 × 2164) berulang kali pending (area coklat/krem kosong); area labs 1 gambar unavailable di satu tampilan lalu 10 di tampilan berikut; foto vial Peptides+ blank lalu render; setelah reload 1 decoded, 0 pending, 0 unavailable di tampilan atas

## Inspeksi terminal
Terminal DIBLOKIR: curl ke https://vespera82.example gagal koneksi (HTTP 000, 2 percobaan; tunnel proxy CONNECT tidak merespons) — tidak ada halaman yang terunduh, tidak ada CSS yang dapat diunduh. Tidak ada bypass. Semua nilai §8A di bawah berasal dari observasi browser ("(teramati)") atau "tidak tercatat". Hitungan <video>/<img>/<h1>/<iframe> mentah BELUM TERAMATI.

## Halaman utama (index.html)
- Header nav: "Weight Loss", "Hair Loss", "Sexual Health", "Mental Health", "Testosterone", "Skincare", "Labs", "Log in".
- Hero: H1 "Personalized care you can access anywhere"; tombol "Get started". Area hero besar di bawah H1 berupa gradien coklat polos tanpa foto saat load pertama; foto pena weight-loss muncul setelah scroll.
- H2 "It works"; H3 "We build your plan"; H3 "Providers create your plan"; H3 "Your meds show up"; H3 "Get support anytime". Dirangkum: empat langkah (membangun rencana, provider membuatnya, obat tiba, dukungan kapan saja) + catatan beberapa perawatan butuh kunjungan online dan hasil bervariasi.
- H2 "We personalize everything."
- Kategori + tagline: Weight Loss — "Your weight, your way."; Hair Loss — "Hair that looks like you again."; Sexual Health — "Get it up and keep it up."; Mental Health — "You, but lighter."; Testosterone — "Testosterone, decoded." ("Measure." / "Treat." / "Optimize."); Skincare — "Skincare, built around you."; Labs — "Labs by Vespera 82" / "Know your numbers."; Peptides+ — "Peptides+, built around you."
- Seksi weight-loss diringkas: opsi GLP-1 personal dan lainnya, disclaimer hasil bervariasi dan obat compound belum dievaluasi FDA.
- H2 "Better health, inside and out"; H3 "Weight Loss" (seksi app); Vespera 82 app — "Keep your health on track"; "Download the app" / "For iOS and Android".
- H2 "Real results. Real people."; H3 structure-only tanpa teks terlihat (area carousel testimonial). Testimonial — nama saja: Chris W., Matthew H., J.D., T.E., J.L., V.V., D.H., E.C., J.W., M.D. (teks TIDAK dibuat). Carousel testimonial punya panah kiri/kanan.
- H2 "A new kind of care"; H3 "Weight Loss", "Hair Loss", "Sexual Health", "Mental Health", "Testosterone", "Skincare", "Labs". Dirangkum: perawatan yang dibangun di sekitar individu, dengan provider, lab, data dan dukungan, plus disclaimer keamanan/eligibilitas yang panjang.
- H2 structure-only tanpa teks terlihat (tepat sebelum teks display Sexual Health); H2 structure-only tanpa teks terlihat (di area care/labs akhir). Teks display (bukan heading): "Get it up and keep it up.", "Testosterone, decoded.", "Peptides+, built around you.", "Labs by Vespera 82", "Built by a team of doctors, dietitians, and nurses", "Explore the guide", "Unlock the free Guide to GLP-1s".
- H3 "Total care."; H3 "Totally different."
- Footer H3: "Learn", "Tools", "Popular", "Vespera 82", "Careers", "Connect". Sosial: Facebook, Twitter, Instagram, TikTok. "visit solace82.example", "PharmaCheck approved", "Terms & conditions", "Privacy policy", "Sitemap", "Telehealth Consent & Open Payments", "Consumer Health Data Privacy Policy", "Your privacy choices". "©2026 Vespera 82 & Solace Health, Inc. All rights reserved. Vespera 82, SOLACE, H, and Vespera 82 & SOLACE are trademarks of". TIDAK ADA email/alamat/telepon di footer.
- Cookie banner (homepage + halaman 404; tidak terlihat di atas /about atau /blog): heading "Your privacy choices"; teks persis "We and our partners use tracking technologies to collect data about you and your site interactions, personalize ads, and improve our services, which may include sensitive health information. By clicking "I consent," you agree that we may process this sensitive information for analytics and non-operational purposes like advertising." Tombol "I consent" dan "I do not consent"; tautan "See privacy policy" dan "Powered by ConsentKit"; kontrol "Switch language". Tidak pernah didismiss.
- Tidak ada harga yang terlihat di homepage maupun di atas /about atau /blog.

## Sub-halaman
- /pricing (pricing.html): 404. H1 "Personalized care you can access anywhere"; H2 "(except this particular page, which doesn't exist). Back to vespera82.example". Foto pria tersenyum di kanan (panel). Tautan footer: "Personalized treatments", "Learn", "Labs", "Weight Loss", "Sexual Health", "Hair Loss", "Mental Health", "Testosterone", "Skincare". 0 video, 0 iframe. Cookie banner ada.
- /about (about.html): live. Judul "About us | Vespera 82 & Solace". H2 "Experience the power of" (teks display melengkung/berputar termasuk "Health Better Health H…" seperti yang terrender). Intro diringkas: bagaimana perasaan terhadap tubuh dan pikiran mengubah cara tampil dalam hidup; perawatan terbaik berarti menormalkan percakapan tentang kesehatan. Area hero foto/video besar seorang pria di atas (panel video, 1 elemen video, tidak diputar). Tanpa H1. Cookie banner tidak terlihat di atas. 1 video, 0 iframe.
- /blog (blog.html): live. H1 "Good Health"; intro "Answers to your questions about sex, hair, mental health, weight loss, and more—from Vespera 82." Artikel teratas: "How to Get Sensation Back", "How Long Does Minoxidil Take to Work", "Is Tadalafil Over-the-Counter?", "Healthy Agreement"; area "Most Popular" dan "Get The Inside Scoop". Cookie banner tidak terlihat di atas. 0 video, 0 iframe di atas.
- /contact (contact.html): 404, SAMA seperti /pricing dan /careers (H1, H2, foto, tautan sama). 0 video, 0 iframe. Cookie banner ada.
- /careers (careers.html): 404, SAMA seperti /pricing dan /contact. 0 video, 0 iframe. Cookie banner ada.

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
| 1 | Hero gradien coklat polos saat load pertama | hero gradien coklat polos saat load pertama, foto muncul setelah scroll (teramati) | tidak tercatat | Terverifikasi |
| 2 | Kartu produk blank krem (5 gambar pending) | tidak tercatat (5 gambar pending, teramati) | tidak tercatat | Terverifikasi |
| 3 | Gambar app/lab besar (1728 × 2164) berulang pending | tidak tercatat (gambar berulang pending, teramati) | tidak tercatat | Terverifikasi |
| 4 | Gambar labs unavailable (1 lalu 10 antar tampilan) | tidak tercatat (hasil cek gambar berfluktuasi; teramati) | tidak tercatat | Terverifikasi |
| 5 | Foto vial Peptides+ blank lalu render | tidak tercatat (render tertunda tanpa durasi; teramati) | tidak tercatat | Terverifikasi |
| 6 | Carousel testimonial (panah kiri/kanan) | tidak tercatat (durasi tidak diketahui; teramati) | tidak tercatat | Terverifikasi |
| 7 | 1 elemen video di /about (tidak diputar) | 1 elemen video di /about (teramati) | tidak tercatat | Terverifikasi |
| 8 | 0 video di homepage (teramati) | 0 video di homepage (teramati) | tidak tercatat | Terverifikasi |
| 9 | Banner cookie "Your privacy choices" | tidak tercatat (hanya kehadiran banner; teramati) | tidak tercatat | Terverifikasi |
| 10 | Gambar load masuk saat scroll | tidak tercatat (loading progresif tanpa durasi; teramati) | tidak tercatat | Terverifikasi |

## §12 Catatan / perbedaan mentah-vs-browser
- Terminal DIBLOKIR (koneksi gagal, HTTP 000) — hitungan <video>/<img>/<h1>/<iframe> mentah BELUM TERAMATI; tidak ada bypass. Semua §8A memakai nilai browser "(teramati)" atau "tidak tercatat".
- Tidak ada harga yang terlihat di halaman mana pun — tidak ada harga yang dibangun.
- Testimonial: nama saja (Chris W., Matthew H., J.D., T.E., J.L., V.V., D.H., E.C., J.W., M.D.) — teks TIDAK dibuat.
- Tiga H2 structure-only tanpa teks terlihat — dibangun sebagai heading kosong berlabel catatan, tanpa teks karangan.
- /pricing, /contact, /careers adalah 404 yang identik (H1 sama dengan homepage).
- Cookie banner ada di homepage + 404, tidak terlihat di atas /about atau /blog.

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 3/20.
