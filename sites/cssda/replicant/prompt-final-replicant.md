# Prompt Final — Halcyon Co East (batch 252, #1256)

Replika satu situs: Halcyon Co East, https://halcyoncoeast.example Bangun 6 halaman HTML statis (index, pricing, about, blog, contact, careers) + style.css + script.js dari spesifikasi di bawah. Semua copy diambil dari laporan observasi visual 30 Nov 2026. Jangan mengarang teks apa pun.

## Struktur
- index.html — beranda: header fixed (logo "Halcyon Co East", "Platform", "Solutions", "Case Studies", "Resources", "Company", "REQUEST A DEMO"), banner cookie fixed di atas (teks diawali "This website stores cookies on your computer. These cookies are used to collect information about how you interact with our website and allow us to remember you." + tombol biru "Accept"), hero "Meet the AI-native contact center that gets smarter with every conversation." + tombol "Request a Demo" / "See the platform", latar hero abstrak warna-warni ("Unicorn Studio Scene"), baris "RECOGNIZED BY ANALYSTS. RATED BY CUSTOMERS." + rating ("Prism for Voicebot" / "LEADER"; "Aragon Research" / "AI Agent Platforms" / "INNOVATOR"; "Gartner Peer Insights" / "5.0"; "Capterra" / "4.9"; "G2" / "4.7"), H1 "When your business relies on the phone ringing, every call has to go right", H2 "Trusted on the calls that matter most" + grid 10 studi kasus (AAA Mountain West Group 68%; CAA Club Group 82; Century Support Services 4.75/5; CorVel Healthcare 50%; DoorDash 6 weeks; Evive Brands $5M; Home City Ice 140%; ECSI 35k; New Jersey Transit 12k+; Sunrun 50%) + pita statistik ("1,000,000,000+" AGENT MINUTES AUTOMATED; "100%" OF CALLS UNDERSTOOD; "80%" RESOLVED BY AI; "50%" LOWER CONTACT CENTER COSTS), H2 "Your results are our business" + H3 "Achieving a 50% call resolution rate" + panel iframe testimoni + nama Stetson Wood (Sunrun) + panel catatan "quote text not verified" + panel video "Unable to play media.", H2 "Move quickly. Sacrifice nothing." + H2 "Resolution, not deflection" + "More human support" + "No more waiting" + "Personalized everything", H2 "Great service starts with resolution" + panel iframe "WATCH THE FILM", H2 "Security & Compliance", H2 "Stop experimenting. Start resolving." + "Book an intro", footer H3 "Replicate your best agents. Transform every call." + "STAY UP TO DATE" + "PLATFORM" + "INDUSTRIES" + "CASE STUDIES" + "RESOURCES" + "COMPANY" + tautan sosial + "Media Inquiries", "Terms of Service", "Privacy Policy", "Cookie Policy", "Vulnerability Disclosure Program" + "Copyright © 2026 Halcyon Co East, Inc, All Rights Reserved".
- pricing.html — H1 "Flexible pricing that scales with you" + "Our pricing plans are designed to grow with your business" + "pay as you go" (TANPA harga), H2 "Let's talk about the value Halcyon Co East can bring to your business" + panel kosong "Request Pricing" (kotak biru pucat) + panel catatan, H2 "What our customers say" + nama Nigel Ponds, Lisa Rivier, George McConnell + panel catatan "quote text not verified", H2 "Explore what's possible with Halcyon Co East".
- about.html — H1 "Pioneers in Conversational AI" + panel video "Unable to play media." + statistik "200+", "65", "9 Years", "1,000,000,000", H2 "Our journey to AI-native service" + kontrol journey "2017" (didirikan oleh Gadi Shamia dan Benjamin Gleitzman), "2019", "2023", "Today", H2 "We're built to take care of business.", H2 listing-only "Our leadership team" + "Our technical prowess" + panel catatan (tidak ada nama yang tercatat).
- blog.html — H1 "AI insights that scale" + panel gambar unggulan abu-abu/kosong + kolom pencarian + tombol subscribe disabled + filter "All", "AI in Customer Service", "AI Trends & Insights", "Guides", "Press Releases", "Product" + 11 artikel H2 (25 November 2026 sampai 30 Oktober 2026).
- contact.html — H1 "See what Halcyon Co East can resolve for you" + H2 "Let's Talk" + panel kosong oranye "Let's Talk" + panel catatan + H2 "Media Inquiries" + "hello@halcyoncoeast.example".
- careers.html — H1 "Help build tomorrow's future" + panel video "Working At Halcyon Co East | Employee Video" ("Unable to play media."), H2 "Creating great work is about great people." + "Our core values" + nilai "BLADE RUNNERS", "BREAD MAKERS", "SJÄLVDISTANS" + H2 "The perks that come with being a Halcyon Co East" + benefit "4.6" Glassdoor, "5 YRS" sabbatical, "100%" remote-friendly + panel catatan peran testimoni tanpa nama + H2 "The beginning of a journey with Halcyon Co East" + "Become a Halcyon Co East team member" + "View open positions".

## Aturan
- JANGAN pernah mengarang teks testimoni/kutipan — hanya nama yang tercatat; bangun panel catatan "quote text not verified" sebagai gantinya.
- Panel formulir "Request Pricing" dan "Let's Talk" tampak kosong di screenshot — bangun sebagai panel kosong berlabel + panel catatan, tanpa field formulir yang dikarang.
- Banner cookie hanya di beranda (tombol "Accept" saja, tidak diklik); sub-halaman tanpa banner.
- H2 "Our leadership team" dan "Our technical prowess" di /about adalah listing-only — bangun sebagai H2 dengan panel catatan bahwa tidak ada nama yang tercatat.
- Build: 0 `<video>`, 0 `<img>`, 0 inline `<script>` (hanya `<script src="script.js">`). Video = panel berlabel "Unable to play media."; iframe testimoni dan lightbox "WATCH THE FILM" = panel berlabel; iframe "data" tidak dibangun.
- Marker `b252-base` tepat 1× di style.css.
- Tidak ada harga di situs ini; tidak ada literal "USD" di build.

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
