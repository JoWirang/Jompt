# Spesifikasi — Ridgeline 56 (batch 236, #1177)

- Situs: https://ridgeline56.example
- URL akhir homepage: https://ridgeline56.example (redirect non-www → www). Judul: "Ridgeline 56 Center at Ridgeline 56".
- Observasi visual: 29 Nov 2026. Inspeksi terminal: 29 Nov 2026 (OK; 1 file CSS gagal diunduh — lihat §12).

## §1 Panel pemblokir
- Modal pop-up keanggotaan — ada di homepage, /about, dan /blog, muncul lagi segera setelah reload homepage. Teks: "Ridgeline 56 Membership Program"; tier "Radiant" "$199/mo" "1 credit/mo" "Members save 10% on products"; "Luminous" "$299/mo" "1.5 credits/mo" "Members save 15% on products"; "Eternal" "$399/mo" "2 credits/mo" "Members save 20% on products"; tombol "Join the Membership" "View the Plan"; "Close" "Skip for now". Modal tetap menempel di tengah viewport di setiap langkah scroll ~0,7 layar dari atas ke footer, meredupkan/mengabukan halaman di belakangnya dan menutupi bagian tengah setiap bagian. Modal TIDAK pernah ditutup.
- Pemberitahuan cookie — ada di homepage, /about, /blog, dan halaman /contact→/booking, muncul lagi setelah reload. Teks: "A note on cookies" / "We use cookies to improve your experience. By using our website, you agree to our use of cookies." / "Manage cookies" / "Accept all cookies". Tetap menempel di kiri bawah selama semua scrolling homepage. TIDAK pernah ditutup.
- Tidak ada sign-in wall. Tidak ada bot-check/CAPTCHA/ruang tunggu yang terlihat sebagai layar pemblokir di screenshot mana pun.
- Halaman 404 polos (/pricing dan /careers) TIDAK menampilkan modal, pemberitahuan cookie, header, atau footer.
- Halaman /contact→/booking menampilkan pemberitahuan cookie tetapi tidak ada modal keanggotaan dalam dua tampilan yang diambil.
- String widget Cloudflare ("Verifying…", "Stuck? Troubleshoot", "Verification failed", "Performance & security by Cloudflare") adalah listing-only — TIDAK dibangun dan TIDAK masuk SPOT/ABSENT (preseden jump-seat b225).

## §2 URL akhir dan judul tab
- Homepage: https://ridgeline56.example — "Ridgeline 56 Center at Ridgeline 56".
- /pricing: https://ridgeline56.example — "404 - Page not found" (404, dicoba ulang satu kali; 404 lagi).
- /about: https://ridgeline56.example — "About".
- /blog: https://ridgeline56.example — "Blog".
- /contact: redirect ke https://ridgeline56.example — "Booking".
- /careers: https://ridgeline56.example — "404 - Page not found" (404, dicoba ulang satu kali; 404 lagi).

