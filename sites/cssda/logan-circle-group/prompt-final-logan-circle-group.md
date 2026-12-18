# Prompt Final — Solstice Works Prime (batch 253, #1263)

Replika satu situs: Solstice Works Prime, https://solsticeworksprime.example (redirect ke https://solsticeworksprime.example). Bangun 6 halaman HTML statis (index, pricing, about, blog, contact, careers) + style.css + script.js dari spesifikasi di bawah. Semua copy diambil dari laporan observasi visual 30 Nov 2026. Jangan mengarang teks apa pun.

## Struktur
- index.html — beranda: panel splash berlabel (logo "Solstice Works Prime" besar + "THIS SITE USES SOUND AND COOKIES TO ENHANCE YOUR EXPERIENCE" + "LEARN MORE" + "DO NOT TRACK" — klik mengubah label jadi "TRACKING OFF" tanpa menutup splash + panel catatan durasi), header (logo "Solstice Works Prime", hamburger "Toggle Menu", menu inline HOME/CASES/CAPABILITIES/CREED/CONTACT), hero H1 "The Agency That Fights for Veterans" + panel catatan rotasi frasa (The American Dream / America First; judul tab "American Families"; 9 frasa mentah) + "Hands-on consulting and bespoke creative solutions for a better America." + panel grafik lingkaran tumpang-tindih, H2 "Fathers Wanted" + pill "DRAG" + 13 H2 cases listing-only + panel catatan, "With a wide range of expertise, we turn your challenges into triumphs." + 6 kapabilitas (General Consulting, Digital Strategy, Direct Mail & Text Messaging, Event Management, Video Production, Crisis Management), "Fueled by a commitment to serve American Families." + panel kolase foto + pill "SCROLL" + "OUR CREED", footer H2 "One message away from delivering your best campaign yet." + pill "LET'S TALK" + tautan HOME/CASES/CAPABILITIES/CREED/CONTACT + "X, Instagram, LinkedIn" + "202.656.1494" + "hello@solsticeworksprime.example" + "© Solstice Works Prime LLC — ALL RIGHTS RESERVED."
- pricing.html, about.html, blog.html, careers.html — halaman 404 identik: panel splash + header + H1 "No way through." + "The page you're looking for moved or doesn't exist." + "Back Home" + panel catatan (TANPA footer). Judul tab: "Solstice Works Prime | Page Not Found".
- contact.html — panel splash + header + H1 "Tailored service, wherever you're located." + "We meet you where you are and operate as a united team from day one." + "Let's make great things happen — together." + "202.656.1494" + "hello@solsticeworksprime.example" + panel foto malam DC/Capitol + formulir (Name*, Email*, Organization*, Role*, Message*, "SEND MESSAGE") + panel iframe reCAPTCHA + footer.

## Aturan
- JANGAN pernah mengarang teks testimoni/kutipan — tidak ada testimoni di situs ini ("In Their Own Words" hanya ada di listing, tidak dibangun sebagai bagian).
- H1 beranda memakai frasa load pertama "Veterans" + panel catatan rotasi frasa.
- 13 H2 cases adalah listing-only — bangun sebagai H2 + panel catatan bahwa hanya "Fathers Wanted" yang terlihat di layar.
- "95" yang menyimpang di listing /contact tidak terlihat di layar — jangan dibangun.
- Halaman 404 TIDAK punya footer.
- Build: 0 `<video>`, 0 `<img>`, 0 inline `<script>` (hanya `<script src="script.js">`). Video loader/logo = panel splash berlabel; iframe reCAPTCHA = panel berlabel.
- Marker `b253-base` tepat 1× di style.css.
- Tidak ada harga di situs ini; tidak ada literal "USD" di build.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header (sembunyi saat scroll ke bawah, muncul saat scroll ke atas, teramati di browser; position:fixed + transition transform .8s ease-out-cubic di CSS) | 0,8 detik (transition: transform .8s var(--ease-out-cubic)) | ease-out-cubic (cubic-bezier(0.215,0.61,0.355,1)) | Terverifikasi |
| 2 | Splash/loader fullscreen (hilang setelah tunggu ~15 detik s.d. ~1 menit, bervariasi antar halaman, tidak di-stopwatch) | ~15 detik s.d. ~1 menit (teramati, tidak di-stopwatch) | tidak tercatat | Terverifikasi |
| 3 | Frasa berputar H1 (Veterans → The American Dream → America First; interval tidak di-timing) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Carousel cases drag horizontal (bergerak mengikuti scroll halaman, tanpa auto-advance) | tidak berlaku (terikat posisi scroll) | tidak berlaku (terikat posisi scroll) | Terverifikasi |
| 5 | Transisi halaman (bar vertikal pucat/putih menyapu layar saat navigasi, teramati di browser; transition transform 1.2s ease-out-cubic di CSS) | 1,2 detik (transition-duration: 1.2s, 37× di CSS) | ease-out-cubic (cubic-bezier(0.215,0.61,0.355,1)) | Terverifikasi |
| 6 | Animasi grain (terverifikasi di CSS) | 4 detik (animation: grain 4s steps(10) infinite) | steps(10) | Terverifikasi |
| 7 | Scroll-triggered reveal (teramati di browser; transform translateY(3em) + transition-duration 1.2s di CSS) | 1,2 detik (transition-duration: 1.2s; transition-property: transform) | ease-out-cubic (cubic-bezier(0.215,0.61,0.355,1)) | Terverifikasi |
| 8 | 2 `<video>` di HTML mentah (autoplay, loop, muted, terverifikasi) | tidak berlaku (video autoplay loop muted, terverifikasi di HTML mentah) | tidak berlaku (tidak ada gerakan video yang di-timing) | Terverifikasi |
| 9 | 0 `<iframe>` di HTML mentah | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion di CSS (TIDAK ADA — 0 penyebutan, terverifikasi) | tidak berlaku (tidak ada aturan prefers-reduced-motion di CSS, terverifikasi) | tidak berlaku (tidak ada animasi yang diredam) | Terverifikasi |

§8A counts: V=8, B=2, X=0. Filled: 15/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://solsticeworksprime.example — dicek terminal 30 Nov 2026, homepage 97.303 byte, CSS 1 file, total 89.067 karakter (bundle.ea4ceea.css).
- Font: "PP Mori" + "Soehne Breit Kraftig".
- Warna token: --color-background #eeede7; --color-black #121212; --color-white #fff; --color-highlight #de204e.
- Durasi & easing: grain 4s steps(10) infinite; transition-duration 1.2s (37×); transform .8s ease-out-cubic; opacity .4s/.6s/.8s ease-out-cubic; max-height 1s .1s ease-out-cubic; --ease-out-cubic cubic-bezier(0.215,0.61,0.355,1); --ease-in-out-quart cubic-bezier(0.77,0,0.175,1).
- Layout & mobile: aturan position:fixed ada di CSS (beberapa elemen fullscreen); header observasi browser tidak persistently fixed; font-size tersering 4rem / 3.2rem / 2.4rem / 1.4rem.
- Yang BELUM TERAMATI: durasi pasti splash/loader (bervariasi, tidak di-stopwatch); interval rotasi frasa H1; 0 `<iframe>` di HTML mentah (reCAPTCHA di-inject JS).
