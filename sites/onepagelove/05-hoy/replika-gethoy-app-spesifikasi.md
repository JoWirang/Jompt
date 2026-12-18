# SPESIFIKASI REPLIKA — Ridgeline 382 (ridgeline382.example)
# URL: https://ridgeline382.example
# JENIS SITUS: Company profile / landing page (satu halaman panjang + 1 halaman sekunder changelog)
# Tanggal observasi: 22 Nov 2026 (Fase 1: 14:44–14:59 WIB; Fase 0: 19:30–19:44 WIB, desktop)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Research menegaskan: tidak ada hex yang terlihat di situs mana pun — warna
# dideskripsikan seperti yang terlihat, tidak pernah diinventarisasi.
# Sumber: ~/workspace/design-prompts/onepagelove-research-2026-11-22.md (bagian 5 Ridgeline 382,
# sumber utama isi/teks — Fase 1) dan
# ~/workspace/replika-website/onepagelove-fase-0-batch1-2026-11-22.md (bagian 05 Ridgeline 382 — Fase 0).

---

## 1. IDENTITAS
- Nama situs: Ridgeline 382
- URL: https://ridgeline382.example
- JENIS SITUS: Company profile / landing page — satu halaman panjang yang mempresentasikan satu produk (aplikasi file-sharing dari Mac menu bar untuk tim kecil, berbasis CloudVault, tanpa sign-up) untuk satu perusahaan/pembuat. Bukan toko, bukan blog, bukan portofolio, bukan SaaS/dashboard.
- Tagline produk (dari Fase 0): "Drop anything to anyone".
- Tanggal observasi: 22 Nov 2026
- Gallery: https://ridgeline382.example (published 17 Nov 2026, by Dario Kent typeface San Francisco; style Minimal, Scroll Effects; White).

## 2. PETA SITUS
- Arsitektur: SATU HALAMAN utama + DUA halaman sekunder (menurut Fase 0). Tidak ada login, paywall, atau langganan di mana pun (eksplisit: "No sign-up. Just your CloudVault.").
- Halaman utama (ditiru dulu): Homepage — https://ridgeline382.example — semua section dicapai lewat scroll; nav atas berisi tautan "follow on Chirp" (eksternal), "what's new 1.0.1" (/changelog), "Buy Pro" (anchor #pricing).
- Halaman 2: Changelog — https://ridgeline382.example — dicapai dari nav atas "what's new 1.0.1" dan dari footer "What's new". Isi changelog TIDAK terekam verbatim dalam observasi ini — jangan dikarang (lihat §12).
- Halaman 3 (menurut Fase 0): Terms — https://ridgeline382.example — dicapai dari footer "Terms"; Privacy — https://ridgeline382.example — dicapai dari footer "Privacy" (anchor di halaman Terms). Isi kedua halaman legal ini TIDAK terekam verbatim dalam observasi ini — jangan dikarang (lihat §12).
- Hierarki: homepage halaman primer; Changelog dan Terms/Privacy halaman sekunder. Urutan replikasi: homepage, lalu Changelog (Terms/Privacy hanya dicatat keberadaannya; tidak dibangun isinya karena tidak terekam).
- Tautan eksternal (tercatat): "follow on Chirp" (tautan eksternal ke X; URL persisnya tidak terekam), "Follow @ridgeline382 on Chirp" (footer; handle @ridgeline382), email "Say hello: hello@ridgeline382.example" (mailto:hello@ridgeline382.example — href mailto: tidak diverifikasi satu per satu; alamatnya terverifikasi sebagai teks).
- Sifat konten: STATIS (teks dan harga tetap). Satu-satunya elemen dinamis: (1) jam live di mockup menu-bar yang menunjukkan waktu saat ini (teramati "14:53"), (2) animasi scroll-driven (bidang avatar, potret tengah, fragmen UI, caption). Tidak ada harga live, stok, feed, atau data API. Tidak ada video, audio, peta, 3D, atau embed. Bahasa: Inggris saja, tidak ada pengalih bahasa. Mode terang saja, tidak ada toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: putih ~#FFFFFF (perkiraan)
- Teks utama: hitam ~#000000 (perkiraan)
- Teks isi kecil: abu-abu ~#666666–#777777 (perkiraan)
- Warna hanya muncul pada foto/inisial avatar melingkar dan satu titik kecil pada wordmark:
  - Kuning (inisial avatar "SF", "BG", "BI") ~#FFD400–#F5C518 (perkiraan)
  - Cyan (inisial avatar "ME", "EH") ~#00C8E0–#22D3EE (perkiraan)
  - Merah (inisial avatar "LG") ~#E53935–#EF4444 (perkiraan)
  - Titik kecil oranye/kuning pada wordmark "Ridgeline 382" ~#FF9500–#FFB800 (perkiraan)
