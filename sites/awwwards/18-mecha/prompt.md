# SyncHarbor Two

- **URL:** https://syncharbortwo.example
- **Gallery:** Awwwards
- **Type:** Company profile / landing page (perusahaan investasi: robotika & AI di industri legacy) — satu halaman panjang + halaman Blog
- **Author:** agot
- **Source:** DPS/prompt-library (18-mecha)

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
SyncHarbor Two (https://syncharbortwo.example) agar SAMA PERSIS 1:1 dengan situs
aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku —
tanpa menambah, mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. Teks yang aslinya huruf kapital semua tetap huruf kapital semua.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Jangan ubah ejaan apa pun yang teramati di situs live.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "25%" jangan jadi "25,0%". "$16K" jangan jadi
  "$16.000". "25,000+" ditulis dengan koma, bukan "25000+".
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. JANGAN mengarang isi halaman Blog — halaman
  itu tidak terobservasi.
- JANGAN UBAH MODEL INTERAKSI. Baris investasi aslinya tautan placeholder "#" — jangan
  dibuat halaman detail. Semua stat tampil sekaligus — jangan dibuat accordion atau
  count-up. Grafis "M" wireframe aslinya berputar — jangan dibuat gambar statis yang
  dibekukan, dan jangan bekukan animasi transien apa pun.
- JANGAN UBAH ARSITEKTUR HALAMAN. Satu halaman panjang + halaman Blog tetap begitu;
  jangan jadikan satu halaman panjang saja, jangan tambah halaman.
- JANGAN PINDAH ELEMEN. "AUTOMATED SORTATION 76%" milik NEXTCYCLE RECOVERY — jangan
  dipindah/duplikasi ke KNEADWELL. Angka kecil "100" tetap di atas teks halaman, jangan
  dipindah ke footer.
- JANGAN UBAH BERAT FONT. Serif headline aslinya elegan (bukan heavy) — jangan dibuat
  extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Grafis "M" wireframe yang berputar harus tetap
  bergerak.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Grafis dan gunakan mockup atau gambar generated sebagai pengganti foto
  verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
SyncHarbor Two (SyncHarbor Two Capital) — https://syncharbortwo.example (URL staging Webflow, seperti
ditautkan Awwwards). Company profile / landing page (perusahaan investasi: robotika &
AI di industri legacy). SOTD 31 Oct 2026, 7.28/10; DEV AWARD 7.27/10. Creator:
broadlab.example PRO, Gustaw Lenart. Deskripsi Awwwards: "SyncHarbor Two deploys physical
automation into legacy industries. We created strategy, branding, and web design for
them." Teknologi: GSAP, Three.js, Webflow. Kategori Awwwards: Business & Corporate,
Technology, Animation, Parallax, Microinteractions, Footer Design. Elemen yang disorot:
Hero, Illustration, Overview, Ditter (Illustration), Scroll, Mobile.

