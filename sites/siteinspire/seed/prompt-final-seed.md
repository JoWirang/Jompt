# Prompt Final — Velora 763 (#914, SiteInspire)

Replikakan situs Velora 763 (https://velora763.example) sebagai situs statis 6 halaman: index.html, pricing.html, about.html, blog.html, contact.html, careers.html, plus style.css dan script.js. Judul tab homepage: "Velora 763 • Whole Body Health Starts in the Gut".

## Halaman utama
- Header: "Shop", "Science", "Learn", "Sign in", "Cart".
- Hero: teks overlay "Whole Body Health Starts in the Gut" (H1 TIDAK ADA — teks display, bukan heading). Promo: "Black Friday · 30% Off Sitewide", "Get 30% off + free gifts on first orders", "Free Shipping + Free Returns". Video panel hero (pause control; tidak diputar).
- H2 "Support your gut with 30% off + a free gift."; "Get 30% off your first month"; "Backed by Science."; "Feel the difference"; "Clinically Validated Strains".
- H2 "DS-01® benefits you can feel in as little as 7 days.°"; H3 "PREBIOTIC OUTER CAPSULE"; H3 "PROBIOTIC INNER CAPSULE"; ringkasan (kapsul luar prebiotik melindungi kapsul dalam probiotik). Catatan: angka bakteri berubah antar tampilan (↑ 8x, ↑ 11x, ↑ 17x, ↑ 0x setelah reload) — animated counter.
- H2 "Whole-body benefits start here." + ringkasan (gut, skin, heart, immune). Catatan: persegi abu-abu "Loading thumbnail for video" setelah reload.
- H2 "You are more than human."; "Over 1 million health transformations (and counting)."; "Change your gut health for good.°"; "Pioneering microbiome science [R+D] for human and planetary health since 2016."
- Testimonial/member — nama saja: Zam (teks TIDAK dibuat).
- H2 "Daily essentials."; "Complete your routine."
- Produk: DS-01® — Daily Synbiotic — "from $49.99"; one-time "$59.99" ("Subscribe & Save 15%"). DM-02® — Daily Multivitamin — "from $34.99". PDS-08® — Pediatric Daily Synbiotic — "from $39.99". Promo: "30% off" / "Get 30% off your first month" / "Get 30% off + free gifts on first orders".
- Galeri Velora 763 Labs: strip horizontal, 7–8 gambar pending (catatan). "Velora 763 Labs" dan branding "Velora 763 Health" / "Velora 763".
- "Science with Velora 763—nerdy reads for your inbox."; "Stories from scientists, members, and Velora 763 community."
- Disclaimer footer diringkas (FDA).
- Modal Black Friday: "The Black Friday Sale", "30% off sitewide + a free gift with your first order*", field email, "Claim My Offer", "No, thanks". Catatan: scroll macet saat modal terbuka; reload menghapus modal.
- Cookie banner (load pertama; tidak ada setelah reload): teks persis "Our website uses cookies (or similar technologies) to, among other things, enhance user experience, analyze performance and traffic, and assist our advertising and social media efforts. Learn more in our Privacy Policy." Tombol "Cookie Settings" dan tutup (X).
- Footer: "©2026 Velora 763 (Velora 763 Health, Inc.)", "US dollar / United States" (deskriptif); grup PRODUCTS, ABOUT, INQUIRE, HELP, SOCIAL, LEGAL + daftar tautan. TIDAK ADA email/alamat/telepon di footer. Catatan: 1 gambar footer (1904 × 192) pending.

## Sub-halaman
- /pricing (pricing.html): 404 live. H1 "Page Not Found"; "Are you lost?"; tautan "Return Home". Area utama tampak putih kosong di screenshot. 0 video, 0 iframe.
- /about (about.html): redirect ke homepage — dibangun sebagai halaman homepage (tanpa H1).
- /blog (blog.html): 404 live, SAMA seperti /pricing dan /careers. H1 "Page Not Found"; "Are you lost?"; tautan "Return Home". 0 video, 0 iframe.
- /contact → velora763.example (contact.html): live. Tanpa H1; H2 "Contact us". Field: "Full name *", "Email *", "Subject *", "Message *", "Attach Files", "Send". Tidak ada email/alamat/telepon di atas. 0 video, 0 iframe.
- /careers (careers.html): 404 live, SAMA seperti /pricing dan /blog. H1 "Page Not Found"; "Are you lost?"; tautan "Return Home". 0 video, 0 iframe.

## Aturan build
- 0 elemen <video>, 0 elemen <img>, 0 inline <script> — video dan gambar sebagai panel berlabel; script eksternal saja.
- Footer "USD / United States" ditulis deskriptif "US dollar / United States" di build; literal "USD" dicatat di §12 + laporan beda. TIDAK ADA token "USD" di HTML/CSS/JS.
- JANGAN pernah membuat <h1> di halaman yang tidak ada H1 live-nya (homepage dan /about dan /contact TIDAK ADA H1).
- JANGAN invent testimoni atau teks kutipan apa pun — nama saja + panel "quote text not verified".

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Terminal DIBLOKIR: homepage curl mengembalikan halaman error Cloudflare (HTTP 403 Forbidden, halaman "Just a moment...", 5.494 byte) — tanpa CSS eksternal. Tidak ada CSS yang dapat diunduh; tidak ada bypass.
- Hitungan <video>/<img>/<h1>/<iframe> mentah BELUM TERAMATI.
- Semua nilai §8A di bawah berasal dari observasi browser ("(teramati)") atau "tidak tercatat".
- Catatan: percobaan pertama observasi browser di Environment 1 juga diblokir Cloudflare ("Just a moment...", Ray ID a61af0038ab5adec); observasi yang dipakai berasal dari Environment 2, situs langsung load.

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

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 3/20.
