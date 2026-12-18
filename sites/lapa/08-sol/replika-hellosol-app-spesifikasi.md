# SPESIFIKASI REPLIKA — ClearLedger 98 (clearledger98.example)
# URL: https://clearledger98.example
# JENIS SITUS: SaaS/dashboard landing page (asisten AI yang menemukan dan memulai pekerjaanmu; Mailbox/Calendar/Drive/Notes/Chat)
# Tanggal observasi: 22 Nov 2026 (research Lapa 14:51–15:04 WIB; Fase 0 19:06–19:09 WIB, desktop, Environment 2)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: design-prompts/lapa-research-2026-11-22.md (§8 ClearLedger 98) + replika-website/lapa-fase-0-batch1-2026-11-22.md (§8 ClearLedger 98)
#
# PERINGATAN UTAMA — BATASAN OBSERVASI: homepage tampil SELURUHNYA KOSONG/PUTIH
# saat capture Fase 0 (DOM termuat, layout visual tidak terender). Desain visual di
# bawah ini berasal dari teks/DOM yang terbaca + rekaman video/screenshot Lapa Ninja
# (clearledger98.example). LAYOUT VISUAL TIDAK BISA DIVERIFIKASI di sesi ini — semua
# detail posisi/ukuran/jarak di spesifikasi ini adalah perkiraan dari rekaman Lapa,
# BUKAN pengukuran live. Lihat §12.

---

