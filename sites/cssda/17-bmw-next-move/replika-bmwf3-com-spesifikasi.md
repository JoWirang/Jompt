# SPESIFIKASI REPLIKA — Northbound 43
# URL: https://northbound43.example
# JENIS SITUS: Company profile / landing page — pitch/proposal satu halaman ("Reverse Response for Invitation", Northbound 43 Proposal oleh Northbound 43 untuk BMW)
# Tanggal observasi: 22 Nov 2026, 19:17–19:28 WIB (browser, Environment 1, 11 menit)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: cssda-research-2-2026-11-22.md bagian "7. Northbound 43" (observasi live
# Fase 1) + cssda-fase-0-batch2-2026-11-22.md bagian "17. Northbound 43" (Fase 0).
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

## 1. IDENTITAS
- Nama situs: Northbound 43 — F3 Northbound 43 (Northbound 43)
- URL: https://northbound43.example
- JENIS SITUS: Company profile / landing page — pitch/proposal satu halaman ("Reverse Response for Invitation", Northbound 43 Proposal oleh Northbound 43 untuk BMW). Bukan toko, bukan blog, bukan portofolio, bukan SaaS.
- CSSDA: https://northbound43.example
- Award: Website of the Day 5 Nov 2026; final judge score 8.29; public UI 8.26, UX 8.26, INN 8.36 (16 votes). Designer: Northbound 43, UK. Category: Automotive. Tags (CSSDA): One page, Parallax, Video/Sound.
- CSSDA "About": "An immersive digital concept exploring the future of the BMW dealership experience."
- Kutipan di halaman detail CSSDA: "Next Northbound 43 is our next bet, a proof-of-concept for what the intelligent showroom looks like for the customers, and for the dealership behind them."
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: SATU HALAMAN. Nav semuanya anchor dalam halaman homepage: STATEMENT /#statement, OPPORTUNITY, SOLUTION, QUESTIONS, SCHEDULE A CALL. (Hanya href STATEMENT — /#statement — yang terverifikasi satu per satu; href anchor lainnya mengikuti pola nav yang sama, lihat §12.)
- Section bernomor (sesuai catatan observasi): 01 Statement, 02 Customers (kutipan pelanggan), 03 Dealerships, 04 Solution (5 "surfaces"), 06 Questions (FAQ). Perhatikan: penomoran melompat dari 04 ke 06 — section "05" tidak tercatat dalam observasi ini (lihat §12).
- Footer: northbound43.example (eksternal), tautan LinkedIn, "Back to top".
- Halaman utama (ditiru dulu, dan satu-satunya halaman): homepage — hero "NEXT Northbound 43" dengan tombol START ENGINE + Statement + Solution + Questions.
- Tidak ada login/paywall di mana pun.
- Sifat konten: copy STATIS dengan elemen interaktif — pemutar video showreel (WATCH SHOWREEL, dengan fullscreen), toggle suara on/off, carousel kutipan, dan tab nilai Customer/Dealer (Fase 0). Beberapa gambar gagal dimuat di browser ini. Bahasa Inggris saja; tema gelap, tanpa toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: hitam seluruhnya ~#000000 (perkiraan)
- Teks utama: putih ~#FFFFFF
- Teks sekunder: abu sedang ~#8A8A8A (perkiraan)
- Garis/divider: abu gelap ~#2A2A2A (perkiraan)
- Satu aksen kuat: merah glossy ~#E10600 (perkiraan) — dipakai pada: pill tombol "START ENGINE" dan titik kecil yang mengikuti kursor
- Glow samar di area showreel: biru samar ~#1E3A8A (perkiraan) dan merah samar ~#E10600 (perkiraan) di atas latar hitam
- CSSDA capture (dilabeli sebagai itu, bukan observasi live): hero yang dimaksud menampilkan BMW M3 merah di showroom gelap.

