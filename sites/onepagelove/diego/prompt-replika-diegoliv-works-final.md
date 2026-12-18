# Prompt Replika 1:1 — Nolan Reyes Lab — https://nolanreyeslab.example

Buat replika 1:1 situs di atas sebagai SATU file index.html mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview). Ikuti spesifikasi di bawah ini persis.

ATURAN DASAR (tidak boleh dilanggar):
1. Teks disalin VERBATIM persis seperti di spesifikasi, termasuk typo, ejaan aneh, dan kata yang tersambung tanpa spasi. Jangan lengkapi teks yang terpotong.
2. Warna dideskripsikan dengan kata-kata saja. JANGAN karang kode hex warna dan JANGAN karang nama font. Di build, font-family hanya keluarga generik (sans-serif, serif, monospace).
3. Durasi animasi: pakai "tidak tercatat" kecuali spesifikasi mencatat durasi terukur. JANGAN karang angka durasi.
4. Banner cookie/persetujuan dan dialog pop-up TIDAK PERNAH direplika di build. Teksnya hanya ada di bagian 12 spesifikasi.
5. TANPA elemen audio di build. Video diganti placeholder berlabel tanpa pemutaran.
6. Tulis huruf kapital secara literal apa adanya; jangan pakai properti CSS yang mengubah kapitalisasi teks.
7. Teks yang hanya ada di data halaman (bagian 12) TIDAK masuk ke build.
8. Tabel per-animasi di bagian 8A harus direplika apa adanya; hanya animasi berstatus Terverifikasi yang diimplementasikan sebagai gerakan di build, sisanya tampil statis.
9. Halaman kedua internal (case study White Glove) didokumentasikan di §9 dan dibangun sebagai view kedua.

# Spesifikasi Replika 1:1 — Nolan Reyes Lab — https://nolanreyeslab.example