## 1. IDENTITAS
- Nama situs: ClearLedger 98
- URL: https://clearledger98.example
- JENIS SITUS: SaaS/dashboard landing page — asisten AI yang menemukan dan memulai pekerjaanmu; terintegrasi Mailbox/Calendar/Drive/Notes/Chat. Bukan toko, bukan blog, bukan portofolio.
- Judul halaman: tidak tercatat di observasi — JANGAN dikarang (lihat §12).
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: MULTI-PAGE, tapi homepage terutama satu halaman panjang dengan section anchor in-page.
- Halaman utama (ditiru dulu): Homepage — https://clearledger98.example
- Header: Product (anchor /#product), Pricing (anchor /#pricing), Security /security, Log in (eksternal https://clearledger98.example).
- Halaman terverifikasi: Demos /demos, ClearLedger 98 for Mailbox /gmail, Announcement /announcement, Privacy /privacy, Terms /terms, Trust Center /security, video peluncuran (VideoTube eksternal, https://clearledger98.example).
- Footer juga: How it works /#how-it-works, ClearLedger 98 for Mailbox /gmail, Demos /demos, Security /security, Announcement /announcement.
- Hirarki: Home → (section anchor: How it works, Product, Pricing) → Demos, ClearLedger 98 for Mailbox, Announcement, Security, Privacy, Terms.
- Urutan replikasi: homepage, lalu Demos, lalu ClearLedger 98 for Mailbox.
- Log in mengarah ke aplikasi terpisah di clearledger98.example (gated, tampilan luar saja).
- Sifat konten: konten marketing STATIS; produknya sendiri dinamis/AI-driven, tapi landing page menampilkan demo yang sudah direkam. Video: video peluncuran (tautan VideoTube) dan video demo; tanpa peta embed, 3D, atau Photos. Bahasa Inggris saja. Tanpa toggle gelap/terang (tema terang).

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: putih ~#FFFFFF (perkiraan)
- Teks utama: hitam ~#000000–#111111 (perkiraan)
- Field email: abu (pill abu) ~#F2F2F2–#E8E8E8 (perkiraan)
- Tombol "Get access": gradien oranye ~#FF7A00–#FF9E00 (perkiraan)
- Blob aurora: pastel lembut — pink ~#FFD6E8, kuning ~#FFF3B0, biru ~#CDE4FF, ungu ~#E3D4FF (semua perkiraan)
- Kartu produk: putih ~#FFFFFF dengan bayangan lembut (perkiraan)
- Teks sekunder: abu ~#6B6B6B (perkiraan)

## 4. TIPOGRAFI
- Dua keluarga font (tercatat di Lapa):
  1. Display: slab serif (slab-serif), dipakai untuk headline besar "Your work, found & started." — BERAT tidak tercatat persis; tulis "medium–bold (teramati)" bukan heavy.
  2. Isi: rounded sans (sans-serif), dipakai untuk teks isi, label, tombol, dan UI.
- Tidak ada font mono/label yang tercatat terpisah.
- Radius sudut: besar — pill (field email, tombol, pill pengumuman, pill "Log in" membulat penuh).
- Bayangan: lembut pada kartu produk putih (perkiraan).
- Divider/garis pemisah: tidak tercatat.

## 5. LAYOUT UMUM
- Tema terang, latar putih, satu halaman panjang.
- Header: satu baris — logo matahari ClearLedger 98 kiri; pill "Log in" + tombol menu grid 9-titik kanan.
- LAYOUT VISUAL TIDAK TERVERIFIKASI (homepage tampil kosong/putih saat capture): lebar maksimum container, padding sisi, dan jarak antar-section TIDAK TERCATAT — jangan dikarang; replika memakai container tengah standar dan jarak section yang wajar dari rekaman Lapa, dan perbedaan ini dicatat di laporan verifikasi.
- Tidak ada loader/preloader yang tercatat.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Header (logo ClearLedger 98 kiri; "Log in" pill + tombol menu grid 9-titik kanan)
2. Hero — pill pengumuman, headline "Your work, found & started.", subhead (dengan logo Mailbox inline), field email + tombol "Get access", blob aurora + kartu produk (daftar tugas)
3. How it works — 3 langkah accordion
4. Loop toggle — People/Topic/Company + hitungan loop live
5. "See ClearLedger 98 at work" — carousel demo 4 kartu
6. Security — SOC 2 Type 1, AppSec Tier 2
7. CTA email kedua — "Find your work again" + "Get access"
8. FAQ — accordion 12 pertanyaan (pertanyaan pertama expanded)
9. Footer — wordmark raksasa "ClearLedger 98" + "ClearLedger 98 by ClearLedger 98 Foundry Inc. — 2026"
Halaman Demos (/demos): isi TIDAK TERCATAT di observasi (lihat §12).
Halaman ClearLedger 98 for Mailbox (/gmail): isi TIDAK TERCATAT di observasi (lihat §12).

## 7. PER SECTION
### 7.1 Header
- Kiri: logo matahari ClearLedger 98 (sun mark) — teks/nama di samping logo tidak tercatat; jangan ditambah.
- Kanan: pill "Log in" (tautan eksternal https://clearledger98.example) + tombol menu grid 9-titik.
- Menu (dari Fase 0): Product (anchor /#product), Pricing (anchor /#pricing), Security /security. Posisi menu ini di header vs di dalam menu grid TIDAK TERCATAT — di replika, menu ditampilkan lewat tombol grid 9-titik (lihat §12).
- Tidak ada: kolom pencarian, ikon keranjang, pengalih bahasa, jam live.

### 7.2 Hero
- Pill pengumuman (verbatim): "New — We just raised $4M from Northgate Capital, Meridian Ventures and others"
- Headline (slab-serif hitam, verbatim): "Your work, found & started."
- Subhead: teks subhead TIDAK TERCATAT verbatim — yang tercatat hanya bahwa ada logo Mailbox inline di subhead. JANGAN dikarang (lihat §12).
- Form email: field pill abu, placeholder verbatim "What's your work email?" + tombol pill gradien oranye, teks verbatim "Get access".
- Visual: blob aurora pastel lembut (pink/kuning/biru/ungu) di belakang kartu produk putih.
- Kartu produk putih berisi daftar tugas (verbatim, urutan seperti tercatat):
  - "Product launch"
  - "Atlas 2.0 press release — Doc is ready"
  - "Live demo presentation — ClearLedger 98 is working"
  - "Partner sync"
  - "Keynote lineup"
  - "PR & comms"
  - "Legal"
- Status/ikon tiap item tugas TIDAK TERCATAT — jangan dikarang.
- Tombol: TIDAK ADA tombol lain di hero selain "Get access".

### 7.3 How it works — 3 langkah accordion
- Tiga langkah accordion (klik untuk buka, sisanya tersembunyi — model accordion; isi tiap langkah TIDAK TERCATAT verbatim, hanya judulnya):
  1. "ClearLedger 98 scans your Mailbox to surface what you said you'd do"
  2. "ClearLedger 98 plans the work"
  3. "ClearLedger 98 starts the work — with your approval"
- Apakah langkah pertama terbuka secara default TIDAK TERCATAT.
- Teks isi di dalam tiap langkah TIDAK TERCATAT — jangan dikarang (lihat §12).

### 7.4 Loop toggle — People/Topic/Company
- Toggle dengan tiga pilihan: People / Topic / Company.
- Hitungan loop live (verbatim): "Currently looping: 10 people, 1 topic, 1 company"
- Perilaku toggle saat diklik (apakah hitungan berubah per pilihan) TIDAK TERCATAT.

### 7.5 "See ClearLedger 98 at work" — carousel demo 4 kartu
- Judul section (verbatim): "See ClearLedger 98 at work"
- Carousel 4 kartu (judul kartu verbatim):
  1. "Meeting Minutes"
  2. "Onboarding Plan"
  3. "PR Plan"
  4. "Project Plan"
- Isi/gambar tiap kartu TIDAK TERCATAT — jangan dikarang (lihat §12).
- Kontrol carousel (panah/dot) TIDAK TERCATAT.

### 7.6 Security
- Section Security dengan dua penanda (verbatim): "SOC 2 Type 1" dan "AppSec Tier 2".
- Teks pengantar/penjelas section TIDAK TERCATAT — jangan dikarang.
- Tautan ke Trust Center: /security.

### 7.7 CTA email kedua
- Judul (verbatim): "Find your work again"
- Form email kedua: field email + tombol "Get access" (teks tombol sama dengan hero; placeholder field kedua TIDAK TERCATAT — jangan disamakan dengan hero tanpa bukti, lihat §12).

### 7.8 FAQ — accordion 12 pertanyaan
- Accordion 12 pertanyaan; pertanyaan pertama EXPANDED (terbuka) saat halaman dimuat.
- Pertanyaan pertama (verbatim): "What does ClearLedger 98 do with my data?"
- Jawaban pertanyaan pertama TIDAK TERCATAT verbatim — jangan dikarang (lihat §12).
- Pertanyaan 2–12 TIDAK TERCATAT (judul maupun jawaban) — jangan dikarang (lihat §12).

### 7.9 Footer
- Wordmark raksasa "ClearLedger 98".
- Baris (verbatim): "ClearLedger 98 by ClearLedger 98 Foundry Inc. — 2026"
- Tautan footer (terverifikasi): How it works /#how-it-works, ClearLedger 98 for Mailbox /gmail, Demos /demos, Security /security, Announcement /announcement, Privacy /privacy, Terms /terms.
- Teks/tautan footer lain (sosial media, kontak email, alamat) TIDAK TERCATAT — jangan ditambah.

### 7.10 Halaman Demos (/demos)
- Halaman terverifikasi ada; isi TIDAK TERCATAT di observasi. Replika membangun halaman dengan header/footer yang sama dan judul "Demos" saja, dengan penanda isi belum terekam (lihat §12).

### 7.11 Halaman ClearLedger 98 for Mailbox (/gmail)
- Halaman terverifikasi ada; isi TIDAK TERCATAT di observasi. Replika membangun halaman dengan header/footer yang sama dan judul "ClearLedger 98 for Mailbox" saja, dengan penanda isi belum terekam (lihat §12).

## 8. KOMPONEN & INTERAKSI
- Form email (hero + CTA kedua): field teks + tombol "Get access". Perilaku submit (pesan sukses/error) TIDAK TERCATAT.
- Accordion 3 langkah "How it works": klik untuk buka, sisanya tersembunyi.
- Toggle People/Topic/Company: pilihan yang diklik menjadi aktif; hitungan "Currently looping: 10 people, 1 topic, 1 company" tampil sebagai teks live.
- Carousel demo "See ClearLedger 98 at work": 4 kartu; model interaksi persis (klik panah vs scroll) TIDAK TERCATAT.
- FAQ accordion: klik pertanyaan untuk buka/tutup; pertanyaan pertama terbuka saat load.
- Menu grid 9-titik: tombol di header kanan; isi/perilaku menu saat diklik TIDAK TERCATAT (di replika: membuka menu berisi Product/Pricing/Security/Log in — lihat §12).
- Blob aurora: gradien pastel lembut statis di belakang kartu produk (animasi gerak TIDAK TERCATAT — jangan dibekukan/ditambah animasi yang tidak teramati; replika memakai blob statis).

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 9 gerakan. Belum teramati: 5 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Load / render hero | load | Screenshot pertama halaman putih kosong (DOM sudah ada); hero penuh ter-render setelah tunggu 5 detik; tidak ada teks preloader, animasi logo, atau indikator progres yang terlihat; bisa dipakai dalam ≤5 detik | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, Environment 2) |
| 2 | Scrollytelling pinned — pergantian langkah aktif saat scroll | scroll | Section pinned: scroll 1 halaman mengubah heading kiri aktif dari "Connect Mailbox, Calendar, and Drive." (hitam) menjadi "Whatever it takes, ClearLedger 98 works it out." (hitam, yang lain di-grey) dan mengganti panel kanan dari overview "Good Morning, Morgan" ke kartu "Demo presentation loop"; scroll lebih lanjut mengaktifkan "ClearLedger 98 does it. You approve it." dengan panel draft email (tombol "Send"); tidak ada parallax yang teramati | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, Environment 2) |
| 3 | Klik heading langkah scrollytelling | klik | Klik heading "ClearLedger 98 does it. You approve it." melompatkan section pinned ke langkah 3 seketika (selesai di screenshot berikutnya, <~1 detik) | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, Environment 2) |
| 4 | Toggle People/Topic/Company — "Show topics" | klik | Klik "Show topics" seketika mengganti list bawah dari people ke topics ("Canvas", "Tracker", "Canvas Server"…) dengan lompatan scroll kecil ke atas section; tidak ada fade yang tertangkap | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, Environment 2) |
| 5 | Hover tombol "Get access" | hover | Hover "Get access" tidak menghasilkan perubahan terlihat (warna, ukuran, dan label tidak berubah) | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, Environment 2 — tidak ada efek hover teramati) |
| 6 | Blob aurora — gerak gradien | auto | Blob gradien multicolour di belakang kartu hero dan kartu "ClearLedger 98 is working" tidak tampak bergerak dalam dua screenshot berjarak 5 detik saat rest; gerak jangka panjang tidak tercatat | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, Environment 2 — tidak tampak bergerak dalam jendela 5 detik) |
| 7 | FAQ accordion | klik | Klik pertanyaan untuk buka/tutup; pertanyaan pertama terbuka saat load | tidak tercatat | Terverifikasi (sumber: riset) |
| 8 | Carousel demo "See ClearLedger 98 at work" | klik | 4 kartu demo (Meeting Minutes, Onboarding Plan, PR Plan, Project Plan); model interaksi persis, klik panah vs scroll, tidak tercatat | tidak tercatat | Terverifikasi (sumber: riset — carousel ada; model persis TIDAK tercatat) |
| 9 | Video peluncuran dan video demo | klik | Video peluncuran (VideoTube eksternal) dan video demo ada; posisi dan cara tampil, embed vs tautan, tidak tercatat; pemutaran tidak terverifikasi | tidak tercatat | Terverifikasi (sumber: Fase 0 — video ada; pemutaran TIDAK terverifikasi) |
| 10 | Spinner kartu "ClearLedger 98 is working" | auto | Apakah spinner berputar tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati kartu "ClearLedger 98 is working" beberapa detik, catat apakah spinner berputar |
| 11 | Transisi carousel kartu "Next" dan model interaksi carousel | klik | Transisi kartu "Next" dan model interaksi persis carousel (klik panah vs scroll) tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "Next"/panah carousel, catat transisi dan model interaksinya |
| 12 | Timing accordion FAQ | klik | Timing buka/tutup accordion FAQ tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik pertanyaan FAQ, catat durasi/timing buka-tutup |
| 13 | Perilaku submit form email dan tujuan "Get access" | klik | Perilaku submit, pesan sukses/error, dan tujuan "Get access" tidak tercatat (tidak diklik — sign-up) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: submit form email, catat pesan sukses/error dan tujuan "Get access" |
| 14 | Isi dan perilaku menu grid 9-titik | klik | Isi dan perilaku menu saat diklik tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik menu 9-titik, catat isi dan perilakunya |
- Video: video peluncuran (VideoTube eksternal https://clearledger98.example) dan video demo — posisi dan cara tampil (embed vs tautan) TIDAK TERCATAT; replika menautkan ke VideoTube, tidak meng-embed.
- State komponen: loading state, empty state, error state, hover state — TIDAK TERCATAT/ tidak terverifikasi. Filter/sort/search: tidak ada di situs ini. Pagination/load more/infinite scroll: tidak ada di situs ini.
## 9. ALUR (jika ada)
- Alur akses/waitlist: isi alamat email kerja di field "What's your work email?" → klik "Get access". Langkah setelah klik (halaman konfirmasi, email verifikasi) TIDAK TERCATAT.
- Navigasi: klik logo → homepage; klik "Log in" → https://clearledger98.example (eksternal, gated); klik menu/footer → anchor in-page atau halaman terverifikasi di §2.
- Tidak ada keranjang/checkout/transaksi — model waitlist/access, tanpa pricing.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (sesi browser Environment 2, 22 Nov 2026). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop. Replika memakai fallback responsif dasar (stack vertikal di layar sempit) dan ini dicatat sebagai asumsi di laporan verifikasi.

## 11. YANG TIDAK ADA
- Tidak ada tautan/halaman pricing — model waitlist/access (nav "Pricing" adalah anchor /#pricing, bukan halaman harga; isi section pricing TIDAK TERCATAT).
- Tidak ada harga, paket, atau angka harga di mana pun yang tercatat.
- Tidak ada popup, modal, atau banner persetujuan cookie yang tercatat selama kunjungan.
- Tidak ada newsletter signup terpisah (hanya form email "Get access").
- Tidak ada keranjang, checkout, akun/login di situs utama (login mengarah ke aplikasi eksternal clearledger98.example).
- Tidak ada pagination, "load more", infinite scroll, filter/sort/search, komentar, widget chat, tombol "back to top" yang tercatat.
- Tidak ada toggle gelap/terang; tidak ada pengalih bahasa.

## 12. YANG BELUM PASTI
- LAYOUT VISUAL KESELURUHAN TIDAK TERVERIFIKASI: homepage tampil seluruhnya kosong/putih saat capture Fase 0 (DOM termuat). Posisi, ukuran, jarak, dan alignment tiap section di atas TIDAK diukur dari situs live — semuanya bersandar pada rekaman Lapa Ninja. JANGAN klaim layout replika sama persis dengan aslinya; perbandingan berdampingan live diperlukan sebelum menyatakan final.
- Judul halaman (title tag) homepage — tidak tercatat.
- Teks subhead hero (selain logo Mailbox inline) — tidak tercatat verbatim.
- Isi tiap langkah accordion "How it works" (selain judul) — tidak tercatat; apakah langkah pertama terbuka default — tidak tercatat.
- Perilaku toggle People/Topic/Company saat diklik — tidak tercatat.
- Isi/gambar tiap kartu carousel "See ClearLedger 98 at work" dan kontrol carousel — tidak tercatat.
- Teks pengantar section Security — tidak tercatat.
- Placeholder field email kedua — tidak tercatat.
- Jawaban FAQ pertanyaan pertama dan seluruh pertanyaan 2–12 (judul + jawaban) — tidak tercatat.
- Isi halaman Demos (/demos) dan ClearLedger 98 for Mailbox (/gmail) — tidak tercatat; replika hanya membangun kerangka header/footer + judul.
- Isi halaman Announcement (/announcement), Privacy (/privacy), Terms (/terms), Security/Trust Center (/security) — tidak tercatat isinya; halaman-halaman ini TIDAK dibangun di pass ini (di luar urutan replikasi: homepage + Demos + ClearLedger 98 for Mailbox).
- Posisi menu Product/Pricing/Security — apakah di header langsung atau di dalam menu grid 9-titik — tidak tercatat; replika menaruhnya di menu grid.
- Perilaku menu grid 9-titik saat diklik — tidak tercatat.
- Posisi dan cara tampil video peluncuran/demo (embed vs tautan) — tidak tercatat.
- Status/ikon tiap item tugas di kartu produk — tidak tercatat.
- Warna hex — semua perkiraan visual dari rekaman Lapa, bukan nilai stylesheet.
- Layout tablet/mobile — belum terverifikasi.
- Halaman di balik login: aplikasi di clearledger98.example (gated) — hanya tampilan luarnya; isi aplikasi tidak bisa direplikasi.
- Konten dinamis: hitungan loop ("Currently looping: 10 people, 1 topic, 1 company") adalah snapshot saat observasi — di replika ditampilkan sebagai teks statis yang sama, dan dicatat di laporan verifikasi bahwa nilainya adalah snapshot, bukan live.
- Gambar/video berhak cipta (logo Mailbox inline, video peluncuran, gambar demo): tidak bisa disalin mentah — replika memakai pengganti paling mirip (teks "Mailbox" sebagai pengganti logo, tautan VideoTube) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Pill nav mengambang menumpuk/men-clip heading section saat di-scroll (terverifikasi observasi live 23 Nov 2026, Environment 2) — observasi layout, bukan animasi.