## 4. TIPOGRAFI
- Tiga gaya huruf (nama font tidak dipublikasikan — jangan karang nama font; pakai grotesque sans / serif / mono sistem yang mirip):
  1. Display: grotesque sans BESAR, BERAT, TIGHTLY TRACKED (huruf rapat) — dipakai untuk "NEXT Northbound 43" dan heading section ("STATEMENT", "THE SHOWROOM IS BROKEN", "THE OPPORTUNITY", "THE SOLUTION"). Huruf kapital semua untuk heading section.
  2. Sans kecil: sans uppercase kecil dan rapi — dipakai untuk navigasi dan label ("STATEMENT", "OPPORTUNITY", "SOLUTION", "QUESTIONS", "SCHEDULE A CALL").
  3. Serif italic ringan: dipakai untuk kata "intelligence" dan kata "feels".
  4. Mono-style: dipakai untuk baris showreel dan baris footer "CRAFTED BY PASSION / DRIVEN BY INNOVATION".
- Radius sudut: pill membulat penuh pada tombol "START ENGINE" (glossy red pill); tombol "SCHEDULE A CALL" ber-outline.
- Bayangan: tidak ada bayangan yang tercatat, kecuali glow samar biru/merah di area showreel.

## 5. LAYOUT UMUM
- Full-bleed, satu halaman panjang, latar hitam seluruhnya.
- Entry gate: satu layar penuh hitam sebelum masuk ke situs (lihat §7.1).
- Hero: satu viewport penuh setelah masuk (lihat §7.2).
- Nav pill section (STATEMENT / OPPORTUNITY / SOLUTION / QUESTIONS / SCHEDULE A CALL) menjadi sticky di BAWAH saat scroll masuk ke section Statement.
- Section bernomor 01–06 tersusun vertikal dari atas ke bawah, masing-masing dengan label nomor ("01 — STATEMENT", dst).
- Titik merah kecil mengikuti kursor di seluruh halaman.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Entry gate — "NEXT [START ENGINE] Northbound 43" + "[REVERSE RESPONSE FOR INVITATION]"
2. Hero — "Northbound 43" / "SCHEDULE A CALL" / "NEXT Northbound 43" / paragraf intro / "WATCH SHOWREEL" / "SCROLL TO DISCOVER →" / "CRAFTED BY PASSION / DRIVEN BY INNOVATION"
3. Showreel — baris yang mengetik sendiri + player 00:00 / 00:00
4. 01 — STATEMENT — "THE SHOWROOM IS BROKEN"
5. 02 — CUSTOMERS
6. 03 — DEALERSHIPS
7. 04 — THE SOLUTION — "Meet Next Northbound 43 — the intelligent Showroom" + 5 surfaces
8. 06 — QUESTIONS — "Your questions, answered"
9. Footer — "MAKE THE NEXT Northbound 43" + kontak + tautan tim + "Northbound 43" (London / Liverpool) + "Back to top"

## 7. PER SECTION
### 7.1 Entry gate
- Layar hitam penuh, tanpa scroll.
- Tengah: "NEXT [tombol merah START ENGINE] Northbound 43" dalam tipe putih raksasa — tombol "START ENGINE" adalah pill merah glossy yang duduk di antara kata "NEXT" dan "Northbound 43" pada baris judul yang sama.
- Bawah: "[REVERSE RESPONSE FOR INVITATION]" (dengan kurung siku).
- TIDAK ADA elemen lain yang tercatat di gerbang (tidak ada logo, tidak ada teks lain).

### 7.2 Hero (setelah masuk)
- Kiri atas: "Northbound 43".
- Kanan atas: tombol outline "SCHEDULE A CALL".
- Judul raksasa: "NEXT Northbound 43" (tipe putih raksasa).
- Paragraf intro (verbatim): "Next Northbound 43 is our next bet, a proof-of-concept for what the intelligent showroom looks like for the customers, and for the dealership behind them."
- Tombol putih: "WATCH SHOWREEL".
- Tepi kanan, vertikal: "SCROLL TO DISCOVER →" (prompt scroll).
- Baris footer hero (mono-style, dengan ikon bendera kotak-kotak): "CRAFTED BY PASSION / DRIVEN BY INNOVATION".
- Visual yang dimaksud (CSSDA capture, BUKAN observasi live): BMW M3 merah di showroom gelap. Live, gambar mobil/showroom tidak tampil (lihat §12).

