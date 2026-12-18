# PROMPT FINAL — REPLIKA Sable Goods Two

Bangun ulang website Sable Goods Two agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Sable Goods Two

- URL: https://sablegoodstwo.example
- Jenis situs: Company profile / landing page — studio independen untuk immersive websites, ecommerce, apps & AI (Kyiv · Kharkiv, Ukraina)
- Tanggal observasi: 27 Nov 2026 (00:41–00:59 +03); homepage dibuka, di-reload sekali, dan di-scroll dari atas ke bawah; kelima path dibuka langsung di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Sable Goods Two
- URL: https://sablegoodstwo.example
- Jenis situs: Company profile / landing page studio
- Tanggal observasi: 27 Nov 2026 (00:41–00:59 +03), viewport desktop 1919×998
- Judul halaman: homepage "Sable Goods Two — Immersive Websites, Ecommerce, Apps & AI"; /about "About Sable Goods Two — Independent Design & Development Studio"; /contact "Start a Project — Contact Sable Goods Two"; /pricing, /blog, /careers "Page not found | Sable Goods Two"

## §2. PETA SITUS

Homepage + /about dan /contact yang termuat (keduanya redirect trailing slash). Tiga path 404 kustom yang identik.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat |
| About | /about → /about/ | Termuat (redirect trailing slash) |
| Contact | /contact → /contact/ | Termuat (redirect trailing slash) |
| Pricing | /pricing | 404 kustom gelap ("A little off course") |
| Blog | /blog | 404 kustom (identik dengan /pricing) |
| Careers | /careers | 404 kustom (identik dengan /pricing) |

- Tidak ada dialog cookie yang terlihat di titik mana pun.
- Tautan "Skip to what we do" ada di struktur halaman.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hijau-abu gelap, nyaris hitam | #1E2420 | Latar hero dan 404 |
| Krem hangat pucat / off-white | #F5EFE3 | Halaman kontak, closing CTA, section practice terang |
| Hijau sage / mint pucat | #A8C3A0 | Aksen (kata "hello", pill "Back to the beginning", angka "404", label kecil) |
| Sage-green redup | #7A8B74 | Teks isi di atas krem |
| Putih | #FFFFFF | Huruf di atas citra gelap |
| Merah cerah | #E30613 | Frame showreel Coca-Cola |
| Metalik teal / perak / tembaga | #4A8A8A / #C0C0C0 / #B87333 | Grafik pita/crescent besar |

## §4. TIPOGRAFI

- Heading sans-serif geometris sangat besar, rapat, tebal (beberapa baris, campuran case, sebagian kata berwarna aksen sage); label kecil uppercase berjarak; teks isi sans-serif berat reguler; tombol pill dengan panah; wordmark header dalam kapital berjarak.
- Nama font dan kode hex persis tidak terverifikasi; hex adalah perkiraan visual.

## §5. LAYOUT UMUM

- Hero full-screen; margin lebar yang lega; heading kiri yang sangat besar; label eyebrow uppercase kecil dengan penanda section bernomor (03–06); showreel pinned full-bleed; daftar vertikal kartu proyek; accordion bernomor untuk layanan; baris proses empat langkah; CTA/footer dua bagian.
- Header persisten: transparan di atas hero gelap, kemudian tampil gelap-di-atas-krem di atas section terang.

## §6. URUTAN SECTION PER HALAMAN