Gabungan No. 554 (DPS batch 71, OnePageLove, DPS #354). Diobservasi live 28 Nov 2026 ~04:37–04:44 Makkah, browser cloud Env 1, desktop 1919×998, homepage dimuat 2×, di-scroll penuh atas–bawah, hover 2× pada tombol "MAKE MY STORY MATTER", satu halaman kedua dibuka (case study White Glove, internal). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie-consent modal yang menutupi halaman.

## 1. Identitas

- Nama situs: Nolan Reyes Lab (nolanreyeslab.example).
- URL: https://nolanreyeslab.example
- Jenis: situs portofolio brand designer + creative developer — homepage panjang + halaman kedua case study internal.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

- Halaman berlatar putih dengan teks hitam.
- Bilah atas: logo "Nolan Reyes Lab." di kiri, tautan "PROJECTS", "ABOUT", "INSIGHTS" di tengah/kanan, tombol "HIRE ME".
- Hero: headline raksasa, paragraf intro, tombol "MAKE MY STORY MATTER".
- Di bawah hero: strip logo klien, lalu sequence proyek horizontal pinned (12 proyek, satu kartu besar + judul latar raksasa per langkah scroll), lalu About dengan foto-foto miring bertumpuk, testimoni, dan footer call-to-action besar.
- Urutan halaman: bilah atas — hero — strip logo klien — sequence proyek — About — testimoni — footer.

## 3. Warna

- Latar putih; teks hitam; tombol hitam.
- Headline sangat besar, tebal, hitam.
- Gambar proyek krem/beige dan emas; kartu "Parable" biru gelap.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Headline hero sangat besar, tebal, huruf kapital semua.
- Judul latar proyek raksasa di belakang kartu.
- Isi memakai huruf sans-serif polos.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu kolom penuh lebar; hero terpusat di kiri.
- Sequence proyek: seksi pinned setinggi viewport; tiap langkah scroll menampilkan satu kartu proyek besar di tengah dengan judul latar raksasa di belakangnya.
- About: foto-foto miring bertumpuk di samping teks.
- Testimoni: dua kutipan bertumpuk.
- Footer: call-to-action besar.

## 6. Komponen

- Tombol hero "MAKE MY STORY MATTER" (hitam).
- Tombol "HIRE ME" di bilah atas.
- Strip logo klien: "GOOGLE", "WEBFLOW", "MAILCHIMP", "PARABLE" (logo lanjutan terpotong di tepi kanan).
- Kartu proyek besar per langkah scroll dengan tombol "VIEW CASE STUDY : WHITE GLOVE" pada langkah White Glove.
- Foto-foto About yang miring bertumpuk (placeholder berlabel di build).

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Bilah atas: "Nolan Reyes Lab." / "PROJECTS" / "ABOUT" / "INSIGHTS" / "HIRE ME"
- "TELL YOUR STORY BEYOND WORDS"
- "I'm Nolan Reyes Lab, a brand designer and creative developer crafting brands that make people stop, feel, and remember."
- "MAKE MY STORY MATTER"
- Strip logo klien: "GOOGLE", "WEBFLOW", "MAILCHIMP", "PARABLE"
- "WHITE GLOVE" — "Building a distinctive brand and website for a leading fintech company."
- "PARABLE" — "Building a distinctive brand and website for a new venture capital fund."
- "WELL" — "A refined, immersive online experience for a luxury real estate broker in Portugal."
- Judul proyek keempat dalam sequence scroll: "REFRAME" (deskripsi tidak dikutip di laporan)
- Tombol kartu proyek: "VIEW CASE STUDY : WHITE GLOVE"
- "ABOUT ME" — "HELLO, I'M Nolan Reyes Lab — A BRAND DESIGNER AND CREATIVE DEVELOPER WHO HELPS STARTUPS TURN IDEAS INTO BRANDS AND EXPERIENCES THAT PEOPLE REMEMBER."
- "If you want your story to go beyond words, let's build it together."
- Testimoni 1: "Nolan Reyes Lab's attention to detail and commitment to understanding our business stood out immediately. He delivered a brand and website that we love. He is a rare blend of designer and developer that will help your business stand out." — "Mike Sweeney, Founding Partner"
- Testimoni 2: "Working with Nolan Reyes Lab has been nothing short of amazing. He is not only an exceptional designer but also a true partner who genuinely cares about our success." (atribusi tidak dikutip di laporan)
- Footer: "LET'S TELL YOUR STORY TOGETHER", "Nolan Reyes Lab© 2026. Thanks for stopping by."

## 8. Animasi

- Scroll melalui proyek: tiap langkah scroll mengganti kartu proyek dan judul latar raksasa (White Glove → Parable → Well → Reframe) — scroll-driven, perubahan terlihat antar screenshot diam.
- Klik case study: view berganti ke headline/intro case study (navigasi, bukan animasi).
- Hover 2× pada tombol hero "MAKE MY STORY MATTER": tidak ada perubahan terlihat yang tertangkap di screenshot.
- Klik anchor "ABOUT" / "PROJECTS": halaman melompat ke section About / proyek.
- Video: preview proyek dan preview case study tampil sebagai gambar diam di semua screenshot; tidak ada gerakan yang teramati.
- Tidak ada durasi animasi yang terukur dari observasi browser — semua durasi "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing | Keterangan |
| 1 | Scroll — kartu proyek + judul latar raksasa berganti tiap langkah scroll | Terverifikasi | tidak tercatat | White Glove → Parable → Well → Reframe; scroll-driven, perubahan terlihat antar screenshot diam |
| 2 | Klik case study — "VIEW CASE STUDY : WHITE GLOVE" | BELUM TERAMATI | tidak tercatat | View berganti ke case study (navigasi, bukan animasi) |
| 3 | Hover — tombol hero "MAKE MY STORY MATTER" | BELUM TERAMATI | tidak tercatat | Di-hover 2×; tidak ada perubahan terlihat yang tertangkap |
| 4 | Klik anchor — "ABOUT" / "PROJECTS" | BELUM TERAMATI | tidak tercatat | Halaman melompat ke section About / proyek |

Terverifikasi: 1 animasi. Belum teramati: 3 animasi.

## 9. Halaman kedua

- Case study White Glove — internal: https://nolanreyeslab.example
- Teks verbatim yang terlihat:
  - "BUILDING TRUST AROUND AUTOMATED INVESTING THROUGH STORYTELLING AND DESIGN."
  - "CLIENT — White Glove"
  - "SERVICES — 3D, Branding, Web Design, Webflow Development"
  - "LIVE WEBSITE"
  - "AN ESTABLISHED PRODUCT READY FOR A STRONGER PRESENCE"
  - "White Glove offers automated trading software that connects to customers' brokerage accounts. When the project began, the product was already in use and the company had an existing customer base. Its brand and website, however, had not developed at the same pace."
  - "The project brought together a new visual identity and website to give White Glove a more professional presence and communicate its offering more clearly."
- Halaman kedua ini dibangun di build sebagai view kedua (klik "VIEW CASE STUDY : WHITE GLOVE" pada langkah White Glove; kembali via tautan kembali ke homepage).

## 10. Responsif

- Hanya ukuran desktop yang dicek (viewport 1919×998). Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- KONTRADIKSI DUA ARAH — teks H1: atribut `aria-label` pada tag H1 di HTML mentah berbunyi "You're building something different. Let's make the world see it.", BERBEDA dari headline visual yang terlihat di screenshot, "TELL YOUR STORY BEYOND WORDS". Headline visual adalah teks build (grafis/JS-rendered, sesuai laporan observasi); teks aria-label hanya dicatat di sini dan di §12, tidak masuk build.
- Sequence proyek di build diimplementasikan sebagai empat langkah scroll: tiap langkah menampilkan satu kartu proyek besar + judul latar raksasanya; pergantian mengikuti posisi scroll, tanpa durasi (durasi "tidak tercatat" di §8A). Tidak ada transisi berdurasi yang dipakai.
- Nilai view-transition `project-media` 0.65s dari inspeksi terminal adalah durasi view-transition pergantian media proyek, BUKAN durasi scroll — tidak dipetakan ke §8A, hanya tercatat di section INSPEKSI TERMINAL pada prompt final.
- Nilai `hero-word-in` 0.8s dan `hero-cta-in` 0.6s dari inspeksi terminal adalah animasi MASUK hero, bukan baris §8A — tidak dipetakan ke §8A, hanya tercatat di section INSPEKSI TERMINAL pada prompt final.
- Nilai `.button` 0.2s/0.3s dari inspeksi terminal terpetakan ke tombol hero, tetapi observasi tidak melihat perubahan saat hover — §8A baris 3 tetap BELUM TERAMATI dan durasi tetap "tidak tercatat" sesuai keputusan header.
- Kartu "REFRAME": hanya judulnya yang dikutip di laporan; deskripsi tidak dikutip — di build langkah Reframe hanya menampilkan judul + placeholder kartu, tanpa deskripsi.
- Foto-foto About dan gambar proyek memakai placeholder berlabel "[Foto] ..." — bukan foto asli.
- Preview proyek tampil sebagai gambar diam di observasi; di build memakai placeholder diam, tanpa pemutaran video.

## 12. Yang TIDAK direplika / tidak teramati

- Delapan proyek lain dari total 12 proyek: judul maupun deskripsinya tidak dikutip di laporan — tidak dibangun.
- Proyek tengah dalam sequence hanya terlihat judul/kartunya saat di-scroll; deskripsi yang tidak dikutip tidak dibangun.
- Halaman Insights: tidak dibuka — tidak dibangun.
- Logo klien di luar "GOOGLE", "WEBFLOW", "MAILCHIMP", "PARABLE": terpotong di tepi kanan screenshot dan tidak terbaca — tidak dibangun.
- Atribusi testimoni kedua: tidak dikutip di laporan — tidak dibangun (kutipan keduanya dibangun tanpa atribusi).
- Teks H1 dari `aria-label` ("You're building something different. Let's make the world see it."): hanya ada di HTML mentah, berbeda dari headline visual — tidak masuk build (lihat §11).
- Tidak ada cookie modal, pop-up, atau chat widget yang terlihat di screenshot; tidak ada yang dibangun.
## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 ~05:00 Makkah (cara Moy: curl homepage + unduh CSS + bedah python3). HTTP 301 → https://nolanreyeslab.example 200, homepage 104.832 byte (ukuran final setelah redirect; 301 adalah redirect normal ke www, bukan blokir). CSS eksternal 2 berhasil diunduh — `_astro/VisualEditing-*.css` 8.302 byte dan `_astro/received.*.css` 28.549 byte, keduanya HTTP 200 (+ 2 blok `<style>` inline; total 38.196 karakter CSS dianalisis).

- Durasi terukur: `@keyframes`: `hero-word-in`, `hero-cta-in`, `insight-letter-enter`, `insight-line-enter`, `insight-page-in`, `insight-page-out`, `insight-stream-enter`, `astroFadeIn`, `astroFadeInOut`, `astroFadeOut`, `astroSlideFromLeft`, `astroSlideFromRight`, `astroSlideToLeft`, `astroSlideToRight`, `fnwpv80` (skeleton shimmer), `_1a85unk1`, `_1a85unk2`, `_1b6o2se0`. Easing: `--ease: var(--ease-expo-out)`; `--ease-expo-out: cubic-bezier(.19, 1, .22, 1)` (diganti `linear(0, .10245, …)` bila browser mendukung `animation-timing-function:linear(...)`).
- Hero (load): `.motion-enabled .hero .reveal-word`: `animation: hero-word-in .8s var(--ease-expo-out) backwards`, `animation-delay: calc(var(--word-index) * 45ms)` → **0.8s**, stagger 45ms/kata; keyframes `0%{transform:translateY(110%)} → to{transform:translateY(0)}`. `.hero-description .reveal-word`: `animation-duration: .6s`, `animation-delay: calc(.25s + var(--word-index) * 15ms)` → **0.6s**. Hero CTA (`hero-cta-in`): **0.6s** `var(--ease-expo-out)` delay **0.4s** `backwards`; keyframes `0%{opacity:0;transform:translateY(1rem)} → to{opacity:1;transform:translateY(0)}`.
- Tombol / link: `.button`: `transition: background .2s var(--ease), transform .3s var(--ease)` → **0.2s / 0.3s**. `.site-header nav a:after, .text-link:after`: `transition: transform .3s var(--ease)` → **0.3s**. `._1jezl1b1`: `transition: all .2s linear` → **0.2s**.
- View transitions (pergantian view/proyek): `::view-transition-group(project-media)`: `animation-duration: .65s`, `animation-timing-function: var(--ease-expo-out)` → **0.65s** (old: display:none; new: animation:none). `::view-transition-group(insight-cover)`: `animation-duration: .62s; animation-delay: .14s` → **0.62s**. `insight-letter-enter`: **0.5s** `var(--ease-expo-out)` both; `insight-line-enter`: **0.5s**; `insight-page-in`: **0.24s** delay **0.46s**; `insight-page-out`: **0.14s**.
- Menu mobile (`@media (width<=37.4375rem)`): transform **0.25s** / opacity **0.25s**; opacity **0.22s**, transform **0.42s**, visibility 0s delay **0.42s**; opacity **0.16s**, transform **0.26s**; `transition-duration: .3s, .46s`; delays **60ms**, **0.1s**, **0.14s**; background-color **0.18s** delay **0.22s**.
- Lain: skeleton shimmer `fnwpv80` durasi **2s**; `.lenis.lenis-autoToggle` transition-duration **1ms**; `prefers-reduced-motion:reduce` → transition none, animation-duration **1ms**.
- Scroll / sequence proyek (mekanisme): Lenis smooth scroll aktif (class `.lenis` di CSS + HTML). `.motion-enabled .project-sticky { position:sticky; top:0; height:100svh; display:flex; perspective:125rem }` — seksi proyek pinned setinggi viewport. `.projects { margin-top: calc(15vw - 50vh) }`; `.project-scene { max-width:53.125rem; margin:0 auto 5rem }`. `.project-card`: width **40vw** desktop / **65vw** / `calc(100% - 3rem)` mobile; border-radius `.5rem`. Sticky lain: `.about-heading`, `.testimonials-heading`, `.testimonial-sticky`, `.footer-stage` (semua `position:sticky; top:0`, min-height 100svh).
- Font: `Delight` (1 family, @font-face) — satu-satunya font. H1 `.hero h1`: `font-size: clamp(2.625rem, 4.45vw, 4.5rem)` desktop; `clamp(2.5rem, 7vw, 3.75rem)`; `clamp(2.25rem, 8.5vw, 3rem)` mobile; uppercase, letter-spacing -.04em, line-height 1.05. Ukuran lain: 1rem (8×), .875rem (6×), 1.5rem (3×), 1.25rem (3×), 5rem, 10rem (judul latar raksasa), 2.25rem, 2.1875rem, 1.3125rem.
- Warna: `#111` (16×, teks utama); `#fff` (14×, latar/kartu); `#000`, `#666`, `#555`, `#222`, `#444`; aksen `#a62620` (2×, merah), `#c6ff67` / `#e3ff9c` (lime), `#39751a`, `#f3f8fd`, `#f4f4f4`, `#f3f5ef`.
- Breakpoint (rem → px @16px): `22.4375rem`=359px, `29.9375rem`=479px, `37.4375rem`=599px, `47.9375rem`=767px, `56.1875rem`=899px, `61.9375rem`=991px.
- Radius: `.5rem` (5×, kartu proyek); `50%` (3×); `.3125rem` (3×); `.375rem` (2×); `3px`; `25vw`.
- H1/container/grid: `<h1>` 1 tag: `<h1 id="hero-title" data-hero-title aria-label="You're building something different. Let's make the world see it.">` — CATATAN: teks H1 di `aria-label` berbeda dari headline visual "TELL YOUR STORY BEYOND WORDS" (headline visual tidak ada sebagai teks datar di HTML — grafis/JS-rendered; konsisten dengan laporan observasi). Class struktur: `.hero`, `.hero-background.ascii-hero`, `.hero-content`, `.hero-description`, `.button.hero-cta`, `.about-section`, `.testimonials-section`; atribut `data-project-scene`, `data-project-marquee`, `data-project-card`. Inline style: `view-transition-name: none` (12×).
- CATATAN PEMETAAN §8A (1/4, scroll Terverifikasi, tidak tercatat): §8A-(1) scroll — kartu proyek + judul latar raksasa berganti tiap langkah: **TERPETAKAN** — mekanisme scroll-driven terkonfirmasi di CSS: `.project-sticky` (sticky, 100svh) + Lenis + `::view-transition-group(project-media)` durasi **0.65s** `var(--ease-expo-out)`. Catatan: 0.65s adalah durasi view-transition pergantian media proyek, bukan durasi scroll itu sendiri — keputusan pengisian tetap di koordinator; sesuai keputusan header, §8A tetap "tidak tercatat". §8A-(2) klik case study — **kandidat, belum dipetakan** — `project-media` 0.65s mungkin relevan, tapi konteksnya pergantian media di sequence; nilai masuk halaman insight (`insight-page-in` 0.24s, delay 0.46s) konteksnya halaman Insights, bukan case study. §8A-(3) hover tombol hero — **TERPETAKAN** — `.button`: background **0.2s** + transform **0.3s** `var(--ease)` (tombol hero memakai class `.button.hero-cta`). (Nilai `hero-cta-in` 0.6s adalah animasi MASUK, bukan hover — jangan dipakai untuk baris ini.) §8A-(4) klik anchor ABOUT/PROJECTS — **tidak ada kandidat** (anchor jump; `scroll-behavior:auto!important` tercatat di CSS; Lenis aktif tapi tanpa nilai durasi).