### 7.3 Showreel
- Baris (mono-style) yang mengetik sendiri dengan blok kursor berkedip (verbatim, termasuk elipsis di akhir): "WHAT IF THE FUTURE OF BMW'S UPGRADING WAS BUILT ON..."
- Player menampilkan "00:00 / 00:00" di atas latar hitam dengan hanya glow biru/merah samar.
- Player punya kontrol fullscreen (Fase 0).
- Video showreel TIDAK tampil visual saat observasi — player tetap di 00:00/00:00 (lihat §12).

### 7.4 01 — STATEMENT
- Label: "01 — STATEMENT".
- Heading (kapital semua): "THE SHOWROOM IS BROKEN".
- Paragraf (verbatim): "The Showroom is BMW's highest stakes moment and it's least intelligent. While the cars got smarter, the Showroom stayed the same. Every conversation starts from scratch. Every question is answered by memory, every recommendation by instinct, not intelligence. That gap is the opportunity."
- Kata "intelligence" tampil dalam serif italic ringan (lihat §4).

### 7.5 02 — CUSTOMERS
- Label: "02 — CUSTOMERS".
- Paragraf (verbatim): "Customers arrive informed, impatient and expectant. They expect showrooms to know them, to advise them, to respond to them the way their phone does. Today, they don't."
- Fase 0 mencatat adanya carousel kutipan di situs ini; detail carousel (jumlah kutipan, kontrol) tidak tercatat (lihat §12).

### 7.6 03 — DEALERSHIPS
- Label: "03 — DEALERSHIPS".
- Paragraf (verbatim): "And the cost of guessing is everywhere. Time is lost. Opportunities are missed. And dealers hold knowledge in their heads that leaves with them at the end of the day."
- Heading grup: "THE OPPORTUNITY" tercatat sebagai heading section (lihat §4) — kelompok section 02–03 adalah bagian Opportunity sesuai nav (OPPORTUNITY). Penempatan persis heading "THE OPPORTUNITY" relatif terhadap 02/03 tidak tercatat terpisah (lihat §12).
- Fase 0 mencatat adanya tab nilai Customer/Dealer di situs ini; label dan perilaku tab tidak tercatat detail (lihat §12).

### 7.7 04 — THE SOLUTION
- Label: "04 — THE SOLUTION".
- Heading (verbatim): "Meet Next Northbound 43 — the intelligent Showroom".
- Paragraf (verbatim): "A showroom that knows every customer, understands every car and remembers every conversation. It's not a new system. It's a new layer of intelligence that sits across every surface of the showroom."
- Lima surfaces — kartu bernomor, masing-masing dengan nomor, nama, dan kalimat (verbatim):
  - "01 — WINDOW: The Window knows. In the window, a live showroom feed and a real-time display turn the passing trade into footfall."
  - "02 — PLINTH: The Plinth understands. A customer steps onto the plinth and is immediately recognised — greeted by name and guided by their history."
  - "03 — WALL: The Wall remembers. A digital canvas that visualises every interaction, every model, every choice — instantly."
  - "04 — TABLE: The Table advises. At the table, a customer and a Product Genius compare configurations, finance options and timelines together."
  - "05 — SCREEN: The Screen personalises. A screen that shows the right car, the right offer, the right moment — tailored to the person standing in front of it."

### 7.8 06 — QUESTIONS
- Label: "06 — QUESTIONS".
- Heading (verbatim): "Your questions, answered".
- Q&A ada "dalam teks halaman" menurut catatan observasi, TETAPI tidak ada satu pun pasangan tanya-jawab yang dikutip lengkap dalam catatan — isi Q&A TIDAK tercatat (lihat §12). JANGAN dikarang.

### 7.9 Footer
- Heading (verbatim): "MAKE THE NEXT Northbound 43".
- Sub-teks (verbatim): "Tell us where to start. We'll take it from there."
- Email (verbatim): "hello@northbound43.example".
- Tautan tim (nama-nama, verbatim, berurutan): Dan, Adam, Jack, Kieran, Adam R, Joe, Rob, Aimee, Ash, Dan S, Matt W.
- "Northbound 43" dengan tautan untuk London dan Liverpool.
- Tautan LinkedIn (URL tidak tercatat — lihat §12).
- Tautan eksternal: northbound43.example.
- Tautan "Back to top".
- TIDAK ADA teks footer lain yang tercatat (tidak ada baris copyright, tidak ada alamat, tidak ada tanggal di footer).

