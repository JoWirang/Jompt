# PROMPT FINAL — REPLIKA Lexicon Press Digital

Bangun ulang website Lexicon Press Digital agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Lexicon Press Digital

- URL: https://lexiconpressdigital.example
- Jenis situs: Company profile / akademi pelatihan — pendidikan kopi kelas dunia (Singapura)
- Tanggal observasi: 27 Nov 2026 (01:22–01:25 +03); homepage dibuka, di-reload sekali, lalu di-scroll dari atas ke bawah bertahap; kelima path dibuka langsung di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Lexicon Press Digital
- URL: https://lexiconpressdigital.example
- Jenis situs: Company profile / akademi pelatihan — kursus kopi (SCA) dan pendanaan SkillsFuture
- Tanggal observasi: 27 Nov 2026 (01:22–01:25 +03), viewport desktop 1919×998
- Judul halaman: homepage (judul tidak tercatat terpisah); kelima path berjudul tab browser "Not Found"

## §2. PETA SITUS

Homepage + kelima path 404 kustom yang identik.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat |
| Pricing | /pricing | 404 kustom ("This Shot Didn't Pull Right") |
| About | /about | 404 kustom (identik dengan /pricing) |
| Blog | /blog | 404 kustom (identik dengan /pricing) |
| Contact | /contact | 404 kustom (identik dengan /pricing) |
| Careers | /careers | 404 kustom (identik dengan /pricing) |

- Dialog cookie dibiarkan tidak disentuh sepanjang waktu — ia tetap di tengah layar di setiap tampilan dan menutupi sebagian tengah beberapa section.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Coklat gelap | #3B2A1E | Header, hero, halaman 404, bottom bar |
| Kuning keemasan | #F2C230 | Kartu, band stats, footer, tombol |
| Kuning pucat / krem | #FBF3D5 | Section funding, Why Lexicon Press Digital, reviews |
| Putih | #FFFFFF | Teks body di latar gelap, dialog cookie, satu tombol |
| Hitam | #111111 | Teks di atas kuning |

## §4. TIPOGRAFI

- Display type sangat besar, tebal, condensed, gaya serif sedikit distressed untuk headline utama berwarna kuning di latar gelap atau hitam di kuning; sans-serif uppercase kecil untuk eyebrow dan nav; sans-serif polos untuk body copy dan tombol.
- Nama font dan kode hex persis tidak terverifikasi; hex adalah perkiraan visual.

## §5. LAYOUT UMUM

- Layout lebar penuh, margin samping besar (sekitar 25 px), panel dan kartu sudut membulat, grid kursus empat kolom, grid journey tiga kolom, dan scroll kolom tunggal panjang dengan section bertumpuk/pinned.

## §6. URUTAN SECTION PER HALAMAN

Homepage: top bar → header sticky → hero → journey ("Where Does Your Lexicon Press Digital Journey Begin?" + 3 kartu kuning) → stats strip (band kuning miring/diagonal berulang) → courses ("Your Coffee Career, Curated." + 4 kartu) → funding / SCTP ("Up to 95% Funding") → Why Lexicon Press Digital ("A way that's 100% Better. But why Lexicon Press Digital?" + 3 kartu bertumpuk) → reviews ("100% Reviews Straight from the Community" + carousel "1 / 40") → footer (kuning terang + newsletter + kolom tautan + alamat + "Follow Us" + band ilustrasi lanskap + bottom bar coklat gelap).
/pricing, /about, /blog, /contact, /careers: halaman 404 kustom yang sama dengan latar coklat gelap — heading kuning besar "This Shot Didn't Pull Right" + teks (diringkas) + tombol "RETURN TO HOMEPAGE" (kuning) dan "CONTACT US" (putih) + section "Where Does Your Lexicon Press Digital Journey Begin?" / Yourself / Your Team / The World yang sama + footer standar. Nav header 404 hanya menampilkan "COURSES", "CORPORATE", "COMMUNITY", "ABOUT" (tanpa "PROGRAMMES" seperti di homepage).