## §3 Homepage
- Header gelap: "Ridgeline 56" + navigasi (Treatments, Conditions, Providers, About, Membership, Gallery, Blog, Contact, Book Now). Hero: gambar wanita di kanan; H1 sebagian tertutup modal.
- H1 (teks lengkap dari listing; hanya sebagian terlihat secara visual): "Premier Aesthetics World Class Care" — SEEN SEBAGIAN. "World Class Care" terlihat; "Premier Aesthetics" tertutup modal di tampilan atas setelah Home dan setelah reload.
- Ringkasan laporan: hero memperkenalkan pusat med-spa/estetika yang menawarkan treatment personal, natural, non-bedah, dengan penekanan pada hasil halus, kepercayaan diri, dan provider ahli; bagian "Why Choose" menekankan keamanan, keahlian, dan rencana yang disesuaikan. Paragraf panjang tidak dikutip.
- Heading dalam urutan halaman: H1 "Premier Aesthetics World Class Care" (SEEN sebagian, teks lengkap listing-only); H2 "Why Choose Ridgeline 56 Center" (SEEN); H2 "Start With What Matters To You" (SEEN); H2 "Subtle Changes. Real Confidence." (SEEN); H2 "Real Patients. Real Results." (SEEN); H2 "What Can We Help You With?" (SEEN); H2 "Treatments We Specialize In" (SEEN); H2 "Ridgeline 56 Center Providers" (SEEN); H2 "People Say It Best" (SEEN); H2 "Learn More Before You Decide" (SEEN). Teks badan di bawah beberapa heading sebagian tertutup modal.
- Kategori masalah: "Wrinkles & Fine Lines", "Skin Tone & Texture", "Volume Loss", "Skin Laxity". Treatment: "Botox", "HALO", "Dysport", "Juvéderm", "RHA", "Sculptra", "BBL HEROic", "DiamondGlow". TIDAK ada harga untuk treatment ini di homepage. Satu-satunya harga: tier keanggotaan di modal (Radiant $199/mo, Luminous $299/mo, Eternal $399/mo).
- Nama testimoni saja (tidak ada teks testimoni yang dikutip): Emrah Jusufoski, Teresa Messina, Maria Augone — semuanya SEEN di kartu "People Say It Best". Tidak ada nama testimoni lain yang terbaca jelas (modal menutupi sebagian karusel). Isi kutipan testimoni TIDAK dibangun — panel catatan "quote text not verified".
- Footer: "Latham:" "1072 Troy-Schenectady Rd Suite 201." "Latham, NY 12110" "Tel: 518-628-2306"; "Saratoga Springs:" "60 Railroad Pl." "Saratoga Springs, NY 12866" "Tel: 518-628-2306". "Powered By Alpha Aesthetics Partners." "All Rights Reserved." TIDAK ada alamat email di footer.
- Video/iframe (listing halaman): 2 iframe (satu tanpa nama, satu "WEB FORM 2"); 0 elemen <video> terdaftar.
- Gerakan/animasi: tidak ada gerakan berkelanjutan yang dapat dikonfirmasi dari screenshot diam. Gambar hero / before-and-after berbeda antar tampilan, dan halaman punya kontrol karusel, tetapi tidak ada timing autoplay atau durasi animasi yang terukur atau terlihat.
- Kegagalan pemuatan: pemeriksaan gambar browser berulang kali melaporkan gambar pending di homepage (10 pending di satu tampilan tengah, 8 pending di tampilan lain) dengan 0 tidak tersedia; beberapa gambar treatment/provider/testimoni dan gambar kartu blog tampak sebagai area abu-abu kosong di screenshot.
- Varian setelah reload: identik — URL, judul, layout atas, modal, dan pemberitahuan cookie yang sama langsung ada.

## §4 Sub-halaman (bagian atas saja)
- /pricing — H1 "Page not found" (SEEN). Salinan atas: "The page you are looking for doesn't exist or has been moved." Halaman 404 polos, tanpa header, footer, modal, atau pemberitahuan cookie; tidak ada informasi pricing. Dicoba ulang satu kali, hasil sama.
- /about — H1 "Experience the Gold Standard in Aesthetic Medicine" (teks lengkap dari listing; hanya ujung-ujungnya terlihat secara visual karena modal menutupi bagian tengah). Ringkasan laporan: pusat menyajikan dirinya sebagai praktik estetika terkemuka dengan pengalaman gabungan lebih dari 30 tahun, menggabungkan seni dan sains untuk hasil yang natural. Tautan "Learn More About Us" dan "Meet Our Providers" terdaftar.
- /blog — H1 "Blog" (SEEN). Tidak ada salinan pengantar di atas; bagian atas adalah daftar postingan: "The Benefits of Botox: Why It's More Than Just Wrinkle Reduction" — Feb 3, 2026; "What Is The Best Botox For Forehead Wrinkles?" — Feb 3, 2026; "HALO® Laser Treatment: Transform Your Skin with Ridgeline 56 Center" — Jan 29, 2026. Beberapa gambar postingan atas tampak sebagai placeholder abu-abu kosong.
- /contact — redirect ke /booking (lihat §2). H1 "Get Started" (SEEN). Ringkasan laporan: booking konsultasi dengan memilih lokasi dan mengisi formulir; detail kontak diberikan di samping formulir. Lokasi Latham dan Saratoga Springs, keduanya Tel: 518-628-2306; jam "Mon - Fri: 9 AM - 5 PM", "Sat: By Appointment", "Sun: Closed"; formulir awalnya kosong lalu dirender.
- /careers — H1 "Page not found" (SEEN). Salinan atas: "The page you are looking for doesn't exist or has been moved." Halaman 404 polos, tanpa header, footer, modal, atau pemberitahuan cookie; tidak ada informasi careers. Dicoba ulang satu kali, hasil sama.