## 8. KOMPONEN & INTERAKSI
- Entry gate "START ENGINE": mengklik "START ENGINE" masuk ke situs — gerbang memudar, hero/nav muncul setelah transisi singkat. Gerbang TETAP gerbang; jangan diubah menjadi hero biasa atau dihapus.
- Nav pill sticky section (STATEMENT / OPPORTUNITY / SOLUTION / QUESTIONS / SCHEDULE A CALL): menjadi sticky di BAWAH saat scroll masuk ke section Statement. Anchor: STATEMENT → /#statement (terverifikasi); sisanya mengikuti pola anchor (lihat §12).
- Tombol "WATCH SHOWREEL": menuju/membuka showreel (player 00:00/00:00, dengan fullscreen).
- Toggle suara: on/off (Fase 0). Posisi persis tidak tercatat (lihat §12).
- Prompt scroll: "SCROLL TO DISCOVER →" vertikal di tepi kanan hero.
- Baris showreel: mengetik sendiri dengan blok kursor berkedip — JANGAN dibekukan sebagai teks statis. Teks akhir yang bisa dibaca: "WHAT IF THE FUTURE OF BMW'S UPGRADING WAS BUILT ON..." (dengan elipsis).
- Kartu surface bernomor: 5 kartu (01 WINDOW, 02 PLINTH, 03 WALL, 04 TABLE, 05 SCREEN), tampil sebagai daftar/section — pola tampil sekaligus, bukan accordion (tidak ada perilaku buka/tutup yang tercatat).
- Section Q&A: ada di halaman; isi pasangan tanya-jawab tidak tercatat.
- Blok kontak footer: "MAKE THE NEXT Northbound 43" + email + tautan tim.
- Titik merah kecil mengikuti kursor di seluruh halaman.
- State komponen: loading state / empty state / error state / hover state tidak tercatat sistematis. Filter/sort/search: tidak ada di situs ini. Pagination/load more/infinite scroll: tidak ada di situs ini.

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
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini.
- Satu-satunya alur: gerbang "START ENGINE" → masuk ke hero; klik nav pill → scroll ke section (anchor); klik "WATCH SHOWREEL" → showreel; klik "SCHEDULE A CALL" → kontak (tujuan anchor persis tidak terverifikasi — lihat §12); klik "Back to top" → kembali ke atas.
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (browser, Environment 1). Layout tablet dan mobile BELUM TERVERIFIKASI — tidak ada viewport tablet/mobile yang tersedia di sesi observasi ini. Jangan asumsikan layout mobile dari layout desktop. (Tidak ada menu hamburger yang tercatat di ukuran desktop; apakah muncul di mobile BELUM TERVERIFIKASI.)

## 11. YANG TIDAK ADA
- Tidak ada form apa pun (tidak ada form kontak, kotak pencarian, signup newsletter, form login).
- Tidak ada popup, modal, atau banner persetujuan cookie yang tercatat selama kunjungan.
- Tidak ada newsletter, langganan, akun/login, keranjang, checkout, atau harga (tidak ada angka harga yang tercatat di situs ini).
- Tidak ada pagination, "load more", atau infinite scroll; tidak ada filter/sort/search.
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang (tema gelap saja).
- Tidak ada tombol "back to top" selain tautan "Back to top" di footer (itu satu-satunya yang tercatat).
- Tidak ada baris copyright / alamat / tanggal di footer yang tercatat.

