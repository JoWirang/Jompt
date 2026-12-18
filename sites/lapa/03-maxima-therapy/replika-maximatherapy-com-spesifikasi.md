# SPESIFIKASI REPLIKA — Bramble & Oak Works
# URL: https://brambleoakworks.example
# JENIS SITUS: Company profile / landing page (layanan terapi untuk individu neurodivergen)
# Tanggal observasi: 22 Nov 2026 (Fase 1: Lapa research file, 22 Nov 2026; Fase 0: 22 Nov 2026, 19:06–19:09 WIB)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: design-prompts/lapa-research-2026-11-22.md §3 "Bramble & Oak Works" (observasi Fase 1)
# dan replika-website/lapa-fase-0-batch1-2026-11-22.md §3 "Bramble & Oak Works" (Fase 0).

---

## 1. IDENTITAS
- Nama situs: Bramble & Oak Works
- URL: https://brambleoakworks.example
- JENIS SITUS: Company profile / landing page — layanan terapi untuk individu neurodivergen, dari kelahiran sampai usia lanjut ("from birth to golden age"). Bukan toko, bukan blog, bukan portofolio, bukan SaaS.
- Lapa: https://brambleoakworks.example — Categories: Health, Fitness, Illustration, eCommerce; Colours: Multiple/Green/Yellow; Typefaces: grotesk sans, rounded display sans.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN. Homepage (/) halaman utama.
- Header (dari Lapa research): Programs (dropdown), About, FAQ, Shop; pill merah "Donate"; tombol "Find a Service" dan "Bramble & Oak Works School". Header (dari Fase 0): Programs (dropdown), About, Service Areas, Contact; tombol "Contact Us". Kedua catatan dicantumkan apa adanya — perbedaan isi header antara kedua sumber TIDAK diselesaikan di sini; lihat §12.
- Halaman terverifikasi (Fase 0):
  - Programs — /programs/
  - Our Story — /about/
  - Careers — /careers/
  - FAQ — /faq/
  - Blog — /blog/
  - Shop — /shop/
  - Contact — /contact/
  - Service Areas — /service-areas/
  - Donate — /donate/
- Hirarki: Home → Programs → (4 halaman anak: ABA Bramble & Oak Works /programs/aba, Pediatric Occupational Bramble & Oak Works /programs/pediatric-occupational-therapy, Speech & Language Bramble & Oak Works /programs/speech-language-therapy, School Readiness Program /programs/school-readiness-program) dan Home → About → (Our Story, Careers, FAQ, Blog).
- Footer juga mencantumkan: Employee Login (gated — tampilan luar saja), Privacy Policy, Terms of Use, Accessibility Statement. URL persis untuk Employee Login, Privacy Policy, Terms of Use, dan Accessibility Statement TIDAK terverifikasi dari homepage — jangan dikarang.
- Halaman mana yang jadi halaman utama untuk ditiru dulu: homepage + indeks Programs + satu halaman program (ABA Bramble & Oak Works) + Contact.
- Halaman di balik login/paywall: Employee Login (gated, tampilan luar saja). Tidak ada paywall lain yang tercatat.
- Sifat konten: konten layanan/marketing STATIS; blog satu-satunya section yang diperbarui rutin. Tanpa video, peta, atau 3D. Ikon toggle speaker/audio ada di header. Hero memakai ilustrasi animasi (pinned scroll-journey). Bahasa: Inggris saja, tidak ada pengalih bahasa. Tanpa toggle gelap/terang (desain terang, penuh warna).

