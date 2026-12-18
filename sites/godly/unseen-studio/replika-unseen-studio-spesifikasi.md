# SPESIFIKASI REPLIKA — Axis Collective 18 (axiscollective18.example)
# URL: https://axiscollective18.example
# JENIS SITUS: Portfolio (studio brand, digital & motion)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site + konten
# terindeks). Fase 0: 22 Nov 2026, 21:20–21:44 WIB (browser live).
# Catatan: TIDAK ADA nilai hex atau nama font yang dipublikasikan situs ini atau Godly.
# Semua hex di bawah ini adalah PERKIRAAN VISUAL dari observasi, ditandai di tiap tempat
# muncul. Tidak ada hex atau nama font lain yang ditambahkan.
# Sumber: ~/workspace/handoff-tole-98-sites/godly/17-unseen-studio/prompt.md (catatan
# Fase 1 Tole) dan ~/workspace/replika-website-tole/godly-fase-0-batch2-2026-11-22.md
# (Fase 0, section 6).
# PENTING: entri galeri Godly mengkurasi situs ini, tapi live site sudah berubah sejak
# listing Godly (crawl Jan 2026). Spesifikasi ini mengikuti LIVE SITE SAAT INI
# (22 Nov 2026), bukan capture Godly. Konflik Tole-vs-Fase 0 dicatat di section 12 dan
# build mengikuti FASE 0 (observasi browser live, paling baru).

---

## 1. IDENTITAS
- Nama situs: Axis Collective 18
- URL: https://axiscollective18.example
- JENIS SITUS: Portfolio — studio brand, digital & motion (Axis Collective 18, UK).
- Judul halaman homepage (title tag, tercatat di text fetch Tole): "Axis Collective 18® – Brand, Digital & Motion".
- Judul halaman Contact (tercatat di Fase 0): "Contact Us – Axis Collective 18® | Axis Collective 18".
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:44 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch live site (bukan screenshot visual) ditambah konten terindeks dari halaman-halaman axiscollective18.example dan profil pihak ketiga; Fase 0 dari pembukaan live site di browser (homepage, Projects, Contact, World).
- Catatan ambiguitas (dari Tole): axiscollective18.example adalah studio Harbourton/Kingsmere ("Brand, Digital and Motion"); Axis Collective 18.sg dan axiscollective18.example adalah studio yang berbeda dan BUKAN situs ini.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman. Navigasi antar-halaman lewat nav atas "Projects, Studio, Playground, Journal, Contact" (terverifikasi live batch 9, 23 Nov 2026). Fase 0 hanya mencatat overlay menu — kemungkinan situs berubah atau Fase 0 tidak menangkap nav ini (lihat §12).
- Overlay menu (terverifikasi di Fase 0): 01 Index, 02 Projects, 03 Contact, 04 World.
- Halaman:
  - / — homepage / Index ("Index")
  - /projects/ — Projects (judul halaman "Projects"; tanpa paragraf intro di DOM)
  - /contact/ — Contact (judul "Contact Us – Axis Collective 18® | Axis Collective 18")
  - /world/ — World (tertaut dari menu; isi TIDAK tercatat — lihat section 12)
  - "Our 2025 Wrapped" — halaman/tautan yang keberadaannya tercatat di Fase 0; lokasi tautan dan isinya TIDAK tercatat — lihat section 12.
- Urutan replikasi (per Fase 0): homepage/index, Projects, Contact. Pada pass ini yang dibangun: homepage + Projects + Contact. Halaman World dan "Our 2025 Wrapped" TIDAK dibangun pada pass ini (isi tidak tercatat — lihat section 12).
- Halaman login/paywall: tidak ada yang teramati; tidak ada login/paywall.
- Sifat konten: sebagian besar STATIS, dengan lapisan interaktif berat (intro/loader animasi fullscreen, "world" experience, showreel 2025). Toggle suara ("Toggle Sound") mengindikasikan ada AUDIO. Tidak ada video/peta/3D yang tertangkap saat Fase 0, tetapi hero menyebut "Scroll to play our 2025 Showreel" — showreel (video) ada sebagai konsep, aset videonya tidak tertangkap/terverifikasi. Bahasa: Inggris saja seperti yang teramati. Tema: intro gelap (hitam); halaman Contact dimuat pink pucat — tema tampaknya BERPUTAR dengan animasi intro, TANPA toggle manual yang terlihat. Tidak ada toggle tema manual — JANGAN dibangun.

