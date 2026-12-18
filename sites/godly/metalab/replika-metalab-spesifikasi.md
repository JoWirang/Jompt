# SPESIFIKASI REPLIKA — Folio System Co (foliosystemco.example)
# URL: https://foliosystemco.example
# JENIS SITUS: Portfolio / company profile (agensi desain / product design studio)
# Tanggal observasi: Fase 1 (the researcher): 22 Nov 2026 (text/DOM fetch live site + sumber pihak ketiga).
# Fase 0: 22 Nov 2026, 21:20–21:44 WIB (browser, gallery-fase-0-batch2-2026-11-22.md)
# Catatan: TIDAK ADA nilai hex atau nama font yang dipublikasikan Folio System Co — warna dan
# tipografi di bawah ini dideskripsikan, bukan nilai stylesheet. Hex yang tercantum adalah
# PERKIRAAN VISUAL dan ditandai sebagai perkiraan di tiap tempat muncul. Nilai yang
# berasal dari analisis/review pihak ketiga ditandai "third-party reported" di tiap tempat muncul.
# Sumber: ~/workspace/handoff-the researcher-98-sites/gallery/15-metalab/prompt.md (catatan Fase 1 the researcher)
# dan ~/workspace/replika-website-the researcher/gallery-fase-0-batch2-2026-11-22.md (Fase 0).
# KONFLIK SUMBER: teks hero, tema homepage, dan ada/tidaknya subhead BERBEDA antara
# catatan the researcher dan Fase 0 — lihat section 12. Build mengikuti FASE 0 (observasi browser
# live, paling baru), sesuai aturan proyek.
# PENTING: rekomendasi "perbaikan" di audit format lama the researcher (tambah CTA "See the work" /
# "Start a project", tambah outcome line "475+ products shipped, 24 unicorns", tambah
# featured project preview, tambah services section) adalah REKOMENDASI AUDIT, bukan isi
# situs asli — aturan the editor melarang menambah elemen, jadi TIDAK dibangun. Penyimpangan
# sadar dari generation prompt the researcher ini dicatat di laporan verifikasi.

---

## 1. IDENTITAS
- Nama situs: Folio System Co (Folio System Co, Ltd.)
- URL: https://foliosystemco.example
- JENIS SITUS: Portfolio / company profile — agensi desain / product design studio. Didirikan 2006, Harbour City, Westmark, Northmere; bagian dari Smallco (per catatan the researcher, dari sumber pihak ketiga).
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (the researcher): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:44 WIB.
- Sumber observasi: catatan Fase 1 the researcher ditulis dari text/DOM fetch live site (fetch hanya mengembalikan 4 baris: judul + hero) ditambah review independen 1 Nov 2026, case study a design gallery Folio System Co sendiri, dan review agensi 2026 — semuanya ditandai sebagai third-party reported; Fase 0 dari pembukaan live site di browser (homepage, halaman Work, case study).

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), dengan overlay Menu minimal. Bukan satu halaman.
- Halaman terlihat (Fase 0): / (home), /work dan case study (Dreamfield, Hoodvest, Chatterly, Paveway, Weaveo).
  - Homepage: https://foliosystemco.example
  - Indeks Work: https://foliosystemco.example
  - Case study: Dreamfield, Hoodvest, Chatterly, Paveway, Weaveo (URL tiap case TIDAK tercatat — lihat section 12).
- Nav: overlay Menu minimal — label item menu TIDAK tercatat di kedua sumber (lihat section 12).
- Halaman login/paywall: tidak ada yang teramati; tidak ada login/paywall.
- Urutan replikasi (per Fase 0): homepage, indeks Work, satu case study. Pada pass ini yang dibangun: homepage (Folio System Co/index.html), indeks Work (Folio System Co/work.html), satu case study Dreamfield (Folio System Co/dreamfield.html). Case study Hoodvest, Chatterly, Paveway, Weaveo tidak dibangun pada pass ini (isi tidak tercatat — lihat section 12).
- Sifat konten: portfolio STATIS dengan animasi/video berat dan jam live untuk banyak zona waktu (lihat section 7.5/8). Homepage TERANG, halaman Work GELAP, dengan toggle tema EKSPLISIT ("Turn on light theme" / "Turn on dark theme"). Bahasa: Inggris saja seperti teramati — tidak ada pemilih bahasa. Tidak ada video yang teramati diputar di homepage; "animasi/video berat" dilaporkan Fase 0 sebagai sifat situs secara umum, tanpa rincian per halaman.

