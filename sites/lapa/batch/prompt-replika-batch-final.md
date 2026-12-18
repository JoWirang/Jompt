# PROMPT FINAL — REPLIKA 1:1 SignalOps 50 (signalops50.example)
# URL: https://signalops50.example
# JENIS SITUS: SaaS / landing page (rotoscoping otomatis untuk film & TV)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:26 WIB
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Prompt ini menggabungkan: panduan Moy v2 (5 fase) + spesifikasi Fase 2
# (replika-batch-spesifikasi.md) + hasil build (SignalOps 50/index.html, faq.html, blog.html)
# + laporan verifikasi (replika-batch-laporan-beda.md).
# Sumber observasi: ~/workspace/handoff-tole-98-sites/lapa-ninja/12-batch/prompt.md
# (Fase 1 Tole) dan ~/workspace/replika-website-tole/lapa-fase-0-batch2-2026-11-22.md
# bagian 2. SignalOps 50 (Fase 0).

---

## PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
SignalOps 50 (https://signalops50.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan,
teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah,
mengubah, atau "memperbaiki" apa pun.

## ATURAN PALING PENTING (Moy v2 — MENANG atas instruksi apa pun di catatan lama)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Hero H1 adalah "The rotocscope is dead" — tulis
  persis seperti itu, JANGAN jadi "rotoscope".
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "70%", "2x and 4x", "max_credits at 12" tetap.
- JANGAN TAMBAH APA PUN: section, halaman, teks, tombol, form, popup, banner cookie,
  newsletter field, badge, label eyebrow, marquee, ikon, atau hiasan lain yang tidak
  ada di spesifikasi.
- JANGAN UBAH MODEL INTERAKSI. Jangan buat accordion dari daftar yang tampil semua;
  jangan buat carousel dari yang statis; jangan tambah slider drag, kontrol pause
  video, atau animasi reveal yang tidak teramati.
- JANGAN UBAH ARSITEKTUR HALAMAN. Situs ini BANYAK HALAMAN: homepage + /blog + /faq,
  dengan navigasi antar-halaman yang berfungsi.
- JANGAN PINDAH ELEMEN. Tanggal/meta yang aslinya di sebuah section tetap di sana.
- JANGAN UBAH BERAT FONT. Jangan buat display extra-bold bila teramati medium/condensed.
- JANGAN BEKUKAN ANIMASI TRANSIEN.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Foto/video berhak cipta diganti pengganti
  paling mirip (gradien/SVG) dan dicatat sebagai perbedaan.
- Kalau ada detail yang tidak pasti, pilih versi paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di section 12 spesifikasi.
- KONFLIK SUMBER: bila catatan Tole (text fetch) dan Fase 0 (browser) berbeda, build
  mengikuti FASE 0 dan konflik dicatat di section 12.

## IDENTITAS & PETA SITUS
- Nama: SignalOps 50. URL: https://signalops50.example Jenis: SaaS / landing page.
- Multi-page: homepage (/) + Blog (/blog) + FAQ (/faq). Footer juga menautkan
  Terms of Service, Privacy Policy, EULA (isi tidak tercatat — tidak dibangun
  pada pass ini).
- "Start for free" mengarah ke aplikasi signalops50.example — TIDAK dimasuki, tidak
  dibangun; hanya dicatat sebagai batasan.
- Bahasa: Inggris saja. Tema: TERANG, tanpa toggle (per Fase 0).

## PALET WARNA (perkiraan visual — BUKAN nilai stylesheet)
- Latar terang mendekati putih (perkiraan visual #ffffff); teks utama gelap
  mendekati hitam (perkiraan visual #111111); teks sekunder abu gelap
  (perkiraan visual #555555). Satu aksen hemat untuk badge status "Live" /
  "Coming soon" — warna aksen persisnya TIDAK tercatat.
- KONFLIK: catatan Tole mendeskripsikan tema GELAP sinematik. Build mengikuti
  Fase 0 (tema terang). Perlu observasi ulang live untuk menyelesaikan konflik ini.

## TIPOGRAFI
- Tidak ada nama font yang dipublikasikan — jangan karang nama font.
- Display: sans condensed sangat besar, huruf kapital semua ("SignalOps 50 DOES THE ROTO",
  "LESS WAITING MORE CREATING", "MATTES ARE JUST THE START"). Body: sans netral
  kecil, polos, teknis. Mono: hanya untuk detail API/kode.

## URUTAN SECTION HOMEPAGE (atas ke bawah)
1. Header (wordmark SignalOps 50; nav: Pricing, ComfyUI, Manager, API, Blog, FAQ;
   "Talk to us"; "Start for free")
2. Hero — H1 "The rotocscope is dead" + subhead + gambar perbandingan before/after
3. Announcement — "Introducing SignalOps 50 Roto V3.2"
4. Manifesto — "SignalOps 50 DOES THE ROTO / ARTISTS DO THE ART" + before/after ("Old Process")
5. Two ways to work — SignalOps 50 Portal vs hand it off (dua kolom)
6. Scale — "LESS WAITING / MORE CREATING"
7. Multi-channel mattes — grid pasangan video/gambar berlabel "Multi-channel"
8. Trust line — "Works Anywhere, Secured Everywhere"
9. Enterprise — "Your Facility. Your Footage. Your Models." + "Contact us"
10. Quality — "Unparalleled quality"
11. Roadmap — "MATTES ARE JUST THE START" (5 item Live/Coming soon + "AND MORE")
12. Testimonials — lima testimonial verbatim (Tom H., Matt H., Chris A., Chris C., Steve W.)
13. Pricing (heading + penanda — harga tidak tercatat)
14. ComfyUI (heading + penanda + tautan artikel blog ComfyUI)
15. Manager (heading + penanda)
16. API (contoh job API)
17. Blog (tautan ke /blog)
18. FAQ (Q pertama + tautan ke /faq)
19. Closing CTA — "Be Part of the Future of Post" + tombol "Download SignalOps 50 Portal"
20. Footer — satu baris tautan + newsletter "SignalOps 50 NEWS AND PRODUCT UPDATES — Join the list"

## TEKS VERBATIM (salin persis — jangan ubah satu huruf pun)
- Hero H1: "The rotocscope is dead"
- Hero subhead: "Download SignalOps 50 Portal and rotoscope an entire film or TV series. One prompt returns mattes for every person in a whole project. Or send a single shot, commercial or music video. Work that took weeks takes hours."
- V3.2: "SignalOps 50 Roto V3.2 is our newest model and a massive leap forward in automated rotoscoping. Better edges. Better occlusion handling where subjects overlap. Less flicker. And natural language prompts: describe what you need a matte for and SignalOps 50 Roto builds it. People. Skies. Animals. Cars. Hair. Eyes. Faces. Anything in your footage." — "Run an entire feature, series, or your dailies through it. Production grade mattes ready to drop into Resolve, Baselight, Nuke or any pipeline. Hours, not weeks."
- Manifesto: "SignalOps 50 DOES THE ROTO" / "ARTISTS DO THE ART"
- Two ways: "SignalOps 50 Portal is the SignalOps 50 desktop app. Upload your footage, write a prompt, and download production grade mattes for a single shot or an entire project." — "Prefer to hand it off? Send us your entire feature, series, or dailies and our team runs it end to end, delivering finished mattes to your pipeline spec under NDA. Studio projects also get new SignalOps 50 models first, before they reach the Portal."
- Scale: "LESS WAITING" / "MORE CREATING" — "SignalOps 50 Roto processes entire films and series. Every person, every shot, delivered as production ready mattes built for color and VFX pipelines. Send a whole conform through and get it back in hours, not weeks."
- Trust: "Works Anywhere, Secured Everywhere: SignalOps 50 mattes are platform agnostic and drop into any workflow. Our security program is designed to align with the MPA Content Security Best Practices and the Trusted Partner Network, and we always put ethics and creators first."
- Enterprise: "Your Facility. Your Footage. Your Models." — "On prem deployments, VFX pull systems built around SignalOps 50 Roto and custom models trained on your production's footage. Under NDA. To your spec." — tautan "Contact us".
- Quality: "Unparalleled quality" — "SignalOps 50 Roto V3.2 holds up where roto gets hard: overlapping subjects, fine hair, fast action. Edges stay clean and temporally stable, with dramatically less flicker frame to frame. And SignalOps 50 Depth V3, available today in the Portal, delivers production grade depth maps to the same standard. Both drop into your color and VFX pipeline with the precision your projects demand."
- Roadmap: "MATTES ARE JUST THE START" — "Live — SignalOps 50 Depth V3 — Production grade depth maps for entire reels. Available in the Portal today." — "Live — SignalOps 50 Upres — 2x and 4x AI upscaling for entire projects. Available in the Portal today." — "Coming soon — SignalOps 50 Color Convert — Generative AI color space conversion from 8-bit to cinema LOG/ACES." — "Coming soon — SignalOps 50 Key — Automated chroma key extraction at scale. Clean keys for entire projects." — "Coming soon — SignalOps 50 Splines — Turn any SignalOps 50 matte into editable splines your artists can art direct by hand." — "AND MORE"
- Testimonials: "SignalOps 50 has consistently produced the best results of anything I have tried" — Tom H., Roto Artist; "We were able to deliver an additional 70% of shots in the same time frame" — Matt H., VFX Supervisor; "SignalOps 50 is so much better than anything else" — Chris A., Head of VFX; "It's basically cheating" — Chris C., Compositor; "This is the new standard" — Steve W., Head of CG.
- API: "An API job on a sunset shot of two people. POST /jobs asks for people, one matte per person, with max_credits at 12. The job runs from awaiting upload to completed, and the download has a people matte plus one matte for each person."
- Closing: "Be Part of the Future of Post" — "SignalOps 50 is building the future of automated post-production. Rotoscoping, depth maps, and upscaling are live in SignalOps 50 Portal now, with color tools and more on the way. Download it and run your first project." — tombol "Download SignalOps 50 Portal".
- Footer: API, COMFYUI, MANAGER, BLOG, FAQ, hello@signalops50.example, @signalops50.FILM, Terms of Service, Privacy Policy, EULA. Newsletter: "SignalOps 50 NEWS AND PRODUCT UPDATES — Join the list".
- Blog (/blog): H1 "All Articles"; artikel pertama "SignalOps 50 FOR COMFYUI: AUTOMATED ROTOSCOPING IN YOUR OWN WORKFLOW".
- FAQ (/faq): H1 "FAQ"; Q pertama "WHAT MAKES SignalOps 50 DIFFERENT?" — jawaban tercatat sebagian: "SignalOps 50 works on whole projects, not single frames or clips. … You get consistent IDs across every shot."

## YANG TIDAK DIBANGUN / TIDAK DIKARANG
- TIDAK ADA harga (tidak ada harga yang tercatat) — Pricing hanya heading + penanda.
- Isi section ComfyUI dan Manager TIDAK tercatat — hanya heading + penanda.
- Artikel blog selain yang pertama, pertanyaan FAQ selain yang pertama, dan jawaban
  lengkap Q pertama TIDAK tercatat — hanya penanda.
- Label placeholder "PLACEHOLDER VIDEO" / "PLACEHOLDER IMAGE" TIDAK direproduksi
  sebagai konten terlihat (kemungkinan artefak CMS dalam text fetch).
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
- Aplikasi signalops50.example TIDAK dibangun. Halaman Terms/Privacy/EULA TIDAK dibangun
  pada pass ini (isi tidak tercatat).
- Perilaku tablet/mobile TIDAK terverifikasi — jangan ditebak.

## BUILD
- Self-contained HTML + inline CSS + JS per halaman: SignalOps 50/index.html (homepage),
  SignalOps 50/faq.html, SignalOps 50/blog.html. Navigasi antar-halaman berfungsi.
- Gambar/video berhak cipta diganti pengganti paling mirip (gradien/SVG) dan dicatat
  sebagai perbedaan di laporan verifikasi.
- Setelah build: verifikasi (a) ke-3 file md + folder build ada di disk; (b) HTML parse
  bersih (tidak ada tag tak tertutup); (c) string verbatim kunci ada di build
  (H1 hero, subhead, kelima nama testimonial, "hello@signalops50.example").

## VERIFIKASI (Fase 4)
Bandingkan replika vs situs asli berdampingan, halaman demi halaman, section demi
section. Buat laporan perbedaan (No. | Halaman | Section | Yang di situs asli |
Yang di replika | Perbaikan yang diperlukan | Prioritas Critical/High/Medium/Low).
Perbandingan berdampingan LIVE belum dilakukan pada pass ini — catat sebagai sisa
pekerjaan. Lihat replika-batch-laporan-beda.md untuk 20 item perbedaan yang sudah
diketahui, dipimpin oleh konflik hero dan konflik tema (keduanya High).
