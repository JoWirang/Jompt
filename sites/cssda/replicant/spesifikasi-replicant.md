# Spesifikasi — Halcyon Co East (batch 252, #1256)

Situs: https://halcyoncoeast.example Observasi visual 30 Nov 2026; inspeksi terminal 30 Nov 2026 (OK — homepage 238.622 byte; 2 file CSS terpakai 293.367 karakter; 1 file CSS kosong).

## §1 Ringkasan
- Homepage: https://halcyoncoeast.example (tanpa redirect). Judul tab: "AI agents for customer service | Halcyon Co East". /pricing di-redirect ke /request-pricing ("Halcyon Co East pricing | Flexible AI for scalable customer support"). /about: "About | Halcyon Co East". /blog: "Blog | Halcyon Co East". /contact: "Contact Us | Halcyon Co East". /careers: "Careers | Halcyon Co East".
- Panel pemblokir: banner cookie di beranda saja, teks diawali "This website stores cookies on your computer. These cookies are used to collect information about how you interact with our website and allow us to remember you.", satu tombol biru "Accept" (tidak diklik; tidak ada tombol tolak/tutup). Banner fixed di atas dan menutupi bagian tengah navigasi header selama terlihat. Tidak ada sign-in wall, age gate, bot check, pop-up, atau modal lain.
- Yang tetap menempel saat scrolling: header (logo + "REQUEST A DEMO") fixed; banner cookie fixed di atas selama terlihat.
- Home bekerja: satu tekanan Home mengembalikan halaman ke atas; setelah Home dan scroll ulang, hero dan bagian beranda identik — tidak ada perubahan varian. Satu-satunya perbedaan adalah banner cookie: terlihat saat load pertama, tidak terlihat di screenshot sub-halaman, tidak terlihat di screenshot atas beranda yang di-reload, lalu terlihat lagi di atas setelah Home + scroll.
- H1: "When your business relies on the phone ringing, every call has to go right" — level 1, SEEN.
- Heading dalam urutan halaman, semuanya SEEN: H1 "When your business relies on the phone ringing, every call has to go right"; H2 "Trusted on the calls that matter most"; H2 "Your results are our business"; H3 "Achieving a 50% call resolution rate"; H2 "Move quickly. Sacrifice nothing."; H2 "Resolution, not deflection"; H2 "More human support"; H2 "No more waiting"; H2 "Personalized everything"; H2 "Great service starts with resolution"; H2 "Security & Compliance"; H2 "Stop experimenting. Start resolving."; H3 "Replicate your best agents. Transform every call."; H3 "STAY UP TO DATE"; H3 "PLATFORM"; H3 "INDUSTRIES"; H3 "CASE STUDIES"; H3 "RESOURCES"; H3 "COMPANY".
- Produk/layanan: layanan platform "Overview", "Conversation Automation", "Conversation Intelligence", "Integrations", "Safety & Security"; industri "Insurance", "Health Services", "Home Services", "Financial Services", "Travel & Hospitality", "Retail", "Transportation". TIDAK ADA harga di halaman mana pun. Teks halaman pricing: "Flexible pricing that scales with you", "Our pricing plans are designed to grow with your business", "pay as you go", "Request Pricing" — tanpa jumlah dolar, tier, atau harga.
- NAMA testimoni saja: Stetson Wood (Sunrun) di beranda; Nigel Ponds, Lisa Rivier, George McConnell di /pricing. Tab testimoni lain hanya nama perusahaan: AAA, Southwest Medical Imaging — tanpa nama orang. Testimoni careers hanya peran: "VP of Global Sales", "VP of Global Customer Success", "Senior Director, Partner Marketing", "Customer Success Manager" — tanpa nama orang.
- Detail kontak footer: TANPA alamat pos, TANPA telepon, TANPA email di footer. Tautan footer: Facebook, X, LinkedIn, YouTube; "Media Inquiries", "Terms of Service", "Privacy Policy", "Cookie Policy", "Vulnerability Disclosure Program". Baris copyright persis: "Copyright © 2026 Halcyon Co East, Inc, All Rights Reserved". Satu-satunya email yang terlihat di mana pun: "hello@halcyoncoeast.example" di /contact (di bawah "Media Inquiries").
- Jumlah video dan iframe dari listing halaman: beranda 3 iframe (testimoni pelanggan, lightbox "WATCH THE FILM", "data"); 1 elemen video, "Unable to play media." dan disabled. /pricing: 1 iframe ("data"); tidak ada video. /about: 1 iframe ("data"); 1 elemen video "Unable to play media." dan disabled. /blog: 1 iframe ("data"); tidak ada video. /contact: 1 iframe ("data"); tidak ada video. /careers: 2 iframe ("Working At Halcyon Co East | Employee Video", "data"); 1 elemen video "Unable to play media." dan disabled.
- Gerakan/animasi: tidak ada loader/splash di pemuatan halaman mana pun; halaman langsung ter-render. Tab testimoni beranda TIDAK auto-advance selama sekitar dua menit — "Customer Testimonial: Stetson Wood of Sunrun" tetap terpilih. Kontrol journey di About ("2017", "2019", "2023", "Today") tidak menunjukkan auto-advance selama pengamatan. Tidak ada counter yang teramati beranimasi — angka "1,000,000,000+" statis di screenshot. Tidak ada gerakan marquee — grid logo pelanggan statis. Scroll-triggered reveal tidak di-timing atau diverifikasi.
- Kegagalan pemuatan / area kosong: beranda — satu elemen video "Unable to play media." (disabled); beberapa gambar di listing bernama "Unicorn Studio Scene", latar hero yang terlihat adalah gambar abstrak warna-warni. /pricing — panel "Request Pricing" berupa kotak biru pucat kosong, tanpa field formulir yang terlihat. /contact — panel "Let's Talk" berupa kotak oranye kosong, tanpa field formulir yang terlihat. /blog — area gambar artikel unggulan abu-abu/kosong saat load, 2 gambar dilaporkan pending; tombol subscribe ditampilkan disabled. /about — 1 gambar dilaporkan pending saat sampling di load. /careers — elemen video "Unable to play media." (disabled).

