# Spesifikasi — Ridgeline Plus (batch 249, #1244)

Situs: https://ridgelineplus.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://ridgelineplus.example → https://ridgelineplus.example (www ditambahkan); judul "Ridgeline Plus - Ridgeline Plus".
- Panel pemblokir: tidak ada banner cookie, modal, sign-in wall, bot check, atau CAPTCHA yang terlihat saat pemuatan awal beranda, selama scrolling, atau di atas sub-halaman mana pun. Satu-satunya overlay yang terlihat adalah prompt notifikasi yang muncul setelah tekanan Home, di tengah atas dan sebagian menutupi H1: "Subscribe to our notifications for the latest news and updates. You can disable anytime." dengan tombol "Later" dan "Subscribe". Ia tidak ditutup. Ia tidak ada saat pertama dimuat dan tidak ada segera setelah reload, sehingga kemunculannya tampak tertunda, bukan langsung; apakah ia berbasis waktu atau dipicu scrolling sebelumnya tidak dapat ditetapkan dari observasi saja.
- Header TIDAK fixed: setelah scroll ~0,7 layar pertama ia telah keluar dari tampilan. Tombol potret/avatar bundar di kanan bawah tetap terlihat di tampilan yang di-scroll, di footer, setelah Home dan setelah reload, dan karenanya tampak fixed. Home bekerja: ia mengembalikan halaman ke atas, dengan hero dan header dipulihkan. Reload bekerja: ia mengembalikan ke atas pada URL dan judul yang sama, dengan hero yang sama, dan tanpa prompt notifikasi segera setelah reload. Satu varian setelah reload adalah keempat counter statistik telah reset ke "0" (lihat §3).
- H1: ada dua heading level-1 di listing halaman. (a) "A MULTIPLE AWARD WINNING DEDICATED NETWORK CONNECTING TALENT, CAREERS & OPPORTUNITY IN THE UNITED KINGDOM" — SEEN, terbaca jelas di screenshot (listing halaman memotongnya menjadi "UNITED KI"). (b) "Ridgeline Plus" — SEEN, teks biru besar di awal seksi berikutnya.
- Semua heading dalam urutan halaman, dengan level dan SEEN/listing-only — semuanya SEEN, tidak ada yang listing-only: H1 "A MULTIPLE AWARD WINNING DEDICATED NETWORK CONNECTING TALENT, CAREERS & OPPORTUNITY IN THE UNITED KINGDOM" — SEEN; H1 "Ridgeline Plus" — SEEN; H2 "Your Student Identity. Your Future Asset." — SEEN; H3 "Your Story. Your Brand. Your Opportunities. Build Today. Stand Out Tomorrow." — SEEN; H2 "Download Ridgeline Plus App Today" — SEEN; H4 "Portfolio" — SEEN; H4 "Activities" — SEEN; H4 "Network" — SEEN; H4 "Reputation" — SEEN; H3 "Ridgeline Plus Rank & Points" — SEEN; H3 "Portfolio as Social Proof" — SEEN; H3 "Personal Branding & Visibility" — SEEN; H3 "Trusted by Real Connections" — SEEN; H5 "Know More About Us" — SEEN (footer); H5 "Work With Us" — SEEN (footer); H5 "Services" — SEEN (footer); H5 "Our Impact" — SEEN (footer); H5 "Compliances" — SEEN (footer); H5 "Get The App" — SEEN (footer).
- Sub-copy, DIRINGKAS: sub-copy hero mengundang pengunjung untuk terhubung, berbagi ide, meminta saran, dan menemukan peluang untuk karier dan pendidikan tinggi. Seksi identitas mengatakan pengunjung dapat memamerkan skill, karya, aktivitas, pencapaian, dan ide, membangun personal brand, dan mendapatkan pengakuan. Seksi aplikasi menampilkan Portfolio (memamerkan karya/proyek), Activities (melacak perjalanan/acara/engagement), Network (membangun koneksi/berkolaborasi/tumbuh), dan Reputation (mendapatkan kepercayaan/naik peringkat), plus Rank & Points untuk skill, aktivitas, konsistensi, dan kontribusi, Portfolio sebagai bukti sosial, Personal Branding & Visibility, dan Trust Index yang dibangun dari network, komentar, aktivitas, dan endorsement. Baris di bawah statistik mengatakan situs "Trusted by students, graduates, professionals & businesses across the UK".
- Produk/layanan unggulan dengan nama dan harga persis: tidak ada produk atau harga yang diamati di beranda. Tidak ada harga £/$ yang muncul di listing halaman. Layanan/fitur yang dinamai adalah tiga penawaran hero di atas, empat fitur aplikasi di atas, dan, di footer di bawah "Services", "Innovator Founder VISA" dan "Business Branding". Tidak ada harga yang diberikan untuk satu pun.
- NAMA testimoni saja: tidak ada. Tidak ada seksi testimoni, heading testimoni, atau nama testimoni di listing beranda atau di screenshot yang terlihat. Footer hanya berisi tautan berlabel "Testimonials". Nama yang terlihat di dalam gambar mock-up ponsel ("Nagaraju Muppa and Sikandar Ray") adalah bagian dari postingan media sosial yang digambar, bukan testimoni, sehingga tidak dihitung sebagai nama testimoni.
- Detail kontak footer, string persis: tidak ada yang diamati. Listing dan screenshot footer tidak berisi alamat pos, nomor telepon, atau alamat email. Footer hanya menampilkan heading kolom di atas, tautan (termasuk "About", "Gallery", "Press", "Blog", "FAQs", "Internship", "Placement", "Career", "Success Stories", "Impact Reports", "Case Studies", "Our Associates", "Testimonials", "Copyright Policy", "Privacy Policy", "Cookies Policy", "Child Safety Policy", "User Agreement", "Contact Us"), tautan sosial "Facebook", "Youtube", "Linkedin", "Instagram", teks "desktop", dan "© 2026 Ridgeline Plus CIC. All Rights Reserved". Label "Call Us Today" di header/footer tidak menampilkan nomor. Pencarian teks "@" tidak mengembalikan konten teks.
- Jumlah video dan iframe dari listing halaman: 0 video dan 0 iframe terdaftar untuk beranda. Mock-up ponsel adalah gambar yang menampilkan postingan media sosial, bukan video atau iframe.
- Gerakan/animasi yang diamati, tanpa menebak durasi: keempat counter statistik beranimasi dari "0" saat dimuat. Segera setelah reload listing menampilkan "0" untuk keempatnya; listing setelah beberapa waktu di halaman memberikan "148+" Business Members, "2k" Job Opportunities, "248+" Training & Internship Areas, dan "496+" Events, Webinars & Workshops, sedangkan screenshot footer pada langkah scrolling tampak menampilkan "150+", "3k", "250+" dan "500+" — nilai akhir persis karenanya tidak dapat ditetapkan dari screenshot saja (lihat §12). Tidak ada gerakan lain yang jelas diamati di screenshot diam; kolase hero tampak statis.
- Kegagalan pemuatan / area kosong: di beranda itu sendiri, tidak ada yang terlihat jelas. Pemeriksaan gambar melaporkan 8 gambar decoded saat pertama dimuat, 11 decoded plus 1 pending setelah scroll pertama, dan 17 decoded di footer; setelah reload 9 decoded, 0 pending, 0 tidak tersedia. Tidak ada area kosong yang terlihat di beranda.

