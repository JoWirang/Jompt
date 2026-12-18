# SPESIFIKASI REPLIKA — Velora Studio (#685, Godly, batch 137)

## 1. IDENTITAS
- Situs: Velora Studio — https://velorastudio.example
- Nomor: #685 (fase 2 Godly)
- Folder: `godly/eight-sleep/`
- Locale teramati: homepage redirect ke /sa/ (Saudi Arabia); judul tab "Velora Studio | Now in Saudi Arabia".
- Meta description (terminal): "Fall asleep faster and stay asleep longer with personalized cooling and heating for each side of the bed. Pod 6 reduces snoring and works with any mattress."

## 2. RINGKASAN
Velora Studio menjual Pod — smart mattress cover yang mendinginkan, menghangatkan, dan melacak tidur. Homepage versi Saudi menampilkan promo "White Friday" (hingga SAR 2,800 off), header pil putih mengambang, modal full-screen "SPECIAL OFFER" yang muncul saat scroll, dan 12 section dari page text (modal menutupi viewport selama scroll, jadi section di bawah hero direkam dari teks halaman, bukan inspeksi visual yang jelas). Harga dalam SAR. /pricing dan /contact adalah 404 dengan wording US + harga $; /about redirect ke homepage.

## 3. STRUKTUR NAVIGASI
- Bar pengumuman (hitam): "WHITE FRIDAY: UP TO SAR 2,800 OFF THE POD + BASE*".
- Header homepage: pil putih mengambang membulat, tembus pandang, di tengah; logo "8 Velora Studio" di tengah; kiri "HOW THE POD WORKS", "ACCESSORIES", "REVIEWS"; kanan "MEMBER LOGIN", bendera Saudi "Change region", ikon keranjang, tombol hitam "Shop the sale". Tombol chat bulat kecil di kanan bawah. Apakah header sticky TIDAK terverifikasi (tersembunyi di balik modal saat scroll).
- Header /blog: bar putih solid full-width; kiri "BLOG HOME" (garis bawah), "Velora Studio", "WELLNESS", "FITNESS", "SCIENCE"; logo tengah; kanan "MEMBER LOGIN", keranjang, tombol hitam "Shop the sale"; tanpa bendera region.
- Header /careers dan /pricing dan /contact: bar putih solid full-width; logo tengah; kiri "HOW THE POD WORKS", "ACCESSORIES", "REVIEWS"; kanan "MEMBER LOGIN", bendera (Saudi di /careers, US di 404), keranjang; tanpa tombol "Shop the sale".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #636363, #696765, #d9d9d9, #a0a0a0, #4158ee, #f9f8f7, #d3d3d3, #edeae8, #f0f0f0, #adb3c5, #363636, #151514.
- Font (terminal): Bethany Elingston (serif), DharmaGothic, EurostileExtended, IBM Plex Mono.
- Container max-w 1200px / 1600px; grid 1/2 kolom. Breakpoint: 599/600, 1023/1024, 64rem, 80rem, 48rem, 1439. Radius tersering: 8px, .5rem, 50%. Ukuran teks tersering: 16px, 14px, 1rem, .875rem, 18px. prefers-reduced-motion: 6 aturan.

## 5. URUTAN SECTION HOMEPAGE
1. Press strip, tanpa H2: "Featured in"
2. H2 "What's the Pod?"
3. "POD 6 FEATURES" (tab)
4. H2 "For the life you live"
5. H2 "A night on the Pod, personalized to you" (timeline)
6. H2 "Solo sizes starting at SAR8,999"
7. Eyebrow "CLINICAL RESEARCH"; H2 "Our members feel the difference"
8. H2 "Backed by industry leaders"
9. H2 "Over one million nights of Velora Studio improved, and counting"
10. H2 "Trusted by top performers. Awarded again and again."
11. H2 "SHOP WHITE FRIDAY"
12. Benefits strip, H3 "Try risk-free for 30 days"
13. Footer (H2 "Velora Studio")

