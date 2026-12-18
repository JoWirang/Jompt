# SPESIFIKASI REPLIKA — SignalOps 24 (signalops24.example)
# URL: https://signalops24.example
# JENIS SITUS: SaaS / blockchain landing page ("The Data Layer")
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (live text fetch — hanya hero yang ter-render).
# Fase 0: 22 Nov 2026, 21:20–21:30 WIB (browser).
# Catatan: SEMUA nilai hex di bawah ini adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Tidak ada hex dan tidak ada nama font yang dipublikasikan di sumber mana pun — jangan klaim
# sebaliknya. Nilai hex di sini adalah perkiraan dari deskripsi "tema gelap (latar hitam,
# teks putih/ungu)" di Fase 0.
# Sumber: ~/workspace/handoff-tole-98-sites/lapa-ninja/05-irys/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/lapa-fase-0-batch1-2026-11-22.md (Fase 0, situs 05).
# PENTING: catatan Tole hanya memverifikasi HERO homepage (text fetch hanya me-render hero;
# semua di bawah hero tidak ter-render). Fase 0 mengamati homepage, Ecosystem, dan Community
# di browser, tapi hanya mencatat heading/intro/counter/footer — isi section di bawah hero
# homepage TIDAK tercatat di sumber mana pun. Spesifikasi ini HANYA memuat yang terobservasi;
# semua yang lain masuk section 12, bukan dikarang.

---

## 1. IDENTITAS
- Nama situs: SignalOps 24
- URL: https://signalops24.example
- JENIS SITUS: SaaS / blockchain landing page — Layer-1 programmable datachain ("The Data Layer"): blockchain yang menyimpan data dalam volume besar secara onchain.
- Judul halaman (title tag, terverifikasi Tole): "SignalOps 24 - The Data Layer | Storage, Execution, and Verification in One Chain"
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (live text fetch); Fase 0: 22 Nov 2026, 21:20–21:30 WIB (browser).
- Sumber observasi: catatan Fase 1 Tole (live text fetch — hanya hero yang ter-render, konsisten dengan halaman yang berat JavaScript; deskripsi galeri Lapa Ninja; hasil pencarian web HANYA untuk konsep produk yang terdokumentasi, bukan untuk copy halaman); Fase 0 (pembukaan homepage, Ecosystem, dan Community di browser).

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman.
- Halaman utama:
  - Home — https://signalops24.example
  - Ecosystem — https://signalops24.example
  - Community — https://signalops24.example
- Halaman lain yang tercatat ada (di footer / disebut di Fase 0): Learn Hub, Blog, Docs, Whitepaper, Faucet — semuanya eksternal atau URL-nya tidak tercatat (lihat section 12). Docs terverifikasi sebagai tujuan kedua CTA hero: signalops24.example.
- Halaman login/paywall: TIDAK ADA yang terlihat. Tidak ada login/paywall.
- Urutan replikasi (per Fase 0): Home, Ecosystem, Community. Pada pass ini yang dibangun: ketiganya.
- Sifat konten: sebagian besar copy marketing STATIS, dengan gambar hero animasi dan counter on-chain LIVE di homepage. Counter adalah data dinamis — angka yang ditampilkan di replika adalah SNAPSHOT observasi 22 Nov 2026, bukan nilai live.
- Video/audio/peta/3D/embed: tidak ada yang teramati, kecuali gambar hero animasi (isi animasinya tidak dideskripsikan di sumber mana pun — lihat section 12).
- Bahasa: Inggris saja di halaman utama; halaman Community mencantumkan komunitas berbahasa China dan Korea (nama dan tautan komunitas tidak tercatat — lihat section 12).
- Tema: gelap (latar hitam, teks putih/ungu). TIDAK ADA toggle gelap/terang.

