# SPESIFIKASI REPLIKA — Rule & Space Co
# URL: https://rulespaceco.example
# JENIS SITUS: Company profile / landing page (studio web-design; satu halaman panjang + indeks Work terpisah)
# Tanggal observasi: 22 Nov 2026, 14:44–14:59 WIB (research, bagian 6 Rule & Space Co); Fase 0: 22 Nov 2026, 19:30–19:44 WIB
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet. Research menegaskan
# tidak ada hex yang terlihat di situs — jangan inventarisasi hex.
# Sumber: ~/workspace/design-prompts/onepagelove-research-2026-11-22.md (bagian 6, sumber utama isi/teks)
#         ~/workspace/replika-website/onepagelove-fase-0-batch1-2026-11-22.md (bagian 06, sumber jenis situs + peta situs)

---

## 1. IDENTITAS
- Nama situs: Rule & Space Co
- URL: https://rulespaceco.example
- JENIS SITUS: Company profile / landing page — studio web-design ("Websites with the Rule & Space Co effect"), oleh Rafa / rulespaceco.example. Satu halaman panjang (homepage) + indeks Work terpisah dengan halaman case-study. Bukan toko, bukan blog, bukan SaaS.
- Judul halaman: tidak terekam verbatim — lihat section 12.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN. Homepage panjang + indeks Work terpisah + halaman case-study individual. Tidak ada login, paywall, atau langganan.
- Halaman utama (ditiru dulu): Homepage — https://rulespaceco.example — halaman panjang dengan anchor dalam halaman: Work (#work), Services (#services), About (#about), Pricing (#pricing), Contact (#contact).
- Halaman 2: Indeks Work — https://rulespaceco.example — dicapai dari anchor #work / tautan Work. Berisi daftar case-study.
- Halaman case-study (di bawah /work/…): /work/lumis, /work/evergrove, /work/bird, /work/bennett-code, /work/jonah, /work/rafa — satu di antaranya, Rafa, menaut KELUAR ke https://rulespaceco.example (bukan halaman internal).
- Hierarki: homepage halaman primer; /work indeks sekunder; case-study halaman anak. Urutan replikasi: homepage, lalu indeks /work, lalu 1–2 halaman case-study.
- Tautan eksternal (footer): Photogram, Chirp, ProLink, Shotboard (URL masing-masing tidak tertangkap dalam pass ini — lihat section 12).
- Sifat konten: STATIS dengan karakter visual/animasi yang kuat (hero "Rule & Space Co" raksasa animasi, tema gelap). Satu-satunya elemen dinamis yang terekam: jam footer "Madrid 08:54" (jam live, lihat §7.9) dan nama klien Reviews yang berputar. Tidak ada harga live, stok, feed, atau data API. Tidak ada video, audio, peta, atau embed pihak ketiga. Bahasa: Inggris saja, tanpa pemilih bahasa. Gelap default, dengan kontrol aksesibilitas dan kontrol tema/tampilan di pojok kanan-atas (pill "Reduce lag: On" + ikon aksesibilitas).

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: hitam ~#000000 (perkiraan)
- Teks utama: putih ~#FFFFFF (perkiraan)
- Aksen kuning: pill kecil "Reduce lag: On" berwarna kuning (perkiraan ~#F5D90A–#FFE600; hex adalah perkiraan visual)
- Aksen biru: kotak seleksi biru pada kata "design" + anchor points / Bézier handles biru pada W kedua logo (perkiraan ~#2B5CFF–#3B82F6; hex adalah perkiraan visual)
- Lettering 3D logo: gradien pastel iridescent / liquid-chrome — W pertama gradien pastel pixelated (kuning/hijau/biru/pink), W kedua putih, M bawah liquid chrome/metal (perak/metalik). Warna pastel persisnya tidak terekam sebagai hex — perkiraan visual saja.
- Tidak ada hex yang terlihat di situs (ditegaskan research) — semua nilai di atas adalah perkiraan visual dari screenshot, bukan nilai stylesheet.

## 4. TIPOGRAFI
- Font display: huruf 3D / lettering raksasa untuk logo "WWWM" (bukan font teks biasa — bentuk huruf 3D pastel/liquid-chrome). Nama font tidak terekam — jangan karang nama font.
- Font isi: sans-serif untuk teks isi dan judul section (nama font tidak terekam — jangan karang nama font). Berat font tidak terverifikasi secara sistematis — jangan menebak berat; pakai berat regular/medium yang tampak umum, dan catat di section 12.
- Judul section memakai huruf kecil semua seperti yang terekam ("we are a design studio", "Selected work", "Reviews", "Services").
- Radius sudut: pill (membulat penuh) pada "Open to new projects", "Reduce lag: On", dan tab "Work / Play". Radius elemen lain tidak terekam — lihat section 12.
- Bayangan: tidak terekam — lihat section 12.
- Garis pemisah: tidak terekam — lihat section 12.

## 5. LAYOUT UMUM
- Satu halaman panjang, latar hitam penuh (full-bleed, tema gelap).
- Top bar: satu baris — wordmark "Rule & Space Co" dan pill kecil "Open to new projects", "Reduce lag: On" dan ikon aksesibilitas.
- Hero: logo "WWWM" raksasa memenuhi lebar, lalu section scroll berjudul "we are a design studio".
- Section-section berikutnya berurutan dari atas ke bawah sesuai §6.
- Lebar maksimum container, padding sisi, dan jarak antar-section tidak terekam dalam satuan pasti — lihat section 12.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Loader (layar hitam seluruhnya saat load awal — WebGL/3D loading — sebelum render)
2. Top bar (fixed atau tidaknya tidak terekam — lihat section 12)
3. Hero — logo "WWWM" raksasa
4. Scroll section — "we are a design studio" (kata "design" disorot)
5. "Selected work" — tab "Work / Play"
6. "Reviews" — nama klien berputar + kutipan
7. "Services" — daftar layanan
8. "Start a project" — form kontak
9. "Got an idea? Let's make it wow." + "Taking projects for Q4 2026"
10. FAQ — accordion (6 pertanyaan, collapsed)
11. Footer — "Websites with the Rule & Space Co effect.", Madrid 08:54, "hello@rulespaceco.example", "© 2026", "Back to top"
Halaman /work (indeks Work): daftar case-study (isi per item tidak terekam verbatim — lihat §7.12 dan section 12).
Halaman case-study /work/…: isi tidak terekam verbatim — lihat §7.12 dan section 12.

## 7. PER SECTION
### 7.1 Loader
- Halaman awalnya tampil layar hitam seluruhnya (loading WebGL/3D) sebelum render.
- Tidak ada teks, angka persen, progress bar, atau logo yang terekam tampil di layar hitam ini — JANGAN dikarang.
- Situs melakukan auto-detect lag dan beralih ke mode lebih ringan — ditandai pill "Reduce lag: On" di header. Catatan research: "Reduce lag On: the page was lagging, so it is lighter now."
- Efek 3D/shader TIDAK berjalan dalam mode ringan yang aktif saat kunjungan — dinyatakan oleh situs itu sendiri, bukan asumsi.

### 7.2 Top bar / header
- Kiri: wordmark "Rule & Space Co" (huruf kecil semua) dan pill kecil "Open to new projects".
- Kanan: pill kuning kecil "Reduce lag: On" dan ikon aksesibilitas.
- Tidak ada menu navigasi teks yang terekam di top bar (anchor #work / #services / #about / #pricing / #contact tercatat di Fase 0 sebagai anchor dalam halaman homepage, tetapi teks/tautan menu yang mengarah ke anchor itu tidak terekam — lihat section 12).
- Apakah top bar fixed saat scroll — tidak terekam (lihat section 12).

### 7.3 Hero
- Logo raksasa "WWWM" memenuhi hero:
  - W pertama: gradien pastel pixelated (kuning/hijau/biru/pink).
  - W kedua: putih dengan anchor point vektor biru dan Bézier handles.
  - M bawah: liquid chrome/metal.
- Tidak ada teks headline lain yang terekam di hero selain logo itu sendiri — JANGAN ditambah.
- Tidak ada tombol CTA yang terekam di hero — JANGAN ditambah.

### 7.4 Scroll section — "we are a design studio"
- Judul persis (huruf kecil semua): "we are a design studio"
- Kata "design" disorot kotak seleksi biru dengan anchor points (seperti seleksi objek di aplikasi vektor).
- Teks isi lain di section ini tidak terekam verbatim — JANGAN dikarang (lihat section 12).
- Animasi: scroll mentransformasi kalimat hero dan logo.

### 7.5 "Selected work"
- Judul persis: "Selected work"
- Isi yang terekam (research, otoritatif untuk isi): Soundra, Concavio, rafatools & dump.
- Tab: "Work" / "Play" — tab "Play" mengganti tampilan work.
- Catatan yang terekam: "There's more on the wall — A tennis net: show Play"
- Detail tiap karya (deskripsi, gambar, tautan, tahun) tidak terekam verbatim — JANGAN dikarang (lihat section 12).
- KONFLIK dengan Fase 0: Fase 0 mencatat indeks /work berisi Lumis, Evergrove, Bird, Bennett Code, Jonah, Rafa. Spesifikasi ini mengikuti research untuk isi section homepage "Selected work"; daftar Fase 0 dipakai untuk halaman indeks /work. Konflik dicatat di section 12.

### 7.6 "Reviews"
- Judul persis: "Reviews"
- Nama klien berputar (rotating): clarawren, Joaquin, Greta, dst. ("dst." = ada nama lain yang tidak terekam — JANGAN dikarang).
- Kutipan tiap klien TIDAK terekam verbatim — JANGAN dikarang (lihat section 12).
- Model interaksi: review berputar antar klien (rotating testimonial).

### 7.7 "Services"
- Judul persis: "Services"
- Daftar layanan (verbatim, urutan seperti terekam): Websites, Brand, Apps & tools, Motion & 3D.
- Deskripsi tiap layanan tidak terekam verbatim — JANGAN dikarang (lihat section 12).
- Bentuk tampilan: service rows (daftar baris layanan).

### 7.8 "Start a project" — form kontak
- Judul persis: "Start a project"
- Field (urutan seperti terekam): Name, Email, Company.
- Checkbox (pilihan layanan): Website, Brand, App, Motion, 3D, Other.
- Opsi Budget (verbatim): $1–3k / $3–5k / $5–10k / $10k+
- Tombol submit persis: "Fold & send"
- Placeholder field, label wajib/opsional, dan pesan error/sukses TIDAK terekam — JANGAN dikarang (lihat section 12).
- Form TIDAK dikirim saat observasi.

### 7.9 "Got an idea? Let's make it wow." + "Taking projects for Q4 2026"
- Teks persis: "Got an idea? Let's make it wow."
- Teks persis: "Taking projects for Q4 2026"
- Posisi: setelah form "Start a project", sebelum FAQ (sesuai urutan research).
- Apakah teks ini tautan/tombol atau teks biasa — tidak terekam (lihat section 12).

### 7.10 FAQ — accordion
- Judul section FAQ tidak terekam verbatim — JANGAN dikarang (lihat section 12).
- Accordion: 6 pertanyaan, semuanya collapsed (tertutup) saat kunjungan.
- Pertanyaan yang terekam (contoh): "How much does a website cost?", "How long does it take?"
- 4 pertanyaan lainnya TIDAK terekam — JANGAN dikarang (lihat section 12).
- Jawaban pertanyaan TIDAK terekam verbatim — JANGAN dikarang (lihat section 12).
- Model interaksi: accordion (klik untuk buka, sisanya tersembunyi) — BUKAN semua jawaban tampil sekaligus.

### 7.11 Footer
- Teks persis: "Websites with the Rule & Space Co effect."
- Jam live: Madrid 08:54 (waktu Madrid saat observasi — nilai live, bukan statis; lihat §8).
- Email persis: "hello@rulespaceco.example"
- Baris copyright persis: "© 2026"
- Tautan persis: "Back to top"
- Tautan sosial (Fase 0): Photogram, Chirp, ProLink, Shotboard — URL masing-masing tidak tertangkap (lihat section 12).
- Alamat fisik, nomor telepon, tautan legal lain TIDAK terekam — JANGAN ditambah.

### 7.12 Halaman /work dan case-study
- Indeks /work berisi (Fase 0): Lumis, Evergrove, Bird, Bennett Code, Jonah, Rafa.
- Rafa menaut keluar ke https://rulespaceco.example
- Judul, deskripsi, gambar, dan isi tiap case-study TIDAK terekam verbatim — JANGAN dikarang. Di replika, tiap entri hanya berisi nama + penanda bahwa isinya tidak terekam.
- KONFLIK daftar Selected Work: lihat §7.5 dan section 12.

## 8. KOMPONEN & INTERAKSI
- Loader: layar hitam seluruhnya saat load awal (WebGL/3D loading), lalu render. Auto-detect lag → beralih ke mode lebih ringan ("Reduce lag: On"). Efek 3D/shader TIDAK berjalan dalam mode ringan yang aktif saat kunjungan — dinyatakan situs itu sendiri.
- Scroll: scroll mentransformasi kalimat hero dan logo (kalimat "we are a design studio" dan logo WWWM berubah mengikuti scroll).
- Reviews: berputar antar klien (nama + kutipan berganti; nama yang terekam: clarawren, Joaquin, Greta, dst.).
- Tab "Work / Play": tab "Play" mengganti tampilan work (isi tampilan Play tidak terekam verbatim — lihat section 12).
- FAQ: accordion — 6 pertanyaan collapsed; klik membuka satu pertanyaan.
- Form "Start a project": checklist-style project form (checkbox layanan + opsi budget + tombol "Fold & send").
- Jam footer: "Madrid 08:54" — jam live zona Madrid; di replika dibangun sebagai jam live (snapshot observasi: 08:54, 22 Nov 2026).
- Pill "Reduce lag: On": kontrol tampilan di header; catatan "Reduce lag On: the page was lagging, so it is lighter now."
- Ikon aksesibilitas: ada di top bar; fungsi/isi menu-nya tidak terekam (lihat section 12).
- State komponen: loading state teramati (layar hitam awal). Empty/no-data state, error state, disabled state, hover state — tidak terekam/di-verifikasi (lihat section 12). Filter/sort/search, pagination, "load more", infinite scroll — tidak ada yang terekam di situs ini; JANGAN ditambah.

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 7 gerakan. Belum teramati: 10 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loader layar hitam | load | Screenshot pertama sepenuhnya hitam (tanpa teks/logo/counter preloader yang terekam); hero muncul setelah tunggu 5 detik; waktu sampai bisa dipakai tidak tercatat | tidak tercatat | Terverifikasi (live 23 Nov 2026) |
| 2 | "Reduce lag: on" aktif secara default | load | Sudah [pressed] secara default; tooltip: "Reduce lag On The lighter page: the same look, no shaders."; "Accessibility mode Off" | tidak tercatat | Terverifikasi (live 23 Nov 2026) |
| 3 | Logo hero statis saat diam (mode default) | diam | Tiga versi logo "Rule & Space Co" (pixelated multicolour, outline putih dengan control points biru, chrome/metalik) identik dalam dua screenshot berjarak 5 detik; tanpa video autoplay, marquee, drift, rotasi, atau counting — konsisten dengan shader mati di bawah setting default "Reduce lag: on" | tidak tercatat | Terverifikasi (live 23 Nov 2026) |
| 4 | FAQ accordion — klik "What do you make?" | klik | Menjadi [expanded], "+" menjadi "×", jawaban muncul: "Websites, brands and apps, with motion and 3D where they need it: online stores, landing pages, product sites, tools and web games. We design them and we build them, from the first sketch to launch." | tidak tercatat | Terverifikasi (live 23 Nov 2026) |
| 5 | Tooltip tombol mode saat hover | hover | Hover menampilkan tooltip: "Accessibility mode Off Turn on for a still page, plain scroll and clear focus." / "Reduce lag On The lighter page: the same look, no shaders." | tidak tercatat | Terverifikasi (live 23 Nov 2026) |
| 6 | Scroll halaman panjang | scroll | Satu scroll ke bawah bergerak jauh ke bawah halaman (ke area FAQ), melalui "Selected work", "Reviews", "Everything it takes to Rule & Space Co." dan "Start a project"; tidak ada section pinned yang teramati; halaman berperilaku seperti halaman panjang normal dalam mode ini | tidak tercatat | Terverifikasi (live 23 Nov 2026) |
| 7 | Jam footer Madrid live | waktu | "Madrid 08:54", jam live zona Madrid | tidak tercatat | Terverifikasi (sumber: riset; tidak diuji ulang 23 Nov 2026) |
| 8 | Efek 3D/shader bergerak saat diam (mode default) | diam | TIDAK ada gerakan shader yang terlihat: logo hero sepenuhnya statis selama 5 detik di bawah setting default "Reduce lag: on" | tidak tercatat | TIDAK terverifikasi di observasi — klaim gerak shader/hero saat diam di bawah setting default dibantah live 23 Nov 2026; perlu observasi ulang dengan "Reduce lag" dimatikan (OFF), catat gerak shader yang muncul |
| 9 | Scroll transform hero + logo | scroll | Scroll mentransformasi kalimat hero ("we are a design studio") dan logo WWWM (klaim lama, sumber: riset) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll perlahan dari hero, amati apakah kalimat hero dan logo berubah mengikuti scroll |
| 10 | Reviews berputar antar klien | auto | Nama + kutipan berganti antar klien (clarawren, Joaquin, Greta, dst.) (klaim lama, sumber: riset) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati apakah nama/kutipan berganti otomatis dan catat intervalnya; tombol review belum diuji |
| 11 | Tab "Work / Play" + isi tampilan Play | klik | Tab "Play" mengganti tampilan work; tombol "A tennis net: show Play" | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "show Play" / tab "Play", catat isi tampilan Play |
| 12 | Klik pill "Reduce lag" (toggle OFF) | klik | Kontrol tampilan di header; perilaku klik tidak terekam | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik pill untuk mematikan "Reduce lag", catat perubahan tampilan dan gerak shader yang muncul |
| 13 | Klik ikon aksesibilitas | klik | Ada di top bar; fungsi/isi menunya tidak terekam | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik ikon, catat menu/fungsi yang muncul |
| 14 | Hover link work "Soundra" | hover | Hover tidak menunjukkan perubahan terlihat yang berbeda di frame yang terekam (pill hijau kecil "Rafa" terlihat di dekat atas frame final, tetapi tidak dapat diatribusikan dengan andal ke hover itu) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover tiap link work, catat perubahan visual yang muncul |
| 15 | Klik link work (Soundra, Concavio, rafatools, dump, mtioon, Creator) | klik | Tujuan/perilaku klik tiap tautan karya tidak terekam | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tiap tautan work, catat tujuan dan perilakunya |
| 16 | Submit form "Start a project" | klik | Form ("Tell us what you're making. We write back within a day.", "Taking projects for Q4 2026", opsi budget "$1–3k" / "$3–5k" / "$5–10k" / "$10k+") ada tetapi tidak disubmit | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: isi dan submit form, catat pesan sukses/error yang muncul |
| 17 | "Back to top ↑" | klik | Perilaku klik tidak terekam | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "Back to top", catat apakah halaman kembali ke atas |
## 9. ALUR (jika ada)
- Navigasi anchor: klik anchor → scroll ke section (#work → Selected work, #services → Services, #about, #pricing, #contact → form "Start a project"). Href anchor #about dan #pricing tercatat di Fase 0, tetapi isi section yang dituju tidak terekam — lihat section 12.
- Form "Start a project": isi Name → Email → Company → pilih checkbox layanan → pilih Budget → klik "Fold & send". Form TIDAK dikirim saat observasi; perilaku setelah submit tidak terekam.
- Tab Work/Play: klik "Play" → tampilan work berganti.
- FAQ: klik pertanyaan → jawaban terbuka.
- "Back to top": klik → kembali ke atas halaman.
- Tidak ada alur keranjang/checkout/pencarian/login di situs ini.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (ukuran viewport tidak terekam angkanya — lihat section 12). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop. (Tidak ada menu hamburger yang terekam di ukuran desktop; apakah muncul di mobile BELUM TERVERIFIKASI.)

## 11. YANG TIDAK ADA
- Tidak ada tombol CTA di hero yang terekam.
- Tidak ada popup, modal, atau banner persetujuan cookie yang terekam selama kunjungan.
- Tidak ada newsletter/signup, langganan, akun/login, keranjang, checkout, atau harga jual (angka "$1–3k / $3–5k / $5–10k / $10k+" adalah opsi budget form, bukan harga beli).
- Tidak ada pagination, "load more", atau infinite scroll yang terekam; tidak ada filter/sort/search yang terekam; tidak ada video player, audio, peta, penampil 3D (selain lettering 3D hero yang tidak berjalan di mode ringan), atau embed sosial yang terekam; tidak ada pengalih bahasa; tidak ada toggle gelap/terang (yang ada hanya kontrol "Reduce lag: On" dan ikon aksesibilitas); tidak ada komentar; tidak ada widget chat.
- Checklist Fase 0 yang tidak ada/tidak terekam: empty/no-data state, error state, disabled state, filter/sort/search, pagination/load more/infinite scroll.

## 12. YANG BELUM PASTI
- KONFLIK DAFTAR SELECTED WORK (perlu dicek ulang di situs asli): research mencatat isi "Selected work" di homepage sebagai Soundra, Concavio, rafatools & dump; Fase 0 mencatat indeks /work berisi Lumis, Evergrove, Bird, Bennett Code, Jonah, Rafa. Kemungkinan keduanya benar di tempat berbeda (homepage menampilkan subset / tampilan "wall" yang berbeda dari indeks /work), tetapi itu TIDAK terverifikasi — jangan disimpulkan. Spesifikasi ini mengikuti research untuk isi section homepage dan Fase 0 untuk halaman indeks /work.
- KONFLIK MOTION & 3D vs HERO STATIS (observasi live 23 Nov 2026): studio menjual "Motion & 3D" — "The Rule & Space Co part: things that move, play and answer back." / "Interactive 3D", "Web games", "Shaders" — tetapi dengan setting default "Reduce lag: on" logo hero sepenuhnya statis selama 5 detik dan tidak ada gerakan shader yang terlihat. Gerak shader hanya mungkin muncul dengan "Reduce lag" dimatikan — belum teramati (lihat §8A baris 8 dan 12).
- Klaim lama "scroll mentransformasi kalimat hero dan logo" tidak teramati ulang pada 23 Nov 2026 (satu scroll langsung turun jauh ke area FAQ; tidak ada section pinned yang teramati) — belum terverifikasi di observasi ini (lihat §8A baris 9).
- Klaim lama "Reviews berputar antar klien" dan "tab Play mengganti tampilan work" tidak teramati pada 23 Nov 2026 (tombol review dan tombol "show Play" tidak diuji) — belum terverifikasi di observasi ini (lihat §8A baris 10–11).
- Judul halaman (title tag) — tidak terekam verbatim.
- Isi section About (#about) dan Pricing (#pricing) — anchor-nya tercatat di Fase 0, tetapi judul dan isi section-nya tidak terekam verbatim. Jangan karang section About/Pricing dari asumsi.
- Teks isi section "we are a design studio" selain judulnya — tidak terekam verbatim.
- Kutipan Reviews tiap klien — tidak terekam verbatim; hanya nama klien yang berputar yang terekam (clarawren, Joaquin, Greta, dst.).
- Deskripsi tiap layanan di "Services" — tidak terekam verbatim.
- Detail tiap karya "Selected work" (deskripsi, gambar, tautan, tahun) — tidak terekam verbatim.
- Isi tampilan tab "Play" (selain catatan "There's more on the wall — A tennis net: show Play") — tidak terekam verbatim.
- 4 dari 6 pertanyaan FAQ + semua jawaban FAQ — tidak terekam verbatim.
- Placeholder field, label wajib/opsional, pesan error/sukses form "Start a project" — tidak terekam.
- Apakah "Got an idea? Let's make it wow." adalah tautan/tombol atau teks biasa — tidak terekam.
- Judul section FAQ — tidak terekam verbatim.
- URL tautan sosial footer (Photogram, Chirp, ProLink, Shotboard) — tidak tertangkap di Fase 0.
- Fungsi/isi ikon aksesibilitas di top bar — tidak terekam.
- Apakah top bar fixed saat scroll — tidak terekam.
- Nama font, berat font persis, ukuran relatif, line-height, radius sudut (selain pill), bayangan, garis pemisah, lebar maksimum container, padding sisi, jarak antar-section — tidak terekam dalam satuan pasti.
- Ukuran viewport observasi (angka pastinya) — tidak terekam.
- Layout tablet/mobile — belum terverifikasi.
- Isi halaman case-study /work/lumis, /work/evergrove, /work/bird, /work/bennett-code, /work/jonah, /work/rafa — tidak terekam verbatim (Rafa menaut keluar ke https://rulespaceco.example).
- Foto/gambar berhak cipta (logo 3D WWWM, gambar karya): tidak bisa disalin mentah — replika memakai stand-in huruf gradien CSS dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Konten dinamis: jam Madrid di footer adalah live — di replika dibangun sebagai jam live zona Europe/Madrid (snapshot observasi: 08:54, 22 Nov 2026), bukan snapshot statis.
- Halaman di balik login/paywall: tidak ada — tidak ada halaman seperti itu di situs ini.
