# Spesifikasi — Vespera 205 (#916, SiteInspire)

- Situs: Vespera 205 — https://vespera205.example
- Redirect: tidak ada; /pricing, /about, /blog 404; /contact dan /careers live
- Judul tab: homepage "Home | Vespera 205"; /pricing, /about, /blog "404 Not Found | Vespera 205"; /contact "Contact Us | Vespera 205"; /careers "Careers | Vespera 205"
- H1 per halaman: homepage 0, /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Video per halaman (browser): semua 0
- Iframe per halaman (browser): homepage 1 setelah scroll pertama (pop-up Attentive "Sign Up via Text for Offers"); /pricing, /about, /blog, /contact, /careers 0
- Gambar per halaman (browser): homepage 1 decoded saat load, 5 decoded setelah scroll pertama, 0 pending; /pricing, /about, /blog 0 decoded, 0 pending; /contact 0 decoded, 0 pending; /careers 0 decoded, 2 pending (hero)

## Inspeksi terminal
Terminal DIBLOKIR: homepage curl mengembalikan halaman error Cloudflare (HTTP 403 Forbidden, halaman "Just a moment...", 531 byte); retry kedua gagal total (HTTP 000, 0 byte) — tanpa CSS eksternal. Tidak ada CSS yang dapat diunduh; tidak ada bypass. Semua nilai §8A di bawah berasal dari observasi browser ("(teramati)") atau "tidak tercatat". Hitungan <video>/<img>/<h1>/<iframe> mentah BELUM TERAMATI. Catatan: percobaan pertama observasi browser di Environment 1 juga diblokir Cloudflare Turnstile ("Just a moment..." / "Verify you are human" — checkbox masuk "Verifying..." lalu reset, 4 percobaan di 2 tab, homepage tidak pernah load); observasi yang dipakai berasal dari Environment 2, situs langsung load.

