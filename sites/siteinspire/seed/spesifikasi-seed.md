# Spesifikasi — Velora 763 (#914, SiteInspire)

- Situs: Velora 763 — https://velora763.example
- Redirect: /about → homepage; /contact → velora763.example
- Judul tab: homepage "Velora 763 • Whole Body Health Starts in the Gut"; /pricing, /blog, /careers "Velora 763 • 404 - Page Not Found"; /contact "Contact us"
- H1 per halaman: homepage 0, /pricing 1, /about 0, /blog 1, /contact 0, /careers 1
- Video per halaman (browser): homepage 5 elemen "video player region" (setelah reload; 1 iframe modal saat load pertama), /pricing 0, /about 0 (sama seperti homepage, redirect), /blog 0, /contact 0, /careers 0
- Iframe per halaman (browser): homepage 1 saat load pertama ("Modal Overlay Box Frame" untuk pop-up Black Friday), 0 setelah reload; /pricing, /blog, /careers 0; /contact 0
- Gambar per halaman (browser): homepage 1 gambar pending (484 × 484) saat scroll pertama; galeri Velora 763 Labs 7–8 gambar pending di tampilan berturut-turut; gambar footer (1904 × 192) pending di paling bawah (strip hijau buram terlihat); /pricing, /blog, /careers 0 gambar decoded di pengecekan screenshot; /contact 1 gambar decoded (logo Velora 763)

## Inspeksi terminal
Terminal DIBLOKIR: homepage curl mengembalikan halaman error Cloudflare (HTTP 403 Forbidden, halaman "Just a moment...", 5.494 byte) — tanpa CSS eksternal. Tidak ada CSS yang dapat diunduh; tidak ada bypass. Semua nilai §8A di bawah berasal dari observasi browser ("(teramati)") atau "tidak tercatat". Hitungan <video>/<img>/<h1>/<iframe> mentah BELUM TERAMATI. Catatan: percobaan pertama observasi browser di Environment 1 juga diblokir Cloudflare ("Just a moment...", Ray ID a61af0038ab5adec); observasi yang dipakai berasal dari Environment 2, situs langsung load.

## Halaman utama (index.html)
- Header: "Shop", "Science", "Learn", "Sign in", "Cart".
- Hero: teks overlay "Whole Body Health Starts in the Gut" (H1 TIDAK ADA di konten halaman — frasa ini hanya ada di judul tab dan sebagai teks overlay hero). Promo: "Black Friday · 30% Off Sitewide", "Get 30% off + free gifts on first orders", "Free Shipping + Free Returns". Video panel hero (pause control menunjukkan video hero; tidak diputar).
- H2 "Support your gut with 30% off + a free gift."; "Get 30% off your first month"; "Backed by Science."; "Feel the difference"; "Clinically Validated Strains".
- H2 "DS-01® benefits you can feel in as little as 7 days.°"; H3 "PREBIOTIC OUTER CAPSULE"; H3 "PROBIOTIC INNER CAPSULE"; ringkasan (kapsul luar prebiotik melindungi kapsul dalam probiotik melewati asam lambung). Angka bakteri "DS-01® increases healthy bacteria" berubah antar tampilan (↑ 8x, ↑ 11x, ↑ 17x, lalu ↑ 0x setelah reload) — animated counter; interval tidak terekam.
- H2 "Whole-body benefits start here." + ringkasan (manfaat gut, skin, heart, immune dan terkait). Persegi abu-abu "Loading thumbnail for video" setelah reload di seksi ini.
- H2 "You are more than human."; "Over 1 million health transformations (and counting)."; "Change your gut health for good.°"; "Pioneering microbiome science [R+D] for human and planetary health since 2016."
- Testimonial/member — nama saja: Zam (teks TIDAK dibuat). Thumbnail video pengalaman member lain hadir tanpa nama di teks yang terekam.
- H2 "Daily essentials."; "Complete your routine."
- Produk: DS-01® — Daily Synbiotic (all-in-one 2-in-1 pre + probiotic untuk gut, skin, heart dan immune) — "from $49.99"; one-time "$59.99" ("Subscribe & Save 15%"). DM-02® — Daily Multivitamin (23 vitamin dan mineral esensial) — "from $34.99". PDS-08® — Pediatric Daily Synbiotic (anak 3–17 tahun) — "from $39.99". Promo: "30% off" / "Get 30% off your first month" / "Get 30% off + free gifts on first orders".
- "Velora 763 Labs" dan branding "Velora 763 Health" / "Velora 763"; tidak ada nama produk lain yang terlihat. Galeri Velora 763 Labs: strip horizontal, 7–8 gambar pending.
- "Science with Velora 763—nerdy reads for your inbox."; "Stories from scientists, members, and Velora 763 community."
- Disclaimer footer diringkas: pernyataan belum dievaluasi FDA; produk tidak dimaksudkan untuk mendiagnosis, mengobati, menyembuhkan, atau mencegah penyakit.
- Modal Black Friday: "The Black Friday Sale", "30% off sitewide + a free gift with your first order*", field email, "Claim My Offer", "No, thanks". Tidak didismiss; saat modal terbuka scroll macet di sekitar area "Whole-body benefits". Reload menghapus modal dan banner cookie, lalu scroll mencapai footer.
- Cookie banner (load pertama, kiri bawah; tidak ada setelah reload): teks persis "Our website uses cookies (or similar technologies) to, among other things, enhance user experience, analyze performance and traffic, and assist our advertising and social media efforts. Learn more in our Privacy Policy." Tombol "Cookie Settings" dan tutup (X) tanpa label teks.
- Footer: "©2026 Velora 763 (Velora 763 Health, Inc.)", "USD / United States" (di build ditulis deskriptif "US dollar / United States"); grup PRODUCTS, ABOUT, INQUIRE, HELP, SOCIAL, LEGAL: Shop All, Science, Sustainability, SeedLabs, Superfiliate, Partner, Practitioners, Press, Careers, Help, Contact, My Account, International, Instagram, Twitter, Linkedin, Refer, Terms + Conditions, Privacy Policy, Accessibility, "Do Not Sell or Share My Personal Information". TIDAK ADA email/alamat/telepon di footer.

