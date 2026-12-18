# PROMPT FINAL — REPLIKA 1:1 Northbound 43 (northbound43.example)
# URL: https://northbound43.example
# JENIS SITUS: Company profile / landing page — pitch/proposal satu halaman ("Reverse Response for Invitation", Northbound 43 Proposal oleh Northbound 43 untuk BMW)
# Tanggal observasi: 22 Nov 2026 (browser, Environment 1, 11 menit)
# Catatan: semua hex adalah PERKIRAAN VISUAL. Spesifikasi lengkap:
# replika-bmwf3-com-spesifikasi.md. Laporan perbedaan:
# replika-bmwf3-com-laporan-beda.md. Replika hasil build:
# bmwf3-com/index.html.
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
Northbound 43 (https://northbound43.example) agar SAMA PERSIS 1:1 dengan situs aslinya —
tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa
menambah, mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. Teks yang aslinya huruf kapital semua tetap huruf kapital semua.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Situs ini menulis "it's least intelligent" — tulis begitu.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. Award "Website of the Day 5 Nov 2026" dan skor
  juri "8.29" jangan diubah. "00:00 / 00:00" tetap begitu.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. JANGAN mengarang isi Q&A dan JANGAN
  mengarang section "05" — keduanya tidak tercatat dalam observasi.
- JANGAN UBAH MODEL INTERAKSI. Gerbang "START ENGINE" tetap gerbang — klik memudarkan
  gerbang dan memunculkan hero/nav; jangan dihapus atau dijadikan hero biasa. Nav pill
  tetap sticky di BAWAH saat scroll masuk ke Statement. Baris showreel tetap mengetik
  sendiri dengan blok kursor berkedip — jangan dibekukan sebagai teks statis.
- JANGAN UBAH ARSITEKTUR HALAMAN. Satu halaman tetap satu halaman; jangan tambah halaman.
- JANGAN PINDAH ELEMEN. Baris "CRAFTED BY PASSION / DRIVEN BY INNOVATION" aslinya di
  hero — tetap di hero, bukan di footer. "SCROLL TO DISCOVER →" tetap vertikal di tepi
  kanan hero.
- JANGAN UBAH BERAT FONT. Display aslinya besar, berat, tightly tracked — jangan dibuat
  ringan; sans kecil aslinya rapi dan uppercase — jangan dibuat besar.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Baris showreel harus mengetik sendiri sampai teks
  akhirnya yang bisa dibaca: "WHAT IF THE FUTURE OF BMW'S UPGRADING WAS BUILT ON...".
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Gambar mobil/showroom berhak cipta dan tidak
  tampil live — gunakan mockup atau gambar generated dengan komposisi, mood warna, dan subjek umum serupa
  stand-in gradien gelap dan catat itu sebagai perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
Northbound 43 — F3 Northbound 43 — https://northbound43.example — Company profile / landing page,
pitch/proposal satu halaman ("Reverse Response for Invitation", Northbound 43 Proposal oleh
Northbound 43 untuk BMW). CSSDA: https://northbound43.example
Award: Website of the Day 5 Nov 2026; final judge score 8.29; public UI 8.26, UX 8.26,
INN 8.36 (16 votes). Designer: Northbound 43, UK. Category: Automotive. Tags (CSSDA): One page,
Parallax, Video/Sound. CSSDA "About": "An immersive digital concept exploring the future
of the BMW dealership experience." Kutipan di halaman detail CSSDA: "Next Northbound 43 is our
next bet, a proof-of-concept for what the intelligent showroom looks like for the customers,
and for the dealership behind them."

## 2. PETA SITUS
SATU HALAMAN. Nav semuanya anchor: STATEMENT /#statement, OPPORTUNITY, SOLUTION,
QUESTIONS, SCHEDULE A CALL. (Hanya href STATEMENT — /#statement — yang terverifikasi
satu per satu.) Section bernomor: 01 Statement, 02 Customers, 03 Dealerships,
04 Solution (5 "surfaces"), 06 Questions (FAQ) — penomoran melompat dari 04 ke 06;
section "05" tidak tercatat. Footer: northbound43.example (eksternal), tautan LinkedIn,
"Back to top". Tanpa login/paywall. Konten statis dengan elemen interaktif: pemutar
video showreel (WATCH SHOWREEL, dengan fullscreen), toggle suara on/off, carousel
kutipan, tab nilai Customer/Dealer. Beberapa gambar gagal dimuat di browser observasi.
Inggris saja; tema gelap, tanpa toggle.

## 3. PALET WARNA (perkiraan visual)
Latar hitam seluruhnya ~#000000; teks putih ~#FFFFFF; teks sekunder abu ~#8A8A8A;
garis abu gelap ~#2A2A2A; satu aksen kuat merah glossy ~#E10600 (pill "START ENGINE"
dan titik kursor); glow samar showreel: biru ~#1E3A8A dan merah ~#E10600. CSSDA capture
(dilabeli sebagai itu, bukan observasi live): BMW M3 merah di showroom gelap.

