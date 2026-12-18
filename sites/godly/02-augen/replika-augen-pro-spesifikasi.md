# SPESIFIKASI REPLIKA — Metrik Collective (Metrik Collective Pro)
# URL: https://metrikcollective.example
# JENIS SITUS: Company profile / landing page untuk brand wearable/neural-tech ("Beyond Humanware")
# Tanggal observasi: 22 Nov 2026 (research 14:44–15:01 WIB; Fase 0 19:17–19:19 WIB)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: design-prompts/godly-research-2026-11-22.md bagian "2. Metrik Collective" + replika-website/godly-fase-0-batch1-2026-11-22.md bagian "02. Metrik Collective".
# HANYA dari kedua catatan itu — tidak ada fakta tambahan dari tebakan.

---

## 1. IDENTITAS
- Nama situs: Metrik Collective (Metrik Collective Pro)
- URL: https://metrikcollective.example
- JENIS SITUS: Company profile / landing page untuk brand wearable/neural-tech ("Beyond Humanware"). Bukan toko, bukan blog, bukan portofolio, bukan SaaS.
- Tagline/identitas: "Beyond Humanware."
- Tanggal observasi: 22 Nov 2026
- Detail Metrik Collective: https://metrikcollective.example (343.9K impressions, 7.1K outbound; Style: Minimal, Clean, 3D, Big Background Image, Large Type, Long Scrolling; Type: Startup, AI; Vue.js/Nuxt.js, Hostwell, GSAP, Lenis, PWA, Pinia)

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page). Tidak ada login/paywall.
- Halaman utama (ditiru dulu): Homepage — https://metrikcollective.example
- Halaman 2: A¹ Sense — https://metrikcollective.example — dicapai dari tautan hero homepage (pill link "Explore").
- Halaman 3: A¹ Neuro — https://metrikcollective.example — dicapai dari tautan hero homepage (pill link "Explore").
- Halaman 4: B¹ Eye — halaman produk; path persis TIDAK TERVERIFIKASI di homepage. Dicapai dari tautan hero homepage (pill link "Explore").
- Halaman 5: Programs — https://metrikcollective.example — dicapai dari menu atas.
- Halaman 6: Updates — https://metrikcollective.example — dicapai dari menu atas.
- Menu atas (floating pill, light grey, fully rounded, top-centre): asterisk logo di lingkaran grey terpisah, lalu Wearable / Neural / Programs / Updates / Search. Wearable/Neural berupa dropdown (isi dropdown TIDAK tercatat).
- Footer: Privacy Policy dan Terms, keduanya menaut keluar ke Boxdrop Files (URL Boxdrop Files persis TIDAK tercatat).
- Hierarki: homepage halaman primer; A¹ Sense, A¹ Neuro, B¹ Eye halaman produk; Programs dan Updates halaman section; Privacy Policy dan Terms halaman legal eksternal (Boxdrop Files).
- Urutan replikasi: homepage, lalu A¹ Sense, A¹ Neuro, Programs. (B¹ Eye dan Updates belum direplikasi pada pass ini — lihat section 12.)
- Sifat konten: gambar/copy marketing STATIS; tanpa harga live, stok, atau feed di homepage. Tanpa video, audio, peta, 3D, atau embed. Inggris saja; tema terang, tanpa toggle gelap/terang. Tanpa login/paywall.

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: putih/off-white ~#FAFAF7–#FFFFFF (perkiraan)
- Kepala 3D hero: cokelat-hitam gelap ~#241A12–#3A2C1E (perkiraan), memudar lembut ke putih di leher
- Pill navigasi atas: abu muda ~#EDEDE8 (perkiraan)
- Lingkaran logo asterisk: abu ~#E3E3DE (perkiraan)
- Teks utama: hitam ~#111111 (perkiraan)
- Teks sekunder/label: abu ~#6B6B6B (perkiraan)
- Frasa akhir statement: biru muda ~#8FBCE8 (perkiraan)
- Pill outline "Research Insight": border biru ~#5B9BD5 (perkiraan), teks biru
- Section hitam ("Meet Our"): hitam ~#0A0A0A (perkiraan), teks putih
- Tidak ada hex yang dipublikasikan di halaman Metrik Collective maupun halaman live — semua hex di atas adalah perkiraan visual dari deskripsi.

