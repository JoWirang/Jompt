# Prompt Replika 1:1 — Baseline Studio Plus (baselinestudioplus.example)

Replika situs Baseline Studio Plus (gabungan No. 410) secara 1:1 dari spesifikasi di bawah ini. Ikuti spesifikasi persis apa adanya: teks verbatim termasuk typo, warna dideskripsikan dengan kata-kata (jangan karang kode hex atau nama font), durasi animasi hanya yang terukur ("tidak tercatat" bila tidak terukur), jangan tambah elemen yang tidak ada di spesifikasi, jangan replika banner cookie/privasi atau pop-up (teksnya hanya ada di §12 spesifikasi). Nilai CSS terukur (durasi, easing, font, token warna) ada di section INSPEKSI TERMINAL di bawah — nilai itu berasal dari file CSS situs, bukan karangan.

---
# Spesifikasi Replika 1:1 — Baseline Studio Plus (baselinestudioplus.example)

- Nomor gabungan: 410 (DPS-500 #210)
- Sumber: Lapa
- Jenis: Situs jasa studio deck/presentasi untuk perusahaan dan dana ("Baseline Studio Plus"; nama domain "Deck Doctors" pada brief).
- URL: https://baselinestudioplus.example
- Diobservasi live (observasi ulang, screenshot-only): 27 November 2026 (batch 42). Homepage dimuat 2× (load awal + reload), scroll atas-bawah, hover 2× pada tombol kunci, satu halaman kedua dibuka (Cases — https://baselinestudioplus.example). Tidak ada formulir yang diisi, tidak ada login yang dicoba. Laporan observasi pertama batch 42 TERKONTAMINASI dan hanya jejak audit — TIDAK dipakai; semua copy di bawah ini dari laporan observasi ulang + inspeksi terminal. PENTING: screenshot bagian atas homepage TIDAK tersedia di browser observasi ulang ("Image inspection unavailable: this view has no screenshot") — headline dan teks hero TIDAK dikutip di laporan ulang.
- Status: hidup, tidak butuh login.

## 1. Identitas

- Nama situs: Baseline Studio Plus (ditulis "Baseline Studio Plus" pada logo).
- Deskripsi: situs jasa studio deck/presentasi untuk penggalangan dana (jasa B2B); tampilan gelap dan minimal.
- Bahasa tampilan: Inggris.
- Judul halaman: "Baseline Studio Plus".

## 2. Peta Situs

- Homepage: https://baselinestudioplus.example
- Halaman kedua yang dibuka: Cases — https://baselinestudioplus.example
- Navigasi (header): "Solutions", "Industries", "Cases", "About Us", "Book a call".

## 3. Header & Navigasi

- Header gelap dengan logo "Baseline Studio Plus" di kiri dan menu di kanan: "Solutions", "Industries", "Cases", "About Us", "Book a call".
- Hover (masing-masing 2× pada "Book a call" dan "Solutions"): dilakukan, tetapi screenshot hero tidak tersedia sehingga efek hover tidak dapat diverifikasi.
- Isi dropdown "Solutions" dan "Industries" TIDAK diamati → §12.

## 4. Hero

- Hero homepage TIDAK tertangkap screenshot pada observasi ulang — headline dan teks hero TIDAK dikutip di laporan.
- H1 menurut inspeksi terminal (1 buah di homepage HTML): "Your Company's Storytelling Department" (desktop) / "Strategy and design for everything you pitch" (mobile), class `hero__title`. Build memakai H1 desktop ini untuk hero, dengan catatan §11/§12 bahwa hero tidak tertangkap screenshot observasi ulang.
- Subjudul menurut inspeksi terminal (teks HTML situs, bukan kutipan screenshot): "Win more deals, faster, with a dedicated team that brings strategy, storytelling and design to everything you present…" — dibangun dengan catatan yang sama (§11/§12).
- Layar loading sebelum konten: layar hitam "Loading Baseline Studio Plus" dengan angka progres "34" (muat pertama) dan "8" (reload) — indikator loading, bukan animasi.

## 5. Bagian Homepage

- "What working with Deck Docs is like" — "We embed strategists onto your team" — contoh deck di tengah dan grafik di kanan.
- Contoh deck: "The Liquidity Gap in Freight: Why 220,000 Carriers Remain Underserved" — "Key Callout Options" — "Bankable carriers" — "Underserved carriers" — "Key Market Indicators" — "$ in B" — [angka-angka pada sumbu grafik terlalu kecil dan tidak terbaca jelas di screenshot, tidak dikutip].
- Section lain di bawah homepage: TIDAK terlihat di screenshot → §12.
- Nama section asli menurut inspeksi terminal: "OUR SERVICES" (1× di homepage HTML) dengan 3 layanan — "Deal Materials Desk", "Fund & Portfolio Program", "GTM Studio". Section ini TIDAK terlihat di screenshot observasi ulang → §12, tidak dibangun.
- Footer homepage: TIDAK terlihat di screenshot → §12, tidak dibangun.

## 6. Cases (Halaman Kedua)

- URL: https://baselinestudioplus.example
- Navigasi sama: "Baseline Studio Plus", "Solutions", "Industries", "Cases", "About Us", "Book a call".
- Judul halaman: "Cases".
- Subjudul verbatim: "See some of our work" — "When capital is at stake, materials become part of the decision itself. Beyond presentation design, we bring structure to complex information."
- "Highlighted projects" — daftar di kanan (nama + kategori/nilai, verbatim):
  - "Solvento" — "FinTech"
  - "Atlas Park" — "$200M" — "Fund"
  - "Clicks" — "$30M" — "Consumer Hardware"
  - "The Grid" — "Web3"
- Daftar "Cases" dengan kolom pencarian dan filter: "Search company..." — "Filter" — "Sort by:" — "Featured".
- Kartu kasus pertama hanya tampak sebagai bidang biru, teksnya tidak terlihat di screenshot → §12.
- Animasi halaman kedua: tidak ada animasi yang terverifikasi; halaman tampil statis pada tangkapan.
- Footer halaman Cases: TIDAK terlihat di screenshot → §12, tidak dibangun.

## 7. Footer

- TIDAK terlihat di screenshot di homepage maupun halaman Cases → §12, tidak dibangun. Build TIDAK memiliki footer.
- Teks footer menurut inspeksi terminal (HIT di homepage HTML, BUKAN kutipan screenshot): "Ready to tell a better story?" dan "Better story" — hanya §12, tidak dibangun.

## 8. Animasi & Interaksi

- Load: layar loading "Loading Baseline Studio Plus" dengan angka progres 34 lalu 8 — indikator loading (progress), BUKAN animasi terverifikasi → BELUM TERAMATI.
- Scroll: satu langkah scroll tidak mengubah tampilan yang tertangkap (dua tangkapan berturut-turut identik) — halaman memakai scroll yang dikunci/berurutan (scroll-jacking), sehingga posisi scroll tidak bergerak seperti halaman biasa. Efek gerak antar-section tidak tertangkap → BELUM TERAMATI.
- Hover tombol "Book a call" dan "Solutions" 2×: dilakukan, tetapi screenshot hero tidak tersedia sehingga efek hover tidak dapat diverifikasi → BELUM TERAMATI.
- Animasi lain di homepage: tidak ada yang terverifikasi dari screenshot yang berhasil ditangkap → BELUM TERAMATI.
- Catatan terminal: TIDAK ADA class reveal di HTML (`is-visible` 0, `in-view` 0, `data-reveal` 0, `data-animate` 0). Yang ada: `.sequence__` ×31 (scroll-driven image sequence — teks di HTML: "Scroll-driven image sequence showing a strategic fundraising narrative being assembled").

### 8A. Tabel Per-Animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Load: layar loading "Loading Baseline Studio Plus" + angka progres 34/8 — indikator loading | Load dan reload, seluruh halaman | BELUM TERAMATI (indikator loading) | tidak tercatat |
| 2 | Scroll: satu langkah scroll tidak mengubah tangkapan (scroll-jacking) — efek gerak antar-section tidak tertangkap | Scroll homepage | BELUM TERAMATI | tidak tercatat |
| 3 | Hover "Book a call"/"Solutions": dilakukan tetapi screenshot hero tidak tersedia sehingga tidak dapat diverifikasi | Hover 2×, header | BELUM TERAMATI | tidak tercatat |
| 4 | Animasi lain di homepage: tidak ada yang terverifikasi dari screenshot yang berhasil ditangkap | Homepage | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0. Belum teramati: 4.

## 9. Warna & Tipografi

- Latar hitam pekat dengan aksen hijau gelap dan kuning kehijauan (olive); teks putih.
- Huruf tanpa kait, bersih, ukuran sedang; judul section putih besar.
- Deck contoh berwarna krem/putih dengan grafik donat dan grafik batang.
- Tampilan keseluruhan gelap dan minimal.
- Warna dideskripsikan dengan kata-kata di sini; nilai terukur dari stylesheet (kode hex dan nama font) ada di section INSPEKSI TERMINAL pada prompt final — nilai itu berasal dari file CSS situs, bukan karangan.

## 10. Halaman Kedua — Cases

- URL: https://baselinestudioplus.example (lihat §6 untuk seluruh teks).
- Animasi di sana: tidak ada animasi yang terverifikasi; halaman tampil statis pada tangkapan; durasi tidak tercatat.

## 11. Responsif & Batasan

- Hanya ukuran desktop yang diobservasi; tampilan lain (tablet/mobile) tidak terverifikasi.
- Tidak ada formulir yang diisi, tidak ada login yang dicoba.
- Hero homepage TIDAK tertangkap screenshot observasi ulang — H1 "Your Company's Storytelling Department" dan subjudul "Win more deals, faster, with a dedicated team that brings strategy, storytelling and design to everything you present…" berasal dari HTML situs (inspeksi terminal), BUKAN dari screenshot. Build memakai keduanya untuk hero dengan catatan ini; H1 versi mobile ("Strategy and design for everything you pitch") TIDAK dibangun.
- Layar loading di build: overlay hitam "Loading Baseline Studio Plus" + angka progres "34" (snapshot muat pertama; "8" adalah snapshot reload) yang dihapus saat halaman selesai dimuat — representasi stand-in layar loading, BUKAN animasi progres berdurasi; §8A #1 tetap "tidak tercatat".
- Scroll-jacking situs asli TIDAK direplika di build (scroll build berperilaku normal); §8A #2 tetap "tidak tercatat".
- Hover "Book a call"/"Solutions" di build: tanpa perubahan yang dikarang (tidak ada efek hover yang diverifikasi); §8A #3 tetap "tidak tercatat".
- Deck contoh di build berupa blok placeholder krem/putih dengan grafik donat dan grafik batang sebagai bentuk netral (tanpa data asli); angka-angka sumbu grafik TIDAK dikutip karena tidak terbaca jelas di screenshot.
- Section "OUR SERVICES" (3 layanan menurut terminal) TIDAK dibangun — tidak terlihat di screenshot observasi ulang (lihat §12).
- Footer TIDAK dibangun (tidak terlihat di screenshot — lihat §12).
- TIDAK ada banner cookie yang terlihat di screenshot mana pun pada situs ini — jangan dibangun.
- Semua tombol/tautan data-dead (tidak berfungsi); tidak ada elemen audio di build.
- Kartu kasus pertama di halaman Cases hanya bidang biru tanpa teks terlihat — dibangun sebagai bidang biru kosong tanpa teks yang dikarang.

## 12. Catatan — Tidak Terverifikasi / Hanya §12

- TIDAK ada banner cookie yang terlihat di screenshot mana pun pada situs ini — jangan dibangun.
- Seluruh teks hero homepage dan sebagian besar section homepage — TIDAK tertangkap screenshot (pesan browser: "Image inspection unavailable: this view has no screenshot") → BELUM TERAMATI, kecuali H1 + subjudul dari terminal yang dipakai dengan catatan §11.
- Section homepage di bawah "What working with Deck Docs is like" — TIDAK terlihat di screenshot → BELUM TERAMATI, jangan dikarang.
- "OUR SERVICES" (terminal, 1×) dengan 3 layanan — "Deal Materials Desk", "Fund & Portfolio Program", "GTM Studio" — TIDAK terlihat di screenshot observasi ulang → tidak dibangun. Catatan: "Fundraising Materials" dan "Design Operations" sebagai nama layanan TIDAK ADA di homepage (frasa "Fundraising Materials" hanya muncul sebagai tag di kartu kasus).
- Footer homepage dan halaman Cases (termasuk teks terminal "Ready to tell a better story?" / "Better story") — TIDAK terlihat di screenshot → BELUM TERAMATI, tidak dibangun.
- Detail angka grafik "Key Market Indicators" — tidak terbaca jelas di screenshot → BELUM TERAMATI, jangan dikarang.
- Isi dropdown "Solutions" dan "Industries" — TIDAK diamati → BELUM TERAMATI.
- Detail kartu-kartu kasus di bawah lipatan halaman Cases — TIDAK terlihat di screenshot → BELUM TERAMATI.
- Kartu kasus pertama halaman Cases — hanya bidang biru, teks tidak terlihat → BELUM TERAMATI.
- Judul/section dari laporan observasi pertama yang SALAH dan TIDAK dibangun (semua 0× di homepage HTML menurut inspeksi terminal): "The Partner Behind the Decks That Raise" (H1 sebenarnya "Your Company's Storytelling Department"), "What We Do" (nama section sebenarnya "OUR SERVICES"), "What Clients Say" (judul sebenarnya "What working with Deck Docs is like"), "Selected Work", "Insights" (0 kemunculan di seluruh homepage HTML), "Deep expertise", testimoni Solvento ("Baseline Studio Plus transformed our pitch from a collection of slides into a powerful narrative…" — tidak ada), dan frasa "Raised $200M" (yang ada di HTML: "Atlas Park $200M Mining" — "$200M" dan nama kasus terverifikasi, kata "Raised" tidak ada di frasa itu).
- Nilai terminal loader 650ms (JS inline: `const duration = 650`, fill 0→95% selama 650ms) + keluar `.page-loader` 220ms HANYA tercatat di section INSPEKSI TERMINAL sebagai nilai terminal-only dan TIDAK dipetakan ke §8A (loader adalah indikator loading, bukan animasi — lihat §11).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://baselinestudioplus.example — dicek terminal 27 Nov 2026 19:25 UTC (22:25 Riyadh / 02:25 WIB 28 Nov), homepage 176.017 byte, HTTP 200, 10 file CSS berhasil (semua HTTP 200):
  - `/css/tokens.css?v=tracker-r3&…` — 1.669 byte
  - `/css/lenis.css?v=tracker-r3&…` — 513 byte
  - `/css/deckdocs-site-v11.css?v=cta-gradient-r1&…` — 180.118 byte
  - `/css/client-logo-scale.css?v=tracker-r3&…` — 4.017 byte
  - `/css/about.css?v=tracker-r3&…` — 10.440 byte
  - `/css/contact.css?v=tracker-r3&…` — 13.183 byte
  - `/css/deal-materials.css?v=tracker-r3&…` — 40.402 byte
  - `/css/mobile-section-spacing.css?v=tracker-r3&…` — 614 byte
  - `/css/testimonial-logo-scale.css?v=tracker-r3&…` — 533 byte
  - `/wp-content/litespeed/css/ea6e5993b90d8fdb9bc3f2c00b38ba6a.css?ver=19795` — 14.226 byte
  - GAGAL (404, 2.614 byte halaman error, 2 kali dicoba dengan URL sama): `/.incode/components/component-site-footer/component.css` — file footer tidak ada di server; situs tetap jalan tanpanya.
  - 2 "URL CSS" lain dari ekstraksi awal adalah false positive (isi blok `<style>` inline WordPress, bukan URL) — tidak diunduh.
  - Blok `<style>` inline: 6 blok, 14.529 karakter (durasi di dalamnya hanya 0,01 ms ×2 — pengecualian reduced-motion, bukan animasi).
- Durasi (dihitung ulang dengan regex ketat; angka "100s/50s" dari hitungan kasar adalah artefak `100svh`/`50svh` — sudah dikoreksi): 180 ms (×24), 220 ms (×17), 600 ms (×15), 480 ms (×13), 320 ms (×10), 680 ms (×9), 360 ms (×8), 420 ms (×8), 160 ms (×7), 520 ms (×7), 532 ms (×6, kartu testimoni), 400 ms (×5), 80 ms (×4), 126 ms (×3), 240 ms (×3), 560 ms (×3), 720 ms (×3), 140 ms (×3), 144 ms (×2), 186 ms (×2), 620 ms (×2), 500 ms (×2); detik: 4,8 s (×2, shine CTA), 2,4 s (×2, animation-delay negatif shine), 58 s (×3, marquee logo).
- Loader (JS inline di homepage, BUKAN CSS): `const duration = 650;` — progress fill 0→95% selama 650 ms (`progress = elapsed / duration`, dibatasi 95%), lalu `finish()` mengunci 95%; `.page-loader` keluar dengan `transition: opacity 220ms cubic-bezier(0.65, 0, 0.35, 1), visibility 0s linear 220ms`. `.page-loader__fill` memakai `transform: scaleX(0)` + gradient `#809774 → #D2B447 → #E0A026 → #EB570D` (tanpa transisi CSS — digerakkan JS per frame).
- Transisi/animasi ber-selector (terpilih):
  | Elemen / konteks | Durasi | Easing | Sumber |
  |---|---|---|---|
  | `.site-header__nav > a` — text-shadow, transform | **400ms** | ease / cubic-bezier(0.22,1,0.36,1) | file CSS |
  | `.site-header__mega-menu` — height | **480ms** | cubic-bezier(0.4,0,0.2,1) | file CSS |
  | `.site-header__call` — box-shadow, transform | **144ms** | ease / cubic-bezier(0.22,1,0.36,1) | file CSS |
  | `.site-header__call::before`/gradient | **126ms / 186ms** | — | file CSS |
  | `.hero__cta` — border-color, box-shadow | **126ms / 220ms** | ease / cubic-bezier(0.22,1,0.36,1) | file CSS |
  | `.hero__cta` hover/focus-visible — `hero-cta-dark-shine`, infinite (delay −2,4 s) | **4800ms** | linear | file CSS |
  | `.case-card::before` — opacity, transform | **480ms / 680ms** | ease / cubic-bezier(0.22,1,0.36,1) | file CSS |
  | `.case-card::after` — box-shadow | **420ms** | ease | file CSS |
  | `.cases__logo-rail` — `logos-marquee`, infinite reverse | **58000ms** | linear | file CSS |
  | `.sequence__story` — opacity, transform | **240ms / 620ms** | ease / cubic-bezier(0.22,1,0.36,1) | file CSS |
  | `.built-for__card` — width, box-shadow | **680ms / 480ms** | cubic-bezier(1,0,0.46,1) | file CSS |
  | `.built-for__media` — opacity, transform | **520ms / 680ms** | — | file CSS |
  | `.built-for__image.is-piece-zooming` — `built-for-piece-click-zoom` (delay 500ms, both) | **1500ms** | cubic-bezier(0.22,1,0.36,1) | file CSS |
  | `.built-for__card-list` — color, font-size, gap | **320ms / 440ms / 440ms** | — | file CSS |
  | `.case-finder__panel` — opacity, transform | **180ms / 360ms** | — | file CSS |
  | `.case-finder__result` — background-color | **160ms** | — | file CSS |
  | Kartu testimoni — color/filter/opacity | **532ms** | cubic-bezier(0.22,1,0.36,1) | file CSS |
  | Page transition (Swup): `.transition-fade` — opacity | **280ms** | ease-in-out | file CSS |
  | `.page-loader` keluar — opacity, visibility | **220ms** | cubic-bezier(0.65,0,0.35,1) | JS inline + CSS |
  | Loader JS — fill 0→95% | **650ms** | — (JS per frame) | JS inline |
- Easing: `cubic-bezier(0.22, 1, 0.36, 1)` (×78 — dominan di seluruh situs), `linear` (×74), `ease` (×68), `cubic-bezier(0.4, 0, 0.2, 1)` (×3), `ease-in-out` (×3), `cubic-bezier(1, 0, 0.46, 1)` (×2), `cubic-bezier(0.65, 0, 0.35, 1)` (×1, loader).
- @keyframes (8): `hero-cta-dark-shine` (translate −70%→70% + rotate 65°), `logos-marquee` (translate3d −50%), `built-for-piece-click-zoom` (translate + scale 1,5→1), `built-for-mobile-list-item-reveal` (opacity + translate 8 px; dipakai 360 ms), `deckdocs-page-fade-out/in` (opacity), `deal-materials-partners-marquee` (translate3d −50%), `deal-faq-stroke-open` (scaleX).
- Font: "Sora" (headings/hero, ×47), "Instrument Sans" (body, ×41; "Instrument Sans", Arial, sans-serif).
- Warna (teratas): #000 (×133), #FFF (×52), #111 (×25), #FAF3EC (krem, ×18), #FDFCFC (×16), #060606 (×14), #EB570D (oranye, ×13), #F3ECE1 (×13), #CCC3B7 (×11), #89898E (×9), #E0A026 (emas, ×8), #F1BB3F (×7), #F7F3EF, #00031D (navy gelap, ×5), #F59A3D, #F3BD3F.
- Breakpoint: 767 px (×17), 1100 px (×11), 1099 px (×10), 1249 px (×4), 420 px (×4), 700 px (×3), 1200 px (×2), 1250 / 1919,98 / 410,98 / 408 / 374 / 701 / 810 px.
- Border-radius: 999 px (pill, ×16), 50% (×7), 5 px (×4), 4 px (×4), 0 (×3), 2 px / 3 px / 6 px (×3), 10 px (×2), 8 px (×2), 7 px (×2), 45%, 20 px.
- Ukuran teks: 16 px (×55), 14 px (×38), 20 px (×24), 32 px (×23), 12 px (×15), 48 px (×12), 24 px (×7), 40 px (×6), 56 px (hero, ×3), `clamp(48px, 8vw, 76px)` (×2), `clamp(16px, 2.5vw, 20.8px)` (×2).
- H1: 1 buah — "Your Company's Storytelling Department" (desktop) / "Strategy and design for everything you pitch" (mobile), class `hero__title`, `font-family: "Sora", sans-serif; font-size: 56px; font-weight: 400; letter-spacing: -0.05em; line-height: 1.03;`.
- Container/grid: `--content-grid: 1216px` (desktop) / `calc(100vw - (var(--page-gutter) * 2))`; `--section-grid: var(--content-grid)`; `.works__grid` — flex, 1201 px, gap 20/40 px; `.four-ways__grid` — flex, gap 76,8 px.
- Scroll: TIDAK ADA class reveal di HTML (`is-visible` 0, `in-view` 0, `data-reveal` 0, `data-animate` 0). Yang ada: `.sequence__` ×31 (scroll-driven image sequence — teks di HTML: "Scroll-driven image sequence showing a strategic fundraising narrative being assembled").
- Kaitan dengan §8A — OVERRIDE (aturan keras, mengalahkan saran pemetaan file terminal):
  - §8A #1 (load: layar loading "Loading Baseline Studio Plus" + angka progres 34/8) — BELUM TERAMATI, tetap "tidak tercatat". Nilai terminal loader JS `const duration = 650` (fill 0→95% selama **650ms**, dikunci di 95% saat selesai) + keluar `.page-loader` **220ms** (opacity, cubic-bezier(0.65,0,0.35,1)) dicatat di sini sebagai nilai terminal-only. TIDAK dipetakan ke §8A: loader adalah indikator loading (progress), bukan animasi.
  - §8A #2 (scroll: satu langkah scroll tidak mengubah tangkapan — scroll-jacking) — BELUM TERAMATI, tetap "tidak tercatat". Kandidat terminal (`.sequence__story` 240/620 ms) tidak dapat dipasangkan dengan pasti ke "efek gerak antar-section" yang tidak tertangkap; tidak ada class/mekanisme reveal di HTML.
  - §8A #3 (hover "Book a call"/"Solutions": tidak dapat diverifikasi) — BELUM TERAMATI, tetap "tidak tercatat". Nilai terminal `.site-header__nav > a` 400 ms dan `.site-header__call` 144 ms dicatat di sini sebagai nilai terminal-only; observasi mencatat efek hover TIDAK dapat diverifikasi (screenshot hero tidak tersedia), jadi tidak dipetakan.
  - §8A #4 (animasi lain di homepage) — BELUM TERAMATI, tetap "tidak tercatat". Tidak ada nilai terminal yang dipetakan.
  - Terminal-only, tidak dipetakan: `.sequence__story` 240/620 ms, `.case-card` 480/680 ms, `.built-for__card/media` 480–680 ms, `logos-marquee` 58 s (rail logo klien — tidak diobservasi sebagai marquee), `hero-cta-dark-shine` 4,8 s (hover CTA — tidak terlihat saat observasi), `built-for-piece-click-zoom` 1500 ms + delay 500 ms, `built-for-mobile-list-item-reveal` 360 ms, page transition 280 ms, testimoni 532 ms.
- Anti-fabrikasi (terminal): HIT — "Ready to tell a better story?" (footer), "Loading Baseline Studio Plus", data kasus "Solvento" / "Atlas Park $200M" / "The Grid" / "Clicks $30M" / "Covertree $23M", "Fundraising Materials" (sebagai tag layanan di kartu kasus), "Better story" (footer). ABSENT dari homepage HTML (raw + token-sequence) — "The Partner Behind the Decks That Raise" (H1 sebenarnya: "Your Company's Storytelling Department" (desktop) / "Strategy and design for everything you pitch" (mobile); subjudul sebenarnya: "Win more deals, faster, with a dedicated team that brings strategy, storytelling and design to everything you present…"); "What We Do" (section sebenarnya: "OUR SERVICES" dengan 3 layanan — "Deal Materials Desk", "Fund & Portfolio Program", "GTM Studio"; "Fundraising Materials" dan "Design Operations" sebagai nama layanan TIDAK ADA di homepage); "What Clients Say" (judul sebenarnya: "What working with Deck Docs is like"); "Selected Work"; "Insights" (0 kemunculan di SELURUH homepage HTML; ketiga judul artikel juga tidak ada); "Deep expertise"; testimoni SOLVENTO ("Baseline Studio Plus transformed our pitch from a collection of slides into a powerful narrative…" — tidak ada); "Raised $200M" (yang ada di HTML: "Atlas Park $200M Mining" — "$200M" dan nama kasus terverifikasi, kata "Raised" tidak ada di frasa itu). Penilaian terminal: data kasus + footer cocok, tetapi judul hero + nama section + nama layanan + testimoni + section Insights di laporan pertama tidak cocok dengan homepage live.

---

## GENERATION PROMPT

Bangun replika 1:1 situs Baseline Studio Plus sebagai satu file `index.html` mandiri (CSS/JS inline, tanpa aset eksternal, tanpa gambar/video/audio) dari spesifikasi di atas. Tampilkan: overlay loading hitam "Loading Baseline Studio Plus" + angka progres "34" yang dihapus saat halaman selesai dimuat (representasi stand-in layar loading, bukan animasi progres berdurasi); header gelap dengan logo "Baseline Studio Plus" dan menu "Solutions", "Industries", "Cases", "About Us", "Book a call" (tanpa efek hover yang dikarang); hero gelap dengan H1 "Your Company's Storytelling Department" + subjudul "Win more deals, faster, with a dedicated team that brings strategy, storytelling and design to everything you present…" (keduanya dari HTML situs via inspeksi terminal — hero TIDAK tertangkap screenshot observasi ulang); section "What working with Deck Docs is like" + "We embed strategists onto your team" + contoh deck krem/putih sebagai blok placeholder: "The Liquidity Gap in Freight: Why 220,000 Carriers Remain Underserved", "Key Callout Options", "Bankable carriers", "Underserved carriers", "Key Market Indicators", "$ in B" (grafik donat + grafik batang sebagai bentuk netral, tanpa angka sumbu yang dikarang). Tambahkan tampilan kedua "Cases" di file yang sama (tautan nav "Cases"): judul "Cases", "See some of our work", "When capital is at stake, materials become part of the decision itself. Beyond presentation design, we bring structure to complex information.", "Highlighted projects" dengan empat entri (Solvento — FinTech; Atlas Park — $200M — Fund; Clicks — $30M — Consumer Hardware; The Grid — Web3), daftar "Cases" dengan "Search company...", "Filter", "Sort by:", "Featured", dan satu bidang biru kosong sebagai kartu kasus pertama (teks tidak terlihat di screenshot). Scroll build berperilaku normal (scroll-jacking asli TIDAK direplika). JANGAN bangun footer (tidak terlihat di screenshot). JANGAN bangun section "OUR SERVICES", "What We Do", "What Clients Say", "Selected Work", atau "Insights" (tidak terlihat di screenshot / salah). JANGAN bangun banner cookie — tidak ada yang terlihat. JANGAN bangun elemen video atau audio. Semua teks verbatim dari spesifikasi, huruf kapital ditulis persis huruf besar (jangan pakai CSS text-transform). Warna memakai nama warna CSS deskriptif (bukan kode hex); font memakai keluarga generik sans-serif.
