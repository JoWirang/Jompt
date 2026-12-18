# SPESIFIKASI REPLIKA — Meridian Studio 17
# URL: https://meridianstudio17.example
# JENIS SITUS: Lain-lain — situs kampanye advokasi/komunitas (self-determination Meridian Studio 17), dengan blog/media dan toko merch
# Tanggal observasi: 22 Nov 2026 (research 15:08–15:18 WIB; Fase 0 19:31–19:34 WIB)
# Catatan: hex yang dipublikasikan the gallery adalah VERBATIM dari halaman detail the gallery;
# semua hex lain adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: landbook-research-2026-11-22.md §10 ("Meridian Studio 17") +
# landbook-fase-0-batch1-2026-11-22.md §10 ("Meridian Studio 17").

---

## 1. IDENTITAS
- Nama situs: Meridian Studio 17
- URL: https://meridianstudio17.example
- JENIS SITUS: Lain-lain — situs kampanye advokasi/komunitas ("Meridian Studio 17's future belongs to Kalvikers"), dengan blog/media dan toko merch. Bukan toko murni, bukan blog murni, bukan company profile — kampanye advokasi dengan feed berita, halaman acara, dan toko merch kecil.
- the gallery: Landing, verified Nov 17, styles Big Type in Footer / Parallax, industry Charity, Sans Serif, type Community, platform a CMS.
- the gallery URL: https://meridianstudio17.example — slug "96638-checking-your-browser" adalah artefak cara entri ditangkap; entrinya sendiri adalah halaman Meridian Studio 17 yang normal.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page). Tidak ada login, paywall, atau langganan.
- Halaman utama (ditiru dulu): Homepage — https://meridianstudio17.example
- Header (href terverifikasi di Fase 0):
  - NEWS → /news/
  - EVENTS → /events/
  - MERCH → /merchandise/
  - TAKE ACTION → /take-action/
  - Juga tombol samping mengambang merah "TAKE ACTION" (fixed di tepi kanan viewport).
- Footer (path persis tidak dicek satu per satu dalam pass Fase 0): ABOUT, CONTACT, ORGANISATIONS, COMMUNITY EVENTS, PRIVACY POLICY; tautan Instagram, Facebook, YouTube (href tidak terverifikasi).
- Halaman yang direplikasi dulu (Fase 0): homepage + News + Take Action + Events.
- Halaman MERCH (/merchandise/): keberadaannya tercatat di nav; isinya (produk, harga) TIDAK tercatat — jangan dikarang (lihat §12).
- Halaman footer (About / Contact / Organisations / Community Events / Privacy Policy): nama tautannya tercatat; isi tiap halaman TIDAK tercatat — jangan dikarang (lihat §12).
- Hierarki: homepage halaman primer; News, Events, Take Action, Merch halaman sekunder; halaman footer halaman tersier.
- Sifat konten: campuran STATIS + DINAMIS — feed berita/acara diperbarui dengan posting bertanggal (item bertanggal Agu–Okt 2026); merch adalah section toko kecil. Video ada lewat item video "Visit Meridian Studio 17" (video still full-bleed di homepage). Tanpa audio/peta/3D. Multi-bahasa: toggle EN / KA (Kalvish) di header. Tema terang (hitam/merah/putih), tanpa toggle gelap/terang.