## 3. PALET WARNA (perkiraan visual)
- Latar langit hero: krem ~#F7EFD8–#FAF3E0 (perkiraan) — area hero tampil sebagai area krem kosong saat capture; warna krem ini yang teramati.
- Awan: putih datar ~#FFFFFF (perkiraan).
- Hijau vivid (warna utama, dari Lapa: "Multiple/Green/Yellow" dan "vivid green"): ~#2E9E4F–#3CB371 (perkiraan) — dipakai pada elemen ilustrasi dan aksen.
- Oranye-merah (orange-red): ~#E8481C–#F04E23 (perkiraan) — panel oranye membulat "ADAPTIVE SKILLS TRAINING", balon bergelombang merah/pink, sepeda merah.
- Kuning: ~#F5C518–#FFD21F (perkiraan) — aksen ilustrasi.
- Pink: ~#F27D9D–#F78FB3 (perkiraan) — balon bergelombang merah/pink.
- Pill "Donate": merah ~#E63946–#E02020 (perkiraan).
- Teks utama: hitam/abu sangat gelap ~#1A1A1A (perkiraan).
- Semua hex di atas adalah PERKIRAAN VISUAL dari deskripsi Lapa dan catatan observasi, bukan nilai dari stylesheet.

## 4. TIPOGRAFI
- Dua keluarga font (tercatat di Lapa): grotesk sans dan rounded display sans.
  1. grotesk sans — dipakai untuk teks isi/navigasi (karakter sans-serif grotesque).
  2. rounded display sans — dipakai untuk teks display/heading (karakter rounded, condensed pada panel "ADAPTIVE SKILLS TRAINING" — "cream condensed rounded type").
- Wordmark: "Bramble & Oak Works" — sebagian besar huruf kecil (lowercase), ramah, dengan titik merah pada huruf "i" ("red dot on the 'i'"). Nav atas menampilkan logo teks "Bramble & Oak Works" (bentuk kapitalisasi persis di nav tidak dibedakan lebih lanjut di catatan — lihat §12).
- Panel oranye "ADAPTIVE SKILLS TRAINING": huruf krem (cream), condensed, rounded.
- Berat font: tidak terverifikasi berat persisnya per elemen — jangan dikarang; pakai berat regular/medium yang teramati sebagai rounded dan ramah, jangan dibuat extra-bold.
- Radius sudut: besar/membulat (panel oranye membulat, tombol pill, panah prev/next melingkar putih).
- Bayangan: tidak tercatat — jangan tambahkan bayangan yang tidak teramati.

## 5. LAYOUT UMUM
- Homepage adalah pinned scroll-journey: langit krem dengan awan putih datar yang melayang (drifting) saat scroll; lapisan canvas/ilustrasi bergerak mengikuti scroll.
- Header: satu baris di atas (nav + tombol). Perilaku header saat scroll (fixed/menyusut/hilang) TIDAK terverifikasi — lihat §12.
- Lebar container maksimum, padding sisi, dan jarak antar-section TIDAK tercatat secara numerik — bangun mengikuti proporsi yang teramati (layout lebar penuh dengan ilustrasi datar, section bertumpuk mengikuti perjalanan scroll).
- Marquee/ticker: ada — "We don't treat disabilities. We support differences, from birth to golden age." (lihat §7.3).
- Tidak ada loader/preloader yang tercatat.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Header (nav atas)
2. Hero — "The journey of a different kind of mind." + ilustrasi langit krem (scroll-journey)
3. Marquee — "We don't treat disabilities. We support differences, from birth to golden age."
4. Section kelompok usia 1 — "THE FIRST YEARS MATTER MOST" (Early Intervention) + kartu program 0–3 Years
5. Section kelompok usia 2 — "THE CHILDHOOD & SCHOOL YEARS" + kartu program 3–7 Years
6. Section kelompok usia 3 — "ADOLESCENCE & BEYOND" + kartu program 7–14 Years dan 14+ Years (pengelompokan kartu per section tidak terverifikasi penuh — lihat §12)
7. "GET STARTED IN 3 SIMPLE STEPS" (3 langkah)
8. Carousel testimoni (pagination 1/5 + prev/next)
9. Footer — "See life from a different angle" + kontak
Halaman Programs (/programs/): indeks program — isi detail TIDAK tercatat verbatim (lihat §12); struktur: daftar 4 program anak (ABA Bramble & Oak Works, Pediatric Occupational Bramble & Oak Works, Speech & Language Bramble & Oak Works, School Readiness Program).
Halaman program ABA (/programs/aba): halaman program — isi detail TIDAK tercatat verbatim (lihat §12).
Halaman Contact (/contact/): halaman kontak — isi detail (form/field) TIDAK tercatat verbatim (lihat §12).