## §2 Struktur halaman
- `index.html` — beranda (header fixed + banner cookie + hero + rating analis + H1 + grid studi kasus + pita statistik + testimoni Stetson Wood + pendekatan + "WATCH THE FILM" + "Security & Compliance" + CTA + footer; 1 video "Unable to play media.", 3 iframe di listing).
- `pricing.html` — pricing (H1 "Flexible pricing that scales with you" + panel "Request Pricing" kosong + 3 nama testimoni + "Explore what's possible with Halcyon Co East"; TANPA harga).
- `about.html` — about (H1 "Pioneers in Conversational AI" + video "Unable to play media." + statistik "200+", "65", "9 Years", "1,000,000,000" + timeline 2017/2019/2023/Today + H2 listing-only "Our leadership team" dan "Our technical prowess").
- `blog.html` — blog (H1 "AI insights that scale" + gambar unggulan abu-abu + kolom pencarian + tombol subscribe disabled + 6 filter kategori + 11 artikel H2).
- `contact.html` — contact (H1 "See what Halcyon Co East can resolve for you" + panel "Let's Talk" kosong + "Media Inquiries" + "hello@halcyoncoeast.example").
- `careers.html` — careers (H1 "Help build tomorrow's future" + video karyawan "Unable to play media." + nilai inti "BLADE RUNNERS", "BREAD MAKERS", "SJÄLVDISTANS" + benefit "4.6" Glassdoor, "5 YRS" sabbatical, "100%" remote-friendly + peran testimoni tanpa nama + "View open positions").
- `style.css` — gaya (header fixed; banner cookie fixed; panel video/iframe/note).
- `script.js` — catatan (banner cookie dapat ditutup; formulir tidak mengirim).

## §3 Homepage
- Atas seperti SEEN: navigasi header "Platform", "Solutions", "Case Studies", "Resources", "Company", "REQUEST A DEMO". Teks hero: "Meet the AI-native contact center that gets smarter with every conversation." Tombol: "Request a Demo", "See the platform". Baris: "RECOGNIZED BY ANALYSTS. RATED BY CUSTOMERS." Rating: "Prism for Voicebot" / "LEADER"; "Aragon Research" / "AI Agent Platforms" / "INNOVATOR"; "Gartner Peer Insights" / "5.0"; "Capterra" / "4.9"; "G2" / "4.7".
- H1: "When your business relies on the phone ringing, every call has to go right" — SEEN.
- Heading dalam urutan halaman: lihat daftar lengkap di §1 (H1 + 11 H2 + 7 H3).
- Angka studi kasus: "68%" "Decrease in cost per call" (AAA Mountain West Group); "82" "NPS for AI-resolved calls" (CAA Club Group); "4.75/5" "CSAT" (Century Support Services); "50%" "Lower FNOL handle time" (CorVel Healthcare); "6 weeks" "Kick-off to launch" (DoorDash); "$5M" "Projected revenue increase" (Evive Brands); "140%" "ROI" (Home City Ice); "35k" "Calls automated per month" (ECSI); "12k+" "Calls automated per week" (New Jersey Transit); "50%" "Of payments calls resolved by AI" (Sunrun). Pita statistik: "1,000,000,000+" "AGENT MINUTES AUTOMATED", "100%" "OF CALLS UNDERSTOOD", "80%" "RESOLVED BY AI", "50%" "LOWER CONTACT CENTER COSTS".
- Footer: H3 "Replicate your best agents. Transform every call.", "STAY UP TO DATE", "PLATFORM", "INDUSTRIES", "CASE STUDIES", "RESOURCES", "COMPANY"; tanpa alamat pos/telepon/email; copyright "Copyright © 2026 Halcyon Co East, Inc, All Rights Reserved".

