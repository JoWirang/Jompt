# Prompt Final Replika 1:1 — Monochrome Press Plus

- **URL:** https://monochromepressplus.example
- **JENIS SITUS:** Creative agency (agensi kreatif)
- **Tanggal observasi:** 29 Nov 2026 ~13:07 Makkah (tugas browser 12:36–13:07, cloud Env 1; homepage dimuat 2×, scroll penuh, halaman kedua dibuka, hover 2×, reload akhir 1×)
- **Sumber:** laporan inspeksi batch-126-dps-lapa (laporan-inspeksi-batch-126-dps.md) + replika-juice-agency-spesifikasi.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan di luar section INSPEKSI TERMINAL (described, no hex published).

# PERAN

Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, dan membangun ulang website agar sama persis 1:1 dengan aslinya.

# TUJUAN

Bangun ulang website Monochrome Press Plus (https://monochromepressplus.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Bangun HANYA dari spesifikasi di bawah ini. Jangan membuka situs asli lagi untuk "menambah-nambah" di luar spesifikasi.

# ATURAN DASAR

1. SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil, jangan ubah tanda baca.
2. JANGAN PERBAIKI TYPO/EJAAN ASLI.
3. JANGAN UBAH ANGKA, HARGA, TANGGAL. Angka dan harga disalin persis seperti di spesifikasi.
4. JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau hiasan lain yang tidak ada di spesifikasi. JANGAN PERNAH replikasi banner/modal cookie (teksnya §12 saja).
5. JANGAN UBAH MODEL INTERAKSI. Animasi yang Terverifikasi dibangun; yang BELUM terverifikasi — jangan ditebak.
6. JANGAN UBAH ARSITEKTUR HALAMAN. Halaman kedua eksternal didokumentasi, TIDAK dibangun sebagai view (kecuali tautan yang bagian dari copy homepage — tetap dipertahankan); halaman kedua internal dibangun sebagai view.
7. JANGAN PINDAH ELEMEN.
8. JANGAN UBAH BERAT FONT. Kalau aslinya medium, jangan dibuat extra-bold.
9. JANGAN BEKUKAN ANIMASI TRANSIEN. Animasi Terverifikasi harus berjalan terus.
10. JANGAN GANTI GAMBAR DENGAN SEMBARANGAN. Deskripsikan gambar asli sedetail mungkin; kalau harus memakai pengganti, catat itu sebagai perbedaan di laporan verifikasi.
11. JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
12. JANGAN PERNAH mengarang kode hex warna atau nama font. Warna dan font hanya deskripsi kata-kata di luar section INSPEKSI TERMINAL; kalau tidak terpublikasi tulis "described, no hex published".
13. Durasi/easing animasi HANYA kalau teramati atau terukur terminal dan Terverifikasi; kalau tidak, tulis "tidak tercatat" — jangan karang milidetik. Nilai terminal untuk baris BELUM hanya ada di section INSPEKSI TERMINAL dan TIDAK mengisi §8A.
14. Yang BELUM TERAMATI tetap BELUM TERAMATI — jangan diisi dengan tebakan. Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli, JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.
15. Jam Orlando dibangun sebagai jam JS nyata yang berdetak tiap detik (setInterval 1000 ms) — satu-satunya fill §8A batch ini (r1, 1 detik).
16. Bola basket dibangun statis di posisi teramati — bukan fade/scale-in.
17. Tag kuning "VIEW PROJECT" dibangun sebagai hover state instan tanpa gerak.

# SPESIFIKASI

# Spesifikasi Replika 1:1 — Monochrome Press Plus

- **URL:** https://monochromepressplus.example
- **JENIS SITUS:** Creative agency (agensi kreatif)
- **Tanggal observasi:** 29 Nov 2026 ~13:07 Makkah (tugas browser 12:36–13:07, cloud Env 1; homepage dimuat 2×, scroll penuh, halaman kedua dibuka, hover 2×, reload akhir 1×)
- **Sumber:** laporan inspeksi batch-126-dps-lapa (laporan-inspeksi-batch-126-dps.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan di luar section INSPEKSI TERMINAL (described, no hex published).

## 1. IDENTITAS

- Nama situs: Monochrome Press Plus
- URL: https://monochromepressplus.example
- Jenis situs: Creative agency
- Tanggal observasi: 29 Nov 2026

## 2. PETA SITUS

- Banyak halaman (homepage + halaman case study).
- Halaman utama: homepage (https://monochromepressplus.example)
- Halaman kedua: case study Upwork Cookbook (https://monochromepressplus.example) — halaman internal, dibangun sebagai view di replika (lihat §7.10 dan §11).
- Halaman lain (Formula 1 Las Vegas, Harpie, talent, LATEST, CONTACT, navigasi footer) adalah tautan yang perilakunya BELUM TERAMATI satu per satu (tidak diklik satu per satu).

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Hero: hijau terang, huruf blok besar warna krem.
- Banner pill: biru pucat.
- Logo buah dan tombol hamburger: hitam.
- Bola basket: oranye.
- Tangan: biru pucat dengan kuku kuning.
- Body: krem pucat.
- Section CAPABILITIES dan footer: hitam.
- Tag "VIEW PROJECT": kuning.
- Tidak ada warna lain yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Heading: sans-serif berat membulat yang sangat besar.
- Banner rebrand, telepon, dan baris jam: monospace kecil bergaya mesin ketik.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Banner pill biru pucat di atas; header dengan logo buah dan tombol hamburger.
- Hero hijau dengan "Monochrome Press Plus" raksasa, tangan memutar bola basket di ujung jari, telepon dan jam Orlando di bawah.
- Intro paragraf dan foto orang dengan tote bag, "MORE ABOUT Monochrome Press Plus →".
- "Featured work…" dengan kartu Upwork, Formula 1 Las Vegas, Harpie, dan talent, "SEE ALL WORK →".
- Section hitam "CAPABILITIES" (01 BRANDING, 02 WEB & APPS, 03 MARKETING).
- "LATEST" articles.
- Footer hitam dengan tulisan script "Monochrome Press Plus", tombol "CONTACT", NAVIGATE, SOCIAL & STUFF, CONTACT DEETS.
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://monochromepressplus.example)
1. Banner pill biru pucat ("WE REBRANDED WITH PURPOSE. READ THE STORY →")
2. Header (logo buah + tombol hamburger)
3. Hero hijau ("Monochrome Press Plus", tangan + bola basket, telepon, jam Orlando)
4. Intro ("We partner with ambitious brands…" / "MORE ABOUT Monochrome Press Plus →")
5. Featured work (Upwork, Formula 1 Las Vegas, Harpie, talent; "SEE ALL WORK →")
6. CAPABILITIES (01 BRANDING, 02 WEB & APPS, 03 MARKETING)
7. LATEST (artikel)
8. Footer (script "Monochrome Press Plus", "CONTACT", NAVIGATE, SOCIAL & STUFF, CONTACT DEETS, "© 2026 Monochrome Press Plus.", "WE'RE GRITTY AF", "FLORIDA, ARGENTINA, GERMANY, POLAND, FRANCE")

### Halaman kedua — Upwork Cookbook (https://monochromepressplus.example)
1. Breadcrumb "HOME / WORK / UPWORK COOKBOOK"
2. "UPWORK" + deskripsi case study + "VIEW PROJECT →"
3. "PROJECT TYPE / Development" / "TEAM / Max Chechel / Rachael Demers"

## 7. PER SECTION

### 7.1 Banner dan header
- Teks verbatim: "WE REBRANDED WITH PURPOSE. READ THE STORY →".

### 7.2 Hero
- Teks verbatim: "THE CREATIVE AGENCY THAT LOVES TO SHOW OFF A THING OR TWO." / "STARTING WITH YOUR BRAND." / "IMPACTFUL DIGITAL EXPERIENCES FOR AMBITIOUS BRANDS" / "PHONE :" / "407-99-JUICE" / "ORLANDO :" / "04:51:00" (screenshot pertama; jam kemudian berdetak — lihat §8A r1).
- Visual: huruf "Monochrome Press Plus" raksasa warna krem di atas hijau; tangan memutar bola basket oranye di ujung jari.
- Jam Orlando: jam JS hidup yang berdetak tiap detik — dibangun sebagai jam JS nyata (setInterval 1000 ms), menampilkan waktu Orlando saat ini (§8A r1 Terverifikasi, durasi 1 detik — satu-satunya fill §8A batch ini).

### 7.3 Intro
- Teks verbatim: "We partner with ambitious brands to create digital experiences that feel true and drive momentum." / "Monochrome Press Plus is where strategy, design, and technology come together to build brands people believe in — and empower them to grow with purpose." / "MORE ABOUT Monochrome Press Plus →".
- Foto orang dengan tote bag → blok placeholder berlabel.

### 7.4 Featured work
- Judul verbatim: "Featured work where design drives clarity and brand growth."
- Kartu verbatim:
  - "upwork" / "UPWORK COOKBOOK"
  - "IT'S LIGHTS OUT AND AWAY WE GO" / "FORMULA 1 LAS VEGAS"
  - "harpie" / "Harpie protects over 2500 unique NFT collections" / "A NEW LOOK FOR WEB3 SAFETY"
  - "NAUWORK" [tepi kiri terpotong] / "Hero Skills" / "Matching top talent with ideal opportunities" / "CONNECTING TALENT THROUGH DESIGN"
- Teks verbatim: "VIEW PROJECT" / "SEE ALL WORK →".
- "NAUWORK" terpotong di tepi kiri screenshot — fragmen terlihat dibiarkan apa adanya, jangan dilengkapi (§11).

### 7.5 CAPABILITIES
- Judul verbatim: "CAPABILITIES" / "AN INTEGRATED TEAM BUILT TO SOLVE FOR TOMORROW'S CHALLENGES TODAY."
- Item verbatim:
  - "01" / "BRANDING" / "Go-To-Market Strategy" / "Brand Strategy" / "Visual Identities" / "Brand Guidelines" / "Logo Creation" / "Value Propositions"
  - "02" / "WEB & APPS" / "UX/UI Design" / "CMS Implementation" / "Web Design" / "Development" / "Webflow"
  - "03" / "MARKETING" / "Content" / "Social" / "Paid Media" / "Campaigns" / "SEO" / "Marketing Ops" / "Analytics"

### 7.6 LATEST
- Judul verbatim: "LATEST" / "VIEW ALL →".
- Artikel verbatim:
  - "Wiz Acquired by Google — A Milestone Moment for a Former Monochrome Press Plus Client" / "NEWS"
  - "Design That Sticks: The Graphic Brilliance Behind TV and Film" / "PULP FICTIONS"
  - "Repositioning Monochrome Press Plus: The story behind the rebrand" / "NEWS"
  - "How a Pizza Oven Made Us Rethink Brand Illustration" / "INSIGHTS"

### 7.7 Footer
- Teks verbatim: "Partner with a creative agency that's ambitious as you are." / "CONTACT" / "NAVIGATE" / "Homepage" / "Work" / "About" / "Latest" / "Careers" / "SOCIAL & STUFF" / "Twitter (X)" / "Instagram" / "LinkedIn" / "Dribbble" / "Behance" / "CONTACT DEETS" / "(407) 99-JUICE" / "hello@monochromepressplus.example" / "© 2026 Monochrome Press Plus." / "PRIVACY POLICY" / "WE'RE GRITTY AF" / "FLORIDA, ARGENTINA, GERMANY, POLAND, FRANCE".

### 7.8 Halaman kedua — Upwork Cookbook (breadcrumb + judul)
- Teks verbatim: "HOME / WORK / UPWORK COOKBOOK" / "UPWORK".

### 7.9 Halaman kedua — Upwork Cookbook (isi)
- Teks verbatim: "Upwork wanted to create a website that strengthen their remote workforce. The idea of 'Cook it up' stems from CEO, Hayden Brown valuing sharing meals with friends and family, and sharing the preparation can make that meal even more special. While the Upwork family can't all sit down to a meal together, they can still connect with each other through their favorite recipes." / "VIEW PROJECT →" / "PROJECT TYPE / Development" / "TEAM / Max Chechel / Rachael Demers".

## 8. KOMPONEN & INTERAKSI

- Jam "ORLANDO :": berdetak tiap detik — jam JS hidup (§8A r1 Terverifikasi, durasi 1 detik).
- Bola basket: diduga fade/scale-in saat load, tetapi tidak ada di screenshot load pertama dan ada di load berikutnya; dalam satu load bola tetap di posisi dan rotasi yang sama selama lima detik (§8A r2 BELUM) — dibangun statis di posisi teramati.
- Kartu Featured work: diduga fade/slide-in saat scroll (§8A r3 BELUM).
- Kartu work di-hover: tag kuning "VIEW PROJECT" muncul di kursor (§8A r4 BELUM) — dibangun sebagai hover state instan tanpa gerak.
- Banner rebrand, logo, dan menu toggle di-hover: tidak ada perubahan terlihat (§8A r5 BELUM).
- Tidak ada banner cookie yang terlihat di situs ini; tidak ada yang diklik untuk cookie.

### 8A. Tabel per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Load / time | "ORLANDO :" clock, bottom right of hero | Seconds ticking | Terverifikasi | 1 detik | "04:51:00" in the first screenshot, "04:51:24" after a five-second wait, "04:53:56" on the final reload; jam JS hidup, setInterval 1000 ms (terminal) — satu-satunya fill §8A batch ini |
| 2 | Load | Orange basketball on the fingertip | Suspected fade/scale-in: absent in the immediate first-load screenshot, present in later loads | BELUM | tidak tercatat | Change between loads excluded; the ball stayed in the same position and rotation for five seconds within one load; bangun statis |
| 3 | Scroll | Featured work cards | Suspected fade/slide-in: blank cream area under the heading, then cards fully formed after scrolling half a screen | BELUM | tidak tercatat | No intermediate slide/fade captured |
| 4 | Hover | Work cards (Upwork, Formula 1, Harpie, talent) | Yellow "VIEW PROJECT" tag appears at the cursor | BELUM | tidak tercatat | Hover reveal without motion; bangun sebagai hover state instan |
| 5 | Hover | Rebrand banner, logo, menu toggle | No visible change | BELUM | tidak tercatat | No motion and no visible change captured |

Terdokumentasi: 1 gerakan Terverifikasi. Belum teramati: 4 gerakan/elemen.

## 9. ALUR

1. Load homepage → banner rebrand → hero hijau "Monochrome Press Plus" + bola basket + jam Orlando yang berdetak → intro → Featured work → CAPABILITIES → LATEST → footer.
2. Klik kartu "UPWORK COOKBOOK" → view case study Upwork Cookbook (§7.8–§7.9).
3. Alur klik kartu work lain (Formula 1 Las Vegas, Harpie, talent), "SEE ALL WORK →", "MORE ABOUT Monochrome Press Plus →", dan item navigasi footer: BELUM TERAMATI (tidak diklik satu per satu).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- Tidak ada banner cookie / modal.
- Tidak ada video di halaman yang dikunjungi.
- Jam Orlando dibangun sebagai jam JS nyata yang menampilkan waktu Orlando saat ini dan berdetak tiap detik; "04:51:00" hanyalah bacaan pertama yang teramati, bukan nilai beku.
- Bola basket dibangun statis di posisi teramati (di ujung jari tangan, di hero hijau) — bukan fade/scale-in.
- Tag kuning "VIEW PROJECT" dibangun sebagai hover state instan tanpa gerak pada kartu work.
- "NAUWORK" terpotong di tepi kiri screenshot — fragmen terlihat dibiarkan apa adanya, jangan dilengkapi.
- Halaman case study lain (Formula 1 Las Vegas, Harpie, talent) hanya kartu di homepage; isinya tidak teramati.
- Stand-in di replika: foto intro (orang dengan tote bag) dan gambar kartu work memakai blok placeholder berlabel, bukan gambar asli.
- Nilai terminal (kartu work 0,8 detik; zoom gambar kartu 0,45/0,3 detik) adalah nilai CSS/JS terukur, TETAPI baris §8A terkait semuanya BELUM — nilai-nilai itu TIDAK dipakai sebagai durasi animasi di replika dan TIDAK mengisi §8A, kecuali §8A r1 (jam, 1 detik). Nilai lengkapnya hanya ada di section INSPEKSI TERMINAL.

## 12. YANG BELUM PASTI

- Perilaku klik kartu work selain Upwork Cookbook, "SEE ALL WORK →", dan "MORE ABOUT Monochrome Press Plus →": BELUM TERAMATI.
- Perilaku klik banner rebrand ("READ THE STORY →") dan tombol hamburger: BELUM TERAMATI.
- Durasi / easing baris §8A r2–r5: tidak tercatat. (r1: 1 detik.)
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Isi lengkap case study Upwork Cookbook di luar teks yang tertangkap di §7.8–§7.9: tidak teramati.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://monochromepressplus.example — dicek terminal 29 Nov 2026 ~13:10–13:25 Makkah, homepage HTTP 200, 452.982 B (cocok cek silang parent: 452.982 B, 7× "Monochrome Press Plus").
- Stack: Astro + GSAP (ScrollTrigger).
- File yang dibedah: `about.BKXNS8MY.css` (33.875 B, 200), `about.Cr5lhOVI.css` (39.797 B, 200) — keduanya ter-link dari homepage; inline `<style>` homepage (4.264 B); `Hero.…js` (932 B, 200), `Work.…js` (335 B, 200), `index.…js` (342 B, 200).
- Font: `Riposte` (system-ui fallback), `Monochrome Press Plus Mono` (monospace).
- Warna token: hijau brand #5ea85e; hitam #1d1c1b; krem #ffffeb; kuning #f7f780; biru muda #b6dedb; peach #ffbab4; oranye #e5623e; biru #206ad1; ungu #7c4563.
- Durasi (JS, detik kecuali disebut): Jam Orlando (`Hero.js`): `Intl.DateTimeFormat("en-US", {timeZone:"America/New_York", hour/minute/second 2-digit})`, `setInterval(r, 1e3)` = **1000 ms = 1 detik**. Tangan (`.hand`): `y: "110%"`, duration **.25 = 0,25 detik**, ease `power3.inOut` (ScrollTrigger banner, `+=24` s/d `+=32`). Bola basket (`.ball`): `y: "-150vh"`, scale 1.2, ScrollTrigger `scrub: 2` (smoothing 2 detik), trigger `.home-hero` — **scroll-linked, bukan animasi load**. Kartu work (`Work.js`, `[data-card-reveal]`): `opacity: 1, y: 0`, duration **.8 = 0,8 detik**, ease `circ.out`, trigger `top 70%`. Hero Rive (`index.js`, `.hero-rive-wrapper`): `opacity: 0, y: "5%"`, `scrub: .8` (0,8 detik smoothing).
- Durasi (CSS): `figure>img`: `transform: scale(1.015)`; hover `scale(1.08)` — masuk `transition: transform .45s ease-out`, saat hover `transform .3s cubic-bezier(.25,.46,.45,.94)`. `.fallback-image`: `transition: opacity .5s ease`. `.link-underline:after`: `width .3s ease-in-out` (hover → width 0%). `.arrow-icon`: `transform .3s ease-in-out` (hover → translate 2px). `body`: `background-color .5s ease-in-out, color .5s ease-in-out`. Easing lain: `cubic-bezier(.4,0,.2,1)` (15×, utilitas Tailwind).
- Breakpoint: 480 / 640 / 768 / 769 / 800 / 1024 / 1280 / 1440 / 1536 / 1920 px. Radius: `9999px` (pill), `.5rem`, `.375rem`, `.25rem`, `.125rem`. Ukuran teks: 2rem–3,5rem (heading), 1,5rem / 1,25rem / 1,13rem (body), 0,75rem (label), 16px.
- Pemetaan ke §8A (parent 1/5): r1 jam Orlando berdetak — **TERPETAKAN**: `setInterval(r, 1e3)`: jam `America/New_York` diperbarui tiap **1000 ms = 1 detik**. r2 bola basket fade/scale — **TERPETAKAN (parsial, koreksi mekanisme)**: bola BUKAN fade-in load: `.ball` digerakkan scroll (`scrub: 2`, y −150vh, scale 1,2). Kandidat untuk fade: `.fallback-image` opacity 0,5 detik. Tangan `.hand`: 0,25 detik `power3.inOut`. r3 kartu work fade/slide diduga — **TERPETAKAN**: `[data-card-reveal]`: opacity → 1, y → 0, duration **0,8 detik**, ease `circ.out`, trigger `top 70%`. r4 tag "VIEW PROJECT" hover — Kandidat: `.tag` hover hanya ganti warna (tanpa transition pada `.tag` sendiri); gerak hover yang terukur adalah zoom gambar kartu: scale 1,015 → 1,08, **0,45 detik** `ease-out` (masuk) / **0,3 detik** `cubic-bezier(.25,.46,.45,.94)`. Tag reveal sendiri tanpa durasi. r5 hover tanpa perubahan — Tidak terpetakan. (Konteks: `.link-underline` width 0,3 detik + `.arrow-icon` transform 0,3 detik ada pada link berpanah, bukan elemen r5.)
- Satu-satunya fill §8A batch ini adalah r1 (1 detik). Semua nilai lain di section ini HANYA nilai terukur terminal; tidak satu pun mengisi kolom Durasi §8A baris BELUM.

---
- Jam Orlando adalah jam JS nyata berdetak 1 detik (r1 Terverifikasi, durasi 1 detik).
- Bola basket statis; tag "VIEW PROJECT" adalah hover state instan.
- Upwork Cookbook dibangun sebagai view; case study lain hanya kartu di homepage.
- Perilaku mobile/tablet yang tidak teramati ditulis "not verified", bukan ditebak.