## §5 Ringkasan kegagalan
- H1 homepage lengkap dan bagian tengah sebagian besar bagian homepage tidak dapat dibaca secara visual secara penuh, karena modal keanggotaan tetap menempel di tengah layar selama seluruh scroll dan tidak pernah ditutup. Kata-kata heading dan salinan lengkap untuk bagian-bagian itu bersandar pada listing halaman, bukan pada penglihatan tanpa halangan.
- Nama provider individu dan teks testimoni lengkap tidak dapat diverifikasi secara visual; hanya tiga nama testimoni di atas yang terlihat jelas, dan tidak ada teks testimoni yang dilaporkan.
- Tidak ada harga treatment yang dapat diamati di homepage atau di /pricing.
- /pricing dan /careers tidak dapat diamati sebagai halaman yang berfungsi: keduanya mengembalikan 404 polos pada percobaan pertama dan pada satu retry.
- /contact tidak dapat diamati sebagai halaman contact: redirect ke halaman booking.
- Perilaku video/iframe tidak dapat dikonfirmasi di luar jumlah listing (2 iframe, 0 video), karena konten iframe (terutama formulir booking) dirender hanya setelah jeda dan satu iframe formulir awalnya kosong.
- Animasi/gerakan tidak dapat di-timing atau dikonfirmasi, karena hanya screenshot diam yang diambil dan tidak ada durasi yang dinyatakan di halaman.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Modal keanggotaan menetap di tengah (tidak pernah ditutup) | Modal menetap (position:fixed, terverifikasi di CSS: .random-popup/.modal-bkg) | tidak berlaku (modal menetap, tanpa transisi terukur) | Terverifikasi |
| 2 | Pemberitahuan cookie menempel kiri bawah (tidak pernah ditutup) | tidak tercatat (tidak ada aturan position khusus pemberitahuan cookie di CSS) | tidak tercatat | Belum terverifikasi |
| 3 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 4 | 5 `<iframe>` di HTML mentah (2 Vimeo latar, 2 formulir feedback, 1 Embedly Vimeo) | 5 `<iframe>` di HTML mentah | 5 `<iframe>` di HTML mentah | Terverifikasi |
| 5 | prefers-reduced-motion di CSS | tidak ada prefers-reduced-motion di CSS | tidak ada prefers-reduced-motion di CSS | Terverifikasi |
| 6 | Spinner lightbox (spin) | 0.8s (spin, terukur di CSS) | linear | Terverifikasi |
| 7 | Transisi umum di CSS (Webflow) | .3s / .4s / .5s (terukur di CSS) | cubic-bezier(.23,1,.32,1) | Terverifikasi |
| 8 | Karusel testimoni (berubah sendiri, interval tidak terukur) | tidak tercatat (interval auto-advance karusel tidak terukur) | tidak tercatat | Belum terverifikasi |
| 9 | Header/navigasi atas (tidak terlihat saat scroll; tanpa aturan position khusus di CSS) | tidak tercatat (tidak ada aturan position khusus header di CSS) | tidak tercatat | Belum terverifikasi |
| 10 | Tidak ada gerakan lain teramati | tidak ada gerakan teramati (teramati browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=7, B=3, X=0. Filled: 12/20.

## §12 Catatan lain
- Terminal OK: homepage 111.948 byte, HTTP 200. CSS 1 file berhasil diunduh (Webflow shared, 107.105 byte, 107.092 karakter). File CSS Splide (cdn.jsdelivr.net/npm/@splidejs/splide@3.2.2/dist/css/splide-core.min.css) GAGAL diunduh (HTTP 000, setelah 1 retry) — timing khusus Splide BELUM TERAMATI, tanpa bypass.
- H1 mentah ×1: "Premier AestheticsWorld Class Care" (tanpa spasi di HTML mentah; dirender dengan spasi). <title> "Ridgeline 56 Center at Ridgeline 56". Video mentah 0 = 0 di listing browser. Iframe mentah 5 (2 Vimeo latar background=1, 2 formulir feedback, 1 Embedly Vimeo) vs 2 di listing browser — beda mentah-vs-browser dicatat di sini, menunggu keputusan Moy.
- Font (terukur): area-normal, area-normal-light, ivyora-display, "Helvetica Neue". Warna token: #1c1b18 (16×), #9b6faa (15×, ungu), #fafafa, #a1a1a1, #c8c8c8, #9c5c9d, #e6e2da.
- Transisi terukur: all .3s / .4s / .5s cubic-bezier(.23,1,.32,1) dan cubic-bezier(.165,.84,.44,1); background-color .1s. Keyframes: hanya spin (.8s linear infinite — spinner lightbox).
- Aturan position terverifikasi: .modal-bkg (fixed, z-index 19), .random-popup (fixed, z-index 2000), .close-modal (fixed), .cta-section (fixed), .div-block-88/.div-block-93 (fixed), .collection-list-wrapper-9 (fixed); sticky: .chart__row.title, .div-block-118.
- Modal keanggotaan di HTML mentah berupa wadah kosong <div class="random-popup"></div> (diisi JS); teks tier dibangun dari laporan observasi.
- /contact dibangun sebagai halaman booking (H1 "Get Started"), sesuai redirect yang teramati.
- H1 homepage dibangun lengkap dari teks listing ("Premier Aesthetics World Class Care") dengan catatan di sini bahwa "Premier Aesthetics" tertutup modal secara visual; H1 /about dibangun lengkap dari teks listing dengan catatan yang sama.
