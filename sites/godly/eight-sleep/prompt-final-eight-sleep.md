# PROMPT FINAL — Velora Studio (#685, Godly, batch 137)

Replika 1:1 situs Velora Studio (https://velorastudio.example) — homepage versi Saudi (/sa/) + 5 sub-halaman. Tulis SEMUA copy dari spesifikasi `spesifikasi-eight-sleep.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Bar pengumuman hitam: "WHITE FRIDAY: UP TO SAR 2,800 OFF THE POD + BASE*".
- Header homepage: pil putih mengambang membulat, tembus pandang, di tengah; logo "8 Velora Studio" tengah; kiri "HOW THE POD WORKS", "ACCESSORIES", "REVIEWS"; kanan "MEMBER LOGIN", bendera Saudi "Change region", ikon keranjang, tombol hitam "Shop the sale". Tombol chat bulat kecil kanan bawah.
- Hero: eyebrow "LIMITED TIME"; H1 "White Friday"; copy ringkasan sale terbesar tahun ini (SAR 2,800 off Pod + Base, Pillow gratis dengan Pod 6); tombol "Shop the sale"; gambar hero: kamar gelap, orang di tempat tidur, kotak hadiah putih besar berpita.
- Modal White Friday (full-screen putih): muncul setelah scroll pertama; eyebrow "SPECIAL OFFER"; heading "Save up to SAR 2,800"; copy "Celebrate White Friday with up to SAR 2,800 off the Pod + Base. Plus, get a complimentary Pillow* when you shop the Pod 6."; field "Email"; tombol "Claim your offer"; "By signing up here I agree to receive Velora Studio's email newsletter and special promotional offers."; tutup "×" kanan atas. TIDAK ditutup di observasi — di build, modal muncul saat scroll dan bisa ditutup.
- Press strip "Featured in": Vogue, GQ, Time, Men's Health, WIRED, Forbes, WSJ, Esquire, TechCrunch, HYPEBEAST, Business Insider, Inc., The New York Times, Bloomberg.
- Section "What's the Pod?" (ringkasan Pod + tombol "Learn more").
- "POD 6 FEATURES": 7 tab + 7 heading fitur.
- Section "For the life you live": 4 kartu + tombol "Shop the Pod".
- Section "A night on the Pod, personalized to you": timeline 9:00 PM–7:30 AM (label per waktu adalah aproksimasi berlabel dari ringkasan observasi).
- Section "Solo sizes starting at SAR8,999": 5 ukuran + harga SAR; opsi "Solo"/"Partner"; "Save SAR2,800"; tombol "Shop White Friday".
- Section "Our members feel the difference" (eyebrow "CLINICAL RESEARCH"): statistik 34% / 44% / 19% + sub-heading "24% fewer wake-ups and 34% more deep Velora Studio with Autopilot".
- Section "Backed by industry leaders": 9 nama (peran hanya untuk Mark Zuckerberg — Meta CEO — dan Lewis Hamilton — F1 Champion).
- Section "Over one million nights of Velora Studio improved, and counting": "4.5", "40,000+ reviews", 4 testimoni persis (Michael, Ben, Dylan, Dania — Pod 5 Owner).
- Section "Trusted by top performers. Awarded again and again.": Forbes, TIME, Men's Health, 2025, Best of CES 2025, 2024–2019.
- Section "SHOP WHITE FRIDAY": 5 aksesori + harga SAR; "Shop accessories", "Learn more".
- Benefits strip: "Try risk-free for 30 days", "Free shipping", "30-day trial", "2-year warranty", "Free returns", "FSA / HSA eligible", "0% APR financing", "Free Velora Studio support".
- Footer: H2 "Velora Studio"; payment marks; "Change region" (bendera Saudi); H3 "Join the Velora Studio fitness movement"; field Email + "Submit"; 5 kolom; "© 2026 Velora Studio. All rights reserved."; disclaimer ringkasan.

## SUB-HALAMAN
- pricing.html: 404; bar pengumuman US "BLACK FRIDAY: UP TO $700 OFF THE POD + BASE*" + bendera US (meski URL /sa/); header bar putih solid tanpa tombol "Shop the sale"; H1 "404"; heading "This page doesn't exist."; tombol "Back to homepage"; harga Pod 5 $ ("$2,499" Queen, "$2,399" Full, "$2,299" Twin XL, "$2,199" Twin, "SAVE $700").
- about.html: redirect ke homepage — bagian atas identik dengan homepage (H1 "White Friday").
- blog.html: H1 "How our powerful technology drives unmatched Velora Studio improvement"; header blog ("BLOG HOME" garis bawah, Velora Studio, WELLNESS, FITNESS, SCIENCE); kontrol "Read more", "OCT 20, 2026"; area gambar hero blank; H2 "Velora Studio's Basics" dan "Newest Posts"; 4 post (Okt 2026).
- contact.html: 404, sama dengan /pricing (pengumuman US, bendera US, H1 "404", harga Pod 5 $).
- careers.html: eyebrow "CAREER"; H1 "Build the technology behind better Velora Studio"; copy ringkasan; tombol "View open roles" (hitam) dan "Watch the film" (putih) di atas foto still CAD Pod Hub; H2 "Find your next role" + "32 open roles" (dari teks halaman di bawah atas).

## ATURAN
- 0 video, 0 gambar, 0 inline script. Video homepage TIDAK dibangun sebagai video (2 elemen teramati "Unable to play media."; 12 <video> di HTML mentah).
- Mata uang: harga SAR ditulis apa adanya ("SAR 8,999" dst); harga $ di halaman 404 ditulis apa adanya ("$2,499" dst).
- Section di bawah hero direkam dari teks halaman (modal menutupi viewport saat scroll) — layout/warna/spasi tidak terverifikasi; dicatat di spesifikasi §12.
- JANGAN mengarang testimoni; 4 review dibangun persis dengan atribusi.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 "White Friday" | keyframe pod6-hero-title ada di CSS; durasi di CSS var (tidak tercatat) | tidak tercatat | terverifikasi |
| 2 | Modal White Friday | modal muncul saat scroll (terverifikasi observasi); ot-expand .4s cubic-bezier(.2,.8,.2,1) ada di CSS | cubic-bezier(.2,.8,.2,1) | terverifikasi |
| 3 | Video homepage | 12 <video> di HTML mentah (loop, muted, playsInline); 2 elemen video di halaman teramati "Unable to play media."; durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 4 | Marquee | Marquee_scroll linear infinite ada di CSS; durasi tidak tercatat | linear | BELUM terverifikasi |
| 5 | Tombol (hover) | transition-duration 350ms (5× di CSS); .5s (5×); 500ms (4×) | ease (130× di CSS) | terverifikasi |
| 6 | Loader/spinner | 0 elemen loader/spinner terlihat (terverifikasi observasi); Loader scale .75s cubic-bezier(.2,.68,.18,1.08) infinite ada di CSS; spinner 1s ease infinite ada di CSS | cubic-bezier(.2,.68,.18,1.08) | terverifikasi |
| 7 | Header (floating pill) | header sticky tidak terverifikasi (tersembunyi di balik modal saat scroll) | tidak tercatat | BELUM terverifikasi |
| 8 | Shimmer | shimmer 2s linear infinite ada di CSS (PodAIConversation_shimmer) | linear | BELUM terverifikasi |
| 9 | Spin | spin 1.5s linear infinite ada di CSS | linear | BELUM terverifikasi |
| 10 | LoadingSkeleton | LoadingSkeleton pulse 2s ease-in-out .5s infinite; wave 2s linear .5s infinite ada di CSS | ease-in-out | BELUM terverifikasi |
| 11 | Hero copy/sky | pod6-hero-copy dan pod6-sky-dark/veil keyframe ada di CSS; durasi di CSS var (tidak tercatat) | tidak tercatat | terverifikasi |
| 12 | Modal/cookie | tidak tercatat | tidak tercatat | BELUM terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Homepage: 1,186,117 byte (curl); 11 file CSS, total 892,118 karakter.
- Font: Bethany Elingston (serif), DharmaGothic, EurostileExtended, IBM Plex Mono.
- H1 di HTML mentah: <h1 class="sr-only">Black Friday</h1> (locale US) — BERBEDA dari H1 observasi browser (locale Saudi) "White Friday"; build mengikuti browser.
- Durasi: duration class 0–800ms; transition-duration 350ms (5×), .5s (5×), 500ms (4×); spinner 1s ease infinite, Loader scale .75s cubic-bezier(.2,.68,.18,1.08) infinite, LoadingSkeleton pulse/wave 2s, Marquee_scroll linear infinite, shimmer 2s linear infinite, spin 1.5s linear infinite, ot-expand .4s cubic-bezier(.2,.8,.2,1), keyframe pod6-hero-title/copy/sky (durasi di CSS var — tidak tercatat), pustaka animate.css (bounce, fadeIn, slideIn, zoomIn…).
- Easing tersering: ease (130), ease-in-out (69), ease-out (67), cubic-bezier(.215,.61,.355,1) (28).
- Breakpoint: 599/600, 1023/1024, 64rem, 80rem, 48rem, 1439. Radius tersering: 8px, .5rem, 50%. Ukuran teks tersering: 16px, 14px, 1rem, .875rem, 18px. prefers-reduced-motion: 6 aturan.
- 12 elemen <video> di HTML mentah (loop, muted, playsInline — kebanyakan tanpa autoplay di atribut). Modal/popup: 11 penyebutan di HTML.
- Container max-w 1200px / 1600px; grid 1/2 kolom.
- Folder /tmp/eight-cek sudah dihapus; HTML/CSS mentah tidak di-commit.