## 7. PER SECTION
### 7.1 Header / navigasi
- Kiri: logo "Bramble & Oak Works" (wordmark lowercase "Bramble & Oak Works" dengan titik merah pada huruf "i", menurut catatan tipografi Lapa).
- Menu (catatan Lapa research): "Programs" / "About" / "FAQ" / "Shop" — urutan ini yang tercatat di Lapa. Menu (catatan Fase 0): "Programs" (dropdown) / "About" / "Service Areas" / "Contact" + tombol "Contact Us". Kedua versi dicatat; isi dropdown Programs TIDAK tercatat isinya di kedua sumber (4 halaman program anak dicatat di peta situs, bukan sebagai isi dropdown yang terverifikasi — lihat §12).
- Elemen lain: pill merah "Donate"; tombol "Find a Service"; tombol "Bramble & Oak Works School" (ketiganya tercatat di Lapa research). Ikon toggle speaker/audio ada di header (Fase 0).
- TIDAK ADA yang tercatat soal: kolom pencarian, ikon keranjang/akun, pengalih bahasa, hamburger, jam live.
- Jumlah baris header dan perilaku saat scroll TIDAK terverifikasi.

### 7.2 Hero
- Latar: langit krem dengan awan putih datar yang melayang (drifting). Saat capture di sesi ini, lapisan canvas hanya merender awan; area hero tampil sebagai area krem kosong — ilustrasi hero TIDAK terverifikasi penuh (lihat §12).
- Ilustrasi (dari rekaman Lapa, BUKAN dari capture sesi ini — hanya elemen yang disebutkan Lapa yang boleh dipakai): langit krem, awan putih datar, anak di sepeda merah, pohon pensil raksasa, orang membaca, balon bergelombang merah/pink, panel oranye membulat bertuliskan "ADAPTIVE SKILLS TRAINING" dalam huruf krem condensed rounded, panah prev/next melingkar putih.
- Teks hero (verbatim): "The journey of a different kind of mind."
- Tombol hero: TIDAK tercatat tombol apa pun di dalam hero itu sendiri; tombol "Find a Service" dan "Bramble & Oak Works School" tercatat di area nav atas (lihat §7.1).
- TIDAK ADA yang tercatat soal: label kecil/eyebrow di hero, sub-teks hero, angka/statistik hero.

### 7.3 Marquee
- Teks marquee (verbatim): "We don't treat disabilities. We support differences, from birth to golden age."
- Model: marquee/ticker yang berjalan (teks bergerak). Arah, kecepatan, dan pengulangan TIDAK tercatat — bangun sebagai marquee horizontal yang bergerak kontinu, teks diulang, tanpa mengubah teksnya.

### 7.4 Section kelompok usia — "THE FIRST YEARS MATTER MOST"
- Judul (verbatim, huruf kapital semua): "THE FIRST YEARS MATTER MOST"
- Sub-label/tema (verbatim): "Early Intervention"
- Kartu program pada kelompok usia ini: "0–3 Years" — dengan tautan "See all programs".
- Isi paragraf/deskripsi section TIDAK tercatat verbatim — jangan dikarang (lihat §12).

