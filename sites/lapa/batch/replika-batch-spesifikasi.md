# SPESIFIKASI REPLIKA — SignalOps 50 (signalops50.example)
# URL: https://signalops50.example
# JENIS SITUS: SaaS / landing page (rotoscoping otomatis untuk film & TV)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site). Fase 0: 22 Nov 2026, 21:20–21:26 WIB (browser)
# Catatan: SEMUA nilai hex di bawah ini adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Tidak ada hex atau nama font yang dipublikasikan galeri Lapa Ninja atau live site —
# warna dan tipografi di bawah ini dideskripsikan dari observasi, bukan diklaim sebagai nilai stylesheet.
# Sumber: ~/workspace/handoff-tole-98-sites/lapa-ninja/12-batch/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/lapa-fase-0-batch2-2026-11-22.md bagian 2. SignalOps 50 (Fase 0).
# KONFLIK SUMBER: catatan Tole (text fetch) dan Fase 0 (browser) berbeda soal hero dan tema —
# lihat section 12. Build mengikuti FASE 0 (observasi browser live, paling baru).
# PENTING: entri galeri Lapa Ninja mempublikasikan situs ini 2025-03-25 (Lapa Inspiration #13);
# spesifikasi ini mengikuti LIVE SITE SAAT INI (22 Nov 2026), bukan capture galeri.

---

## 1. IDENTITAS
- Nama situs: SignalOps 50
- URL: https://signalops50.example
- JENIS SITUS: SaaS / landing page — rotoscoping otomatis untuk film & TV (SignalOps 50 Portal: aplikasi desktop; layanan end-to-end untuk studio; API).
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:26 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch live site (bukan screenshot visual); Fase 0 dari pembukaan homepage, /blog, dan /faq di browser.
- Dibangun dengan Webflow (aset cdn.prod.website-files.com) dengan embed video Vimeo (per catatan Tole).

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman. Homepage: https://signalops50.example
- Section homepage (per Fase 0): Pricing, ComfyUI, Manager, API, Blog, FAQ, plus "Talk to us" dan "Start for free" (sign-up ke signalops50.example).
- Halaman anak yang dikunjungi di Fase 0: /blog dan /faq.
  - Blog: https://signalops50.example — H1 "All Articles"; artikel pertama "SignalOps 50 FOR COMFYUI: AUTOMATED ROTOSCOPING IN YOUR OWN WORKFLOW".
  - FAQ: https://signalops50.example — H1 "FAQ"; Q pertama "WHAT MAKES SignalOps 50 DIFFERENT?".
- Footer (satu baris tautan, tanpa heading kolom — per Fase 0): API, COMFYUI, MANAGER, BLOG, FAQ, hello@signalops50.example, @signalops50.FILM, Terms of Service, Privacy Policy, EULA, dan newsletter ("SignalOps 50 NEWS AND PRODUCT UPDATES — Join the list").
- Halaman login/paywall: "Start for free" mengarah ke aplikasi (signalops50.example) — TIDAK dimasuki saat observasi, tidak dibangun; hanya dicatat sebagai batasan.
- Urutan replikasi (per Fase 0): homepage (termasuk section Pricing, FAQ, Blog), FAQ, Blog. Pada pass ini yang dibangun: homepage (index.html) + faq.html + blog.html. Halaman Terms of Service, Privacy Policy, EULA tidak dibangun pada pass ini (isi tidak tercatat — lihat section 12).
- Sifat konten: konten marketing STATIS; gambar perbandingan hero (stills before/after rotoscoping); 10 embed video Vimeo (autoplay, loop, muted, background — per catatan Tole). Tidak ada video dengan suara, audio, peta, atau 3D yang terlihat. Bahasa: Inggris saja — tidak ditemukan pemilih bahasa. Tema: TERANG (per Fase 0), tanpa toggle gelap/terang. KONFLIK dengan catatan Tole yang mendeskripsikan tema gelap sinematik — lihat section 12.