## §2 Struktur halaman
- `index.html` — beranda (header + hero + 2 H1 + identitas + aplikasi + statistik + footer 6 kolom + tombol avatar fixed + prompt notifikasi; 0 video, 0 iframe).
- `pricing.html` — halaman 404 (H1 "Looks like you got lost!" SEEN + "We couldn't find the page you were looking for." + breadcrumb + "Return Home").
- `about.html` — halaman About dari /about-us/ (H2 "Connecting People Creating Opportunities Building Futures" SEEN + 4 nilai + pendiri; tanpa H1).
- `blog.html` — halaman postingan blog dari /blog-or-vlog-which-ones-better-for-you/ (H1 "Blog Or Vlog- Which one’s better for you?" SEEN + byline).
- `contact.html` — halaman Contact dari /contact-us/ (H2 "A dedicated social media to facilitate the higher education globally" SEEN + formulir; tanpa H1).
- `careers.html` — halaman 404, sama seperti /pricing (H1 "Looks like you got lost!" SEEN).
- `style.css` — gaya (biru; panel catatan).
- `script.js` — catatan.

## §3 Homepage
- Atas seperti SEEN: logo biru "Ridgeline Plus / Uniting Students Globally" di kiri atas; menu "About Us", "Gallery", "Press", "Work With Us", "Success Stories", dan tombol biru pucat "Call Us Today" di kanan atas; di bawahnya, kolase foto gelap orang-orang di acara/penghargaan, dengan tiga ikon bundar putih berlabel "Build Up Your Personal Brand", "Develop Skills & Network" dan "Grow Business With Top Talents", serta tombol biru "Install Our App" dan pucat "View On Web".
- H1: dua H1, keduanya SEEN (lihat §1).
- Heading dalam urutan halaman: lihat daftar lengkap di §1 — semuanya SEEN, tidak ada yang listing-only.
- Sub-copy: lihat ringkasan di §1 (hero; identitas; aplikasi; Trust Index; "Trusted by students, graduates, professionals & businesses across the UK").
- Produk/layanan: tidak ada produk atau harga; layanan/fitur: tiga penawaran hero, empat fitur aplikasi, footer "Services": "Innovator Founder VISA" dan "Business Branding".
- Statistik: "148+" Business Members, "2k" Job Opportunities, "248+" Training & Internship Areas, "496+" Events, Webinars & Workshops (nilai listing; screenshot tampak 150+/3k/250+/500+ — lihat §12).
- Testimoni: tidak ada.
- Footer: 6 kolom H5 + tautan (lihat §1); sosial "Facebook", "Youtube", "Linkedin", "Instagram"; teks "desktop"; "© 2026 Ridgeline Plus CIC. All Rights Reserved"; tidak ada alamat pos, telepon, atau email.
- Varian setelah reload: keempat counter statistik reset ke "0"; tanpa prompt notifikasi segera setelah reload.

