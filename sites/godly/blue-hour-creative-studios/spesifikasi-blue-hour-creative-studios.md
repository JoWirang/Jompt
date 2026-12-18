# SPESIFIKASI REPLIKA — OrbitQuest Craft (#697, Godly, batch 140)

## 1. IDENTITAS
- Situs: OrbitQuest Craft — https://orbitquestcraft.example
- Nomor: #697 (fase 2 Godly)
- Folder: `godly/blue-hour-creative-studios/`
- Judul tab homepage: "OrbitQuest Craft | Artisanal Web & Growth Studio"
- Meta description (terminal): "OrbitQuest Craft is an artisanal software engineering and viral growth studio in Guwahati & New Delhi, India. Handcrafted websites, luxury e-commerce, and high-ROAS marketing."
- Tanggal observasi: 28 Nov 2026 (browser); inspeksi terminal 28 Nov 2026.

## 2. RINGKASAN
OrbitQuest Craft adalah studio web & growth artisanal dari Guwahati & New Delhi, India. Homepage gelap (tema dark) dengan hero H1 tulisan tangan, lampu gantung, segel berputar, kartu polaroid miring, marquee strip, 6 disiplin layanan ber-harga ₹, 6 karya flagship, timeline milestone, merek partner, dan CTA penutup. Header TIDAK sticky. /about, /blog, /careers menampilkan homepage (SPA fallback, tanpa redirect); /pricing dan /contact adalah halaman tersendiri.

## 3. STRUKTUR NAVIGASI
- Header (TIDAK sticky — tidak terlihat di screenshot saat scroll): logo "BLUE OrbitQuest Craft." / "OrbitQuest Craft" di kiri; nav "Home", "Disciplines", "Works", "Pricing", "About", "Contact"; tombol "Reserve a Brief" di kanan; kontrol "Pull bulb cord to switch studio lighting theme" berlabel "Pull for Daylight!".
- Announcement: TIDAK ada announcement bar terpisah. Elemen terdekat: pil hero "STUDIO OPEN • 2 Q4 BUILD SLOTS AVAILABLE" + "⚡ GUWAHATI & NEW DELHI", dan strip teks berjalan di bawah hero: "BLUE OrbitQuest Craft • ATELIER • STUDIO OPEN • 2 Q4 BUILD SLOTS AVAILABLE | GUWAHATI & NEW DELHI".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): latar gelap #100E0C; latar kraft #EFE6D5 / #F7F1E5 / #E6D8C0; teks terang #FFFDF9; teks gelap #231A12; teks sekunder #5C4B3A / #7D6B58; aksen oranye #E88D38 / #D97724; oranye muda #F6B95E; kartu gelap #2B2118 / #261D15 / #211913 / #181512 / #201B17; putih #FFF.
- Font (terminal): display 'Space Grotesk'; body 'Plus Jakarta Sans'; hand 'Caveat'; marker 'Kalam'; mono 'JetBrains Mono'.
- H1 (.hero-big-heading, terminal): font 'Caveat' (hand), weight 700, font-size clamp(3.2rem, 5.8vw, 4.8rem), line-height 1.05, warna #FFFDF9, letter-spacing -0.01em.
- Container max 1240px (terminal). Radius: xs 4px, sm 8px, md 14px, pill 9999px; nilai border-radius di CSS: 2px, 3px, 4px, 8px, 12px, 50%, 99px.
- Breakpoint (terminal, max-width): 1120 / 1024 / 960 / 900 / 680 / 600 / 560 / 480 / 360 px. prefers-reduced-motion: reduce ada (1 aturan).
- Hex di atas adalah nilai dari stylesheet situs.