## 3. PALET WARNA
- Palet yang DIPUBLIKASIKAN the gallery (verbatim dari halaman detail the gallery — BUKAN perkiraan): #82A5C5, #A0999A, #343437, #7C7676, #575354, #6699C6, #A0B9D3, #667B9A, #27354A, #47566F (steel blue, greys, dark navy).
- Warna yang teramati di situs live (PERKIRAAN VISUAL):
  - Latar halaman: putih ~#FFFFFF (perkiraan)
  - Wordmark hero: hitam pekat ~#000000–#111111 (perkiraan)
  - Setengah lingkaran merah (matahari dari bendera Meridian Studio 17): merah ~#D21034 (perkiraan visual — hex merah ini TIDAK dipublikasikan the gallery, jadi perkiraan)
  - Tab "TAKE ACTION" mengambang: merah yang sama ~#D21034 (perkiraan visual)
  - Header: putih ~#FFFFFF (perkiraan), teks nav hitam
  - Teks utama: hitam ~#000000–#343437; teks sekunder: abu ~#7C7676 / #575354 (dari palet the gallery yang dipublikasikan)
  - Aksen biru baja (steel blue) dari palet the gallery: #82A5C5 / #6699C6 / #A0B9D3 — pemakaian persisnya di halaman TIDAK tercatat (lihat §12)
  - Navy gelap dari palet the gallery: #27354A / #47566F / #667B9A — pemakaian persisnya di halaman TIDAK tercatat (lihat §12)

## 4. TIPOGRAFI
- Display: sans condensed, huruf kapital semua, BERAT SANGAT TEBAL/raksasa untuk wordmark hero "Meridian Studio 17" (mengisi viewport). Nama font TIDAK dipublikasikan — jangan karang nama font; pakai condensed sans yang mirip.
- Nav header: monospace (mono), huruf kapital semua — "NEWS / EVENTS / MERCH / TAKE ACTION" + "EN | KA".
- Headline: "Meridian Studio 17's future belongs to Kalvikers" — sans, kalimat normal (bukan kapital semua).
- Body/teks isi: sans (klasifikasi the gallery: Sans Serif).
- Tidak ada nama font yang dipublikasikan — jangan karang nama font.
- Radius sudut: tidak tercatat (lihat §12). Bayangan: tidak tercatat. Garis pemisah: tidak tercatat.

## 5. LAYOUT UMUM
- Halaman dibuka dengan wordmark hero yang mengisi viewport ("Meridian Studio 17" raksasa + setengah lingkaran merah di kanan-atas) — hero ini PERSISTEN, bukan loader: tetap terlihat setelah 12 detik.
- Di bawah hero: header putih STICKY (menempel di atas saat scroll) dengan nav monospace.
- Video still full-bleed bergulir DI BAWAH header sticky (header tetap di atas media saat scroll).
- Tab vertikal merah "TAKE ACTION" FIXED di tepi kanan viewport — tetap terlihat saat scroll.
- the gallery menandai situs ini Parallax; di tampilan live, section media full-bleed dan wordmark raksasa menghasilkan efek scrolling berlapis (layered scrolling), dengan header sticky dan tab merah fixed tetap di atas.
- Lebar maksimum container, padding sisi, jarak antar-section: TIDAK tercatat (lihat §12).

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Hero wordmark — "Meridian Studio 17" + setengah lingkaran merah (kanan-atas), mengisi viewport. BUKAN loader.
2. Header putih sticky — nav monospace NEWS / EVENTS / MERCH / TAKE ACTION + switch bahasa EN | KA.
3. Headline — "Meridian Studio 17's future belongs to Kalvikers" + baris "Join 800,000+ people demanding respect for Meridian Studio 17's right to self-determination."
4. Video still full-bleed — nelayan di atas es laut saat matahari terbenam, ber-caption "VIDEO: VISIT Meridian Studio 17", bergulir di bawah header sticky.
5. "Latest Updates" — lima item berita bertanggal, Agu–Okt 2026.
6. CTA — "Stand with Meridian Studio 17. Get involved today. TAKE ACTION".
7. Newsletter signup — "Get notified about events and news…", field name / email / dropdown negara tempat tinggal, tombol "JOIN THE MOVEMENT".
8. Footer — "SITE AND BRAND IDENTITY BY NORTHFOLD/STUDIO" + About / Contact / Organisations / Community Events / Privacy Policy + Instagram, Facebook, YouTube.
- Tab "TAKE ACTION" merah vertikal fixed di tepi kanan viewport — elemen tetap di semua posisi scroll (bukan section dalam urutan).
Halaman News (/news/), Events (/events/), Take Action (/take-action/): urutan section di dalam tiap halaman TIDAK tercatat (lihat §12) — hanya keberadaan dan URL-nya yang terverifikasi.
Halaman Merch (/merchandise/): isi TIDAK tercatat (lihat §12).