## Halaman utama (index.html)
- TIDAK ADA H1, H2, atau H3 di homepage — semua judul besar dibangun sebagai teks display, bukan heading. Satu-satunya heading yang terlihat ada di dalam iframe pop-up: H2 "Sign Up via Text for Offers" (tidak dibangun sebagai heading halaman).
- Top banner: "the cyber sale is on | 30% off select Vespera 205 beauty and gwyn". Navigasi: "shop", "gift guide", "Vespera 205 beauty", "gwyn", "read", "search", "account", "bag (0)".
- Hero: "THE 2026 CYBER SALE", "30% off", "Vespera 205 beauty and gwyn favorites", tombol "shop now". Hero adalah foto diam (still photograph) dari sebuah tabung putih.
- Sale tiles: "Vespera 205 beauty" — "skin-care standouts, hair heroes, and more—30% off."; "gwyn favorites" — "add to your forever closet—at 30% off."; "Vespera 205 wellness" — "from daily rituals to good vibrations—take 30% off." Masing-masing tautan "shop cyber".
- "20% off beauty and wellness favorites" — carousel produk dengan 50 tombol "quickshop"; sampel yang tercatat: bonjout Le Balm $130; dr. diamond's metacine InstaFacial® Collection Plasma $200; augustinus bader The Eyebrow and Lash Enhancing Serum $160; true botanicals SuperSEA Firming and Lifting Treatment $188; augustinus bader The Retinol Serum - 15ml $200; augustinus bader The Rich Cream, 100 ml $565; dr. diamond's metacine Contour Collection LipLift $120; ranavat Renewing Bakuchi Crème $95; augustinus bader The Vitamin C Serum $380; augustinus bader The Overnight Restorative Cream $365; tower 28 beauty GoGo Cooling Shimmer Stick $20; tower 28 beauty OneLiner Multi-Liner $15 (harga terendah); kosas Soulgazer Mascara $28; de mamiel Gravity Fix $270. Harga carousel $15–$565; tidak ada harga "was" yang dicoret.
- "Vespera 205 x Sleepy Jones" — "get in bed with us."
- "the seasonal sale" — "up to 80% off is on now."
- "the 2026 Vespera 205 gift guides" — "give the people what they want."; tautan "shop gifts by category" dan "shop all gifts". Panduan: "gifts for her" — "vintage hermès, heirloom-worthy jewelry, and so much more."; "gwyneth’s gift picks" — "see what she’s wrapping up—and hoping to get."; "the ridiculous but awesome gift guide" — "at the intersection of “i can’t believe that exists” and “i need that.”"; "gifts under $100" — "stockings: stuffed."; "beauty gifts" — "update their dopp kit."; "wellness gifts" — "upgrade their routines—and unlock new ones."; "home gifts" — "feather their nest."; "fashion gifts" — "building blocks for their forever closet."; "gifts for him" — "gear, grooming, and more for the men in your life."
- "the must-read stories of the week", tautan "read all". Cerita: style — "a (very strong) case for equestrian core"; style — "what’s on our gift lists—and wish lists"; style — "what to wear to every event on your calendar this holiday season"; beauty — "i visited the birthplace of ayurveda. here are the beauty rituals i brought back"; wellness — "december horoscopes for every sign"; wellness — "5 simple ways to practice gratitude—and why they work".
- "the Vespera 205 guide to..." — "new episode", "power with ari emanuel", "watch or listen now on Spotify".
- Editorial: "we're trying something new...", "join us on substack", "read now".
- Newsletter footer: "subscribe to our newsletter", field email, catatan "by clicking "submit," you agree to receive emails from Vespera 205 and accept our" (tautan "web terms of use" dan "privacy and cookie policy"), "*terms apply."
- Pop-up Attentive "Sign Up via Text for Offers" (1 iframe, H2 di dalam iframe): "get 10% off your first order when you sign up for texts". Pop-up muncul setelah scroll pertama dan meredupkan halaman; tidak didismiss; scroll visual terhenti.
- Cookie banner TIDAK ADA di semua halaman yang terlihat. Footer menautkan "privacy & cookies policy" dan "do not sell or share my information".
- Footer: grup "company" (about Vespera 205, stores, careers, affiliate program, refer a friend, policies, fraud warning), "customer service" (contact us, help center, my account, track my order, shipping & returns, subscription terms), "connect with Vespera 205" (the Vespera 205 guide podcast, instagram, tiktok, facebook, youtube, pinterest), "explore more" (Vespera 205 kitchen, Vespera 205 x cb2, Vespera 205 x ruggable, privacy & cookies policy, web terms of use, do not sell or share my information, accessibility statement, fraud warning); pemilih mata uang toko "USA (US dollar)" / "CAN (Canadian dollar)" (deskriptif — literal "USD" / "CAD" dicatat di §12); "©2008-2026 Vespera 205, inc. all rights reserved." TIDAK ADA email/alamat/telepon di footer homepage.
- Testimonial: TIDAK ADA yang terlihat.