## 3. PALET WARNA (semua perkiraan visual — BUKAN nilai observasi/stylesheet)
- Canvas: hitam / near-black — perkiraan visual #050505.
- Panel/permukaan: charcoal sangat gelap — perkiraan visual #0f0f14.
- Garis pemisah (hairline): abu sangat gelap — perkiraan visual #1e1e28.
- Teks utama: putih — perkiraan visual #ffffff.
- Teks sekunder/muted: abu-ungu — perkiraan visual #9a9aad.
- Aksen: ungu — perkiraan visual #7c5cff — dipakai hemat (eyebrow, highlight kecil, aksen CTA). Fase 0 mencatat teks "putih/ungu"; Tole mencatat "satu aksen yang restrained untuk CTA dan highlight".
- Tidak ada warna lain yang tercatat. Tidak ada gradien yang tercatat.
- Peringatan: tidak ada hex yang dipublikasikan di sumber mana pun (Tole: "no hex colour code … is published in any of these sources"). Semua hex di atas adalah perkiraan visual dan harus diperlakukan sebagai itu.

## 4. TIPOGRAFI
- Satu keluarga sans-serif yang bersih di seluruh situs (nama font TIDAK dipublikasikan di sumber mana pun — jangan karang nama font).
- Eyebrow kecil huruf kapital semua ("THE DATA LAYER").
- Headline besar, bold (tebal — seperti teramati: "large bold headline").
- Kalimat pendukung regular-weight, pendek.
- Berat font lain (label, counter, footer) TIDAK tercatat rinci — jangan ditebak; pakai regular/medium seperti teramati pada hero.
- Radius sudut, bayangan, garis pemisah: TIDAK tercatat rinci — lihat section 12.

## 5. LAYOUT UMUM
- Dark canvas, layout minimal dan stark: hero hanya berisi eyebrow → headline → satu kalimat → dua tombol, dengan ruang gelap yang lega (per Tole: "stark and minimal … generous dark space").
- Satu kolom terpusat; konten marketing statis.
- Tidak ada dekorasi Web3 yang ramai (per Tole: tanpa harga token, tanpa hype).

## 6. URUTAN SECTION PER HALAMAN
### Homepage (atas ke bawah)
1. Loader — layar loading "0%" (homepage awalnya macet di loader ini, ter-render setelah ~10 detik)
2. Header / nav (label nav TIDAK tercatat — lihat section 7.1 dan 12)
3. Hero — eyebrow "THE DATA LAYER", H1 "The Data Layer", subhead, dua CTA
4. Counter on-chain (live data — snapshot 22 Nov 2026)
5. [Section di bawah counter TIDAK tercatat di sumber mana pun — lihat section 12; replika menandai bagian ini, tidak mengarang isinya]
6. Footer — lima kolom + "© SignalOps 24 2026"

### Ecosystem (/ecosystem)
1. Header / nav
2. H1 "ECOSYSTEM" + hitungan "70 DAPPS"
3. Toolbar direktori: kotak pencarian + kategori filter + toggle "Show only featured"
4. Direktori dapp (isi entri TIDAK tercatat — lihat section 12)
5. Footer

### Community (/connect-hub)
1. Header / nav
2. H1 "LET'S GET SOCIAL" + intro
3. Daftar komunitas (termasuk komunitas berbahasa China/Korea — nama dan tautan TIDAK tercatat)
4. Footer

## 7. PER SECTION
### 7.1 Header / nav
- Kiri: wordmark "SignalOps 24".
- Label tautan nav, urutan, dan CTA header TIDAK TERCATAT di kedua sumber (text fetch Tole tidak mengembalikan label nav; Fase 0 tidak mencatat label nav). JANGAN dikarang.
- Di replika, header dibangun dari inventaris halaman yang terverifikasi (Ecosystem, Community, Learn Hub, Blog, Docs) sebagai tautan navigasi fungsional antar-halaman yang dibangun — dan penanda ini dicatat di section 12 serta laporan verifikasi sebagai rekonstruksi dari inventaris halaman, BUKAN hasil observasi label nav.
- TIDAK ADA di header (terverifikasi): kolom pencarian, ikon keranjang/akun, pengalih bahasa, toggle gelap/terang.
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat — lihat section 12.