## 7. PER SECTION
### 7.1 Hero wordmark (bukan loader)
- Satu layar penuh (mengisi viewport) saat halaman dibuka.
- Teks: "Meridian Studio 17" — huruf kapital semua, sans condensed hitam raksasa.
- Setengah lingkaran merah (matahari dari bendera Meridian Studio 17) di kanan-atas.
- Tetap terlihat setelah 12 detik — ini hero PERSISTEN, BUKAN loader. TIDAK ADA layar loading yang teramati.
- TIDAK ADA teks lain, tombol, atau elemen lain yang tercatat di hero ini.

### 7.2 Header (sticky, putih, di bawah hero)
- Latar putih, sticky (menempel di atas saat scroll).
- Menu, berurutan, monospace, kapital semua: "NEWS" / "EVENTS" / "MERCH" / "TAKE ACTION".
- Href terverifikasi: NEWS → /news/; EVENTS → /events/; MERCH → /merchandise/; TAKE ACTION → /take-action/.
- Switch bahasa: "EN | KA" (KA = Kalvish) di header.
- Logo di header: TIDAK tercatat (lihat §12) — jangan dikarang.
- Elemen lain di header (tombol CTA, pencarian, ikon): TIDAK tercatat (lihat §12).

### 7.3 Headline
- Headline, verbatim: "Meridian Studio 17's future belongs to Kalvikers"
- Baris di bawahnya, verbatim: "Join 800,000+ people demanding respect for Meridian Studio 17's right to self-determination."
- Posisi: di bawah header sticky, di atas video still full-bleed.
- Tombol di section ini: TIDAK tercatat.

### 7.4 Video still full-bleed
- Gambar/video still full-bleed: nelayan di atas es laut saat matahari terbenam.
- Caption, verbatim: "VIDEO: VISIT Meridian Studio 17"
- Bergulir DI BAWAH header sticky (header tetap di atas saat media lewat).
- Apakah video bisa diputar (ada tombol play) atau hanya still: TIDAK tercatat (lihat §12).

### 7.5 Latest Updates
- Judul section, verbatim: "Latest Updates"
- Lima item berita bertanggal, Agu–Okt 2026.
- SATU item yang judul + tanggalnya tercatat verbatim: "The agreement between Meridian Studio 17, Nordmark and Westland has been signed in Harbor City." — Sep 23, 2026.
- EMPAT item lainnya: judul dan tanggalnya TIDAK tercatat dalam observasi — JANGAN dikarang (lihat §12).
- Pola item (gambar, author, ringkasan, kategori): TIDAK tercatat (lihat §12).

### 7.6 CTA — Take Action
- Teks, verbatim: "Stand with Meridian Studio 17. Get involved today. TAKE ACTION"
- "TAKE ACTION" di sini adalah ajakan/tombol menuju halaman /take-action/ (sesuai nav).
- Teks lain di section ini: TIDAK tercatat.

### 7.7 Newsletter signup
- Teks, verbatim: "Get notified about events and news…"
- Field, berurutan: name (nama) / email / dropdown negara tempat tinggal (country of residence).
- Tombol, verbatim: "JOIN THE MOVEMENT"
- Placeholder tiap field, label persis, pesan wajib/error: TIDAK tercatat (lihat §12).
- TIDAK ADA teks lain yang tercatat di section ini.

### 7.8 Footer
- Kredit, verbatim: "SITE AND BRAND IDENTITY BY NORTHFOLD/STUDIO"
- Tautan footer, berurutan (nama tercatat; path persis TIDAK diverifikasi satu per satu di Fase 0): About / Contact / Organisations / Community Events / Privacy Policy.
- Tautan sosial: Instagram, Facebook, YouTube (href TIDAK terverifikasi).
- Baris copyright, alamat, email, telepon: TIDAK tercatat (lihat §12).
- Tautan footer tampil dalam huruf kapital semua atau tidak: TIDAK tercatat secara eksplisit — nama tercatat sebagai "ABOUT, CONTACT, ORGANISATIONS, COMMUNITY EVENTS, PRIVACY POLICY" di Fase 0.