## 4. TIPOGRAFI
(1) Display grotesque sans BESAR, BERAT, TIGHTLY TRACKED — untuk "NEXT Northbound 43" dan
heading section ("STATEMENT", "THE SHOWROOM IS BROKEN", "THE OPPORTUNITY", "THE SOLUTION"),
kapital semua. (2) Sans uppercase kecil dan rapi — untuk navigasi dan label
("STATEMENT", "OPPORTUNITY", "SOLUTION", "QUESTIONS", "SCHEDULE A CALL").
(3) Serif italic ringan — untuk kata "intelligence" dan kata "feels".
(4) Mono-style — untuk baris showreel dan baris footer "CRAFTED BY PASSION / DRIVEN BY INNOVATION".
Tidak ada nama font yang dipublikasikan — jangan karang nama font. Pill "START ENGINE"
membulat penuh (glossy red pill); tombol "SCHEDULE A CALL" ber-outline.

## 5. LAYOUT UMUM
Full-bleed, satu halaman panjang, latar hitam seluruhnya. Entry gate satu layar penuh
sebelum masuk. Hero satu viewport penuh setelah masuk. Nav pill section menjadi sticky
di BAWAH saat scroll masuk ke section Statement. Section bernomor 01–06 tersusun
vertikal. Titik merah kecil mengikuti kursor di seluruh halaman.

## 6. URUTAN SECTION (homepage, atas ke bawah)
Entry gate → Hero → Showreel → 01 — STATEMENT → 02 — CUSTOMERS → 03 — DEALERSHIPS →
04 — THE SOLUTION (5 surfaces) → 06 — QUESTIONS → Footer.

## 7. PER SECTION (teks verbatim)
### Entry gate
Layar hitam penuh. Tengah: "NEXT [tombol merah START ENGINE] Northbound 43" tipe putih raksasa —
tombol "START ENGINE" adalah pill merah glossy di antara kata "NEXT" dan "Northbound 43" pada
baris judul yang sama. Bawah: "[REVERSE RESPONSE FOR INVITATION]" (dengan kurung siku).
TIDAK ADA elemen lain yang tercatat di gerbang.

### Hero (setelah masuk)
Kiri atas: "Northbound 43". Kanan atas: tombol outline "SCHEDULE A CALL". Judul raksasa:
"NEXT Northbound 43" (tipe putih raksasa). Paragraf intro (verbatim): "Next Northbound 43 is our next bet,
a proof-of-concept for what the intelligent showroom looks like for the customers, and
for the dealership behind them." Tombol putih: "WATCH SHOWREEL". Tepi kanan, vertikal:
"SCROLL TO DISCOVER →". Baris footer hero (mono-style, dengan ikon bendera kotak-kotak):
"CRAFTED BY PASSION / DRIVEN BY INNOVATION". Visual yang dimaksud (CSSDA capture, BUKAN
observasi live): BMW M3 merah di showroom gelap — live, gambar tidak tampil.