### 7.2 Loader (homepage)
- Ada layar loading. Satu-satunya yang tercatat: menampilkan "0%" dan homepage awalnya macet di loader ini lalu ter-render setelah ~10 detik (Fase 0).
- Latar loader, posisi "0%", bentuk/animasi lain, dan apakah ada teks lain di loader TIDAK tercatat — lihat section 12.
- Di replika, loader dibangun sebagai layar gelap dengan teks "0%" di tengah yang memudar saat halaman termuat (durasi dipersingkat dari ~10 detik asli — lihat laporan verifikasi).

### 7.3 Hero (homepage — SATU-SATUNYA section homepage yang terverifikasi penuh)
- Eyebrow (verbatim, huruf kapital semua): "THE DATA LAYER"
- H1 (verbatim, per Fase 0): "The Data Layer"
- Subhead (verbatim, satu kalimat): "A blockchain that stores large volumes of data onchain, with flexible storage durations and verification built into the network."
- Tombol (verbatim, dua tombol): "START BUILDING" dan "READ THE DOCS" — keduanya mengarah ke signalops24.example (per Tole).
- Gambar hero animasi: ada (per Fase 0: "gambar hero animasi"). Isi/framing animasinya TIDAK dideskripsikan di sumber mana pun — di replika dipakai stand-in visual abstrak gelap/ungu dan dicatat sebagai perbedaan di laporan verifikasi.
- TIDAK ADA tombol lain di hero. TIDAK ADA subhead kedua, badge, atau statistik lain di hero.

### 7.4 Counter on-chain (homepage)
- Tiga counter live (data dinamis — nilai di bawah adalah SNAPSHOT 22 Nov 2026, bukan nilai live):
  - "1,000+ TB DATA STORED"
  - "17,000,000+ TRANSACTIONS"
  - "5,200,000+ DATA UPLOADS"
- Format persis seperti tercatat: angka + satuan/label huruf kapital semua.
- Posisi counter relatif terhadap hero dan section lain TIDAK tercatat (hanya "di homepage") — lihat section 12.
- Apakah counter menghitung naik saat scroll, odometer, atau statis TIDAK tercatat — di replika ditampilkan sebagai nilai akhir statis (snapshot), tanpa animasi hitung naik.
- Tidak ada counter lain yang tercatat.

### 7.5 Footer (sama di semua halaman)
- Lima kolom dengan heading kolom (terverifikasi Fase 0):
  - CONNECT: X / Twitter, Discord
  - PRODUCT: Ecosystem, Community
  - LEARN: Learn Hub, Blog
  - DEVELOPERS: Docs, Whitepaper, Faucet, Report Abuse
  - COMPANY: Terms, Privacy, Security, Cookies
- Baris copyright (verbatim): "© SignalOps 24 2026"
- URL tiap tautan footer TIDAK tercatat (kecuali Ecosystem → /ecosystem, Community → /connect-hub, Docs → signalops24.example) — tautan lain memakai penanda dan dicatat di section 12.
- Tidak ada testimonial/quote di homepage (terverifikasi Fase 0).

### 7.6 Ecosystem (/ecosystem)
- H1 (verbatim, huruf kapital semua): "ECOSYSTEM"
- Hitungan direktori (verbatim): "70 DAPPS"
- Direktori yang bisa difilter/dicari:
  - Kategori filter (verbatim, 8 kategori): Agent Layer, AI, DeFi, Identity, Infra, NFT, RWA, Social
  - Kotak pencarian (ada; teks placeholder TIDAK tercatat — di replika memakai placeholder generik "Search", dicatat di section 12)
  - Toggle (verbatim): "Show only featured"
