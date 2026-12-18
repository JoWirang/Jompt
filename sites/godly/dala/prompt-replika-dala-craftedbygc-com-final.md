# Prompt Final Replika 1:1 — Metrik Prime

- **URL:** https://metrikprime.example
- **JENIS SITUS:** Landing page SaaS AI (workplace knowledge / collective wisdom)
- **Tanggal observasi:** 29 Nov 2026 ~11:56 Makkah (tugas browser 11:32–11:56, cloud Env 1; homepage dimuat 2×, scroll penuh, reload 1×)
- **Sumber:** laporan inspeksi batch-121-dps-godly (laporan-inspeksi-batch-121-dps.md) + replika-dala-craftedbygc-com-spesifikasi.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan di luar section INSPEKSI TERMINAL (described, no hex published).

# PERAN

Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, dan membangun ulang website agar sama persis 1:1 dengan aslinya.

# TUJUAN

Bangun ulang website Metrik Prime (https://metrikprime.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Bangun HANYA dari spesifikasi di bawah ini. Jangan membuka situs asli lagi untuk "menambah-nambah" di luar spesifikasi.

# ATURAN DASAR

1. SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil, jangan ubah tanda baca. "STOP MANAGING KNOWLEDGE. START USING IT." disalin persis.
2. JANGAN PERBAIKI TYPO/EJAAN ASLI.
3. JANGAN UBAH ANGKA, HARGA, TANGGAL. Angka disalin persis seperti di spesifikasi.
4. JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau hiasan lain yang tidak ada di spesifikasi. JANGAN buatkan section di bawah hero (Manifesto, "Make decisions with confidence", "Spark lightbulb moments", "Build a better world of work", "Our team", "Build with us.", "Our investors", footer) — section-section itu TIDAK PERNAH terlihat dan TIDAK BOLEH dikarang. JANGAN bangun loading screen (counter 93 → 100, "COMPLETED"). JANGAN bangun strip cookie.
5. JANGAN UBAH MODEL INTERAKSI. Sub-heading hero reveal dibangun dengan timing terukur §8A r3 (1 detik, delay 1 detik, rotate 7°, ease expo.out). Particle field dibangun sebagai canvas partikel yang morph 3 detik + rotasi kontinu per-frame (§8A r4). Hover tombol dan link navigasi BELUM terverifikasi — jangan ditebak. Header sticky BELUM terverifikasi — jangan ditebak.
6. JANGAN UBAH ARSITEKTUR HALAMAN. Situs ini SATU HALAMAN (homepage) + Blog eksternal Medium. Jangan jadikan Blog sebagai view internal.
7. JANGAN PINDAH ELEMEN. Hero tetap di atas particle field.
8. JANGAN UBAH BERAT FONT. Kalau aslinya medium, jangan dibuat extra-bold.
9. JANGAN BEKUKAN ANIMASI TRANSIEN. Reveal sub-heading dan morph/rotasi particle field harus berjalan dengan timing terukur.
10. ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Particle field digambarkan sedetail mungkin sebagai canvas segitiga kecil berwarna; kalau harus memakai pengganti, catat itu sebagai perbedaan di laporan verifikasi.
11. JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
12. JANGAN PERNAH mengarang kode hex warna atau nama font. Warna dan font hanya deskripsi kata-kata di luar section INSPEKSI TERMINAL; kalau tidak terpublikasi tulis "described, no hex published".
13. Durasi/easing animasi HANYA kalau teramati atau terukur terminal dan Terverifikasi; kalau tidak, tulis "tidak tercatat" — jangan karang milidetik.
14. Yang BELUM TERAMATI tetap BELUM TERAMATI — jangan diisi dengan tebakan. Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli, JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

# SPESIFIKASI

# Spesifikasi Replika 1:1 — Metrik Prime

- **URL:** https://metrikprime.example
- **JENIS SITUS:** Landing page SaaS AI (workplace knowledge / collective wisdom)
- **Tanggal observasi:** 29 Nov 2026 ~11:56 Makkah (tugas browser 11:32–11:56, cloud Env 1; homepage dimuat 2×, scroll penuh, reload 1×)
- **Sumber:** laporan inspeksi batch-121-dps-godly (laporan-inspeksi-batch-121-dps.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan di luar section INSPEKSI TERMINAL (described, no hex published).
- **Status:** PARTIAL — section di bawah hero TIDAK PERNAH terlihat (lihat §11).

## 1. IDENTITAS

- Nama situs: Metrik Prime
- URL: https://metrikprime.example
- Jenis situs: Landing page SaaS AI (workplace knowledge / collective wisdom)
- Tanggal observasi: 29 Nov 2026

## 2. PETA SITUS

- Satu halaman (homepage) + halaman kedua eksternal.
- Halaman utama: homepage (https://metrikprime.example)
- Halaman kedua: Blog — EXTERNAL https://metrikprime.example (hanya Cloudflare check yang teramati, konten Medium TIDAK teramati; link TIDAK dibangun sebagai view).
- Link "MANIFESTO" dan "TEAM" adalah anchor di homepage yang sama, bukan halaman terpisah.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Background: hitam murni.
- Headline hero: putih, sangat besar.
- Baris kecil huruf kapital di atas headline: oranye-emas.
- Body copy hero: abu-abu muda.
- Tombol request-access: pil ungu terang (vivid violet).
- Particle field: segitiga-segitiga kecil berwarna kuning, ungu, teal, putih, dan pink membentuk awan mirip bola.
- Teks navigasi header: putih.

## 4. TIPOGRAFI

(described, no font names published)

- Headline hero: sans-serif geometris, sangat besar, bersih, berat medium.
- Baris kecil huruf kapital: sans-serif kecil, huruf kapital semua.
- Body copy: sans-serif polos, berat regular.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Header fixed: logo kiri, navigasi dan tombol ungu kanan.
- Hero: headline dan copy di kiri atas particle field; awan partikel padat di separuh kanan hero.
- Setelah hero, scroll panjang hanya menampilkan particle field full-screen yang terus bermorph — tidak ada section lain yang tertangkap.
- Strip cookie kecil di kanan bawah (lihat §12, tidak dibangun).
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://metrikprime.example)
1. Header fixed ("Metrik Prime" kiri; "MANIFESTO", "TEAM", "BLOG", "REQUEST ACCESS" kanan)
2. Hero (headline + copy + tombol, di atas particle field)
3. Urutan scroll panjang: hanya particle field full-screen yang bermorph (tidak ada section lain yang terlihat)

### Loading screen (teramati saat load, TIDAK dibangun)
1. "Your workplace has the answer. Ask Metrik Prime to find it."
2. "LOADING..." dengan counter persentase (terlihat di 93 dan di 100)
3. "COMPLETED"

## 7. PER SECTION

### 7.1 Header
- Logo verbatim: "Metrik Prime" kiri.
- Navigasi verbatim: "MANIFESTO", "TEAM", "BLOG".
- Tombol verbatim: "REQUEST ACCESS" kanan.

### 7.2 Hero
- Headline verbatim: "Unlock collective wisdom."
- Sub-heading verbatim: "STOP MANAGING KNOWLEDGE. START USING IT."
- Body copy verbatim: "Plug into your team's shared brainpower. Ask Metrik Prime to instantly find anything or anyone from any workplace system. Focus on doing your best work with context, conviction and clarity."
- Tombol verbatim: "REQUEST ACCESS".
- Pada reload terakhir, sub-heading hero tertangkap mid-reveal sebagai "STOP MANAGING KNOWL..." [terpotong di capture itu; baris lengkapnya adalah yang dikutip di atas].
- Separuh kanan hero: awan padat segitiga-segitiga kecil berwarna (kuning, ungu, teal, putih, pink) membentuk awan mirip bola.

### 7.3 Particle field (urutan scroll)
- Particle field full-screen terus bermorph dan berotasi: bentuk bola (sphere), bentuk D, dan awan tersebar (scattered cloud).
- Tidak ada teks atau section lain yang terlihat selama scroll.

### 7.4 Loading screen (teramati, TIDAK dibangun)
- Teks verbatim: "Your workplace has the answer. Ask Metrik Prime to find it." / "LOADING..." / "COMPLETED".
- Counter persentase terlihat di 93 dan di 100.

## 8. KOMPONEN & INTERAKSI

- Header: tetap terlihat saat scroll (sticky — §8A r8 BELUM).
- Tombol "REQUEST ACCESS" (header dan hero): di-hover 2× — tidak ada perubahan terlihat.
- Link navigasi "MANIFESTO": di-hover 2× — tidak ada perubahan terlihat.
- Link "MANIFESTO" dan "TEAM": anchor di homepage yang sama; lompat ke anchor "#manifesto" hanya menampilkan particle field.
- Link "BLOG": membuka situs eksternal Medium (https://metrikprime.example) — hanya Cloudflare check yang teramati.
- Strip cookie kecil kanan bawah: tidak diklik (lihat §12).

### 8A. Tabel per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Load | Loader screen | Percentage counter 93 → 100, lalu "COMPLETED" | BELUM | tidak tercatat | Loading, bukan animasi terverifikasi |
| 2 | Load | Black loader overlay | Overlay clears untuk menampilkan hero; setelah reload terakhir layar hitam "COMPLETED" bertahan lebih dari 5 detik sebelum hero muncul | BELUM | tidak tercatat | Loading |
| 3 | Load | Hero sub-heading | Lines reveal by clipping/sliding in; tertangkap terpotong mid-reveal di satu capture dan lengkap di capture lain | Terverifikasi | 1 detik, delay 1 detik, rotate 7°, ease expo.out | Nilai terukur terminal: splitTextRotateIn (rotate 7, delay 1, duration 1; defaults y 100%, ease expo.out). Judul hero H2 memakai preset sama (delay 0, duration 1) |
| 4 | Ambient/scroll | Particle field segitiga kecil | Cloud terus morph dan berotasi: sphere, D-shape, scattered cloud | Terverifikasi | morph 3 detik (Power0.easeNone) + rotasi kontinu per-frame (0,0005–0,0015 rad/frame/sumbu, tanpa durasi tetap) | Nilai terukur terminal: morph via uniform u_show (1↔3, duration 3, Power0.easeNone) + baseRotation 3 detik Power2.easeOut; rotasi kontinu per-frame (requestAnimationFrame, 0,0005–0,0015 rad/frame/sumbu) tanpa durasi detik |
| 5 | Scroll | Particle field | Scroll-linked morphing of the cloud | BELUM | tidak tercatat | Efek sama dengan r4 — tidak ada gerak scroll-driven terpisah yang terbukti; perubahan bentuk saat scroll adalah morphing ambient yang sama (terminal: komponen scroll sectionProgress 5.2–6.5 → 0–1 dan animPos.scalar adalah faktor yang sama dengan r4) |
| 6 | Hover | Tombol "REQUEST ACCESS" (header dan hero) | Tidak ada perubahan terlihat | BELUM | tidak tercatat | Di-hover 2×, tanpa perubahan di screenshot (terminal: ADA animasi hover CSS .btn__hover clip-path 1,1 detik — nilai terminal-only, bukan fill) |
| 7 | Hover | Link navigasi "MANIFESTO" | Tidak ada perubahan terlihat | BELUM | tidak tercatat | Di-hover 2×, tanpa perubahan di screenshot |
| 8 | Scroll | Header | Header tetap fixed saat scroll | BELUM | tidak tercatat | Sticky (terminal: .header position fixed, z-index 1000 — nilai terminal-only) |

Terdokumentasi: 2 gerakan Terverifikasi. Belum teramati: 6 gerakan/elemen.

## 9. ALUR

1. Load homepage → loading screen (counter 93 → 100, "COMPLETED") → hero (sub-heading reveal, particle field bermorph).
2. Scroll homepage → hanya particle field full-screen yang bermorph; tidak ada section lain yang muncul.
3. Klik "BLOG" → situs eksternal Medium (https://metrikprime.example) — hanya Cloudflare check yang teramati.
4. Klik anchor "MANIFESTO" / "TEAM" → tetap menampilkan particle field (section tujuan tidak pernah terlihat).
5. Alur klik tombol "REQUEST ACCESS": BELUM TERAMATI (tidak diklik).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- Section di bawah hero TIDAK PERNAH terlihat di screenshot mana pun: Manifesto, "Make decisions with confidence", "Spark lightbulb moments", "Build a better world of work", "Our team", "Build with us.", "Our investors", dan footer — JANGAN dikarang; tidak dibangun di replika.
- Loading screen (counter 93 → 100, "COMPLETED") TIDAK dibangun di replika.
- Strip cookie kecil kanan bawah TIDAK dibangun (teksnya hanya di §12).
- Blog adalah situs eksternal Medium (https://metrikprime.example) yang terhenti di Cloudflare check — kontennya tidak teramati; link TIDAK dibangun sebagai view di replika.
- Tidak ada video di halaman yang dikunjungi.
- Tidak ada footer yang teramati.
- Stand-in di replika: particle field dibangun sebagai canvas partikel JavaScript (segitiga-segitiga kecil berwarna yang bermorph/berotasi kontinu, sesuai §8A r4); hero dan header dibangun; section bawah hero tidak dibangun sama sekali.
- Nilai terminal lain (loader: counter naik per 250 ms, spinnerSVG rotate 90 repeat 2 duration 1, mask 0,5 detik, heading 2 detik stagger 0,1/0,15, overlay 0,5 detik; hover tombol clip-path 1,1 detik; header fixed z-index 1000) adalah nilai CSS/JS terukur, TETAPI baris §8A terkait semuanya BELUM — nilai-nilai itu TIDAK dipakai sebagai durasi animasi di replika dan TIDAK mengisi §8A, kecuali r3 dan r4 yang Terverifikasi. Nilai lengkapnya hanya ada di section INSPEKSI TERMINAL.

## 12. YANG BELUM PASTI

- Isi section di bawah hero (Manifesto, "Make decisions with confidence", "Spark lightbulb moments", "Build a better world of work", "Our team", "Build with us.", "Our investors", footer): BELUM TERAMATI.
- Perilaku klik tombol "REQUEST ACCESS": BELUM TERAMATI.
- Perilaku klik link "TEAM" dan "BLOG" di luar yang tercatat di §9: BELUM TERAMATI.
- Konten Blog di Medium (https://metrikprime.example): BELUM TERAMATI (terhenti Cloudflare check).
- Durasi / easing baris §8A r1, r2, r5, r6, r7, r8: tidak tercatat.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Cookie strip kecil kanan bawah: "This website uses cookies. Learn more ACCEPT" — tidak diklik, tidak dibangun di replika.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://metrikprime.example — dicek terminal 29 Nov 2026, homepage HTTP 200, 45.406 B (cocok cek silang parent: 45.406 B, 1× "Metrik Prime").
- Stack: CSS `/css/style.css` — 200, 97.243 B. JS: `theme.js` — 266.120 B; `manifest.js` — 1.594 B.
- H1: `<h1 class="sr">Metrik Prime</h1>` (screen-reader only); hero H2 `landing__title t-56 t-80@xs t-104@sm t-150@md`. Container max-width 360 / 768 / 1.024 / 1.366 / 1.921 px per breakpoint.
- Font: `PPNeueMontreal` (+ stack system-ui…sans-serif); Georgia hanya fallback serif.
- Warna token: `#ffb829` (kuning emas, 11×), `#8052ff` (violet, 7× — tombol), `#fff`, `#000`, `#070707`, `#ecd6ff`, `#bdbdbd`, `#9a9a9a`, `#15846e` (hover tombol), `#189b81`, `#2867b2` / `#1da1f2` (sosial).
- Breakpoint @media: 767 / 768 / 1024 / 1366 / 1919 / 1921 / 360 px. Radius: 10px, 50px, .625rem, 1.25rem, 1.875rem, 2rem, 50%, 100%. Grid: 1fr×3, ×4, ×5.
- Durasi/easing/keyframes terukur (style.css): `@keyframes` charWipeUpIn, charWipeUpOut, fadeIn, opacity, reverseRotateWipeUp, rotateWipeUpIn, rotateWipeUpOut, rotateWipeUpOutReverse, scaleDown, scaleUp, spinner. `animation-duration`: spinner 3 detik (`.site-loader__spinner`), spinner-svg 0,6 detik (scaleUp), loader text 1,5 detik (reverseRotateWipeUp), loading-text 2 detik (rotateWipeUpIn, cubic-bezier(.76,0,.24,1)), heading-inner 1 / 1,5 detik (rotateWipeUpIn), ellipsis `fadeIn 1s steps(2,jump-none) infinite`. Transition: clip-path 1,1 detik cubic-bezier(.215,.61,.355,1) (`.btn__hover`), transform 0,3 detik cubic-bezier(.25,1,.5,1), color/fill 0,5 detik cubic-bezier(.5,1,.89,1), width 0,6 detik cubic-bezier(.19,1,.22,1). Easing lain: cubic-bezier(.14,-.14,.78,.52), ease-in-out, linear.
- Pemetaan ke §8A: r3 (sub-heading hero reveal) — TERPETAKAN. Bukti mentah, `homepage.html`: `<div class="t-16 … t-yellow" animate-from="preset: 'splitTextRotateIn', rotate: 7, delay: 1, duration: 1">Stop managing knowledge. Start using it.</div>` — durasi 1 detik, delay 1 detik, rotate 7°. Preset di `theme.js`: `splitTextRotateIn` defaults `{y:"100%", ease:"expo.out"}`. (Judul hero H2 memakai preset sama: delay 0, duration 1.) r4 (particle field morph/rotasi kontinu) — TERPETAKAN (dengan catatan bentuk nilai). Bukti `theme.js`: morph otak partikel via uniform `u_show` — `activate(){… to(u_show,{value:1,duration:3,ease:"Power0.easeNone"})}` dan `deactivate(){… value:3,duration:3,ease:"Power0.easeNone"}` + `baseRotation y→0 duration 3, Power2.easeOut` → transisi morph 3 detik (u_show 1 = bentuk utuh, 3 = tersebar). Rotasi kontinu TIDAK punya durasi detik — nilainya kecepatan sudut per frame (requestAnimationFrame): `rotationSpeed={x:Qy(5e-4,.0015), y:…, z:…}` per sumbu (acak 0,0005–0,0015 rad/frame) + komponen scroll `+.04*animPos.scalar`, plus lerp mouse `rotation+=.1*(target−current)`; shader wobble `sin/cos(u_time * a_random.y)`. Jadi r4 terpetakan sebagai: morph 3 detik + rotasi kontinu per-frame (tanpa durasi tetap).
- Nilai terminal-only (baris BELUM — JANGAN jadi fill): r1/r2 (loader): counter naik via `setInterval(..., 250)` di `theme.js` (`currentProgress+=1` per tick); timeline GSAP loader: spinnerSVG rotate 90 repeat 2 duration 1 quad.inOut; mask 0,5 detik; heading `yPercent:-120, rotate:2, duration:2, stagger:.1/.15, expo.out`; completedText 0,5 detik power1.out; overlay `autoAlpha:0, duration:.5`. r5 (morph scroll-linked): kode menunjukkan morph/rotasi memang punya komponen scroll (`sectionProgress` 5.2–6.5 → 0–1; `animPos.scalar`), tapi itu faktor yang sama dengan r4 — konsisten dengan keputusan parent (bukan gerak scroll-driven terpisah). r6/r7 (hover tombol/nav): ADA animasi hover di CSS meski observasi "tanpa perubahan": `.btn__hover` clip-path ellipse 1,1 detik (fill `#15846e` menyapu), `.footer__nav__link` color 0,5 detik, underline link manifesto/team `width .6s`. Efeknya halus — kemungkinan alasan observasi tidak menangkapnya. r8 (header sticky): `.header{position:fixed; left:0; width:100%; z-index:1000}` — header memang fixed di CSS.

---
- Section di bawah hero (Manifesto, "Make decisions with confidence", "Spark lightbulb moments", "Build a better world of work", "Our team", "Build with us.", "Our investors", footer) TIDAK PERNAH terlihat — build tidak mengarangnya.
- Loading screen (counter 93 → 100, "COMPLETED") TIDAK dibangun.
- Strip cookie kecil kanan bawah TIDAK dibangun.
- Blog adalah situs eksternal Medium (terhenti Cloudflare check) — build tidak membuatnya sebagai view.
- Particle field dibangun sebagai canvas partikel (morph 3 detik + rotasi kontinu per-frame, §8A r4).
- Sub-heading hero reveal dibangun dengan timing terukur §8A r3 (1 detik, delay 1 detik, rotate 7°, ease expo.out).
- Perilaku mobile/tablet yang tidak teramati ditulis "not verified", bukan ditebak.