## 3. PALET WARNA (perkiraan visual — BUKAN nilai stylesheet)
- Intro/loader: hitam pekat — perkiraan visual #000000 (latar fullscreen hitam).
- Homepage pasca-intro: gelap (hitam/near-black) — perkiraan visual #0a0a0a; teks near-white — perkiraan visual #f5f5f5. (Latar homepage pasca-intro TIDAK tercatat eksplisit; hitam adalah kelanjutan dari intro fullscreen yang teramati — lihat section 12.)
- Halaman Contact: pink pucat — perkiraan visual #f6e6e6 (latar); teks gelap — perkiraan visual #1a1a1a.
- Halaman Projects: warna latar TIDAK tercatat — lihat section 12 (replika memakai gelap yang sama dengan homepage sebagai pendekatan, ditandai).
- Tidak ada warna aksen yang terverifikasi; tidak ada gradien yang tercatat. Jangan mengarang warna merek.

## 4. TIPOGRAFI
- Tidak ada nama font yang dipublikasikan situs ini atau Godly — jangan karang nama font; replika memakai tumpukan sans-serif sistem yang netral.
- Perangkat tipografi paling khas (terverifikasi dari DOM live oleh Tole): wordmark dieja huruf per huruf dengan spasi lebar — "A, X, I, S, Axis Collective 18®" — dan lockup huruf-dieja ini berulang sebagai motif di seluruh halaman.
- Headline berupa pernyataan pendek dan polos, bukan display showpiece (per Tole). Berat font TIDAK terverifikasi — jangan menebak berat; replika memakai regular/medium yang tampak netral.
- Tidak ada ukuran font, line-height, atau letter-spacing terukur yang tercatat.

## 5. LAYOUT UMUM
- Full-bleed, imersif, dan eksperimental — bukan container sempit konvensional. Homepage didominasi intro/loader animasi fullscreen; setelah intro, hero dengan pernyataan besar; tidak ada footer konvensional — hanya bar bawah (bottom bar).
- Tidak ada kolom footer konvensional, tidak ada grid kartu yang terverifikasi di DOM.
- Radius sudut, bayangan, garis pemisah: TIDAK tercatat — jangan mengarang.

## 6. URUTAN SECTION PER HALAMAN
Homepage / (atas ke bawah):
1. Intro / loader animasi fullscreen (hitam, huruf "Axis Collective 18" berputar, "Let's Talk")
2. Hero — "We are Axis Collective 18, a brand, digital and motion studio." + "Scroll to play our 2025 Showreel."
3. Showreel 2025 (disebut di hero; aset/posisinya TIDAK terverifikasi — lihat section 12)
4. Daftar proyek — TIDAK TER-RENDER di DOM saat load; scrolling TIDAK mengungkapkannya (Fase 0). TIDAK ADA daftar proyek yang dibangun — hanya penanda (lihat section 7.3).
5. Bottom bar — "Axis Collective 18 WORLD ©2026", "Let's Talk", sosial Instagram, LinkedIn, X, Vimeo.

Projects /projects/ (atas ke bawah):
1. Heading "Projects" (tanpa paragraf intro di DOM)
2. Penanda: daftar proyek tidak ter-render di DOM saat observasi (lihat section 7.4)
3. Bottom bar (sama seperti homepage)

Contact /contact/ (atas ke bawah):
1. Heading "Let's Talk"
2. "Send us an email hello@axiscollective18.example"
3. Alamat Harbourton + alamat Kingsmere + telepon 0100 555 0100
4. Bottom bar (sama seperti homepage)

Halaman World (/world/) dan "Our 2025 Wrapped": isi dan urutan section TIDAK tercatat — tidak dibangun pada pass ini.