## 4. TIPOGRAFI
- Satu keluarga font: clean grotesque sans (tidak ada nama font yang dipublikasikan — jangan karang nama font; pakai grotesque sans yang mirip).
- Small caps/labels untuk label kecil dan navigasi.
- Hero statement besar dengan BERAT RINGAN (light-weight, teramati).
- Wordmark "Metrik Collective" kecil, huruf kecil (lowercase).
- Radius sudut: BESAR — navigasi floating pill fully rounded, pill links fully rounded, tombol scroll bundar.
- Bayangan: tidak tercatat (pill navigasi floating di atas hero; bayangan tidak dideskripsikan).
- Garis pemisah: tidak tercatat di catatan.

## 5. LAYOUT UMUM
- Full-bleed, satu halaman panjang (long scrolling).
- Header: floating pill di TOP-CENTRE (bukan full-width bar), light grey, fully rounded. Logo asterisk berada di lingkaran grey TERPISAH di kiri pill.
- Hero mengisi viewport: kepala 3D besar mengisi KANAN hero; wordmark + tagline + pill links di BOTTOM-LEFT; tombol scroll bundar kecil di bottom-left.
- Statement section putih di bawah hero; lalu section hitam ("Meet Our" products); lalu footer.
- Scroll memakai Lenis (smooth scroll) + GSAP di situs asli — perilaku scroll halus ini dicatat di section 8.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Header — floating pill nav (fixed, top-centre)
2. Hero — kepala 3D profil + wordmark "Metrik Collective" / "Beyond Humanware." + pill links Explore (A¹ Sense, B¹ Eye, A¹ Neuro) + tombol scroll bundar kecil
3. Statement section (putih) — kalimat "Metrik Collective Pro is the first to engineer AI-driven, general-purpose Computing designed to improve people's life." + pill outline biru "Research Insight"
4. Section hitam — dimulai "Meet Our" products
5. Footer — section bernomor "1.0 Pages" / "2.0 Follow" (Linkline, Chirper), Privacy Policy, Terms, © 2026, "Italy"
Halaman A¹ Sense / A¹ Neuro / Programs: isi section TIDAK tercatat di research maupun Fase 0 — lihat section 12. Yang terverifikasi hanya URL dan nama halamannya.

## 7. PER SECTION
### 7.1 Loader
- TIDAK TERCATAT di research maupun Fase 0 — tidak ada deskripsi loader di catatan. Jangan dikarang; lihat section 12.

### 7.2 Header / navigasi (floating pill, fixed, top-centre, semua halaman)
- Bentuk: satu pill horizontal, light grey, fully rounded, mengambang di top-centre.
- Kiri: logo asterisk di dalam LINGKARAN GREY TERPISAH (di luar/di samping pill utama).
- Isi pill, berurutan: "Wearable" / "Neural" / "Programs" / "Updates" / "Search".
- "Wearable" dan "Neural" berupa DROPDOWN (isi dropdown tidak tercatat).
- "Programs" → https://metrikcollective.example "Updates" → https://metrikcollective.example
- Tidak ada: tombol CTA di header, ikon keranjang/akun, pengalih bahasa, jam live.
- Perilaku header saat scroll: tidak tercatat.

### 7.3 Hero (homepage)
- Gambar: SATU kepala manusia 3D-rendered cokelat-hitam gelap yang sangat besar dalam PROFIL (mata tertutup, memudar lembut ke putih di leher) mengisi KANAN hero. Latar putih/off-white.
- Teks, verbatim, di bottom-left:
  - Wordmark kecil: "Metrik Collective" (lowercase)
  - Di atasnya/di bawahnya: "Beyond Humanware." (dengan titik di akhir)
  - Label + pill links: "Explore:" diikuti pill links "A¹ Sense", "B¹ Eye", "A¹ Neuro"
- Tombol scroll: tombol scroll bundar KECIL di bottom-left ("Scroll to next section").
- Tombol lain: TIDAK ADA di hero — tidak ada tombol CTA lain yang tercatat.
- Tautan hero (terverifikasi): A¹ Sense → https://metrikcollective.example A¹ Neuro → https://metrikcollective.example B¹ Eye → halaman produk (path persis tidak terverifikasi di homepage).