- Isi tiap entri dapp (nama, deskripsi, logo, tautan) TIDAK tercatat di sumber mana pun — direktori di replika menampilkan toolbar filter/pencarian yang berfungsi sebagai UI, dengan penanda bahwa 70 entri tidak tercatat (lihat section 12). JANGAN mengarang 70 nama dapp.
- Subhead/intro lain di halaman Ecosystem TIDAK tercatat.

### 7.7 Community (/connect-hub)
- H1 (verbatim, huruf kapital semua): "LET'S GET SOCIAL"
- Intro (verbatim): "Connect with builders, researchers, and enthusiasts shaping the future of permanent data."
- Komunitas berbahasa China dan Korea tercantum di halaman ini (per Fase 0). Nama komunitas, deskripsi, dan tautannya TIDAK tercatat — di replika dicatat sebagai penanda (lihat section 12). JANGAN mengarang nama komunitas.
- Konten lain di halaman Community TIDAK tercatat.

## 8. KOMPONEN & INTERAKSI
- Loader: layar "0%" (lihat 7.2). Perilaku: macet di 0% lalu halaman ter-render setelah ~10 detik (Fase 0).
- Dual CTA hero: dua tombol teks kapital semua, keduanya ke signalops24.example (per Tole). Gaya tombol (fill vs outline, warna) TIDAK tercatat — di replika satu tombol dibuat fill aksen dan satu outline, mengikuti pola dual-CTA standar, dan dicatat sebagai pendekatan di section 12.
- Counter on-chain: nilai live (snapshot di replika); model animasi tidak terverifikasi — tampil statis.
- Filter direktori Ecosystem: chip kategori (8 kategori), kotak pencarian, toggle "Show only featured" — model interaksi: memilih kategori / mengetik / mengaktifkan toggle mengubah isi direktori (per Fase 0: "direktori yang bisa difilter/dicari"). Karena isi entri tidak tercatat, efek filter terhadap daftar tidak bisa direplikasi isinya; di replika chip/toggle mengubah status aktif visual dan kotak pencarian menerima input.
- Hero visual animasi: bergerak (animasi) — isi dan gerakannya tidak terdeskripsi; stand-in abstrak di replika memakai animasi gerak halus (bukan teks scramble/glitch).
- State komponen (kosong/loading/error/hover/aktif): TIDAK tercatat sistematis — lihat section 12.
- Tidak ada accordion, carousel, tab, pagination, atau "load more" yang tercatat.
### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 12 gerakan. Belum teramati: 9 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Loader "0%" | load | Preloader hitam dengan "0%" hijau di kanan bawah; Fase 0: macet di 0% lalu halaman ter-render setelah ~10 detik; observasi 23 Nov: hero sudah bisa dipakai dalam 5 detik pertama, durasi load persis tidak tercatat | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset + observasi live 23 Nov 2026) |
| 2 | Gambar hero animasi bergerak | auto | Gambar hero bergerak (animasi); isi, framing, dan gerakan persisnya tidak dideskripsikan di sumber mana pun | tidak tercatat | TIDAK terverifikasi di observasi (sumber: observasi live 23 Nov 2026 — hero tampak statis: teks, tombol, dan gambar hero identik di dua screenshot 5 detik; klaim Fase 0 "gambar hero animasi" bertentangan dengan pengamatan ini, lihat §12) |
| 3 | Counter on-chain menghitung naik / odometer | scroll | Counter ("1,000+ TB DATA STORED", "17,000,000+ TRANSACTIONS", "5,200,000+ DATA UPLOADS") menghitung naik atau berputar seperti odometer saat tampil; counter tidak terlihat di sesi observasi 23 Nov | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati apakah angka menghitung naik, odometer, atau tampil statis sebagai nilai akhir; counter tidak terlihat sama sekali di sesi 23 Nov |
| 4 | Fade-in eyebrow + headline hero saat load | load | Eyebrow dan headline memudar masuk saat load | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | Tiga kartu pilar naik saat scroll | scroll | Kartu pilar naik ke tampilan saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | Diagram arsitektur: dot berjalan Submit → Publish → IrysVM | scroll | Dot bergerak selangkah demi selangkah mengikuti alur saat diagram masuk viewport | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 7 | Glow tombol CTA saat hover | hover | Tombol CTA bersinar halus saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 8 | Nav tetap pinned saat scroll | scroll | Nav tetap menempel di atas saat scroll | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 9 | Reveal section pinned "One unified system" | scroll | Section pinned: sesaat setelah scroll sebagian besar hitam dengan gambar kecil berbentuk bintang; setelah settle 4 detik gambar bintang membesar/muncul dan heading terbaca "ONE SYSTEM" / "BUILT FOR DATA" — reveal terikat scroll | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 10 | Tab fitur 01–04 maju otomatis saat scroll | scroll | Scroll selanjutnya memajukan tab fitur 01–04 otomatis (02 "Verifiable Data" menjadi 04 "One Unified Ledger" setelah satu langkah scroll) — tab scroll-driven | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 11 | Dropdown nav "LEARN" saat hover | hover | Hover "LEARN" membuka dropdown seketika: "LEARN HUB", "BLOG" | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 12 | Dropdown nav "DEVELOPERS" saat hover | hover | Hover "DEVELOPERS" membuka dropdown seketika: "DOCS", "WHITEPAPER", "FAUCET", "REPORT ABUSE" | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 13 | Klik "DEVELOPERS": teks hijau, menu tetap tertutup | click | Klik "DEVELOPERS" saja mengubah teksnya jadi hijau tapi menu tetap tertutup setelah tunggu 3 detik — menu dibuka oleh hover, bukan klik (perilaku teramati, bukan cacat) | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 14 | Hover "START BUILDING": tanpa perubahan terlihat | hover | Hover "START BUILDING" tidak menunjukkan perubahan terlihat | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 15 | Klik gambar interaktif "CLICK ME" → scene farm full-screen | click | Membuka scene farm full-screen (karakter, layang-layang, balon oranye) dengan 4 thumbnail scene lingkaran di kanan bawah dan tombol "X" putih; "X" menutupnya kembali ke posisi scroll yang sama | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 16 | Klik label tab "02 Verifiable Data": tidak mengganti tab | click | Klik label tab "02 Verifiable Data" TIDAK mengganti tab setelah 3 detik (masih 01 "One Unified System") — perilaku teramati, bukan cacat | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 17 | Klik kontrol progress tab kedua: ganti instan ke 02 | click | Klik kontrol progress kecil kedua mengganti tab seketika ke 02, dengan teks "Verifiable Data" dan animasi kanan yang berubah | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 18 | Hero statis saat rest | auto | Dua screenshot hero 5 detik terpisah identik: teks, tombol, dan gambar hero tidak berubah; tidak ada video autoplay, marquee, counter, atau rotasi yang terlihat di hero | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 19 | Destinasi "GET STARTED" / "START BUILDING" | click | Tujuan navigasi kedua CTA hero | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "GET STARTED" dan "START BUILDING" dan catat destinasinya |
| 20 | Tautan footer | click | Perilaku/destinasi tautan footer | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tautan footer dan catat destinasinya |
| 21 | Menu mobile | click | Menu navigasi di viewport mobile | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka menu mobile dan amati perilaku/destinasinya |

## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian berlangkah di situs ini.
- Satu-satunya alur: navigasi — klik tautan nav/footer → halaman terkait; klik CTA hero → signalops24.example; di Ecosystem: ketik di kotak pencarian / pilih kategori / aktifkan "Show only featured" → direktori terfilter.
- Tidak ada transaksi; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Replika memakai fallback responsif dasar (nav menumpuk, kolom ditumpuk di layar kecil) — layout ini ASUMSI, bukan hasil observasi, dan dicatat sebagai perbedaan di laporan verifikasi.

## 11. YANG TIDAK ADA
- Tidak ada testimonial/quote di homepage (terverifikasi Fase 0).
- Tidak ada toggle gelap/terang (terverifikasi Fase 0).
- Tidak ada pengalih bahasa di header/footer (bahasa Inggris saja; komunitas China/Korea hanya tercantum di halaman Community).
- Tidak ada form, newsletter signup, popup, modal, atau banner cookie yang teramati.
- Tidak ada harga/pricing, keranjang, atau checkout.
- Tidak ada video, audio, peta, penampil 3D, atau embed yang teramati (kecuali gambar hero animasi).
- Tidak ada login/paywall.
- SENGAJA TIDAK DIBANGUN (berasal dari generation prompt format lama Tole, BUKAN dari situs live — aturan Moy melarang menambah/mengarang):
  - Kalimat explainer plain-language "SignalOps 24 is the first Layer-1 programmable datachain: low-cost storage, verifiable compute, and AI coordination in a single network." — ini kalimat dari deskripsi galeri Lapa Ninja / konsep terdokumentasi, BUKAN copy halaman live. TIDAK dibangun.
  - Tiga pilar "Programmable Data" / "IrysVM" / "Multi-Ledger Architecture" — rekonstruksi dari konsep produk terdokumentasi (pencarian web), BUKAN section live. TIDAK dibangun.
  - Diagram arsitektur "Submit Ledger → Publish Ledger → IrysVM" dan catatan "Hybrid PoW/PoS consensus…" — rekonstruksi, BUKAN live. TIDAK dibangun.
  - Section use cases (AI, DeFi, consumer applications) — rekonstruksi, BUKAN live. TIDAK dibangun.
  - Developer CTA ulangan di bawah halaman ("Storage, execution, and verification in one chain.") — rekonstruksi; kalimat itu hanya ada di title tag, bukan sebagai section CTA. TIDAK dibangun sebagai section.
  - Header nav "Developers, Ecosystem, Docs, Community" + tombol "Start Building" dari generation prompt Tole — label nav rekonstruksi (live text fetch tidak mengekspos nav). TIDAK dipakai sebagai label terverifikasi; header replika memakai inventaris halaman (lihat 7.1) dengan penanda.
  - Saran audit format lama ("bedakan tujuan kedua CTA", "tambah explainer", "server-render semua section") adalah rekomendasi perbaikan, BUKAN situs asli — TIDAK diterapkan.

