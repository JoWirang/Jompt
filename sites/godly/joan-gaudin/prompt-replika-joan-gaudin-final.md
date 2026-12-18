# Prompt Replika Final — Margin Works Prime (Margin Works Prime)

- **URL:** https://marginworksprime.example (dialihkan ke https://marginworksprime.example — www)
- **JENIS SITUS:** Company profile / landing page (Studio arsitektur — homepage panjang + halaman Projets)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, viewport 1919 × 998)
- **Catatan:** warna dideskripsikan dengan kata-kata saja, tanpa kode hex ("described, no hex published"); nama font tidak dicatat, hanya jenis huruf secara umum.
- **Bahasa situs:** Prancis (default "fr"). Semua teks situs verbatim Prancis, tidak diterjemahkan.

## Ringkasan audit / observasi

Margin Works Prime (marginworksprime.example) adalah situs studio arsitektur berbahasa Prancis dengan dua halaman yang ditiru: homepage panjang berlatar putih/abu pucat dengan teks hitam dan halaman Projets. Hero adalah slideshow foto full-screen (bangunan melengkung hitam-putih dengan pohon palem ↔ interior hangat ruang berkubah batu) dengan wordmark raksasa "Margin Works Prime" yang invert terhadap foto. Header/nav ("projets", "à propos", "contact", "fr en es") tidak terlihat di screenshot hero — baru terlihat setelah scroll melewati hero, di atas latar putih. Intro H1 verbatim Prancis + tombol "En savoir plus". "Sélection de projets" menampilkan 4 proyek dengan nama + subtitle. "À propos" 2 paragraf verbatim (typo "maitrise" tanpa circumflex dipertahankan). "Nos missions" 8 baris verbatim (typo "stratégie faisabilité" tanpa "de", "projet architecturale", "maitrise" dipertahankan); hover baris "conseil et assistance à la maitrise d’ouvrage" menampilkan sketsa garis aula kayu + panah (↗) — teramati hanya di baris itu. Footer abu pucat lengkap dengan alamat Montreuil, email, telepon, newsletter, "© Margin Works Prime 2025" (2025, bukan 2026) dan "Site by Krabb". Halaman Projets: heading "Projets" ada di data halaman tapi TIDAK terlihat di screenshot (hanya §12, BUKAN di build); daftar 10 proyek (masing-masing diulang 3× di data halaman — duplikasi infinite-loop; di build hanya dirender 10 proyek sekali). Tidak ada banner cookie. Tidak ada harga. Tidak ada login. Observasi hanya di satu ukuran desktop; perilaku tablet/mobile BELUM TERAMATI.

## Peta situs