## 3. PALET WARNA (perkiraan visual — BUKAN nilai stylesheet)
- Tema terang (per Fase 0): latar terang/putih, tipe gelap. TIDAK ADA hex yang dipublikasikan galeri atau live site — semua nilai di bawah ini adalah perkiraan visual dari observasi dan TIDAK boleh diklaim sebagai nilai stylesheet.
- Latar: terang, mendekati putih (perkiraan visual #ffffff).
- Teks utama: gelap, mendekati hitam (perkiraan visual #111111).
- Teks sekunder: abu gelap (perkiraan visual #555555).
- Aksen: satu aksen dipakai hemat untuk label status "Live" / "Coming soon" (per catatan Tole); warna aksen persisnya TIDAK tercatat — lihat section 12.
- Warna lain muncul hampir hanya di dalam gambar/video film (before/after mattes, stills).
- KONFLIK: catatan Tole mendeskripsikan "near-black background with white display type" (tema gelap sinematik). Fase 0 (browser, paling baru) mencatat tema terang. Build mengikuti Fase 0 — lihat section 12.
- Tidak ada gradien yang tercatat; tidak ada warna aksen lain yang tercatat.

## 4. TIPOGRAFI
- Tidak ada nama font yang dipublikasikan — jangan karang nama font.
- Display: huruf sans condensed yang sangat besar, huruf kapital semua untuk baris display ("SignalOps 50 DOES THE ROTO", "LESS WAITING MORE CREATING", "MATTES ARE JUST THE START") — beratnya teramati berat/condensed (per catatan Tole, "heavy condensed sans" — deskripsi, bukan nama font).
- Body: sans netral kecil, polos, teknis (API jobs, pengiriman EXR/ProRes, Nuke/Resolve/Baselight).
- Mono: untuk detail API/kode (contoh job API di hero) — per catatan Tole.
- Kontras ukuran ekstrem antara display lines dan body copy (per catatan Tole).
- Radius sudut, bayangan, garis pemisah: tidak tercatat di kedua sumber — lihat section 12.

## 5. LAYOUT UMUM
- Landing page SaaS satu kolom vertikal, section demi section dari atas ke bawah (per catatan Tole).
- Baris display besar berulang sebagai perangkat section ("SignalOps 50 DOES THE ROTO / ARTISTS DO THE ART", "LESS WAITING / MORE CREATING", "MATTES ARE JUST THE START").
- Perbandingan before/after (stills dan video) adalah pola visual inti halaman.
- Label status "Live" / "Coming soon" dipakai konsisten sebagai badge teks pada roadmap.
- Lebar maksimum container, padding sisi, jarak antar-section: tidak tercatat di kedua sumber — lihat section 12.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — SINTESIS dari kedua sumber; urutan relatif bagian yang hanya ada di satu sumber dicatat di section 12:
1. Header / nav (wordmark SignalOps 50; tautan ke section — label nav persis TIDAK terverifikasi, lihat section 12; "Talk to us" dan "Start for free")
2. Hero — H1 "The rotocscope is dead" + subhead (per Fase 0)
3. Announcement — "Introducing SignalOps 50 Roto V3.2" (per catatan Tole)
4. Manifesto — "SignalOps 50 DOES THE ROTO / ARTISTS DO THE ART" + before/after (per catatan Tole)
5. Two ways to work — SignalOps 50 Portal vs hand it off (per catatan Tole)
6. Scale statement — "LESS WAITING / MORE CREATING" (per catatan Tole)
7. Multi-channel mattes — grid video/gambar (per catatan Tole)
8. Trust line — "Works Anywhere, Secured Everywhere" (per catatan Tole)
9. Enterprise — "Your Facility. Your Footage. Your Models." (per catatan Tole)
10. Quality — "Unparalleled quality" (per catatan Tole)
11. Roadmap — "MATTES ARE JUST THE START" (per catatan Tole)
12. Testimonials — lima testimonial (per Fase 0; posisi relatif terhadap section lain TIDAK tercatat — lihat section 12)
13. Pricing (per Fase 0; isi TIDAK tercatat — lihat section 12)
14. ComfyUI (per Fase 0; isi TIDAK tercatat — lihat section 12)
15. Manager (per Fase 0; isi TIDAK tercatat — lihat section 12)
16. API (per Fase 0; contoh job API per catatan Tole)
17. Blog (per Fase 0; tautan ke /blog)
18. FAQ (per Fase 0; tautan ke /faq)
19. Closing CTA — "Be Part of the Future of Post" + tombol "Download SignalOps 50 Portal" (per catatan Tole)
20. Footer — satu baris tautan + newsletter
Halaman Blog (/blog): H1 "All Articles" + daftar artikel (hanya artikel pertama yang tercatat).
Halaman FAQ (/faq): H1 "FAQ" + daftar pertanyaan (hanya Q pertama yang tercatat).

## 7. PER SECTION
### 7.1 Header / nav
- Kiri: wordmark "SignalOps 50". Kanan: "Talk to us" dan "Start for free" (per Fase 0).
- Label nav persis dan urutannya TIDAK terverifikasi di kedua sumber (text fetch Tole tidak mengembalikan label nav; Fase 0 mencatat nama section, bukan label nav). Catatan Tole mengusulkan header minimal (SignalOps 50 wordmark, Products / Enterprise / Download) dan menandai nav sebagai "not verified" — itu USULAN, bukan observasi. Di replika, nav memakai nama section yang tercatat di Fase 0 (Pricing, ComfyUI, Manager, API, Blog, FAQ) sebagai anchor — lihat section 12.
- Tidak ada: kolom pencarian, ikon keranjang/akun, pengalih bahasa, toggle gelap/terang di header (terkonfirmasi Fase 0: tema terang, tanpa toggle).
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat — lihat section 12.

### 7.2 Hero
- H1 (verbatim, per Fase 0 — TULIS PERSIS, jangan "diperbaiki" menjadi "rotoscope"): "The rotocscope is dead"
- Subhead (verbatim, per Fase 0): "Download SignalOps 50 Portal and rotoscope an entire film or TV series. One prompt returns mattes for every person in a whole project. Or send a single shot, commercial or music video. Work that took weeks takes hours."
- Gambar: gambar perbandingan hero (stills before/after rotoscoping) — per Fase 0.
- KONFLIK HERO (lihat section 12): catatan Tole mencatat hero yang berbeda: headline "SignalOps 50 Portal. Automated End to End. Roto Full Movies. Roto Single Shots. Depth and Upscale. Any Prompt." plus contoh job API. Build mengikuti Fase 0.
- Tombol di hero: tidak tercatat persis di kedua sumber — subhead menyebut "Download SignalOps 50 Portal" sebagai tindakan, tetapi label tombol hero TIDAK tercatat. Jangan karang tombol hero — lihat section 12.

### 7.3 Announcement — "Introducing SignalOps 50 Roto V3.2" (per catatan Tole)
- Judul (verbatim): "Introducing SignalOps 50 Roto V3.2"
- Paragraf 1 (verbatim): "SignalOps 50 Roto V3.2 is our newest model and a massive leap forward in automated rotoscoping. Better edges. Better occlusion handling where subjects overlap. Less flicker. And natural language prompts: describe what you need a matte for and SignalOps 50 Roto builds it. People. Skies. Animals. Cars. Hair. Eyes. Faces. Anything in your footage."
- Paragraf 2 (verbatim): "Run an entire feature, series, or your dailies through it. Production grade mattes ready to drop into Resolve, Baselight, Nuke or any pipeline. Hours, not weeks."
- Deskripsi galeri Lapa Ninja (versi lebih pendek dari klaim yang sama): "SignalOps 50 is a full service company specializing in automating rotoscoping for high volumes of footage. We can process your entire show, film or even dailies and deliver mattes as multi-channel EXRs or ProRes files, seamlessly integrating into your existing pipeline. With SignalOps 50, rotoscoping an entire film takes hours, not weeks."

### 7.4 Manifesto (per catatan Tole)
- Baris display (verbatim): "SignalOps 50 DOES THE ROTO" / "ARTISTS DO THE ART"
- Dengan gambar before/after dan sebuah grafis panah.
- Label "Old Process" muncul dua kali, melabeli perbandingan before/after (per catatan Tole, tanpa penjelasan lebih lanjut).

### 7.5 Two ways to work (per catatan Tole)
- Kolom 1 (verbatim): "SignalOps 50 Portal is the SignalOps 50 desktop app. Upload your footage, write a prompt, and download production grade mattes for a single shot or an entire project."
- Kolom 2 (verbatim): "Prefer to hand it off? Send us your entire feature, series, or dailies and our team runs it end to end, delivering finished mattes to your pipeline spec under NDA. Studio projects also get new SignalOps 50 models first, before they reach the Portal."

### 7.6 Scale statement (per catatan Tole)
- Baris display (verbatim): "LESS WAITING" / "MORE CREATING"
- Copy (verbatim): "SignalOps 50 Roto processes entire films and series. Every person, every shot, delivered as production ready mattes built for color and VFX pipelines. Send a whole conform through and get it back in hours, not weeks."

### 7.7 Multi-channel mattes (per catatan Tole)
- Serangkaian pasangan video/gambar berlabel "Multi-channel".
- CATATAN PENTING: teks fetch menampilkan label "PLACEHOLDER VIDEO" dan "PLACEHOLDER IMAGE" di grid ini — label itu tercatat verbatim sebagai artefak CMS yang mungkin muncul di teks fetch, dan catatan Tole sendiri menyatakan rebuild TIDAK BOLEH mereproduksi label placeholder itu sebagai konten terlihat. Di replika, grid dibangun sebagai slot media pengganti (gradien/SVG) tanpa label placeholder — lihat section 12 dan laporan verifikasi.

### 7.8 Trust line (per catatan Tole)
- Teks (verbatim): "Works Anywhere, Secured Everywhere: SignalOps 50 mattes are platform agnostic and drop into any workflow. Our security program is designed to align with the MPA Content Security Best Practices and the Trusted Partner Network, and we always put ethics and creators first."

### 7.9 Enterprise (per catatan Tole)
- Judul (verbatim): "Your Facility. Your Footage. Your Models."
- Copy (verbatim): "On prem deployments, VFX pull systems built around SignalOps 50 Roto and custom models trained on your production's footage. Under NDA. To your spec."
- Tautan: "Contact us".

### 7.10 Quality (per catatan Tole)
- Judul (verbatim): "Unparalleled quality"
- Copy (verbatim): "SignalOps 50 Roto V3.2 holds up where roto gets hard: overlapping subjects, fine hair, fast action. Edges stay clean and temporally stable, with dramatically less flicker frame to frame. And SignalOps 50 Depth V3, available today in the Portal, delivers production grade depth maps to the same standard. Both drop into your color and VFX pipeline with the precision your projects demand."

### 7.11 Roadmap — "MATTES ARE JUST THE START" (per catatan Tole)
- Baris display (verbatim): "MATTES ARE JUST THE START"
- Item (verbatim, lima item + penutup):
  - "Live — SignalOps 50 Depth V3 — Production grade depth maps for entire reels. Available in the Portal today."
  - "Live — SignalOps 50 Upres — 2x and 4x AI upscaling for entire projects. Available in the Portal today."
  - "Coming soon — SignalOps 50 Color Convert — Generative AI color space conversion from 8-bit to cinema LOG/ACES."
  - "Coming soon — SignalOps 50 Key — Automated chroma key extraction at scale. Clean keys for entire projects."
  - "Coming soon — SignalOps 50 Splines — Turn any SignalOps 50 matte into editable splines your artists can art direct by hand."
  - "AND MORE"

### 7.12 Testimonials (per Fase 0 — verbatim, lima testimonial)
- "SignalOps 50 has consistently produced the best results of anything I have tried" — Tom H., Roto Artist
- "We were able to deliver an additional 70% of shots in the same time frame" — Matt H., VFX Supervisor
- "SignalOps 50 is so much better than anything else" — Chris A., Head of VFX
- "It's basically cheating" — Chris C., Compositor
- "This is the new standard" — Steve W., Head of CG
- Posisi testimonial di halaman TIDAK tercatat — lihat section 12.

### 7.13 Pricing (per Fase 0)
- Section bernama "Pricing" ada di homepage. TIDAK ADA harga yang muncul di text fetch Tole ("no prices appeared in the fetched text, so none are claimed") dan Fase 0 tidak mencatat harga apa pun. Jangan karang harga — lihat section 12.

### 7.14 ComfyUI (per Fase 0)
- Section bernama "ComfyUI" ada di homepage. Isi section TIDAK tercatat. Artikel blog pertama terkait ComfyUI — lihat 7.17. Jangan karang isi — lihat section 12.

### 7.15 Manager (per Fase 0)
- Section bernama "Manager" ada di homepage. Isi section TIDAK tercatat. Jangan karang isi — lihat section 12.

### 7.16 API (per Fase 0 + catatan Tole)
- Section bernama "API" ada di homepage.
- Contoh job API (per catatan Tole, dari hero dalam text fetch): "An API job on a sunset shot of two people. POST /jobs asks for people, one matte per person, with max_credits at 12. The job runs from awaiting upload to completed, and the download has a people matte plus one matte for each person."
- Detail endpoint/kode lain TIDAK tercatat — lihat section 12.

### 7.17 Blog (per Fase 0)
- Tautan/section "Blog" di homepage mengarah ke /blog.
- Halaman Blog (/blog): H1 (verbatim) "All Articles".
- Artikel pertama (verbatim): "SignalOps 50 FOR COMFYUI: AUTOMATED ROTOSCOPING IN YOUR OWN WORKFLOW".
- Artikel lain, tanggal, author, ringkasan: TIDAK tercatat — lihat section 12.

### 7.18 FAQ (per Fase 0)
- Tautan/section "FAQ" di homepage mengarah ke /faq.
- Halaman FAQ (/faq): H1 (verbatim) "FAQ".
- Q pertama (verbatim): "WHAT MAKES SignalOps 50 DIFFERENT?"
- Jawaban Q pertama — TERCATAT SEBAGIAN (terpotong di Fase 0, dengan "…" seperti tercatat): "SignalOps 50 works on whole projects, not single frames or clips. … You get consistent IDs across every shot."
- Pertanyaan lain dan jawaban lengkap: TIDAK tercatat — lihat section 12.

### 7.19 Closing CTA (per catatan Tole)
- Judul (verbatim): "Be Part of the Future of Post"
- Copy (verbatim): "SignalOps 50 is building the future of automated post-production. Rotoscoping, depth maps, and upscaling are live in SignalOps 50 Portal now, with color tools and more on the way. Download it and run your first project."
- Tombol (verbatim): "Download SignalOps 50 Portal"

### 7.20 Footer (per Fase 0)
- Satu baris tautan, tanpa heading kolom. Tautan (dalam urutan seperti tercantum di Fase 0): API, COMFYUI, MANAGER, BLOG, FAQ, hello@signalops50.example, @signalops50.FILM, Terms of Service, Privacy Policy, EULA.
- Newsletter: "SignalOps 50 NEWS AND PRODUCT UPDATES — Join the list".
- Baris copyright: TIDAK tercatat — lihat section 12.
- Tautan footer di catatan Tole TIDAK teramati ("the footer were not observed") — daftar di atas berasal dari Fase 0.

## 8. KOMPONEN & INTERAKSI
- Header minimal: wordmark SignalOps 50 + nav + "Talk to us" + "Start for free" (ke signalops50.example).
- Hero dengan gambar perbandingan before/after (stills); interaksi slider before/after TIDAK terverifikasi — per catatan Tole, "the before/after slider interaction" tidak terverifikasi. Di replika, perbandingan ditampilkan sebagai dua panel berdampingan (before/after) tanpa slider yang berfungsi — lihat laporan verifikasi.
- 10 embed video Vimeo (autoplay, loop, muted, background — per catatan Tole); OBSERVASI LIVE 23 Nov 2026: semua iframe Vimeo mati di browser ini (ikon broken-image, 11 ID video — lihat §8A baris 9 dan §12), tidak ada video yang main. Di replika, video diganti slot media pengganti (gradien/SVG) — lihat laporan verifikasi.
- Label status "Live" / "Coming soon" sebagai badge teks pada roadmap (konsisten).
- Baris display besar yang berulang sebagai perangkat section.
- Grid matte multi-channel (pasangan video/gambar).
- Tautan "Contact us" (Enterprise) dan tombol "Download SignalOps 50 Portal" (closing CTA).
- Newsletter footer: "SignalOps 50 NEWS AND PRODUCT UPDATES — Join the list" (field/form persisnya TIDAK tercatat — lihat section 12).
### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 8 gerakan. Belum teramati: 9 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Load tanpa preloader | auto | Tidak ada preloader; wordmark raksasa "SignalOps 50", "AUTOMATED POST-PRODUCTION", "Automated Roto", "DOWNLOAD FOR MAC", "DOWNLOAD FOR WINDOWS" langsung tampil dan bisa dipakai seketika | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser Environment 2) |
| 2 | Hero statis — tanpa gerakan kontinu | auto | Dua screenshot hero berjarak 5 detik identik; tidak ada video autoplay, marquee, counter, atau rotasi yang main di hero | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser Environment 2) |
| 3 | Nav tetap pinned saat scroll | scroll | Nav ("CONTACT US" / "SignalOps 50" / "DOWNLOAD") tetap menempel di atas saat scroll | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser Environment 2) |
| 4 | Section reveal saat scroll | scroll | Section muncul saat scroll; tidak ada section pinned, parallax, atau scroll-jacking yang teramati | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser Environment 2) |
| 5 | Hover "DOWNLOAD FOR MAC" tanpa perubahan | hover | Hover tombol "DOWNLOAD FOR MAC" tidak menimbulkan perubahan terlihat | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser Environment 2) |
| 6 | Tab "SignalOps 50 FOR COMFYUI" berganti seketika | klik | Klik tab langsung menampilkan diagram node ComfyUI ("Load Video" masuk ke "SignalOps 50 Process Video", sunset shot) dengan tombol "PAUSE" | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser Environment 2) |
| 7 | Toggle "PAUSE" / "PLAY" animasi ComfyUI | klik | Klik "PAUSE" mengubah tombol menjadi "▶ PLAY" / "Play the animation" | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser Environment 2) |
| 8 | Pan lambat melintasi canvas ComfyUI | auto | Panel ComfyUI adalah pan lambat melintasi canvas — setelah 5 detik menampilkan "SignalOps 50 Result Video" / "Save Video" dan siluet matte putih; satu-satunya gerakan kontinu yang teramati di halaman | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser Environment 2) |
| 9 | Video Vimeo autoplay muted loop | auto | Klaim lama: 10 embed video Vimeo terputar otomatis tanpa suara dan berulang. Live 23 Nov 2026: SEMUA iframe Vimeo mati — hero menampilkan tiga ikon broken-image untuk video 1057289997 (parameter background=1&autoplay=1&loop=1&muted=1) dengan pesan "might be temporarily down or it may have moved permanently to a new web address"; kegagalan sama untuk "SignalOps 50 Roto V3.2 matte demo" (1179962126), "DanielZ_&Walsh_Batch_DemoVideo_02" (1057290055), dan video 1057599663, 1057602884, 1057603948, 1057603494, 1057603388, 1057289969, 1057609988, 1057339950. Tidak ada video autoplay yang main di mana pun di browser ini — video tidak main, bukan "tidak ada video" | tidak tercatat | TIDAK terverifikasi di observasi (observasi live 23 Nov 2026, cloud browser Environment 2 — semua iframe Vimeo mati) |
| 10 | Display lines reveal kata demi kata saat scroll | scroll | Baris display besar terungkap kata demi kata saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 11 | Video pause otomatis saat scroll keluar + kontrol pause | scroll | Video berhenti saat keluar viewport; ada kontrol pause yang terlihat — videonya sendiri mati di observasi live (lihat baris 9), jadi perilaku ini tidak bisa teramati; satu-satunya kontrol pause yang terlihat adalah tombol "PAUSE" panel ComfyUI (baris 7), bukan kontrol video Vimeo | tidak tercatat | TIDAK terverifikasi di observasi (observasi live 23 Nov 2026, cloud browser Environment 2 — video Vimeo mati) |
| 12 | Roadmap fade-in satu per satu | scroll | Item roadmap memudar masuk satu per satu | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 13 | Dot pada badge "Live" | auto | Badge "Live" punya dot halus yang stabil; badge "Coming soon" statis | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 14 | Marquee "SignalOps 50 PORTAL. AUTOMATED END TO END. ROTO FULL MOVIES. ROTO SINGLE SHOTS. DEPTH AND UPSCALE. ANY PROMPT." | auto | Region marquee dengan teks tersebut ada di halaman (di bawah fold saat rest); apakah teksnya bergerak tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang (amati gerakan marquee: arah, kecepatan, loop) |
| 15 | Draggable comparison slider before/after | drag | Pasangan before/after digeser dengan slider yang bisa di-drag; kedua slider teramati di posisi "50" | tidak tercatat | BELUM TERAMATI — perlu observasi ulang (drag slider dan amati apakah perbandingan bergeser) |
| 16 | Destinasi tombol "DOWNLOAD" | klik | Klik tombol download (akan memulai unduhan aplikasi desktop) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang (destinasi download tidak diklik saat observasi) |
| 17 | "JOIN THE LIST" (newsletter footer) | klik | Aksi newsletter footer "SignalOps 50 NEWS AND PRODUCT UPDATES — Join the list" | tidak tercatat | BELUM TERAMATI — perlu observasi ulang (field/form dan aksi submit newsletter) |
- State komponen: empty/no-data, loading, error, hover, aktif/nonaktif — TIDAK tercatat di kedua sumber.
- Filter/sort/pencarian, pagination, "load more", infinite scroll — tidak ada yang tercatat.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan asumsikan.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs publik.
- Satu-satunya alur: navigasi — klik tautan nav/footer → halaman terkait; klik "Start for free" → aplikasi signalops50.example (tidak dimasuki saat observasi); klik "Download SignalOps 50 Portal" → unduhan aplikasi desktop (tidak dilakukan saat observasi); klik "Contact us" → kontak (detail tidak tercatat).
- Tidak ada transaksi yang diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Catatan Tole merekomendasikan verifikasi display lines di 390 px — itu rekomendasi, bukan hasil observasi.