## 5. URUTAN SECTION HOMEPAGE
1. Hero — eyebrow "More than a Studio"; H1 "Good Code. Great Design. Iconic Brands."; copy (ringkasan laporan): OrbitQuest Craft bridges deep full-stack engineering with high-converting brand marketing, delivering bespoke digital storefronts, mobile architectures and high-ROAS campaigns; tombol "Explore Our Crafts →", "Reserve a Brief", "Rate Card (PDF)"; statistik "50+ Shipped Builds", "10M+ Social Reach", "4.8X Average ROAS", "99.9% System SLA"; sisi kanan: catatan "Studio Guarantee" ("100% Bespoke Code", "0% Page-Builder Bloat", "High-ROAS Commerce", "Sub-Second Edge Latency", "1 Year Free Maintenance", "Direct Founder Onboarding", "Guwahati • New Delhi • Pan-India") + kartu polaroid miring "MOH Atelier", "TehNoor • UAE Modest", "Pahervesh • 4.8X ROAS" (masing-masing "INSPECT →"); anotasi "// 100% handcrafted stack", "Est. Guwahati & New Delhi", "Click a Polaroid to Inspect!"; prompt "Scroll to Explore Studio" + ikon mouse di tengah bawah; pil "STUDIO OPEN • 2 Q4 BUILD SLOTS AVAILABLE" + "⚡ GUWAHATI & NEW DELHI"; lampu gantung + bohlam bercahaya + tag "Pull for Daylight!"; segel melingkar "BH//26"
2. Strip marquee: "BLUE OrbitQuest Craft • ATELIER • STUDIO OPEN • 2 Q4 BUILD SLOTS AVAILABLE | GUWAHATI & NEW DELHI" + strip outline besar "BLUE OrbitQuest Craft • ATELIER • STUDIO" di dekat bawah hero
3. Disciplines — label "01 // Handcrafted Core Services"; H2 "Explore Our Disciplines"; copy (ringkasan): from raw code architecture to viral brand marketing — six specialised craft disciplines; 6 kartu: "Web & SaaS" ("Bespoke Code", "from ₹8K"), "E-Commerce" ("High Conversion", "from ₹16K"), "Mobile Apps" ("iOS & Android", "from ₹25K"), "Social Growth" ("4.8X Ad ROAS", "from ₹10K /mo"), "Branding" ("Luxury Identity", "from ₹12K"), "Enterprise ERP" ("Fleet & Portals", "Custom")
4. Flagship works — judul section "Today's Flagships"; copy "Fresh builds, client favourites, and high-conversion creations just for you."; tautan "Browse All 20+ Archive →"; 6 proyek (masing-masing "Inspect Blueprint →" dan "Open Live Site"):
   - "MOH Atelier — The Poetry of Gujarati Handcraft" — "HAUTE COUTURE & HERITAGE TROUSSEAUS", "PRJ // 01", "MOH ATELIER (@orbitquestcraft)"; tag "PHP 8.x", "Laravel", "E-Commerce"
   - "JUNU — Roselyn Magar Haute Couture" — "AVANT-GARDE COUTURE & LIMITED DROPS", "PRJ // 02", "JUNU BY ROSELYN MAGAR (@orbitquestcraft.CLO)"; tag "React", "Vite", "Tailwind CSS"
   - "Raahat by Paritha — Bespoke Groom Couture" — "SAVILE ROW GROOM HAUTE COUTURE", "PRJ // 03", "RAAHAT BY PARITHA (@orbitquestcraft)"; tag "React", "Vite", "Tailwind CSS"
   - "T.M. Hotel, Madurai — Boutique Heritage Stay & Temple Hospitality" — "HERITAGE HOSPITALITY & INTERACTIVE ROOM BOOKING ENGINE", "PRJ // 04", "T.M. HOTEL MADURAI (EST. 1950)"; tag "PHP 8.x", "GSAP 3", "Hospitality UX"
   - "PAHERVESH by Akshree — Pure Cotton Ethnic & Indo-Western Wear" — "PURE COTTON ETHNIC & INDO-WESTERN D2C ATELIER", "PRJ // 05", "PAHERVESH BY AKSHREE (@orbitquestcraft)"; tag "PHP 8.x", "E-Commerce", "D2C Ethnic Wear"
   - "TehNoor Veils — Luxury UAE-Imported Abayas & Modest Couture" — "LUXURY MODEST FASHION & UAE-IMPORTED ABAYA MAISON", "PRJ // 06", "TEHNOOR VEILS (@orbitquestcraft)"; tag "JavaScript", "PHP 8.x", "E-Commerce"
   - Tautan di bawah: "Explore All 20+ Digital Blueprints →"
