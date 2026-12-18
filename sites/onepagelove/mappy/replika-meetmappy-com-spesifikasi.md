# SPESIFIKASI REPLIKA — VectorView Systems (vectorviewsystems.example)
# URL: https://vectorviewsystems.example
# JENIS SITUS: Company profile / landing page untuk aplikasi mind-mapping Mac (multi-page: homepage + indeks Guides + artikel guide)
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: onepagelove-research-2-2026-11-22.md (section "=== 6. VectorView Systems ===") dan
# onepagelove-fase-0-batch2-2026-11-22.md (entri 6. VectorView Systems).

---

## 1. IDENTITAS
- Nama situs: VectorView Systems
- URL: https://vectorviewsystems.example
- JENIS SITUS: Company profile / landing page untuk aplikasi mind-mapping Mac — homepage berupa presentasi scroll-jacked dengan slide warna penuh, ditambah section Guides/blog (indeks + artikel). Bukan toko, bukan portofolio, bukan SaaS.
- Judul halaman: tidak terekam verbatim saat observasi — lihat section 12.
- Tanggal observasi: 22 Nov 2026
- One Page Love: "VectorView Systems is a local mind-map app for macOS. Its landing page resembles an interactive presentation, with enormous typography, changing full-screen colors, a persistent rounded sidebar and tilted product cards revealed through scrolling." Love Letter #96. Tech: GSAP, React, Tailwind CSS; One Page Love lists Typeface: the Apple system font; Category: App, Landing Page; Style: Fun, Scroll Effects, Typographic; Color: Colorful, Orange, Yellow; published 28 Oct 2026.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN. Homepage satu halaman panjang (slide-slide dalam halaman, dicapai lewat sidebar/nav kiri dan anchor, mis. #founder) + halaman terpisah:
  - Homepage — https://vectorviewsystems.example — slide: founder, Think in connections (#why), Features (#features), Try it (#try), Pay once (#pricing), Questions (#faq), footer di bawah slide FAQ.
  - Indeks Guides — https://vectorviewsystems.example — 53 guides dalam 6 topik, dengan pencarian dan filter topik; tiap guide punya halaman artikel sendiri. Dicapai dari sidebar/footer ("Guides").
  - Satu artikel guide — judul "Mind mapping on a Mac" (dipilih dari daftar "Popular guides" di footer; isi artikel TIDAK terekam verbatim saat observasi — lihat section 12).
  - Halaman footer lain: About the app, Support, Privacy, Terms (Fase 0; slug tidak terverifikasi dari homepage — lihat section 12). Halaman-halaman ini TIDAK dibangun pada pass ini.