## 7. PER SECTION
### 7.1 Intro / loader (homepage)
- Layar loading fullscreen, latar HITAM.
- Huruf "Axis Collective 18" berputar (animasi rotasi huruf) — teramati di Fase 0.
- Teks "Let's Talk" tampil di intro.
- Catatan Tole (dari DOM live, text fetch): motif berulang "A, X, I, S, ( L, o, a, d, i, n, g, ), Click & Hold" — pengunjung diminta click & hold untuk masuk ke situs. Ini adalah gerbang masuk (entry gesture) situs asli.
- TIDAK ADA: progress bar, angka persen, atau elemen loader lain yang tercatat. Jangan mengarang.
- Perilaku: intro adalah gerbang masuk; konten di baliknya adalah "world" home experience. Model interaksi ASLI: click & hold. Replika meniru model ini apa adanya (tekan-dan-tahan untuk masuk); konten tetap ada di DOM di balik overlay (lihat section 8).

### 7.2 Header / navigasi
- Nav konvensional di atas: "Projects, Studio, Playground, Journal, Contact" (terverifikasi live batch 9, 23 Nov 2026). Overlay menu Fase 0 (01 Index, 02 Projects, 03 Contact, 04 World) tercatat di observasi 22 Nov — keberadaannya di live terbaru BELUM TERAMATI.
- Overlay menu berisi (verbatim, urutan persis): "01 Index", "02 Projects", "03 Contact", "04 World".
- Kontrol "Toggle Sound" ada (Fase 0) — mengindikasikan audio. Label pemicu menu (mis. "Menu") dan posisinya TIDAK tercatat — lihat section 12.
- Tidak ada: kolom pencarian, ikon keranjang/akun, pengalih bahasa, jam live, tombol CTA di header.
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat — lihat section 12.

### 7.3 Hero (homepage)
- Pernyataan besar (verbatim, Fase 0): "We are Axis Collective 18, a brand, digital and motion studio."
- Sub-teks (verbatim, Fase 0): "We are Axis Collective 18, a brand, digital and motion studio. Scroll to play our 2025 Showreel."
- Wordmark huruf-dieja "A, X, I, S, Axis Collective 18®" adalah motif identitas yang berulang (Tole, dari DOM live).
- TIDAK ADA tombol CTA di hero yang tercatat. "Let's Talk" tampil di intro dan di bottom bar, bukan sebagai tombol hero.
- Showreel 2025: hanya disebut lewat kalimat "Scroll to play our 2025 Showreel." — tidak ada aset video, thumbnail, atau tombol play yang terverifikasi. Di replika, showreel ditampilkan sebagai area stand-in dengan teks tersebut, dan dicatat sebagai perbedaan di laporan verifikasi.
- Daftar proyek: TIDAK TER-RENDER di DOM halaman saat load dan scrolling TIDAK mengungkapkannya (Fase 0). Di replika, bagian ini HANYA berisi penanda jujur: "[Project list did not render in the DOM during observation — no project titles are shown here.]" — JANGAN dikarang daftar proyeknya.

### 7.4 Projects (/projects/)
- Heading (verbatim, Fase 0): "Projects"
- TIDAK ADA paragraf intro di DOM (Fase 0).
- Daftar proyek TIDAK ter-render di DOM saat observasi (sama seperti homepage) — di replika hanya penanda jujur seperti di 7.3. Judul proyek "Solaro", "TRIO Staging", "HubLane" yang muncul di catatan Tole berasal dari KONTEN TERINDEKS (pencarian), BUKAN dari DOM live — TIDAK dibangun sebagai daftar proyek (lihat section 12).
- Paginasi proyek (mis. /projects/page/3/) tercatat di catatan Tole dari konten terindeks — keberadaannya di live site saat ini TIDAK terverifikasi; tidak dibangun.