## §7. PER SECTION

- Top bar (strip coklat gelap, teks putih): "Up to 70% SkillsFuture funding for selected courses. Over 20,000 students trained in the past 15 years."
- Header (coklat gelap, sticky): wordmark kuning "Lexicon Press Digital" di kiri; nav kanan "COURSES", "PROGRAMMES", "CORPORATE", "COMMUNITY", "ABOUT". Tidak ada tombol search, cart atau sign-in yang terlihat di header.
- Hero (latar coklat gelap-abu; saat load pertama tampil kosong/gelap dengan hanya bentuk kuning kecil di kiri bawah; setelah reload teks terlihat): eyebrow "WORLD-CLASS COFFEE EDUCATION", headline kuning besar sangat besar "Lexicon Press Digital Coffee. Lexicon Press Digital World." Tidak ada foto hero atau video yang terlihat bermain; tidak ada tombol hero yang terlihat di atas lipatan.
- Journey (panel coklat gelap, sudut membulat): heading "Where Does Your Lexicon Press Digital Journey Begin?" diikuti tiga kartu kuning terang tinggi berjudul "Yourself", "Your Team" dan "The World". Di screenshot kartu-kartu itu kosong kuning — tidak ada paragraf deskriptif, gambar atau tombol yang terlihat di dalamnya, dan data halaman juga tidak memberi body copy untuknya; replika menampilkan kartu kosong berlabel dengan catatan tidak ada body copy yang terlihat.
- Stats strip (band kuning miring/diagonal, berulang): "20,000+ Students", "2,200+ Classes", "15 Years", "337 Scholarships Funded" — empat angka yang sama berulang sepanjang band.
- Courses: heading "Your Coffee Career, Curated.", tombol "VIEW ALL COURSES". Empat kartu sejajar, masing-masing dengan placeholder kuning tempat foto seharusnya (gambar masih dilaporkan loading/pending di setiap tampilan — panel berlabel di replika), durasi, harga "From $…" dan "EXPLORE NOW": "SCA Roasting Intermediate", "21 Hours", "From $967.76"; "SCA Sensory Skills Professional", "21 Hours", "From $1,935.84"; "SCA Barista & Brew Bundle", "24 Hours", "From $1,197.75"; "SCA Foundation Series", "5 Days", "From $1,955.89", "*Funding Available".
- Funding / SCTP (latar kuning pucat): "Up to 95% Funding", "Pursue a career in F&B with SkillsFuture Career Transition Programme", tombol "BOOK A COURSE PREVIEW". Paragraf pendukung (diringkas) mendeskripsikan 185+ jam kelas industri oleh pelatih tersertifikasi, 6 bulan penempatan kerja dan pelatihan di tempat kerja, dengan spesialisasi mixology, specialty coffee atau specialty tea. Gambar besar di kanan tetap placeholder kuning kosong di screenshot — panel berlabel di replika.
- Why Lexicon Press Digital (kuning pucat): heading "A way that's 100% Better. But why Lexicon Press Digital?" Tiga kartu besar bertumpuk, terlihat miring/berotasi saat halaman di-scroll: 1. "The Gold Standard in Global Certification" / "YOUR PASSPORT TO THE COFFEE WORLD." — diringkas: kursus bersertifikat SCA, digambarkan sebagai standar emas global yang diakui café-café top di seluruh dunia. Tidak ada tombol yang terlihat di kartu ini. 2. "World-Class Training, Made Accessible" / "ELITE TRAINING WITHOUT THE ELITE PRICE TAG." — diringkas: memaksimalkan SkillsFuture dan pendanaan pemerintah untuk individu dan perusahaan. Tombol "FUNDING INFO". 3. "Mentorship from Industry Titans" / "LEARN FROM THE BEST IN THE BUSINESS." — diringkas: Authorised SCA Trainers yang merupakan veteran industri dan finalis kompetisi. Tombol "MEET OUR TRAINERS".
- Reviews (kuning pucat): heading "100% Reviews Straight from the Community", counter carousel "1 / 40", panah kiri/kanan, dan kartu bintang 5. Sepuluh reviewer berbeda muncul, berulang dalam loop: Alvi Gan, EightBitRockz, Keck Teng Hong Benjamin, Tina Tan, H Y, Phay Yeo, Kenneth T, Nicole, Swathi Ramalingam dan Eyu Zang — sebagian besar berlabel "Lexicon Press Digital Student", beberapa "Lexicon Press Digital Student, WSQ Provide Specialty Coffee Service". Review (diringkas, bukan dikutip) memuji trainer yang berpengetahuan, sabar dan bersemangat, keseimbangan teori dan praktik yang baik, ruang kelas/peralatan yang bersih, dan klaim SkillsFuture; trainer yang disebut: Rachel & Sunny, Jimmy dan Ros, Oscar & Dhinesh, Dhinesh, Shirley & Oscar, dan Sonny dan Oscar.
- Footer (kuning terang, lalu bottom bar coklat gelap): heading newsletter "Get latest courses and coffee stories.", field email "Your email" dan tombol gelap "SUBSCRIBE", dengan catatan (diringkas) bahwa mengirim berarti setuju menerima materi pemasaran dari Lexicon Press Digital, dengan tautan "Privacy Policy". Kolom tautan: "Courses", "Workshops", "Programmes", "Corporate Training", "Student Login", "Take the Quiz", "About Us", "Our Impact", "Our Trainers", "Privacy Policy", "Terms & Conditions", "PDPA Notice", "GDPR Policy", "Contact Us", "FAQ". Alamat: "151 Lorong Chuan, #05-06, Lift Lobby E New Tech Park, Singapore 556741". "Follow Us" dengan ikon Facebook, LinkedIn dan Instagram. Band ilustrasi lanskap lebar di atas bottom bar tetap kuning kosong di screenshot (gambarnya dilaporkan masih loading — panel berlabel di replika). Bottom bar: "© 2026 Lexicon Press Digital. All rights reserved.", "Privacy Policy", "Terms & Conditions", "Website by Q Agency".
- Harga: ditemukan, hanya di homepage: harga "From" kursus "$967.76", "$1,935.84", "$1,197.75" dan "$1,955.89" (simbol mata uang "$" sebagaimana ditampilkan; tidak ada kode mata uang yang dinyatakan di halaman — replika menulis sebagaimana terlihat tanpa menambahkan kode mata uang). Angka pendanaan: "Up to 70% SkillsFuture funding" (top bar), "Up to 95% Funding" (section SCTP). Tidak ada harga lain, dan tidak ada harga sama sekali di kelima halaman 404.