## 12. YANG BELUM PASTI
- Isi Q&A section "06 — QUESTIONS": hanya tercatat sebagai "dalam teks halaman" tanpa satu pun kutipan lengkap. Pasangan tanya-jawab TIDAK BOLEH dikarang — perlu observasi ulang dan penyalinan verbatim tiap Q&A sebelum replika bisa lengkap.
- Section "05": penomoran melompat dari "04 — THE SOLUTION" ke "06 — QUESTIONS". Apa isi section 05 (judul, teks) tidak tercatat — perlu observasi ulang.
- Penempatan persis heading "THE OPPORTUNITY" relatif terhadap section 02 dan 03 — tercatat sebagai heading section, tapi posisi persisnya tidak tercatat terpisah.
- Href anchor nav OPPORTUNITY, SOLUTION, QUESTIONS, SCHEDULE A CALL — hanya STATEMENT /#statement yang terverifikasi satu per satu; sisanya mengikuti pola anchor (mis. #opportunity, #solution, #questions) dan belum diverifikasi satu per satu. Tujuan anchor "SCHEDULE A CALL" (footer kontak atau lain) juga belum terverifikasi.
- Posisi persis toggle suara on/off — tercatat ada, posisinya tidak tercatat.
- Carousel kutipan (Fase 0): jumlah kutipan, isi kutipan tambahan, dan kontrol carousel tidak tercatat. Tab nilai Customer/Dealer (Fase 0): label persis dan perilaku tab tidak tercatat detail.
- Video showreel: konten video tidak tampil (player tetap 00:00/00:00 di atas latar hitam dengan glow biru/merah samar). Isi video, durasi, dan poster tidak terverifikasi.
- Gambar mobil/showroom: TIDAK ADA gambar BMW M3 merah yang terlihat live; visual itu hanya dari CSSDA capture. Gambar interior dealership ada dalam teks halaman tapi tidak terlihat. Semua gambar gagal dimuat sebagian di browser observasi.
- Kata "feels" tercatat memakai serif italic ringan (lihat §4), tetapi kalimat persis yang memuat kata itu tidak dikutip dalam catatan observasi — jangan karang kalimatnya.
- URL persis tautan LinkedIn, tautan tim (Dan, Adam, Jack, Kieran, Adam R, Joe, Rob, Aimee, Ash, Dan S, Matt W), dan tautan London/Liverpool di bawah "Northbound 43" tidak tercatat — hanya nama/teks tautannya yang tercatat.
- URL persis tautan eksternal northbound43.example tidak tercatat bentuk lengkapnya (hanya teks "northbound43.example").
- Hex warna adalah perkiraan visual dari screenshot/catatan — bukan nilai dari stylesheet. Nama font tidak dipublikasikan.
- Layout tablet/mobile — belum terverifikasi.
- Foto/gambar berhak cipta: gambar mobil/showroom tidak bisa disalin mentah — replika memakai stand-in gradien gelap dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Konten dinamis: tidak ada harga live, stok, atau feed yang tercatat di situs ini; showreel adalah satu-satunya elemen media dan tidak ter-render.
- Revisi 23 Nov 2026 (observasi live batch 29, inspeksi-animasi-fase2-batch29-2026-11-23.md) — konflik dengan observasi lama:
  - Timer hero live membaca "00:00/02:12", BUKAN "00:00 / 00:00" seperti klaim lama (§8A baris 14 TIDAK terverifikasi); timer tidak melacak gerakan visual hero yang terlihat berubah antar screenshot.
  - Klik nav "SOLUTION" tidak mendarat di konten Solution yang terlihat — viewport mendarat di celah gradien hitam; konten Solution hanya tercapai dengan scroll lebih lanjut.
  - Kontrol suara gate membaca "Turn sound off" (state ditekan) sebelum ada yang diputar; efek toggle on/off belum teramati (tidak di-toggle).
  - Gate berisi logo "Northbound 43" dan "BMW" kiri atas serta kontrol suara kiri bawah — bertentangan dengan §7.1 lama ("TIDAK ADA elemen lain yang tercatat di gerbang"); §7.1 perlu diperbaiki pada revisi berikutnya.
  - Gate ditutup seketika saat "START ENGINE" diklik; wording lama "gerbang memudar … setelah transisi singkat" tidak terkonfirmasi live (durasi fade tidak tercatat).
  - Gate adalah sound-gated entry ("Turn sound off" sudah ditekan sebelum ada yang diputar; "WATCH SHOWREEL" tidak diklik karena risiko suara) — JANGAN bangun autoplay dengan suara.
  - Belum teramati karena section scroll-jacked membutuhkan jauh lebih banyak langkah scroll: tab "CUSTOMER VALUE" / "DEALER VALUE", tombol "Explore surface 1", carousel "Next quote", accordion QUESTIONS, "SCHEDULE A CALL".