## 3. PALET WARNA (perkiraan visual — BUKAN nilai stylesheet; tidak ada hex yang dipublikasikan Folio System Co)
- Homepage: latar TERANG (putih / near-white, perkiraan visual #ffffff), teks near-black (perkiraan visual #0a0a0a).
- Halaman Work: latar GELAP (near-black, perkiraan visual #0a0a0a), teks putih (perkiraan visual #ffffff).
- Opening view: dideskripsikan pihak ketiga (review independen 1 Nov 2026, third-party reported) sebagai "near-empty black canvas" dengan white type — KONFLIK dengan Fase 0 yang mengamati homepage terang; lihat section 12.
- Client names: compact pills (third-party reported — review independen 1 Nov 2026; tidak terverifikasi live).
- Aksen warna: tidak ada warna aksen yang tercatat di kedua sumber. Jangan tambah aksen.
- Tidak ada gradien yang tercatat. Garis pemisah / hairline: tidak tercatat rinci.

## 4. TIPOGRAFI
- Satu suara serif oversized untuk statement hero — "thin strokes and generous line spacing" (third-party reported — review independen 1 Nov 2026), kontras dengan "small utilitarian labels" sans-serif.
- Nama keluarga serif TIDAK dipublikasikan — jangan karang nama font. Replika memakai serif sistem (Georgia / 'Times New Roman') sebagai pengganti netral; ini pengganti, bukan nama font asli.
- Berat font: thin/light untuk serif statement (teramati/dilaporkan sebagai thin strokes) — jangan dibuat extra-bold. Label kecil: utilitarian sans, kecil.
- Ukuran relatif: headline sangat besar (oversized — per generation prompt the researcher, kira-kira 20–30% lebar viewport per baris; angka itu dari prompt lama the researcher, bukan pengukuran — perlakukan sebagai pendekatan).
- Alignment: statement di kiri (third-party reported: "a large statement at the left"); wordmark kecil di tengah atas (third-party reported: "a small centred wordmark").
- Radius sudut: tidak tercatat. Bayangan: tidak tercatat.

## 5. LAYOUT UMUM
- Extreme restraint: hampir tidak ada apa-apa di layar pertama kecuali statement dan nama klien (third-party reported). Filosofi studio: "let the work do the talking".
- Homepage terang; halaman Work gelap. Toggle tema eksplisit tersedia.
- Footer TANPA kolom konvensional — hanya strip bawah + jam zona waktu (lihat section 7.5).
- Tidak ada kolom pencarian, keranjang, atau elemen e-commerce.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Header — wordmark kecil di tengah atas; tombol Menu (overlay minimal); toggle tema
2. Hero — statement serif oversized + label "0 -> 1", "EST 2006", "WM, NM" + client-name pills (third-party reported)
3. Footer strip — Folio System Co / Make / Interfaces / "Gallery Site of the Day" / "Web Prize of the Day" + jam zona waktu live

Indeks Work (atas ke bawah):
1. Header (sama; tema gelap)
2. Heading indeks — "Selected work from the past 20 years."
3. Daftar case — Dreamfield, Hoodvest, Chatterly, Paveway, Weaveo
4. Footer strip + jam zona waktu (sama seperti homepage)

Case study Dreamfield (atas ke bawah):
1. Header (sama)
2. Judul case — "Dreamfield"
3. Deskripsi — "Crafting the original interface for the world's leading prompt-to-image AI service."
4. Tag jenis pekerjaan — Product Design, Product Strategy
5. Visual case (stand-in; gunakan mockup atau gambar generated sebagai pengganti foto
6. Footer strip + jam zona waktu (sama seperti homepage)

## 7. PER SECTION
### 7.1 Header / navigasi
- Wordmark kecil "Folio System Co" di tengah atas (third-party reported — review independen 1 Nov 2026: "a small centred wordmark").
- Tombol "Menu" membuka overlay Menu minimal (Fase 0). Isi overlay TIDAK tercatat — lihat section 12. Di replika, overlay hanya menautkan halaman yang terverifikasi ada: Home (/), Work (/work), Dreamfield (case study); tautan ke halaman lain TIDAK dibuat.
- Toggle tema eksplisit dengan label persis (Fase 0): "Turn on light theme" / "Turn on dark theme". Di homepage terang tombol berbunyi "Turn on dark theme"; di halaman Work gelap tombol berbunyi "Turn on light theme". Toggle berfungsi dan mengganti tema halaman.
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat — lihat section 12.
- Tidak ada: kolom pencarian, ikon keranjang/akun, pengalih bahasa, tombol CTA di header.

### 7.2 Hero (homepage)
- Statement serif oversized, dua baris (verbatim, mengikuti Fase 0 — observasi browser live):
  - "We Make Interfaces"
  - "Interfaces That Matter"
- Label kecil di area hero (verbatim, Fase 0): "0 -> 1", "EST 2006", "WM, NM".
- TANPA kalimat subhead terpisah (Fase 0, eksplisit).
- KONFLIK: catatan the researcher (text fetch live 22 Nov 2026) mengembalikan hero "We make interfaces" (sentence case) dengan subhead "Since 2006, we've helped the most innovative startups and reputable brands design, build, and ship products worth talking about." — build mengikuti Fase 0; versi the researcher dicatat di section 12 dan TIDAK dibangun sebagai subhead.
- TIDAK ADA tombol di hero — tidak ada "See the work" / "Start a project" (itu rekomendasi audit format lama the researcher, bukan situs asli).
- Client-name pills di bawah headline (third-party reported — review independen 1 Nov 2026; TIDAK terverifikasi live): Chatterly, Rydr, Dreamfield, Coinhaus, Searchly, Rivermart, TALKS, Calmspace. Di replika ditampilkan sebagai pills kecil; statusnya dicatat sebagai third-party reported di laporan verifikasi.
- TIDAK ADA outcome line "475+ products shipped, 24 unicorns" di hero (itu klaim Folio System Co yang dilaporkan pihak ketiga + rekomendasi audit the researcher — bukan teks hero yang teramati; tidak dibangun).
- TIDAK ADA featured project preview di homepage (rekomendasi audit the researcher, bukan situs asli; tidak dibangun).
- Foto/gambar hero: tidak ada foto hero yang tercatat — hero hanya tipografi. Jangan tambah gambar hero.

### 7.3 Indeks Work (/work)
- Tema GELAP (Fase 0).
- Heading (verbatim, Fase 0): "Selected work from the past 20 years."
- Daftar case (Fase 0):
  - "Dreamfield" — "Crafting the original interface for the world's leading prompt-to-image AI service." — tag: Product Design, Product Strategy.
  - "Hoodvest" — "Designing a world-class onboarding experience for the world's most disruptive brokerage." — tag jenis pekerjaan TIDAK tercatat.
  - "Chatterly" — case study ada; deskripsi TIDAK tercatat.
  - "Paveway" — case study ada; deskripsi TIDAK tercatat.
  - "Weaveo" — case study ada; deskripsi TIDAK tercatat.
- Filter work by stage/industry dan constellation grid: DILAPORKAN pihak ketiga (case study a design gallery Folio System Co sendiri + review; third-party reported), TIDAK terverifikasi live di Fase 0 — tidak dibangun sebagai filter yang berfungsi; daftar case ditampilkan sebagai daftar. Lihat section 12.
- Urutan case di indeks selain Dreamfield pertama dan Hoodvest kedua TIDAK tercatat rinci — urutan di replika mengikuti urutan penyebutan Fase 0 (Dreamfield, Hoodvest, Chatterly, Paveway, Weaveo).

### 7.4 Case study Dreamfield
- Judul (verbatim): "Dreamfield"
- Deskripsi (verbatim, Fase 0): "Crafting the original interface for the world's leading prompt-to-image AI service."
- Tag (verbatim, Fase 0): "Product Design", "Product Strategy".
- Isi case study selebihnya (gambar, hasil, teks tambahan) TIDAK tercatat di kedua sumber — lihat section 12. Di replika hanya judul + deskripsi + tag + satu visual stand-in (gradien) yang dibangun; tidak ada teks case tambahan yang dikarang.
- Tema halaman case: TIDAK tercatat (hanya homepage terang dan Work gelap yang tercatat). Replika memakai tema terang (default situs) dengan toggle yang berfungsi; dicatat di section 12.

### 7.5 Footer (semua halaman)
- TANPA kolom footer konvensional (Fase 0).
- Strip bawah (verbatim, Fase 0, urutan seperti tercantum): "Folio System Co" / "Make" / "Interfaces" / "Gallery Site of the Day" / "Web Prize of the Day".
- Jam zona waktu live (Fase 0, KOREKSI observasi live 23 Nov 2026 batch 3 — lihat section 12): hanya 10 jam berbeda, kode zona (verbatim, urutan seperti teramati live 23 Nov 2026): YYZ, LDN, CDG, TST, YYJ, NYC, SFO, FRA, SYD, CPT. Daftar 26 kode dari Fase 0 (YYZ, LDN, CDG, TPE, KUL, BKK, SYD, AKL, MUM, IST, JNB, CAI, LHR, LIS, YVR, SFO, LAX, DEN, CHI, NYC, MIA, MEX, BOG, SAO, RIO, BSB) DIBANTAH live — 20 kode itu tidak teramati. Di replika jam-jam ini berjalan live (JS, waktu lokal tiap zona) — nilai jamnya adalah waktu saat ini, bukan snapshot.
- TIDAK ADA testimonial di homepage (Fase 0).
- Baris copyright / alamat / email / telepon / tautan sosial di footer TIDAK tercatat di kedua sumber — tidak dibangun. Lihat section 12.
- Tautan footer ke halaman lain (work, services, AI, about, contact) TIDAK tercatat — tidak dibangun, kecuali tautan yang sudah ada di strip/header.

## 8. KOMPONEN & INTERAKSI
- Toggle tema eksplisit: label "Turn on light theme" / "Turn on dark theme" (verbatim, Fase 0); berfungsi mengganti tema terang/gelap halaman dan labelnya ikut berubah.
- Overlay Menu minimal: tombol "Menu" membuka overlay; isi overlay TIDAK tercatat (lihat section 12); di replika hanya tautan terverifikasi (Home, Work, Dreamfield).
- Jam zona waktu live: 10 kode zona (lihat 7.5); jam berjalan dan diperbarui tiap detik (JS). Pemetaan kode zona ke zona waktu IANA di replika adalah pemetaan standar (mis. YYZ = Toronto, NYC = New York, LDN = London) — kode yang tampil adalah kode verbatim dari observasi live 23 Nov 2026. Jumlah 26 kode dari Fase 0 DIBANTAH live 23 Nov 2026 (lihat section 12).
- Client-name pills: pills kecil berisi nama klien (third-party reported; lihat 7.2). Perilaku hover/klik TIDAK tercatat — ditampilkan statis.
- Constellation work grid ("each project becomes its own square star (or pixel) on a map", "Frames", "Constellations", "Editorial layers"): DILAPORKAN oleh case study a design gallery Folio System Co sendiri (third-party reported), TIDAK terverifikasi live — TIDAK dibangun sebagai grid interaktif; daftar case ditampilkan sebagai daftar statis. Interaksi hover/drag TIDAK terverifikasi — jangan dibangun.
- Animasi: statement serif "fades in line by line on load" (per generation prompt lama the researcher — BUKAN observasi; jangan jadikan klaim terverifikasi). Efek animasi/video berat dilaporkan Fase 0 sebagai sifat umum situs tanpa rincian — animasi spesifik TIDAK dibangun kecuali jam live dan toggle tema.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 6 gerakan. Belum teramati: 4 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Jam zona waktu live (header ticker) | waktu (auto saat load, kontinu) | Jam header menukar kode kota + waktu, satu per satu, dalam urutan 10 kota: YYZ, LDN, CDG, TST, YYJ, NYC, SFO, FRA, SYD, CPT (semua cocok 22:41 UTC saat observasi); daftar DOM scroll vertikal (item bergerak ke atas dan keluar) | tidak tercatat (interval persis tidak diukur; berubah antar observasi yang berselang beberapa detik) | Terverifikasi — observasi live 23 Nov 2026 |
| 2 | Toggle tema eksplisit | klik | Toggle berlabel "Turn on light theme" / "Turn on dark theme" mengganti tema terang/gelap dan labelnya ikut berubah | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 3 | Hero intro — strip sempit ke hero penuh | load | Frame pertama hanya menampilkan strip gambar vertikal sempit di tengah layar; lalu hero penuh muncul (gradient aurora gelap, bentuk 3D chrome, headline serif "We make interfaces") | <~6 detik ke hero penuh; easing tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 (strip bisa jadi intro reveal atau slow image load — tidak terkonfirmasi yang mana) |
| 4 | Scroll-driven hero zoom | scroll | Hero tetap pinned; bentuk 3D chrome membesar ke arah viewer dan headline bergeser ke bawah seiring scroll | scroll-linked (tanpa durasi tetap); easing tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 (tidak pernah mencapai akhir dalam ~22 layar scroll) |
| 5 | Client hover preview | hover pada pill klien (Hoodvest, Strideline, dll.) | Background fullscreen crossfade ke gambar blur klien itu; nama klien serif besar muncul di kanan; teks deskripsi muncul di tengah atas; gambar preview (mis. mock phone Strideline) muncul kiri bawah; berbalik saat hover-out (background kembali ke bentuk chrome) | muncul dalam ~1 detik setelah hover; easing tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 6 | Menu overlay | klik "Menu" | Overlay putih fullscreen; link nav kiri muncul; kolom kanan 5 kartu berita slide in dari kanan (terpotong di tepi kanan pada shot pertama setelah klik, sepenuhnya terlihat ~1–2 detik kemudian, bertangga); tengah menampilkan gambar chrome dalam persegi membulat; tombol berubah Menu → "Close ×"; berbalik saat Close (kembali ke hero, scroll reset ke atas) | ~1–2 detik sampai kartu settle; easing tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 7 | Statement serif fade-in baris demi baris saat load | load | Statement serif memudar masuk baris demi baris saat load | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan the researcher / generation prompt lama — klaim, bukan fakta; observasi live 23 Nov 2026 menemukan intro strip, bukan fade-in baris demi baris) |
| 8 | Bintang constellation drift pelan + terang saat hover | mouse | Bintang (kotak proyek) di grid constellation bergerak pelan dan lebih terang saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan the researcher / generation prompt lama — klaim, bukan fakta; observasi live 23 Nov 2026: homepage pada dasarnya satu hero, tidak ada grid constellation yang terlihat) |
| 9 | Frames reveal bukaan ke detail proyek | klik | Frame (outline tipis) membuka tampilan detail proyek | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan the researcher / generation prompt lama — klaim, bukan fakta) |
| 10 | Editorial layers slide dan menumpuk saat scroll | scroll | Lapisan case-study editorial bergeser dan menumpuk saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan the researcher / generation prompt lama — klaim, bukan fakta) |
| 11 | Hover/drag cues di constellation | mouse | Isyarat hover dan drag mengundang eksplorasi grid work | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan the researcher / generation prompt lama — klaim, bukan fakta) |
| 12 | Video/animasi berat (sifat umum situs) | auto | Fase 0 melaporkan situs punya animasi/video berat sebagai sifat umum, tanpa rincian gerak spesifik | tidak tercatat | TIDAK terverifikasi di observasi (observasi live 23 Nov 2026 tidak menemukan elemen video atau canvas di homepage; hanya gambar 10–12 ter-decode per tampilan) |
| 13 | "Black opening" / intro hitam | load | Review pihak ketiga mendeskripsikan pembukaan hitam (wordmark kecil di tengah, statement besar) yang mungkin bertransisi ke homepage terang; Fase 0 mengamati homepage terang | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang homepage dan amati apakah ada intro hitam sebelum konten terang (observasi live 23 Nov 2026 menemukan hero GELAP — gradient aurora gelap — bukan homepage terang; konflik dengan Fase 0, lihat section 12) |
| 14 | Loader/preloader | load | Tidak diketahui apakah ada loader terpisah saat halaman dimuat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang homepage dan amati frame pertama (observasi live 23 Nov 2026: frame pertama strip gambar vertikal sempit — belum terkonfirmasi apakah itu intro reveal atau artefak loading) |
| 15 | Perilaku header saat scroll | scroll | Tidak diketahui apakah header fixed, menyusut, atau hilang saat scroll | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll homepage dan amati header (observasi live 23 Nov 2026: scroll ~22 layar tidak pernah keluar dari hero) |
| 16 | Mouse-move parallax | mouse move | Tidak ada pergeseran background/elemen yang bisa dikaitkan dengan posisi mouse (observasi live 23 Nov 2026) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: gerakkan mouse dan amati apakah ada parallax pada background/elemen hero |