## §8. KOMPONEN & INTERAKSI

- Tidak ada loader yang terlihat.
- Tidak ada video autoplay yang terlihat bermain — hero menampilkan latar gelap statis.
- Kartu "Why Lexicon Press Digital" terlihat miring/berotasi dan bertumpuk saat halaman di-scroll (animasi scroll pinned yang teramati di beberapa posisi scroll berurutan).
- Band stats adalah strip miring berulang, tapi apakah ia bergerak sendiri tidak terverifikasi.
- Section reviews adalah carousel ("1 / 40", dengan panah), tapi autoplay maju sendiri tidak teramati.
- Banyak foto tidak pernah muncul: gambar kartu kursus, gambar SCTP dan ilustrasi lanskap footer tetap placeholder kuning kosong, dilaporkan masih loading/pending di screenshot.
- Dialog cookie dibiarkan tidak disentuh, jadi apa pun yang mungkin tertutup di tengah section (terutama area gambar SCTP) tidak terlihat.
- Durasi: tidak tercatat — tidak ada yang ditiming.

## §9. ALUR

- Tidak ada form yang diisi atau dikirim, termasuk form subscribe newsletter. Tidak ada alur lain.

## §10. RESPONSIF

- Hanya viewport desktop 1919×998 yang teramati. Tampilan mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada halaman /pricing, /about, /blog, /contact atau /careers yang termuat (kelimanya 404).
- Tidak ada foto yang termuat di kartu kursus, gambar SCTP atau ilustrasi lanskap footer (placeholder kuning kosong — panel berlabel di replika).
- Tidak ada body copy di kartu journey "Yourself" / "Your Team" / "The World" (kartu kosong kuning).
- Tidak ada tombol hero yang terlihat di atas lipatan.
- Tidak ada loader atau video autoplay di build.
- Tidak ada alur form terkirim atau checkout di halaman ini.