## Sub-halaman
- /pricing (pricing.html): 404 live. H1 "Page Not Found"; "Are you lost?"; tautan "Return Home". Area utama tampak putih kosong di screenshot. 0 video, 0 iframe, 0 gambar decoded.
- /about (about.html): redirect ke homepage — tidak ada halaman About terpisah; dibangun sebagai halaman homepage (tanpa H1).
- /blog (blog.html): 404 live, SAMA seperti /pricing dan /careers. H1 "Page Not Found"; "Are you lost?"; tautan "Return Home". 0 video, 0 iframe, 0 gambar decoded.
- /contact → velora763.example (contact.html): live. Tanpa H1; H2 "Contact us". Field: "Full name *", "Email *", "Subject *", "Message *", "Attach Files", "Send". Tidak ada email/alamat/telepon di atas. 0 video, 0 iframe; 1 gambar decoded (logo Velora 763).
- /careers (careers.html): 404 live, SAMA seperti /pricing dan /blog. H1 "Page Not Found"; "Are you lost?"; tautan "Return Home". 0 video, 0 iframe, 0 gambar decoded.

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
| 1 | Video hero (pause control; tidak diputar) | tidak tercatat (durasi video tidak diketahui; teramati) | tidak tercatat | Terverifikasi |
| 2 | Animated counter bakteri DS-01® (↑8x, ↑11x, ↑17x, ↑0x) | tidak tercatat (interval antar tampilan tidak terekam; teramati) | tidak tercatat | Terverifikasi |
| 3 | Galeri Velora 763 Labs (strip horizontal) | tidak tercatat (durasi scroll tidak diketahui; teramati) | tidak tercatat | Terverifikasi |
| 4 | Scroll terkunci saat modal Black Friday terbuka | scroll terkunci saat modal terbuka (teramati) | tidak tercatat | Terverifikasi |
| 5 | Persegi "Loading thumbnail for video" (setelah reload) | "Loading thumbnail for video" (teramati) | tidak tercatat | Terverifikasi |
| 6 | 7–8 gambar pending di galeri Velora 763 Labs | tidak tercatat (7–8 gambar pending, teramati) | tidak tercatat | Terverifikasi |
| 7 | Gambar footer (1904 × 192) pending | tidak tercatat (gambar footer pending, teramati) | tidak tercatat | Terverifikasi |
| 8 | Area utama 404 putih kosong (3 halaman) | area utama 404 tampak putih kosong di screenshot (teramati) | tidak tercatat | Terverifikasi |
| 9 | 5 elemen "video player region" di homepage (teramati) | 5 elemen "video player region" di homepage (teramati) | tidak tercatat | Terverifikasi |
| 10 | Banner cookie (load pertama; hilang setelah reload) | tidak tercatat (hanya kehadiran banner; teramati) | tidak tercatat | Terverifikasi |

## §12 Catatan / perbedaan mentah-vs-browser
- Terminal DIBLOKIR (Cloudflare 403) — hitungan <video>/<img>/<h1>/<iframe> mentah BELUM TERAMATI; tidak ada bypass. Semua §8A memakai nilai browser "(teramati)" atau "tidak tercatat".
- Footer menampilkan literal "USD / United States" — di build ditulis deskriptif "US dollar / United States" sesuai keputusan Jo; literal dicatat di sini dan di laporan beda.
- Harga memakai "$" saja ("from $49.99" dst); tidak ada kode mata uang lain di copy terlihat.
- Testimonial: nama saja (Zam) — teks TIDAK dibuat.
- /about redirect ke homepage; /pricing, /blog, /careers adalah 404 identik.
- Percobaan pertama observasi browser (Environment 1) diblokir Cloudflare; observasi ini dari Environment 2.

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 3/20.
