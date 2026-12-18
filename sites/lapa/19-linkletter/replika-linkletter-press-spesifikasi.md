# SPESIFIKASI REPLIKA — Ledgerly Two
# URL: https://ledgerlytwo.example
# JENIS SITUS: SaaS/dashboard (layanan yang menyimpan artikel dan mencetaknya sebagai digest kertas)
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/design-prompts/lapa-research-2-2026-11-22.md (section 9, observasi live
# 22 Nov 2026, 16:27–16:35 WIB) dan ~/workspace/replika-website/lapa-fase-0-batch2-2026-11-22.md
# (section 9, Fase 0, 22 Nov 2026, 19:06–19:08 WIB). SATU-SATUNYA sumber fakta observasi.
# Lapa: https://ledgerlytwo.example

---

## 1. IDENTITAS
- Nama situs: Ledgerly Two (ditulis "Ledgerly Two" pada logo/nav/footer; ditulis "Ledgerly Two" pada subcopy hero dan jawaban FAQ — kedua ejaan dipakai di situs live, jangan diseragamkan).
- URL: https://ledgerlytwo.example
- JENIS SITUS: SaaS/dashboard — layanan yang menyimpan artikel dan mencetaknya sebagai digest kertas. Bukan toko, bukan blog, bukan portofolio, bukan company profile biasa.
- Lapa (galeri sumber): Categories Productivity, Design, Software, Lifestyle, Illustration. Colors: White, Orange. Typeface listed: Generic Sans. Collection: Sans-Serif. Published: 2026. Gallery tabs: Home, OG Image. Description (Lapa): "Save articles as you read. Ledgerly Two typesets them into one issue. $9 for a 50-page emailed PDF."
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page). Menu atas: On paper, How it works, About, FAQs, Add to Browser (tautan eksternal Browser Extension Store). Footer: Contact, Support, Privacy Policy, Terms of Use. Konten FAQ juga tampil sebagai accordion di homepage.
- Halaman utama (ditiru dulu): Homepage — https://ledgerlytwo.example
- Halaman 2: On paper — dicapai dari menu atas "On paper". Isi halaman ini TIDAK terekam verbatim dalam observasi (hanya label nav yang terverifikasi) — lihat §12.
- Halaman 3: How it works — dicapai dari menu atas "How it works". Isi halaman ini TIDAK terekam verbatim dalam observasi (hanya label nav yang terverifikasi) — lihat §12.
- Halaman 4: About — dicapai dari menu atas "About". Isi halaman ini TIDAK terekam verbatim dalam observasi; halaman ini TIDAK dibangun dalam pass ini (hanya homepage + On paper + How it works yang dibangun) — lihat §12.
- Halaman 5: FAQs — dicapai dari menu atas "FAQs"; konten FAQ tampil sebagai accordion di homepage (lihat §7.9).
- Hierarki: Home → On paper / How it works / About / FAQs. Urutan replikasi: Homepage, lalu On paper, lalu How it works.
- Di balik login/paywall: layanan baca/cetak itu sendiri (akun / ekstensi Browser) — hanya tampilan luar yang bisa direplikasi; isi layanan di balik login TIDAK dibangun.
- Tautan eksternal: "Add to Browser" → Browser Extension Store (URL ekstensi persis TIDAK terverifikasi — lihat §12).
- Sifat konten: marketing STATIS (teks tetap). Tidak ada harga live, stok, feed, atau data API di homepage. Tidak ada video, audio, peta, 3D, atau embed. Bahasa: Inggris saja, tidak ada pengalih bahasa. Tema krem/serif terang; tanpa toggle dark mode.

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: putih ~#FFFFFF (perkiraan)
- Teks utama: cokelat gelap/hitam ~#2B2320–#1F1A17 (perkiraan) — teks dan tombol pill cokelat gelap
- Tombol pill: cokelat gelap ~#3A2E28 (perkiraan), teks putih di atasnya
- Kartu FAQ: abu hangat terang ~#F4EFE8–#F5F1EC (perkiraan)
- Teks: hitam (teks isi hitam, sesuai catatan observasi)
- Warna oranye: dicantumkan Lapa ("Colors: White, Orange") TAPI TIDAK terlihat di hero saat capture — tidak ada elemen oranye yang terverifikasi live. JANGAN pakai oranye sebagai aksen utama. Lihat §12.
- Tidak ada kode hex dari sumber mana pun — semua hex di atas adalah perkiraan visual.