### 7.4 Statement section (putih, di bawah hero)
- Kalimat, verbatim: "Metrik Collective Pro is the first to engineer AI-driven, general-purpose Computing designed to improve people's life."
- Frasa akhir berwarna BIRU MUDA (frasa akhir yang persis — batas awal frasa — tidak tercatat; lihat section 12).
- Animasi: dirender dengan GSAP blur-to-sharp word reveal — kata-kata masih blur di tengah animasi di screenshot; keadaan akhirnya adalah teks normal yang bisa dibaca. JANGAN membekukan kata blur sebagai teks final.
- Pill outline biru: "Research Insight" (teks di dalam pill outline biru).
- Posisi pill "Research Insight" relatif terhadap kalimat: tidak tercatat persis (tercatat setelah kalimat, sebelum section hitam).

### 7.5 Section hitam — "Meet Our" products
- Section hitam yang dimulai dengan "Meet Our" products.
- Isi lengkap setelah "Meet Our" TIDAK tercatat di research maupun Fase 0 (nama produk yang tampil, teks, gambar — tidak tercatat). Jangan dikarang; lihat section 12.

### 7.6 Footer
- Footer di page code: section bernomor "1.0 Pages" / "2.0 Follow" (Linkline, Chirper), Privacy Policy, © 2026, "Italy".
- "1.0 Pages" — daftar halaman di dalamnya TIDAK tercatat.
- "2.0 Follow" — Linkline, Chirper (URL profil tidak tercatat).
- Privacy Policy dan Terms — keduanya menaut keluar ke Boxdrop Files (URL Boxdrop Files tidak tercatat).
- Baris copyright: "© 2026".
- Lokasi: "Italy".
- Teks/kontak lain di footer (email, telepon, alamat): TIDAK tercatat.

### 7.7 Halaman A¹ Sense (https://metrikcollective.example)
- Isi halaman TIDAK tercatat di research maupun Fase 0. Yang terverifikasi: URL dan nama produk "A¹ Sense" (dari pill link hero). Jangan dikarang; lihat section 12.

### 7.8 Halaman A¹ Neuro (https://metrikcollective.example)
- Isi halaman TIDAK tercatat di research maupun Fase 0. Yang terverifikasi: URL dan nama produk "A¹ Neuro" (dari pill link hero). Jangan dikarang; lihat section 12.

### 7.9 Halaman Programs (https://metrikcollective.example)
- Isi halaman TIDAK tercatat di research maupun Fase 0. Yang terverifikasi: URL dan nama halaman "Programs" (dari menu atas). Jangan dikarang; lihat section 12.