- Foto: potret fotografis (foto Dario: langit biru, rambut pirang) dan foto-foto avatar lainnya.
- Tombol: hitam solid (pill "Download", "Download for Mac") dengan teks putih.
- Kartu: putih dengan bayangan halus (subtle shadow).
- Tidak ada warna aksen lain yang teramati di situs ini.

## 4. TIPOGRAFI
- Satu keluarga font: system sans (system sans the platform) — tercatat di Gallery dan di research.
- Headline: SANGAT BESAR dan BOLD (teramati) — "Drop anything to anyone from your Mac menu bar".
- Body: ukuran kecil, berat regular (teramati), warna abu-abu.
- Tombol: teks putih di pill hitam, berat medium (teramati).
- Tidak ada nama font lain yang dipublikasikan — jangan karang nama font; pakai San Francisco / system sans (system-ui) yang mirip.
- Radius sudut: besar/membulat — avatar lingkaran penuh, tombol pill, kartu membulat halus.
- Bayangan: ada — bayangan halus (soft shadow) pada avatar melingkar dan kartu putih.
- Divider: tidak ada garis pemisah tebal yang tercatat; pemisah antar-section adalah ruang putih yang besar.

## 5. LAYOUT UMUM
- Satu halaman panjang, latar putih, kolom konten terpusat dengan ruang putih yang sangat lapang.
- Header: satu baris — wordmark "Ridgeline 382" kiri, tombol pill hitam "Download" kanan. Di bawah header ada banner "Ridgeline 382 1.0".
- Hero: bidang avatar melingkar mengambang di atas putih, dengan foto melingkar besar di tengah.
- Section-section berikutnya mengikuti urutan di §6, masing-masing dengan ruang putih besar di antaranya.
- Tidak ada sidebar, tidak ada menu hamburger yang teramati di ukuran desktop.
- Jarak antar-section: besar/lapang (whitespace generos, sesuai gaya Minimal).

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Header (fixed? — tidak tercatat; lihat §12) — wordmark "Ridgeline 382" kiri, tombol pill hitam "Download" kanan; nav atas "follow on Chirp", "what's new 1.0.1", "Buy Pro" (dari Fase 0)
2. Banner "Ridgeline 382 1.0" di bawah header — "Try Ridgeline 382 1.0 — download the app for macOS 26 or later." dengan "Download for Mac" dan "iPhone and iPad coming soon"
3. Hero — bidang avatar melingkar mengambang + foto melingkar besar Dario di tengah + headline "Drop anything to anyone from your Mac menu bar"
4. Demonstrasi scroll-driven aplikasi menu-bar — fragmen UI mengambang (ikon menu-bar, jam live "14:53", ikon battery dan toggle) dengan caption yang muncul berurutan
5. "Your people, right in your menu bar" (small search/face panel)
6. "Drop anything to anyone." dengan kartu fitur ("Your people", "Groups", "Recents", "Drop zones", "Files, links, notes, and more", "Drop a file / Paste a link / Write a note / Make a checklist")
7. Pricing — "Free for 3 people, $29 for everyone else" (Free $0 / Pro $29, "Works on: Mac, iPhone, iPad")
8. FAQ accordion (7 pertanyaan)
9. Footer — "Built by Dario" (juga Monolith), "What's new", "Terms", "Privacy", "Follow @ridgeline382 on Chirp", "Say hello: hello@ridgeline382.example", "macOS 26+ · iOS & iPadOS 26+"
Halaman Changelog (/changelog): isi tidak terekam verbatim — hanya penanda (lihat §7.10 dan §12).
CATATAN: Fase 0 menyebut ada section "How it works" di homepage, tetapi teks/judul verbatim-nya tidak terekam di research. Kemungkinan berkorespondensi dengan kartu "Drop a file / Paste a link / Write a note / Make a checklist" di §7.6 — lihat §12. Jangan menambah section "How it works" terpisah di luar urutan di atas.