5. Studio milestones — label "Studio Milestones"; H2 "What's Happening at Blue OrbitQuest Craft?"; copy (ringkasan): live launches, high-ROAS ad campaigns, bespoke e-commerce drops and continuous SLA support; item unggulan "FLAGSHIP LAUNCH", "MOH Atelier • Ahmedabad"; entri timeline: "2026 Q4 DROP — D2C Modest & Handloom Drops" (shipped Pahervesh, TehNoor Veils dan Cup2Eat); "2026 Q3 DROP — Haute Couture & Royal Groomswear" (MOH Atelier dan Raahat by Paritha); "2026 Q2 DROP — Heritage Hospitality Engine" (T.M. Hotel Madurai room reservation suite); "24/7 ACTIVE — Production SLA & Founder Support"; tautan "View Full Production Archive →"
6. Client/partner brands — label "Client Moments"; H2 "A Peek into Our Live Partner Brands."; tautan "Explore All Partner Brands →"; partner: "Pahervesh by Akshree" ("JAIPUR HANDBLOCK • D2C"), "TehNoor Veils" ("UAE MODEST COUTURE"), "MOH Atelier" ("LUXURY BRIDAL MAISON"), "T.M. Hotel Madurai" ("HERITAGE HOSPITALITY"), "Raahat by Paritha" ("ROYAL GROOMSWEAR"), "Cup2Eat" ("ECO FOOD-TECH BRAND")
7. Closing CTA — label "Let's Build Together"; H2 "Reserve Your Digital Build"; copy (ringkasan): planning a product launch, website redesign, custom e-commerce store or viral social media campaign — the studio says it only takes on two builds a quarter; tombol "Book Founder Consultation →" dan "Instant WhatsApp Desk"

## 6. HARGA & STATISTIK
- Semua harga dalam rupee India (₹), ditulis apa adanya. TIDAK ada literal "USD" di situs ini.
- Disiplin homepage (harga awal): "from ₹8K" (Web & SaaS), "from ₹16K" (E-Commerce), "from ₹25K" (Mobile Apps), "from ₹10K /mo" (Social Growth), "from ₹12K" (Branding), "Custom" (Enterprise ERP, tanpa harga).
- /pricing, kartu atas (singkat, sesuai tampilan): "Website Starter ₹8K–₹10K", "Social Media ₹10K /mo", "Website + CMS & Payments ₹16K", "Complete Digital Growth + Brand Shoots ₹20K /mo", "Mobile App from ₹25K", "Custom Enterprise / Multi-Service Retainer" (tanpa harga di bagian atas). Halaman pricing juga menyebut "100% IP Transfer", "1 Year Support", "24H Response".
- /contact, opsi "Project Type" (angka penuh, sesuai tampilan atas): "Website Starter ₹8,000–₹10,000 one-time", "Website + CMS & Payments ₹16,000 one-time", "Social ₹10,000/month", "Complete Digital Growth + Brand Shoots ₹20,000/month", "Mobile App From ₹25,000", "Custom Enterprise / Multi-Service Retainer" (tanpa harga).
- Statistik hero: "50+ Shipped Builds", "10M+ Social Reach", "4.8X Average ROAS", "99.9% System SLA".

