# SPESIFIKASI REPLIKA — Lumen Craft North (#687, Godly, batch 138)

## 1. IDENTITAS
- Situs: Lumen Craft North — https://lumencraftnorth.example (redirect dari https://lumencraftnorth.example tanpa www.)
- Nomor: #687 (fase 2 Godly)
- Folder: `godly/Lumen Craft North/`
- Judul tab homepage: "Trusted AI analytics | Lumen Craft North"

## 2. RINGKASAN
Lumen Craft North adalah spreadsheet bertenaga AI untuk tim finance. Homepage menampilkan hero "What's after Excel?", strip logo, section kepercayaan, section build/deploy, tiga blok "Lumen Craft North is not…", section AI/SQL, data live, testimoni, dan CTA penutup. Header putih sticky dengan tombol "Book a demo" dan "Get started". /pricing menampilkan tiga paket tahunan; /about menampilkan halaman tentang; /blog, /contact, dan /careers semuanya halaman Netlify 404 di URL persis yang diminta.

## 3. STRUKTUR NAVIGASI
- Header putih sticky: logo Lumen Craft North / tanda "=" di kiri; tautan "Product", "Solutions", "Pricing", "Changelog", "Blog"; kanan: tombol "Book a demo" dan "Get started". Header tetap terlihat di atas viewport di setiap screenshot homepage yang di-scroll, sementara konten bergerak di bawahnya.
- Footer: kolom Product / Solutions / Resources / Company + wordmark besar "Lumen Craft North =" di bawah.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #262626 (teks utama, 46×), #737373 (21×), #ededed, #e5e5e5, #fafafa, #8d8d8d, #d4d4d4, #0d9488 (teal, 6×), #616161, #a05468, #e6e8eb, #f7f6f2, #f5f5f5.
- Font (terminal): Unica77 (primer; woff2 Unica77LLWeb-Regular/Medium, Unica77LLTT-Regular), Aeonik Fono (woff2 AeonikFono-Regular), Serrif Condensed (woff2 SerrifCondensed-Regular); variabel font lain: Anthropic Sans, Anthropic Serif, Inter, Lato, Hubspot.
- Ukuran teks tersering (terminal): 12px (29×), 14px (23×), 11px, 13px, 16px. Radius tersering: 8px (13×), 12px (13×), 6px (12×). Breakpoint: max-width 1100px (39×), 767px, 1280px, 1150px, 700px, 560px; min-width 1101px.
- H1 (terminal, CSS): class `home__hero-h1`; aturan h1 dasar font Serrif Condensed 110px / line-height 110px, berat 400, letter-spacing -.02em; aturan lain 80px dan 48px (media query).
- Container (terminal): class `layout__container` (tanpa class max-w Tailwind); grid layout kustom.
- Kalender pihak ketiga: CSS widget Calendly (2,461 karakter) dimuat dari assets.calendly.com — bukan CSS situs; tidak dipakai untuk nilai desain.