### 7.5 Contact (/contact/)
- Judul halaman (verbatim, Fase 0): "Contact Us – Axis Collective 18® | Axis Collective 18"
- Heading (verbatim, Fase 0): "Let's Talk"
- Baris email (verbatim, Fase 0): "Send us an email hello@axiscollective18.example"
- Alamat Harbourton (verbatim, Fase 0): "Harbourton 5th Floor, 2 Quay Row, HB1 0ZZ"
- Alamat Kingsmere (verbatim, Fase 0): "Kingsmere 3 Linden Square, KM1 0ZZ"
- Telepon (verbatim, Fase 0): "0100 555 0100"
- Latar halaman: pink pucat (Fase 0).
- KONFLIK dengan catatan Tole (alamat/email/telepon lama — lihat section 12). Build mengikuti Fase 0.

### 7.6 Bottom bar (semua halaman — pengganti footer konvensional)
- TIDAK ADA footer konvensional dengan kolom (Fase 0).
- Bar bawah berisi (verbatim, Fase 0): "Axis Collective 18 WORLD ©2026", "Let's Talk", dan tautan sosial: Instagram, LinkedIn, X, Vimeo.
- Baris copyright terpisah / tautan legal: TIDAK tercatat — jangan dibuat.

## 8. KOMPONEN & INTERAKSI
- Intro/loader fullscreen hitam: huruf "Axis Collective 18" berputar; teks "( Loading )" dan "Click & Hold" (dari DOM live, Tole); "Let's Talk". Model interaksi ASLI: click & hold untuk masuk. Replika: tekan-dan-tahan (pointerdown, tahan ~900 ms sampai indikator terisi) untuk menutup intro; melepas sebelum penuh membatalkan. Konten hero tetap ada di DOM di balik overlay. TIDAK ADA tombol "Skip" di situs asli — jangan ditambahkan.
- Wordmark huruf-dieja: "A X I S" dengan spasi lebar + "Axis Collective 18®", berulang sebagai motif. Di replika dieja sebagai huruf individual dengan letter-spacing lebar dan nama aksesibel tunggal "Axis Collective 18" (aria-label) — ini mengikuti cara situs asli mengeksposnya di DOM (huruf per huruf) secara visual.
- Overlay menu: berisi 01 Index, 02 Projects, 03 Contact, 04 World. Perilaku buka/tutup overlay (animasi, pemicu) TIDAK tercatat rinci — replika memakai overlay fullscreen sederhana yang dibuka dari tombol pemicu dan ditutup dari tombol yang sama; pemicu diberi label "Menu" sebagai pendekatan (lihat section 12).
- "Toggle Sound": kontrol suara (label verbatim "Toggle Sound"). Isi audio TIDAK terverifikasi — replika hanya mengubah state label (Sound: On/Off) tanpa memutar audio apa pun; tidak ada file audio yang dibangun.
- Showreel 2025: disebut di hero ("Scroll to play our 2025 Showreel"); tidak ada pemutar video yang terverifikasi — replika menampilkan area stand-in dengan teks tersebut, bukan pemutar video yang berfungsi.
- Daftar proyek: TIDAK ter-render di DOM — bukan accordion, bukan carousel, bukan grid yang teramati; jangan dibangun sebagai komponen apa pun selain penanda.
- Custom cursor: Godly memfilter situs ini di bawah animation/custom-cursor, tetapi perilaku kursor TIDAK terverifikasi di observasi mana pun — tidak dibangun.
- State komponen: empty/loading/error/hover sistematis TIDAK tercatat. Filter/sort/search, pagination — tidak terverifikasi di live site saat ini.
- Animasi transien: huruf "Axis Collective 18" berputar di intro adalah animasi; keadaan akhirnya adalah huruf-huruf "Axis Collective 18" yang bisa dibaca — jangan bekukan frame tengah animasi sebagai teks final.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 13 gerakan. Belum teramati: 7 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Intro letter-flip | load, otomatis | Latar hitam, satu huruf raksasa putih di tengah muncul satu per satu (U, lalu E, lalu N) — tiap huruf muncul di tengah flip, gepeng horizontal/terputar seolah berbalik; tagline "Brand, Digital & Motion" redup di bawah; ~detik ke-16 latar berbalik hitam → krem, huruf jadi hitam, tagline jadi gelap penuh | Total ~26 detik (U 0 detik, E ~6 detik, N ~16 detik, gate ~26 detik); flip per huruf tidak tercatat | Terverifikasi (sumber: Fase 2 batch 9, 23 Nov 2026) |
| 2 | Entry gate / mata googly | setelah intro selesai | Dua oval putih "mata" dengan pupil gelap (mata kiri di bawah, mata kanan di atas kata "Enter" pada "Enter — With Audio" / "Enter — Without Audio"); pupil berpindah posisi mengikuti kursor mouse | Kontinu selama gate tampil | Terverifikasi (sumber: Fase 2 batch 9, 23 Nov 2026) |
| 3 | Transisi Enter | klik "Enter — Without Audio", lalu klik "Enter" | Gate menghilang, homepage terungkap di belakangnya (nav "Projects, Studio, Playground, Journal, Contact", headline "Creating the unexpected", diorama 3D surealis); reveal terjadi antara klik dan capture berikutnya, tanpa tirai/fade yang tertangkap | tidak tercatat | Terverifikasi (sumber: Fase 2 batch 9, 23 Nov 2026) |
| 4 | Hero scene (diorama 3D surealis) | otomatis setelah masuk | Lengkungan putih melayang, lempeng batu, perahu kecil, bola besar seperti mutiara, batu merah di atas air; pantulan/kilau air bergeser sedikit antar screenshot selisih 5 detik, lengkungan/bola/batu tetap di tempat | Kontinu, halus; panjang siklus tidak tercatat | Terverifikasi (sumber: Fase 2 batch 9, 23 Nov 2026 — kilau halus saja) |
| 5 | Loop distorsi headline | otomatis, kontinu | "Creating the unexpected" bergantian antara huruf bersih terbaca dan distorsi vertikal teriris/bergelombang yang tumpang tindih, lalu kembali bersih — siklus glitch/gelombang berulang | Panjang siklus tidak tercatat | Terverifikasi (sumber: Fase 2 batch 9, 23 Nov 2026) |
| 6 | Custom cursor | gerak mouse | Kursor sistem diganti lingkaran tipis kecil yang mengikuti pointer | Kontinu | Terverifikasi (sumber: Fase 2 batch 9, 23 Nov 2026) |
| 7 | Pinned-hero scroll | scroll 1 halaman | Hero TIDAK bergeser pergi — page tetap di tampilan hero yang sama (scroll diserap hero yang di-pin / jarak scroll panjang) | tidak tercatat | Terverifikasi (sumber: Fase 2 batch 9, 23 Nov 2026) |
| 8 | Reveal grid proyek | klik "View our work" → /projects/, lalu scroll 2 halaman | URL berubah ke /projects/ tapi hero tetap terlihat ~4+ detik; setelah scroll lanjut hero memudar/redup dan grid "Our Work" muncul (BRIKO, Wildmeister, Earthkind, The Daily Ledger, VASK, Movers & Mixers, ZEVA, dsb.), partikel kecil abu-abu seperti daun/kelopak melayang, kartu proyek menunjukkan fringing chromatic-aberration merah/biru dan sedikit miring | Transisi >4 detik; tidak terukur persis | Terverifikasi (sumber: Fase 2 batch 9, 23 Nov 2026) |
| 9 | Pill "Our 2025 Wrapped" | load/scroll | Pill gelap kiri bawah hero; posisi dan teks tidak berubah di semua observasi | Tidak ada gerakan | Terverifikasi (sumber: Fase 2 batch 9, 23 Nov 2026 — statis) |
| 10 | Overlay menu buka/tutup | klik | Overlay berisi 01 Index, 02 Projects, 03 Contact, 04 World; perilaku buka/tutup dan animasi transisi tidak tercatat rinci | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 11 | "Toggle Sound" ubah state label | klik | Kontrol "Toggle Sound" hanya mengubah state label (Sound: On/Off); isi audio tidak terverifikasi, tidak ada audio diputar | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 12 | Tema berputar dengan animasi intro | auto | Tema tampaknya berputar dengan animasi intro (Contact pink pucat); batch 9: latar intro berbalik hitam → krem ~detik ke-16; tidak ada toggle manual | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset; Fase 2 batch 9, 23 Nov 2026) |
| 13 | Loader/preloader (intro itu sendiri) | load | Intro letter-flip ~26 detik + entry gate mata googly adalah loader; tidak ada loader terpisah yang teramati | Total intro ~26 detik | Terverifikasi (sumber: Fase 2 batch 9, 23 Nov 2026) |
| 14 | Intro "Click & Hold" untuk masuk | mouse | Klaim lama: pengunjung diminta click & hold untuk masuk ("( Loading )", "Click & Hold" dari DOM Tole); live batch 9: gerbang masuk berupa klik "Enter — With Audio" / "Enter — Without Audio" lalu klik "Enter" — tidak ada click & hold yang teramati | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; dibantah live batch 9) |
| 15 | Entrance lembut backdrop "world" | load | Backdrop "world" masuk dengan entrance yang lembut dan menenangkan | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 16 | Kartu proyek lift + reveal gambar saat hover | hover | Kartu proyek terangkat dan menampilkan gambarnya saat hover; live batch 9: kartu di grid "Our Work" menunjukkan fringing chromatic-aberration dan sedikit miring, tapi lift/reveal saat hover tidak teramati | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 17 | Rollover link nav | hover "Projects" di nav atas | TIDAK ada perubahan terlihat (huruf tidak bergeser/bertukar), meski DOM berisi tiap label nav dua kali — mengisyaratkan efek rollover | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover nav lebih lama / periksa gaya rollover di DevTools |
| 18 | Showreel 2025 diputar saat scroll | scroll | Hero menyebut "Scroll to play our 2025 Showreel"; tidak ada pemutar video terverifikasi; hero live batch 9 tidak lagi menyebut showreel | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll hero, cek apakah showreel terputar dan kontrolnya |
| 19 | Perilaku header saat scroll | scroll | Pinned hero terverifikasi (baris 7); apakah header fixed, menyusut, atau hilang saat scroll tidak diketahui; animasi transisi overlay juga tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll homepage dan amati header serta transisi overlay |
| 20 | Daftar proyek tidak ter-render (klaim Fase 0) | scroll | Klaim Fase 0: daftar proyek tidak ter-render di DOM saat load dan scrolling tidak mengungkapkannya; live batch 9: grid "Our Work" MUNCUL setelah klik "View our work" + scroll (BRIKO, Wildmeister, Earthkind, The Daily Ledger, VASK, Movers & Mixers, ZEVA) | tidak tercatat | TIDAK terverifikasi di observasi (sumber: Fase 0 — klaim dibantah live batch 9, 23 Nov 2026) |

## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian. Satu-satunya alur: masuk lewat intro (Click & Hold) → world/home → Projects / Contact / World lewat overlay menu → Contact (email/telepon).
- Tidak ada form yang dikirim saat observasi; tidak ada transaksi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop. Gestur "Click & Hold" adalah risiko khusus di perangkat sentuh (press-and-hold berperilaku berbeda) dan TIDAK terverifikasi.

## 11. YANG TIDAK ADA
- Tidak ada footer konvensional dengan kolom; hanya bottom bar.
- Tidak ada daftar proyek yang ter-render di DOM homepage maupun halaman Projects (Fase 0) — jangan dikarang.
- Tidak ada tombol CTA di hero; tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, atau newsletter yang teramati.
- Tidak ada toggle tema manual (tema tampaknya berputar dengan animasi intro) — JANGAN dibangun toggle tema.
- Tidak ada pemutar video/audio yang terverifikasi (hanya penyebutan showreel dan kontrol "Toggle Sound").
- Tidak ada pengalih bahasa; tidak ada halaman login/paywall.
- Catatan format lama Tole (generation prompt-nya) merekomendasikan: situs SATU HALAMAN; tombol "Skip" yang terlihat di entry; services line ("Brand, Digital and Motion — brand strategy, digital design, …"); grid proyek berisi "Solaro", "TRIO Staging", "HubLane"; section Studio dengan copy "We're Axis Collective 18, a world-class creative production agency…"; alamat lama (35a Colston Avenue / 90 Paul Street) dan kontak lama (hello@axiscollective18.example, (+44) 0117 922 6892). Itu instruksi format audit lama / rekomendasi "perbaikan", BUKAN situs asli. Aturan Moy melarang menambah/mengubah: replika TIDAK membangun satu halaman (tetap multi-page), TIDAK menambah tombol Skip, TIDAK menambah services line, TIDAK menambah grid proyek, TIDAK menambah section Studio, dan mengikuti alamat/kontak Fase 0. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- KONFLIK HERO: Tole (text fetch) mencatat positioning statement "A brand, digital and motion studio creating refreshingly unexpected ideas and striking visuals that help bold brands cut through the noise." Fase 0 (browser live, 22 Nov 21:20–21:44 WIB) mengamati hero "We are Axis Collective 18, a brand, digital and motion studio." + "We are Axis Collective 18, a brand, digital and motion studio. Scroll to play our 2025 Showreel." Build mengikuti Fase 0. Kemungkinan kalimat Tole berasal dari meta description / halaman lain / versi lama situs; perlu cek ulang live.
- KONFLIK KONTAK: Tole mencatat contact strip "⮡ hello@axiscollective18.example ⮡ (+44) 0117 922 6892" dan alamat Harbourton "35a Colston Avenue, Harbourton, BS1 4TT" serta Kingsmere "90 Paul Street, Kingsmere, EC2A" (dari business listing/profil, bukan dari teks homepage). Fase 0 (browser live) mengamati "Send us an email hello@axiscollective18.example", Harbourton "5th Floor, 2 Quay Row, HB1 0ZZ", Kingsmere "3 Linden Square, KM1 0ZZ", telepon "0100 555 0100". Build mengikuti Fase 0 (observasi live langsung, paling baru). Kemungkinan situs diperbarui / listing lama sudah kedaluwarsa; perlu cek ulang live.
- KONFLIK INTRO: Tole mencatat "( Loading ) Click & Hold" dari DOM; Fase 0 mengamati intro fullscreen hitam dengan huruf "Axis Collective 18" berputar dan "Let's Talk", tanpa menyebut "( Loading )" atau "Click & Hold". Keduanya digabung di spesifikasi ini (loading state + animasi intro) sebagai pendekatan — urutan persis kedua elemen di dalam intro TIDAK terverifikasi; perlu cek ulang live.
- Daftar proyek: TIDAK ter-render di DOM saat load dan scrolling tidak mengungkapkannya (Fase 0). Judul "Solaro", "TRIO Staging", "HubLane — Hubtown | Leading Real Estate Developer in India" hanya dari konten terindeks (Tole), bukan DOM live — TIDAK dibangun. Perlu observasi ulang dengan interaksi (klik/scroll) untuk memastikan apakah daftar proyek muncul setelah interaksi tertentu.
- Halaman World (/world/): isi TIDAK tercatat; tidak dibangun pada pass ini. "Our 2025 Wrapped": lokasi tautan dan isi TIDAK tercatat; tidak dibangun.
- Halaman Projects: warna latar TIDAK tercatat; replika memakai gelap yang sama dengan homepage sebagai pendekatan.
- Latar homepage pasca-intro: tidak tercatat eksplisit; hitam adalah kelanjutan dari intro yang teramati.
- Label dan posisi pemicu overlay menu: TIDAK tercatat. Replika memakai tombol berlabel "Menu" di kanan atas sebagai pendekatan.
- Perilaku buka/tutup overlay menu, animasi transisi, dan perilaku header saat scroll: TIDAK tercatat.
- Showreel 2025: aset video, thumbnail, tombol play, dan posisinya TIDAK terverifikasi; replika hanya area stand-in dengan teks hero.
- Isi audio di balik "Toggle Sound": TIDAK terverifikasi; replika tidak memutar audio.
- Custom cursor (alasan Godly memfilter situs ini): perilaku TIDAK terverifikasi; tidak dibangun.
- Fakta studio dari profil/listing pihak ketiga (Tole section 3: "We're Axis Collective 18, a world-class creative production agency…", est. 2011, 50+ awards termasuk Studio of the Year – an awards gallery, layanan brand strategy/digital/motion, "previously named Teal Lizard"): berasal dari business listing dan profil, BUKAN dari teks homepage live — TIDAK dibangun sebagai section; hanya dicatat di sini.
- Semua nilai hex: perkiraan visual, bukan dari stylesheet. Tidak ada nama font yang dipublikasikan.
- Judul halaman Projects dan World (title tag): tidak tercatat.
- Layout tablet/mobile: belum terverifikasi. Halaman di balik login/paywall: tidak ada yang teramati.
- Foto/gambar berhak cipta: tidak ada gambar proyek yang bisa disalin mentah — replika memakai stand-in (area gelap/gradien) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Godly vs SAAT INI: entri Godly mengkurasi situs ini (crawl Jan 2026); detail page Godly tidak bisa dibuka 22 Nov 2026 (fetch timeout, Godly kini redirect ke Recent/a gallery site). Spesifikasi dan build mengikuti live site 22 Nov 2026.