Homepage: header ("Sable Goods Two" + mark segitiga kiri atas; nav "Work", "Solutions", "About", tombol pill-outline "Contact") → hero (eyebrow "From complexity to a clear path"; H1 "Make the digital feel extraordinary"; sub-line "Immersive websites, ecommerce, apps and AI." / "Designed and built by one independent studio."; tombol "Explore the experience"; teks status kiri bawah "Independent studio — 3D, ecommerce & AI" dan "Scroll to explore") → band "03 / NEW PERSPECTIVES" (H2 "Built to explore Ready to use"; sub-line "From the first impression to the everyday interaction."; tautan "Explore the work") → Showreel (teks outline raksasa "SHOWREEL" dengan "O" diganti segitiga play; tombol "Play reel ▷" / "Play studio reel"; kontrol "Pause reel" kiri bawah; tautan "Explore the work") → "04 / SELECTED WORK" (H2 "The thinking in practice"; eyebrow "IMAGINATION, PUT TO WORK"; sub-line "A CLOSER LOOK"; tautan "All projects"; 7 kartu proyek) → "05 / THE PRACTICE" (eyebrow "THINKING + MAKING"; H2 "Useful by design"; accordion 3 item; H3 "From first idea to the details"; 4 langkah proses) → "06 / YOUR NEXT CHAPTER" (H2 "Your next idea starts here"; tautan "Let's make something" dan "hello@sablegoodstwo.example"; robot Sable Goods Two; tombol "Say hello" dan "Pause robot motion") → footer ("Sable Goods Two / INDEPENDENT STUDIO"; H2 "Independent thinking Connected execution"; "Immersive web, commerce, apps & AI."; "Working across US time zones."; nav footer "EXPLORE" (Work / Solutions / About / Contact); "SAY HELLO" dengan "hello@sablegoodstwo.example"; "Kyiv · Kharkiv"; "Working with teams worldwide."; "© 2026 Sable Goods Two"; "DESIGN + ENGINEERING"; tautan "Back to top").
/about: hero (lanskap berbatu berkabut gelap, crescent berlapis metalik besar di kanan, H1 putih "Different minds One direction" kiri bawah, "ABOUT THE STUDIO", "DESIGN × ENGINEERING × GROWTH", sub-line "An independent studio for immersive websites, ecommerce, digital products and AI.", tautan "Meet the people") → "Meet the minds" (CEO & Founder "Bohdan Kononenko"; selector tim "THE TEAM 01 / 15", kontrol Previous/Next menyebut Roman dan Olena) → "Imagination meets implementation" ("THE WAY WE THINK", "03 / 04") → "From ambition to something real" (3 langkah) → "Different skills Shared purpose" (3 disiplin) → "Technology, with purpose" (carousel toolkit "AI & AGENTS", "01 / 08") → footer yang sama dengan homepage.
/contact: eyebrow "Sable Goods Two / YOUR NEXT CONNECTION"; H1 "Good things start with hello" ("hello" sage-green redup, sisanya nyaris hitam); intro; "hello@sablegoodstwo.example" + tombol "Copy email" dan "DIRECT TO THE TEAM"; telepon "+38 (096) 090 02 57" dan "+38 (093) 090 02 57"; grafik pita/loop metalik besar di kanan ("Different perspectives." / "A new connection.") → "01 / A PLACE TO BEGIN", H2 "A little context A better start", brief-builder (tombol topik + field + tombol "Compose an email" dan "Copy message" + catatan "Opens your email app with your brief. Nothing is sent until you send the email.") → H2 "Based in Ukraine Working worldwide" ("Kyiv · Kharkiv", "Working across US time zones.") → "Prefer to explore first?" (tautan "Explore the work" dan "Meet the studio") → footer yang sama.
/pricing, /blog, /careers: halaman 404 kustom gelap yang identik — "404 / UNMAPPED TERRITORY", "CONNECTION WORTH FINDING", "404" hijau pucat raksasa dengan "0" berupa cincin metalik yang berputar, "SIGNAL / NOT FOUND", H1 "A little off course", "This page has drifted out of reach." / "Let's take you somewhere good.", tautan "Back to the beginning" (tombol pill hijau pucat) dan "Or explore our work", plus "A wrong turn. A new perspective.", "Pause motion" dan "Need a hand?".

## §7. PER SECTION

- Hero: scene fotografis gelap full-screen — lanskap berbatu berkabut di senja/fajar dengan jejak cahaya — dengan bentuk crescent/pita metalik besar berlapis yang mengkilap di kanan dalam nuansa teal, perak dan tembaga (panel berlabel + bentuk CSS di replika). Eyebrow "From complexity to a clear path". H1 "Make the digital feel extraordinary". Sub-line "Immersive websites, ecommerce, apps and AI." / "Designed and built by one independent studio." Tombol "Explore the experience". Teks status kiri bawah "Independent studio — 3D, ecommerce & AI" dan "Scroll to explore".
- Band "03 / NEW PERSPECTIVES": H2 "Built to explore Ready to use"; sub-line "From the first impression to the everyday interaction."; tautan "Explore the work".
- Showreel: area video pinned full-width dengan teks outline raksasa "SHOWREEL" ("O" diganti segitiga play) di atas frame video yang berganti; tombol "Play reel ▷" / "Play studio reel"; kontrol "Pause reel" di kiri bawah; tautan "Explore the work". Frame yang benar-benar terlihat saat scroll: (a) tangan memegang gelas anggur berlatar matahari terbenam, (b) tiga mockup ponsel di latar merah cerah Coca-Cola. Di replika frame video diganti panel berlabel + animasi CSS, BUKAN tag video.
- Selected work — "04 / SELECTED WORK", H2 "The thinking in practice", eyebrow "IMAGINATION, PUT TO WORK", sub-line "A CLOSER LOOK", intro diringkas (mengundang pembaca ke dalam showroom, storefront dan aplikasi; proyek terpilih dan konsep studio independen). Tautan "All projects". Tujuh kartu proyek, berurutan:
  01 / 3D DIGITAL SHOWROOM — "Independent concept" — "Tesla" — "An independent 3D showroom for Model 3"
  02 / INTERACTIVE CAMPAIGN — "Independent concept" — "Coca-Cola" — "An interactive holiday story and invitation builder"
  03 / AI & SEARCH PLATFORM — "Website & product design" — "Peleus" — "An AI product story and SEO workspace"
  04 / FINANCIAL SERVICES WEBSITE — "Portfolio edition" — "Vela Group" — "A dimensional identity for a financial-services concept"
  05 / BEAUTY ECOMMERCE — "Storefront preview" — "tonKAton" — "Product discovery for beauty professionals"
  06 / CRYPTO EXCHANGE WEBSITE — "Live website" — "MW Exchange" — "A service interface built around the exchange"
  07 / FINE WINE ECOMMERCE — "Live website" — "Tour de Wine" — "A specialist wine store in English and French"