- Filter/sort/pencarian: filter work by stage/industry DILAPORKAN pihak ketiga, TIDAK terverifikasi live — tidak dibangun.
- Pagination/load more/infinite scroll: tidak tercatat.
- State komponen (kosong/loading/error/hover/aktif): TIDAK tercatat.
- Loader/preloader: tidak disebutkan di kedua sumber sebagai loader terpisah — "black opening" dari review pihak ketiga mungkin adalah keadaan awal/intro (lihat section 12); loader TIDAK dibangun.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian. Satu-satunya alur: navigasi — klik Menu → overlay → halaman; klik toggle tema → tema berganti; klik case di indeks Work → halaman case study (hanya Dreamfield yang dibangun; tautan case lain memakai penanda, bukan halaman karangan).
- Tidak ada form enquiry/kontak yang teramati; tidak ada transaksi; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch the researcher + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Review independen 1 Nov 2026 juga hanya mencakup capture desktop dan secara eksplisit mencatat mobile interactions tidak diuji (per catatan the researcher).

## 11. YANG TIDAK ADA
- Tidak ada tombol CTA di hero ("See the work" / "Start a project" adalah rekomendasi audit lama the researcher, bukan situs asli).
- Tidak ada kalimat subhead terpisah di hero (Fase 0, eksplisit).
- Tidak ada outcome line "475+ products shipped, 24 unicorns" di hero (klaim pihak ketiga + rekomendasi audit; bukan teks hero teramati).
- Tidak ada featured project preview di homepage (rekomendasi audit; bukan situs asli).
- Tidak ada services section di homepage (enam jenis pekerjaan — product strategy and vision, product design, brand and websites, engineering, UX research, motion and interaction design — berasal dari review agensi 2026 atas foliosystemco.example third-party reported, dan direkomendasikan audit lama sebagai section baru; BUKAN section homepage yang teramati — tidak dibangun).
- Tidak ada studio note / positioning paragraph "We're the team behind interfaces that billions of people click, tap, pinch, and zoom every day…" di homepage (kutipan directory listing pihak ketiga; bukan teks homepage teramati — tidak dibangun).
- Tidak ada testimonial di homepage (Fase 0).
- Tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, atau newsletter yang teramati.
- Tidak ada footer kolom konvensional; tidak ada baris copyright/alamat/email/telepon/sosial yang tercatat.
- Tidak ada pengalih bahasa; tidak ada sinyal harga di situs (minimum project $100,000+ hanya ada di direktori review, third-party reported, bukan di situs).
- Tidak ada video/audio/peta/3D yang teramati diputar di homepage.
- Case study Hoodvest, Chatterly, Paveway, Weaveo tidak dibangun pada pass ini (isi tidak tercatat).
- Penyimpangan sadar dari generation prompt the researcher (format lama): prompt the researcher menyuruh MENAMBAH hero CTA, outcome line, featured preview, services section, studio note, dan "memperbaiki" discoverability — semua itu instruksi format audit lama, BUKAN situs asli. Aturan the editor melarang menambah/mengubah: replika TIDAK menambahkan apa pun dari daftar itu.