### 7.5 Section kelompok usia — "THE CHILDHOOD & SCHOOL YEARS"
- Judul (verbatim, huruf kapital semua): "THE CHILDHOOD & SCHOOL YEARS"
- Kartu program pada kelompok usia ini: "3–7 Years" dan "7–14 Years" (pengelompokan per section tidak terverifikasi penuh — lihat §12) — masing-masing dengan "See all programs".
- Isi paragraf/deskripsi section TIDAK tercatat verbatim — jangan dikarang (lihat §12).

### 7.6 Section kelompok usia — "ADOLESCENCE & BEYOND"
- Judul (verbatim, huruf kapital semua): "ADOLESCENCE & BEYOND"
- Kartu program pada kelompok usia ini: "14+ Years" — dengan "See all programs".
- Isi paragraf/deskripsi section TIDAK tercatat verbatim — jangan dikarang (lihat §12).

### 7.7 Kartu program per kelompok usia (pola berulang)
- Pola: empat kartu kelompok usia — "0–3 Years", "3–7 Years", "7–14 Years", "14+ Years" — masing-masing dengan tautan/teks "See all programs".
- Detail isi tiap kartu (nama program di dalamnya, gambar, deskripsi) TIDAK tercatat verbatim — jangan dikarang (lihat §12).
- Tautan "See all programs" mengarah ke indeks Programs (/programs/) — ini asumsi arsitektur yang wajar dari nama tautannya, bukan href yang terverifikasi satu per satu; catat di §12.

### 7.8 "GET STARTED IN 3 SIMPLE STEPS"
- Judul (verbatim, huruf kapital semua): "GET STARTED IN 3 SIMPLE STEPS"
- Tiga langkah (verbatim, berurutan):
  1. "Tell us about your child"
  2. "We build your child's journey"
  3. "Begin your first session"
- Penomoran: 1, 2, 3. Detail tambahan per langkah (deskripsi, tombol) TIDAK tercatat — jangan dikarang.
- Model interaksi: tiga langkah tampil sekaligus sebagai daftar/deret langkah — TIDAK tercatat sebagai accordion, carousel, atau tab; jangan diubah menjadi salah satunya.

### 7.9 Carousel testimoni
- Model: carousel dengan pagination "1/5" dan tombol prev/next (panah melingkar putih, menurut rekaman Lapa).
- Jumlah slide: 5 (dari pagination 1/5). Isi testimoni (kutipan, nama, peran) TIDAK tercatat verbatim — jangan dikarang (lihat §12).
- Kontrol: prev/next + indikator pagination "N/5". Autoplay TIDAK tercatat — jangan tambahkan.

### 7.10 Footer
- Judul/tagline footer (verbatim): "See life from a different angle"
- Kontak (verbatim):
  - Email: hello@brambleoakworks.example
  - Telepon: +1 555 0142
  - Lokasi: Harbor City
- Tautan footer (tercatat di Fase 0): Employee Login (gated), Privacy Policy, Terms of Use, Accessibility Statement. URL persis TIDAK terverifikasi.
- Baris copyright, tanggal, kredit, dan tautan sosial media TIDAK tercatat — jangan dikarang.
- TIDAK ADA yang tercatat soal newsletter signup di footer.

### 7.11 Halaman Programs (/programs/)
- Halaman indeks program. Empat program anak (verbatim, dari peta situs Fase 0):
  - ABA Bramble & Oak Works — /programs/aba
  - Pediatric Occupational Bramble & Oak Works — /programs/pediatric-occupational-therapy
  - Speech & Language Bramble & Oak Works — /programs/speech-language-therapy
  - School Readiness Program — /programs/school-readiness-program
- Judul halaman, teks pengantar, dan isi kartu TIDAK tercatat verbatim — jangan dikarang (lihat §12).

### 7.12 Halaman program ABA (/programs/aba)
- Nama program (verbatim): ABA Bramble & Oak Works. URL: /programs/aba.
- Isi halaman (deskripsi program, detail layanan, harga, jadwal) TIDAK tercatat verbatim — jangan dikarang (lihat §12).