- Practice — "05 / THE PRACTICE", eyebrow "THINKING + MAKING", H2 "Useful by design", baris "From a brand's first impression" / "to the product people use every day." / "DESIGNED AND BUILT BY ONE TEAM." Tiga item accordion bernomor: "01 AI & automation" (DIPERLUAS; item "Connected workflows", "AI assistants", "Human review", tautan "Explore AI & automation", dan baris "FROM INPUT TO ACTION" / "Connected tools. A human in the loop."), "02 Digital experiences" (tertutup — isinya tidak dibaca, jangan dikarang), "03 Connected commerce" (tertutup — isinya tidak dibaca, jangan dikarang). Di bawahnya, H3 "From first idea to the details" dengan empat langkah: "01 / DISCOVER — Understand the work", "02 / MAKE — Build a focused prototype", "03 / REFINE — Test it with your team", "04 / EVOLVE — Launch, learn, improve".
- Closing CTA — "06 / YOUR NEXT CHAPTER", H2 "Your next idea starts here", intro diringkas (pengalaman brand, toko yang lebih baik, aplikasi atau alur kerja AI; mengundang pembaca menyampaikan apa yang ingin dibangun). Tautan "Let's make something" dan "hello@sablegoodstwo.example". Karakter robot ("Sable Goods Two robot", alt gambar "Our Sable Goods Two robot waving hello") ditampilkan di latar krem pucat (panel berlabel di replika), dengan tombol "Say hello" dan "Pause robot motion".
- /about (hanya hero yang terverifikasi secara visual; section di bawahnya hanya dari struktur halaman — lihat §12): "Meet the minds" (CEO & Founder "Bohdan Kononenko"; selector tim "THE TEAM 01 / 15", kontrol Previous/Next menyebut Roman dan Olena); "Imagination meets implementation" ("THE WAY WE THINK", "03 / 04"); "From ambition to something real" (langkah "01 Understand the ambition", "02 Design through the details", "03 Build for real use"); "Different skills Shared purpose" (disiplin "01 Think it through" diperluas, "02 Make it feel right", "03 Build it to work"); "Technology, with purpose" (carousel toolkit "AI & AGENTS", "01 / 08", item: OpenAI, Anthropic, Node.js, Medusa, Payload, Three.js, GSAP, Blender; "Scroll or drag to explore").
- /contact: brief-builder dengan tombol topik ("AI & automation", "Digital experience", "Commerce", "Apps & products", "Growth", "Search & visibility", "Something new" — yang terakhir ditampilkan dalam keadaan ditekan) dan field "02 Your name", "Your email", "03 What are you planning?", dengan tombol "Compose an email" dan "Copy message" dan catatan "Opens your email app with your brief. Nothing is sent until you send the email." Brief-builder tidak diisi dan perilaku "Compose an email" / "Copy message" tidak diuji.
- Harga: TIDAK ADA. Tidak ada harga, jumlah mata uang, tarif, biaya paket atau fee yang terlihat di homepage, /about, /contact, atau ketiga halaman 404. Satu-satunya penyebutan terkait uang adalah brief-builder kontak yang mengundang pengunjung menyebutkan "any timing or budget you have in mind" — tidak ada angka yang diberikan. Satu-satunya angka yang terlihat adalah counter section/proyek/langkah (01–07, 03–06, tim 01/15, teknologi 01/08) dan dua nomor telepon Ukraina di /contact.

## §8. KOMPONEN & INTERAKSI