## 11. YANG TIDAK ADA
- Tidak ada harga yang tampil di teks yang ter-fetch (per catatan Tole) — jangan tambah harga.
- Tidak ada toggle gelap/terang (terkonfirmasi Fase 0).
- Tidak ada pengalih bahasa (terkonfirmasi Fase 0).
- Tidak ada form, kolom pencarian, keranjang, atau checkout di situs publik (yang teramati).
- Tidak ada popup, modal, atau banner cookie yang teramati selama kunjungan.
- Tidak ada pemutar video/audio dengan suara — video Vimeo bersifat background (autoplay, loop, muted).
- Label placeholder "PLACEHOLDER VIDEO" / "PLACEHOLDER IMAGE" TIDAK direproduksi sebagai konten terlihat (artefak CMS dalam text fetch; catatan Tole sendiri melarangnya).
- Aplikasi signalops50.example di balik "Start for free" tidak dibangun; hanya dicatat sebagai batasan.
- Penyimpangan sadar dari generation prompt Tole (format lama): prompt Tole merekomendasikan MENAMBAH animasi (reveal kata per kata, draggable slider, kontrol pause video, fade-in roadmap) dan mendeskripsikan ulang hero/nav/footer yang "tidak terverifikasi" — itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah/mengubah: replika TIDAK membangun animasi itu dan TIDAK memakai hero/nav/footer karangan Tole. Penyimpangan ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- KONFLIK HERO: catatan Tole (text fetch, 22 Nov 2026) mencatat hero: "SignalOps 50 Portal. Automated End to End. Roto Full Movies. Roto Single Shots. Depth and Upscale. Any Prompt." plus contoh job API di hero. Fase 0 (browser live, 22 Nov 21:20–21:26 WIB) mencatat H1 "The rotocscope is dead" + subhead "Download SignalOps 50 Portal and rotoscope an entire film or TV series. … Work that took weeks takes hours." Build mengikuti Fase 0 (observasi browser live, paling baru). Kemungkinan hero berubah antara dua pengamatan, atau text fetch menangkap elemen berbeda (mis. teks di dalam media hero). Perlu cek ulang live.
- KONFLIK TEMA: catatan Tole mendeskripsikan tema GELAP sinematik ("near-black background with white display type", "light sections only where the copy demands contrast"). Fase 0 mencatat tema TERANG, tanpa toggle. Build mengikuti Fase 0. Perlu cek ulang live — kemungkinan tema berubah, atau text fetch tidak bisa menentukan tema dan deskripsi gelap itu asumsi dari karakter sinematik situs.
- Label nav header persis + urutannya: tidak terverifikasi di kedua sumber. Nav di replika memakai nama section Fase 0 (Pricing, ComfyUI, Manager, API, Blog, FAQ) sebagai anchor — itu pendekatan, bukan hasil observasi.
- Tombol di hero: label tombol hero tidak tercatat di kedua sumber. Subhead menyebut "Download SignalOps 50 Portal" sebagai tindakan, tetapi itu bukan label tombol yang terverifikasi.
- Isi section Pricing: tidak tercatat (tidak ada harga di text fetch; Fase 0 hanya menamai section). Di replika hanya heading + penanda.
- Isi section ComfyUI: tidak tercatat. Di replika hanya heading + penanda + tautan ke artikel blog ComfyUI.
- Isi section Manager: tidak tercatat. Di replika hanya heading + penanda.
- Detail API selain contoh job (endpoint lain, contoh kode lengkap, harga kredit): tidak tercatat.
- Artikel blog selain yang pertama (judul, tanggal, author, ringkasan): tidak tercatat. Di replika hanya artikel pertama + penanda.
- Pertanyaan FAQ selain yang pertama, dan jawaban lengkap Q pertama (terpotong dengan "…" di Fase 0): tidak tercatat. Di replika hanya Q pertama dengan jawaban sebagian seperti tercatat + penanda.
- Posisi testimonial di halaman: tidak tercatat (Fase 0 mencatat isinya, bukan posisinya). Penempatan di replika (setelah roadmap, sebelum Pricing) adalah pendekatan.
- Urutan relatif section Fase 0-only (Pricing, ComfyUI, Manager, API, Blog, FAQ) terhadap section Tole (announcement → closing CTA): tidak terverifikasi. Urutan di section 6 mengikuti urutan tercantum catatan Tole untuk blok konten, dengan section Fase 0 ditempatkan setelah roadmap — pendekatan, bukan observasi.
- Label "PLACEHOLDER VIDEO" / "PLACEHOLDER IMAGE" di grid matte: muncul di text fetch Tole; kemungkinan artefak CMS, bukan konten terlihat. Tidak direproduksi sebagai konten terlihat; perlu cek ulang live apakah slot grid itu berisi media nyata.
- Interaksi slider before/after: tidak terverifikasi (per catatan Tole). Drag slider belum dites (observasi live 23 Nov 2026).
- KONFLIK VIDEO VIMEO (observasi live 23 Nov 2026, cloud browser Environment 2): SEMUA iframe Vimeo di halaman mati — video tidak main di browser ini, bukan "tidak ada video". Hero menampilkan tiga ikon broken-image untuk video 1057289997 (background=1&autoplay=1&loop=1&muted=1) dengan pesan "might be temporarily down or it may have moved permanently to a new web address"; kegagalan sama untuk "SignalOps 50 Roto V3.2 matte demo" (1179962126), "DanielZ_&Walsh_Batch_DemoVideo_02" (1057290055), dan video 1057599663, 1057602884, 1057603948, 1057603494, 1057603388, 1057289969, 1057609988, 1057339950. Klaim lama "10 embed video Vimeo autoplay loop muted" TIDAK terverifikasi di observasi ini. Satu-satunya gerakan kontinu yang teramati adalah pan lambat canvas ComfyUI (§8A baris 8). Perlu observasi ulang di browser/jaringan lain untuk memastikan apakah video mati hanya di browser ini atau memang sudah tidak tersedia.
- Warna aksen persis untuk badge "Live" / "Coming soon": tidak tercatat. Semua hex adalah perkiraan visual.
- Radius sudut, bayangan, garis pemisah, lebar maksimum container, padding sisi, jarak antar-section: tidak tercatat di kedua sumber.
- Perilaku header saat scroll: tidak tercatat.
- Field/form newsletter footer ("Join the list"): persisnya tidak tercatat (hanya teks ajakan).
- Baris copyright / baris bawah footer: tidak tercatat.
- Judul halaman (title tag): tidak tercatat.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada.
- Layout tablet/mobile: belum terverifikasi.
- Halaman Terms of Service, Privacy Policy, EULA: ada di footer, isi tidak tercatat, tidak dibangun pada pass ini.
- Aplikasi signalops50.example di balik "Start for free": isi tidak teramati, tidak dibangun.
- Konten dinamis: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Foto/gambar/video berhak cipta: stills film, before/after mattes, dan video Vimeo tidak bisa disalin mentah — replika memakai pengganti gradien/SVG yang dibangun dari deskripsi, dan mencatatnya sebagai perbedaan di laporan verifikasi.
- 2025 vs SAAT INI: entri Lapa Ninja mempublikasikan situs ini 2025-03-25; spesifikasi dan build mengikuti live site saat ini (22 Nov 2026).