## 12. YANG BELUM PASTI
- SEMUA section homepage di bawah counter: tidak tercatat di sumber mana pun (text fetch Tole tidak me-render apa pun di bawah hero; Fase 0 tidak mencatat section di bawah hero/counter). JANGAN dikarang. Di replika bagian ini ditandai dengan penanda.
- KONFLIK / KETIDAKPASTIAN EYEBROW vs H1: Tole mencatat eyebrow "THE DATA LAYER" (huruf kapital semua) dan headline besar yang teksnya tidak ia catat terpisah; Fase 0 mencatat Hero H1 "The Data Layer". Spesifikasi ini memakai keduanya sebagai dua elemen (eyebrow kapital semua + H1 title case) mengikuti masing-masing sumber. Mungkin keduanya adalah satu elemen yang sama dengan perbedaan pencatatan kapitalisasi — perlu cek ulang live.
- Label nav header, urutan, dan ada/tidaknya tombol CTA di header: TIDAK tercatat di kedua sumber. Header replika adalah rekonstruksi dari inventaris halaman yang terverifikasi, bukan observasi label nav.
- Loader: hanya "0%" dan durasi ~10 detik yang tercatat. Latar, posisi teks, bentuk/animasi lain, dan teks lain di loader TIDAK tercatat.
- Gambar hero animasi: ada, tapi isi, framing, dan gerakannya TIDAK dideskripsikan di sumber mana pun. Stand-in di replika adalah pendekatan, bukan hasil observasi.
- Posisi counter di homepage (di atas/bawah hero, sebelum/sesudah section lain) TIDAK tercatat; penempatan di replika (tepat di bawah hero) adalah pendekatan.
- Model animasi counter (statis / hitung naik / odometer) TIDAK tercatat.
- Gaya visual kedua tombol CTA hero (fill/outline/warna) TIDAK tercatat.
- Isi 70 entri direktori Ecosystem (nama, deskripsi, logo, tautan, status featured) TIDAK tercatat di sumber mana pun. Filter/pencarian/toggle terverifikasi ada, tapi hasil filter terhadap entri nyata tidak bisa direplikasi.
- Teks placeholder kotak pencarian Ecosystem TIDAK tercatat; replika memakai "Search" generik.
- Nama, deskripsi, dan tautan komunitas di halaman Community (termasuk komunitas China/Korea) TIDAK tercatat.
- URL tautan footer selain Ecosystem, Community, dan Docs TIDAK tercatat (Learn Hub, Blog, Whitepaper, Faucet, Report Abuse, Terms, Privacy, Security, Cookies, X/Twitter, Discord).
- Subhead/intro tambahan di halaman Ecosystem (selain "70 DAPPS") TIDAK tercatat.
- Semua nilai hex dan nama font: TIDAK dipublikasikan di sumber mana pun — semua hex di section 3 adalah perkiraan visual; tidak ada nama font yang dipakai sebagai klaim atas font asli.
- Deskripsi galeri Lapa Ninja ("SignalOps 24 is a Layer-1 blockchain combining low-cost storage, verifiable compute, and AI coordination in a single network.") adalah copy GALERI, bukan copy situs live — tidak dipakai di replika.
- Konsep produk terdokumentasi dari pencarian web (programmable data, IrysVM, multi-ledger, hybrid PoW/PoS, use case AI/DeFi) adalah konsep produk, BUKAN copy halaman — tidak dipakai di replika.
- Perilaku header saat scroll, radius sudut, bayangan, state hover/aktif/loading/error sistematis — TIDAK tercatat.
- KONFLIK (observasi live 23 Nov 2026): menu nav dibuka oleh hover, bukan klik — klik "DEVELOPERS" hanya mengubah teksnya jadi hijau, menu tetap tertutup setelah 3 detik; hover "LEARN"/"DEVELOPERS" membuka dropdown seketika. Perilaku teramati, bukan cacat untuk diperbaiki.
- KONFLIK (observasi live 23 Nov 2026): label tab fitur "02 Verifiable Data" tidak mengganti tab saat diklik (masih 01 setelah 3 detik), sementara kontrol progress kecil kedua mengganti tab seketika ke 02. Perilaku teramati, bukan cacat.
- KONFLIK (observasi live 23 Nov 2026): hero tampak statis di dua screenshot 5 detik (tidak ada gerakan kontinu), sementara di bawah hero ada gambar interaktif "CLICK ME" (scene farm full-screen) dan section pinned dengan reveal terikat scroll; klaim Fase 0 "gambar hero animasi" bertentangan dengan pengamatan ini.
- KONFLIK (observasi live 23 Nov 2026): heading hero live terbaca "STORING DATA" / "IS ONLY THE BEGINNING." dengan nav "DEVELOPERS / LEARN / PRODUCTS / BUILDERS / INTEGRATIONS" dan CTA "START BUILDING" / "GET STARTED" — berbeda dari H1 "The Data Layer" dan CTA "READ THE DOCS" yang tercatat Fase 0/Tole; perlu verifikasi ulang copy hero live.
- Layout tablet/mobile — belum terverifikasi.
- Halaman Learn Hub, Blog, Docs, Whitepaper, Faucet — isi TIDAK tercatat; tidak dibangun pada pass ini (hanya tautan penanda).
- Foto/gambar berhak cipta: gambar hero asli tidak bisa disalin mentah — replika memakai stand-in abstrak dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Konten dinamis: counter on-chain adalah data live; nilai di replika adalah snapshot 22 Nov 2026.