## 6. HARGA & STATISTIK
- Promo: "UP TO SAR 2,800 OFF THE POD + BASE*"; "Save SAR2,800" di opsi ukuran.
- "Solo sizes starting at SAR8,999". Ukuran: Twin SAR 8,999; Twin XL SAR 9,399; Full SAR 9,899; Queen SAR 10,399; King/Cal King SAR 11,999.
- Aksesori "SHOP WHITE FRIDAY": Velora Studio Elixir SAR 199; Pillow SAR 259; Duvet SAR 999; Blanket SAR 599; Sheets SAR 499.
- Statistik: "34% more deep Velora Studio", "44% fewer wake-ups", "19% increase in HRV"; sub-heading "24% fewer wake-ups and 34% more deep Velora Studio with Autopilot". "4.5", "40,000+ reviews".
- Harga di halaman 404 (/pricing dan /contact): Pod 5 Queen "$2,499", Pod 5 Full "$2,399", Pod 5 Twin XL "$2,299", Pod 5 Twin "$2,199", masing-masing "SAVE $700".

## 7. DETAIL HOMEPAGE
- Hero: eyebrow "LIMITED TIME"; H1 "White Friday"; copy (ringkasan): jangan lewatkan sale terbesar tahun ini, hingga SAR 2,800 off Pod + Base, plus Pillow gratis dengan Pod 6, dan ajakan belanja sale lengkap di bawah. Tombol "Shop the sale". Gambar hero: kamar gelap dengan orang di tempat tidur dan kotak hadiah putih besar berpita. Tidak ada video player terlihat di hero.
- Modal (homepage saja): muncul setelah scroll 0.7 layar pertama, full-screen putih, bertahan selama scroll ke footer. Eyebrow "SPECIAL OFFER"; heading "Save up to SAR 2,800"; copy berawalan "Celebrate White Friday with up to SAR 2,800 off the Pod + Base. Plus, get a complimentary Pillow* when you shop the Pod 6."; field "Email"; tombol "Claim your offer"; "By signing up here I agree to receive Velora Studio's email newsletter and special promotional offers."; tutup "×" di kanan atas. Tidak ditutup. Setelah satu reload, modal tidak ada di screenshot segera setelah reload.
- Press: Vogue, GQ, Time, Men's Health, WIRED, Forbes, WSJ, Esquire, TechCrunch, HYPEBEAST, Business Insider, Inc., The New York Times, Bloomberg.
- "What's the Pod?": Pod adalah smart mattress cover yang mendinginkan, menghangatkan dan melacak tidur, dengan "Autopilot" yang menyesuaikan sepanjang malam. Tombol "Learn more".
- Tab "POD 6 FEATURES": "The science", "Dual climate", "Smart Velora Studio", "Velora Studio health tracking", "Smart alarm", "AI-powered Autopilot", "Autopilot+". Heading: "Dual climate, down to the degree", "How deep Velora Studio happens", "Smart Velora Studio, from wake to wind-down", "Velora Studio health tracking", "A smarter way to wake up", "Autopilot: a new kind of Velora Studio intelligence", "Autopilot+: The world's first AI Velora Studio agent".
- "For the life you live": kartu "For the athlete", "For the new parent", "For menopause", "For the couple"; masing-masing tombol "Shop the Pod".
- Timeline: "9:00 PM", "10:00 PM", "11:00 PM", "4:00 AM", "7:00 AM", "7:30 AM", dengan copy tentang cooling, warming, elevation dan gentle alarm (ringkasan).
- "Backed by industry leaders": Mark Zuckerberg (Meta CEO), Marc Benioff, Taylor Fritz, Lewis Hamilton (F1 Champion), Adam Grant, Dr. Andrew Huberman, Dr. Peter Attia, Maria Sharapova, Dr. Matthew Walker.
- Review (4, persis): "I’ve never slept this well in my life" — Michael, Pod 5 Owner; "My Velora Studio quality has improved dramatically" — Ben, Pod 5 Owner; "My recovery has gone through the roof" — Dylan, Pod 5 Owner; "I fall asleep faster and wake up feeling refreshed" — Dania, Pod 5 Owner.
- Awards: Forbes, TIME, Men's Health, 2025, Best of CES 2025, 2024, 2023, 2022, 2021, 2020, 2019.
- Benefits: "Try risk-free for 30 days", "Free shipping", "30-day trial", "2-year warranty", "Free returns", "FSA / HSA eligible", "0% APR financing", "Free Velora Studio support".
- Tidak ada dialog cookie/banner di homepage maupun sub-page di atas. Footer punya tombol "Cookie Settings" (tidak dipakai).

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