## 7. DETAIL HOMEPAGE
- Loader ada di page data (bukan overlay yang terlihat di screenshot): teks "Loading OrbitQuest Craft", "★ OrbitQuest Craft ★ GUWAHATI & NEW DELHI", "Good Code. Great Design. Iconic Brands.", baris status + persen berubah — "Pinning Studio Polaroids..." / "81%" saat load pertama, "Handcrafting Code Stack..." / "97%" setelah reload, "Pinning Studio Polaroids..." / "76%" saat load /careers. Tampilan visual loader TIDAK terverifikasi dari screenshot; di build, loader dibangun sebagai panel berlabel dengan teks yang sama (bukan overlay animasi).
- Lampu gantung / bohlam bercahaya di atas hero + tag "Pull for Daylight!"; segel melingkar "BH//26" di samping catatan guarantee; kartu polaroid miring + paperclip; titik-titik bercahaya / partikel + garis konstelasi samar di latar hero gelap; ikon mouse "Scroll to Explore Studio" di tengah bawah hero.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Loader (preloader) | spinPreloaderRing 22s linear infinite; floatPreloaderCard 2.8s ease-in-out infinite alternate; pulsePreloaderLogo 1.8s ease-in-out infinite alternate ada di CSS | linear; ease-in-out | terverifikasi |
| 2 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Marquee strip | marquee bergerak (teramati observasi); durasi tidak tercatat di CSS statis | tidak tercatat | terverifikasi |
| 4 | String lights (swayLights) | swayLights 7s ease-in-out infinite alternate ada di CSS | ease-in-out | terverifikasi |
| 5 | Bulb pendulum + pull bounce | gentleBulbPendulum 5.5s ease-in-out infinite alternate; bulbPullBounce 0.65s cubic-bezier(0.28,1.45,0.45,1) ada di CSS | ease-in-out; cubic-bezier(0.28,1.45,0.45,1) | terverifikasi |
| 6 | Seal berputar (spinSlowSeal) | spinSlowSeal 28s linear infinite ada di CSS | linear | terverifikasi |
| 7 | Polaroid cards (floatSketch) | floatSketch 8s/9s/10s ease-in-out infinite ada di CSS | ease-in-out | terverifikasi |
| 8 | Scroll mouse icon | scrollMouseWheel 1.7s cubic-bezier(0.16,1,0.3,1) infinite; bounceChevronDown 1.6s ease-in-out infinite ada di CSS | cubic-bezier(0.16,1,0.3,1); ease-in-out | terverifikasi |
| 9 | Green dot pulse | pulseGreenDot 2s infinite ada di CSS | tidak tercatat | terverifikasi |
| 10 | Header (non-sticky) | header tidak sticky (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 11 | Reveal saat scroll | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 12 | Tombol/hover | transition color 0.2s ease (5× di CSS); transform 0.15s–0.4s ease | ease | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Loader preloader dengan persen + baris status (di page data; visual tidak terverifikasi).
- Marquee strip teks berjalan (durasi tidak tercatat di CSS statis).
- Lampu gantung bergoyang (swayLights 7s), bohlam pendulum (5.5s), segel berputar 28s, polaroid melayang 8s/9s/10s, ikon mouse scroll 1.7s.
- Kontrol "Pull for Daylight!" (ganti tema pencahayaan studio) — perilaku klik tidak terverifikasi.
- Header TIDAK sticky.
- Konten muncul/reveal saat scroll (apakah fade/slide atau sekadar reveal tidak bisa dibedakan dari screenshot).

## 9. SUBPAGE
- /pricing — H1 (exact): "Pricing That Grows With Your Brand." Copy: "Clear, outcome-focused packages engineered for emerging founders and scaling brands. Built with transparent deliverables, 100% intellectual property transfer, and zero bloated agency retainers." H2: "Explore Pricing Packages"; tombol filter: "All Packages", "Website Starter ₹8K–₹10K", "Social Media ₹10K /mo", "Website + CMS & Payments ₹16K", "Complete Digital Growth + Brand Shoots ₹20K /mo", "Mobile App from ₹25K", "Custom Enterprise / Multi-Service Retainer". Header dan styling hero sama seperti homepage.
- /about — TIDAK ada halaman distinct: URL tetap /about, judul tab = judul homepage; bagian atas yang ditampilkan identik dengan homepage (eyebrow "More than a Studio", H1 "Good Code. Great Design. Iconic Brands.", tombol "Explore Our Crafts →", "Reserve a Brief", "Rate Card (PDF)", statistik "50+ Shipped Builds", "10M+ Social Reach", "4.8X Average ROAS", "99.9% System SLA"). Dibangun sebagai salinan homepage.
- /blog — sama seperti /about: TIDAK ada halaman distinct; dibangun sebagai salinan homepage.
- /contact — H1 (exact): "Reserve Your Digital Build". Copy: "Tell us about your vision, and our founders will architect a bespoke digital strategy for your brand within 24 hours." H2: "Your Project Brief"; label form di bagian atas: "Project Type", "What do you need? *", "Your Name *", "WhatsApp Number *", "Email Address *", "Project Brief *", tombol "Submit Your Brief →". Panel samping: "Studio Response Time" — "Within 24 Hours"; "Guwahati • New Delhi • Pan-India"; "Daily: 10:00 AM – 10:00 PM IST"; "Instant WhatsApp Desk". Harga opsi "Project Type" di §6.
- /careers — sama seperti /about: TIDAK ada halaman distinct; dibangun sebagai salinan homepage.

## 10. FOOTER
- "BLUE OrbitQuest Craft." / "CREATIVE STUDIOS" — "Artisanal software engineering and hyper-growth digital acceleration. We engineer high-converting digital storefronts, growth campaigns, and enterprise-grade software for ambitious brands." Tautan sosial: "Instagram", "LinkedIn", "GitHub".
- Navigasi: "Home Overview", "Disciplines & Skills", "Selected Works", "Pricing Packages", "Rate Card (PDF)", "Founders & Team", "Reserve a Brief".
- Capabilities: "Website Development", "E-Commerce Portals", "Social Media Growth", "Branding & Identity", "SEO & Performance", "Portfolio Archive".
- Studio Presence: "Guwahati, Assam & New Delhi, India"; "Daily: 10:00 AM – 10:00 PM IST"; "Chat with Founder".
- Baris bawah: "© 2026 OrbitQuest Craft. 100% Handcrafted Code." dan "Guwahati // New Delhi // Pan-India".

## 11. ALUR PENGGUNA
- Homepage → disiplin → karya flagship → milestone → partner → CTA "Reserve Your Digital Build" → /contact (form brief).
- /pricing → filter paket → /contact. /about, /blog, /careers → kembali menampilkan homepage.

## 12. YANG BELUM PASTI
- Tampilan visual loader (hanya ada di page data dengan persen; tidak ada screenshot overlay) — dibangun sebagai panel berlabel, bukan overlay animasi.
- Apakah header benar-benar non-sticky atau sembunyi saat scroll-down dan kembali saat scroll-up; hanya teramati header tidak ada di screenshot saat scroll.
- Durasi, kecepatan, atau easing marquee — tidak terukur (tidak ada di CSS statis); hanya gerakannya yang teramati.
- Apakah /about, /blog, /careers punya konten distinct di bawah bagian atas; hanya bagian atas yang diamati dan itu adalah homepage.
- Detail penuh kartu pricing di bawah bagian atas /pricing, dan tujuan tautan footer/proyek/"Open Live Site" (tidak ada yang diklik).
- Apakah dialog cookie muncul setelah tinggal lebih lama, di perangkat lain, atau setelah interaksi; tidak ada yang muncul selama observasi.
- Apakah ada video di tempat lain di situs; tidak ada yang terlihat di homepage atau bagian atas sub-halaman.
- Level heading exact judul section "Today's Flagships" (ditampilkan sebagai judul section; page data tidak memberi level heading) — di build ditulis sebagai H2.
- Teks paragraf panjang yang terpotong di listing halaman (mis. deskripsi proyek flagship) — diringkas di laporan, bukan dikutip penuh.
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers — about/blog/careers memakai H1 homepage karena menampilkan homepage).
- §8A counts: 12 baris (10V/2B/0X); sel Durasi/Easing terisi: 17.