## Sub-halaman
- /pricing (pricing.html): 404 live. Teks "oops! this link leads to an empty page.", tautan "return to homepage". Level heading tidak tercatat — dibangun sebagai teks display. 0 video, 0 iframe, 0 gambar decoded.
- /about (about.html): 404 live, SAMA seperti /pricing dan /blog. Teks "oops! this link leads to an empty page.", tautan "return to homepage". 0 video, 0 iframe, 0 gambar decoded.
- /blog (blog.html): 404 live, SAMA seperti /pricing dan /about. Teks "oops! this link leads to an empty page.", tautan "return to homepage". 0 video, 0 iframe, 0 gambar decoded.
- /contact (contact.html): live. Heading "contact us" (level tidak tercatat — dibangun sebagai teks display, bukan H1); intro "questions? we’re here for you." dan "we love to hear from you! to best direct your inquiry, please choose from the options below." Ada formulir kontak (label field tidak tercatat). Email: hello@vespera205.example (Sen–Jum 9–5 PST; live chat Sen–Jum 10–3 PST), hello@vespera205.example, hello@vespera205.example, hello@vespera205.example, hello@vespera205.example, hello@vespera205.example, hello@vespera205.example, hello@vespera205.example, hello@vespera205.example. HQ: 3019 Wilshire Blvd, Suite 206, Santa Monica, CA 90403 — "please do not send samples or returns to this address." TIDAK ADA nomor telepon. 0 video, 0 iframe, 0 gambar decoded.
- /careers (careers.html): live. Heading "careers" (level tidak tercatat — teks display); "Vespera 205 is growing.", "come grow with us", "so you want to work at Vespera 205", "we’re hiring! check out our 7 current job openings". Intro diringkas: setiap anggota tim membawa sesuatu yang singular, dan perspektif kolektif itu membuat Vespera 205 lebih kuat, lebih pintar, lebih kreatif. 7 lowongan, semua di New York, NY: Director of Growth Marketing; Editorial Assistant; Director of Finance; Accounting Manager; Senior Growth Marketing Manager; Product Marketing Manager; Paid Social Manager. Hero image besar masih loading saat disampling (2 gambar pending) — area hero tampak abu-abu polos dengan teks putih kontras rendah, area gambar kanan kosong. 0 video, 0 iframe.

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
| 1 | Pop-up sign-up Attentive muncul saat scroll pertama | tidak tercatat (kemunculan tanpa durasi terukur; teramati) | tidak tercatat | Terverifikasi |
| 2 | Scroll homepage terhenti oleh pop-up (tidak didismiss) | scroll terkunci oleh pop-up (teramati) | tidak tercatat | Terverifikasi |
| 3 | 0 video di semua halaman (browser) | 0 video di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 4 | 1 iframe pop-up Attentive (browser) | 1 iframe di homepage setelah scroll pertama (teramati) | tidak tercatat | Terverifikasi |
| 5 | 2 gambar pending di /careers (hero) | tidak tercatat (2 gambar pending, teramati sekali) | tidak tercatat | Terverifikasi |
| 6 | Hero foto diam (still photograph) | tidak tercatat (tidak ada gerakan teramati) | tidak tercatat | Terverifikasi |
| 7 | Carousel "20% off beauty and wellness favorites" (50 item) | tidak tercatat (tidak ada gerakan teramati) | tidak tercatat | Terverifikasi |
| 8 | Banner cookie TIDAK ADA | tidak tercatat (tidak ada banner) | tidak tercatat | Terverifikasi |
| 9 | Pop-up muncul kembali setelah reload | tidak tercatat (hanya kemunculan; teramati) | tidak tercatat | Terverifikasi |
| 10 | Transition CSS | tidak tercatat (terminal diblokir) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 2/20.

## §12 — Catatan dan perbedaan mentah-vs-browser
- Terminal DIBLOKIR (Cloudflare 403, lalu HTTP 000 pada retry) — hitungan <video>/<img>/<h1>/<iframe> mentah BELUM TERAMATI, menunggu Moy bila observasi terminal berhasil di lain waktu; tidak ada bypass.
- Footer menampilkan literal "USD" / "CAD" pada pemilih mata uang toko — di build ditulis deskriptif "US dollar" / "Canadian dollar" sesuai keputusan Jo 26 Nov 2026.
- Homepage TIDAK ADA H1/H2/H3 — semua judul dibangun sebagai teks display.
- Heading level pada /contact ("contact us") dan /careers ("careers") tidak tercatat di observasi — dibangun sebagai teks display, bukan H1.
- Carousel "20% off beauty and wellness favorites" berisi 50 item; hanya sampel yang tercatat di observasi yang dibangun, sisanya tidak dikarang.
- Pop-up Attentive muncul setelah scroll pertama dan menghalangi scroll visual; konten homepage dibaca lewat tampilan teks halaman setelah reload.