## 8. KOMPONEN & INTERAKSI
- Modal White Friday muncul setelah scroll pertama (satu-satunya perubahan visual yang digerakkan halaman dan teramati).
- Tidak ada animasi lain yang terlihat di screenshot: tidak ada loader/spinner, video autoplay, rotasi carousel, gerakan marquee, perubahan header, dan tidak ada pop-up di sub-page selama observasi atas saja.
- Video homepage: 2 elemen video terdaftar di halaman, keduanya "Unable to play media." dan disabled; tidak ada player, play state, autoplay, muted atau loop yang bisa dilihat.

## 9. SUBPAGE
- /pricing — 404. Bar pengumuman berbeda dari homepage Saudi: "BLACK FRIDAY: SHOP THE SALE *" di area header, dan di screenshot halaman "BLACK FRIDAY: UP TO $700 OFF THE POD + BASE*" dengan bendera US, meski URL /sa/. Header bar putih solid, logo tengah, kiri "HOW THE POD WORKS", "ACCESSORIES", "REVIEWS", kanan "MEMBER LOGIN", bendera US, keranjang — tanpa tombol "Shop the sale". H1 "404", heading "This page doesn't exist.", copy (ringkasan): halaman hilang atau dipindah, tombol "Back to homepage". Harga Pod 5 di §6. Tanpa cookie dialog/pop-up di atas.
- /about — redirect ke homepage. Bagian atas identik dengan atas homepage setelah reload: pengumuman "WHITE FRIDAY: UP TO SAR 2,800 OFF THE POD + BASE*", header pil mengambang, H1 "White Friday", tombol "Shop the sale". Tidak ada hero/kopi/harga About terpisah.
- /blog: pengumuman "WHITE FRIDAY: UP TO SAR 2,800 OFF THE POD + BASE*". Header bar putih solid (lihat §3). H1 (dari teks halaman): "How our powerful technology drives unmatched Velora Studio improvement". Kontrol featured post: "Read more", "OCT 20, 2026". H2: "Velora Studio's Basics" dan "Newest Posts"; post: "Which Pod is right for you?" — OCT 28, 2026; "The Pod 6 Is Here: Meet the New Standard in Velora Studio" — OCT 16, 2026; "The First AI Velora Studio Agent Is Here" — OCT 16, 2026; "The Pod 6 Is the First FDA Cleared Smart Bed for Blood Pressure Management" — OCT 14, 2026. Tanpa harga/cookie/pop-up di atas. Area gambar hero blank putih (masih pending di dua observasi).
- /contact — 404, sama dengan /pricing: final /sa/contact, judul "Velora Studio | Page not found", pengumuman US "BLACK FRIDAY: UP TO $700 OFF THE POD + BASE*", bendera US, H1 "404", heading "This page doesn't exist.", tombol "Back to homepage", harga Pod 5 $ yang sama. Tanpa cookie dialog/pop-up di atas.
- /careers: pengumuman "WHITE FRIDAY: UP TO SAR 2,800 OFF THE POD + BASE*". Header bar putih solid (lihat §3). Eyebrow "CAREER". H1 "Build the technology behind better Velora Studio". Copy (ringkasan): perusahaan menggabungkan hardware, software dan AI untuk membantu dunia tidur lebih baik dan hidup lebih sehat, mengundang engineer, ilmuwan, desainer dan operator untuk bergabung. Tombol hitam "View open roles" dan putih "Watch the film" di atas foto still orang melihat layar CAD Pod Hub. Tanpa harga/cookie/pop-up di atas. Di bawah atas, teks halaman mencantumkan H2 "Find your next role" dengan "32 open roles" (tidak di-scroll/diamati visual).

