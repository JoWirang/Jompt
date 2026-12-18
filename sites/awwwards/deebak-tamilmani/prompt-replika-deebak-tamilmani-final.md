# PROMPT FINAL — REPLIKA Cinder Press Collective

Bangun ulang website Cinder Press Collective (https://cinderpresscollective.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Cinder Press Collective

- URL: https://cinderpresscollective.example
- Jenis situs: portfolio arsitektur — layout split satu layar (kanvas point-cloud 3D + panel detail)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Cinder Press Collective
- URL: https://cinderpresscollective.example
- Jenis situs: portfolio arsitektur — layout split satu layar (kanvas point-cloud 3D + panel detail)
- Tanggal observasi: 26 Nov 2026 ~21:59–22:29 +03 (19:00–19:29 UTC); homepage di-reload sekali; kedelapan state proyek diverifikasi — observasi visual live desktop oleh Agot sendiri via browser
- Judul halaman: tidak tercatat jelas di laporan (situs Cinder Press Collective, portofolio arsitektur)

## §2. PETA SITUS

Homepage adalah layout split satu layar. Kelima path standar semuanya halaman "Not found" kustom yang sama. Contact dan About hanya ada sebagai panel Contact homepage dan accordion About, bukan halaman terpisah.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat — layout split satu layar |
| Dingbats 2.0 | /projects/dingbats-2-0 | Termuat (dibuka via "Explore ↗") |
| Pricing | /pricing | "Not found" (judul "Not found | Cinder Press Collective") |
| About | /about | "Not found" (template yang sama) |
| Blog | /blog | "Not found" (template yang sama) |
| Contact | /contact | "Not found" (template yang sama) |
| Careers | /careers | "Not found" (template yang sama) |

- Tidak ada redirect yang teramati (URL yang diminta tetap di address bar).
- Tidak ada banner cookie, iklan atau pop-up yang terlihat.
- Tidak ada badge atau tanda penghargaan Awwwards yang terlihat di halaman yang diamati.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Krem pucat / off-white | #F4EFE6 | Latar halaman dan panel kanan |
| Hitam | #111111 | Teks, kanvas 3D, garis header |
| Putih / abu-abu | #EDEDE8 | Point cloud proyek tidak aktif |
| Emas / oranye | #E8A33D | Proyek aktif yang dibingkai |

## §4. TIPOGRAFI

- Heading grotesque sans-serif tebal besar ("Hello", nama proyek, "Not here" di halaman 404); body dan label sans-serif regular kecil; angka penggaris kecil 01–08 di atas kanvas.
- Nama font tidak terverifikasi dari halaman; tidak ada kode hex warna yang ditampilkan — hex adalah perkiraan visual.

## §5. LAYOUT UMUM

- Layout split satu layar: kanvas point-cloud 3D hitam di kiri (sekitar 72% lebar) dan panel detail krem pucat di kanan (sekitar 28%); header dengan garis hitam tipis; tidak ada menu konvensional.
- Halaman 404: krem polos dengan heading "Not here" hitam yang sangat besar.
- Tidak ada video autoplay yang terlihat.

## §6. URUTAN SECTION PER HALAMAN

Homepage: header ("(d/dt)" kiri atas, "Contact" kanan atas, garis hitam tipis di bawah); kanvas hitam kiri (strip penggaris 01–08 di atas, heading besar nama proyek, point cloud delapan proyek — yang aktif emas/oranye dibingkai bracket sudut putih, "Scroll up/down or click to explore" kiri bawah, "00/08 seen" kanan bawah); panel kanan ("CV ↗" dan "Portfolio ↗" kanan atas, tujuh accordion tertutup: "About +", "Experience +", "Education +", "Featured +", "Research +", "Teaching +", "Skills +"; panel Contact saat header "Contact" diklik).
State pembuka "Hello": setelah klik "Back to Hello", heading besar "Hello", delapan point cloud terlihat, panel kanan menampilkan accordion.
Halaman proyek Dingbats 2.0: layout split yang sama, heading besar "Dingbats 2.0", intro dan diagram subdivisi, render elevasi jalan rumah modular hijau tiga lantai dengan tangga eksterior, "Close the project" kembali ke homepage.
Halaman "Not found" (kelima path): header "(d/dt)", heading "Not here", teks "This address does not lead anywhere in the space. The project may have moved, or the link has a typo.", tautan "Back to the space", footer "Cinder Press Collective".

## §7. PER SECTION

- About (diperluas; paragraf panjang diringkas di spesifikasi ini, bukan dikutip penuh): penulis merenungkan proyek-proyeknya selama bertahun-tahun — ada yang dibangun, ada yang hanya jadi ide — yang kini tinggal sebagai kesan, bentuk, momen dan percakapan, bukan gambar atau model yang presisi; ruang ini adalah upaya menahan proyek-proyek itu sebagaimana ia mengingatnya sekarang, disusun bukan berdasarkan skala, kronologi atau kelengkapan, melainkan berdasarkan kesan yang ditinggalkan.
- Daftar proyek (urutan slider): 01 Hues of Al'Ula — Residential · Private house · 2022 · sP+a; 02 A Street Within — Commercial · Workplace · 2023 · sP+a; 03 Olakh — Transportation · Airport terminal · 2023 · sP+a; 04 Atmos & Aura — Residential · Housing · Masterplan · 2018 - 2020 · architectureRED; 05 Club & Courts — Sports · Clubhouse · 2023 - 2024 · sP+a; 06 Cloud Forest — Cultural · Aviary · 2022 · sP+a; 07 Dingbats 2.0 — Residential · Multi-family housing · 2025 · Penn State; 08 Terraces — Residential · Staff & student housing · 2022 · sP+a.
- 01 Hues of Al'Ula: hunian pertanian di Cultural Oasis of Al'Ula, lanskap dengan 200.000 tahun aktivitas manusia. Caption: organisasi radial volume di sekitar courtyard dalam; zoning (ruang publik menghadap farm, ruang privat menghadap gunung); dinding mud-brick berlapis memberi warna fasad; sunshade dan wind tower mencetak cahaya dan bayangan bergantian; gambar ruang tamu bermotif warna oasis. Legenda: 01 Entrance, 02 Living room, 03 Dining room, 04 Kitchen, 05 Bedroom, 06 Bathroom, 07 Toilet, 08 Prayer room, 09 Sitting room, 10 Farm.
- 02 A Street Within: kantor untuk developer real estate di Ahmedabad, direncanakan seputar ide jalan. Plot 60 m × 12 m, terlalu sempit untuk courtyard, jadi dibuat jalan di dalam bangunan yang membawa cahaya dan udara ke seluruh lantai. Dengan Sudarshan Venkatraman dan Anushka Verma. Caption: plot dan jalan, grid structural bay, tiap bay diputar untuk bertemu jalan, dinding solid-block dengan bukaan, view lightwell dengan pohon dan jalan dari entrance dan tengah. Daftar floor-plan 38 item, dari 01 Entrance porch dan 02 Reception sampai 19 Courtyard, 20 Roof terrace dan 38 Street.
- 03 Olakh: "Olakh", kata Marathi untuk identitas, membayangkan ulang zona Pre-Embarkation Security Check (PESC) Terminal 2 Bandara Internasional Chhatrapati Shivaji Maharaj Mumbai sebagai galeri, urutan ruang yang dibentuk material, air dan cahaya. Dengan Ananya Parikh, Sudarshan Venkatraman, dan Anushka Verma. Caption: kolom existing dan proposed yang dibelah di tengah, kolom air menggantikan kolom existing, kolom merak dalam skala yang sama, "a peacock, a kinetic sculpture that moves with the wind", plus section terminal. Panel kanan menampilkan render interior terminal dengan kolom merak dan patung kinetik oranye/merah.
- 04 Atmos & Aura: proyek housing di Bangalore yang dibangun di atas satu ide, neighbourhood yang tidak berhenti di tanah. Site 5.6-acre yang diorganisir sebagai rangkaian ruang publik; gambar aerial blok residensial dan gambar site-plan; sebagian besar caption gambar mengulang "A view of the project, with the building blocks and the public spaces."
- 05 Club & Courts: pusat performa tinggi untuk kriket domestik di Chennai, dibangun bersama sports club. Caption mengulang "The clubhouse is a long, low building, its roof a series of folded plates."
- 06 Cloud Forest: aviary, hutan yang ditanam di bawah satu kanopi mesh yang kontinu. Idenya hutan di dalam awan, dengan seluruh struktur berupa mesh berbentuk awan. Pada tinggi 12 m batas strukturalnya adalah bentang 22.5 m, jadi footprint berbentuk L diletakkan pada grid 22.5 m. Kolom ditempatkan, ditipiskan dan diposisikan ulang pada grid itu, dan jaringan yang tersisa memberi tiga jenis modul kanopi, masing-masing dibentuk oleh mesh relaxation di Grasshopper. Caption mengulang "A view of the aviary, with the mesh canopy and the forest inside it." Point cloud yang dibingkai adalah bentuk kanopi mesh emas/oranye.
- 07 Dingbats 2.0: sistem housing modular untuk lot khas California, dirancang untuk kompetisi 2025 Small Lots, Big Impact. Tujuannya membangun lebih banyak rumah di lot kecil dengan memikirkan ulang dingbat, tipe apartemen yang umum di Los Angeles. Dengan Sudarshan Venkatraman dan Kunal Sharma. Caption kunci: lot lebar 50 ft. Setelah setback 15 ft depan dan belakang dan 4 ft di sisi, area yang bisa dibangun dibagi jadi tiga sub-parcel yang sama, satu rumah tiap parcel. Tiap sub-parcel mengambil grid 3 × 2 berisi enam modul 12 × 18 ft, ukuran yang bisa menampung kamar tidur, dapur, atau ruang tamu, sehingga tiap tipe unit dibangun dari potongan yang sama. Caption lain: shape grammar yang dimulai dari satu modul dan menambah modul satu per satu, memeriksa aturan, dan view lot dengan tiga rumah dan jalan.
- 08 Terraces: housing staf dan mahasiswa untuk Urban Excellence Centre di Telangana, India, dirancang sebagai bagian dari masterplan kampus yang lebih besar. Kalimat berikutnya hanya sebagian terbaca jelas, dimulai "At the edge of the 100-acre campus, the housing is organised as a series of terraces stepping down the valley, with a courtyard and a …". Caption mengulang view housing dengan teras yang menurun ke lembah.
- Research: "Embedding Intelligence in 3D Modeling Workflows (2026). Model in Rhino just by describing what you want to build, a thesis on natural language, code and the modelling workflows of architects" (tautan "Read the thesis"); "Graph-based Floor Plan Maker (2026), a generative floor plan tool built on a graph of rooms."
- Experience (tujuh item): 2025–26 Institute for Computational and Data Sciences, Research Assistant · Penn State; 2024–25 Stuckeman Center for Design Computing, Research Assistant · Penn State; 2021–24 Sameep Padora and Associates, Project Architect; 2018–20 architecture RED, Architect; 2021 Madras Talkies, Assistant Production Designer; 2016–17 Triple O Studio, Architectural Intern; 2016 DI Comics, Concept and Storyboard Artist Intern.
- Education: 2024–26 Pennsylvania State University — MSc Architecture (Design Computing), GPA 3.91; 2013–18 Thiagarajar College of Engineering — Bachelors in Architecture, GPA 7.18.
- Featured: Distinguished Master's Thesis Award — Penn State Arts & Architecture; Top student teams awarded funding, Nittany AI Challenge — Penn State News; Embedding Intelligence in 3D Modeling Workflows — Penn State ICDS, Rising Researchers; On Humanizing Fictional Worlds — SCI-Arc.
- Teaching: 2025 Pennsylvania State University — Felted Fibers; 2022 Academy of Architecture — Introduction to Parametric Design; 2022 Digital Futures Conference — Hyper Visual Compositions.
- Skills (rating titik dari 10): 3D Modeling — Rhino 3D 10, Grasshopper 3D 10, AutoCAD 9, SketchUp 9, Houdini 8, Blender 8, Maya 8, Revit 7; Programming — Python 8, JavaScript / TypeScript 7, React 6, Three.js 7, WebGL / WebGPU / Shaders 8, C# 6, HoloLens / Mixed Reality 7; Visualization — Corona 8, D5 Render 7, Enscape 9, KeyShot 9, Twinmotion 9, Unreal Engine 5 7; Presentation — Photoshop 9, Illustrator 7, InDesign 8, Figma 6, Lightroom 7.
- Contact (panel): ikon Instagram, GitHub dan LinkedIn di kanan atas, "+1 814 280 3815", "hello@cinderpresscollective.example", "CV (PDF)" dan "Portfolio (PDF)".

## §8. KOMPONEN & INTERAKSI

- Carousel proyek melingkar via wheel scroll (01→08 lalu kembali ke 01; scroll ke atas 01→08); setengah halaman scroll adalah langkah tunggal paling andal; scroll satu halaman penuh kadang bergerak dua langkah.
- Accordion single-open di panel kanan; panel Contact mengembang di tempat.
- Counter "seen" berubah hanya setelah membuka proyek via "Explore".
- Tautan CV/Portfolio PDF, LinkedIn/GitHub/Instagram, email/telepon, "Read the thesis", "Back to the space", dan tautan proyek ketujuh proyek lain — tidak diklik/dibuka.

## §9. ALUR

- Homepage "Hello" → scroll wheel / klik → proyek yang dibingkai berganti → "Explore ↗" → halaman proyek (hanya Dingbats 2.0 yang dibuka) → "Close the project" → homepage.
- Kelima path standar → halaman "Not here" yang sama → "Back to the space".

## §10. RESPONSIF

- Layout mobile/tablet tidak terverifikasi (desktop saja).
- Replika memakai layout responsif dasar.

## §11. YANG TIDAK ADA

- Tidak ada harga, mata uang, biaya, metode pembayaran atau tabel pricing di mana pun. Semua angka yang terlihat adalah tahun, dimensi, luas, GPA, rating skill dari 10, hitungan proyek (01–08, "00/08 seen" / "01/08 seen") dan nomor telepon.
- Tidak ada loader, carousel autoplay, video/audio autoplay, pop-up, atau banner cookie.

## §12. YANG BELUM PASTI

- Nama font dan kode hex warna persis tidak terverifikasi (perkiraan visual).
- Judul halaman homepage tidak tercatat jelas di laporan.
- Bagian bawah panel detail tiap proyek dibaca dari konten halaman, bukan dilihat secara visual; kalimat kedua intro Terraces hanya sebagian terbaca jelas.
- Beberapa gambar dilaporkan browser sebagai "loading or decoding failed" di beberapa view proyek (misalnya 3–5 gambar tidak tersedia di view Dingbats, Cloud Forest, Olakh dan Terraces), meskipun render dan diagram terlihat di screenshot.
- Kode status HTTP halaman "Not found" tidak ditampilkan; hanya judul "Not found" dan heading "Not here" yang teramati.
- Durasi loader dan transisi tidak tercatat.

Documented: 6 movement(s). Not observed: 15 movement(s).

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Kanvas point-cloud 3D bergeser/berputar sedikit antar screenshot | Page load | Bentuk partikel/wireframe proyek terlihat dan bergeser/berputar sedikit antar screenshot — di replika diganti panel berlabel statis | tidak tercatat | V |
| 2 | Carousel proyek via wheel scroll (01→08 melingkar) | Scroll | Wheel scroll menganimasikan carousel dari satu proyek yang dibingkai ke berikutnya; nomor slider, heading dan detail panel kanan berubah bersamaan — di replika wheel di atas kanvas + tombol prev/next mengganti proyek | tidak tercatat | V |
| 3 | Counter "seen" + tanda centang berubah setelah membuka proyek | Klik Explore | Counter "00/08 seen" berubah jadi "01/08 seen" setelah satu proyek dibuka via "Explore"; tanda "✓" muncul di samping proyek yang sudah dilihat | tidak tercatat | V |
| 4 | Accordion single-open (About, Experience, dst.) | Klik | Mengklik satu accordion membukanya dan menutup yang lain; "+" jadi "−" | tidak tercatat | V |
| 5 | Panel Contact mengembang di tempat | Klik | Mengklik "Contact" di header memperluas panel di tempat; tidak bernavigasi | tidak tercatat | V |
| 6 | "Explore ↗" ke halaman proyek; "Close the project" kembali | Klik | "Explore ↗" bernavigasi ke /projects/dingbats-2-0; "Close the project" kembali ke homepage | tidak tercatat | V |
| 7 | Tautan PDF CV dan Portfolio | Klik | Tautan CV dan Portfolio PDF tidak diklik/dibuka | tidak tercatat | B |
| 8 | Tautan LinkedIn / GitHub / Instagram | Klik | Tautan tidak diklik/dibuka | tidak tercatat | B |
| 9 | Tautan email dan telepon | Klik | Tautan email dan telepon tidak diklik/dibuka | tidak tercatat | B |
| 10 | "Read the thesis" | Klik | Tautan "Read the thesis" tidak diklik/dibuka | tidak tercatat | B |
| 11 | Tautan "Back to the space" di halaman 404 | Klik | Tautan tidak diklik/diuji | tidak tercatat | B |
| 12 | Tautan proyek ketujuh proyek lain / halaman /projects/* | Klik | Tautan proyek di daftar ringkasan untuk ketujuh proyek selain Dingbats 2.0 tidak diklik; ketujuh halaman /projects/* lainnya tidak dibuka | tidak tercatat | B |
| 13 | Bagian bawah panel detail tiap proyek | Scroll | Bagian bawah panel detail (gambar dan caption di bawah lipatan) dibaca dari konten halaman, bukan dilihat secara visual | tidak tercatat | B |
| 14 | Kalimat kedua intro Terraces selengkapnya | Scroll | Kalimat kedua intro Terraces hanya sebagian terbaca jelas | tidak tercatat | B |
| 15 | Tombol "About" di bawah panel detail proyek | Klik | Tombol tidak bisa diklik di sana (dilaporkan "covered"); baru bisa dipakai di state "Hello" | tidak tercatat | B |
| 16 | Efek hover | Hover | Efek hover tidak diverifikasi secara sistematis | tidak tercatat | B |
| 17 | Durasi transisi scroll | Scroll | Aksi scroll butuh beberapa detik untuk menetap (konsisten dengan transisi 3D yang lambat dan berat), tapi tidak ada durasi yang diukur | tidak tercatat | B |
| 18 | Animasi loader | Page load | TIDAK ADA teks loader, indikator progres atau persentase yang terlihat (load pertama: screenshot kosong krem pucat; setelah reload kanvas hitam muncul) | tidak tercatat | X |
| 19 | Carousel autoplay | Page load | TIDAK ADA auto-advance: menunggu 15 detik di slider 07 tidak menghasilkan advance otomatis | tidak tercatat | X |
| 20 | Video/audio autoplay | Page load | TIDAK ADA video autoplay atau audio yang terlihat | tidak tercatat | X |
| 21 | Pop-up / banner cookie | Page load | TIDAK ADA pop-up atau banner cookie yang terlihat | tidak tercatat | X |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 11 gerakan. Tidak ada: 4 gerakan.

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- **Sumber:** https://cinderpresscollective.example — diperiksa 27 Nov 2026. Homepage 9.958 byte (HTTP 200). CSS 1 file: `/assets/index-D-WeTtGt.css` — 1.042 karakter. File mentah hanya di `/tmp/deebak-tamilmani-cek`, dihapus setelah selesai.
- **Font:** Geist Pixel (woff2 `GeistPixel-Square.woff2`) + Lay Grotesk (woff `LayGrotesk-Semibold.woff`); root font-family `system-ui, -apple-system, Segoe UI, sans-serif`. H1: `<h1>` polos tanpa class.
- **Warna token:** #eeebe4 (background + color root — krem pucat).
- **Elemen utama:** kanvas WebGL/Three.js (`canvas { display: block }`); Lenis smooth scroll (`html.lenis.lenis-smooth { scroll-behavior: auto !important }`); scrollbar disembunyikan (`scrollbar-width: none; ::-webkit-scrollbar { width: 0; height: 0 }`); satu blok `<style>` inline di HTML hanya untuk `#seo-content` (visually hidden), tanpa transition/animation.
- **Durasi & easing:** TIDAK ADA — 0 transition, 0 animation, 0 keyframes di CSS maupun HTML. Semua gerakan (point-cloud 3D, carousel wheel, accordion, counter "seen") digerakkan JS/WebGL; durasi scroll Lenis di-set di JS bundle, bukan di CSS/HTML yang diperiksa.

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| (tidak ada) | tidak tercatat | — | Tidak ada nilai durasi/easing di CSS/HTML |

- **Layout & mobile:** `html, body, #root, .app` width/height 100%; `user-select: none` di seluruh halaman.
- **Yang BELUM TERAMATI:** semua durasi (tidak ada nilai durasi/easing di CSS/HTML); 0 elemen `<video>` di HTML mentah.