## 8. KOMPONEN & INTERAKSI
- Navigasi: menu atas berupa floating pill; "Wearable"/"Neural" berupa dropdown. Dropdown "Wearable" terverifikasi di observasi live batch 19 (23 Nov 2026): klik membuka panel di bawah nav (opsi "A1 Sense", "B1 Eye", dengan "A1 Neuro" / "Neural" di sampingnya), mem-blur halaman di belakangnya, klik ✕ menutupnya; hover "Wearable" tidak menghasilkan dropdown/perubahan terlihat. Isi dan perilaku dropdown "Neural" masih belum teramati.
- Scroll: halaman memakai Lenis-smoothed scroll. Teramati: plain wheel scroll TIDAK menggerakkan halaman pada awalnya; scroll terjadi via kontrol "Scroll to next section" (tombol scroll bundar kecil bottom-left hero). Perilaku scroll persisnya (apakah wheel scroll akhirnya bekerja setelah interaksi pertama) tidak tercatat.
- Animasi teks: statement section memakai GSAP blur-to-sharp word reveal (kata-kata blur lalu menjadi tajam); bersifat SEMENTARA, keadaan akhir teks bisa dibaca.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 11 gerakan. Belum teramati: 4 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Blur-to-sharp reveal (headline statement + wordmark besar "Metrik Collective" di kaki hero) | scroll | Kata "Metrik Collective" dan headline section tampak blur di screenshot lalu menajam seiring scroll — reveal yang terikat scroll, bukan animasi load berwaktu; keadaan akhir teks bisa dibaca, frasa akhir berwarna biru muda | tidak tercatat | Terverifikasi (sumber: riset + observasi live batch 19, 23 Nov 2026) |
| 2 | Section fade/blur-in saat masuk viewport | scroll | Section-section fade/blur-in saat masuk saat scroll ke bawah | tidak tercatat | Terverifikasi (sumber: observasi live batch 19, 23 Nov 2026) |
| 3 | Floating pill nav tetap terlihat saat scroll | scroll | Pill nav (Wearable / Neural / Programs / Updates / Search) tetap terlihat selama scroll ke bawah | tidak tercatat | Terverifikasi (sumber: observasi live batch 19, 23 Nov 2026) |
| 4 | Dropdown "Wearable" | klik | Klik "Wearable" membuka panel dropdown di bawah nav (opsi "A1 Sense", "B1 Eye", dengan "A1 Neuro" / "Neural" di sampingnya) dan mem-blur halaman di belakangnya; klik ✕ menutupnya dan kembali ke section "Meet Our" | tidak tercatat | Terverifikasi (sumber: observasi live batch 19, 23 Nov 2026) |
| 5 | Tanpa preloader — hero langsung tampil saat tiba | load | Tidak ada preloader atau layar kosong yang teramati; hero (foto head-and-shoulders, headline "Beyond Humanware.", tautan "A¹ Sense", "B¹ Eye", "A¹ Neuro", tombol "Scroll to the next section") sudah tampil saat tiba | tidak tercatat | Terverifikasi (sumber: observasi live batch 19, 23 Nov 2026) |
| 6 | Gerakan kontinu (video / marquee / counter / teks berputar) | kontinu | Tidak ada yang teramati: sampel piksel hero 6 detik (5–6 frame) tidak menunjukkan perubahan; tidak ada video, marquee, counter, atau teks berputar yang terlihat — dicatat sebagai "tidak teramati di sesi ini", bukan "tidak ada" | tidak tercatat | Terverifikasi (sumber: observasi live batch 19, 23 Nov 2026) |
| 7 | Hover "Wearable" | hover | Hover "Wearable" tidak menghasilkan dropdown atau perubahan terlihat di screenshot itu | tidak tercatat | Terverifikasi (sumber: observasi live batch 19, 23 Nov 2026) |
| 8 | Lenis-smoothed scroll; plain wheel scroll tidak menggerakkan halaman pada awalnya | scroll | Klaim riset: scroll diperhalus (Lenis); plain wheel scroll TIDAK menggerakkan halaman pada awalnya, scroll terjadi via kontrol "Scroll to next section" | tidak tercatat | TIDAK terverifikasi di observasi (batch 19, 23 Nov 2026: scroll ke bawah bekerja normal mencapai section "At Metrik Collective Pro We make humans better" lalu "Meet Our / Invisible Approach"; kehalusan Lenis tidak terukur) |
| 9 | Tombol scroll bundar "Scroll to next section" | klik | Tombol bundar kecil bottom-left hero menggerakkan halaman ke section berikutnya | tidak tercatat | TIDAK terverifikasi di observasi (batch 19, 23 Nov 2026: tombol terlihat di hero, tetapi kliknya tidak dites) |
| 10 | Parallax / pinned section | scroll | Tidak ada parallax atau section pinned yang teramati dengan jelas | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: parallax dan pinned section |
| 11 | Hover tautan/menu lain; Search; carousel / accordion / modal / tab | hover / klik | Tidak ada hover state tautan/menu lain yang diverifikasi; perilaku Search tidak tercatat; tidak ada carousel, accordion, modal, atau tab yang dites selain menu dropdown | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: efek hover pada tautan/menu lain, perilaku Search, dan carousel/accordion/modal/tab |
- Tombol scroll bundar: menggerakkan halaman ke section berikutnya ("Scroll to next section").
- State komponen: loading state tidak tercatat; empty/no-data state tidak ada di situs ini; error state tidak ada di situs ini; hover state tidak diverifikasi; active/selected state menu tidak tercatat. Filter/sort/search: "Search" ada di menu, tapi perilaku dan hasil pencariannya tidak tercatat. Pagination/load more/infinite scroll: tidak tercatat.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian yang tercatat di situs ini. Satu-satunya alur yang tercatat: navigasi — klik menu/pill link → halaman terkait; klik tombol scroll bundar → section berikutnya; klik Privacy Policy/Terms di footer → keluar ke Boxdrop Files.
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang tercatat saat observasi.

## 10. RESPONSIF
- Ukuran layar observasi TIDAK tercatat di research maupun Fase 0 (tidak ada viewport yang disebutkan). Layout desktop/tablet/mobile BELUM TERVERIFIKASI — jangan ditebak dari deskripsi. Tidak ada menu hamburger yang tercatat.