### Showreel
Baris (mono-style) yang mengetik sendiri dengan blok kursor berkedip (verbatim, termasuk
elipsis di akhir): "WHAT IF THE FUTURE OF BMW'S UPGRADING WAS BUILT ON..." Player
menampilkan "00:00 / 00:00" di atas latar hitam dengan hanya glow biru/merah samar.
Player punya kontrol fullscreen. Video showreel TIDAK tampil visual saat observasi.

### 01 — STATEMENT
Label: "01 — STATEMENT". Heading: "THE SHOWROOM IS BROKEN". Paragraf (verbatim):
"The Showroom is BMW's highest stakes moment and it's least intelligent. While the cars
got smarter, the Showroom stayed the same. Every conversation starts from scratch. Every
question is answered by memory, every recommendation by instinct, not intelligence. That
gap is the opportunity." Kata "intelligence" tampil dalam serif italic ringan.

### 02 — CUSTOMERS
Label: "02 — CUSTOMERS". Paragraf (verbatim): "Customers arrive informed, impatient and
expectant. They expect showrooms to know them, to advise them, to respond to them the way
their phone does. Today, they don't." (Fase 0 mencatat carousel kutipan; detailnya tidak tercatat.)

### 03 — DEALERSHIPS
Label: "03 — DEALERSHIPS". Paragraf (verbatim): "And the cost of guessing is everywhere.
Time is lost. Opportunities are missed. And dealers hold knowledge in their heads that
leaves with them at the end of the day." Heading grup "THE OPPORTUNITY" tercatat sebagai
heading section untuk kelompok 02–03 (posisi persis tidak tercatat terpisah). (Fase 0
mencatat tab nilai Customer/Dealer; detailnya tidak tercatat.)

### 04 — THE SOLUTION
Label: "04 — THE SOLUTION". Heading (verbatim): "Meet Next Northbound 43 — the intelligent Showroom".
Paragraf (verbatim): "A showroom that knows every customer, understands every car and
remembers every conversation. It's not a new system. It's a new layer of intelligence that
sits across every surface of the showroom." Lima surfaces (verbatim):
- "01 — WINDOW: The Window knows. In the window, a live showroom feed and a real-time display turn the passing trade into footfall."
- "02 — PLINTH: The Plinth understands. A customer steps onto the plinth and is immediately recognised — greeted by name and guided by their history."
- "03 — WALL: The Wall remembers. A digital canvas that visualises every interaction, every model, every choice — instantly."
- "04 — TABLE: The Table advises. At the table, a customer and a Product Genius compare configurations, finance options and timelines together."
- "05 — SCREEN: The Screen personalises. A screen that shows the right car, the right offer, the right moment — tailored to the person standing in front of it."

### 06 — QUESTIONS
Label: "06 — QUESTIONS". Heading (verbatim): "Your questions, answered". Q&A ada "dalam
teks halaman" menurut catatan observasi, TETAPI tidak ada satu pun pasangan tanya-jawab yang
dikutip lengkap — isi Q&A TIDAK tercatat. JANGAN dikarang.

### Footer
Heading (verbatim): "MAKE THE NEXT Northbound 43". Sub-teks (verbatim): "Tell us where to start.
We'll take it from there." Email (verbatim): "hello@northbound43.example". Tautan tim (verbatim,
berurutan): Dan, Adam, Jack, Kieran, Adam R, Joe, Rob, Aimee, Ash, Dan S, Matt W.
"Northbound 43" dengan tautan untuk London dan Liverpool. Tautan LinkedIn (URL tidak tercatat).
Tautan eksternal: northbound43.example. Tautan "Back to top". TIDAK ADA teks footer lain yang tercatat.