## 7. PER SECTION
### 7.1 Header
- Kiri: wordmark "Ridgeline 382" — lingkaran hitam dengan "Ridgeline 382" putih di dalamnya dan titik oranye/kuning kecil.
- Kanan: tombol pill hitam "Download".
- Nav atas (dari Fase 0, urutan seperti tercatat): "follow on Chirp" (eksternal), "what's new 1.0.1" (/changelog), "Buy Pro" (anchor #pricing).
- Susunan persis nav terhadap tombol "Download" TIDAK terekam (research hanya mencatat wordmark + tombol Download; Fase 0 hanya mencatat ketiga tautan nav) — lihat §12.
- Tidak ada: kolom pencarian, ikon keranjang/akun, pengalih bahasa, hamburger (di desktop).

### 7.2 Banner "Ridgeline 382 1.0" (di bawah header)
- Teks (verbatim): "Try Ridgeline 382 1.0 — download the app for macOS 26 or later."
- Elemen: "Download for Mac" dan "iPhone and iPad coming soon".
- "Download for Mac" adalah tautan/tombol unduh untuk Mac; "iPhone and iPad coming soon" adalah teks penanda (bukan tombol unduh aktif) — status persisnya sebagai tautan atau teks tidak terekam (lihat §12).

### 7.3 Hero
- Visual: bidang avatar melingkar mengambang di atas latar putih — avatar melingkar besar-besar (foto dan inisial berwarna) tersebar di sekeliling; di tengah ada foto melingkar besar Dario (langit biru, rambut pirang).
- Inisial avatar yang teramati (verbatim): kuning "SF", cyan "ME", merah "LG", kuning "BG", kuning "BI", cyan "EH" — plus potret fotografis (termasuk foto Dario di tengah).
- Headline (verbatim, besar dan bold): "Drop anything to anyone from your Mac menu bar"
- Sub-teks hero: body kecil abu-abu — teks persisnya TIDAK terekam di research (lihat §12). Satu-satunya kalimat pendek yang tercatat eksplisit di Fase 0: "No sign-up. Just your CloudVault." — posisinya di halaman tidak terekam; di replika ditempatkan sebagai sub-teks hero dan dicatat sebagai penempatan yang belum terverifikasi (lihat §12).
- Tombol di hero: tidak ada tombol tambahan yang tercatat di hero selain tombol "Download" di header (dan "Download for Mac" di banner).
- Perilaku scroll: foto melingkar besar di tengah mengecil/mengarah ke tengah saat scroll; bidang avatar mengambang dan menyatu (converges) saat scroll.

### 7.4 Demonstrasi scroll-driven aplikasi menu-bar
- Halaman menjadi demonstrasi scroll-driven aplikasi menu-bar: fragmen UI mengambang (ikon menu-bar, jam live, ikon battery dan toggle) dan caption teks muncul berurutan mengikuti posisi scroll (scroll-controlled storytelling).
- Jam live di mockup menu-bar menunjukkan waktu saat ini — teramati "14:53" (waktu saat observasi; jam ini LIVE, bukan teks statis).
- Teks caption yang muncul berurutan TIDAK terekam verbatim di research (lihat §12) — jangan dikarang.
- Tidak ada: video, tombol yang bisa diklik di dalam mockup, atau kontrol interaktif lain yang tercatat.

### 7.5 "Your people, right in your menu bar"
- Judul (verbatim): "Your people, right in your menu bar"
- Komponen: small search/face panel (panel kecil berisi pencarian dan wajah/avatar).
- Teks isi tambahan di section ini TIDAK terekam verbatim (lihat §12).

### 7.6 "Drop anything to anyone." — kartu fitur
- Judul (verbatim): "Drop anything to anyone."
- Kartu fitur (judul + isi seperti tercatat):
  - "Your people" — "One place for all the people you drop stuff to"
  - "Groups"
  - "Recents"
  - "Drop zones"
  - "Files, links, notes, and more"
  - "Drop a file" / "Paste a link" / "Write a note" / "Make a checklist" (empat aksi drop)
- Teks isi untuk kartu "Groups", "Recents", "Drop zones", dan "Files, links, notes, and more" TIDAK terekam verbatim (hanya judulnya) — lihat §12. Jangan mengarang sub-teksnya.
- Bentuk kartu: kartu putih dengan bayangan halus (subtle shadow); inisial avatar berupa cakram kecil berwarna.

### 7.7 Pricing — "Free for 3 people, $29 for everyone else"
- Judul section (verbatim): "Free for 3 people, $29 for everyone else"
- Tier Free (verbatim): "Free $0" — "For trying it out" — "Up to 3 channels"
- Tier Pro (verbatim): "Pro $29" — "$39 was, for a limited time" — "Unlimited channels"
- Baris (verbatim): "Works on: Mac, iPhone, iPad"
- PENTING — KONFLIK HARGA DENGAN FASE 0 (lihat §12): Fase 0 mencatat "Pricing: Free / Pro $3.99 per bulan atau $29.99 per tahun". Spesifikasi ini mengikuti research (Fase 1) sebagai otoritatif untuk isi: Pro $29 (dengan "$39 was, for a limited time"). Angka Fase 0 TIDAK dipakai di build; konfliknya dicatat di §12.
- Tidak ada: tabel perbandingan fitur yang detail, tombol checkout, atau harga lain yang tercatat.

### 7.8 FAQ accordion (7 pertanyaan)
- Model: accordion (klik untuk buka, sisanya tersembunyi) — 7 pertanyaan.
- Isi ketujuh pertanyaan (judul maupun jawaban) TIDAK terekam verbatim di research (lihat §12) — jangan dikarang. Di replika, ketujuh baris accordion ditampilkan dengan penanda "[Question not captured verbatim]" dan jumlahnya tetap 7.
- Judul section FAQ (jika ada) tidak terekam — jangan menambah judul karangan.

### 7.9 Footer
- Teks/tautan (verbatim, seperti tercatat):
  - "Built by Dario" (juga Monolith)
  - "What's new" (tautan ke /changelog)
  - "Terms" (tautan ke /terms)
  - "Privacy" (tautan ke /terms#privacy)
  - "Follow @ridgeline382 on Chirp"
  - "Say hello: hello@ridgeline382.example"
  - "macOS 26+ · iOS & iPadOS 26+"
- Baris copyright ("© …") TIDAK tercatat — jangan ditambah.
- Urutan persis elemen footer TIDAK terekam — jangan mengarang urutan yang terlalu spesifik; ikuti urutan daftar di atas sebagai urutan pencatatan, bukan urutan visual terverifikasi (lihat §12).

### 7.10 Halaman Changelog (/changelog)
- Dicapai dari nav atas "what's new 1.0.1" dan footer "What's new".
- Isi TIDAK terekam verbatim. Satu-satunya fakta: versi yang disebut adalah "1.0.1" (dari label nav "what's new 1.0.1") dan banner homepage menyebut "Ridgeline 382 1.0".
- Di replika, halaman ini hanya berisi header/footer yang sama dengan homepage dan penanda "[Changelog content not captured verbatim — version 1.0.1 referenced in navigation]" — bukan karangan isi changelog.

## 8. KOMPONEN & INTERAKSI
- Avatar field (hero): SCROLL-DRIVEN — bidang avatar melingkar mengambang, menyatu (converges) saat scroll; potret tengah (Dario) mengecil/mengarah ke tengah saat scroll. BUKAN carousel, BUKAN animasi autoplay — terikat posisi scroll.
- Demonstrasi menu-bar: SCROLL-DRIVEN — fragmen UI mengambang (ikon menu-bar, jam live, ikon battery, toggle) dan caption muncul/berubah mengikuti posisi scroll (scroll-controlled storytelling). BUKAN carousel yang diklik.
- Jam live: jam di mockup menu-bar menunjukkan waktu saat ini (teramati "14:53") — di replika dibangun sebagai jam live (waktu perangkat saat dibuka), bukan teks statis.
- FAQ: ACCORDION — klik untuk membuka satu pertanyaan, sisanya tersembunyi (7 pertanyaan). Model ini mengikuti pola accordion yang tercatat; isi pertanyaan tidak terekam (lihat §12).
- Tombol: pill hitam "Download" (header) dan "Download for Mac" (banner) — tautan unduh; "Buy Pro" adalah anchor ke #pricing.
- Tidak ada: marquee, custom cursor, parallax terpisah, carousel, filter/sort/search, pagination/load more/infinite scroll, form, popup/modal, banner cookie, video player.
- State komponen: loading state TIDAK teramati (tidak ada loader yang tercatat); empty/no-data, error, disabled state tidak ada di situs ini; hover state tidak diverifikasi sistematis; active/selected state tidak tercatat.

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 8 gerakan. Belum teramati: 7 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Load tanpa preloader | load | Tidak ada teks/logo/counter preloader; halaman langsung termuat dan bisa dipakai pada tampilan pertama | tidak tercatat | Terverifikasi (live 23 Nov 2026) |
| 2 | Rotasi headline hero | auto | Headline hero berputar: "Drop anything to anyone. From your menu bar. No sign-up. Just your CloudVault." ↔ "For small teams on the platform. Where ChatHub is overkill." (dengan "No sign-up. Just your CloudVault." di bawahnya); headline pertama muncul lagi di tampilan berikutnya | tidak tercatat | Terverifikasi (live 23 Nov 2026) |
| 3 | Avatar field mengambang & menyatu (scroll-linked) | scroll | Saat scroll, kerumunan wajah melayang ke atas dan memudar (wajah blur dan kartu "Josh" terlihat memudar di atas), menampilkan section pricing dan "Your channels go where you go. Now on iPhone and iPad."; potret tengah mengecil/mengarah ke tengah saat scroll | tidak tercatat | Terverifikasi (riset + live 23 Nov 2026) |
| 4 | Demo menu-bar scroll-driven | scroll | Fragmen UI (ikon menu-bar, jam live, ikon battery, toggle) dan caption muncul/berubah mengikuti posisi scroll | tidak tercatat | Terverifikasi (sumber: riset; tidak dicek ulang di sesi live 23 Nov 2026) |
| 5 | Jam live menu-bar | waktu | Jam menunjukkan waktu saat ini (teramati "14:53") | tidak tercatat | Terverifikasi (sumber: riset) |
| 6 | Hover pill nav "Download for Mac" → "It's free" | hover | Hover pill hitam nav "Download for Mac" mengubah label yang terlihat menjadi "It's free" | tidak tercatat | Terverifikasi (live 23 Nov 2026) |
| 7 | FAQ accordion buka/tutup | klik | Klik "How does it work?" membuka jawaban ([expanded], "+" menjadi "×"): "Ridgeline 382 is built completely around the platform's cloud kit, the same way the platform syncs and shares your Photos and Notes. Create a channel and it lives in your CloudVault, so you're the host…" | tidak tercatat | Terverifikasi (riset + live 23 Nov 2026) |
| 8 | Marquee / video autoplay / counting | auto | Tidak ada marquee, video autoplay, atau counting yang teramati selama sesi live 23 Nov 2026 | tidak tercatat | Terverifikasi (live 23 Nov 2026 — tidak ada yang teramati di sesi ini) |
| 9 | Drift wajah melayang saat diam | auto | Wajah-wajah melayang / lingkaran abu tidak terlihat drift di antara dua screenshot diam berjarak 5 detik | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati apakah wajah melayang bergerak pelan saat halaman diam |
| 10 | Custom cursor | mouse | Tidak ada custom cursor yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: gerakkan kursor, catat apakah ada kursor kustom |
| 11 | Parallax terpisah | scroll | Tidak ada parallax terpisah yang terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: bedakan parallax dari efek scroll-driven yang sudah tercatat |
| 12 | FAQ item lain (6 pertanyaan) | klik | Item "Will it fill up my CloudVault?", "Does it work with ChatHub, TextApp, Android or Windows?", "Does it work with iMessage?", "How private is it?", "What about iPhone and iPad?", "What's next?" belum diklik | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tiap item, catat jawaban dan perilaku expand |
| 13 | Klik "Buy Pro" | klik | Perilaku klik "Buy Pro" (menuju #pricing atau checkout) belum diuji | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "Buy Pro", catat tujuan dan perilaku |
| 14 | Klik "iOS / iPadOS Beta" (BetaTrack) | klik | Perilaku tautan BetaTrack belum diuji | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tautan, catat tujuan |
| 15 | Klik "Download for Mac" (unduh/install) | klik | Unduhan/install tidak dilakukan (sesuai aturan observasi) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: verifikasi tautan unduhan tanpa install |
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini. Satu-satunya "alur" adalah navigasi: klik "Download"/"Download for Mac" → unduh aplikasi (tautan eksternal/App Store — URL persisnya tidak terekam); klik "Buy Pro" → scroll ke #pricing; klik "what's new 1.0.1" / "What's new" → /changelog; klik "follow on Chirp" / "Follow @ridgeline382 on Chirp" → Chirp (eksternal); klik "Terms"/"Privacy" → /terms dan /terms#privacy; klik "Say hello: hello@ridgeline382.example" → email.
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (viewport desktop; ukuran persis tidak tercatat di research/Fase 0 untuk situs ini). Layout tablet dan mobile BELUM TERVERIFIKASI — tidak ada viewport tablet/mobile yang tercatat dalam observasi. Jangan asumsikan layout mobile dari layout desktop. (Tidak ada menu hamburger yang teramati di ukuran desktop; apakah muncul di mobile BELUM TERVERIFIKASI.)

## 11. YANG TIDAK ADA
- Tidak ada form apa pun di homepage (tidak ada form kontak, kotak pencarian, signup newsletter, form login).
- Tidak ada tombol CTA tambahan di hero selain "Download" di header (dan "Download for Mac" di banner).
- Tidak ada popup, modal, atau banner persetujuan cookie yang teramati.
- Tidak ada newsletter, langganan, akun/login (eksplisit "No sign-up. Just your CloudVault."), keranjang, checkout.
- Tidak ada pagination, "load more", atau infinite scroll; tidak ada filter/sort/search; tidak ada video player, audio, peta, penampil 3D, atau embed sosial; tidak ada pengalih bahasa; tidak ada toggle gelap/terang; tidak ada komentar; tidak ada widget chat; tidak ada tombol "back to top" yang teramati.
- Tidak ada loader/preloader yang tercatat.
- Tidak ada harga lain selain yang di §7.7 (harga Fase 0 tidak dipakai — lihat §12).

## 12. YANG BELUM PASTI
- KONFLIK HARGA — FASE 0 vs RESEARCH (wajib dicatat, jangan diselesaikan diam-diam): Research (Fase 1, otoritatif untuk isi) mencatat pricing "Free for 3 people, $29 for everyone else" — Free "$0 — For trying it out — Up to 3 channels", Pro "$29 — $39 was, for a limited time — Unlimited channels", "Works on: Mac, iPhone, iPad". Fase 0 mencatat "Pricing: Free / Pro $3.99 per bulan atau $29.99 per tahun". Kedua catatan bertentangan: research menyebut Pro $29 sekali bayar (dengan $39 yang dicoret/dulu), Fase 0 menyebut Pro $3.99/bulan atau $29.99/tahun. Spesifikasi dan build ini mengikuti research. Perlu dicek ulang di situs asli: apakah Pro $29 adalah harga sekali bayar, atau $29.99/tahun, atau keduanya tampil di tempat berbeda (mis. toggle bulanan/tahunan yang tidak terekam).
- Isi FAQ: ketujuh pertanyaan dan jawabannya tidak terekam verbatim — jangan dikarang; replika memakai penanda.
- Teks caption demonstrasi scroll-driven (§7.4) tidak terekam verbatim — jangan dikarang.
- Sub-teks hero (body kecil abu-abu) tidak terekam verbatim; penempatan "No sign-up. Just your CloudVault." sebagai sub-teks hero di replika adalah asumsi penempatan (kalimatnya terverifikasi dari Fase 0, posisinya tidak).
- Teks isi section "Your people, right in your menu bar" (§7.5) selain judulnya tidak terekam verbatim.
- Sub-teks kartu "Groups", "Recents", "Drop zones", "Files, links, notes, and more" (§7.6) tidak terekam verbatim (hanya judulnya).
- Section "How it works" disebut Fase 0 sebagai salah satu section homepage, tetapi judul/teks verbatim-nya tidak ada di research; kemungkinan berkorespondensi dengan kartu "Drop a file / Paste a link / Write a note / Make a checklist". Jangan menambah section terpisah sebelum diverifikasi.
- Susunan persis nav header ("follow on Chirp", "what's new 1.0.1", "Buy Pro") terhadap tombol "Download" tidak terekam.
- Apakah header fixed saat scroll — tidak terekam.
- Status "iPhone and iPad coming soon" sebagai tautan atau teks biasa — tidak terekam.
- Urutan persis elemen footer tidak terekam.
- Isi halaman Changelog (/changelog) dan halaman Terms/Privacy (/terms, /terms#privacy) tidak terekam verbatim — replika hanya berisi penanda, bukan karangan.
- URL persis tautan eksternal "follow on Chirp" dan tautan unduh "Download"/"Download for Mac" tidak terekam (hanya teks dan tujuannya).
- Href mailto: untuk hello@ridgeline382.example tidak diverifikasi satu per satu (alamat sebagai teks terverifikasi).
- Layout tablet/mobile — belum terverifikasi.
- Foto berhak cipta: semua foto avatar/potret (termasuk foto Dario: langit biru, rambut pirang) tidak bisa disalin mentah — replika memakai pengganti (lingkaran inisial berwarna sesuai deskripsi; foto tengah diganti cakram inisial) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Konten dinamis: jam live di mockup menu-bar adalah live di situs asli; di replika dibangun sebagai jam live juga (waktu perangkat saat dibuka) — bukan snapshot statis. Nilai "14:53" yang teramati adalah waktu saat observasi.
- Halaman di balik login/paywall: tidak ada — tidak ada halaman seperti itu di situs ini.
- Observasi live 23 Nov 2026: tidak ada kontradiksi material dengan spesifikasi ini; harga "Buy Pro · $29 $39" teramati konsisten dengan research (Pro $29, "$39 was").