- **Banyak halaman.** Halaman yang ditiru: homepage (https://marginworksprime.example) + halaman Projets (https://marginworksprime.example dicapai lewat nav "projets" dan tombol "voir tous les projets").
- Halaman lain yang disebut di nav tapi TIDAK dibuka saat observasi (hanya namanya yang tercatat, isinya BELUM TERAMATI): "à propos", "contact".
- Language switcher "fr en es" ada di header; hanya tampilan "fr" yang teramati.
- Tidak ada halaman di balik login / paywall.

## Spesifikasi lengkap

## 1. IDENTITAS

- **Nama situs:** Margin Works Prime (Agence d'architecture)
- **URL:** https://marginworksprime.example (dialihkan ke www)
- **JENIS SITUS:** Company profile / landing page (Studio arsitektur)
- **Tanggal observasi:** Kamis 26 Nov 2026

## 2. PETA SITUS

- **Banyak halaman.** Halaman yang ditiru: homepage (https://marginworksprime.example) + halaman Projets (https://marginworksprime.example dicapai lewat nav "projets" dan tombol "voir tous les projets").
- Halaman lain yang disebut di nav tapi TIDAK dibuka saat observasi (hanya namanya yang tercatat, isinya BELUM TERAMATI): "à propos", "contact".
- Language switcher "fr en es" ada di header; hanya tampilan "fr" yang teramati (perilaku switcher BELUM TERAMATI).
- Tidak ada halaman di balik login / paywall.

## 3. PALET WARNA

- Latar: putih / abu pucat (described, no hex published).
- Teks: hitam (described, no hex published).
- Wordmark hero: hitam tebal raksasa; invert terhadap foto (putih di atas area gelap, hitam di atas area terang); pada foto interior kedua, wordmark biru gelap, semi-transparan di mana ia melintasi pintu (described, no hex published).
- Foto: hitam-putih (bangunan melengkung dengan pohon palem) dan bernada alami hangat (interior ruang berkubah batu); satu aksen warna: karpet geometris biru-putih.
- Footer: abu pucat (described, no hex published).

## 4. TIPOGRAFI

- Wordmark hero "Margin Works Prime": sans-serif tebal raksasa, membentang selebar penuh, invert terhadap foto.
- Paragraf intro (H1) dan baris "Nos missions": serif elegan besar.
- Nama proyek + subtitle: serif kecil di bawah masing-masing gambar proyek.
- Header/nav: teks kecil ("projets", "à propos", "contact", "fr en es").
- Footer: serif raksasa "Margin Works Prime" di atas blok footer; teks kecil untuk alamat, kontak, newsletter.
- Berat font: yang teramati — tebal untuk wordmark, biasa untuk body. Tidak ada nama font yang dicatat.

## 5. LAYOUT UMUM

- Full-bleed hero foto full-screen dengan wordmark raksasa menutupi foto.
- Konten di bawah hero di atas latar putih / abu pucat, dengan padding sisi.
- Grid proyek "Sélection de projets": staggered / offset (gambar tidak sejajar dalam baris lurus).
- "Nos missions": daftar besar, baris bergantian serif polos dan sans-serif tebal.
- Footer abu pucat dengan wordmark serif raksasa di atas blok footer.

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://marginworksprime.example)

1. Hero (foto full-screen + wordmark raksasa "Margin Works Prime")
2. Intro (H1 + tombol "En savoir plus")
3. "Sélection de projets" (+ tombol "voir tous les projets")
4. "À propos" (+ tombol "En savoir plus")
5. "Nos missions"
6. Footer (abu pucat: wordmark, alamat, kontak, newsletter, baris bawah)

### Halaman Projets (https://marginworksprime.example)

1. Header (dengan "projets" digarisbawahi sebagai aktif)
2. Paragraf intro (sama seperti homepage)
3. Daftar proyek (10 proyek)
4. Footer (sama seperti homepage)

## 7. PER SECTION

### 7.1 Hero (homepage)

- Load 1: layar abu pucat dengan wordmark hitam raksasa "Margin Works Prime", lalu foto full-screen hitam-putih bangunan melengkung dengan pohon palem.
- Load 2 (reload): konten identik (reload mempertahankan posisi scroll di missions/footer).
- Slideshow hero: foto berganti antar tampilan — pertama bangunan melengkung hitam-putih dengan pohon palem, lalu interior hangat (ruang berkubah batu, meja dan kursi kayu, karpet geometris biru-putih) dengan wordmark biru gelap, semi-transparan di mana ia melintasi pintu.
- Wordmark raksasa "Margin Works Prime" menutupi foto dalam huruf besar yang invert (putih di atas area gelap, hitam di atas area terang) dan membentang selebar penuh.
- Header/nav TIDAK terlihat di screenshot hero — baru terlihat setelah scroll melewati hero, di atas latar putih.

### 7.2 Header / navigasi

- Kiri: "projets", "à propos", "contact".
- Tengah-kanan: wordmark tebal besar "Margin Works Prime".
- Kanan: language switcher "fr en es" dengan "fr" tebal/aktif.
- Header hanya terlihat setelah scroll melewati hero, di atas latar putih (di hero, header tidak terlihat di screenshot).
- Di halaman Projets, "projets" digarisbawahi sebagai aktif.

### 7.3 Intro (H1)

- H1, verbatim: "Margin Works Prime est une agence d’architecture où se mélange excellence technique et créativité afin de repousser les limites de nos projets. L’agence opère en France et à l’internationale. Nous avons acquis une expertise dans la conception d’édifices construits à partir de matériaux biosourcés et géosourcés."
- Tombol: "En savoir plus".
- Saat di-scroll, kata-kata pembuka paragraf ini terpotong di atas viewport.
- Paragraf intro yang sama muncul di halaman Projets.

### 7.4 "Sélection de projets" (homepage)

- Heading: "Sélection de projets". Tombol: "voir tous les projets".
- Grid gambar proyek staggered / offset, dengan nama + subtitle dalam serif kecil di bawah masing-masing gambar:
  - "Avenue de France" — "Superposition" (render bangunan modern putih)
  - "Villa caroubier" — "Ombre et lumière" (langit dan pepohonan)
  - "Alegria" — "Inertie archaïque" (aula batu dengan amphora besar)
  - "Eavt" — "Rééquilibrage thermique" (aula beton dengan jendela tinggi dan mural peta melingkar)

### 7.5 "À propos" (homepage)

- Heading: "À propos". Tombol: "En savoir plus".
- Paragraf 1, verbatim: "Margin Works Prime est une agence d’architecture qui allie maitrise technique et créativité." [sic — "maitrise" tanpa circumflex]
- Paragraf 2, verbatim: "Nous croyons que la liberté de création dans un projet architectural n’est possible qu’à travers une expertise polytechnique de l’acte de construire."

### 7.6 "Nos missions" (homepage)

- Heading: "Nos missions".
- Daftar besar, baris bergantian serif polos dan sans-serif tebal, verbatim:
  - "stratégie faisabilité" [sic — terbaca "stratégie faisabilité", tanpa "de"]
  - "projet architecturale" [sic — gender mismatch, seharusnya "architectural"]
  - "projet technique"
  - "direction des travaux"
  - "audit & expertise technique"
  - "économie de la construction"
  - "conseil et assistance à la maitrise d’ouvrage" [sic — "maitrise"]
  - "éducation et conférence"
- Meng-hover baris mission menampilkan sketsa garis aula kayu di kanan dengan panah (↗) — teramati di "conseil et assistance à la maitrise d’ouvrage". Efek hover di 7 baris lain BELUM TERAMATI.

### 7.7 Footer (homepage + Projets)

- Latar abu pucat.
- Serif raksasa "Margin Works Prime" di atas blok footer.
- "45 ter rue de la Révolution 93100 Montreuil France"
- "M hello@marginworksprime.example"
- "T +33 (0) 6 33 31 93 04"
- "@atelier_joangaudin"
- Blok newsletter: "Abonnez-vous à notre newsletter annuelle" dengan field "votre e-mail" dan tombol "Submit" (tidak diisi, tidak di-submit).
- Baris bawah: "© Margin Works Prime 2025" (catatan: 2025, bukan 2026) dan "Site by Krabb".

### 7.8 Halaman Projets — daftar proyek

- Heading "Projets" ada di data halaman tapi TIDAK terlihat di screenshot — paragraf intro muncul di atas tanpa judul "Projets" yang terlihat (→ §12 saja, BUKAN di build).
- Header yang sama (dengan "projets" digarisbawahi sebagai aktif) dan paragraf intro yang sama seperti homepage (§7.3).
- Daftar proyek berisi 10 proyek, masing-masing diulang 3 kali di data halaman (30 entri — duplikasi infinite-loop). Di build, render 10 proyek saja, sekali:
  - "Amazonie" — "Armure élastique" (hutan hujan berasap hitam-putih)
  - "Antibes" — "Patios bioclimatiques"
  - "Pereire" — "Recomposition spatiale"
  - "Hambourg" — "Logistique artistique"
  - "Alfortville" — "Rafraichissement décarboné" [sic — "Rafraichissement" tanpa circumflex]
  - "Avenue de France" — "Superposition" (model bangunan putih)
  - "Fontenay" — "Perspectives domestiques"
  - "Villa caroubier" — "Ombre et lumière"
  - "Eavt" — "Rééquilibrage thermique"
  - "Alegria" — "Inertie archaïque"
- Footer yang sama dengan newsletter dan "© Margin Works Prime 2025" / "Site by Krabb".

## 8. KOMPONEN & INTERAKSI

- Slideshow hero: foto crossfade berganti antara 2 foto (bangunan melengkung hitam-putih ↔ interior hangat); wordmark invert terhadap foto (putih/gelap; biru gelap semi-transparan di foto interior).
- Header: tidak terlihat di atas hero; muncul setelah scroll melewati hero, di atas latar putih.
- Grid proyek: staggered / offset (bukan baris lurus).
- Hover baris mission: menampilkan sketsa garis aula kayu di kanan + panah (↗) — teramati hanya di "conseil et assistance à la maitrise d’ouvrage"; 7 baris lain BELUM TERAMATI.
- Tombol "En savoir plus" (intro dan À propos), "voir tous les projets", nav ("projets", "à propos", "contact"), language switcher "fr en es", field newsletter "votre e-mail" + tombol "Submit": efek klik BELUM TERAMATI (semua dibuat data-dead di build, kecuali nav "projets" / "voir tous les projets" yang membuka view Projets).
- Form newsletter: field "votre e-mail" + tombol "Submit" (tidak diisi, tidak di-submit saat observasi).
- Tidak ada banner cookie. Tidak ada harga. Tidak ada login.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Foto hero crossfade / slideshow antara gambar bangunan melengkung hitam-putih dan interior hangat | Load — hero | Terverifikasi | siklus 5 detik, 1 detik per gambar, linear (fakeGif, --nbImages: 5, terukur dari CSS) |
| 2 | Wordmark "Margin Works Prime" invert terhadap foto (putih di area gelap, hitam di area terang; biru gelap semi-transparan di foto interior) | Load — hero | Terverifikasi | tidak tercatat |
| 3 | Hover baris mission "conseil et assistance à la maitrise d’ouvrage" → sketsa garis aula kayu di kanan + panah (↗) | Hover — "Nos missions" | Terverifikasi | tidak tercatat |
| 4 | Hover 7 baris mission lain → sketsa + panah | Hover — "Nos missions" | BELUM TERAMATI | tidak tercatat |
| 5 | Header/nav muncul setelah scroll melewati hero (di atas latar putih) | Scroll — hero | BELUM TERAMATI | tidak tercatat |
| 6 | Layar abu pucat + wordmark raksasa saat load, lalu foto full-screen | Load — hero | BELUM TERAMATI | tidak tercatat |
| 7 | Grid proyek staggered / offset | Load — "Sélection de projets" | BELUM TERAMATI | tidak tercatat |
| 8 | Klik "En savoir plus" (intro) | Klik — intro | BELUM TERAMATI | tidak tercatat |
| 9 | Klik "voir tous les projets" → halaman Projets | Klik — "Sélection de projets" | BELUM TERAMATI | tidak tercatat |
| 10 | Klik "En savoir plus" (À propos) | Klik — "À propos" | BELUM TERAMATI | tidak tercatat |
| 11 | Klik nav "projets" / "à propos" / "contact" | Klik — header | BELUM TERAMATI | tidak tercatat |
| 12 | Klik language switcher "fr en es" | Klik — header | BELUM TERAMATI | tidak tercatat |
| 13 | Submit newsletter (field "votre e-mail" + tombol "Submit") | Klik — footer | BELUM TERAMATI | tidak tercatat |
| 14 | Klik proyek di "Sélection de projets" / daftar Projets | Klik — grid proyek | BELUM TERAMATI | tidak tercatat |
| 15 | Klik link footer (email, telepon, @atelier_joangaudin) | Klik — footer | BELUM TERAMATI | tidak tercatat |
| 16 | Paragraf intro terpotong di atas viewport saat scroll | Scroll — intro | BELUM TERAMATI | tidak tercatat |
| 17 | Duplikasi infinite-loop daftar Projets (10 proyek × 3 di data halaman) | Load — halaman Projets | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 3 Terverifikasi, 14 Belum teramati. Durasi terukur dari inspeksi terminal: baris 1 (siklus 5 detik, 1 detik per gambar); durasi lain masih "tidak tercatat".

## 9. ALUR (jika ada)

- Newsletter: field "votre e-mail" + tombol "Submit" di footer. Field tidak diisi dan tombol tidak di-submit saat observasi; perilaku submit BELUM TERAMATI.
- Tidak ada alur form / keranjang / checkout / pencarian lain di situs ini.

## 10. RESPONSIF

- Observasi hanya di satu ukuran desktop (viewport 1919 × 998).
- Perilaku tablet/mobile: BELUM TERAMATI (tidak terverifikasi).

## 11. YANG TIDAK ADA

- Tidak ada banner/popup cookie di kedua load maupun di halaman Projects.
- Tidak ada harga, langganan, atau biaya yang ditampilkan.
- Tidak ada form (selain field newsletter), keranjang, atau checkout.
- Tidak ada login.
- Tidak ada heading "Projets" yang terlihat di screenshot halaman Projets (hanya ada di data halaman).

## 12. YANG BELUM PASTI

- Heading "Projets" di halaman Projets: ada di data halaman tapi TIDAK terlihat di screenshot → hanya dicatat di sini, BUKAN di build.
- Header/nav di atas hero: ada di data halaman, tapi tidak terlihat di screenshot hero; baru terlihat setelah scroll melewati hero, di atas latar putih.
- Efek hover di 7 baris mission selain "conseil et assistance à la maitrise d’ouvrage": BELUM TERAMATI.
- Perilaku language switcher "fr en es": BELUM TERAMATI (hanya tampilan "fr" yang teramati).
- Efek klik: "En savoir plus" (intro dan À propos), nav "à propos" / "contact", kartu proyek, link footer, tombol "Submit" newsletter — semuanya BELUM TERAMATI.
- Foto asli (bangunan, interior, proyek) tidak tersedia sebagai aset; di build diganti panel placeholder deskriptif berlabel.
- Tahun footer "© Margin Works Prime 2025" sementara tanggal observasi akhir 2026 — dicatat apa adanya, tidak "diperbaiki" jadi 2026.
- Kata-kata pembuka paragraf intro terpotong di atas viewport saat scroll — dicatat, bukan dilengkapi.
- Isi halaman "à propos" dan "contact" (nav): tidak dibuka saat observasi, isinya BELUM TERAMATI.
- Duplikasi infinite-loop daftar Projets (10 proyek × 3 = 30 entri di data halaman): di build hanya dirender 10 proyek sekali; duplikasi dicatat di laporan beda.

## Instruksi build (Fase 3)

- Bangun HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk menambah-nambah di luar spesifikasi.
- Satu file HTML self-contained (inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar): homepage + halaman Projets sebagai view terpisah dalam file yang sama; nav "projets" dan tombol "voir tous les projets" membuka view Projets; semua link/tombol lain yang efek kliknya BELUM TERAMATI dibuat data-dead.
- SALIN TEKS VERBATIM (Prancis, termasuk typo "maitrise", "stratégie faisabilité", "projet architecturale", "Rafraichissement"). Jangan perbaiki typo, jangan terjemahkan, jangan ubah angka/tanggal ("© Margin Works Prime 2025" tetap 2025).
- JANGAN PERNAH mengarang kode hex warna atau nama font — warna hanya dengan kata-kata / nama warna CSS generik ("described, no hex published"); font hanya serif / sans-serif generik.
- Teks huruf kapital ditulis langsung kapital di HTML — JANGAN andalkan CSS text-transform: uppercase.
- Heading "Projets" (halaman Projets) TIDAK dirender di build (hanya ada di data halaman, penempatan di layar tidak terverifikasi) — hanya dicatat di spesifikasi §12.
- Daftar Projets dirender 10 proyek sekali, BUKAN 30 (duplikasi infinite-loop di data halaman dicatat di laporan beda).
- Judul tab halaman kedua TIDAK masuk build.
- Header tidak terlihat di atas hero; muncul setelah scroll melewati hero, di atas latar putih.
- Slideshow hero crossfade antara 2 foto placeholder (bangunan melengkung hitam-putih ↔ interior hangat); wordmark invert terhadap foto (putih/gelap; biru gelap semi-transparan di foto interior).
- Hover baris mission "conseil et assistance à la maitrise d’ouvrage" menampilkan sketsa garis aula kayu + panah (↗); hover 7 baris lain BELUM TERAMATI (tidak ada efek hover).
- Foto asli diganti panel placeholder deskriptif berlabel; catat sebagai perbedaan di laporan beda.
- JANGAN TAMBAH APA PUN: tidak ada section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi.

## Catatan verifikasi (Fase 4 — ringkasan)

- Build meniru homepage + halaman Projets dalam satu file. Semua teks yang terlihat di laporan diambil verbatim Prancis.
- Foto asli tidak tersedia; diganti panel placeholder deskriptif berlabel (bangunan melengkung hitam-putih, interior hangat, foto proyek).
- Heading "Projets" tidak dirender di build (hanya §12).
- Daftar Projets: 10 proyek sekali (bukan 30 entri duplikasi dari data halaman).
- Interaksi: semua tombol/link yang efek kliknya BELUM TERAMATI dibuat data-dead; nav "projets" dan "voir tous les projets" membuka view Projets.
- Tidak ada warna hex / nama font; teks huruf kapital ditulis langsung kapital, bukan lewat CSS text-transform.
- Perbedaan lengkap ada di `replika-joan-gaudin-laporan-beda.md`.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

## #175 — Margin Works Prime (marginworksprime.example)

- **Sumber:** https://marginworksprime.example — dicek terminal 27 Nov 2026, homepage 39.825 byte, CSS 2 file, total 186.594 karakter.
- **Font:** SuisseIntl-Book, adobe-garamond-pro (serif; 2 @font-face; woff2 `SuisseIntl-Book-WebS.woff2`).
- **Warna token:** hex tersering #fff (62×), #000 (26×), #1d1d1d (11×), #949494, #f0f0f0, #f4f4f4.
- **Elemen utama / inline style:** tidak ada inline style transition. Form 1× (newsletter `#sib-form`). H1: `homePage__bigText bigText bigText--normal block-width-lg strate--small`.
- **Durasi & easing:**
  - Slideshow hero: `.hero__image>*{--animation-duration:calc(var(--nbImages) * 1s)}` dengan `animation:fakeGif-N var(--animation-duration) infinite linear`; hero memakai `--nbImages: 5` (atribut style terverifikasi di HTML) → **siklus 5 detik, 1 detik per gambar, linear** (aturan terverifikasi) → §8A baris 1. Catatan: observasi browser hanya melihat 2 foto (bangunan ↔ interior); CSS mensiklus 5 gambar.
  - overlay-menu fade-in: 1 detik (tidak ada baris menu di §8A) → tidak diklaim. lightbox-zoom-in/out, show-content-image: durasi pasangan tidak terverifikasi → tidak diklaim. swiper-preloader-spin 1s.
  - Durasi shorthand tersering: 1s (37×), 2s (13×), 3s (8×) — tidak teratribusi ke baris §8A.
  - Easing tersering: cubic-bezier(.86,0,.07,1) 5×; ease-in-out 38×, linear 23×.
- **Layout & mobile:** breakpoint 600/768/782/1024/1280 px; class sm:/md:/lg: tidak ada di HTML mentah (WordPress). Radius 9999px tersering (5×). prefers-reduced-motion: 7 aturan.
- **Yang BELUM TERAMATI (dari terminal):** durasi wordmark invert, header muncul setelah scroll, grid proyek staggered, hover baris mission, dan durasi §8A lain.