- KONFLIK BATCH 9 — NAVIGASI: Fase 0 mencatat navigasi HANYA lewat overlay menu (01 Index, 02 Projects, 03 Contact, 04 World), tanpa nav konvensional. Live batch 9 (23 Nov 2026) menampilkan nav atas biasa: "Projects, Studio, Playground, Journal, Contact". Situs kemungkinan berubah sejak Fase 0, atau Fase 0 tidak menangkap nav ini. Keputusan 23 Nov 2026: live terbaru menang — §7.2 dikoreksi ke nav atas live; klaim overlay-only Fase 0 tinggal sebagai catatan sejarah di sini.
- KONFLIK BATCH 9 — HERO: Fase 0 mengamati hero "We are Axis Collective 18, a brand, digital and motion studio." + "…Scroll to play our 2025 Showreel." Live batch 9: headline "Creating the unexpected" + tombol "Explore Our Capabilities" + tombol "View our work". Hero live sudah berbeda; showreel tidak lagi disebut di hero yang teramati.
- KONFLIK BATCH 9 — DAFTAR PROYEK: Fase 0: daftar proyek TIDAK ter-render di DOM dan scrolling tidak mengungkapkannya. Live batch 9: grid "Our Work" muncul setelah klik "View our work" → /projects/ + scroll (BRIKO, Wildmeister, Earthkind, The Daily Ledger, VASK, Movers & Mixers, ZEVA, dsb.). Klaim Fase 0 dibantah; build saat ini (hanya penanda) sudah tidak sesuai live.
- KONFLIK BATCH 9 — INTRO/ENTRY: Tole mencatat "( Loading ) Click & Hold" (gerbang tekan-dan-tahan). Live batch 9: intro letter-flip ~26 detik lalu entry gate mata googly dengan pilihan "Enter — With Audio" / "Enter — Without Audio" + klik "Enter"; tidak ada click & hold yang teramati. Model interaksi Click & Hold di build (dan aturan "JANGAN UBAH MODEL INTERAKSI" di prompt) perlu diputuskan ulang.
- KONFLIK BATCH 9 — CUSTOM CURSOR: spesifikasi lama menyatakan perilaku custom cursor TIDAK terverifikasi dan tidak dibangun. Live batch 9: kursor sistem diganti lingkaran tipis kecil yang mengikuti pointer — TERVERIFIKASI.
- KONFLIK BATCH 9 — WORDMARK: klaim lama baris 6 §8A (wordmark huruf demi huruf masuk saat load) adalah gerakan yang sama dengan intro letter-flip baris 1 — digabung ke baris 1 §8A pada revisi ini.
- Masih belum diketahui (batch 9): durasi/easing per huruf flip, panjang siklus dan easing distorsi headline, apakah hero scene itu video, WebGL, atau CSS; rollover nav (DOM ganda tapi tidak terlihat); durasi transisi grid proyek (>4 detik, tidak terukur persis).