### 7.9 Tab "TAKE ACTION" mengambang (elemen tetap)
- Tab vertikal merah, FIXED di tepi kanan viewport — tetap terlihat di semua posisi scroll.
- Teks, verbatim: "TAKE ACTION"
- Mengarah ke /take-action/ (sesuai nav header).
- Model interaksi: fixed — BUKAN popup, BUKAN bagian dari header.

## 8. KOMPONEN & INTERAKSI
- Header: STICKY — menempel di atas saat scroll; video still dan konten bergulir di bawahnya.
- Tab "TAKE ACTION": FIXED di tepi kanan viewport — tetap di tempat saat scroll.
- Hero wordmark: PERSISTEN — bukan loader, tidak hilang setelah 12 detik; tidak ada animasi loader yang teramati.
- Efek parallax/layered scrolling: section media full-bleed dan wordmark raksasa menghasilkan efek berlapis saat scroll (ditandai the gallery sebagai Parallax); mekanisme persisnya (scroll-pinned vs parallax biasa) TIDAK tercatat.
- Feed berita: daftar lima item bertanggal (statis saat observasi; feed diperbarui dari waktu ke waktu — konten dinamis, snapshot saat observasi: Agu–Okt 2026).
- Form newsletter: field name / email / dropdown negara — perilaku submit, validasi, pesan sukses/error TIDAK tercatat (form tidak dikirim saat observasi).
- Switch bahasa EN | KA: keberadaannya tercatat; perilaku saat diklik (apakah konten berubah ke Kalvish) TIDAK tercatat (lihat §12).
- Animasi lain (reveal saat scroll, hover, counter): TIDAK tercatat.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 7 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Video hero autoplay kontinu (muted) | kontinu | Video hero Arktik main terus-menerus; sampling piksel ~5,8 detik menunjukkan adegan berubah total (gletser/es dari udara → burung di atas air berkabut → pria berkerudung → aurora borealis); interval pergantian adegan persis tidak tercatat. Membantah klaim lama "video still" | tidak tercatat | Terverifikasi (sumber: observasi live batch 15, 23 Nov 2026) |
| 2 | Tidak ada preloader / indikator progres | load | Tidak ada preloader atau indikator progres; screenshot pertama putih kosong, lalu hero muncul sebagai halaman putih dengan headline, subline, dan setengah lingkaran merah di logo; durasi load tidak tercatat | tidak tercatat | Terverifikasi (sumber: observasi live batch 15, 23 Nov 2026) |
| 3 | Tab "TAKE ACTION" fixed | scroll | Tab merah vertikal tetap fixed di tepi kanan viewport selama scroll | tidak tercatat | Terverifikasi (sumber: riset + Fase 0 + observasi live batch 15, 23 Nov 2026) |
| 4 | Header sticky | scroll | Header putih menempel di atas saat scroll; video dan konten bergulir di bawahnya | tidak tercatat | Terverifikasi (sumber: riset) |
| 5 | Hero wordmark persisten | load | Wordmark raksasa "Meridian Studio 17" tetap terlihat setelah 12 detik; bukan loader, tidak hilang; tidak ada animasi loader yang teramati | tidak tercatat | Terverifikasi (sumber: riset) |
| 6 | Form newsletter | klik | Field name / email / dropdown negara; perilaku submit, validasi, pesan sukses/error tidak tercatat (form tidak dikirim saat observasi) | tidak tercatat | Terverifikasi (sumber: riset) |
| 7 | Scroll melewati video ke "Latest Updates" | scroll | Scroll bergerak melewati video ke "Latest Updates" (headline bertanggal SEP 23, 2026; OCT 9, 2026; SEP 19, 2026, dst.) | tidak tercatat | Terverifikasi (sumber: observasi live batch 15, 23 Nov 2026) |
| 8 | Efek parallax / layered scrolling | scroll | Tidak ada parallax yang tertangkap jelas; section tampak sudah tertata; mekanisme persisnya tidak tercatat | tidak tercatat | TIDAK terverifikasi di observasi (batch 15, 23 Nov 2026: tidak ada parallax, fade-in, atau section pinned yang tertangkap jelas) |
| 9 | Reveal saat scroll (fade-in) | scroll | Tidak ada fade-in yang tertangkap jelas; section tampak sudah tertata saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (batch 15, 23 Nov 2026) |
| 10 | Hover headline "Democracy and self-determination must underpin the Meridian Studio 17 agreement" | hover | Hover diuji dan tidak menghasilkan perubahan terlihat di screenshot | tidak tercatat | TIDAK terverifikasi di observasi (batch 15, 23 Nov 2026: hover diuji, tanpa perubahan terlihat) |
| 11 | Klik "VIDEO: VISIT Meridian Studio 17" | klik | Klik diuji: tidak menghasilkan modal terlihat dan tidak ada navigasi di sesi ini | tidak tercatat | TIDAK terverifikasi di observasi (batch 15, 23 Nov 2026) |
| 12 | Switch bahasa EN \| KA | klik | Switch bahasa ada di header; perilaku saat diklik (apakah konten berubah ke Kalvish) tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik switch EN/KA dan catat perubahan konten |
| 13 | Marquee / counter / teks berputar | kontinu | Tidak ada marquee, counter, atau teks berputar yang teramati di sesi ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati apakah ada marquee, counter, atau teks berputar |