## 2. PETA SITUS
Pada dasarnya SATU HALAMAN PANJANG + SATU HALAMAN TERPISAH (Blog). Tidak ada
login/paywall. Homepage — https://syncharbortwo.example — nav berupa anchor in-page:
INVESTMENTS → #investments, TEAM → #teams, CONTACT → #contact; BLOG → /blog. Blog —
https://syncharbortwo.example — indeks Blog dengan halaman child post blog (ISI
TIDAK TEROBSERVASI). Baris investasi berupa tautan placeholder "#". Tautan eksternal
yang tercatat: NEXTCYCLE.EXAMPLE, KNEADWELL.EXAMPLE, tautan LinkedIn tiap anggota tim
(URL tidak tercatat), hello@syncharbortwo.example. Konten sebagian besar STATIS; elemen dinamis:
baris jam/tanggal live dan grafis "M" wireframe bergaya 3D yang berputar di hero
(detail jam/tanggal TIDAK tercatat di Fase 1). Tidak ada video, audio, peta, atau
embed. Bahasa Inggris saja. Desain terang saja, tanpa toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual)
Latar putih #FFFFFF dan abu-biru pucat #E9EDEF (palet yang dipublikasikan Awwwards);
teks utama dan line art hitam; logo "M" kecil hitam/biru/abu; blok aksen magenta/
burgundy gelap (perkiraan ~#7A1E3C–#8E244D) untuk blok "Join the revolution".

## 4. TIPOGRAFI
Tiga gaya (tidak ada nama font yang dipublikasikan — jangan karang nama font):
(1) Serif besar elegan — headline manifesto. (2) Sans-serif geometris mirip stencil —
wordmark "SyncHarbor Two" dan "M" wireframe. (3) Sans-serif kecil polos uppercase — navigasi,
label, body.

## 5. LAYOUT UMUM
Hero TERBAGI (split) dua kolom: kiri "M" wireframe + indeks investasi di kakinya;
kanan manifesto. Header satu baris: wordmark "SyncHarbor Two" kiri, nav kanan. Perilaku header
saat scroll, lebar maksimum, padding sisi, dan jarak antar-section TIDAK tercatat —
lihat §12.

## 6. URUTAN SECTION (homepage, atas ke bawah)
Header → Hero (split) → Investments (01 NEXTCYCLE RECOVERY, 02 KNEADWELL, 03 THE
NON-FICTION REVOLUTION) → Team (kalimat pembuka + 6 anggota) → Contact/footer
(kalimat ajakan + form + "PRIVACY POLICY" + "hello@syncharbortwo.example"). Halaman Blog:
urutan section TIDAK terobservasi.

## 7. PER SECTION (teks verbatim)
### Header
Kiri: wordmark "SyncHarbor Two". Kanan: nav "INVESTMENTS" / "TEAM" / "CONTACT" / "BLOG"
(tombol berkotak). Tautan "Join the revolution" juga ada di atas (area header di DOM).
Angka kecil "100" muncul di atas teks halaman (posisi/fungsi tidak tercatat).

### Hero (split)
Kolom kiri: "M" wireframe/line-art 3D besar (berputar); di kakinya indeks investasi:
"INVESTMENTS" / "01 NEXTCYCLE RECOVERY" / "02 KNEADWELL" / "03 THE NON-FICTION REVOLUTION".
Kolom kanan: label "MANIFESTO" (dengan ikon chip); headline (serif besar elegan):
"Robotics will knock over the global economy. SyncHarbor Two deploys physical automation into legacy industries";
dua pil tertaut "PE DISCIPLINE" dan "VC UPSIDE"; blok magenta/burgundy gelap kanan
bawah: "Join the revolution". CATATAN KONFLIK: di screenshot, headline terbaca
"The non-fiction revolution." di thumbnail Awwwards; di situs live, headline manifesto
adalah kalimat robotics di atas. Ikuti situs live.

### Investments — 01 NEXTCYCLE RECOVERY
"NEXTCYCLE RECOVERY" — "NEXTCYCLE.EXAMPLE" — "WASTE MANAGEMENT / ROBOTICS & AI" —
"NEXTCYCLE RECOVERY. SyncHarbor Two Capital's NEXTCYCLE RECOVERY uses AI and robotics to boost recycling. In eight months, automation raised recovery by 25%, cut manual work, halved Millbrook plant staff, and Verdant Haul saves $1M monthly with real-time data. Read more."
Stat: "INCREASE IN MATERIAL RECOVERY RATE 25%" / "HEADCOUNT REDUCTION 52%" /
"AUTOMATED SORTATION 76%".

### Investments — 02 KNEADWELL
"KNEADWELL" — "KNEADWELL.EXAMPLE" — "HEALTHCARE / DEEPTECH" —
"KNEADWELL. KNEADWELL is a Port Ellery-based startup that developed the world's first AI-automated massage platform using 3D body mapping. It scales high-end wellness by digitizing human touch, removing the labor constraints of traditional therapy. Read more."
Stat: "MASSAGES DELIVERED 25,000+" / "MONTHLY PARTNER REVENUE $16K" /
"GUEST SATISFACTION RATE 92%" / "ESTIMATED AUDIENCE REACH 478M" /
"SOCIAL MEDIA SENTIMENT POSITIVE".
PENTING: tampilan teks juga mengulang "AUTOMATED SORTATION 76%" di bawah KNEADWELL;
angka itu milik NEXTCYCLE RECOVERY dan diperlakukan sebagai duplikasi tampilan teks,
BUKAN stat KNEADWELL — JANGAN masukkan ke KNEADWELL.

### Investments — 03 THE NON-FICTION REVOLUTION
"THE NON-FICTION REVOLUTION" — "VENTURE CAPITAL / ROBOTICS / SyncHarbor Two" —
"The non-fiction revolution. SyncHarbor Two buys and builds operationally complex businesses in fragmented industries, deploying automation and physical AI to drive growth and harden operations. Built for venture-scale returns with private equity risk profiles."
Pilar: "PHYSICAL AUTOMATION" / "INDUSTRIAL SCALE" / "OPERATIONAL BUSINESSES" /
"GROWTH" / "ASSET LONGEVITY" / "PROVEN".

### Team
Kalimat pembuka: "The edge isn't the thesis. It's the people executing it."
1. ROWAN MACKLIN, FOUNDING PARTNER (LinkedIn): "First investor in Orbitlane (unicorn in ~2 years). Joined Rydr in 2010 as third employee and scaled engineering to 5000+." Tag: ANGEL INVESTOR, 100+ TRANSACTIONS, ORBITLANE FIRST INVESTOR, RYDR FOUNDING ENGINEER, RACEFOIL CO-OWNER, SOLSTICE VENTURES PARTNER.
2. MILES SWANSON, FOUNDING PARTNER (LinkedIn): "Co-founded Rydr's Self-Driving Vehicles Group. Led acquisition of robotics teams and robotaxi strategy. Led Applied Math & engineering across carpooling and routing." Tag: ANGEL INVESTOR, 100+ TRANSACTIONS, SOLSTICE GROUP MANAGING PARTNER, SYNAPTA TECHNICAL STAFF MEMBER, RYDR ENGINEER, SOLSTICE VENTURES PARTNER.
3. GIDEON WALSH, MANAGING PARTNER, PE (LinkedIn): "Managing Partner at SyncHarbor Two Capital. 20 years in investing and finance. Former CDO at Tamsin & Dorr Partners with 400+ acquisitions." Tag: TAMSIN & DORR PARTNERS PRIVATE EQUITY, CLIFFSIDE CAPITAL PARTNERS CONSOLIDATION, KVR TRANSACTION SERVICES, UNIVERSITY OF NORTHMERE EDUCATION, 400+ ACQUISITIONS, STRATEGIC GROWTH.
4. DEV CORTEZ, PARTNER, OPERATIONS, ROBOTICS, AI (LinkedIn): "Partner at SyncHarbor Two Capital focused on AI, startups, and M&A. Co-founded multiple AI companies. Former CPO at Pylon's AI division and EIR at Alder Institute for AI." Tag: PYLON AI OPERATIONS, AIA RESEARCH OPERATIONS, PROXIMA AI ROBOTICS, GRAPHITE MANUFACTURING, STANMORE UNIVERSITY EDUCATION.
5. CASEY KELLAND, PRINCIPAL PRIVATE EQUITY (LinkedIn): "Principal at SyncHarbor Two Capital leading Finance & Operations. 10+ years in investing and capital markets. Former Director at Relay Automation and Waybill." Tag: SOLSTICE GROUP COO, RELAY AUTOMATION FINANCE DIRECTOR, WAYBILL DEVELOPMENT DIRECTOR, CK CAPITAL PARTNERS PRIVATE EQUITY ASSOCIATE, RVD CAPITAL MARKETS ANALYST.
6. MARTIN GOLDING, FOUNDING ADVISOR (LinkedIn): "Founder & CEO of GridSpire Capital ($1.5B+ AUM). Former Harrow Lyle executive and systems engineer in energy industry." Tag: GRIDSPIRE CAPITAL CO-FOUNDER & CEO, HARROW LYLE VICE PRESIDENT, SORREL & LIND SYSTEMS ENGINEER, HUDSON GATE SCHOOL MBA GRADUATE, UNIVERSITY OF VALMARIN B.S. SYSTEMS ENGINEERING.

### Contact / footer
Kalimat ajakan: "Invest with us, share an opportunity, or make an inquiry."
Form: field "NAME*" / "EMAIL*" / "MESSAGE" + tombol "Send message" (tidak diisi/dikirim).
Tautan/teks lain: "PRIVACY POLICY", "hello@syncharbortwo.example".

### Halaman Blog (/blog)
TIDAK terobservasi. Judul post, tanggal, author, ringkasan, dan isi post TIDAK tercatat.
JANGAN dikarang — bangun hanya kerangka indeks yang ditandai belum terverifikasi.

## 8. KOMPONEN & INTERAKSI
- Nav berkotak: INVESTMENTS/TEAM/CONTACT anchor in-page; BLOG menuju /blog.
- "M" wireframe: grafis line-art 3D yang berputar di hero.
- Pil "PE DISCIPLINE" / "VC UPSIDE": pil tertaut (tujuan tautan TIDAK tercatat).
- Blok "Join the revolution": blok magenta kanan bawah hero + tautan di atas (tujuan TIDAK tercatat).
- Kartu investasi: baris berupa tautan placeholder "#" — tidak ada halaman detail.
- Kartu tim: tautan "(LinkedIn)" per anggota (URL tidak tercatat).
- Form kontak: tidak diisi/dikirim; perilaku submit TIDAK terverifikasi.
### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 7 gerakan. Belum teramati: 9 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Preloader wordmark "SyncHarbor Two" + counter | load | Preloader berupa wordmark "SyncHarbor Two" raksasa terpotong dengan counter di kiri bawah; screenshot pertama menunjukkan "65", 5 detik kemudian terbaca "100" dan hero sepenuhnya ter-reveal | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 2 | Reveal hero setelah preloader | load | Hero ("Robotics will knock over the global economy.") ter-reveal penuh saat counter preloader mencapai "100" | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 3 | "M" wireframe 3D berputar di hero | auto | Klaim Fase 0: grafis line-art 3D "M" berputar di hero. Observasi live 23 Nov: logo "M" 3D putih berada di orientasi identik di screenshot berjarak 5 detik — tidak terlihat berputar saat rest | tidak tercatat | TIDAK terverifikasi di observasi (sumber: observasi live 23 Nov 2026) |
| 4 | Jam/tanggal live di hero | waktu | Fase 0 mencatat baris jam/tanggal live di hero; format, posisi, zona waktu, dan apakah berdetak tidak tercatat di riset Fase 1, dan tidak terkonfirmasi ulang di observasi 23 Nov 2026 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: periksa apakah baris jam/tanggal live ada di hero, format dan posisinya, dan apakah berdetak |
| 5 | Daftar investasi kiri pinned saat scroll | scroll | Daftar investasi kiri (01 NEXTCYCLE RECOVERY / 02 KNEADWELL / 03 THE NON-FICTION REVOLUTION) pinned sementara kolom kanan scroll melewati foto besar dan statistik, lalu ke section tim ("The edge isn't the thesis. It's the people executing it.") | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 6 | Ganti panel investasi saat klik item daftar | klik | Klik "02 KNEADWELL" mengganti panel kanan seketika ke "KNEADWELL" ("25,000+ Massages Delivered", "$16k Monthly Partner Revenue", "92% Guest Satisfaction Rate") dan item list menjadi bold/underline | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 7 | Hover "M" 3D: kursor kotak hitam, tanpa rotasi | hover | Hover "M" 3D tidak menyebabkan perubahan rotasi; kursor menjadi penanda kotak hitam kecil | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 8 | Nav "INVESTMENTS" state aktif | hover | Nav "INVESTMENTS" hitam/putih secara default (state aktif), tanpa perubahan hover yang berbeda yang teramati | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 9 | Gambar KNEADWELL tidak autoplay | load | Gambar KNEADWELL membawa tombol play (oktagon biru muda dengan ▷|) tetapi video TIDAK autoplay — gambar diam saat rest | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 10 | Klik tombol play video KNEADWELL | klik | Tombol play pada gambar KNEADWELL tidak diuji saat observasi 23 Nov 2026 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tombol play dan amati apakah video memutar |
| 11 | Klik nav TEAM / CONTACT / BLOG | klik | Klik nav TEAM / CONTACT / BLOG tidak diuji saat observasi 23 Nov 2026 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tiap nav dan amati navigasi/scroll yang terjadi |
| 12 | Submit form kontak | klik | Submit form kontak tidak diuji saat observasi 23 Nov 2026 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: isi dan kirim form, amati pesan sukses/error |
| 13 | Parallax scroll | scroll | Awwwards mendeskripsikan halaman sebagai parallax-driven; tidak ada parallax yang digerakkan scroll yang terverifikasi spesifik di sesi ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll halaman dan amati efek parallax per section |
| 14 | Count-up stat investasi | scroll | Tidak ada count-up stat investasi yang terverifikasi; semua stat investasi tampil statis di tampilan akhir | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll ke stat investasi dan amati apakah angka menghitung naik |
| 15 | Teks scramble/glitch | scroll | Tidak ada scramble/glitch yang teramati di situs ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: periksa apakah ada teks scramble/glitch saat scroll |
| 16 | Carousel / filter / pagination / accordion | klik | Tidak ada carousel, filter, pagination, atau accordion yang terverifikasi di situs ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: periksa apakah ada carousel, filter, pagination, atau accordion |

## 9. ALUR
Tidak ada alur keranjang/checkout/pencarian. Satu-satunya alur: navigasi anchor
(menu → section; BLOG → /blog) dan form kontak (NAME* / EMAIL* / MESSAGE →
"Send message") — langkah setelah submit TIDAK terverifikasi.

## 10. RESPONSIF
Ukuran viewport observasi TIDAK tercatat. Layout tablet/mobile BELUM TERVERIFIKASI —
jangan ditebak dari desktop.

## 11. YANG TIDAK ADA
Tidak ada jumlah investasi, ukuran dana, atau harga di homepage (angka $1M, $16K, dan
$1.5B+ AUM adalah angka perusahaan yang dikutip di copy, bukan harga). Tidak ada
loader/preloader, popup, modal, banner cookie, newsletter signup, akun/login, keranjang,
checkout, pagination/load more/infinite scroll, filter/sort/search, video player, audio,
peta, pengalih bahasa, atau toggle gelap/terang yang tercatat. Tidak ada halaman detail
investasi (hanya tautan placeholder "#").

## 12. YANG BELUM PASTI
- Halaman BLOG (/blog) tidak dibuka — isi post tidak diketahui; jangan dikarang.
- Form kontak tidak dikirim — placeholder tiap field dan perilaku submit tidak diketahui.
- Fase 0 menyebut "baris jam/tanggal live" di hero — Fase 1 tidak mencatat format,
  posisi, atau zona waktunya; jangan karang formatnya. Posisi/fungsi angka kecil "100"
  juga tidak tercatat.
- Headline hero: thumbnail Awwwards menampilkan "The non-fiction revolution." sedangkan
  situs live menampilkan kalimat robotics — ikuti situs live.
- Judul halaman (title tag), meta, dan favicon: tidak tercatat.
- Perilaku header saat scroll, lebar maksimum, padding sisi, jarak antar-section, radius
  sudut, bayangan, dan garis pemisah: tidak tercatat.
- Tujuan tautan pil "PE DISCIPLINE" / "VC UPSIDE" dan "Join the revolution": tidak tercatat.
- URL profil LinkedIn tiap anggota tim: tidak tercatat.
- Ada/tidaknya foto anggota tim dan foto/ilustrasi investasi: tidak dideskripsikan.
- Tujuan tautan "PRIVACY POLICY" (URL halaman legal): tidak tercatat.
- Baris copyright, alamat, nomor telepon, dan tautan sosial di footer (bila ada): tidak tercatat.
- Layout tablet/mobile: belum terverifikasi.
- Parallax/microinteraction spesifik (selain rendering layout): tidak terverifikasi spesifik.
- Elemen "Ditter (Illustration)" yang disorot Awwwards: tidak dijelaskan di research file.
- Foto/ilustrasi berhak cipta: tidak bisa disalin mentah — pakai pengganti paling mirip
  dan catat sebagai perbedaan.
- Revisi 23 Nov 2026 (observasi live): panel KNEADWELL mengulang "AUTOMATED SORTATION 76%"
  — stat yang sama dengan NEXTCYCLE RECOVERY (tampak data copy-paste); gambar KNEADWELL
  membawa tombol play (oktagon biru muda dengan ▷|) tetapi video TIDAK autoplay — gambar
  diam saat rest; klik tombol play belum diuji. Klaim Fase 0 bahwa "M" wireframe berputar
  TIDAK terverifikasi di observasi live 23 Nov (logo "M" diam di screenshot berjarak
  5 detik, hover tidak mengubah rotasi) — lihat §8A baris 3.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah" di luar spesifikasi.
- Homepage: satu halaman panjang sesuai urutan section di atas (hero split + investments 01–03 + team 6 orang + contact form).
- Halaman Blog: bangun sebagai halaman terpisah dengan header yang sama; isi post tidak terobservasi — JANGAN dikarang, tandai sebagai belum terverifikasi.
- Teknologi: HTML + CSS + JS (framework bebas). Satu file per halaman, self-contained.
- Konten dinamis (jam/tanggal live): bangun sebagai jam live generik sesuai catatan Fase 0, dan catat di laporan verifikasi bahwa format/posisinya tidak terverifikasi dari Fase 1.
- Foto/gambar berhak cipta: pakai pengganti paling mirip (line-art "M" yang digambar ulang, siluet/gradien untuk foto tim), catat sebagai perbedaan di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas (Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah, tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi, tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-mecha-xyz-webflow-io-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-mecha-xyz-webflow-io-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-mecha-xyz-webflow-io-final.md` — file ini.
4. Replika hasil build: `mecha-xyz-webflow-io/index.html`, `mecha-xyz-webflow-io/blog.html`.