## §4 Sub-halaman
- /pricing (404): H1 SEEN "Looks like you got lost!"; sub-copy "We couldn't find the page you were looking for."; breadcrumb "Home » Error 404: Page not found"; tombol "Return Home" (tidak diklik). Logo header dan gambar footer "Get The App" tampak sebagai persegi panjang kosong abu-abu di screenshot.
- /about, URL akhir /about-us/: tidak ada H1 di listing halaman. Heading atas adalah H2 SEEN "Connecting People Creating Opportunities Building Futures", dengan eyebrow "About Us". Copy intro menjelaskan Ridgeline Plus sebagai platform khusus untuk komunitas pendidikan tinggi, menghubungkan mahasiswa, lulusan, dan profesional, dan mengatakan ia membantu mahasiswa menemukan peluang, membangun skill, dan membuat koneksi yang bermakna. Lebih jauh di atas, empat nilai ditampilkan: "Clarity", "Unity", "Stability", "Growth", dan seksi pendiri dimulai "Meet Our Founder / Dr. Manas Ranjan Hota".
- /blog, URL akhir /blog-or-vlog-which-ones-better-for-you/: H1 SEEN "Blog Or Vlog- Which one’s better for you?"; byline "Poushali Bagchi", "March 25, 2022", "10:53 am", "No Comments", "347 total views". Gambar unggulan berjudul "Blog vs. Vlog" terlihat di screenshot, meskipun pemeriksaan gambar menandai 3 gambar tidak tersedia di halaman ini.
- /contact, URL akhir /contact-us/: tidak ada H1 di listing halaman. Heading atas adalah H2 SEEN "A dedicated social media to facilitate the higher education globally". Di bawahnya formulir kontak dengan field "Name", "Email", "Phone Number", "Subject", "Message" dan tombol "Send message" (tidak diisi). Atas juga menampilkan tautan berlabel "Call Us Today" dan "Mail Us Today", tanpa nomor telepon atau string email yang terlihat di atas.
- /careers (404): atas 404 yang sama seperti /pricing — H1 SEEN "Looks like you got lost!", "We couldn't find the page you were looking for.", breadcrumb "Home » Error 404: Page not found" dan "Return Home". Pemeriksaan gambar menandai 3 gambar tidak tersedia, termasuk area logo header, dan logo tampak sebagai persegi panjang kosong abu-abu di screenshot.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 1 di HTML mentah (tag `<iframe>` kosong — lihat §12). Gambar: 29 `<img>` di HTML mentah.
- Gerakan: keempat counter statistik beranimasi dari "0" saat dimuat (durasi tidak terukur). Tidak ada gerakan lain yang jelas diamati di screenshot diam; kolase hero tampak statis.
- Loading: pemeriksaan gambar beranda: 8 decoded saat pertama dimuat, 11 decoded + 1 pending setelah scroll pertama, 17 decoded di footer; setelah reload 9 decoded, 0 pending, 0 tidak tersedia. Tidak ada area kosong yang terlihat di beranda.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "Open Sans" + "Roboto" + "Roboto Slab" + "Helvetica Neue" (file CSS gabungan LiteSpeed memuat banyak font plugin; font utama situs: Open Sans/Roboto).
- Warna token: biru situs tidak terpetakan ke satu token hex dominan di file gabungan (file 5 MB berisi CSS semua plugin); putih #fff (×1024 di file gabungan).
- Elemen utama: header TIDAK punya aturan position di CSS (teramati keluar dari tampilan saat scroll); tombol avatar bundar kanan bawah tampak fixed (aturan CSS tidak teridentifikasi); breakpoint `@ridgelineplus (max-width:800px)` (×87), 544px (×75).