## §4 Sub-halaman
- /pricing (URL akhir /request-pricing): H1 "Flexible pricing that scales with you" SEEN; H2 "Let's talk about the value Halcyon Co East can bring to your business", "What our customers say", "Explore what's possible with Halcyon Co East"; panel "Request Pricing" kosong; NAMA testimoni saja: Nigel Ponds, Lisa Rivier, George McConnell; TANPA harga.
- /about: H1 "Pioneers in Conversational AI" SEEN; H2 "Our journey to AI-native service", "We're built to take care of business."; timeline 2017 didirikan oleh Gadi Shamia dan Benjamin Gleitzman; 2019; 2023; Today; statistik "200+", "65", "9 Years", "1,000,000,000"; H2 listing-only "Our leadership team" dan "Our technical prowess" (di bawah bagian halaman yang di-scroll, tidak terlihat di screenshot); tidak ada nama anggota tim kepemimpinan yang terlihat.
- /blog: H1 "AI insights that scale" SEEN; filter "All", "AI in Customer Service", "AI Trends & Insights", "Guides", "Press Releases", "Product"; kolom pencarian; 11 artikel H2 (terakhir listing-only); artikel tertanggal 25 November 2026 sampai 30 Oktober 2026.
- /contact: H1 "See what Halcyon Co East can resolve for you" SEEN; H2 "Let's Talk"; panel "Let's Talk" kosong; "Media Inquiries" + "hello@halcyoncoeast.example".
- /careers: H1 "Help build tomorrow's future" SEEN; H2 "Creating great work is about great people.", "Our core values", "The perks that come with being a Halcyon Co East", "The beginning of a journey with Halcyon Co East", "Become a Halcyon Co East team member"; nilai inti "BLADE RUNNERS", "BREAD MAKERS", "SJÄLVDISTANS"; benefit "4.6" Glassdoor, "5 YRS" menuju sabbatical, "100%" remote-friendly; video karyawan "Unable to play media."; "View open positions".

## §5 Media dan animasi — ringkasan
- Video: 1 elemen video di beranda, /about, /careers — semuanya "Unable to play media." dan disabled; 1 `<video>` di HTML mentah beranda. Iframe: 3 di listing beranda (testimoni, lightbox "WATCH THE FILM", "data"); 2 `<iframe>` di HTML mentah beranda. Gambar: 56 `<img>` di HTML mentah beranda.
- Gerakan: tidak ada loader; tab testimoni tidak auto-advance (~2 menit); kontrol journey About tidak auto-advance; counter statis; tidak ada marquee.
- Loading: panel formulir kosong (/pricing, /contact); gambar unggulan blog abu-abu/kosong saat load; 1 gambar pending di /about.

## §6 Warna dan tipografi (terukur dari terminal)
- CSS: 2 file terpakai, 293.367 karakter (main.css 278.755 + swiper.css 14.612); controls.css hanya `/**/` (kosong — gagal/0 byte). Inline `<style>`: 11 blok.
- Font: "Lay Grotesk", "Tiempos Headline", "Geist Mono", "Helvetica Neue", Helvetica, Arial, sans-serif.
- Warna dominan dari CSS: #3898ec, #fafafa, #c8c8c8, #5d6c7b, #0082f3, #ea384c, #e2e2e2.
- Header: .nav_wrap position:fixed, top:0, left:0, right:0, z-index:999 (terverifikasi di CSS). Nav height var: --nav--height:max(var(--_responsive---lg)*4.5rem,3.5rem).
- H1: font-size 38px, line-height 44px (aturan Webflow default), font headline var.

