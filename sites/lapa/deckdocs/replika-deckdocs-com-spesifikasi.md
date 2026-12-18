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