## 8. KOMPONEN & INTERAKSI
### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 13 gerakan. Belum teramati: 9 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Entry gate ditutup "START ENGINE" | klik | Klik "START ENGINE" menutup gate seketika dan menampilkan hero: "THE NEXT Northbound 43.", "A strategic proposal for the future of BMW's connected upgrades.", tombol "WATCH SHOWREEL", timer "00:00/02:12" | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 29) |
| 2 | Nav pill bawah tetap pinned | scroll | Pill nav bawah (STATEMENT / OPPORTUNITY / SOLUTION / QUESTIONS / SCHEDULE A CALL) tetap pinned sepanjang scroll; anchor STATEMENT → /#statement (terverifikasi) | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 29) |
| 3 | Baris showreel mengetik sendiri + kursor berkedip | auto | Baris showreel mengetik sendiri dengan blok kursor berkedip sampai teks "WHAT IF THE FUTURE OF BMW'S UPGRADING WAS BUILT ON..." (dengan elipsis); jangan dibekukan sebagai teks statis | tidak tercatat | Terverifikasi (sumber: riset) |
| 4 | Kontrol suara di gate | load | Kontrol "Turn sound off" (state ditekan) terlihat di kiri bawah gate, sebelum ada yang diputar; toggle on/off sendiri tidak diuji | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 29) |
| 5 | Titik merah mengikuti kursor | mouse | Titik merah kecil mengikuti kursor di seluruh halaman | tidak tercatat | Terverifikasi (sumber: riset) |
| 6 | Gate diam — tanpa gerakan | load | Di gate TIDAK ADA gerakan: dua screenshot berjarak 5 detik identik, gradien statis; tidak ada teks preloader, animasi logo, atau counter; situs bisa dipakai seketika; gate berisi logo "Northbound 43" dan "BMW" kiri atas serta "[REVERSE RESPONSE FOR INVITATION]" kiri bawah | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 29) |
| 7 | "START ENGINE" hover menyala | hover | Tombol "START ENGINE" sedikit lebih terang/bercahaya saat hover; tidak ada perubahan teks; pill nav tidak diuji hover secara terpisah | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 29) |
| 8 | Visual hero berubah, timer statis | auto | Setelah masuk, visual hero berubah di antara dua screenshot berjarak 5 detik (framing/sudut mobil bergeser, menyiratkan video yang main), sementara timer di layar tetap "00:00/02:12" di keduanya | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 29) |
| 9 | Hero memudar saat scroll | scroll | Satu langkah scroll memudarkan hero ke viewport gradien yang sebagian besar hitam dengan hanya pill nav bawah yang terlihat | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 29) |
| 10 | Sekuens kata pinned satu kata per langkah scroll | scroll | Di bawah "WHAT IF THE FUTURE OF BMW'S UPGRADING WAS BUILT ON...", kata pinned maju satu kata per langkah scroll: "UNDERSTANDING" (dot 1 dari 4) → "PERSONALIZATION" (2 dari 4) → "INTELLIGENCE" (4 dari 4) | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 29) |
| 11 | Section pinned muncul satu per langkah scroll | scroll | Section pinned berikutnya muncul satu per langkah scroll: "04 SOLUTION", "ONE LAYER", "FIVE SURFACES", lalu "COMPOUNDING VALUE" | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 29) |
| 12 | Line-art elips "COMPOUNDING VALUE" tumbuh per scroll | scroll | Gambar line-art elips di "COMPOUNDING VALUE" tumbuh/berubah per langkah scroll | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 29) |
| 13 | Klik nav "SOLUTION" melompat ke celah hitam | klik | Klik "SOLUTION" di nav bawah menyorot pill SOLUTION dan melompatkan posisi scroll (sekuens kata pinned maju ke "INTELLIGENCE", 4 dari 4), tetapi viewport mendarat di celah gradien hitam — konten Solution itu sendiri hanya tercapai dengan scroll lebih lanjut | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 29) |
| 14 | Player/showreel menampilkan "00:00 / 00:00" | load | Klaim lama: player menampilkan "00:00 / 00:00". Live: timer hero membaca "00:00/02:12" dan tidak melacak gerakan visual yang terlihat | tidak tercatat | TIDAK terverifikasi di observasi (observasi live 23 Nov 2026, batch 29) |
| 15 | Showreel video diputar ("WATCH SHOWREEL") | klik | Tombol "WATCH SHOWREEL" tidak diklik (video dengan risiko suara); isi video, durasi, dan poster tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "WATCH SHOWREEL" (dengan suara dimatikan) dan catat isi serta durasi video |
| 16 | Carousel kutipan ("Next quote") | auto/klik | Carousel kutipan (Fase 0) dan tombol "Next quote" tidak tercapai — section scroll-jacked membutuhkan jauh lebih banyak langkah scroll; jumlah kutipan, isi, dan kontrol tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: capai carousel, catat isi kutipan, kontrol, dan apakah berputar otomatis atau diklik |
| 17 | Tab nilai "CUSTOMER VALUE" / "DEALER VALUE" | klik | Tab "CUSTOMER VALUE" / "DEALER VALUE" tidak tercapai; label dan perilaku tab tidak tercatat detail | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tab dan catat label serta perubahan kontennya |
| 18 | Tombol "Explore surface 1" | klik | Tombol "Explore surface 1" (dan surface lainnya) tidak tercapai | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tombol surface dan catat perilakunya |
| 19 | Accordion QUESTIONS | klik | Accordion QUESTIONS tidak tercapai; isi Q&A tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka accordion dan salin tiap pasangan tanya-jawab verbatim |
| 20 | "SCHEDULE A CALL" | klik | "SCHEDULE A CALL" tidak tercapai/diklik | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik dan catat tujuannya |
| 21 | Toggle suara on/off (efek) | klik | "Turn sound off/on" tidak di-toggle; efek toggle terhadap audio tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: toggle suara dan catat perubahan label/state-nya |
| 22 | Gambar mobil/showroom | load | Tidak ada gambar BMW M3 merah yang terlihat live; visual itu hanya dari CSSDA capture; gambar interior dealership ada dalam teks halaman tapi tidak terlihat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: catat gambar mobil/showroom yang tampil dan transisinya |
- Prompt scroll: "SCROLL TO DISCOVER →" vertikal di tepi kanan hero.
- Kartu surface bernomor: 5 kartu (01 WINDOW, 02 PLINTH, 03 WALL, 04 TABLE, 05 SCREEN), tampil sekaligus, bukan accordion.
- Section Q&A: ada di halaman; isi pasangan tanya-jawab tidak tercatat.
- Blok kontak footer: "MAKE THE NEXT Northbound 43" + email + tautan tim.
- Titik merah kecil mengikuti kursor di seluruh halaman.
- State: loading/empty/error/hover tidak tercatat sistematis. Filter/sort/search, pagination/load more/infinite scroll: TIDAK ADA di situs ini.

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian. Satu-satunya alur: gerbang "START ENGINE"
→ hero; klik nav pill → scroll ke section (anchor); klik "WATCH SHOWREEL" → showreel;
klik "SCHEDULE A CALL" → kontak (tujuan anchor persis tidak terverifikasi); klik
"Back to top" → kembali ke atas.

