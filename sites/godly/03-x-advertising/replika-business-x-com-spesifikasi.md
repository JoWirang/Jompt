# SPESIFIKASI REPLIKA — Threadline Nine (Threadline Business)
# URL: https://threadlinenine.example
# JENIS SITUS: Company profile / landing page (produk Threadline Nine Threadline; landing yang berdekatan dengan SaaS, bukan dashboard)
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: design-prompts/godly-research-2026-11-22.md bagian "3. Threadline Nine"
# (observasi live 22 Nov 2026, 14:44–15:01 WIB) + replika-website/godly-fase-0-batch1-2026-11-22.md
# bagian "03. Threadline Nine" (Fase 0, 22 Nov 2026). TIDAK ada observasi Fase 1
# tertulis yang terpisah untuk situs ini — spesifikasi ini HANYA dari kedua sumber itu.
# Detail Threadline Nine: https://threadlinenine.example (347.1K impressions,
# 4.4K outbound; Style: Typographic, Geometric, Minimal, Clean, Large Type;
# React/Next.js, Cloudflare, Tailwind CSS, Motion, Base UI).

---

## 1. IDENTITAS
- Nama situs: Threadline Nine (Threadline Business)
- URL: https://threadlinenine.example
- JENIS SITUS: Company profile / landing page (produk Threadline Nine Threadline; landing yang berdekatan dengan SaaS, bukan dashboard).
- Tanggal observasi: 22 Nov 2026
- Halaman Threadline Nine (kurasi): https://threadlinenine.example — 347.1K impressions, 4.4K outbound; Style: Typographic, Geometric, Minimal, Clean, Large Type; React/Next.js, Cloudflare, Tailwind CSS, Motion, Base UI.
- PERUBAHAN SEJAK KURASI (penting): preview Godly/Recent berusia 5 bulan. Situs live SUDAH BERUBAH sejak kurasi — hero kini berbunyi "Increase sales with Threadline Ads" (bukan lagi "Real-time conversations. / Real results"), dan panel abu muda besar di hero tetap kosong di sesi observasi ini (diagram lingkaran tidak muncul). Lihat §6 dan §7.1 untuk rincian perbedaan preview vs live.