## 4. TIPOGRAFI
- Headline besar: SERIF (teramati live). Nama font serif TIDAK teramati — jangan dikarang namanya; pakai serif yang mirip.
- Body copy: sans-serif regular (teramati live). Nav dan label kecil: sans-serif kecil.
- Lapa mencantumkan typeface: Generic Sans. Catatan observasi: "No font name invented" — nama font serif headline tidak dicantumkan.
- Berat font: headline serif berat regular/medium (teramati); body regular; nav/label kecil regular. Jangan menebak berat — catat yang teramati.
- Radius sudut: tombol pill membulat penuh (tombol "Build your first Ledgerly Two" dan "Add to Browser" berbentuk pill). Kartu FAQ bersudut membulat lembut (perkiraan).
- Bayangan: tidak terverifikasi — jangan ditambah bayangan yang mencolok.

## 5. LAYOUT UMUM
- Halaman putih, layout terpusat (hero di tengah), container konten dengan lebar sedang; section ditumpuk vertikal dari atas ke bawah.
- Header: satu baris — logo kiri, menu tengah, tombol "Add to Browser" kanan.
- Jarak antar-section: section dipisah dengan ruang putih yang lega; tidak ada garis pemisah tebal yang tercatat.
- Lebar maksimum container, padding sisi, dan jarak antar-section persis TIDAK tercatat dalam observasi — nilai yang dipakai di replika adalah pendekatan, lihat laporan verifikasi.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Header / navigasi (logo "Ledgerly Two" kiri; menu "On paper", "How it works", "About", "FAQs"; kanan tombol pill gelap "Add to Browser")
2. Hero (tengah): headline + subcopy + tombol pill "Build your first Ledgerly Two" + catatan "First one's on us — no sign-up, 3 minutes." + gambar "A Ledgerly Two issue tucked into its envelope"
3. "Trusted by learners at" — strip logo (NIT, Pinboard Co, Bayview University, University of Northgate, SouthMark Equity Partners, Attic Orbital)
4. "The web is built for discovery, not deep reading." (section niat/intention)
5. "Ledgerly Two brings back reading with intention" — tiga istilah ("Made to mark up", "Curated by you", "Reads like a book") + tombol "Add to Browser" + gambar carousel "A Ledgerly Two issue open on a desk, marked up by hand" (tombol "Go to slide 1 / 2 / 3")
6. Testimoni — ""The single most useful addition to my daily workflow."" + "Laurel Franco, AI Safety @ Pinboard Co" + "Trusted by engineers, researchers, and self-learners" + tombol "Add to Browser"
7. "Designed to be read, then re-read" — alur 4 langkah (Add anything using the Ledgerly Two extension / Queue / Ship whenever you're ready / Read)
8. "The Next Evolution of the Reading List" — founder story ("Hi, my name is Pranav." …) + tanda tangan + potret + "Pranav Sethi, Founder, Ledgerly Two" + tombol "Build your first Ledgerly Two"
9. "FAQs" — accordion 8 pertanyaan (pertanyaan pertama expanded)
10. Footer — logo "Ledgerly Two", "Contact", "Support", "Privacy Policy", "Terms of Use", "© 2026. Eastern Cell Labs Inc. All Rights Reserved."
Halaman On paper: header + footer sama dengan homepage; isi halaman TIDAK terekam verbatim (lihat §12).
Halaman How it works: header + footer sama dengan homepage; isi halaman TIDAK terekam verbatim (lihat §12).

## 7. PER SECTION
### 7.1 Header / navigasi (semua halaman)
- Kiri: logo "Ledgerly Two" — berupa GAMBAR (image, pending saat capture pertama, belum terlihat). Di replika dipakai teks "Ledgerly Two" sebagai pengganti, dicatat sebagai perbedaan.
- Tengah, berurutan: "On paper" / "How it works" / "About" / "FAQs".
- Kanan: tombol pill gelap "Add to Browser" (tautan eksternal Browser Extension Store; URL persis tidak terverifikasi).
- Tidak ada: kolom pencarian, ikon keranjang/akun, pengalih bahasa, hamburger (di desktop), jam live.

### 7.2 Hero (tengah)
- Headline (serif besar, tengah): "For the reading you've been meaning to do."
- Subcopy: "Ledgerly Two turns your open tabs into a beautifully typeset digest — ready to enjoy at leisure"
- Tombol: pill cokelat gelap "Build your first Ledgerly Two".
- Catatan di bawah tombol: "First one's on us — no sign-up, 3 minutes."
- Di bawahnya: gambar "A Ledgerly Two issue tucked into its envelope" (pending/blank saat capture pertama — placeholder, catat di §12).
- Tombol lain: TIDAK ADA di hero.

### 7.3 "Trusted by learners at"
- Label: "Trusted by learners at"
- Logo (gambar, pending saat capture pertama — placeholder berlabel): NIT, Pinboard Co, Bayview University, University of Northgate, SouthMark Equity Partners, Attic Orbital.
- Tidak ada teks lain di section ini.

### 7.4 "The web is built for discovery, not deep reading."
- Heading: "The web is built for discovery, not deep reading."
- Teks: "The web serves you the next thing, never helps you finish the last."
- Teks: "Right-click any page to add it to your queue, we make it a print ready."
- Tidak ada tombol di section ini (sesuai catatan).

### 7.5 "Ledgerly Two brings back reading with intention"
- Heading: "Ledgerly Two brings back reading with intention"
- Paragraf pembuka (TERPOTONG di data halaman, salin apa adanya): "Ledgerly Two takes the pages you've saved and typesets them into one uniform issue. The same articles…"
- Tiga istilah, masing-masing judul + deskripsi verbatim:
  1. "Made to mark up" — "Wide margins and real paper, so you can underline, highlight, and take notes."
  2. "Curated by you" — "Every page is something you chose, not an algorithm."
  3. "Reads like a book" — "Every source, from a newsletter to a PDF, reset into one clean, consistent design."
- Tombol: "Add to Browser".
- Gambar: "A Ledgerly Two issue open on a desk, marked up by hand", dengan tombol carousel "Go to slide 1 / 2 / 3" (3 slide; isi slide 2 dan 3 TIDAK terekam — lihat §12).

### 7.6 Testimoni
- Kutipan (verbatim, termasuk tanda kutip ganda di dalam): ""The single most useful addition to my daily workflow.""
- Atribusi: "Laurel Franco, AI Safety @ Pinboard Co"
- Baris: "Trusted by engineers, researchers, and self-learners"
- Tombol: "Add to Browser".

### 7.7 "Designed to be read, then re-read"
- Heading: "Designed to be read, then re-read"
- Paragraf pembuka (TERPOTONG di data halaman, salin apa adanya): "Add articles as you browse. We typeset it into one issue and email it to you as a PDF, ready to read…"
- Empat langkah, berurutan:
  1. "Add anything using the Ledgerly Two extension" — gambar: extension showing a queued issue. (Tidak ada deskripsi teks yang terekam untuk langkah ini.)
  2. "Queue" — "One click saves articles to your Queue, even posts from your paid subscriptions" — gambar: printed issue contents page.
  3. "Ship whenever you're ready" — (tidak ada deskripsi teks atau gambar yang terekam untuk langkah ini.)
  4. "Read" — "Every article is typeset and formatted into your own Ledgerly Two, offline ready." (Tidak ada gambar yang terekam untuk langkah ini.)
- Tidak ada tombol di section ini (sesuai catatan).

### 7.8 "The Next Evolution of the Reading List" (founder story)
- Heading: "The Next Evolution of the Reading List"
- Cerita founder — salin APA ADANYA, kalimat-kalimat TERPOTONG di data halaman ditandai "…" persis seperti di catatan observasi. JANGAN dilengkapi, JANGAN diperbaiki:
  - "Hi, my name is Pranav."
  - "I built Ledgerly Two to escape the frustrating cycle I was trapped in. I'd find incredible, deeply ins…"
  - "I never actually read them."
  - "I tried everything: read-it-later apps, bookmark managers, even vertical-tab browsers."
  - "Nothing worked."
  - "The moment I opened an article, a notification would pop up or my eyes would glaze over from the gla…"
  - "Then last summer, I had to get an old collection of articles physically printed, since they only exi…"
  - "it was the first long-form text I read from start to finish in months."
  - "I realized that while the internet is brilliantly designed for search and discovery, it is fundament…"
  - "moving the reading itself from digital to physical was the solution to my reading problem."
  - "Our goal is to be the most meaningful addition to your knowledge workflow. Ledgerly Two has brought bac…"
  - "Thank you for reading with us."
- Gambar: tanda tangan ("Pranav Sethi, signed") + potret ("Portrait of Pranav Sethi, Ledgerly Two founder").
- Atribusi: "Pranav Sethi, Founder, Ledgerly Two"
- Tombol: "Build your first Ledgerly Two".

### 7.9 "FAQs" (accordion)
- Heading: "FAQs"
- Intro: "Everything you might want to know before your first issue. Can't find the answer you're looking for? Contact us"
- 8 pertanyaan, berurutan:
  1. "What is Ledgerly Two?" — EXPANDED (terbuka): "Ledgerly Two is a premium print digest of the articles you save online. Save as you browse — read whenever you're ready, on paper."
  2. "How is it different than printing articles?" — collapsed (hanya pertanyaan; jawaban tidak terekam)
  3. "Which browsers does it work on?" — collapsed
  4. "How much does it cost?" — collapsed (jawaban TIDAK terverifikasi live — lihat §12 dan catatan harga di bawah)
  5. "When am I charged?" — collapsed
  6. "What can I save?" — collapsed
  7. "What does it actually look like?" — collapsed
  8. "How many articles can I include?" — collapsed
- Model interaksi: accordion — item pertama expanded, sisanya collapsed (ditandai "+" saat collapsed). Klik item lain TIDAK terverifikasi mengubah state di sesi ini (klik "How much does it cost?" di sesi observasi menggulir ke FAQ dan item tetap collapsed "+") — lihat §8 dan §12.

### 7.10 Footer (bawah semua halaman)
- Logo: "Ledgerly Two"
- Tautan, berurutan: "Contact", "Support", "Privacy Policy", "Terms of Use"
- Baris copyright: "© 2026. Eastern Cell Labs Inc. All Rights Reserved."
- Tidak ada: alamat email/telepon, ikon sosial, newsletter signup, atau teks lain di footer (sesuai catatan).

### 7.11 Harga — CATATAN KHUSUS (bukan section)
- Homepage live TIDAK punya tabel harga.
- Ringkasan Lapa menyebut: "$9 for a 50-page emailed PDF" — angka ini TIDAK terverifikasi live. Pertanyaan FAQ "How much does it cost?" ada, tapi saat diklik tetap collapsed ("+"), sehingga jawaban harganya tidak terlihat. Jadi: $9 dicantumkan di spesifikasi ini HANYA sebagai "menurut ringkasan Lapa, belum terverifikasi live" — BUKAN sebagai harga terverifikasi.
- Di build: JANGAN buat tabel harga; cukup sertakan pertanyaan FAQ-nya ("How much does it cost?") dalam keadaan collapsed seperti aslinya.

## 8. KOMPONEN & INTERAKSI
- FAQ accordion: item pertama expanded, sisanya collapsed. Model accordion dipertahankan (bukan semua baris tampil sekaligus). Perilaku klik item lain tidak terverifikasi penuh di sesi ini.
- Carousel gambar (section 7.5): 3 slide, tombol "Go to slide 1 / 2 / 3". Tidak ada pergantian slide atau gerakan lain yang terverifikasi bergerak di capture. Di replika, tombol carousel mengganti slide (model interaksi yang sama: klik untuk ganti slide).
- Tombol pill: "Build your first Ledgerly Two" (hero + founder story) dan "Add to Browser" (header + section 7.5 + testimoni). "Add to Browser" adalah tautan eksternal (Browser Extension Store); "Build your first Ledgerly Two" — tujuan tautannya tidak terverifikasi (lihat §12).
- Logo strip "Trusted by learners at": statis (logo pending saat capture).
- Animasi: tidak ada animasi/gerakan lain yang terverifikasi bergerak dalam capture (tidak ada count-up, scramble, scroll-pinned, atau odometer).

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 2 gerakan. Belum teramati: 8 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Strip artikel scroll-linked | scroll | Baris horizontal gambar halaman artikel tercetak yang di-pin di atas viewport bergeser ke kiri saat page di-scroll ke bawah (halaman berbeda terlihat di tepi atas setelah 1 vs 2 layar scroll); digerakkan posisi scroll, bukan waktu | tidak tercatat | Terverifikasi (observasi live Fase 2 batch 10, 23 Nov 2026) |
| 2 | FAQ accordion | klik | Klik heading FAQ (mis. "How is it different than printing articles?") membuka jawaban di bawah heading, mendorong pertanyaan berikut ke bawah; ikon "+" berubah jadi "−"; fase animasi tinggi tidak tertangkap (end state saja) | tidak tercatat | Terverifikasi (observasi live Fase 2 batch 10, 23 Nov 2026) |
| 3 | Carousel gambar 3 slide | klik | Tombol "Go to slide 1 / 2 / 3" ada; tidak ada pergantian slide yang terverifikasi bergerak di capture | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tombol "Go to slide 1/2/3", catat apakah gambar berganti (tombol ada per riset; pergantian tidak terverifikasi di capture) |
| 4 | Pergantian slide carousel gambar | klik | Tidak ada pergantian slide yang terverifikasi bergerak di capture | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "Go to slide 2/3" di section 7.5, catat apakah gambar berganti |
| 5 | Carousel testimoni | klik | Klik dot "Go to slide 2" tidak menghasilkan perubahan terlihat di sesi ini — quote yang terlihat tetap "The single most useful addition to my daily workflow." (Laurel Franco, AI Safety @ Pinboard Co); jangan simpulkan carousel tidak punya animasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "Go to slide 2", catat apakah quote berganti dan bagaimana transisinya |
| 6 | Hero load / scroll reveal | load, scroll | Tidak terdeteksi: headline hero, gambar amplop, logo, dan section "Designed to be read, then re-read" / founder sudah terlihat utuh saat dicapai; dekorasi brush-stroke oranye/hijau tidak bergerak sendiri dari scroll | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati load halaman dan scroll pelan, catat fade/slide-in apa pun |
| 7 | Count-up | scroll | Tidak ada count-up yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll halaman, catat apakah ada angka yang menghitung naik |
| 8 | Scramble/glitch | load | Tidak ada scramble/glitch yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati load halaman, catat apakah ada teks scramble/glitch |
| 9 | Animasi scroll-pinned (selain strip artikel) dan odometer | scroll | Tidak ada section ter-pin lain atau odometer yang teramati; strip artikel yang ter-pin didokumentasikan terpisah di baris 1 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll halaman, catat apakah ada section lain yang ter-pin atau angka odometer |
| 10 | Hover animation | hover | Tidak ada hover animation yang teramati di screen ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover tombol pill dan kartu, catat efeknya |
- State komponen: loading/pending state teramati (logo, gambar hero, logo trusted-by, dan beberapa gambar section masih pending/blank saat capture pertama). Empty/no-data state, error state, disabled state, filter/sort/search, pagination/load more/infinite scroll: tidak ada di situs ini.
## 9. ALUR (jika ada)
- Alur layanan (dari teks halaman, berurutan): simpan artikel lewat ekstensi → artikel masuk Queue → kirim (ship) saat siap → Ledgerly Two di-typeset menjadi satu issue dan dikirim lewat email sebagai PDF → baca di kertas (offline ready).
- Tidak ada form, keranjang, checkout, atau transaksi yang bisa diselesaikan di homepage. Tidak ada form yang dikirim saat observasi.
- Layanan baca/cetak itu sendiri (akun / ekstensi Browser) berada di balik login — alur di dalamnya tidak teramati dan tidak dibangun.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (capture sesi browser 22 Nov 2026). Layout tablet dan mobile BELUM TERVERIFIKASI — tidak ada viewport tablet/mobile yang tersedia di sesi ini. Jangan asumsikan layout mobile dari layout desktop. (Tidak ada menu hamburger yang teramati di ukuran desktop; apakah muncul di mobile BELUM TERVERIFIKASI.)
- Di replika, dipakai fallback responsif dasar (tumpuk vertikal di layar sempit) — ini ASUMSI, bukan hasil observasi, dan dicatat sebagai perbedaan di laporan verifikasi.

## 11. YANG TIDAK ADA
- Tidak ada tabel harga di homepage live (hanya pertanyaan FAQ "How much does it cost?" yang collapsed).
- Tidak ada form apa pun di homepage (tidak ada form kontak, kotak pencarian, signup newsletter, form login).
- Tidak ada popup, modal, atau banner persetujuan cookie yang teramati selama kunjungan.
- Tidak ada newsletter, langganan berbayar yang ditampilkan, keranjang, checkout, atau harga jual lain di homepage.
- Tidak ada pagination, "load more", atau infinite scroll; tidak ada filter/sort/search; tidak ada video player, audio, peta, penampil 3D, atau embed sosial; tidak ada pengalih bahasa; tidak ada toggle gelap/terang; tidak ada komentar; tidak ada widget chat; tidak ada tombol "back to top" yang teramati.
- Tidak ada elemen oranye yang terverifikasi di hero (meski Lapa mencantumkan Orange sebagai warna situs).
- Tidak ada tombol CTA lain selain "Build your first Ledgerly Two" dan "Add to Browser" di tempat-tempat yang tercatat di §7.

## 12. YANG BELUM PASTI
- HARGA $9: ringkasan Lapa menyebut "$9 for a 50-page emailed PDF" — TAPI angka ini TIDAK terverifikasi live (pertanyaan FAQ "How much does it cost?" ada, tapi saat diklik tetap collapsed "+"). JANGAN sajikan $9 sebagai harga terverifikasi live. Perlu dicek ulang di situs asli (buka jawaban FAQ "How much does it cost?").
- Warna oranye yang dicantumkan Lapa TIDAK terlihat di hero saat capture — jangan pakai oranye sebagai aksen utama; perlu dicek ulang apakah oranye muncul di bagian situs lain.
- Gambar hero "A Ledgerly Two issue tucked into its envelope" masih pending/blank saat capture — isi gambar yang sebenarnya belum terverifikasi; replika memakai placeholder berlabel.
- Logo "Ledgerly Two" (header + footer) masih pending saat capture — bentuk logo yang sebenarnya belum terverifikasi; replika memakai teks "Ledgerly Two" sebagai pengganti.
- Logo "Trusted by learners at" (NIT, Pinboard Co, Bayview University, University of Northgate, SouthMark Equity Partners, Attic Orbital) masih pending saat capture — replika memakai placeholder berlabel teks.
- Beberapa gambar section masih pending/blank saat capture (gambar section 7.5, gambar langkah 1 dan 2 di section 7.7) — isi pastinya belum terverifikasi; replika memakai placeholder berlabel sesuai deskripsi.
- Isi slide 2 dan 3 carousel (section 7.5) TIDAK terekam — hanya tombol "Go to slide 1 / 2 / 3" dan deskripsi gambar slide 1 yang tercatat.
- Paragraf pembuka section 7.5 ("…The same articles…") dan section 7.7 ("…ready to read…") TERPOTONG di data halaman — salin apa adanya, jangan dilengkapi.
- Kalimat-kalimat founder story yang TERPOTONG ("…") — salin apa adanya, jangan dilengkapi. Urutan kalimat persis seperti di catatan observasi.
- Jawaban 7 pertanyaan FAQ yang collapsed (no. 2–8) TIDAK terekam — hanya pertanyaannya yang ditulis; jangan dikarang jawabannya.
- Isi halaman On paper dan How it works TIDAK terekam verbatim dalam observasi — hanya label nav yang terverifikasi. Replika membangun kedua halaman itu dengan header/footer yang sama dan penanda "[Page content not captured verbatim…]" mengikuti preseden halaman legal pilot ZIRKA; isi aslinya perlu observasi ulang.
- Isi halaman About TIDAK terekam verbatim dan halaman ini TIDAK dibangun dalam pass ini.
- Tujuan tautan "Build your first Ledgerly Two" (apakah ke halaman signup, ekstensi, atau anchor) TIDAK terverifikasi — di replika memakai href "#" dan dicatat.
- URL persis tautan "Add to Browser" (halaman ekstensi di Browser Extension Store) TIDAK terverifikasi — di replika memakai tautan ke halaman depan Browser Extension Store sebagai tautan eksternal, dicatat sebagai perbedaan.
- Href footer "Contact", "Support", "Privacy Policy", "Terms of Use" TIDAK terverifikasi — di replika memakai href "#" dan dicatat.
- Perilaku klik item FAQ selain yang pertama (apakah membuka/menutup) TIDAK terverifikasi penuh di sesi ini — klik "How much does it cost?" menggulir ke FAQ dan item tetap collapsed.
- REVISI 23 Nov (observasi live Fase 2 batch 10): klaim di atas DIBANTAH — klik "How is it different than printing articles?" membuka jawaban, mendorong pertanyaan berikut ke bawah, dan ikon "+" berubah jadi "−" (lihat §8A baris 2). Catatan lama di §7.9/§8 yang menyebut klik item lain tidak terverifikasi sudah kedaluwarsa dan perlu diperbarui di pass berikutnya.
- REVISI 23 Nov (observasi live Fase 2 batch 10): strip artikel scroll-linked TERVERIFIKASI — baris horizontal gambar halaman artikel tercetak yang ter-pin di atas viewport bergeser ke kiri mengikuti scroll (lihat §8A baris 1). Gerakan ini tidak ada di observasi 22 Nov 2026.
- REVISI 23 Nov (observasi live Fase 2 batch 10): carousel testimoni — klik dot "Go to slide 2" tidak menghasilkan perubahan terlihat (quote tetap Laurel Franco). JANGAN simpulkan carousel tidak punya animasi; transisinya BELUM TERAMATI (lihat §8A baris 5).
- Layout tablet/mobile — belum terverifikasi.
- Layanan di balik login (akun / ekstensi Browser): isi di dalamnya tidak bisa direplikasi — hanya tampilan luarnya.
- Foto/gambar berhak cipta: semua gambar asli (logo, foto issue, foto founder, logo institusi) tidak bisa disalin mentah — replika memakai pengganti berlabel paling mirip (placeholder deskriptif) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Tidak ada kode hex dari sumber mana pun — semua hex di spesifikasi ini adalah perkiraan visual.