- Loader terlihat saat load pertama homepage (layar gelap dengan mark Sable Goods Two dan persentase yang naik — "07%" tertangkap di screenshot pertama); durasi totalnya tidak ditiming. Setelah satu reload, hero tampil sudah dimuat.
- Showreel adalah video autoplay: frame-nya berubah antar scroll (frame matahari terbenam gelas anggur, lalu frame ponsel merah Coca-Cola) tanpa klik apa pun; ia punya kontrol "Play reel ▷" dan "Pause reel". Section showreel pinned saat scrolling.
- Robot CTA penutup punya kontrol "Pause robot motion" dan "Say hello", mengindikasikan gerakan animasi, tapi tidak ada animasi robot yang ditiming.
- Cincin "0" di 404 dan pita kontak disajikan sebagai grafik 3D/gerakan dengan kontrol "Pause motion", tapi tidak ada durasi gerakan yang ditiming.
- Reveal/pinning yang dipicu scroll tampak dari showreel yang tetap fixed saat scrolling, tapi tidak ada durasi animasi yang ditiming.
- Header transparan di atas hero gelap, kemudian tampil gelap-di-atas-krem di atas section terang.
- Tidak ada carousel yang dimajukan dengan tangan dan tidak ada timing carousel autoplay yang diukur.

## §9. ALUR

- Tidak ada form yang dikirim. Brief-builder kontak tidak diisi; perilaku "Compose an email" / "Copy message" tidak diuji. Tidak ada alur lain.

## §10. RESPONSIF

- Hanya viewport desktop 1919×998 yang teramati. Tampilan mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada harga, jumlah mata uang, tarif, biaya paket atau fee di mana pun.
- Tidak ada dialog cookie.
- Tidak ada halaman /pricing, /blog atau /careers yang termuat (semuanya 404 kustom).
- Tidak ada alur harga, ketersediaan, form terkirim atau checkout di halaman ini.

## §12. YANG BELUM PASTI