### 7.13 Halaman Contact (/contact/)
- URL: /contact/. Isi halaman (field form, alamat, jam, peta) TIDAK tercatat verbatim — jangan dikarang (lihat §12). Kontak yang terverifikasi hanya yang ada di footer (§7.10).

## 8. KOMPONEN & INTERAKSI
- Hero scroll-journey: PINNED scroll-journey — lapisan ilustrasi (langit krem, awan putih datar melayang) bergerak mengikuti scroll. Bukan carousel klik. Ilustrasi penuh tidak terverifikasi (area krem kosong saat capture).
- Marquee: teks berjalan kontinu — "We don't treat disabilities. We support differences, from birth to golden age."
- Kartu program: pola berulang 4 kartu kelompok usia, masing-masing dengan "See all programs".
- Langkah 3 langkah: tampil sekaligus (1–2–3), bukan accordion/carousel/tab.
- Carousel testimoni: carousel yang diklik — prev/next + pagination "1/5" (5 slide). Isi slide tidak tercatat.
- Toggle speaker/audio: ada ikon toggle speaker/audio di header (Fase 0) — perilaku audio TIDAK terverifikasi (tidak ada audio yang diputar/dicatat); di replika, tampilkan ikon toggle tanpa mengarang perilaku audio.
- Dropdown Programs: ada dropdown di menu Programs (Fase 0) — isi dropdown TIDAK tercatat; jangan karang isinya.
- Animasi: awan putih datar melayang (drifting) di hero; ilustrasi datar berwarna (hijau vivid, oranye-merah, kuning, pink, krem).

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 8 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Hero intro/wipe | load | Bidang beige dengan awan putih, lalu hero muncul (setelah klik "Reject all" pada dialog cookie) — intro/wipe singkat | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 2 | Hero statis saat diam | auto | Dua screenshot berjarak 5 detik identik — awan, anak, dan blob biru tidak bergerak; tidak ada gerakan kontinu saat diam | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 3 | Pill nav tetap fixed | scroll | Pill nav mengambang "ABOUT / PROGRAMS / WHY US / GET IN TOUCH" tetap fixed saat scroll | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 4 | Kartu layanan bertumpuk | scroll | "Child Development Services" (kuning) → "Speech Bramble & Oak Works" (biru) → "Occupational Bramble & Oak Works" (merah); tiap kartu pinned bergiliran dan kartu di atasnya berotasi sedikit saat kartu berikutnya tiba | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 5 | Dropdown Programs | hover | Panel dropdown putih miring besar terbuka, berisi "Early Intervention (Birth to 3 Years)", "Adaptive Skills Training (Ages 3-18)", "Transition and Adult Services (Ages 18+)", "Family and Carer Support (All Ages)" | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 6 | Panah kanan hero "→" | klik | Bukan carousel: bernavigasi ke halaman baru https://brambleoakworks.example ("Adaptive Skills Training for Children & Teens", hero hijau) | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 7 | Tombol "Scroll down" | klik | Melompat ke section kartu layanan dalam satu lompatan | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 8 | Toggle speaker/audio | klik | Ikon toggle speaker/audio ada di header; perilaku audio tidak terverifikasi, tidak ada audio yang diputar/dicatat | tidak tercatat | Terverifikasi (sumber: Fase 0 — ikon tercatat; audio TIDAK terverifikasi) |
| 9 | Awan hero melayang (drifting) kontinu | auto | Klaim lama: awan putih datar melayang terus di hero | tidak tercatat | TIDAK terverifikasi di observasi — dua screenshot 5 detik identik, awan tidak bergerak (observasi live 23 Nov 2026) |
| 10 | Hero pinned scroll-journey + parallax | scroll | Klaim lama: lapisan ilustrasi bergerak mengikuti scroll dengan parallax | tidak tercatat | TIDAK terverifikasi di observasi — tidak ada parallax di hero yang teramati; hero statis saat diam (observasi live 23 Nov 2026) |
| 11 | Panah hero sebagai kontrol carousel | klik | Klaim lama: panah prev/next melingkar putih sebagai kontrol carousel/scroll-journey | tidak tercatat | TIDAK terverifikasi di observasi — panah kanan hero adalah link ke halaman program, bukan kontrol carousel (observasi live 23 Nov 2026) |
| 12 | Marquee "play learn grow" bergerak | auto | Marquee huruf "play learn grow" ada di halaman, tetapi gerakannya saat diam tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati marquee saat diam, catat apakah bergerak, arah dan kecepatannya |
| 13 | Carousel testimoni | klik | Carousel prev/next + pagination "1/5" (5 slide) dari riset; section di bawah "Occupational Bramble & Oak Works" tidak teramati live | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll ke section testimoni, klik prev/next, catat pergantian slide dan pagination |
| 14 | Animasi/link di bawah "Occupational Bramble & Oak Works" | scroll/klik | Section di bawah "Occupational Bramble & Oak Works" dan footer tidak teramati; link "Explore Ages 3-18" dan link kartu layanan lain tidak diklik | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll sampai footer, klik "Explore Ages 3-18" dan link kartu layanan, catat animasi dan tujuan |
- State komponen: loading state TIDAK tercatat (tidak ada loader yang dicatat); empty/no-data, error, disabled, filter/sort/search, pagination selain carousel testimoni (1/5), dan "load more" TIDAK tercatat — jangan ditambahkan.
- Hover state: tidak diverifikasi sistematis.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian yang tercatat. Satu-satunya alur yang tercatat: navigasi — klik menu → halaman terkait; klik "See all programs" → indeks Programs; klik prev/next carousel testimoni → geser slide (pagination berubah N/5); tombol "Find a Service" dan "Bramble & Oak Works School" tercatat ada, tapi halaman tujuan dan href-nya TIDAK terverifikasi.
- Tidak ada transaksi yang diselesaikan saat observasi. Shop (/shop/) tercatat sebagai halaman, tapi isi katalog/harga TIDAK tercatat — bukan bagian dari replikasi pass ini.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (viewport desktop; ukuran persis tidak tercatat di sumber). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop. (Tidak ada menu hamburger yang tercatat di ukuran desktop; apakah muncul di mobile BELUM TERVERIFIKASI.)