## §12. YANG BELUM PASTI

- Tidak ada tautan yang diklik (nav, kursus, pendanaan, trainer, footer, sosial, tautan "RETURN TO HOMEPAGE" atau "CONTACT US" tidak diikuti), jadi tidak ada tujuan tautan yang diperiksa dan tidak ada ejaan alternatif kelima path (mis. /about-us, /contact-us) yang dicoba.
- Tidak ada halaman kursus, pendanaan atau trainer yang dibuka; panah carousel review tidak diklik dan hanya beberapa kartu review pertama yang terlihat di screenshot (reviewer sisanya berasal dari data halaman).
- Teks body lengkap kartu journey tidak bisa dibaca karena tidak ada yang terlihat.
- Dialog cookie dibiarkan tidak disentuh, jadi apa pun yang mungkin tertutup di tengah section (terutama area gambar SCTP) tidak terlihat.
- Tidak ada viewport mobile atau lainnya yang diperiksa; perilaku situs setelah menerima/menolak cookie tidak diamati.
- Apakah band stats bergerak sendiri tidak terverifikasi; autoplay carousel review tidak teramati.
- Durasi: tidak tercatat — tidak ada yang ditiming.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Kartu 'Why Lexicon Press Digital' miring/berotasi dan bertumpuk saat scroll | Scroll | Tiga kartu besar terlihat miring/berotasi dan bertumpuk saat halaman di-scroll (animasi scroll pinned) — di replika kartu miring/bertumpuk berdasarkan posisi scroll | tidak tercatat | V |
| 2 | Carousel reviews '1 / 40' dengan panah | Page load | Carousel review dengan counter '1 / 40' dan panah kiri/kanan — di replika carousel bisa digeser dengan panah dan counter diperbarui | tidak tercatat | V |
| 3 | Band stats miring berulang | Page load | Band kuning miring/diagonal berulang dengan 4 angka yang sama — di replika band tampil miring dan berulang | tidak tercatat | V |
| 4 | Hero kosong/gelap saat load pertama, teks muncul setelah reload | Page load | Saat load pertama hero tampil kosong/gelap dengan hanya bentuk kuning kecil di kiri bawah; setelah reload teks terlihat — di replika hero tampil gelap lalu teks muncul | tidak tercatat | V |
| 5 | Band stats bergerak sendiri | Page load | Band stats adalah strip miring berulang, tapi apakah ia bergerak sendiri tidak terverifikasi | marquee terverifikasi di HTML mentah (data-marquee=true, data-marquee-speed=0.4 — kecepatan relatif, bukan detik); durasi putaran tidak tercatat | B |
| 6 | Autoplay carousel reviews | Page load | Carousel review adalah carousel ('1 / 40', dengan panah), tapi autoplay maju sendiri tidak teramati | tidak tercatat | B |
| 7 | Konten yang tertutup dialog cookie | Page load | Dialog cookie dibiarkan tidak disentuh dan menutupi tengah beberapa section (terutama area gambar SCTP) — konten di baliknya tidak terlihat | tidak tercatat | B |
| 8 | Gambar kartu kursus / SCTP / ilustrasi footer termuat | Page load | Gambar-gambar itu tetap placeholder kuning kosong, dilaporkan masih loading/pending di screenshot | tidak tercatat | B |
| 9 | Teks body kartu journey | Page load | Kartu 'Yourself' / 'Your Team' / 'The World' kosong kuning — tidak ada body copy yang terlihat | tidak tercatat | B |
| 10 | Timing animasi kartu 'Why Lexicon Press Digital' | Scroll | Timing animasi kartu tidak ditiming | tidak tercatat | B |
| 11 | Loader | Page load | TIDAK ADA loader yang terlihat | tidak tercatat | X |
| 12 | Video autoplay di hero | Page load | TIDAK ADA video autoplay yang terlihat bermain — hero menampilkan latar gelap statis | video hero terverifikasi di HTML mentah (autoplay+loop+muted+playsinline), durasi klip tidak tercatat | X |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 6 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://lexiconpressdigital.example — dicek terminal 27 Nov 2026, homepage 322.010 byte, CSS 3 file, total 135.865 karakter (webflow-main 95.592; webflow-shared 39.892; lenis.css 381) + 22 blok <style> inline 17.292 karakter.
- Font: JobClarendon (heading serif) + Agipo / Agipo Condensed + Montserrat (body). woff2: JobClarendon-SemiBold.woff2, JobClarendon-Medium.woff2.
- Warna token: sunshine #fcbf27 (kuning aksen), cream #f7f4ed, earth #ed612f, latte #edd5b7, coffee #2c1c0f (coklat gelap).
- Prompt box / elemen utama: tidak ada form prompt. Hero video (autoplay+loop+muted+playsinline; src "Home Hero Video (1)_mp4.mp4", poster jpg); H1 "Lexicon Press Digital Coffee. Lexicon Press Digital World." (.text-style-full-width, font-size 11cqi, warna aksen sunshine); band stats adalah marquee (data-marquee=true, data-marquee-speed=0.4).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Hasil pencarian (.c_search_results, grid-template-rows) | 0.5s | cubic-bezier(0.625, 0.05, 0, 1) | inline <style> homepage |
  | Karakter scene footer (.footer_scene-character, hover transform) | 0.3s | cubic-bezier(.34, 1.56, .64, 1) | inline <style> homepage |
  | Transisi umum (tombol/tautan) | 0.1–0.4s | ease | webflow-shared.css |
  | Spinner generik Webflow (spin) | 0.8s linear infinite | linear | webflow-shared.css |
  | Marquee band stats (data-marquee-speed) | kecepatan relatif 0.4 (bukan detik) | — | atribut data di HTML mentah |