- State komponen (kosong/loading/error/hover/aktif/nonaktif): TIDAK tercatat.
- Filter/sort/pencarian, pagination, "load more", infinite scroll, accordion, carousel: TIDAK tercatat — jangan ditambah.
## 9. ALUR (jika ada)
- Navigasi: klik menu header → halaman News / Events / Merchandise / Take Action; klik tab merah fixed → /take-action/; klik tautan footer → halaman About / Contact / Organisations / Community Events / Privacy Policy (path tidak diverifikasi).
- Newsletter: isi name → email → pilih negara tempat tinggal dari dropdown → klik "JOIN THE MOVEMENT". Hasil submit TIDAK tercatat (form tidak dikirim saat observasi).
- Tidak ada alur keranjang/checkout/pencarian yang tercatat. Tidak ada transaksi yang diselesaikan saat observasi.

## 10. RESPONSIF
- Ukuran viewport observasi: TIDAK tercatat secara eksplisit di research/Fase 0 (research dilakukan di browser Environment 2; ukuran layar tidak dicatat).
- Layout desktop/tablet/mobile: BELUM TERVERIFIKASI satu per satu — jangan ditebak dari ukuran lain. Tidak ada menu hamburger yang tercatat di observasi; apakah muncul di mobile BELUM TERVERIFIKASI.

## 11. YANG TIDAK ADA
- TIDAK ADA loader/preloader yang teramati — hero wordmark "Meridian Studio 17" tetap terlihat setelah 12 detik; jangan membangun layar loading.
- TIDAK ADA pricing/harga jual (charity/advocacy) — MERCH ada di nav tapi harga produknya TIDAK tercatat; jangan mengarang harga.
- TIDAK ADA toggle gelap/terang (tema terang hitam/merah/putih).
- TIDAK ADA audio, peta, atau 3D.
- TIDAK ADA popup, modal, atau banner persetujuan cookie yang tercatat.
- TIDAK ADA tombol CTA lain yang tercatat selain "TAKE ACTION" (nav + tab fixed + section CTA) dan "JOIN THE MOVEMENT" (newsletter).
- TIDAK ADA login/akun, keranjang, atau checkout yang tercatat.
- TIDAK ADA filter/sort/pencarian, pagination, "load more", atau infinite scroll yang tercatat.
- Checklist Fase 0 yang tidak ada: empty/no-data state, error state, disabled state — semuanya tidak tercatat di situs ini.

