# Spesifikasi — Velora 418 (velora418.example → velora418.example)

- Situs: https://velora418.example (redirect dari https://velora418.example)
- Batch: 191 (#953)
- Sumber: SiteInspire
- Observasi visual langsung oleh Agot via browser, 28 Nov 2026 (Environment 1)
- Inspeksi terminal: OK — lihat bagian Inspeksi Terminal di bawah

## H1 per halaman (teramati di browser)
- index.html: 0 — homepage TANPA H1 (satu-satunya H2 adalah dialog cookie "You control your data")
- pricing.html: 1 — "Something's wrong here…"
- about.html: 1 — "Something's wrong here…"
- blog.html: 1 — "Something's wrong here…"
- contact.html: 1 — "Contact customer service"
- careers.html: 1 — "Something's wrong here…"

## Video per halaman (teramati di browser)
- Homepage: 0 `<video>`; hero adalah 1 iframe berlabel "desktop video".
- /pricing, /about, /blog, /careers: 0 video.
- /contact: 0 video.

## Iframe per halaman (teramati di browser)
- Homepage: 1 iframe ("desktop video").
- /pricing, /about, /blog, /careers: 0 iframe.
- /contact: 0 iframe.

## Gambar per halaman (teramati di browser)
- Homepage: 1 decoded, 0 pending (saat cek akhir).
- /pricing, /about, /blog, /careers: 9 decoded masing-masing, 0 pending.
- /contact: 1 decoded, 0 pending.

## Inspeksi Terminal — Nilai CSS Terukur
- Homepage: 389.347 byte (curl, 1 percobaan).
- CSS: 1 file (`/_next/static/css/6bb40ed1461ef5c0.css`), 87.691 byte.
- HTML mentah: 0 `<video>`; 11 `<img>`; 0 `<h1>`; 2 `<iframe>` — video Vimeo "desktop video" (ID 1249962265) dan "mobile video" (ID 1249962264), keduanya autoplay=1, loop=1, muted=1, background=1.
- Literal "USD": 2× — keduanya HANYA di konfigurasi JSON (`"currency":"USD"`), bukan teks terlihat.
- Font: wwbeta8 (preload `/fonts/wwbeta8-regular.woff2`); --font-sans dan --font-display = 'wwbeta8'. Tidak ada @velora418-face di satu file CSS yang diunduh.
- Durasi (kelas Tailwind): duration-100 / 150 / 200 / 300 / 500 / 1000 (masing-masing 2×).
- Animasi terukur: accordion-down/up .2 detik ease-out; drawer-slide-up-slow .7 detik ease-in-out; fadeSlideIn / fadeSlideInReverse .5 detik cubic-bezier(.24,.24,.35,1); progress 4 detik linear forwards; pulse 2 detik cubic-bezier(.4,0,.6,1) infinite; pulse-custom 2 detik infinite; ripple .8 detik cubic-bezier(.4,0,.2,1); scroll 2 detik ease-in-out .8 detik 1; spin 1 detik linear infinite.
- Keyframes: accordion-down/up, drawer-slide-up-slow, enter, exit, fadeSlideIn, fadeSlideInReverse, progress, pulse, pulse-custom, ripple, scroll, spin.
- Transition-duration tersering: .15 detik (12×). Easing tersering: cubic-bezier(.4,0,.2,1) (16×).
- Breakpoints: 640px / 768px / 1024px / 1280px / 1536px (masing-masing 2×).

## Halaman utama
- Top banner: "Flash Sale is on* - Ends Monday. Shop now." Banner kedua: "Note: Due to changes in U.S. customs regulations, prices may increase, and orders may now be subject to customs duties."
- Nav: NEWS, SHOP, EXPLORE, HOLIDAY GIFT EDIT, FLASH SALE, Search, Cart.
- TANPA H1, TANPA H3. Satu-satunya H2 adalah dialog cookie "You control your data". Konten utama homepage adalah satu link/iframe berlabel "desktop video".
- Hero: video tidak dimainkan. Saat load pertama dan setelah dua percobaan scroll, area di belakang dialog cookie adalah abu-abu polos — video/gambar belum render secara visual. Setelah satu reload dan waktu lebih lama, muncul gambar kain dotted gelap dengan teks sale besar di belakang dialog (masih sebagian tertutup).
- Fragmen hero "60%" + "DIS…NT" TIDAK dibangun sebagai copy (bukan kata/harga terverifikasi) — dicatat di §12 saja.
- Cookie dialog "Cookie Information banner" di tengah: H2 "You control your data", meredupkan halaman di belakangnya. Teks isi DIRINGKAS. Link: "Read more about cookies", "Google privacy policy" (tab baru), "Show details" (tertutup), "Cookie Information" (tab baru) di bawah "Powered by:". Tombol "Decline all" dan "Accept all" (hijau). Toggle: Necessary (on, disabled), Functional, Statistical, Marketing (off). Tidak ada tombol "Save settings" yang terlihat dalam keadaan tertutup. Dialog tidak ditutup. Dua scroll ~0,7 layar tidak menghasilkan gerakan yang terlihat — konsisten dengan modal yang mengunci scroll.
- Footer (dibaca dari daftar isi halaman, BUKAN scroll visual): label teks polos "CUSTOMER SERVICE", "INFO", "B2B", "Payment Options", "Delivery Options" (bukan heading); grup link Contact us, Delivery, Returns, Find Your Store, Size Guide, About Velora 418, Terms and Conditions, Privacy Policy, Cookie Policy, Job Opportunities, B2B, "@ velora418.example"; "Sign up to our newsletter"; "©DK Company Online A/S2026" (apa adanya, tanpa spasi sebelum 2026). Tidak ada email, alamat pos, atau nomor telepon di footer. Tidak ada produk, harga, atau testimoni di homepage.

## Sub-halaman
- /pricing, /about, /blog, /careers: 404 yang SAMA. H1 "Something's wrong here…", copy "We can't find the page you're looking for.", tombol "Return to previous page" dan "Continue shopping". Judul tab kosong. Banner atas, header, dan footer sama seperti homepage. Masing-masing 9 gambar decoded, 0 video/iframe. TANPA dialog cookie. Tidak ada konten pricing/about/blog/careers yang sesungguhnya.
- /contact: LIVE. H1 "Contact customer service". Intro: "Need help?", "We are here to help you.", "Please call our customer service, (+45) 88 44 15 86 or write us an email, hello@velora418.example." Jam: Mon–Thu 10:00–14:00, Fri 10:00–13:00, Sat–Sun Closed. "The phones are closed for lunch between 12:00 and 12:30, Monday to Thursday", "We will always respond as quick as possible." Dialog cookie juga ada di halaman ini. 1 gambar decoded, 0 pending.

## §8A — Durasi & Easing Animasi
| # | Elemen | Durasi | Easing | Status |
|---|--------|--------|--------|--------|
| 1 | Video (0 `<video>` di HTML mentah; video via iframe Vimeo) | 0 `<video>` di HTML mentah; 2 iframe Vimeo (autoplay=1, loop=1, muted=1 terukur) | tidak tercatat | Terverifikasi |
| 2 | Gambar (11 `<img>` di HTML mentah) | 11 `<img>` di HTML mentah | tidak tercatat | Terverifikasi |
| 3 | H1 (0 `<h1>` di HTML mentah) | 0 `<h1>` di HTML mentah | tidak tercatat | Terverifikasi |
| 4 | Iframe (2 `<iframe>` di HTML mentah) | 2 `<iframe>` Vimeo di HTML mentah | tidak tercatat | Terverifikasi |
| 5 | Dialog cookie "Cookie Information banner" di tengah, scroll terkunci | scroll terkunci oleh dialog cookie (teramati) | tidak tercatat | Terverifikasi |
| 6 | Hero abu-abu polos saat load pertama | hero abu-abu polos saat load pertama, lalu render setelah reload (teramati) | tidak tercatat | Terverifikasi |
| 7 | Animasi progress (CSS) | 4 detik (terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 8 | Animasi spin (CSS) | 1 detik (terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 9 | Transition tersering (CSS) | 0,15 detik (terukur di CSS, tersering) | cubic-bezier(.4,0,.2,1) (terukur di CSS, tersering) | Terverifikasi |
| 10 | Gerakan di semua halaman | tidak ada gerakan teramati (terverifikasi) | tidak tercatat | Terverifikasi |
§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 9/20.

## §12 Catatan lain
- Fragmen hero "60%" + "DIS…NT" TIDAK dibangun sebagai copy — bukan kata/harga terverifikasi karena dialog cookie menutupinya; dicatat di sini saja.
- Raw-vs-browser (menunggu Moy): 0 `<video>` mentah vs 0 browser (video hanya lewat iframe Vimeo); 11 `<img>` mentah vs 1 decoded di browser homepage; 0 `<h1>` mentah vs 0 browser; 2 `<iframe>` mentah (desktop + mobile video) vs 1 iframe ("desktop video") di browser.
- Literal "USD" 2× HANYA di konfigurasi JSON (`"currency":"USD"`), bukan teks terlihat — tidak dibangun di mana pun.
- Footer TIDAK pernah tercapai dengan scroll visual (dialog cookie mengunci scroll) — footer dibaca dari daftar isi halaman.
- Judul tab 4 halaman 404 kosong; judul tab /contact "velora418.example | Contact customer service".
- Tidak ada video yang dimainkan; tidak ada animasi/gerakan yang terlihat.