## 5. URUTAN SECTION HOMEPAGE
1. Hero — eyebrow "New" — "Agent Mode is here — Build a whole financial model in minutes"; H1 "What's after Excel?"; tombol "Start free" dan "Book a demo"; di bawah tombol: "No credit card required" dan "Free 14-day trial"; visual hero: screenshot spreadsheet/dashboard statis besar dengan grafik dan kartu tanya-jawab mengambang (bukan video).
2. Social proof — "Trusted by data-driven teams everywhere"; logo/nama: "Retool", "Gusto", "Intercom", "Databricks", "Perplexity", "Ramp", "Notion", "PayJoy", "Vanta", "Weights & Biases", "Verkada", "Mercury", "Drata", "PagerDuty".
3. "Why teams trust Lumen Craft North" — poin: "Lumen Craft North never trains on your data", "Lumen Craft North will never share your data with other AI tools", "SOC 2 Type II", "Private and secure", "Granular permissions", "Full audit log", "Your data stays yours. Period."
4. "Build analyses, reports, and dashboards without code" — "Meet the Lumen Craft North AI Agent", "Chat your way to answers", "Built-in charts and dashboards", "Connect to your sources", "Use any spreadsheet feature you know"; baris pendukung: "Ask any question, get an answer", "Build an entire model from one prompt", "Create beautiful charts and dashboards in seconds".
5. "Deploy analyses at the speed of thought" — copy (ringkasan): tidak ada lagi copy-paste, terhubung ke lebih dari 80 sumber data, dengan data live dan akses satu klik.
6. "Lumen Craft North is not a spreadsheet." — "Built-in dashboards", "Live data", "AI that writes the SQL".
7. "Lumen Craft North is not an AI agent." — "Full spreadsheet control", "Formulas you can trust", "No black box".
8. "Lumen Craft North is not a BI tool." — "No SQL required", "No waiting on data teams", "Answers in seconds, not days".
9. "AI that writes the SQL" — copy (ringkasan): tanya dalam bahasa Inggris biasa dan Lumen Craft North menulis, menjalankan, dan menjelaskan query.
10. "Live data, always in sync" — copy (ringkasan): sambungkan sekali dan dashboard tetap mutakhir.
11. "Answers in seconds, not days" — copy (ringkasan): tidak ada antrean tiket dan tidak menunggu tim lain.
12. "Your whole team can build with AI" — copy (ringkasan): tim finance, operations, product, dan marketing membangun di tempat yang sama.
13. "AI you can trust" — copy (ringkasan): setiap jawaban menunjukkan cara kerja, sumber, dan formulanya, dengan izin dan audit log.
14. "Foundations for AI that's ready for finance" — item: "SOC 2 Type II", "GDPR ready", "Private and secure", "Granular permissions", "Full audit log".
15. "Testimonials" / "Loved by finance teams" — satu testimoni terbaca penuh (lihat §7); kartu testimoni lain terlihat tetapi nama/peran tidak terbaca.
16. CTA penutup: "Your next answer is one prompt away." + tombol "Start free" dan "Book a demo".

## 6. HARGA
- Homepage: TIDAK ada harga di mana pun.
- /pricing (Annual dipilih): "Essential" — "$24k/year"; "Business" — "$36k/year"; "Enterprise" — "$60k/year". AI spend termasuk: "$250/mo", "$500/mo", "$1000/mo" (berurutan). Konektor tambahan: "+$199/mo" (Essential), "+$699/mo" (Business); "Included" (Enterprise). Ringkasan paket: Essential "For teams getting started with AI-powered spreadsheets"; Business "For growing teams that need more power and control"; Enterprise "For organizations that need security, scale, and support". Tombol: "Get started"; Enterprise "Talk to sales". Catatan "No credit card required". Toggle "Monthly" / "Annual" (Annual dipilih), catatan "All plans billed annually" / "Pay annually".
- Harga ditampilkan dengan tanda "$" saja di halaman; laporan mengidentifikasi mata uangnya sebagai US dollar. Di build, harga ditulis apa adanya dengan "$" (tidak ada token "USD" di build).