## 2. PETA SITUS
- Arsitektur: MULTI-PAGE.
- Menu sidebar kiri (navigasi utama situs):
  - Introduction — homepage ini (https://threadlinenine.example)
  - Basics — dropdown yang bisa diperluas
  - Threadline Nine — dropdown yang bisa diperluas
  - Products — dropdown yang bisa diperluas
  - Resources — dropdown yang bisa diperluas
  - Help Center — tautan eksternal / tab baru
  - Blog — tautan eksternal / tab baru
  - Premium Business — tautan eksternal / tab baru
  - Sign In
- URL persis tiap halaman anak (Basics, Threadline Nine, Products, Resources) TIDAK tercatat dalam sumber — lihat §12.
- Grup footer (menurut Fase 0): Threadline Platform, Threadline Corp, Help, Developer resources, Business resources, Legal — banyak tautan eksternal (mis. threadlinenine.example, Help Center, Documentation, About, Jobs). Daftar tautan persis per grup TIDAK tercatat — lihat §12.
- KONFLIK CATATAN FOOTER: research live mencatat footer homepage dengan kolom "Company/Products/Resources/Insights" dan legal note "Threadline Corp. © 2026" (lihat §7.4), sedangkan Fase 0 mencatat grup footer "Threadline Platform, Threadline Corp, Help, Developer resources, Business resources, Legal". Kedua catatan dipertahankan apa adanya; mana yang tampil di homepage vs halaman dokumen BELUM PASTI — lihat §12.
- Halaman di balik login: Ads Manager / Sign In — hanya tampilan luar yang bisa direplikasi.
- Urutan replikasi: homepage/Introduction dulu, lalu section Threadline Nine dan Products.
- Sifat konten: DINAMIS — embed live post Threadline dari @threadlinenine dan case study bertanggal (mis. Jul 2024, Jan 2026). Replika memakai snapshot dari catatan tertulis dengan tanggal snapshot dicatat (22 Nov 2026).
- Form kontak/newsletter ada tapi tidak disubmit.
- Tanpa embed Viewtube/map; embed post Threadline adalah embed utama.
- Pemilih bahasa ada (Inggris ditampilkan; multi-bahasa).
- Toggle tema: System / Light / Dark (System dipilih).

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: putih ~#FFFFFF (perkiraan)
- Latar panel hero: abu muda ~#EDEDED–#F2F2F2 (perkiraan)
- Teks utama: hitam ~#000000
- Teks sekunder: abu sedang ~#71767B (perkiraan)
- Garis/divider: abu muda ~#E5E5E5 (perkiraan)
- Aksen: TIDAK ADA aksen warna — hanya hitam/putih/abu di seluruh situs (teramati).
- Section gelap di bawah hero: latar hitam ~#000000 dengan teks putih ~#FFFFFF (perkiraan)
- Pill "Get started": latar hitam ~#000000, teks putih ~#FFFFFF
- Tidak ada kode hex yang dipublikasikan di halaman Threadline Nine maupun di halaman live — semua hex di atas adalah perkiraan visual.

## 4. TIPOGRAFI
- Satu keluarga font: sans hitam (black sans), ketat (tight), BOLD di seluruh situs — headline, copy, dan navigasi memakai sans hitam yang sama. Tidak ada nama font yang dipublikasikan — jangan karang nama font; pakai grotesque/sans bold yang mirip.
- Berat font: bold (teramati) untuk headline dan teks utama; item menu aktif tampil bold.
- Ukuran relatif: headline hero sangat besar (large type); copy isi ukuran sedang; label/menu ukuran kecil.
- Alignment: headline rata kiri; copy kanan-bawah hero rata kiri.
- Radius sudut: pill (fully rounded) untuk tombol "Get started" dan "Create ads"; panel hero bersudut tajam/sedikit membulat (tidak terverifikasi persis — lihat §12).
- Bayangan: tidak ada bayangan yang teramati.
- Garis pemisah: garis tipis abu muda antar area (tidak terverifikasi persis — lihat §12).

## 5. LAYOUT UMUM
- Layout dua kolom: sidebar navigasi vertikal kiri yang tetap (di bawah logo Threadline) + area konten utama di kanan.
- Top bar di atas area konten: "Explore" + pill "Create ads".
- Hero: headline besar di atas panel abu muda besar (lebar penuh area konten).
- Di bawah hero: copy kanan-bawah dengan pill hitam "Get started" dan link "Talk to an Ads expert".
- Lebih jauh ke bawah: section gelap "Start your next ad" / "Grow on Threadline", lalu footer.
- Lebar maksimum, padding sisi, dan jarak antar-section TIDAK tercatat dalam sumber — lihat §12.
- Tidak ada loader yang tercatat dalam sumber — lihat §12.

## 6. URUTAN SECTION PER HALAMAN
Homepage / Introduction (atas ke bawah):
1. Sidebar kiri (logo Threadline + menu vertikal) + top bar ("Explore" + pill "Create ads")
2. Hero — headline + panel abu muda besar (+ copy kanan-bawah dengan "Get started" / "Talk to an Ads expert")
3. [Konten tengah halaman — embed live post Threadline dari @threadlinenine dan case study bertanggal; urutan dan isi persis TIDAK tercatat — lihat §12]
4. Section gelap — "Start your next ad" / "Grow on Threadline"
5. Footer — kolom Company/Products/Resources/Insights (versi research) dan legal note, "Threadline Corp. © 2026"
Halaman Threadline Nine: section Threadline Nine — isi persis TIDAK tercatat dalam sumber (hanya diketahui sebagai dropdown di sidebar) — lihat §12.
Halaman Products: section Products — isi persis TIDAK tercatat dalam sumber (hanya diketahui sebagai dropdown di sidebar) — lihat §12.

### 6.1 Perbedaan preview Godly (5 bulan lalu) vs situs live (22 Nov 2026)
- Preview Godly:
  - Headline hero: "Real-time conversations. / Real results" (dua baris)
  - Panel abu muda besar berisi diagram garis tipis: lingkaran beririsan pada sumbu horizontal dengan titik Threadline hitam di tengah, sumbu vertikal, kotak label ber-border "Where ideas move forward." dan "Where everything happens first."
  - Copy kanan-bawah: "Reach high-intent audiences, participate in real-time conversations, and drive measurable business results with Threadline Ads." dengan pill hitam "Get started" dan link "Talk to an Ads expert"
  - Menu vertikal kiri di bawah logo Threadline: Introduction, Basics, Threadline Nine (bold/active), Products, Resources, Help Center, Blog, Premium Business
- Situs live 22 Nov 2026:
  - Headline hero: "Increase sales with Threadline Ads"
  - Panel abu muda besar TETAP KOSONG di sesi ini (diagram lingkaran tidak muncul) — apakah diagram dihapus atau hanya gagal render di sesi ini TIDAK PASTI (lihat §12)
  - Pill hitam "Get started" + link "Talk to an Ads expert" yang sama
  - Menu vertikal kiri yang sama
  - Top bar "Explore" + pill "Create ads"
  - Lebih jauh ke bawah: section gelap "Start your next ad" / "Grow on Threadline" dan footer dengan kolom Company/Products/Resources/Insights, legal note, Threadline Corp. © 2026
- Replika mengikuti situs LIVE sebagai acuan utama (headline "Increase sales with Threadline Ads"), dengan diagram preview Godly dicatat di §7.1 sebagai desain panel yang teramati sebelumnya — karena panel live kosong di sesi observasi, diagram TIDAK bisa diklaim sebagai tampilan live saat ini.

## 7. PER SECTION
### 7.1 Hero (homepage / Introduction)
- Headline LIVE (verbatim, 22 Nov 2026): "Increase sales with Threadline Ads"
- Headline PREVIEW GODLY (verbatim, 5 bulan lalu — bukan lagi tampil di live): "Real-time conversations." / "Real results"
- Panel abu muda besar di bawah headline: latar abu muda; di sesi live panel ini TETAP KOSONG (diagram tidak muncul).
- Diagram panel versi preview Godly (teramati 5 bulan lalu, TIDAK teramati di live 22 Nov 2026):
  - Diagram garis tipis: lingkaran beririsan pada sumbu horizontal dengan titik Threadline hitam di tengah, sumbu vertikal
  - Kotak label ber-border: "Where ideas move forward." dan "Where everything happens first."
- Copy kanan-bawah hero (verbatim, sama di preview dan live):
  - "Reach high-intent audiences, participate in real-time conversations, and drive measurable business results with Threadline Ads."
  - Pill hitam: "Get started"
  - Link: "Talk to an Ads expert"
- Top bar di atas hero: "Explore" + pill "Create ads"
- Tombol lain di hero: TIDAK ADA yang tercatat.

### 7.2 Sidebar kiri (semua halaman)
- Logo Threadline di atas sidebar.
- Menu vertikal, berurutan (verbatim):
  - Introduction
  - Basics (dropdown yang bisa diperluas)
  - Threadline Nine (dropdown yang bisa diperluas; tampil bold/active di preview Godly)
  - Products (dropdown yang bisa diperluas)
  - Resources (dropdown yang bisa diperluas)
  - Help Center (tautan eksternal / tab baru)
  - Blog (tautan eksternal / tab baru)
  - Premium Business (tautan eksternal / tab baru)
  - Sign In
- Isi tiap dropdown (Basics, Threadline Nine, Products, Resources) TIDAK tercatat — lihat §12.
- Item aktif ditandai bold (teramati: "Threadline Nine" bold/active di preview Godly).
- Pemilih bahasa dan toggle tema (System / Light / Dark, System dipilih) ADA di situs — posisi persisnya TIDAK tercatat (lihat §12); bahasa yang ditampilkan: Inggris.

### 7.3 Konten tengah — embed dan case study (homepage)
- Embed live post Threadline dari @threadlinenine — embed utama situs. Isi post persis TIDAK tercatat dalam sumber — lihat §12.
- Case study bertanggal (mis. Jul 2024, Jan 2026) — judul dan isi persis TIDAK tercatat dalam sumber — lihat §12.
- Konten ini DINAMIS — replika memakai snapshot dari catatan tertulis dengan tanggal snapshot 22 Nov 2026 (lihat §12).

### 7.4 Section gelap + footer (homepage)
- Section gelap (verbatim, teks yang tercatat):
  - "Start your next ad"
  - "Grow on Threadline"
- Teks lain di section gelap TIDAK tercatat — lihat §12.
- Footer (versi research, live homepage):
  - Kolom: Company / Products / Resources / Insights
  - Legal note (teks persis TIDAK tercatat — lihat §12)
  - "Threadline Corp. © 2026"
- Footer (versi Fase 0):
  - Grup: Threadline Platform, Threadline Corp, Help, Developer resources, Business resources, Legal
  - Banyak tautan eksternal (mis. threadlinenine.example, Help Center, Documentation, About, Jobs) — daftar tautan persis TIDAK tercatat
- Isi tiap kolom/grup footer TIDAK tercatat — lihat §12.

### 7.5 Halaman Threadline Nine
- Dicapai dari menu sidebar kiri "Threadline Nine" (dropdown yang bisa diperluas).
- Isi halaman persis TIDAK tercatat dalam sumber — hanya diketahui sebagai section/halaman Threadline Nine. Lihat §12.

### 7.6 Halaman Products
- Dicapai dari menu sidebar kiri "Products" (dropdown yang bisa diperluas).
- Isi halaman persis TIDAK tercatat dalam sumber — hanya diketahui sebagai section/halaman Products. Lihat §12.

## 8. KOMPONEN & INTERAKSI
- Sidebar dropdown (Basics, Threadline Nine, Products, Resources): bisa diperluas (expandable) — perilaku buka/tutup persis (apakah klik atau hover, apakah satu terbuka menutup yang lain) TIDAK tercatat — lihat §12.
- Item menu aktif ditandai bold (teramati di preview Godly: "Threadline Nine" bold/active).
- Tautan eksternal (Help Center, Blog, Premium Business): membuka tab baru.
- Pill "Get started" (hitam) dan link "Talk to an Ads expert": teks dan posisi sesuai §7.1; tujuan tautan persis TIDAK tercatat — lihat §12.
- Pill "Create ads" di top bar: tujuan tautan persis TIDAK tercatat — lihat §12.
- "Explore" di top bar: fungsi persis TIDAK tercatat — lihat §12.
- Pemilih bahasa: Inggris ditampilkan; pilihan bahasa lain TIDAK tercatat — lihat §12.
- Toggle tema: System / Light / Dark (System dipilih) — perilaku pergantian tema TIDAK tercatat — lihat §12.
- Embed post Threadline dari @threadlinenine: embed live (dinamis) — di replika diganti placeholder snapshot statis dengan tanggal snapshot 22 Nov 2026.
- Form kontak/newsletter: ADA tapi tidak disubmit saat observasi; field, placeholder, dan posisinya TIDAK tercatat — lihat §12.
- Animasi: situs dibangun dengan Motion (tercatat di stack Threadline Nine) — animasi persis TIDAK tercatat — lihat §12.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 7 gerakan. Belum teramati: 4 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Preloader | load | Tidak ada preloader; halaman langsung tampil saat load | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 batch 18 |
| 2 | Chart hero menggambar masuk | load | Garis dasar putus-putus, lingkaran Threadline, dan chart sebagian di frame pertama; frame terakhir chart selesai dengan garis naik solid berlabel $12.4K, $8.2K, $18.7K, $32.5K — chart menggambar masuk selama beberapa detik pertama setelah load; total waktu gambar tidak tercatat | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 batch 18 |
| 3 | Dropdown sidebar "Basics" mengembang | klik | Mengembang langsung menampilkan Overview / Why 𝕏 / Get your business started with 𝕏; durasi transisi tidak tercatat | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 batch 18 |
| 4 | Banner mengambang "Get Started / Talk to an Expert" | scroll | Duduk di tengah bawah selama scroll; cara masuknya (slide/fade) tidak tercatat | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 batch 18 |
| 5 | Section tampil saat scroll | scroll | Section ("Why brands choose 𝕏 Ads", form "Connect with an 𝕏 Ads specialist", "Customer success stories", "The latest from @threadlinenine", "Your audience is on 𝕏 / Your ads should be too") muncul sudah tampil penuh saat tiba; tidak ada fade-in, parallax, atau section pinned yang teramati di sesi ini — bukan bukti tidak ada | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 batch 18 |
| 6 | Hover kartu success-story Codefinity | hover | Tidak ada perubahan terlihat di screenshot saat di-hover — bukan bukti tidak ada efek hover | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 batch 18 |
| 7 | Pemberitahuan cookie | load | Tampil saat halaman tampil; cookie non-esensial ditolak lewat "Refuse non-essential cookies" | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 batch 18 |
| 8 | Video / marquee / counter / teks berputar / carousel auto-advance | auto | Tidak teramati di sesi ini — bukan bukti tidak ada | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: apakah ada video, marquee, counter, teks berputar, atau carousel auto-advance di halaman |
| 9 | Toggle tema System / Light / Dark | klik | Tiga pilihan tema, System dipilih; perilaku pergantian tema saat diklik tidak tercatat dan tidak dites di batch 18 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: perubahan tampilan saat Light/Dark dipilih |
| 10 | Menu, accordion, atau modal lain (selain "Basics") | klik | Tidak ada menu, accordion, atau modal lain yang dites di batch 18 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: perilaku buka/tutup menu/accordion/modal lain, termasuk dropdown Threadline Nine, Products, dan Resources |
| 11 | Diagram lingkaran hero (preview Godly) | load | Di preview Godly, panel hero berisi diagram garis tipis lingkaran beririsan dengan dot Threadline hitam di tengah; di live batch 18 yang tampil adalah chart garis naik berlabel $12.4K, $8.2K, $18.7K, $32.5K — bukan diagram lingkaran — dan panel tidak kosong seperti di sesi 22 Nov 2026 | tidak tercatat | TIDAK terverifikasi di observasi (klaim dari preview Godly; live batch 18 menampilkan chart, bukan diagram lingkaran) — perlu observasi ulang: apakah diagram lingkaran masih ada di halaman lain atau sudah diganti chart |
- State komponen (kosong/loading/error/hover/aktif/nonaktif): TIDAK tercatat sistematis — lihat §12.
- Filter/sort/search, pagination, "load more", infinite scroll: TIDAK tercatat ada/tidaknya — lihat §12.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian yang tercatat dalam sumber.
- Satu-satunya alur yang tercatat: navigasi sidebar (klik menu → halaman/section terkait; klik tautan eksternal → tab baru) dan Sign In → Ads Manager (di balik login — hanya tampilan luar yang bisa direplikasi).
- Form kontak/newsletter ada tapi tidak disubmit — alurnya TIDAK tercatat.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (sesi browser 22 Nov 2026). Layout tablet dan mobile BELUM TERVERIFIKASI — tidak ada viewport tablet/mobile yang tersedia dalam sumber. Jangan asumsikan layout mobile dari layout desktop. (Apakah sidebar kiri menjadi menu lain di mobile BELUM TERVERIFIKASI.)

## 11. YANG TIDAK ADA
- Tidak ada embed Viewtube/map.
- Tidak ada aksen warna selain hitam/putih/abu.
- Tidak ada harga yang tercatat di situs ini.
- Yang berikut TIDAK TERCATAT ada atau tidaknya dalam sumber (bukan bukti ketiadaan — lihat §12): loader/preloader, popup, modal, banner cookie, tombol "back to top", kolom pencarian, keranjang/checkout, pagination, filter/sort.
- Tidak ada halaman di balik login yang bisa direplikasi isinya (Ads Manager / Sign In) — hanya tampilan luar.

## 12. YANG BELUM PASTI
- Isi tiap dropdown sidebar (Basics, Threadline Nine, Products, Resources) — tidak tercatat; jangan dikarang.
- URL persis halaman anak (Basics, Threadline Nine, Products, Resources) — tidak tercatat.
- Daftar tautan persis per grup footer — tidak tercatat (baik versi Company/Products/Resources/Insights maupun versi Threadline Platform/Threadline Corp/Help/Developer resources/Business resources/Legal).
- Teks persis legal note footer — tidak tercatat.
- KONFLIK FOOTER: research mencatat kolom footer "Company/Products/Resources/Insights" dengan "Threadline Corp. © 2026", sedangkan Fase 0 mencatat grup "Threadline Platform, Threadline Corp, Help, Developer resources, Business resources, Legal". Belum dipastikan apakah keduanya tampil di halaman yang berbeda (homepage vs halaman dokumen) atau salah satu catatan yang kurang lengkap. Replika memakai versi research (live homepage) untuk footer build; versi Fase 0 dicatat di sini dan di laporan verifikasi.
- Apakah diagram lingkaran di panel hero live sudah dihapus atau hanya gagal render di sesi 22 Nov 2026 — panel tetap kosong di sesi itu; situs sejenis di batch ini juga mengalami visual yang gagal render (mis. sphere, model strip, canvas). Jangan klaim diagram sudah dihapus.
- Isi embed live post Threadline dari @threadlinenine — tidak tercatat; replika memakai placeholder snapshot statis bertanggal 22 Nov 2026.
- Judul dan isi case study bertanggal (Jul 2024, Jan 2026) — tanggalnya tercatat, judul/isinya tidak; jangan dikarang.
- Teks lain di section gelap selain "Start your next ad" dan "Grow on Threadline" — tidak tercatat.
- Isi halaman Threadline Nine dan Products — tidak tercatat selain namanya di sidebar; build memakai penanda "[Content not captured verbatim…]" seperti preseden pilot, jangan dikarang.
- Field, placeholder, dan posisi form kontak/newsletter — tidak tercatat.
- Posisi persis pemilih bahasa dan toggle tema — tidak tercatat; yang tercatat hanya keberadaan dan pilihannya (Inggris; System / Light / Dark, System dipilih).
- Tujuan tautan "Get started", "Talk to an Ads expert", "Create ads", dan fungsi "Explore" — tidak tercatat.
- Perilaku buka/tutup dropdown sidebar — tidak tercatat.
- Animasi (Motion) — tidak tercatat.
- Loader/preloader — tidak tercatat ada atau tidaknya.
- Warna hex persis — semua hex adalah perkiraan visual; tidak ada hex yang dipublikasikan.
- Nama font — tidak dipublikasikan; jangan dikarang.
- Layout tablet/mobile — belum terverifikasi.
- Lebar maksimum, padding sisi, jarak antar-section, radius panel hero, garis pemisah — tidak tercatat.
- Halaman di balik login (Ads Manager / Sign In): isi di dalamnya tidak bisa direplikasi — hanya tampilan luar.
- Konten dinamis: embed post Threadline dan case study adalah snapshot 22 Nov 2026 di replika, bukan live.
- Foto/gambar berhak cipta (logo Threadline, diagram): tidak disalin mentah — replika memakai pengganti yang paling mirip (teks/logo generik sesuai deskripsi) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- KONFLIK ANIMASI 23 Nov 2026 (observasi live batch 18): diagram lingkaran preview Godly TIDAK tampil di live — yang tampil adalah chart garis naik berlabel $12.4K, $8.2K, $18.7K, $32.5K yang menggambar masuk saat load; panel hero juga TIDAK kosong seperti di sesi 22 Nov 2026. Jangan lagi mengklaim panel kosong atau diagram lingkaran sebagai tampilan live saat ini.
- KONFLIK/PEMBARUAN 23 Nov 2026 (batch 18): pemberitahuan cookie ADA di live (tampil saat load; cookie non-esensial ditolak lewat "Refuse non-essential cookies") — §11 lama mencatat banner cookie TIDAK TERCATAT ada/tidaknya.
- KONFLIK SECTION 23 Nov 2026 (batch 18): section yang teramati live — "Why brands choose 𝕏 Ads" (01 Extend your influence, 02 Smart spend, better returns, 03 AI-powered Threadline Nine), form "Connect with an 𝕏 Ads specialist", "Customer success stories" (Nexters, Codefinity, 1X NEO), "The latest from @threadlinenine" (kartu post layout staggered/masonry), "Your audience is on 𝕏 / Your ads should be too" — tidak ada di urutan §6 lama; urutan lengkap vs section gelap "Start your next ad" / "Grow on Threadline" perlu observasi ulang.
- Total waktu gambar chart hero, durasi/easing, dan keyframes TIDAK tercatat (tidak ada DevTools di batch 18) — perlu observasi ulang dengan inspeksi kode.