## 10. RESPONSIF
Diamati hanya di DESKTOP. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop.

## 11. YANG TIDAK ADA
Tidak ada form apa pun; tidak ada popup, modal, banner cookie; tidak ada newsletter,
langganan, akun/login, keranjang, checkout, atau harga; tidak ada pagination/load more/
infinite scroll; tidak ada filter/sort/search; tidak ada pengalih bahasa; tidak ada toggle
gelap/terang (tema gelap saja); tidak ada baris copyright/alamat/tanggal di footer yang tercatat.

## 12. YANG BELUM PASTI
- Isi Q&A "06 — QUESTIONS": hanya tercatat sebagai "dalam teks halaman" tanpa kutipan lengkap — JANGAN dikarang; perlu observasi ulang.
- Section "05": penomoran melompat 04 → 06; judul dan isi section 05 tidak tercatat.
- Penempatan persis heading "THE OPPORTUNITY" relatif terhadap section 02 dan 03.
- Href anchor nav OPPORTUNITY, SOLUTION, QUESTIONS, SCHEDULE A CALL — hanya STATEMENT /#statement yang terverifikasi satu per satu; tujuan anchor "SCHEDULE A CALL" belum terverifikasi.
- Posisi persis toggle suara on/off.
- Carousel kutipan dan tab nilai Customer/Dealer (Fase 0): jumlah, isi, label, dan perilaku tidak tercatat detail.
- Video showreel: konten, durasi, dan poster tidak terverifikasi (player tetap 00:00/00:00).
- Gambar mobil/showroom: TIDAK ADA gambar BMW M3 merah yang terlihat live; visual itu hanya dari CSSDA capture. Gambar interior dealership ada dalam teks halaman tapi tidak terlihat.
- Kata "feels" tercatat memakai serif italic ringan, tetapi kalimat persis yang memuatnya tidak dikutip — jangan karang kalimatnya.
- URL persis tautan LinkedIn, tautan tim, tautan London/Liverpool, dan bentuk lengkap URL northbound43.example tidak tercatat.
- Hex warna adalah perkiraan visual; nama font tidak dipublikasikan.
- Layout tablet/mobile — belum terverifikasi.
- Foto/video berhak cipta: pakai stand-in gradien gelap dan catat sebagai perbedaan.
- Revisi 23 Nov 2026 (observasi live batch 29) — konflik dengan observasi lama:
  - Timer hero live "00:00/02:12", BUKAN "00:00 / 00:00" (§8A baris 14 TIDAK terverifikasi); timer tidak melacak gerakan visual hero. Instruksi "00:00 / 00:00 tetap begitu" di ATURAN PALING PENTING ikut terbantah untuk timer hero — pakai "00:00/02:12".
  - Klik nav "SOLUTION" tidak mendarat di konten Solution yang terlihat — mendarat di celah gradien hitam; konten Solution hanya tercapai dengan scroll lebih lanjut.
  - Kontrol suara gate "Turn sound off" (ditekan) sebelum ada yang diputar; efek toggle belum teramati.
  - Gate berisi logo "Northbound 43" dan "BMW" kiri atas serta kontrol suara kiri bawah (bertentangan dengan klaim lama "tidak ada elemen lain di gerbang"); gate ditutup seketika saat "START ENGINE" diklik (wording lama "memudar … transisi singkat" tidak terkonfirmasi).
  - Gate adalah sound-gated entry — JANGAN bangun autoplay dengan suara; "WATCH SHOWREEL" tidak diklik karena risiko suara.
  - Belum teramati (scroll-jacked): tab "CUSTOMER VALUE" / "DEALER VALUE", tombol "Explore surface 1", carousel "Next quote", accordion QUESTIONS, "SCHEDULE A CALL".

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah" di luar spesifikasi.
- Homepage: satu halaman panjang sesuai urutan section di atas, self-contained (inline CSS+JS).
- Entry gate "NEXT [START ENGINE] Northbound 43" + "[REVERSE RESPONSE FOR INVITATION]" wajib ada dan berfungsi (klik → gerbang memudar, hero/nav muncul).
- Showreel: baris mengetik sendiri dengan kursor berkedip + player 00:00/00:00 + fullscreen.
- Section 01–06 + nav pill sticky bawah + toggle suara + footer, sesuai spesifikasi.
- Gambar mobil/showroom memakai stand-in gradien gelap; catat sebagai perbedaan di laporan verifikasi.
- Isi Q&A yang tidak tercatat: tampilkan heading + penanda jujur, JANGAN mengarang Q&A.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi section. Buat laporan perbedaan dengan format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas (Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah, tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi, tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-bmwf3-com-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-bmwf3-com-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-bmwf3-com-final.md` — file ini.
4. Replika hasil build: `bmwf3-com/index.html`.