## 7. PER SECTION
- Hero: eyebrow "New" — "Agent Mode is here — Build a whole financial model in minutes"; H1 "What's after Excel?"; copy (ringkasan): spreadsheet bertenaga AI yang dipercaya tim finance terkemuka; bangun analisis, laporan, dan dashboard tanpa kode dan jawab pertanyaan tentang bisnis seketika. Tombol "Start free" dan "Book a demo"; di bawahnya "No credit card required" dan "Free 14-day trial". Visual hero: screenshot spreadsheet/dashboard statis besar dengan grafik dan kartu tanya-jawab mengambang; TIDAK ada video player atau kontrol play.
- Testimoni (satu-satunya yang terbaca penuh): "The killer app for finance." dan "Lumen Craft North is the only spreadsheet I trust to be both powerful and easy to use." — "Peter Walker, Head of Insights at Carta". Kartu testimoni lain terlihat, termasuk satu yang diawali "Our VP of Product uses Lumen Craft North every day to track our product metrics. It's become the foundation of how our team operates." — nama/peran kartu lain TIDAK terbaca dan TIDAK dibangun sebagai kutipan (panel catatan "quote text not verified").
- Footer: CTA "Your next answer is one prompt away." — "Start free" / "Book a demo". Kolom Product: "Agent", "Chat", "Dashboards", "Charts", "Formulas", "Automations", "Integrations". Solutions: "Startups", "Enterprise", "Finance teams", "Data teams", "Operations", "Product teams", "Marketing teams". Resources: "Blog", "Changelog", "Security", "Help center", "API docs", "Status", "Contact us", "Terms of service", "Privacy policy", "DPA", "Subprocessors". Company: "About us", "Careers", "Contact us", "Press kit". Baris bawah: "© 2026 Lumen Craft North, Inc. All rights reserved.", badge "SOC 2" dan "GDPR ready", tautan "LinkedIn", "X", "YouTube". Wordmark besar "Lumen Craft North =" membentang di bawah footer.
- Announcement bar: TIDAK ADA di homepage maupun di atas Pricing/About.
- Loader/spinner: TIDAK terlihat saat load awal homepage, saat scroll, saat reload, maupun di atas Pricing/About. Setelah reload, satu gambar homepage dilaporkan tidak tersedia (2400 × 390 px, di atas halaman), tetapi tampilan reload berada di footer sehingga gambar itu tidak dicek visual.
- Cookie dialog/pop-up: TIDAK ADA di titik mana pun — tidak ada banner cookie, dialog persetujuan, pop-up newsletter, atau overlay lain di homepage, saat reload, maupun di atas sub-halaman. Tombol chat bulat ungu kecil terlihat di kanan bawah tampilan atas Pricing; provider/labelnya tidak terbaca dan tidak diklik.
- /blog, /contact, /careers: TIDAK menampilkan header, navigasi, announcement bar, cookie dialog, atau footer Lumen Craft North sama sekali — hanya halaman Netlify 404 polos (lihat §9).

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Build tab progress | build-tab-progress var(--build-tab-duration,7s) linear forwards ada di CSS | linear | terverifikasi |
| 3 | Chat item fade-in | chatItemFadeIn .25s ease-out both ada di CSS | ease-out | terverifikasi |
| 4 | Mockup shimmer/spark/working | mockup-claude-shimmer 2000ms linear infinite; spark/working .8s steps(8) infinite ada di CSS | linear; steps(8) | terverifikasi |
| 5 | Writeback animations | 5s cubic-bezier(.34,1.2,.64,1) .5s forwards (varian ease / cubic-bezier(.22,1,.36,1)) ada di CSS | cubic-bezier(.34,1.2,.64,1) | terverifikasi |
| 6 | Tombol / hover (transition) | transform .3s ease-in-out; opacity .2s ease-out; width/background-color .15s ease-out ada di CSS | ease-in-out; ease-out | terverifikasi |
| 7 | Header (sticky) | sticky/fixed ada di CSS (2× sticky, 3× position:fixed); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 8 | Video (6 <video> raw HTML) | 6 <video> di HTML mentah (autoplay muted playsinline; loop pada 3 kartu); durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 9 | Loader/spinner | 0 elemen loader/spinner di HTML mentah; 0 "loader/spinner" di CSS | tidak tercatat | terverifikasi |
| 10 | Modal/cookie | tidak tercatat | tidak tercatat | BELUM terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Header sticky: tetap di atas saat konten di-scroll di setiap langkah scroll homepage.
- Hero: gambar statis; tidak ada video player.
- Toggle Monthly/Annual di /pricing (Annual dipilih); harga tab lain (Monthly) tidak teramati.
- Section muncul saat scroll (scroll-driven revealing): tiap section masuk ke viewport saat di-scroll ~0,7 layar; dalam screenshot diam hanya tampak sebagai konten yang masuk viewport — tidak ada gerakan kontinu yang tertangkap dalam satu frame diam.
- TIDAK ada gerakan lain yang terlihat: tidak ada carousel, marquee/ticker, elemen berputar, loader berputar, video autoplay, atau pop-up beranimasi di screenshot mana pun. Baris logo, gambar hero, kartu testimoni, dan toggle pricing tampak statis.
- Tombol chat bulat ungu kecil di kanan bawah tampilan atas Pricing (provider tidak diketahui; tidak diklik).

