# Prompt Final — Vespera 205 (#916, SiteInspire)

Replikakan situs Vespera 205 (https://vespera205.example) sebagai situs statis 6 halaman: index.html, pricing.html, about.html, blog.html, contact.html, careers.html, plus style.css dan script.js. Judul tab homepage: "Home | Vespera 205".

## Halaman utama
- TIDAK ADA H1, H2, atau H3 di homepage — semua judul besar adalah teks display, bukan heading. Navigasi: "shop", "gift guide", "Vespera 205 beauty", "gwyn", "read", "search", "account", "bag (0)".
- Top banner: "the cyber sale is on | 30% off select Vespera 205 beauty and gwyn".
- Hero: "THE 2026 CYBER SALE", "30% off", "Vespera 205 beauty and gwyn favorites", tombol "shop now". Hero foto diam.
- Sale tiles: "Vespera 205 beauty" — "skin-care standouts, hair heroes, and more—30% off."; "gwyn favorites" — "add to your forever closet—at 30% off."; "Vespera 205 wellness" — "from daily rituals to good vibrations—take 30% off." Masing-masing tautan "shop cyber".
- "20% off beauty and wellness favorites" — carousel 50 item; bangun sampel yang tercatat (bonjout Le Balm $130; dr. diamond's metacine InstaFacial® Collection Plasma $200; augustinus bader The Eyebrow and Lash Enhancing Serum $160; true botanicals SuperSEA Firming and Lifting Treatment $188; augustinus bader The Retinol Serum - 15ml $200; augustinus bader The Rich Cream, 100 ml $565; dr. diamond's metacine Contour Collection LipLift $120; ranavat Renewing Bakuchi Crème $95; augustinus bader The Vitamin C Serum $380; augustinus bader The Overnight Restorative Cream $365; tower 28 beauty GoGo Cooling Shimmer Stick $20; tower 28 beauty OneLiner Multi-Liner $15; kosas Soulgazer Mascara $28; de mamiel Gravity Fix $270). Harga $15–$565; tidak ada harga "was".
- "Vespera 205 x Sleepy Jones" — "get in bed with us."
- "the seasonal sale" — "up to 80% off is on now."
- "the 2026 Vespera 205 gift guides" — "give the people what they want."; tautan "shop gifts by category" dan "shop all gifts". 9 panduan + tagline persis seperti spesifikasi.
- "the must-read stories of the week", tautan "read all". 6 judul cerita + kategori persis seperti spesifikasi.
- "the Vespera 205 guide to..." — "new episode", "power with ari emanuel", "watch or listen now on Spotify".
- Editorial: "we're trying something new...", "join us on substack", "read now".
- Newsletter: "subscribe to our newsletter", field email, catatan "by clicking "submit," you agree to receive emails from Vespera 205 and accept our" (tautan "web terms of use" dan "privacy and cookie policy"), "*terms apply."
- Pop-up Attentive (panel iframe): H2 "Sign Up via Text for Offers", "get 10% off your first order when you sign up for texts".
- Cookie banner TIDAK ADA. Footer: grup company / customer service / connect with Vespera 205 / explore more + daftar tautan; pemilih mata uang "USA (US dollar)" / "CAN (Canadian dollar)" (deskriptif); "©2008-2026 Vespera 205, inc. all rights reserved." TIDAK ADA email/alamat/telepon di footer.
- Testimonial: TIDAK ADA.

## Sub-halaman
- /pricing (pricing.html): 404 live. Teks "oops! this link leads to an empty page.", tautan "return to homepage". 0 video, 0 iframe.
- /about (about.html): 404 live, SAMA seperti /pricing dan /blog. Teks "oops! this link leads to an empty page.", tautan "return to homepage". 0 video, 0 iframe.
- /blog (blog.html): 404 live, SAMA seperti /pricing dan /about. Teks "oops! this link leads to an empty page.", tautan "return to homepage". 0 video, 0 iframe.
- /contact (contact.html): live. Heading "contact us" (level tidak tercatat — teks display, bukan H1); intro "questions? we’re here for you." dan "we love to hear from you! to best direct your inquiry, please choose from the options below." Formulir kontak ada (label field tidak tercatat). 9 alamat email + HQ Santa Monica (lihat spesifikasi); TIDAK ADA telepon. 0 video, 0 iframe.
- /careers (careers.html): live. Heading "careers" (level tidak tercatat — teks display); "Vespera 205 is growing.", "come grow with us", "so you want to work at Vespera 205", "we’re hiring! check out our 7 current job openings". Intro diringkas (lihat spesifikasi). 7 lowongan New York, NY. Catatan: hero image pending (2 gambar). 0 video, 0 iframe.

## Aturan build
- 0 elemen <video>, 0 elemen <img>, 0 inline <script> — video dan gambar sebagai panel berlabel; script eksternal saja.
- Pemilih mata uang footer ditulis deskriptif "US dollar" / "Canadian dollar"; literal "USD" / "CAD" dicatat di §12 + laporan beda. TIDAK ADA token "USD" di HTML/CSS/JS.
- JANGAN pernah membuat <h1> di halaman yang tidak ada H1 live-nya (semua halaman Vespera 205 TIDAK ADA H1).
- JANGAN invent testimoni, produk, harga, atau teks apa pun — hanya yang tercatat di observasi; carousel 50 item hanya sampel yang tercatat.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Terminal DIBLOKIR: homepage curl mengembalikan halaman error Cloudflare (HTTP 403 Forbidden, halaman "Just a moment...", 531 byte); retry kedua gagal total (HTTP 000, 0 byte) — tanpa CSS eksternal. Tidak ada CSS yang dapat diunduh; tidak ada bypass.
- Hitungan <video>/<img>/<h1>/<iframe> mentah BELUM TERAMATI.
- Semua nilai §8A di bawah berasal dari observasi browser ("(teramati)") atau "tidak tercatat".
- Catatan: percobaan pertama observasi browser di Environment 1 juga diblokir Cloudflare Turnstile (checkbox "Verify you are human" masuk "Verifying..." lalu reset, 4 percobaan di 2 tab); observasi yang dipakai berasal dari Environment 2, situs langsung load.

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