## 11. YANG TIDAK ADA
- Tidak ada harga live, stok, atau feed di homepage.
- Tidak ada video, audio, peta, 3D interaktif, atau embed di homepage (kepala 3D adalah gambar/render statis, bukan penampil 3D).
- Tidak ada form apa pun yang tercatat di homepage (tidak ada form kontak, kotak pencarian yang terisi, signup newsletter, form login).
- Tidak ada tombol CTA di hero selain pill links Explore dan tombol scroll bundar.
- Tidak ada popup, modal, atau banner persetujuan cookie yang tercatat.
- Tidak ada login/paywall.
- Tidak ada toggle gelap/terang; tema terang saja.
- Tidak ada pengalih bahasa; Inggris saja.
- Tidak ada pagination, "load more", atau infinite scroll yang tercatat.
- Checklist Fase 0 yang tidak ada: empty/no-data state, error state, disabled state, filter/sort/search yang terverifikasi, pagination/load more/infinite scroll — semuanya tidak tercatat/tidak ada di situs ini.

## 12. YANG BELUM PASTI
- Loader: apakah ada layar loading, bentuk dan teksnya — TIDAK tercatat di research maupun Fase 0. Jangan dikarang.
- Isi dropdown "Wearable" dan "Neural": "Wearable" kini terverifikasi sebagian di observasi live batch 19 (23 Nov 2026) — opsi "A1 Sense", "B1 Eye", dengan "A1 Neuro" / "Neural" di sampingnya; panel mem-blur halaman di belakangnya dan ditutup dengan ✕. Isi dan perilaku dropdown "Neural" masih TIDAK tercatat (klik "Neural" belum dites).
- KONFLIK (observasi live batch 19, 23 Nov 2026) — teks statement: batch 19 membaca headline "Metrik Collective Pro is the first to engineer AI-driven, general-purpose Computing designed to enhance everyday life.", sedangkan riset 22 Nov mencatat "...designed to improve people's life." Teks verbatim BELUM dipastikan — jangan ubah teks spesifikasi sebelum verifikasi live ulang.
- KONFLIK (observasi live batch 19, 23 Nov 2026) — wheel scroll: riset mengklaim plain wheel scroll TIDAK menggerakkan halaman pada awalnya; batch 19 scroll ke bawah bekerja normal. Klaim Lenis/wheel-block TIDAK terverifikasi (§8A baris 8).
- KONFLIK (observasi live batch 19, 23 Nov 2026) — hero: riset mendeskripsikan kepala 3D-rendered; batch 19 mendeskripsikannya sebagai foto head-and-shoulders. Perlu verifikasi live apakah foto atau render.
- Path persis halaman B¹ Eye: TIDAK TERVERIFIKASI di homepage. Jangan menebak path (mis. /products/b1-eye) — perlu verifikasi live.
- Batas awal frasa akhir berwarna biru muda pada kalimat statement: tidak tercatat frasa mana persisnya yang biru ("to improve people's life." vs "improve people's life." vs "designed to improve people's life."). Perlu verifikasi live.
- Posisi persis pill "Research Insight" relatif terhadap kalimat statement: tidak tercatat.
- Isi lengkap section hitam "Meet Our" (teks setelah "Meet Our", nama produk, gambar, kartu): TIDAK tercatat.
- Isi halaman A¹ Sense, A¹ Neuro, dan Programs: TIDAK tercatat sama sekali di research maupun Fase 0 — hanya URL dan nama halaman yang terverifikasi. Halaman-halaman ini pada pass ini dibangun sebagai kerangka (header + footer + judul halaman) dengan penanda bahwa isinya belum terverifikasi; JANGAN diisi karangan.
- Halaman Updates (https://metrikcollective.example): isi TIDAK tercatat; belum direplikasi pada pass ini.
- Daftar isi "1.0 Pages" di footer: TIDAK tercatat.
- URL profil Linkline dan Chirper di footer ("2.0 Follow"): TIDAK tercatat.
- URL Boxdrop Files untuk Privacy Policy dan Terms: TIDAK tercatat (hanya diketahui keduanya menaut keluar ke Boxdrop Files).
- Perilaku header saat scroll, styling hover tautan, state aktif menu: TIDAK tercatat.
- Perilaku scroll Lenis yang persis (apakah wheel scroll akhirnya bekerja setelah interaksi pertama): TIDAK tercatat.
- Layout tablet/mobile: BELUM TERVERIFIKASI.
- Foto berhak cipta: kepala 3D hero tidak bisa disalin mentah — replika memakai pengganti paling mirip (siluet/gradien sesuai deskripsi) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Konten dinamis: tidak ada konten dinamis yang tercatat di homepage — semua konten yang tercatat adalah statis.