## 12. YANG BELUM PASTI
- Judul + tanggal EMPAT dari lima item "Latest Updates" — hanya satu item yang tercatat verbatim ("The agreement between Meridian Studio 17, Nordmark and Westland has been signed in Harbor City." — Sep 23, 2026). JANGAN dikarang.
- Isi halaman News (/news/), Events (/events/), Take Action (/take-action/): urutan section dan teks di dalamnya TIDAK tercatat — hanya keberadaan + URL yang terverifikasi. Halaman-halaman ini di replika dibangun minimal (header/footer + judul halaman + item yang tercatat) dan ditandai sebagai batasan.
- Isi halaman Merch (/merchandise/): produk, harga, gambar TIDAK tercatat — halaman Merch TIDAK dibangun di replika ini (hanya dicatat keberadaannya di nav); jangan dikarang.
- Isi halaman footer (About / Contact / Organisations / Community Events / Privacy Policy): TIDAK tercatat — tidak dibangun di replika ini.
- Logo header: TIDAK tercatat — jangan dikarang.
- Placeholder/label persis field newsletter, pesan validasi/sukses/error: TIDAK tercatat.
- Perilaku switch bahasa EN | KA saat diklik: TIDAK tercatat.
- Apakah item video "VIDEO: VISIT Meridian Studio 17" bisa diputar atau hanya still: TIDAK tercatat.
- Pola kartu berita (gambar, author, ringkasan, kategori): TIDAK tercatat.
- Pemakaian persis warna palet the gallery di halaman (di mana #82A5C5, #6699C6, #27354A, dst. dipakai): TIDAK tercatat — palet dipakai verbatim sebagai daftar, bukan sebagai pemetaan posisi.
- Radius sudut, bayangan, garis pemisah, lebar maksimum container, padding sisi, jarak antar-section: TIDAK tercatat.
- Href persis tautan footer dan tautan sosial (Instagram, Facebook, YouTube): TIDAK terverifikasi — di replika memakai "#" dan dicatat sebagai batasan.
- Layout tablet/mobile: BELUM TERVERIFIKASI.
- Perilaku animasi persis (apakah parallax scroll-pinned atau biasa; reveal saat scroll; hover): TIDAK tercatat.
- REVISI 23 Nov 2026 (observasi live batch 15): klaim lama "video still full-bleed" DIBANTAH — video hero adalah video autoplay kontinu (muted) yang terus berganti adegan (gletser → burung → pria berkerudung → aurora); interval pergantian adegan dan durasi load tidak tercatat. Catatan §7.4 bahwa sifat video "TIDAK tercatat" sudah kedaluwarsa oleh observasi ini.
- REVISI 23 Nov 2026: klaim efek parallax / layered scrolling dan reveal/fade-in saat scroll TIDAK terverifikasi di observasi batch 15 (tidak ada parallax, fade-in, atau section pinned yang tertangkap jelas; section tampak sudah tertata). Tag the gallery "Parallax" tetap tercatat sebagai tag, bukan perilaku teramati.
- REVISI 23 Nov 2026: hover headline "Democracy and self-determination must underpin the Meridian Studio 17 agreement" diuji dan tidak menghasilkan perubahan terlihat; klik "VIDEO: VISIT Meridian Studio 17" diuji dan tidak menghasilkan modal terlihat maupun navigasi di sesi ini.
- REVISI 23 Nov 2026: persistensi wordmark hero selama 12 detik TIDAK dikonfirmasi ulang di batch 15 (screenshot pertama putih kosong, lalu hero muncul); klaim ini tetap bersandar pada riset 22 Nov.
- Konten dinamis: feed berita/acara adalah snapshot saat observasi (Agu–Okt 2026), bukan live.
- Foto/video berhak cipta: video still (nelayan di atas es laut saat matahari terbenam) tidak bisa disalin mentah — replika memakai pengganti paling mirip (gradien matahari terbenam + siluet) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Halaman di balik login/paywall: tidak ada — tidak ada halaman seperti itu di situs ini.