- Layout & mobile: container .w-container max-width 940px (728px ≤991px); H1 dasar 5.25rem (84px) desktop / 3.25rem (52px) ≤991px / 2.5rem (40px) ≤767px / 2.2rem (35px) ≤479px (H1 hero memakai 11cqi); breakpoint max-width 991/767/479px, min-width 1440px; prefers-reduced-motion TIDAK ADA (0 aturan).
- Yang BELUM TERAMATI: durasi animasi kartu "Why Lexicon Press Digital" saat scroll (scroll-driven GSAP, tidak ada di CSS); durasi autoplay carousel reviews (tidak ada timing di CSS); durasi teks hero muncul setelah reload (SplitText/GSAP, data-page-load="heading", tidak ada durasi di CSS); durasi putaran marquee band stats (kecepatan relatif 0.4 saja, bukan detik); durasi loader (tidak ada loader di CSS).
- Temuan untuk Moy/Jo: HTML mentah berisi 1 elemen <video> hero (autoplay+loop+muted+playsinline, "Home Hero Video (1)_mp4.mp4") — BERBEDA dari observasi browser batch 68 yang mencatat tidak ada video autoplay yang terlihat bermain dan hero menampilkan latar gelap statis; kemungkinan video gagal diputar/dimuat saat observasi (hero tampil gelap). Dicatat di sini, perlu verifikasi ulang saat observasi berikutnya. Status §8A baris 12 (X) tidak diubah.