## §7 Animasi — ringkasan
- Animasi terukur (CSS + inline `<style>`): fadeIn 0.6s ease-out forwards (inline); bgMove 30s linear infinite (inline); spin 2s infinite linear; spin 3s infinite linear; blink 1.06s steps(1) infinite; pulse 6s ease infinite; fadein .6s (notifikasi).
- Transisi: tersering all linear .2s (×257), .3s all (×47), all .3s ease (×34), opacity .3s ease (×11).
- Keyframes: 90+ di file gabungan (sebagian besar spinner/loader plugin: loading-1 s.d. loading-50, spin, pulse, blink, slide-in, fadein, dsb.).
- Easing tersering: ease ×118; ease-in-out ×61; ease-out ×17.
- prefers-reduced-motion: ADA (3 penyebutan di CSS, incl. @ridgelineplus (prefers-reduced-motion:reduce) yang mematikan animasi dan @ridgelineplus (prefers-reduced-motion:no-preference) untuk smooth scroll).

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

## §9 Media
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 1 di HTML mentah (tag `<iframe>` kosong — lihat §12). Gambar: 29 `<img>` di HTML mentah.
- Area kosong: tidak ada area kosong yang terlihat di beranda. Logo header dan gambar footer "Get The App" tampak sebagai persegi panjang kosong abu-abu di screenshot /pricing dan /careers.

## §10 Testimoni
- Tidak ada testimoni yang ditampilkan; tidak ada nama testimoni. Nama "Nagaraju Muppa and Sikandar Ray" di dalam gambar mock-up ponsel adalah bagian dari postingan media sosial yang digambar, bukan testimoni — tidak dibangun sebagai nama testimoni.

## §11 Harga
- Tidak ada produk atau harga yang diamati; tidak ada harga £/$ di listing.
- Literal "USD" ×0 di HTML mentah.

## §12 Perbedaan dan catatan
- Raw vs browser — H1: mentah ×2, listing ×2 — konsisten; teks H1 pertama mentah memakai ejaan "In the United kIngdom" (k kecil + I besar) — build memakai teks SEEN "UNITED KINGDOM".
- Raw vs browser — H4: mentah ×9, listing ×4 (Portfolio, Activities, Network, Reputation) — 5 H4 mentah tambahan ada di template/bagian lain halaman; build mengikuti listing.
- Raw vs browser — iframe: mentah ×1 (tag `<iframe>` kosong, tanpa src), listing ×0 — build mengikuti listing (0 iframe).
- Raw vs browser — counter: "148" yang muncul di HTML mentah adalah data koordinat, bukan nilai counter; nilai counter (148+/2k/248+/496+) di-render JS — build memakai nilai listing; screenshot footer tampak menampilkan angka bulat 150+/3k/250+/500+ — nilai akhir persis tidak dapat ditetapkan dari screenshot saja.
- /about dibangun dari /about-us/, /blog dari /blog-or-vlog-which-ones-better-for-you/, /contact dari /contact-us/ (tujuan redirect masing-masing).
