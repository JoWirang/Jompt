# Prompt Final — Ridgeline Plus (batch 249, #1244)

Situs: https://ridgelineplus.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## Ringkasan
- Homepage: https://ridgelineplus.example → https://ridgelineplus.example (www ditambahkan); judul "Ridgeline Plus - Ridgeline Plus".
- Tidak ada banner cookie, modal, sign-in wall, bot check, atau CAPTCHA. Satu-satunya overlay: prompt notifikasi tertunda setelah tekanan Home ("Subscribe to our notifications for the latest news and updates. You can disable anytime." + "Later" + "Subscribe"); tidak ditutup; tidak ada saat pertama dimuat atau segera setelah reload; pemicunya tidak dapat ditetapkan.
- Header TIDAK fixed — keluar dari tampilan setelah scroll pertama. Tombol potret/avatar bundar kanan bawah tampak fixed (tetap terlihat saat scroll, di footer, setelah Home dan reload).
- Home dan reload bekerja; satu varian setelah reload: keempat counter statistik reset ke "0".
- H1: DUA — "A MULTIPLE AWARD WINNING DEDICATED NETWORK CONNECTING TALENT, CAREERS & OPPORTUNITY IN THE UNITED KINGDOM" (SEEN) dan "Ridgeline Plus" (SEEN).
- Heading lain, semuanya SEEN: H2 "Your Student Identity. Your Future Asset."; H3 "Your Story. Your Brand. Your Opportunities. Build Today. Stand Out Tomorrow."; H2 "Download Ridgeline Plus App Today"; H4 "Portfolio", "Activities", "Network", "Reputation"; H3 "Ridgeline Plus Rank & Points", "Portfolio as Social Proof", "Personal Branding & Visibility", "Trusted by Real Connections"; H5 footer "Know More About Us", "Work With Us", "Services", "Our Impact", "Compliances", "Get The App".
- Sub-copy (diringkas): hero mengundang terhubung/berbagi ide/meminta saran/menemukan peluang karier dan pendidikan tinggi; identitas (memamerkan skill/karya/aktivitas/pencapaian/ide, personal brand, pengakuan); aplikasi (Portfolio, Activities, Network, Reputation + Rank & Points, Portfolio sebagai bukti sosial, Personal Branding & Visibility, Trust Index); "Trusted by students, graduates, professionals & businesses across the UK".
- Layanan/fitur: tiga penawaran hero, empat fitur aplikasi, footer "Services": "Innovator Founder VISA" dan "Business Branding". Tidak ada produk atau harga; tidak ada harga £/$.
- Statistik (nilai listing): "148+" Business Members, "2k" Job Opportunities, "248+" Training & Internship Areas, "496+" Events, Webinars & Workshops (screenshot tampak 150+/3k/250+/500+ — build memakai nilai listing).
- Testimoni: TIDAK ADA. "Nagaraju Muppa and Sikandar Ray" di gambar mock-up ponsel bukan testimoni — tidak dibangun sebagai nama testimoni.
- Footer: 6 kolom H5 + tautan (About, Gallery, Press, Blog, FAQs, Internship, Placement, Career, Success Stories, Impact Reports, Case Studies, Our Associates, Testimonials, Copyright Policy, Privacy Policy, Cookies Policy, Child Safety Policy, User Agreement, Contact Us); sosial Facebook, Youtube, Linkedin, Instagram; teks "desktop"; "© 2026 Ridgeline Plus CIC. All Rights Reserved". Tidak ada alamat pos, telepon, atau email; "Call Us Today" tanpa nomor; pencarian "@" kosong.
- Video/iframe listing: 0 video, 0 iframe. Mock-up ponsel adalah gambar.
- Gerakan: counter statistik beranimasi dari "0" (durasi tidak terukur); kolase hero statis.
- /pricing dan /careers: halaman 404 (H1 "Looks like you got lost!" SEEN). /about: dari /about-us/, tanpa H1 (H2 "Connecting People Creating Opportunities Building Futures"). /blog: dari /blog-or-vlog-which-ones-better-for-you/, H1 "Blog Or Vlog- Which one’s better for you?" SEEN + byline. /contact: dari /contact-us/, tanpa H1 (H2 "A dedicated social media to facilitate the higher education globally").

## Struktur halaman
- `index.html` — beranda (header + hero + 2 H1 + identitas + aplikasi + statistik + footer 6 kolom + tombol avatar fixed + prompt notifikasi; 0 video, 0 iframe).
- `pricing.html` — halaman 404 (H1 "Looks like you got lost!" SEEN + "We couldn't find the page you were looking for." + breadcrumb + "Return Home").
- `about.html` — halaman About dari /about-us/ (H2 "Connecting People Creating Opportunities Building Futures" SEEN + 4 nilai + pendiri; tanpa H1).
- `blog.html` — halaman postingan blog dari /blog-or-vlog-which-ones-better-for-you/ (H1 "Blog Or Vlog- Which one’s better for you?" SEEN + byline).
- `contact.html` — halaman Contact dari /contact-us/ (H2 "A dedicated social media to facilitate the higher education globally" SEEN + formulir; tanpa H1).
- `careers.html` — halaman 404, sama seperti /pricing (H1 "Looks like you got lost!" SEEN).
- `style.css` — gaya (biru; panel catatan).
- `script.js` — catatan.

## Homepage
- Header (logo biru "Ridgeline Plus / Uniting Students Globally" + menu About Us/Gallery/Press/Work With Us/Success Stories + "Call Us Today") + hero (kolase foto gelap + 3 ikon bundar + "Install Our App" + "View On Web") + H1 (a) + identitas (H1 "Ridgeline Plus" + H2 + H3) + aplikasi (H2 + 4 H4 + 4 H3) + statistik (4 counter + "Trusted by students...") + footer 6 kolom + tombol avatar + prompt notifikasi.
- Tidak ada produk berharga, testimoni, atau detail kontak. 0 video, 0 iframe.