## 12. YANG BELUM PASTI
- KONFLIK HERO (the researcher vs Fase 0): the researcher (text fetch live 22 Nov 2026) — hero "We make interfaces" + subhead "Since 2006, we've helped the most innovative startups and reputable brands design, build, and ship products worth talking about." Fase 0 (browser live 22 Nov 2026, 21:20–21:44 WIB) — hero "We Make Interfaces" / "Interfaces That Matter" + "0 -> 1", "EST 2006", "WM, NM", TANPA subhead terpisah. Build mengikuti Fase 0. Kemungkinan penyebab: hero beranimasi/berganti teks, atau fetch the researcher menangkap render/keadaan berbeda. Perlu observasi ulang live (reload 2×, amati beberapa detik) untuk menentukan teks hero definitif dan apakah teks berganti.
- KONFLIK TEMA HOMEPAGE: review independen 1 Nov 2026 (third-party reported, via catatan the researcher) mendeskripsikan "a black opening, a small centred wordmark and a large statement at the left" dan "near-empty black canvas". Fase 0 (browser live 22 Nov 2026) mengamati homepage TERANG. Kemungkinan: opening/intro hitam yang bertransisi ke homepage terang, atau situs berubah antara 1 Nov dan 22 Nov. Build mengikuti Fase 0 (homepage terang). Loader/intro hitam TIDAK dibangun karena tidak terverifikasi sebagai loader terpisah.
- Client-name pills (Chatterly, Rydr, Dreamfield, Coinhaus, Searchly, Rivermart, TALKS, Calmspace): third-party reported (review independen 1 Nov 2026) — TIDAK terverifikasi live di Fase 0 maupun fetch the researcher. Ditampilkan di replika sebagai pills; statusnya dicatat di laporan verifikasi. Perlu cek live apakah pills ada di homepage saat ini.
- Isi overlay Menu: label item menu TIDAK tercatat di kedua sumber. Replika hanya menautkan Home, Work, Dreamfield (halaman terverifikasi) — ini pendekatan, bukan observasi.
- URL tiap case study (Dreamfield, Hoodvest, Chatterly, Paveway, Weaveo): TIDAK tercatat. Replika memakai file lokal (work.html, dreamfield.html).
- Isi case study Dreamfield selain judul + deskripsi + tag: TIDAK tercatat (gambar, hasil, teks tambahan). Case study Hoodvest: hanya deskripsi satu baris tercatat. Chatterly, Paveway, Weaveo: hanya nama tercatat.
- Deskripsi/tag jenis pekerjaan Hoodvest, Chatterly, Paveway, Weaveo: TIDAK tercatat.
- Filter work (stage, industry) dan constellation grid (square star/pixel, Frames/Constellations/Editorial layers): third-party reported (case study a design gallery Folio System Co sendiri) — TIDAK terverifikasi live; tidak dibangun sebagai interaksi.
- Services (enam jenis pekerjaan + "Product design is the biggest share at 40%" per a review directory), track record (475+ products shipped, 24 unicorns), tim (50–249 orang, 18+ negara), minimum project $100,000+ (per a review directory), AI page, Kestrel rebrand, Cognivo AI → Tidewind rebrand (2025): SEMUA third-party reported (review agensi 2026 / Clutch / directory listing) — TIDAK terverifikasi live; tidak dibangun.
- Footer: baris copyright, alamat, email, telepon, tautan sosial, tautan work/services/AI/about/contact TIDAK tercatat.
- Judul halaman (title tag): tidak tercatat di kedua sumber.
- Perilaku header saat scroll: tidak tercatat.
- Semua nilai hex: perkiraan visual, bukan nilai stylesheet; tidak ada hex yang dipublikasikan Folio System Co. Nama font serif: tidak dipublikasikan; replika memakai serif sistem sebagai pengganti.
- Layout tablet/mobile: belum terverifikasi.
- Animasi spesifik (fade-in statement line by line, drift constellation, editorial layer slide): tidak terverifikasi live; hanya jam live dan toggle tema yang dibangun sebagai interaksi.
- KONFLIK JAM ZONA WAKTU (Fase 0 vs observasi live 23 Nov 2026, batch 3): Fase 0 mencatat 26 kode zona (YYZ, LDN, CDG, TPE, KUL, BKK, SYD, AKL, MUM, IST, JNB, CAI, LHR, LIS, YVR, SFO, LAX, DEN, CHI, NYC, MIA, MEX, BOG, SAO, RIO, BSB). Observasi live 23 Nov 2026 hanya menemukan 10 jam berbeda yang menggilir satu per satu di header: YYZ, LDN, CDG, TST, YYJ, NYC, SFO, FRA, SYD, CPT (waktu semua cocok 22:41 UTC). Klaim 26 jam DIBANTAH dan sudah dikoreksi menjadi 10 di seluruh dokumen (§7.5, §8, §8A, prompt, laporan). REPLIKA MASIH MEMUAT 26 KODE — perlu perbaikan build: hapus 20 kode yang tidak teramati (TPE, KUL, BKK, AKL, MUM, IST, JNB, CAI, LHR, LIS, YVR, LAX, DEN, CHI, MIA, MEX, BOG, SAO, RIO, BSB) dan tambah 4 kode baru yang teramati live (TST, YYJ, FRA, CPT), serta ganti perilaku jam menjadi ticker yang menggilir satu kota per satu waktu, bukan 26 jam sekaligus.
- KONFLIK TEMA/HERO (Fase 0 vs observasi live 23 Nov 2026, batch 3): Fase 0 mengamati homepage TERANG dengan hero "We Make Interfaces" / "Interfaces That Matter". Observasi live 23 Nov 2026 menemukan hero GELAP — gradient aurora gelap, bentuk 3D chrome, headline serif "We make interfaces" (sentence case) — dan homepage pada dasarnya satu hero (scroll ~22 layar tidak pernah keluar dari hero). Perlu observasi ulang live untuk menentukan tema dan teks hero definitif; replika (homepage terang, hero dua baris) mungkin salah tema — perlu perbaikan build bila observasi ulang mengonfirmasi hero gelap.
- CLIENT PILLS LIVE (observasi live 23 Nov 2026, batch 3): hover pada pill klien menampilkan preview fullscreen (Hoodvest, Strideline, dll.) — nama klien ini TIDAK ada di daftar pills third-party (Chatterly, Rydr, Dreamfield, Coinhaus, Searchly, Rivermart, TALKS, Calmspace). Daftar pills dan perilaku hover di replika (pills statis) perlu disamakan dengan observasi live — perlu perbaikan build.
- KONSTELASI / VIDEO (observasi live 23 Nov 2026, batch 3): tidak ada grid constellation, filter work, elemen video, atau canvas yang terlihat di homepage; hanya gambar (10–12 ter-decode per tampilan). Klaim "animasi/video berat" Fase 0 tidak terverifikasi untuk bagian video; klaim constellation/Frames/Editorial layers (baris §8A 8–11) tetap TIDAK terverifikasi.
- Foto/gambar berhak cipta: gambar case study dan foto proyek tidak bisa disalin mentah — replika memakai stand-in gradien, dicatat sebagai perbedaan di laporan verifikasi.
- Halaman di balik login/paywall: tidak ada yang teramati.
- Konten dinamis: jam zona waktu adalah live (JS); nilai lain adalah snapshot observasi 22 Nov 2026.