- Hierarki: homepage halaman primer; indeks Guides dan satu artikel guide halaman sekunder. Urutan replikasi: homepage, lalu indeks Guides, lalu satu artikel guide.
- Tautan eksternal: "Get VectorView Systems" mengarah ke App Store (Fase 0; URL App Store persis tidak terekam). "Download on the Mac App Store" di slide Pay once — URL persis tidak terekam.
- Tidak ada login/paywall — aplikasi pembelian satu kali, tanpa akun.
- Sifat konten: copy marketing STATIS plus indeks Guides yang bisa dicari/difilter. Homepage punya video autoplay tanpa suara (Fase 0; isi video tidak dideskripsikan di research file — lihat section 12). Tanpa audio/peta/3D. Bahasa Inggris saja. Tema terang, tanpa toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual)
- Tiap slide adalah warna penuh yang berbeda (perkiraan visual — research file tidak memberi hex):
  - Founder: oranye ~#FF6B1A (perkiraan)
  - Think in connections (#why): kuning mustard ~#D9A800 (perkiraan)
  - Features (#features): merah koral ~#FF5A4E (perkiraan)
  - Try it (#try): pink salmon ~#FF9E8A (perkiraan)
  - Pay once (#pricing): biru ~#3B82F6 (perkiraan)
  - Questions (#faq): kuning keemasan ~#F5C518 (perkiraan)
- Sidebar: putih, membulat (rounded), persisten.
- Teks: putih atau hitam, tergantung slide (headline raksasa putih di slide Why; teks gelap di kartu putih).
- Kartu: putih (kartu fitur miring, kartu FAQ miring, kartu harga).
- Demo editor: kanvas putih bertitik (dotted) dengan node berwarna — biru, kuning, oranye, pink.
- PENTING: label "#658CFF" yang tampil di panel colour picker demo editor adalah LABEL SWATCH di dalam demo, BUKAN kode palet situs — jangan dipakai sebagai warna situs.
- Tombol: hitam ("Get VectorView Systems" di sidebar).

## 4. TIPOGRAFI
- Display: sans-serif sangat besar, berat (heavy), rapat (tight) — dipakai untuk headline tiap slide ("Lectures are linear. Understanding isn't.", "The features I obsessed over.", "Go on, make a mess.", "Nobody likes subscriptions.", "Things you might be wondering.").
- Isi: sans-serif kecil dan polos — dipakai untuk tautan sidebar, body copy, teks kartu.
- Satu baris animasi typewriter ("I built", tertangkap di tengah pengetikan) di slide founder.
- One Page Love lists Typeface: the Apple system font — nama font tidak diverifikasi live; jangan klaim sebagai nilai stylesheet.
- Radius sudut: besar/membulat — sidebar putih membulat, kartu-kartu membulat.
- Bayangan: tidak dideskripsikan secara eksplisit di research file (lihat section 12).
- Garis pemisah: tidak dideskripsikan di research file (lihat section 12).

## 5. LAYOUT UMUM
- Homepage adalah presentasi scroll-jacked: tiap slide mengisi layar penuh dengan satu warna latar.
- Sidebar putih membulat PERSISTEN di kiri atas, selalu terlihat di semua slide.
- Slide dinavigasi dari sidebar (klik tautan memicu transisi pill warna raksasa) atau dengan scroll di dalam slide.
- Kartu-kartu (fitur dan FAQ) miring (tilted) dan muncul satu per satu saat scroll di dalam slide.
- Footer berada di bawah slide FAQ (di bagian bawah slide Questions), bukan halaman terpisah.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah; urutan slide sesuai sidebar):
1. Founder (#founder) — slide oranye; halaman TERBUKA di slide ini saat observasi (anchor #founder)
2. Think in connections (#why) — slide kuning mustard
3. Features (#features) — slide merah koral
4. Try it (#try) — slide pink salmon + demo mini editor
5. Pay once (#pricing) — slide biru + kartu harga
6. Questions (#faq) — slide kuning keemasan + kartu-kartu FAQ + footer di bawahnya
Indeks Guides (guides.html):
1. Header/sidebar yang sama dengan homepage (navigasi kembali ke homepage)
2. Judul indeks + pencarian + filter topik
3. Daftar guide (53 guides dalam 6 topik — hanya 6 judul yang terekam; lihat §7.3)
Artikel guide ("Mind mapping on a Mac"):
1. Navigasi kembali ke indeks Guides
2. Judul artikel
3. Isi artikel — TIDAK terekam verbatim (penanda jujur di build)

## 7. PER SECTION
### 7.1 Sidebar (persisten, kiri atas, semua slide homepage)
- Logo: "VectorView Systems" (kiri atas sidebar).
- Tautan, berurutan:
  - "Who made this?"
  - "Think in connections"
  - "Features"
  - "Try it"
  - "Pay once"
  - "Questions"
  - "Privacy & terms"
- Tombol hitam: "Get VectorView Systems".
- Bentuk: sidebar putih membulat, selalu terlihat.

### 7.2 Founder (#founder) — slide oranye
- Halaman terbuka di slide ini (#founder) saat observasi; slide hero pertama/teratas TIDAK terobservasi terpisah — lihat section 12.
- Teks, verbatim:
  - "I built" — baris animasi typewriter, tertangkap di tengah pengetikan (mid-type). Teks lengkap setelah "I built" TIDAK terekam — jangan dikarang.
  - "A map's a living thing, and every idea deserves a proper home."
  - "Hi, I'm Remy — a student who got tired of linear notes. So I built VectorView Systems, a mind-mapping app that thinks the way I do."
- Foto: kartu foto founder — sebagian besar kosong/putih saat observasi (gambar masih loading/pending).
- Latar: oranye penuh.

### 7.3 Think in connections (#why) — slide kuning mustard
- Headline raksasa putih, verbatim: "Lectures are linear. Understanding isn't."
- Isi lain di slide ini TIDAK terlihat saat observasi: slide hanya menunjukkan headline dan ruang kuning kosong di bawahnya — konten lebih lanjut di slide ini tidak terekam (lihat section 12).
- Latar: kuning mustard penuh.

### 7.4 Features (#features) — slide merah koral
- Judul, verbatim: "The features I obsessed over."
- Sub-teks, verbatim: "Made by Remy for visual learners."
- Lima kartu putih miring, muncul satu per satu saat scroll di dalam slide:
  1. "Keyboard friendly — Everything works from the keyboard. Tab through nodes, jump between branches, and never touch the mouse."
  2. "A full page in every node — Every node opens into a full page for notes, checklists, and long-form writing."
  3. "Equations & code — Write LaTeX equations and code blocks that actually look good."
  4. "Images & links attached — Drop in images, links, and files — they live right where you need them."
  5. "Folders for the chaos — Organise maps into folders, so the mess stays manageable."
- Latar: merah koral penuh.

### 7.5 Try it (#try) — slide pink salmon
- Judul, verbatim: "Go on, make a mess."
- Sub-teks, verbatim: "This is a tiny slice of the real editor — the desktop app is the full thing."
- Demo mini editor live di dalam browser: kanvas putih bertitik (dotted) dengan mind map:
  - "Study plan" (biru, selected/terpilih) bercabang ke "Lectures" (kuning), "Revision" (oranye), "Exam" (pink).
  - Tombol: "Auto layout".
  - Panel colour picker: label swatch "#658CFF" dan "Size 16".
  - Label "#658CFF" adalah label swatch di dalam demo, bukan kode palet situs.
- Latar: pink salmon penuh.

### 7.6 Pay once (#pricing) — slide biru
- Judul, verbatim: "Nobody likes subscriptions."
- Kartu harga:
  - "US$20 — One-time purchase"
  - "No subscription. No hidden fees. Just VectorView Systems, forever."
  - "Built for macOS"
  - "Every feature included"
  - "Your maps stay yours"
  - Tombol/tautan: "Get VectorView Systems" dan "Download on the Mac App Store".
- Latar: biru penuh.

### 7.7 Questions (#faq) — slide kuning keemasan
- Judul, verbatim: "Things you might be wondering."
- Kartu-kartu jawaban putih miring. DISKREPANSI HITUNGAN (dicatat di sini dan di section 12): research file menulis "seven tilted white answer cards" tetapi kemudian mencantumkan DELAPAN pasangan tanya-jawab. Spesifikasi ini memuat KEDELAPAN jawaban verbatim di bawah ini, mengikuti isi yang tercantum, bukan angka "seven":
  1. "Do I need an account or internet connection? — No VectorView Systems account or sign-in is required. You can make and edit maps and notes offline. A connection is needed for iCloud Drive or another synced folder, links you open, and App Store downloads or updates."
  2. "Does VectorView Systems have its own cloud sync? — VectorView Systems has no developer-operated cloud or account. Choose an iCloud Drive or other synced folder and that provider syncs it; I do not receive a second copy of your maps."
  3. "Where do my maps live? — Your map, notes and embedded images stay together in a .mindmap file in your library. Reveal it in Finder, copy it or back it up whenever you like. If you use more than one Mac, update VectorView Systems on each one before adding notes."
  4. "What can I put in a map? — Add text, images, links, formulas and code to your map, or expand any node into rich notes with headings and checklists. Open notes in the full window when you need more space. PDF export can include both the map and its notes."
  5. "Which computers are supported? — VectorView Systems works on Intel and Apple silicon Macs running macOS 13 or later. It is a Mac app, not an iPhone, iPad or Windows app."
  6. "Is it a subscription? — No. VectorView Systems is a one-time purchase with no recurring fee. Updates arrive through Apple, but I cannot promise every future major version will be included forever."
  7. "Does VectorView Systems use AI or collect analytics? — VectorView Systems focuses on mind mapping and note-taking and does not include AI features. It has no ads or developer analytics, and it never sends your maps or app usage to me."
  8. "How do refunds work? — Apple reviews Mac App Store refund requests and decides eligibility. If VectorView Systems itself is not working as described, email me and I'll help."
- Latar: kuning keemasan penuh.

### 7.8 Footer (di bawah slide FAQ)
- Teks, verbatim: "Made by Remy for visual learners."
- "Popular guides" — daftar judul guide (verbatim, dari footer):
  - "Mind mapping on a Mac"
  - "Mind maps for studying"
  - "Long notes in mind maps"
  - "No-subscription mind mapping"
  - "Outliner app alternatives"
  - "Whiteboard app alternatives"
- "Legal and contact" — tautan (teks verbatim):
  - "Guides"
  - "Email me"
  - "Support"
  - "Privacy policy"
  - "Terms of use"
- Alamat email "Email me", URL Support/Privacy/Terms: TIDAK terekam — lihat section 12.

### 7.9 Indeks Guides (guides.html)
- Total terobservasi: 53 guides dalam 6 topik (fakta dari Fase 0).
- Fitur: pencarian dan filter topik (Fase 0).
- Judul guide yang TEREKAM verbatim hanya 6 judul dari footer "Popular guides" (§7.8). Ke-47 judul lainnya TIDAK terekam — JANGAN dikarang; di build, jumlah total 53 dicatat sebagai fakta terobservasi dan judul yang tidak tercatat ditandai belum pasti.
- Nama keenam topik TIDAK terekam — JANGAN dikarang (lihat section 12).

### 7.10 Artikel guide — "Mind mapping on a Mac"
- Judul artikel: "Mind mapping on a Mac" (dari daftar "Popular guides").
- Isi artikel TIDAK terekam verbatim saat observasi. Build memakai struktur halaman artikel yang sama (navigasi kembali ke indeks, judul) + penanda jujur "[isi artikel tidak terekam verbatim saat observasi]". JANGAN karang isi artikel.

## 8. KOMPONEN & INTERAKSI
- Sidebar: PERSISTEN, selalu terlihat. Klik tautan sidebar memicu transisi lambat — slide yang keluar memudar (fade) dan sebuah pill raksasa berwarna (giant coloured pill) berisi nama section berikutnya mengembang memenuhi layar (terobservasi untuk "Think in connections", "Features", "Try it", "Pay once", "Questions").
- Typewriter: baris founder mengetik sendiri kata-per-kata (teramati 23 Nov 2026: saat load hanya "Hi," terlihat, lalu selesai menjadi "Hi, I'm Remy. I built VectorView Systems for my own messy head.").
- Kartu miring: kartu fitur (§7.4) dan kartu FAQ (§7.7) muncul satu per satu saat scroll di dalam slide.
- ArrowDown: TIDAK melakukan apa pun di slide Why (terobservasi).
- Mini editor: ter-render dengan node-node berwarna; TIDAK diedit saat observasi — perilaku edit, tombol "Auto layout", dan kontrol colour picker/size TIDAK terverifikasi (lihat section 12).
- Pencarian & filter topik di indeks Guides: keberadaannya terverifikasi (Fase 0); opsi filter dan perilaku persisnya TIDAK terekam detail (nama topik tidak terekam) — lihat section 12.
- State komponen: loading state teramati (kartu foto founder sebagian besar kosong/putih saat loading). Empty/no-data state, error state, disabled state: tidak ada/tidak teramati di situs ini. Hover state: tidak diverifikasi sistematis. Active/selected state: node "Study plan" (biru) berstatus selected di demo editor.
- Animasi transien: typewriter bersifat sementara (mengetik); jangan bekukan teks tengah-animasi selain "I built" yang memang terekam.

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 12 gerakan. Belum teramati: 4 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Transisi sidebar pill raksasa | klik | Klik tautan sidebar memicu transisi lambat: slide keluar memudar dan pill raksasa berwarna berisi nama section berikutnya mengembang memenuhi layar (terobservasi untuk "Think in connections", "Features", "Try it", "Pay once", "Questions") | tidak tercatat | Terverifikasi (sumber: riset) |
| 2 | Reveal kata-per-kata kalimat founder | auto | Saat load hanya "Hi," yang terlihat; kalimat selesai kata-per-kata selama rest ~5 detik menjadi penuh "Hi, I'm Remy. I built VectorView Systems for my own messy head." (klaim lama "I built" saja diperbarui — teks lengkap kini teramati) | tidak tercatat | Terverifikasi (observasi 23 Nov 2026) |
| 3 | Kartu fitur mengipas saat scroll | scroll | Kartu fitur dan kartu FAQ muncul satu per satu saat scroll di dalam slide; di section Features, scroll 1 halaman mengipasi kartu — "A full page in every node" meluncur ke atas menutupi "Keyboard friendly" (terlihat sebagian, terotasi, di belakangnya) | tidak tercatat | Terverifikasi (sumber: riset; observasi 23 Nov 2026) |
| 4 | ArrowDown tidak bereaksi | klik | Menekan ArrowDown tidak melakukan apa pun di slide Why (terobservasi) | tidak tercatat | Terverifikasi (sumber: riset) |
| 5 | Foto founder miring terungkap saat scroll | scroll | Scroll 1 halaman tetap di section founder tetapi menampilkan foto founder miring (kanan atas, "ME (Remy) …") | tidak tercatat | Terverifikasi (observasi 23 Nov 2026) |
| 6 | Lompat section-stepped ke overview mind-map | scroll | Scroll 3 halaman lagi melompat ke halaman overview mind-map: node pusat biru "VectorView Systems" dengan pill cabang "Who made this?", "Think in connections", "Privacy & terms", "Questions", "Features", node lain di bawah fold; nav kiri tetap pinned dan "Who made this?" di-highlight; scroll bersifat section-stepped, bukan kontinu bebas | tidak tercatat | Terverifikasi (observasi 23 Nov 2026) |
| 7 | Heading Features memudar ke pink pucat | scroll | Di section Features merah, scroll 0,5 halaman memudarkan heading "The features I obsessed over." menjadi pink pucat | tidak tercatat | Terverifikasi (observasi 23 Nov 2026) |
| 8 | Hover pill "Features" lift/shadow halus | hover | Hover pill merah "Features" di mind map menunjukkan lift/shadow halus di bawah pill itu saja; pill lain tidak menunjukkan shadow; tidak ada perubahan warna atau teks yang terlihat | tidak tercatat | Terverifikasi (observasi 23 Nov 2026) |
| 9 | Klik node "Features" navigasi ke #features | klik | Klik node "Features" menavigasi halaman — URL melewati #why dan menetap di #features, mendarat di section merah "The features I obsessed over." | tidak tercatat | Terverifikasi (observasi 23 Nov 2026) |
| 10 | Klik kartu fitur "A full page in every node" | klik | Kartu terlihat bisa diklik tetapi klik TIDAK menghasilkan perubahan terlihat — tanpa modal, ekspansi, atau navigasi dalam frame | tidak tercatat | TIDAK terverifikasi di observasi (observasi 23 Nov 2026) |
| 11 | Tanpa preloader | load | Tidak ada preloader text/logo/counter yang terlihat saat load | tidak tercatat | Terverifikasi (observasi 23 Nov 2026) |
| 12 | Tanpa gerakan kontinu setelah reveal | auto | Setelah reveal kalimat founder selesai, dua tampilan statis — tanpa video autoplay, marquee, drift, counter, atau rotasi yang terlihat | tidak tercatat | Terverifikasi (observasi 23 Nov 2026) |
| 13 | Video autoplay tanpa suara | auto | Disebut Fase 0; isi dan posisi video tidak dideskripsikan di research file; tidak terlihat dalam dua tampilan statis observasi 23 Nov (bukan bukti tidak ada) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati video autoplay, catat isi dan posisinya |
| 14 | Mini editor: edit node / "Auto layout" / colour picker | klik | Tidak diuji saat observasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: edit node, klik "Auto layout", ubah colour picker/size, catat perilakunya |
| 15 | Pencarian & filter topik Guides | klik | Keberadaannya terverifikasi (Fase 0); nama topik dan perilaku persisnya tidak terekam | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: gunakan pencarian dan filter topik, catat opsi dan hasilnya |
| 16 | Load langsung di anchor #founder | load | Halaman termuat langsung di anchor https://vectorviewsystems.example (teramati ulang 23 Nov 2026); apakah ada slide sebelum founder tetap tidak terobservasi terpisah | tidak tercatat | Terverifikasi (observasi 23 Nov 2026) |
## 9. ALUR (jika ada)
- Navigasi antar-slide: klik tautan sidebar → transisi pill raksasa → slide tujuan tampil.
- Alur pembelian: "Get VectorView Systems" / "Download on the Mac App Store" mengarah ke App Store — pembelian TIDAK dilakukan saat observasi; alur checkout App Store tidak teramati.
- Tidak ada form, keranjang, atau checkout di situs ini.
- Pencarian guide: ketik di kolom pencarian indeks Guides → hasil tersaring (perilaku persis tidak terekam detail; nama topik tidak terekam).

## 10. RESPONSIF
- Ukuran layar observasi tidak dicatat eksplisit di research file untuk situs ini. Layout desktop/tablet/mobile BELUM TERVERIFIKASI secara terpisah — jangan ditebak dari satu ukuran layar. (Tidak ada menu hamburger yang teramati; apakah muncul di mobile BELUM TERVERIFIKASI.)

## 11. YANG TIDAK ADA
- Tidak ada form apa pun di homepage (tidak ada form kontak, kotak pencarian di homepage, signup newsletter, form login).
- Tidak ada popup, modal, atau banner persetujuan cookie yang teramati selama kunjungan.
- Tidak ada newsletter, langganan, akun/login, keranjang, checkout, atau harga lain selain "US$20 — One-time purchase".
- Tidak ada pagination, "load more", atau infinite scroll yang teramati di homepage.
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang.
- Tidak ada tombol "back to top" yang teramati.
- Tidak ada video player dengan kontrol yang teramati (Fase 0 menyebut video autoplay tanpa suara — lihat section 12).

## 12. YANG BELUM PASTI
- Slide hero pertama/teratas TIDAK terobservasi terpisah — halaman terbuka langsung di anchor #founder saat observasi. Apakah ada slide sebelum founder, dan isinya apa, BELUM PASTI.
- Teks lengkap baris typewriter founder — TERAMATI 23 Nov 2026: "Hi, I'm Remy. I built VectorView Systems for my own messy head." (sebelumnya hanya "I built" yang terekam).
- Isi slide "Think in connections" selain headline "Lectures are linear. Understanding isn't." — tidak terlihat (ruang kuning kosong di bawah headline); konten lebih lanjut BELUM PASTI.
- Kartu foto founder: gambar tidak ter-render (sebagian besar kosong/putih saat observasi); isi foto BELUM PASTI.
- Diskrepansi hitungan FAQ: research file menulis "seven tilted white answer cards" tetapi mencantumkan delapan jawaban. Spesifikasi ini memuat delapan jawaban (§7.7) mengikuti isi yang tercantum. Jumlah kartu yang benar (7 atau 8) perlu dicek ulang di situs asli.
- Nama keenam topik Guides TIDAK terekam; 47 dari 53 judul guide TIDAK terekam; isi artikel "Mind mapping on a Mac" (dan artikel guide lainnya) TIDAK terekam — semuanya ditandai di build, jangan dikarang.
- Slug/URL halaman About the app, Support, Privacy, Terms TIDAK terverifikasi dari homepage; alamat email "Email me" TIDAK terekam; URL App Store persis untuk "Get VectorView Systems" / "Download on the Mac App Store" TIDAK terekam.
- Perilaku mini editor (edit node, tombol "Auto layout", colour picker "#658CFF" / "Size 16") TIDAK diuji saat observasi — hanya tampilan ter-render yang teramati.
- Kartu fitur terlihat bisa diklik tetapi klik kartu "A full page in every node" TIDAK menghasilkan perubahan terlihat dalam observasi 23 Nov 2026 (tanpa modal, ekspansi, atau navigasi) — apakah kartu memang tidak interaktif atau aksinya gagal teramati, BELUM PASTI.
- Video autoplay tanpa suara di homepage (disebut Fase 0): isi dan posisi video TIDAK dideskripsikan di research file — belum pasti.
- Nama-nama section di Fase 0 ("In essence, Features, Pricing, The founder, FAQ, Download") berbeda dari nama slide di research file ("Who made this?", "Think in connections", "Features", "Try it", "Pay once", "Questions") — pemetaan pastinya belum pasti; spesifikasi ini mengikuti research file (Fase 1) karena lebih detail.
- Judul halaman (title tag), bayangan (shadow), dan garis pemisah: tidak dideskripsikan di research file — belum pasti.
- Layout tablet/mobile — belum terverifikasi.
- Halaman di balik login/paywall: tidak ada — tidak ada halaman seperti itu di situs ini.
- Konten dinamis: tidak ada harga live/stok/feed; demo editor adalah demo statis di dalam halaman.
- Foto berhak cipta: foto founder (dan gambar lain bila ada) tidak bisa disalin mentah — replika memakai pengganti yang paling mirip (blok warna/siluet) dan mencatatnya sebagai perbedaan di laporan verifikasi.