- Tidak ada tautan homepage, about atau kontak yang diklik (termasuk Work, Solutions, All projects, tautan proyek individual, "Explore the work", "Let's make something", "Meet the people", tautan footer dan "Back to top"), jadi tujuan tautan itu, halaman Work/Solutions, dan halaman proyek individual tidak dicek.
- Paragraf yang lebih panjang diringkas dari teks halaman yang terpotong, bukan dibaca penuh.
- Gambar kartu proyek individual dan layout/warna persis daftar selected-work, accordion practice dan latar footer homepage tidak tercatat jelas di screenshot yang tersimpan.
- Halaman About tidak di-scroll di bawah hero-nya, jadi carousel tim, proses, disiplin dan section teknologi dilaporkan dari struktur halaman saja, bukan dari inspeksi visual — replika menandainya sebagai belum terverifikasi secara visual.
- Brief-builder kontak tidak diisi dan perilaku "Compose an email" / "Copy message"-nya tidak diuji.
- Persentase loader setelah reload, dan semua durasi gerakan, tidak ditiming.
- Isi accordion "02 Digital experiences" dan "03 Connected commerce" tidak dibaca — jangan dikarang.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loader dengan persentase naik ("07%" tertangkap) | Page load | Layar gelap dengan mark Sable Goods Two dan persentase yang naik saat load pertama; setelah reload hero tampil sudah dimuat — di replika loader tampil dengan counter naik | 1.45s ease-in-out infinite (loading-indicator-track / route-loading-letter) | V |
| 2 | Showreel autoplay (frame berganti antar scroll) | Page load | Frame berubah antar scroll tanpa klik (gelas anggur matahari terbenam, lalu ponsel merah Coca-Cola) — di replika frame berganti dengan animasi CSS di panel berlabel | muted + loop + playsInline terverifikasi di HTML mentah; atribut autoplay tidak ada di markup | V |
| 3 | Showreel pinned saat scroll | Scroll | Section showreel tetap fixed saat scrolling — di replika section pinned | tidak tercatat | V |
| 4 | Header transparan menjadi gelap-di-atas-krem saat scroll | Scroll | Header transparan di atas hero gelap, kemudian tampil gelap-di-atas-krem di atas section terang — di replika header berubah saat scroll | 300ms (transition-duration header-ink) | V |
| 5 | Reveal section saat scroll | Scroll | Reveal/pinning yang dipicu scroll tampak dari showreel yang tetap fixed saat scrolling — di replika section muncul saat masuk viewport | 850ms (opacity) / 1.1s cubic-bezier(.16,1,.3,1) (transform, data-reveal) | V |
| 6 | Animasi robot CTA penutup | Page load | Robot punya kontrol "Pause robot motion" dan "Say hello", mengindikasikan gerakan animasi, tapi tidak ada animasi robot yang ditiming — di replika robot melambai dengan animasi CSS yang bisa dijeda | tidak tercatat | B |
| 7 | Cincin "0" di 404 berputar | Page load | "0" berupa cincin metalik yang berputar, dengan kontrol "Pause motion"; tidak ada durasi yang ditiming | tidak tercatat | B |
| 8 | Pita metalik kontak (grafik 3D/gerakan) | Page load | Pita/loop metalik besar disajikan sebagai grafik 3D/gerakan dengan kontrol "Pause motion"; tidak ada durasi yang ditiming | tidak tercatat | B |
| 9 | Accordion Practice (klik buka/tutup) | Klik | Hanya "01 AI & automation" yang diperluas; accordion tidak dioperasikan saat observasi | tidak tercatat | B |
| 10 | Carousel tim About ("THE TEAM 01 / 15") | Klik | Carousel tidak dimajukan; section di bawah hero About tidak terverifikasi secara visual | tidak tercatat | B |
| 11 | Carousel toolkit ("AI & AGENTS", "01 / 08") | Scroll / drag | Carousel tidak dimajukan; section tidak terverifikasi secara visual | tidak tercatat | B |
| 12 | Tombol "Pause reel" | Klik | Tombol tidak dioperasikan | tidak tercatat | B |
| 13 | Tombol "Say hello" (robot) | Klik | Tombol tidak dioperasikan | tidak tercatat | B |
| 14 | Tombol "Compose an email" / "Copy message" | Klik | Perilaku tidak diuji; brief-builder tidak diisi | tidak tercatat | B |
| 15 | Tautan "Back to top" | Klik | Tautan tidak diklik | tidak tercatat | B |
| 16 | Video autoplay di hero | Page load | TIDAK ADA video autoplay di hero — hero adalah scene fotografis diam | tidak tercatat | X |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 10 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://sablegoodstwo.example — dicek terminal 27 Nov 2026, homepage 54.311 byte, CSS 4 file, total 116.040 karakter (+ 2 blok <style> inline 6.317 karakter).
- Font: Geist (var --brand-font: "Geist", "Helvetica Neue", Arial, sans-serif); file woff2 /fonts/geist/Geist-Variable.woff2.
- Warna token: --brand-dark #111918, --brand-paper #f3f1ec, --brand-sage #c7d6a8, --brand-olive #65705f, --brand-brass #b9a487, --brand-ink #232624, --brand-surface #e8e5df, footer #020303.
- Prompt box / elemen utama: tidak ada form prompt; elemen utama: H1 #hero-title (.scene-copy--hero), loading indicator, page-transition plasma.
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber (CSS/HTML) |
|---|---|---|---|
| Loader | 1.45s ease-in-out infinite | ease-in-out | .loading-indicator>i:after (loading-indicator-track); .route-loading__word>span, .route-loading__track>i, loading-state-DWkzTpBu.css / page-transition-Ci_bw6lq.css |
| Sinyal transisi halaman | 1.2s ease-in-out infinite alternate | ease-in-out | .page-transition__signal (route-signal) |
| Orbit plasma transisi | 12s / 5s linear infinite (+ flow 3s ease-in-out infinite alternate) | linear | .page-transition__plasma>i (route-plasma-orbit) |
| Header (ink) | 300ms | — | [data-header-animate] [data-header-ink] transition-duration, experience-rAsxZTb4.css |
| Reveal section | 850ms (opacity) / 1.1s (transform) | cubic-bezier(.16,1,.3,1) | [data-reveal].reveal-ready, experience-rAsxZTb4.css |
| Transisi umum | 300ms (transform) / 500ms (opacity) / 250–350ms (color/background) | — | transition umum, experience-rAsxZTb4.css |
- Layout & mobile: H1 .scene-copy--hero h1 clamp(56px,5.25vw,90px) desktop; mobile (<=760px) clamp(28px,9.2vw,60px); gutter --brand-gutter clamp(20px,7vw,100px); breakpoint width<=760 (20×), <=1100, <=360; radius tersering 50% (8×), 30px (6×), 20px; prefers-reduced-motion ada (17 aturan).
- Yang BELUM TERAMATI: animasi robot (tidak ada keyframe robot di CSS); cincin "0" 404 (route-plasma-orbit adalah efek transisi halaman, bukan cincin 404); pita metalik kontak; accordion Practice; carousel tim/toolkit; durasi total tampil loader. Video: 2 <video> di HTML mentah — #studio-reel (muted loop playsinline, TANPA atribut autoplay) dan satu video dengan controls; hero tetap foto diam (tidak ada video di hero).