## 10. FOOTER
- H2 "Velora Studio". Payment marks: Apple Pay, Google Pay, Visa, Mastercard, Amex. "Change region" dengan bendera Saudi. H3 "Join the Velora Studio fitness movement Sign up to stay updated on the newest in Velora Studio technology", field "Email", tombol "Submit", dan "By signing up here I agree to receive Velora Studio's email newsletter and special promotional offers."
- Kolom: Blog — Velora Studio, Fitness, Wellness, Science; Company — Careers, Press, Athletes, Women's Health, Autopilot, Velora Studio Accessories; Support — Member Login, Velora Studio Elixir Login, FAQ, Warranty, Return Policy, Terms of Service, Accessibility, Bulk & Corporate Purchases; Legal — Privacy Policy, Sale Terms and Conditions, Consumer Health Data Privacy Policy, Intellectual Property, Cookie Settings; Social Links — YouTube social media, Instagram social media, X social media.
- Baris: "© 2026 Velora Studio. All rights reserved." Disclaimer (ringkasan): sale terms berlaku untuk produk tertentu, diskon berlaku otomatis, syarat add-on Base dan keanggotaan Autopilot, hasil individual bervariasi, dan catatan pembiayaan Affirm/Klarna, dengan link "Terms & Conditions", "Warranty Terms here", "affirm.com/lenders", "affirm.com/licenses".

## 11. ALUR PENGGUNA
- Hero → modal White Friday saat scroll → press → "What's the Pod?" → fitur Pod 6 → kartu gaya hidup → timeline malam → ukuran/harga → riset klinis → pemimpin industri → review → award → aksesori → benefits → footer.
- /pricing dan /contact → 404 dengan tombol "Back to homepage". /about → homepage. /blog → artikel. /careers → "View open roles" / "Watch the film".

## 12. YANG BELUM PASTI
- Apakah header homepage sticky: selama scroll header tersembunyi di balik modal di setiap screenshot, dan setelah reload hanya bagian atas yang teramati. Sama untuk sub-page (hanya atas yang teramati).
- Tampilan visual, layout, warna, gambar dan spasi section homepage di bawah hero dan footer: modal menutupi viewport selama scroll ke footer, jadi section itu direkam dari teks halaman, bukan inspeksi visual jelas. Load awal juga ada satu gambar yang dilaporkan pending.
- Apakah video homepage memutar, autoplay, muted atau loop: keduanya dilaporkan "Unable to play media." di tampilan browser ini.
- H1 blog: teks H1 ada di teks halaman, tapi tidak terlihat di screenshot karena area gambar hero blank/pending; warna, posisi dan keterbacaannya tidak terverifikasi.
- Perilaku cookie: tidak ada banner cookie terlihat, tapi banner yang muncul hanya setelah jeda, setelah interaksi, atau di locale lain tidak bisa dikesampingkan; tombol footer "Cookie Settings" tidak dipakai.
- Wording US dan harga $ di halaman 404 di bawah URL /sa/, dan redirect About, teramati masing-masing sekali; mengapa locale berubah di sana tidak terverifikasi.
- Posisi scroll pasti di footer tidak bisa dikonfirmasi visual karena modal; scroll diselesaikan dalam ~0.7 langkah layar (14 langkah) dan footer ada di teks halaman.
- H1 di HTML mentah (terminal, locale US): <h1 class="sr-only">Black Friday</h1> — BERBEDA dari H1 observasi browser (locale Saudi) "White Friday". Build mengikuti observasi browser; perbedaan dicatat untuk Moy.
- 12 elemen <video> di HTML mentah (loop, muted, playsInline) TIDAK terlihat memutar di browser (2 elemen teramati "Unable to play media."); TIDAK dibangun sebagai video.
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 12 baris (5V/6B/1X); sel Durasi/Easing terisi: 18.