## 11. YANG TIDAK ADA
- Tidak ada halaman pricing — nonprofit, Donate CTA + Shop (tercatat eksplisit di Lapa research).
- Tidak ada loader/preloader yang tercatat.
- Tidak ada form yang tercatat di homepage (tidak ada form kontak, kotak pencarian, signup newsletter, form login).
- Tidak ada popup, modal, atau banner persetujuan cookie yang tercatat.
- Tidak ada video player, peta embed, penampil 3D, atau embed sosial yang tercatat di homepage.
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang.
- Tidak ada pagination/"load more"/infinite scroll selain pagination carousel testimoni (1/5).
- Tidak ada harga yang tercatat di mana pun di sumber (angka "+1 555 0142" adalah nomor telepon, bukan harga).

## 12. YANG BELUM PASTI
- Ilustrasi hero TIDAK terverifikasi penuh: saat capture, hero tampil sebagai area krem kosong; lapisan canvas hanya merender awan putih datar. Detail ilustrasi yang dipakai di replika (anak di sepeda merah, pohon pensil raksasa, orang membaca, balon bergelombang merah/pink, panel oranye "ADAPTIVE SKILLS TRAINING", panah prev/next melingkar putih) berasal dari rekaman Lapa, BUKAN dari capture sesi ini. Ilustrasi asli berhak cipta — replika memakai bentuk datar/pengganti dan mencatatnya sebagai perbedaan.
- Isi menu header BERBEDA antara dua sumber: Lapa research mencatat "Programs/About/FAQ/Shop" + pill "Donate" + tombol "Find a Service" dan "Bramble & Oak Works School"; Fase 0 mencatat "Programs (dropdown)/About/Service Areas/Contact" + tombol "Contact Us". Perbedaan ini belum diselesaikan — replika memakai gabungan yang tercatat di kedua sumber dan menandainya di laporan verifikasi. Cek ulang header di situs asli.
- Isi dropdown Programs TIDAK tercatat di sumber mana pun.
- Kapitalisasi persis logo di nav ("Bramble & Oak Works" vs "Bramble & Oak Works") — Lapa mencatat wordmark "sebagian besar huruf kecil 'Bramble & Oak Works' dengan titik merah pada 'i'", sementara struktur nav mencatat logo "Bramble & Oak Works". Replika memakai "Bramble & Oak Works" lowercase dengan titik merah pada "i" sesuai catatan tipografi.
- Pengelompokan kartu usia per section (kartu 3–7 dan 7–14 di section "THE CHILDHOOD & SCHOOL YEARS", kartu 14+ di "ADOLESCENCE & BEYOND") tidak terverifikasi penuh dari sumber — urutan empat kartu dan judul section-nya terverifikasi, pembagian kartu antar section adalah penafsiran terbaik dari urutan yang tercatat.
- Href "See all programs" per kartu TIDAK terverifikasi satu per satu; replika mengarahkannya ke /programs/.
- Href dan halaman tujuan tombol "Find a Service" dan "Bramble & Oak Works School" TIDAK terverifikasi; replika menautkannya ke /service-areas/ dan /programs/ sebagai penafsiran terbaik dari namanya — catat sebagai asumsi, bukan fakta terverifikasi.
- Href "Donate" — /donate/ terverifikasi di Fase 0.
- Isi testimoni (5 slide), deskripsi tiap section kelompok usia, isi tiap kartu program, isi halaman Programs, isi halaman ABA, dan isi halaman Contact TIDAK tercatat verbatim di sumber mana pun — replika menandai bagian-bagian itu dengan "[Not captured verbatim…]" dan TIDAK mengarang isinya.
- URL persis Employee Login, Privacy Policy, Terms of Use, Accessibility Statement TIDAK terverifikasi.
- Perilaku header saat scroll (fixed/menyusut/hilang), durasi/kecepatan marquee, dan perilaku autoplay carousel testimoni TIDAK tercatat.
- Layout tablet/mobile — belum terverifikasi.
- Blog (/blog/) adalah satu-satunya konten yang diperbarui rutin — isinya dinamis dan tidak direplikasi di pass ini.
- Foto/ilustrasi berhak cipta: ilustrasi asli tidak bisa disalin mentah — replika memakai pengganti bentuk datar yang paling mirip dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Konflik observasi live 23 Nov 2026 (cloud browser Env 2, inspeksi-animasi-fase2-batch27-2026-11-23.md): hero live berjudul "EARLY INTERVENTION" / "Helping little ones take their next big step" dengan pill nav "ABOUT / PROGRAMS / WHY US / GET IN TOUCH" — berbeda dari headline "The journey of a different kind of mind." dan header di §7; hero live statis saat diam (awan tidak bergerak) dan tanpa parallax — membantah klaim pinned scroll-journey/drifting; panah kanan hero adalah link ke /programs/3-to-18, bukan kontrol carousel; marquee live berbunyi "play learn grow", bukan "We don't treat disabilities…"; kartu layanan live bernama "Child Development Services" / "Speech Bramble & Oak Works" / "Occupational Bramble & Oak Works" (bertumpuk, pinned bergiliran), bukan kartu kelompok usia 0–3/3–7/7–14/14+; dialog cookie ("Reject all") ada live, padahal §11 mencatat tidak ada banner cookie. Situs kemungkinan berubah sejak observasi 22 Nov — replika (build) belum diperbaiki; perlu observasi ulang penuh sebelum build fix.