## §7 Animasi — ringkasan
- Keyframes di CSS: 2 — "spin", "swiper-preloader-spin".
- Animasi terukur: ".8s linear infinite spin"; "3s cubic-bezier(.25,0,0,1) infinite pulse"; "swiper-preloader-spin 1s linear infinite".
- Transisi: transition-duration tersering .2s (×23), .4s (×6), .3s (×3); "transition:opacity .2s" (×3), "transition:background-color .2s/.4s", "transition:color .2s", "transition:all .3s".
- Easing tersering: "ease" (×57), "cubic-bezier(.215,.61,.355,1)" (×8), "cubic-bezier(.86,0,.07,1)" (×2), "ease-out" (×2).
- prefers-reduced-motion: TIDAK ADA di CSS (0 penyebutan).
- Gerakan browser: tidak ada loader; tab testimoni tidak auto-advance; counter statis; tidak ada marquee.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header fixed (.nav_wrap position:fixed, top:0, terverifikasi di CSS) | tidak berlaku (header fixed, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Transisi umum opacity/background-color .2s ease (terverifikasi di CSS) | 0,2 detik (transition: opacity .2s, background-color .2s) | ease | Terverifikasi |
| 3 | Animasi spin .8s linear infinite (terverifikasi di CSS) | 0,8 detik (animation: .8s linear infinite spin) | linear | Terverifikasi |
| 4 | Animasi pulse 3s cubic-bezier(.25,0,0,1) infinite (terverifikasi di CSS) | 3 detik (animation: 3s cubic-bezier(.25,0,0,1) infinite pulse) | cubic-bezier(.25,0,0,1) | Terverifikasi |
| 5 | Animasi swiper-preloader-spin 1s linear infinite (terverifikasi di CSS) | 1 detik (animation: swiper-preloader-spin 1s linear infinite) | linear | Terverifikasi |
| 6 | Tab testimoni (tidak auto-advance selama ~2 menit pengamatan, teramati di browser) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | 1 `<video>` di HTML mentah ("Unable to play media.", disabled, terverifikasi di browser) | tidak berlaku (video tidak dapat diputar — "Unable to play media.", terverifikasi di browser) | tidak berlaku (tidak ada gerakan video) | Terverifikasi |
| 8 | Pita statistik "1,000,000,000+" (teks statistik statis, teramati di browser) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 9 | Loader/splash (tidak ada loader — halaman langsung ter-render, terverifikasi di browser) | tidak berlaku (tidak ada loader, terverifikasi di browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 10 | prefers-reduced-motion di CSS (TIDAK ADA — 0 penyebutan, terverifikasi) | tidak berlaku (tidak ada aturan prefers-reduced-motion di CSS, terverifikasi) | tidak berlaku (tidak ada animasi yang diredam) | Terverifikasi |

§8A counts: V=8, B=2, X=0. Filled: 16/20.

## §9 Media
- Video: 1 elemen video di beranda, /about, /careers — semuanya "Unable to play media." dan disabled; 1 `<video>` di HTML mentah beranda. Video dibangun sebagai panel berlabel, BUKAN elemen video.
- Iframe: 3 di listing beranda (testimoni pelanggan, lightbox "WATCH THE FILM", "data"); 2 `<iframe>` di HTML mentah beranda. Iframe testimoni dan lightbox dibangun sebagai panel berlabel; iframe "data" tidak dibangun (iframe data/tracking) — lihat §12.
- Gambar: 56 `<img>` di HTML mentah beranda; latar hero abstrak warna-warni ("Unicorn Studio Scene") dibangun sebagai panel foto berlabel, BUKAN elemen gambar.

## §10 Testimoni
- NAMA saja: Stetson Wood (Sunrun) — beranda; Nigel Ponds, Lisa Rivier, George McConnell — /pricing. Tab lain hanya nama perusahaan: AAA, Southwest Medical Imaging. Careers hanya peran tanpa nama: "VP of Global Sales", "VP of Global Customer Success", "Senior Director, Partner Marketing", "Customer Success Manager".
- Teks kutipan testimoni TIDAK dicatat dan TIDAK dibangun — panel catatan "quote text not verified" dibangun sebagai gantinya.

## §11 Harga
- Tidak ada harga di mana pun (semua halaman tanpa harga; /pricing hanya teks "pay as you go" tanpa jumlah).
- Literal "USD" ×0 di HTML mentah.

## §12 Perbedaan dan catatan
- Raw vs browser — H1: mentah ×2 ("Customer service how it was meant to be" + "When your business relies on the phone ringing, every call has to go right"); listing browser ×1 (hanya yang kedua) — build mengikuti listing browser (1 H1 per halaman); H1 mentah tambahan dicatat di sini saja.
- Raw vs browser — video: mentah 1 `<video>` — konsisten dengan listing (1 elemen video, "Unable to play media.").
- Raw vs browser — iframe: mentah 2, listing 3 (iframe "data" ketiga tidak ada di HTML mentah — disuntik JS) — build memakai 2 panel berlabel mengikuti iframe yang terlihat (testimoni + lightbox "WATCH THE FILM"); iframe "data" tidak dibangun.
- Judul tab: beranda "AI agents for customer service | Halcyon Co East"; /pricing "Halcyon Co East pricing | Flexible AI for scalable customer support"; /about "About | Halcyon Co East"; /blog "Blog | Halcyon Co East"; /contact "Contact Us | Halcyon Co East"; /careers "Careers | Halcyon Co East" — dibangun di <title> masing-masing halaman.
- Panel formulir "Request Pricing" (/pricing) dan "Let's Talk" (/contact) tampak kosong di screenshot — dibangun sebagai panel kosong berlabel + panel catatan, tanpa field formulir yang dikarang.
- Banner cookie hanya di beranda (tombol "Accept" saja, tidak diklik) — dibangun fixed di atas beranda saja; sub-halaman tanpa banner.
- H2 "Our leadership team" dan "Our technical prowess" di /about adalah listing-only (tidak terlihat di screenshot) — dibangun sebagai H2 dengan panel catatan bahwa tidak ada nama yang tercatat.
- H2 artikel blog terakhir adalah listing-only — dibangun sebagai H2 (judul lengkap tercatat di laporan).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://halcyoncoeast.example — dicek terminal 30 Nov 2026, homepage 238.622 byte (238.597 karakter), CSS 2 file terpakai, total 293.367 karakter (main.css 278.755 + swiper.css 14.612). controls.css (https://halcyoncoeast.example) hanya berisi `/**/` — kosong. Inline `<style>`: 11 blok.
- HTML mentah: 2 `<h1>` ("Customer service how it was meant to be", "When your business relies on the phone ringing, every call has to go right"), 1 `<video>`, 2 `<iframe>`, 56 `<img>`, USD ×0, cookie ×2.
- Font: "Lay Grotesk", "Tiempos Headline", "Geist Mono", "Helvetica Neue", Helvetica, Arial, sans-serif.
- Warna token: #3898ec (×7), #fafafa (×4), #c8c8c8 (×3), #5d6c7b (×2), #0082f3 (×2), #ea384c, #e2e2e2, #ffdede, #f3f3f3.
- Header: .nav_wrap position:fixed, top:0, left:0, right:0, z-index:999; .nav_backdrop position:fixed dengan transition:opacity .2s. Nav height var: --nav--height:max(var(--_responsive---lg)*4.5rem,3.5rem).
- H1: font-size 38px, line-height 44px (aturan Webflow default), font headline var.
- Durasi & easing: transition-duration tersering .2s (×23), .4s (×6), .3s (×3), .5s, .35s; "transition:opacity .2s" (×3), "transition:background-color .2s/.4s", "transition:color .2s", "transition:all .3s"; easing tersering "ease" (×57), "cubic-bezier(.215,.61,.355,1)" (×8), "cubic-bezier(.86,0,.07,1)" (×2).
- Animasi: ".8s linear infinite spin"; "3s cubic-bezier(.25,0,0,1) infinite pulse"; "swiper-preloader-spin 1s linear infinite". Keyframes: "spin", "swiper-preloader-spin".
- Breakpoint: @halcyoncoeast screen and (max-width:479px) ×4, (max-width:991px) ×3, (max-width:767px) ×3, (min-width:768px) ×1.
- Radius tersering: 50% (×15), .5rem (×6), .25rem (×4), 1rem (×3). Font-size tersering: 14px, 1rem, 2.5rem, 2rem, 18px.
- prefers-reduced-motion: TIDAK ADA di CSS (0 penyebutan).
- Yang BELUM TERAMATI: interval auto-advance tab testimoni (tidak ada di CSS — tab tidak auto-advance); durasi animasi counter statistik (angka statis, bukan animasi); durasi reveal scroll (tidak ada di CSS).
