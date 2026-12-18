# PROMPT FINAL — REPLIKA Monochrome Press Digital

Bangun ulang website Monochrome Press Digital (https://monochromepressdigital.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Carousel case-study diganti strip scroll + navigasi tombol panah, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Monochrome Press Digital

- URL: https://monochromepressdigital.example
- Jenis situs: company profile / landing page — design studio independen
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Monochrome Press Digital
- URL: https://monochromepressdigital.example
- Jenis situs: company profile / landing page — design studio independen
- Tanggal observasi: 26 Nov 2026 ~21:29–21:43 +03; homepage di-reload sekali, di-scroll dari atas ke bawah section demi section; kelima path standar dibuka langsung — observasi visual live desktop oleh Agot sendiri via browser
- Judul halaman: "Independent design studio for product, brand and web. - Monochrome Press Digital"

## §2. PETA SITUS

Homepage satu halaman panjang; /contact termuat; /pricing, /about, /blog, /careers 404 dengan template yang sama.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat — satu halaman panjang |
| Pricing | /pricing | 404 (judul "Looks like a blank canvas. - 404 | Monochrome Press Digital", heading "LOOKS LIKE A BLANK CANVAS.") |
| About | /about | 404 (template 404 yang sama) |
| Blog | /blog | 404 (template 404 yang sama) |
| Contact | /contact | Termuat (judul "Let’s Hear Your Ideas | Contact Monochrome Press Digital") |
| Careers | /careers | 404 (template 404 yang sama) |

- Tidak ada redirect yang teramati di kelima path standar.
- Tidak ada banner cookie yang terlihat; tidak ada penerimaan cookie.
- Menu hamburger "Open menu" tidak dibuka, jadi isi menu situs dan route nyata /about, /work, /services atau lainnya tidak diketahui.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Beige / krem hangat | #F0E9DC | Ruangan hero, halaman 404, kartu principle |
| Hitam | #111111 | Teks, tombol, latar expertise/clients |
| Putih | #FFFFFF | Kartu form kontak, teks isi di atas hitam |
| Oranye terang | #FF5A1F | CTA footer |
| Tembaga / terakota | #B65C3A | Mark abstrak di hero |

## §4. TIPOGRAFI

- Sans-serif condensed tebal, uppercase untuk heading besar.
- Sans-serif regular lebih kecil untuk teks isi dan label.
- Nama font tidak terverifikasi dari halaman; tidak ada kode hex warna yang ditampilkan — hex adalah perkiraan visual.

## §5. LAYOUT UMUM

- Hero full-screen, whitespace lega, heading besar di tengah, section kolom tunggal dengan grid empat kartu untuk principles dan daftar tujuh item expertise, carousel case-study horizontal, dua baris logo klien, dan blok footer oranye besar dengan wordmark raksasa.
- Header minimal: wordmark kiri atas, tombol hamburger kanan atas; lencana vertikal "W. Nominee" Awwwards di tepi kanan.
- Tidak ada video autoplay yang terlihat.

## §6. URUTAN SECTION PER HALAMAN

Homepage (dari atas ke bawah):
1. Header: kiri atas wordmark "Monochrome Press Digital" (tautan "Monochrome Press Digital home"); kanan atas hanya tombol hamburger "Open menu" — tidak ada tautan nav teks yang terlihat; ada tautan "Skip introduction" di struktur halaman; tepi kanan lencana vertikal "W. Nominee" Awwwards (tautan "Monochrome Press Digital on Awwwards — opens in a new tab")
2. Loader: saat load pertama layar polos menampilkan logo Monochrome Press Digital dan "Adding the Details..." (durasi tidak tercatat)
3. Hero: ruangan studio 3D render full-screen warna beige/krem — meja dan kursi di kiri, pinboard di kanan, mark abstrak tembaga/terakota besar di tengah, dengan bayangan cahaya jendela di dinding; teks kiri bawah "Independent design studio for product, brand and web."; tombol "Explore Our Work"; tengah bawah "Scroll to explore"
4. Intro — "AMBITIOUS IDEAS DESERVE BETTER DESIGN" (heading 1): dua paragraf + blok Awwwards "Recognised by Awwwards" / "Awwwards" / "“Honorable Mention” and “Site of the Day” Nominee"
5. Selected Case Studies (heading 2): carousel horizontal — "Selected projects. Use left and right arrow keys to browse.", "Project 1 of 6" sampai "Project 6 of 6": 1 Envisioner, 2 Connect, 3 Aegis, 4 Avvo, 5 Miela, 6 Hibba Bottega; kartu yang terlihat "Product Design · Website Design · Brand Identity" dan heading/tautan "Envisioner - A platform connecting brands and creators."; setiap proyek punya tautan "View [name] case study" dan gambar showcase
6. Principles — "HUMAN THINKING. SMARTER EXECUTION." (heading 2), empat kartu beige di atas hitam: "SENIOR EXPERIENCE / Senior-led", "ONE TEAM / Clear direction", "STARTUP READY / Built for startups", "DESIGN QUALITY / Detail matters"
7. Our Expertise (heading 2), tujuh artikel: "PRODUCT DESIGN", "SAAS REDESIGN", "MVP REFINEMENT", "WEB DESIGN", "BRAND IDENTITY", "DESIGN QA", "AI FILMS & MOTION" beserta deskripsi dan tag masing-masing; tautan "Start a Project"
8. Statement — "IDEAS FIRST. TOOLS EVOLVE. WORK ENDURES." (heading 2); paragraf diawali "Clear thinking always comes first. New tools help us explore further, while the work stays focused," — sisanya tidak terbaca jelas
9. Client stories — "STORIES WE MADE TOGETHER" (heading 2), "Client stories"; kutipan yang terlihat terpotong: "“We are very happy about the collaboration. Monochrome Press Digital makes beautiful designs that suit our wishes and" — Jacob Lund, "Online Minds·Denmark" (akhirnya tidak terbaca jelas); cerita kedua menyebut Onivius ("We collaborated with Monochrome Press Digital on the Onivius brand. Starting with a basic logo, we faced challenges") tapi kata-kata lengkapnya tidak terbaca jelas
10. Clients: region "Our client relationships" tanpa teks yang terbaca, lalu "Our Clients Around the World" (heading 2), "Selected clients", dua baris logo enam: baris 1 Envisioner, Miela, Aegis, Avvo, HibbaBottega, Rentumo; baris 2 Committe, Happydemy, Onivius, Goomood, iCarAsia, MyMahi
11. Founder — "Founder-Led, Design Comes First." (heading 2), foto "Naveen K. Narayanan, founder of Monochrome Press Digital" dan "Naveen’s signature", "Naveen K. Narayanan / Founder & Senior Product Designer", dua paragraf teks, tautan "Connect on LinkedIn"
12. Footer CTA (latar oranye terang, teks hitam): heading "Have something in mind?" — "Tell us what you’re building and where you need design support."; tautan/tombol "Start a Project →", tautan email "hello@monochromepressdigital.example", tautan telepon "+91 7994 644 377"; di bawahnya wordmark raksasa hitam "Monochrome Press Digital" di atas oranye; baris bawah "© 2026, Monochrome Press Digital LLP ACN-3318", tautan "Privacy Policy", tautan sosial "Dribbble", "Behance", "LinkedIn", "Instagram"
Halaman Contact (/contact): hero hitam, heading "LET'S HEAR YOUR IDEAS", teks "We’d love to hear what you have in mind, explore your ideas and see how we can help bring them to life."; blok "Ways to work together / Explore how we can work together" dengan tautan "For Startups →" dan "For Dev Teams →"; form (hanya dilihat, tidak diisi/dikirim): "What do you need help with?" dengan tujuh checkbox pill ("Product Design", "Website Design", "Brand Identity", "Web Development", "AI Films & Motion", "Design QA", "Not sure yet"), field "Your name" (wajib), "Email" (wajib), "Tell us about your project", teks merah "Please confirm you are human", catatan "You don’t need everything figured out before you get in touch.", tombol "Send Message →"; di bawahnya "What comes next — Once we hear from you, we’ll review the details, talk through your project and agree on the next steps together, keeping your goals and priorities in mind."; "INDIA BASED. GLOBAL REACH." (heading 2), "Studio facts": "9+ Years as a studio", "100+ Design projects delivered", "12+ Countries served", plus "From India, we work with clients worldwide through close remote collaboration, direct access to senior designers and clear, honest communication."; FAQ "A Few Good Questions" (heading 2) dengan enam pertanyaan (satu terbuka, lima tertutup); konten halaman juga mencantumkan "Verification failed" dengan tautan Cloudflare "Troubleshoot / Privacy / Help" di area form (hanya diamati, tidak diinteraksi).
Halaman 404 (keempat path): latar ruangan kosong beige, heading "LOOKS LIKE A BLANK CANVAS.", teks "Looks like this page hasn't been created yet. Let's get you back to something inspiring.", tombol/tautan "Explore Monochrome Press Digital →"; tidak ada header, nav, atau footer yang terlihat di halaman ini.

## §7. PER SECTION

- Header: kiri atas wordmark "Monochrome Press Digital" (tautan "Monochrome Press Digital home"); kanan atas hanya tombol hamburger "Open menu" — tidak ada tautan nav teks yang terlihat. Ada tautan "Skip introduction" di struktur halaman. Tepi kanan: lencana vertikal "W. Nominee" Awwwards (tautan "Monochrome Press Digital on Awwwards — opens in a new tab").
- Loader: saat load pertama layar polos menampilkan logo Monochrome Press Digital dan "Adding the Details...". Durasi tidak ditiming (tidak tercatat).
- Hero: ruangan studio 3D render full-screen warna beige/krem — meja dan kursi di kiri, pinboard di kanan, mark abstrak tembaga/terakota besar di tengah, dengan bayangan cahaya jendela di dinding. Teks kiri bawah: "Independent design studio for product, brand and web." Tombol: "Explore Our Work". Tengah bawah: "Scroll to explore".
- Intro — "AMBITIOUS IDEAS DESERVE BETTER DESIGN" (heading 1): "We are an independent design studio based in India, working with founders and teams around the world. From our first conversation to the final design, we focus on work that feels clear, considered and built to last." Paragraf kedua: "Each project is handled by senior designers who stay close to the work, think carefully and make decisions with intent. That focus shapes everything we create." Di bawahnya, blok Awwwards: "Recognised by Awwwards" / "Awwwards" / "“Honorable Mention” and “Site of the Day” Nominee".
- Selected Case Studies (heading 2): carousel horizontal — "Selected projects. Use left and right arrow keys to browse.", "Project 1 of 6" sampai "Project 6 of 6": 1 Envisioner, 2 Connect, 3 Aegis, 4 Avvo, 5 Miela, 6 Hibba Bottega. Kartu yang terlihat bertuliskan "Product Design · Website Design · Brand Identity" dan heading/tautan "Envisioner - A platform connecting brands and creators." Setiap proyek punya tautan "View [name] case study" dan gambar showcase.
- Principles — "HUMAN THINKING. SMARTER EXECUTION." (heading 2), empat kartu beige di atas hitam: "SENIOR EXPERIENCE / Senior-led — Experienced designers stay close to the work from start to finish."; "ONE TEAM / Clear direction — No handoffs. One clear direction across product, brand and web."; "STARTUP READY / Built for startups — We adapt quickly, think practically and keep momentum moving."; "DESIGN QUALITY / Detail matters — The small decisions are often the ones people feel most."
- Our Expertise (heading 2), tujuh artikel: "PRODUCT DESIGN — Clear digital products shaped around user needs and business goals. / Product UI · SaaS Interfaces · Mobile Apps · Design Systems"; "SAAS REDESIGN — Sharper SaaS experiences built for clarity, consistency and growth. / UI Refinement · Dashboard Redesign · UX Improvements · Product Polish"; "MVP REFINEMENT — Early products refined for usability, consistency and market readiness. / UI Refinement · Responsive Design · Component Cleanup · Visual Direction"; "WEB DESIGN — Modern websites created to communicate clearly and support growth. / Startup Websites · Landing Pages · Responsive Design · Front End Development"; "BRAND IDENTITY — Distinctive brand identities built for recognition, trust and consistency. / Logo Design · Visual Identity · Brand Systems · Brand Guidelines"; "DESIGN QA — Focused design reviews to improve quality, consistency and responsiveness. / UI Review · Responsive QA · Visual Consistency · Design Handoff"; "AI FILMS & MOTION — Engaging visual stories created to strengthen brands and product launches. / AI Films · Motion Graphics · Product Films · Campaign Content". Tautan: "Start a Project".
- Statement — "IDEAS FIRST. TOOLS EVOLVE. WORK ENDURES." (heading 2). Paragrafnya sebagaimana terlihat terpotong di teks yang terekstrak: "Clear thinking always comes first. New tools help us explore further, while the work stays focused," — sisanya tidak terbaca jelas.
- Client stories — "STORIES WE MADE TOGETHER" (heading 2), "Client stories". Kutipan yang terlihat sebagaimana terekstrak terpotong: "“We are very happy about the collaboration. Monochrome Press Digital makes beautiful designs that suit our wishes and" — Jacob Lund, "Online Minds·Denmark". Akhirnya tidak terbaca jelas. Cerita kedua yang menyebut Onivius muncul di teks halaman ("We collaborated with Monochrome Press Digital on the Onivius brand. Starting with a basic logo, we faced challenges") tapi kata-kata lengkapnya juga tidak terbaca jelas.
- Clients: region "Our client relationships" tanpa teks yang terbaca, lalu "Our Clients Around the World" (heading 2), "Selected clients", dua baris logo enam: baris 1 Envisioner, Miela, Aegis, Avvo, HibbaBottega, Rentumo; baris 2 Committe, Happydemy, Onivius, Goomood, iCarAsia, MyMahi.
- Founder — "Founder-Led, Design Comes First." (heading 2), foto "Naveen K. Narayanan, founder of Monochrome Press Digital" dan "Naveen’s signature", "Naveen K. Narayanan / Founder & Senior Product Designer". Teks: "I’m Naveen, founder of Monochrome Press Digital, with over 15 years of experience in design. I work with founders and teams to understand their business, explore their ideas and find a direction that feels right for the people they want to reach." / "I stay closely involved from our first conversation through to the final design. You can expect honest feedback, open discussion and attention to the details that make the work feel complete." Tautan: "Connect on LinkedIn".
- Footer CTA (latar oranye terang, teks hitam): heading "Have something in mind?" — "Tell us what you’re building and where you need design support." Tautan/tombol "Start a Project →", tautan email "hello@monochromepressdigital.example", tautan telepon "+91 7994 644 377". Di bawahnya, wordmark raksasa hitam "Monochrome Press Digital" di atas oranye. Baris bawah: "© 2026, Monochrome Press Digital LLP ACN-3318", tautan "Privacy Policy", tautan sosial "Dribbble", "Behance", "LinkedIn", "Instagram".
- Halaman Contact (/contact): hero hitam, heading "LET'S HEAR YOUR IDEAS", teks "We’d love to hear what you have in mind, explore your ideas and see how we can help bring them to life." Blok "Ways to work together / Explore how we can work together" dengan tautan "For Startups →" dan "For Dev Teams →". Form (hanya dilihat, tidak diisi/dikirim): "What do you need help with?" dengan tujuh checkbox pill — "Product Design", "Website Design", "Brand Identity", "Web Development", "AI Films & Motion", "Design QA", "Not sure yet" — lalu field "Your name" (wajib), "Email" (wajib), "Tell us about your project", teks merah "Please confirm you are human", catatan "You don’t need everything figured out before you get in touch.", tombol "Send Message →". Di bawahnya: "What comes next — Once we hear from you, we’ll review the details, talk through your project and agree on the next steps together, keeping your goals and priorities in mind."; "INDIA BASED. GLOBAL REACH." (heading 2), "Studio facts": "9+ Years as a studio", "100+ Design projects delivered", "12+ Countries served", plus "From India, we work with clients worldwide through close remote collaboration, direct access to senior designers and clear, honest communication." FAQ "A Few Good Questions" (heading 2) dengan enam pertanyaan: "What should I send when I contact Monochrome Press Digital?" (terbuka; jawaban diawali "A short note is enough. Tell us what you’re building, where things stand, what kind of design support you’re looking for, and any timeline or budget you have in mind."), "Can we talk before the project is fully defined?", "How quickly can a project start?", "Do you work with clients outside India?", "Can you work with our developers or internal team?", "What happens after I send the contact form?". Konten halaman juga mencantumkan "Verification failed" dengan tautan Cloudflare "Troubleshoot / Privacy / Help" di area form; ini hanya diamati, tidak diinteraksi.
- Halaman 404: judul "Looks like a blank canvas. - 404 | Monochrome Press Digital". Latar ruangan kosong beige, heading "LOOKS LIKE A BLANK CANVAS.", teks "Looks like this page hasn't been created yet. Let's get you back to something inspiring.", tombol/tautan "Explore Monochrome Press Digital →". Tidak ada header, nav, atau footer yang terlihat di halaman ini.
- Harga/uang: TIDAK ada harga, tarif, paket, simbol mata uang atau angka moneter yang teramati di mana pun di homepage, halaman 404, atau /contact. Satu-satunya angka yang terlihat adalah hitungan dan identifier: "9+" tahun, "100+" proyek, "12+" negara, "over 15 years" (founder), 6 proyek case-study, 12 logo klien, "© 2026, Monochrome Press Digital LLP ACN-3318", dan telepon "+91 7994 644 377". Tidak ada tanggal selain copyright 2026 yang teramati.

## §8. KOMPONEN & INTERAKSI

- Loader saat load pertama: logo dengan "Adding the Details..." sebelum hero muncul; durasi tidak tercatat.
- Scrolling memperlihatkan section secara progresif (fade/reveal saat scroll tampak, tapi tidak ada timing yang diukur).
- Area case-study adalah carousel horizontal yang bisa dinavigasi dengan tombol panah kiri/kanan, dengan enam proyek; tidak ada autoplay yang teramati dan auto-advance-nya, jika ada, tidak terverifikasi.
- Tidak ada video autoplay, tidak ada media yang diputar, dan tidak ada rotasi otomatis carousel yang terlihat selama observasi.
- Efek hover tidak diuji.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Loader "Adding the Details..." saat load pertama | Page load | Layar polos menampilkan logo Monochrome Press Digital dan "Adding the Details..." sebelum hero muncul — di replika diganti loader JS yang memudar | 1.2s ease-in-out infinite (preloader-dot, .preloader-dots span) | V |
| 2 | Reveal/fade section saat scroll | Scroll | Scrolling memperlihatkan section secara progresif (fade/reveal saat scroll tampak, tapi tidak ada timing yang diukur) | 1.1s cubic-bezier(.22,.61,.36,1) (site-text-fade-rise; --motion-reveal 650–950ms) | V |
| 3 | Carousel case-study navigasi tombol panah kiri/kanan | Klik | Area case-study adalah carousel horizontal yang bisa dinavigasi dengan tombol panah kiri/kanan, dengan enam proyek — di replika diganti strip scroll + tombol Previous/Next dan navigasi keyboard | 0.65s cubic-bezier(.22,1,.36,1) (opacity, .work-slide) / caption 0.32s ease | V |
| 4 | Menu hamburger "Open menu" | Klik | Hamburger "Open menu" tidak dibuka, jadi isi menu situs dan route nyata /about, /work, /services atau lainnya tidak diketahui | 0.56s cubic-bezier(.22,1,.36,1) (menu-surface-enter) + menu-enter 300ms ease-out | B |
| 5 | "Explore Our Work" | Klik | Tautan "Explore Our Work" tidak diklik/diuji | tidak tercatat | B |
| 6 | Tautan "View [project] case study" | Klik | Tautan "View [project] case study" mana pun tidak diklik/diuji | tidak tercatat | B |
| 7 | "Start a Project" | Klik | Tautan "Start a Project" tidak diklik/diuji | tidak tercatat | B |
| 8 | "Connect on LinkedIn" | Klik | Tautan "Connect on LinkedIn" tidak diklik/diuji | tidak tercatat | B |
| 9 | Tautan lencana Awwwards | Klik | Tautan lencana "W. Nominee" Awwwards tidak diklik/diuji | tidak tercatat | B |
| 10 | Tautan sosial (Dribbble, Behance, LinkedIn, Instagram) | Klik | Tautan sosial tidak diklik/diuji | tidak tercatat | B |
| 11 | "Privacy Policy" | Klik | Tautan "Privacy Policy" tidak diklik/diuji | tidak tercatat | B |
| 12 | "Explore Monochrome Press Digital" di halaman 404 | Klik | Tautan "Explore Monochrome Press Digital" di halaman 404 tidak diklik/diuji | tidak tercatat | B |
| 13 | "For Startups" / "For Dev Teams" di /contact | Klik | Tautan "For Startups" / "For Dev Teams" di /contact tidak diklik/diuji | tidak tercatat | B |
| 14 | Form kontak + verifikasi manusia | Klik | Form kontak tidak diisi/dikirim, termasuk langkah verifikasi manusianya; area form juga mencantumkan "Verification failed" (Cloudflare) yang hanya diamati | tidak tercatat | B |
| 15 | Akhir testimoni Jacob Lund, cerita Onivius, sisa paragraf statement | Scroll | Akhir testimoni Jacob Lund, cerita klien Onivius selengkapnya, dan sisa paragraf di bawah "IDEAS FIRST. TOOLS EVOLVE. WORK ENDURES." tidak terbaca jelas | tidak tercatat | B |
| 16 | Lima jawaban FAQ tertutup di /contact | Klik | Lima jawaban FAQ yang tertutup di /contact tidak dibaca | tidak tercatat | B |
| 17 | Footer /contact di bawah FAQ | Scroll | Bagian paling bawah/footer /contact di bawah FAQ tidak di-scroll | tidak tercatat | B |
| 18 | Efek hover | Hover | Efek hover tidak diuji | 420ms cubic-bezier(.45,0,.2,1) (tautan, --link-timing) / 400ms cubic-bezier(.25,.1,.25,1) (tombol) | B |
| 19 | Durasi animasi | Page load | Durasi animasi tidak ditiming | tidak tercatat | B |
| 20 | Video autoplay | Page load | TIDAK ADA video autoplay yang terlihat | tidak tercatat | X |
| 21 | Rotasi otomatis carousel | Page load | TIDAK ADA rotasi otomatis carousel yang terlihat; auto-advance, jika ada, tidak terverifikasi | tidak tercatat | X |
| 22 | Pop-up | Page load | TIDAK ADA pop-up yang terlihat | tidak tercatat | X |

Documented: 3 movement(s). Not observed: 19 movement(s).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Diukur 27 Nov 2026 dari file mentah situs (curl, tanpa bypass).

- **Sumber:** https://monochromepressdigital.example — homepage 131.204 byte (HTTP 200) — CSS 15 file, total 905.280 karakter: 12 chunk Next.js `/_next/static/css/*.css` (463–19.182 karakter), `page-transition.css` (8.773), `legacy-home.css` (709.344), `legacy-layout-home.css` (120.588) — 2 blok `<style>` inline (271 karakter) — 0 tag `<video>` di HTML mentah.
- **Font:** GC Gudlak, Helixa, Arturm; woff2: Helixa-Bold.woff2, Helixa-Regular.woff2, GCGudlak-Bold.woff2.
- **Warna token:** #fff (118×), emas #E9C79E (50×), coklat gelap #201e1c (45×+31×), #d3b393, oranye #FF933C (24×), #B3A69E.
- **Elemen utama:** `.preloader-dots span` (loader); `.site-text-reveal.site-text-visible` (reveal scroll); `.work-slide` (carousel case-study); `#site-mobile-menu[open]` (menu); judul hero (`artocea-hero-title-enter`); tautan/tombol (`--link-timing`, `--button-hover-timing`).

### Durasi & easing

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Titik loader (`.preloader-dots span`, `preloader-dot`) | 1200ms infinite | ease-in-out | chunk Next.js |
| Reveal scroll (`.site-text-reveal.site-text-visible`, `site-text-fade-rise`) | 1100ms | cubic-bezier(.22,.61,.36,1) | legacy-home.css |
| Slide carousel case-study (`.work-slide`) | 650ms (opacity) / 420ms | cubic-bezier(.22,1,.36,1) / var(--site-ease) | legacy-home.css |
| Caption slide (`.work-slide-caption`) | 320ms (opacity) | ease | legacy-home.css |
| Menu mobile (`#site-mobile-menu[open]`, `menu-surface-enter`) | 560ms | cubic-bezier(.22,1,.36,1) | chunk Next.js |
| Menu masuk (`menu-enter`) | 300ms | ease-out | chunk Next.js |
| Judul hero (`artocea-hero-title-enter`) | 1.25s | cubic-bezier(.16,1,.3,1) | legacy-home.css |
| Salinan hero (`artocea-hero-copy-enter`) | 1s, delay 0.3s | cubic-bezier(.22,1,.36,1) | legacy-home.css |
| Kata judul naik (`title-word-rise`) | 1250ms | cubic-bezier(.16,1,.3,1) | chunk Next.js |
| Tautan (`--link-timing`) | 420ms | cubic-bezier(.45,0,.2,1) | chunk Next.js |
| Tombol (`--button-hover-timing`) | 400ms | cubic-bezier(.25,.1,.25,1) | chunk Next.js |
| Marquee logo klien (`client-drift`) | 30s infinite | linear | chunk Next.js |
| Isyarat scroll (`scroll-cue-descent`) | 2.2s infinite | cubic-bezier(.4,0,.3,1) | chunk Next.js |

- **Layout & mobile:** breakpoint max-width 599px (149×), min-width 1101px, 600–1100 portrait, max-width 760px, min-width 1024/1280/1440/1600/1800/1920; container max-width 1100px/1020px; H1 `<h1 id="statement-title">` ("Ambitious ideas deserve better design"), desktop min(144px, 7.5vw), mobile clamp(2.75rem, 13.93vw, 3.5rem), font GC Gudlak/Arturm (beberapa aturan bersaing di file legacy); radius terbanyak 16px (55×), 12px (14×); `prefers-reduced-motion: reduce` 150 aturan.
- **Yang BELUM TERAMATI:** tidak ada tag `<video>` di HTML mentah (0 tag, konsisten dengan observasi browser); rotasi otomatis carousel case-study tidak terkonfirmasi (animasi `client-drift` 30s adalah marquee logo klien, bukan carousel case-study); delay per kata judul hero diatur variabel `--word-delay` (JS); variabel gerak `--motion-reveal` 650–950ms, `--motion-standard` 480ms (nilai sistem, bukan satu gerakan spesifik).

## §9. ALUR

- Alur tersirat: loader "Adding the Details..." → hero ruangan studio → intro → Selected Case Studies (carousel 6 proyek) → Principles → Our Expertise → statement → client stories → clients → founder → footer CTA oranye.
- Alur lain: menu hamburger, "Explore Our Work", tautan case study, "Start a Project", "Connect on LinkedIn", lencana Awwwards, tautan sosial, "Privacy Policy", "Explore Monochrome Press Digital", "For Startups"/"For Dev Teams", form kontak — tidak diklik/diuji.
- Tidak ada form yang diisi atau dikirim saat observasi.

## §10. RESPONSIF

- Hanya desktop yang diamati. Layout mobile/tablet BELUM TERVERIFIKASI.

## §11. YANG TIDAK ADA

- TIDAK ada harga, tarif, paket, simbol mata uang, atau angka moneter di mana pun.
- TIDAK ada halaman pricing, about, blog, atau careers (semua 404).
- TIDAK ada video, autoplay, rotasi otomatis carousel, atau pop-up yang terverifikasi.

## §12. YANG BELUM PASTI

- Hamburger "Open menu" tidak dibuka, jadi isi menu situs dan route nyata /about, /work, /services atau lainnya tidak diketahui.
- "Explore Our Work", tautan "View [project] case study" mana pun, "Start a Project", "Connect on LinkedIn", tautan lencana Awwwards, tautan sosial (Dribbble, Behance, LinkedIn, Instagram), "Privacy Policy", "Explore Monochrome Press Digital" di halaman 404, dan "For Startups" / "For Dev Teams" di /contact tidak diklik/diuji.
- Form kontak tidak diisi/dikirim, termasuk langkah verifikasi manusianya; area form mencantumkan "Verification failed" (Cloudflare) yang hanya diamati, tidak diinteraksi.
- Akhir testimoni Jacob Lund, cerita klien Onivius selengkapnya, dan sisa paragraf di bawah "IDEAS FIRST. TOOLS EVOLVE. WORK ENDURES." tidak terbaca jelas.
- Lima jawaban FAQ yang tertutup di /contact tidak dibaca; bagian paling bawah/footer /contact di bawah FAQ tidak di-scroll.
- Halaman 404 tidak di-scroll.
- Nama font, kode hex yang persis, dan halaman apa pun di luar homepage dan kelima path yang disebutkan tidak dicek.

- Tidak ada DevTools — keyframes/durasi/easing persis dari stylesheet tetap tidak bisa diambil; semua durasi di §8A ditulis "tidak tercatat", bukan angka karangan.