## Sub-halaman
- /pricing, /careers: masing-masing halaman 404 (H1 "Looks like you got lost!" SEEN + "We couldn't find the page you were looking for." + breadcrumb "Home » Error 404: Page not found" + "Return Home"; logo header tampak persegi panjang kosong abu-abu; /careers: 3 gambar tidak tersedia termasuk area logo).
- /about: dari /about-us/ — eyebrow "About Us" + H2 "Connecting People Creating Opportunities Building Futures" SEEN + ringkasan platform pendidikan tinggi + nilai "Clarity", "Unity", "Stability", "Growth" + "Meet Our Founder / Dr. Manas Ranjan Hota". Tanpa H1.
- /blog: dari /blog-or-vlog-which-ones-better-for-you/ — H1 "Blog Or Vlog- Which one’s better for you?" SEEN + byline "Poushali Bagchi", "March 25, 2022", "10:53 am", "No Comments", "347 total views" + gambar unggulan "Blog vs. Vlog" (3 gambar tidak tersedia menurut pemeriksaan gambar).
- /contact: dari /contact-us/ — H2 "A dedicated social media to facilitate the higher education globally" SEEN + tautan "Call Us Today" dan "Mail Us Today" (tanpa nomor/email) + formulir (Name, Email, Phone Number, Subject, Message, "Send message"). Tanpa H1.

## Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 1 mentah (tag kosong). Gambar: 29 `<img>` mentah.
- Gerakan: counter dari "0" (durasi tidak terukur); kolase hero statis.
- Loading: 8 decoded pertama dimuat, 11 decoded + 1 pending setelah scroll pertama, 17 decoded di footer; setelah reload 9 decoded, 0 pending, 0 tidak tersedia. Tidak ada area kosong di beranda.

## Warna dan tipografi (terukur dari terminal)
- Font: "Open Sans" + "Roboto" + "Roboto Slab" + "Helvetica Neue".
- Warna: biru situs (tidak terpetakan ke satu token hex dominan di file gabungan 5 MB); putih #fff.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header TIDAK fixed (teramati langsung) | tidak berlaku (header tidak fixed — teramati keluar dari tampilan setelah scroll pertama, tidak ada aturan position untuk header di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Tombol avatar bundar fixed (teramati langsung) | tidak berlaku (tombol tetap terlihat saat scroll — teramati langsung, aturan CSS tidak teridentifikasi) | tidak berlaku (tidak ada gerakan terukur) | Belum terverifikasi |
| 3 | Counter statistik beranimasi dari "0" | tidak tercatat (counter teramati beranimasi dari 0, durasi tidak terukur) | tidak tercatat | Belum terverifikasi |
| 4 | Animasi fadeIn 0.6s ease-out forwards (inline `<style>`) | 0,6 detik (animation:fadeIn 0.6s ease-out forwards, terverifikasi di inline `<style>`) | ease-out | Terverifikasi |
| 5 | Animasi bgMove 30s linear infinite (inline `<style>`) | 30 detik (animation:bgMove 30s linear infinite, terverifikasi di inline `<style>`) | linear | Terverifikasi |
| 6 | Animasi spin 2s infinite linear (loading/spinner) | 2 detik (animation:spin 2s infinite linear, terverifikasi di CSS) | linear | Terverifikasi |
| 7 | Transisi umum all .3s ease | 0,3 detik (transition:all .3s ease, terverifikasi di CSS) | ease | Terverifikasi |
| 8 | 0 `<video>` di listing dan di HTML mentah | tidak berlaku (0 video di listing dan 0 di HTML mentah, terverifikasi) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | 0 `<iframe>` di listing | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion di CSS | ADA (3 penyebutan di CSS, incl. @ridgelineplus (prefers-reduced-motion:reduce) yang mematikan animasi) | tidak berlaku (aturan motion terkurangi ada) | Terverifikasi |

§8A counts: V=7, B=3, X=0. Filled: 14/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://ridgelineplus.example — dicek terminal 29 Nov 2026, homepage 207.792 byte, CSS situs 1 file (4.966.162 karakter; aad5b518365ff29fac65ffe23af3f211.css 4.966.316 byte, file gabungan LiteSpeed) + 20 blok inline `<style>` 73.086 karakter. Dua CSS library terpisah tidak dibedah (jQuery UI CDN, Font Awesome CDN).
- Font: "Open Sans" + "Roboto" + "Roboto Slab" + "Helvetica Neue".
- Warna token: putih #fff (×1024 di file gabungan); tidak ada satu token hex dominan situs yang terpetakan di file gabungan 5 MB.
- Elemen utama: header TIDAK punya aturan position di CSS; tombol avatar bundar kanan bawah tampak fixed (aturan CSS tidak teridentifikasi); breakpoint `@ridgelineplus (max-width:800px)` (×87), 544px (×75); H1 mentah ×2 (sama dengan listing); video mentah 0; iframe mentah 1 (tag kosong); img mentah 29; literal "USD" ×0; H4 mentah ×9 vs listing ×4.
- Durasi & easing: fadeIn 0.6s ease-out forwards (inline); bgMove 30s linear infinite (inline); spin 2s/3s infinite linear; blink 1.06s steps(1) infinite; pulse 6s ease infinite; fadein .6s; transisi tersering all linear .2s (×257), .3s all (×47), all .3s ease (×34); keyframes 90+ (sebagian besar spinner/loader plugin).
- Yang BELUM TERAMATI: durasi counter statistik tidak terukur; aturan CSS tombol avatar tidak teridentifikasi; tidak ada durasi animasi lain yang tidak ada di CSS yang diambil.