## 9. SUBPAGE
- /pricing → lumencraftnorth.example H1 "Pricing"; copy (ringkasan): harga sederhana yang berkembang bersama pengguna; mulai gratis dan upgrade saat siap. Toggle "Monthly" / "Annual" (Annual dipilih); catatan "All plans billed annually" / "Pay annually". Harga di §6. Tombol chat bulat ungu kecil di kanan bawah (provider tidak diketahui). Tidak ada announcement bar, loader, cookie dialog, atau pop-up di atas halaman ini.
- /about → lumencraftnorth.example H1 "We're building the future of spreadsheets."; copy (ringkasan): Lumen Craft North berawal dari gagasan bahwa spreadsheet adalah alat paling kuat dalam bisnis tetapi terjebak di masa lalu; tim membangunnya kembali untuk era AI — cukup kuat untuk finance dan cukup sederhana untuk semua orang. Tombol "See open roles" dan "Get in touch". Terlihat juga di atas: foto tim dan fakta "Founded 2021" dan "San Francisco, CA". Tidak ada harga, announcement bar, loader, cookie dialog, atau pop-up di atas halaman ini.
- /blog, /contact, /careers → ketiganya halaman Netlify 404 yang sama di URL persis yang diminta (tanpa branding Lumen Craft North, tanpa header/navigasi/footer): H1 "Page not found"; copy "Looks like you've followed a broken link or entered a URL that doesn't exist on this site."; di bawah pembatas: "If this is your site, and you weren't expecting a 404 for this path, please visit Netlify's "page not found" support guide for troubleshooting tips." (kata ""page not found" support guide" adalah tautan; tidak diklik). Tidak ada H2, copy, harga, tombol (selain tautan panduan itu), atau konten Lumen Craft North di ketiganya.

## 10. FOOTER
- Lihat §7 (kolom Product/Solutions/Resources/Company, baris bawah "© 2026 Lumen Craft North, Inc. All rights reserved.", badge "SOC 2" dan "GDPR ready", tautan "LinkedIn", "X", "YouTube", wordmark besar "Lumen Craft North =").

## 11. ALUR PENGGUNA
- Homepage → hero ("Start free" / "Book a demo") → section build/deploy → testimoni → CTA penutup.
- /pricing: toggle Annual → pilih paket → "Get started" / "Talk to sales" (Enterprise).
- /blog, /contact, /careers di URL persis yang diminta adalah halaman 404 (tautan "Blog" dan "Contact us" di footer mengarah ke path yang sama — 404 terjadi di path yang diminta, bukan klaim tidak ada halaman blog/kontak di path lain).

## 12. YANG BELUM PASTI
- 6 elemen <video> di HTML mentah homepage (3 build-video__media: forecast/margin/funnel mp4 — yang pertama autoplay muted playsinline; 3 build-card__media dengan loop) TIDAK terlihat sebagai player di browser. TIDAK dibangun sebagai video; hanya dicatat di sini dan dibangun sebagai panel berlabel.
- Apakah loader/spinner/banner cookie berkedip sebentar sebelum screenshot pertama di halaman mana pun — tidak ada yang terlihat di tampilan yang tertangkap, tetapi kilatan di bawah satu detik sebelum capture tidak bisa dikesampingkan dari tampilan diam saja.
- Level heading persis (H2 vs H3) dari tiap sub-heading homepage, karena daftar teks halaman tidak memberi label pada semuanya.
- Nama, peran, dan wording penuh kartu testimoni selain Peter Walker — teksnya kecil di screenshot.
- Apakah baris logo homepage adalah marquee bergerak atau baris statis — tampak statis di screenshot diam.
- Apakah versi trailing-slash /blog/, /contact/, atau /careers/ ada — hanya URL persis di penugasan yang dibuka, dan ketiganya mengembalikan Netlify 404 di atas; footer sendiri menautkan "Blog" dan "Contact us", jadi 404 adalah di path yang diminta, bukan klaim tidak ada halaman blog/kontak di path lain.
- Detail pricing, konten About, dan konten lain di bawah atas tiap sub-halaman — hanya bagian atas yang teramati.
- Tujuan tautan footer — label dikutip di atas, tetapi tidak ada tautan yang diklik.
- Identitas/provider tombol bulat ungu kecil di kanan bawah atas Pricing, dan apakah tombol yang sama muncul di homepage — tidak diklik dan labelnya tidak terbaca.
- Harga ditampilkan dengan "$" saja; laporan mengidentifikasi mata uangnya sebagai US dollar. Di build, harga ditulis apa adanya dengan "$" (tidak ada token "USD" di build).
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (7V/2B/1X); sel Durasi/Easing terisi: 13.
