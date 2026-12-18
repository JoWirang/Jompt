# SPESIFIKASI REPLIKA — Traceline 67 (traceline67.example)
# URL: https://traceline67.example
# JENIS SITUS: Company profile / landing page (startup AI — model untuk grafik vektor yang presisi dan bisa diedit; saat ini pra-launch/waitlist)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (LIVE NOT VERIFIED — fetch kena rate-limit 429; audit dari halaman galeri the design gallery + liputan berita). Fase 0: 22 Nov 2026, 21:20–21:27 WIB (browser, live)
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan untuk situs ini. Semua hex di bawah ini
# adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet. Tidak ada nama font yang diklaim.
# Sumber: ~/workspace/handoff-tole-98-sites/one-page-love/30-traceline-67/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/onepagelove-fase-0-batch-2026-11-22.md bagian 8 (Fase 0).
# ATURAN KONFLIK: bila catatan Tole bertentangan dengan Fase 0, FASE 0 YANG MENANG (observasi live).
# Konflik-konflik itu dicatat di section 12.
# PENTING: entri galeri the design gallery mempublikasikan situs ini 14 Oct 2026; spesifikasi ini
# mengikuti LIVE SITE SAAT INI (22 Nov 2026) seperti diamati di Fase 0, bukan deskripsi galeri saja.

---

## 1. IDENTITAS
- Nama situs: Traceline 67
- URL: https://traceline67.example
- JENIS SITUS: Company profile / landing page — startup AI yang membangun model untuk grafik vektor yang presisi dan bisa diedit; saat ini pra-launch/waitlist.
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (live TIDAK terverifikasi — fetch ditolak 429); Fase 0: 22 Nov 2026, 21:20–21:27 WIB (browser, live).
- Sumber observasi: catatan Fase 1 Tole ditulis dari halaman galeri the design gallery untuk Traceline 67 (deskripsi, Published 14 Oct 2026, Updated 14 Oct 2026) plus liputan berita yang ditemukan via web search 22 Nov 2026 (MarketDesk Weekly, cityguide.example / invest-city.example, Learning Tech Wire — semuanya melaporkan perusahaan keluar dari stealth Sep 2026 dengan pendanaan pre-seed $5M yang dipimpin Ledgerline Ventures dan Ninefold Capital); Fase 0 dari pembukaan live site di browser (homepage, Blog, artikel).

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman. Satu landing page + blog dengan satu artikel.
- Homepage: https://traceline67.example
- Nav atas (terverifikasi di Fase 0, browser): Blog (01), Contact us (02, anchor ke section kontak di halaman /#contact), "Join waitlist".
  - Blog → /blog. Contact us → /#contact (anchor in-page, bukan halaman terpisah). "Join waitlist" → form waitlist (penempatan persis form tidak tercatat — lihat section 12; di replika mengarah ke section kontak /#contact yang memuat form).
- Footer satu baris (tanpa kolom): Contact, Careers, Privacy, Terms, Imprint, Cookie settings, plus X / LinkedIn / Instagram. URL tiap tautan footer TIDAK tercatat — lihat section 12.
- Halaman anak yang dibangun pada pass ini (sesuai urutan replikasi Fase 0): homepage (/), Blog (/blog), artikel (/blog/announcing-traceline-67).
- Halaman login/paywall: TIDAK ADA. Tanpa login/paywall; waitlist berupa form email (tidak dikirim saat observasi).
- Sifat konten: sebagian besar teks/gambar STATIS, dengan contoh prompt yang BERPUTAR di hero ("A weather card…", "A vintage poster…", "A vintage infographic…"). Tidak ada video, audio, peta (peta hanya muncul DI DALAM gambar contoh weather-card), atau 3D yang terlihat. Bahasa: Inggris saja seperti yang teramati — tidak ditemukan pemilih bahasa. Tema: TERANG, tanpa toggle gelap/terang.
- Catatan: generation prompt format lama Tole menyatakan situs ini "one single-page site" — itu BERTENTANGAN dengan Fase 0 (multi-page: homepage + blog + artikel). Build mengikuti Fase 0. Lihat section 12.

## 3. PALET WARNA
- TIDAK ADA hex yang dipublikasikan untuk situs ini (ditegaskan di catatan Tole: "no hex codes or font names are published for this site"). Semua hex di bawah ini adalah PERKIRAAN VISUAL dari deskripsi galeri + observasi Fase 0, bukan nilai stylesheet — jangan diklaim sebagai nilai resmi.
- Latar: putih — perkiraan visual #ffffff. Deskripsi galeri (verbatim): "Its website resembles a precision design workspace, using a white technical grid, restrained black typography, fine measurement marks, modular demonstrations, and a single yellow accent color."
- Teks utama: hitam pekat yang tertahan (restrained black typography) — perkiraan visual #111111.
- Garis grid / measurement marks: abu muda halus — perkiraan visual #e3e3e3 (garis grid), #9a9a9a (tanda ukur).
- Aksen: SATU warna kuning (single yellow accent) — perkiraan visual #ffd500. Dipakai hemat: penanda/marker, highlight, bukan untuk teks isi kecil (risiko kontras — per catatan Tole).
- Tidak ada warna lain yang teramati/dilaporkan. Tidak ada gradien yang tercatat.

## 4. TIPOGRAFI
- TIDAK ADA nama font yang dipublikasikan untuk situs ini — jangan karang nama font. Deskripsi galeri hanya menyebut "restrained black typography" (tipografi hitam yang tertahan).
- Karakter yang teramati/dilaporkan: grotesque/sans yang bersih dan teknis, presisi seperti ruang kerja desain; label kecil dan anotasi pengukuran bergaya mono polos.
- Berat font: TIDAK tercatat rinci — jangan menebak berat (jangan dibuat extra-bold). Headline tampil tegas tapi tertahan; teks isi regular.
- Alignment: tidak tercatat rinci di kedua sumber — lihat section 12. Di replika dipakai rata kiri untuk teks isi (pendekatan, bukan hasil observasi).
- Radius sudut: tidak tercatat — panel demo tampil bersudut tegas/sedikit membulat (pendekatan). Bayangan: tidak tercatat; tidak dipakai bayangan berat. Divider: garis hairline tipis (grid teknis).

## 5. LAYOUT UMUM
- Layout satu kolom terpusat dengan grid teknis putih sebagai latar (white technical grid) dan fine measurement marks — situs terlihat seperti tool yang dijualnya: grid, tanda ukur, demonstrasi modular.
- Demonstrasi modular: blok-blok demo keluaran vektor per contoh pemakaian, masing-masing menampilkan prompt teks dan hasil grafik vektor yang bisa diedit (deskripsi galeri + liputan berita; contoh yang TERAMATI live di hero hanya 3 prompt berputar — lihat section 7.2).
- Konsistensi: satu grid, satu perlakuan tipe, satu aksen kuning — sistem yang disiplin dan minimal.
- Lebar maksimum, padding sisi, dan jarak antar-section persis TIDAK tercatat di kedua sumber — lihat section 12; replika memakai container terpusat yang lega (pendekatan).

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — SINTESIS Fase 0 + catatan Tole; urutan relatif yang hanya ada di satu sumber dicatat di section 12:
1. Header / nav (logo Traceline 67, Blog 01, Contact us 02, "Join waitlist")
2. Hero — H1 "Precise graphics. On prompt." + subhead + prompt contoh berputar + panel demo
3. Kemampuan — "Precise. Editable. Yours." (3 item: "Editable by design", "Made for real work", "Precise, not approximate")
4. Contact / waitlist — section kontak (#contact), target anchor "Contact us"; memuat form email waitlist
5. Footer — baris "Traceline 67 is coming soon. Join the waitlist to be the first to try it." + satu baris tautan (Contact, Careers, Privacy, Terms, Imprint, Cookie settings, X / LinkedIn / Instagram)
Blog (/blog):
1. Header / nav (sama)
2. H1 "Blog" + subhead
3. Daftar artikel — hanya satu artikel: "Announcing Traceline 67"
4. Footer (sama)
Artikel (/blog/announcing-traceline-67):
1. Header / nav (sama)
2. H1 "Announcing Traceline 67" + tag #announcements
3. Isi artikel (paragraf pertama tercatat verbatim; selebihnya tidak tercatat — penanda)
4. Footer (sama)

## 7. PER SECTION
### 7.1 Header / nav
- Kiri: logo Traceline 67 (bentuk persis logo tidak tercatat rinci — lihat section 12; di replika berupa teks "Traceline 67").
- Tengah/kanan: tautan "Blog" dengan penomoran "01", "Contact us" dengan penomoran "02" (anchor ke /#contact), dan tombol "Join waitlist".
- Tidak ada: dropdown/mega-menu, kolom pencarian, ikon keranjang/akun, pengalih bahasa, toggle gelap/terang, tombol login.
- Perilaku header saat scroll: STICKY — terverifikasi live Fase 2 batch 11 (23 Nov 2026): header tetap terlihat, melayang di atas gambar Solutions saat halaman di-scroll (lihat §8A baris 4).

### 7.2 Hero (homepage)
- H1 (verbatim): "Precise graphics. On prompt."
- Subhead (verbatim): "Traceline 67 turns text prompts into precise, editable vector graphics, fast. It generates the underlying geometry — not just pixels — so everything stays crisp, accurate and editable."
- Prompt contoh BERPUTAR (verbatim, hanya awalnya yang tercatat — teks lengkap tiap prompt TIDAK tercatat):
  - "A weather card…"
  - "A vintage poster…"
  - "A vintage infographic…"
  - Ketiga contoh itu saja yang diputar; jangan tambah contoh karangan.
- Panel demo: tiap prompt berpasangan dengan contoh grafik hasil (weather card — di dalamnya ada gambar peta kecil; vintage poster; vintage infographic). Gambar asli berhak cipta — di replika diganti stand-in SVG/CSS yang paling mirip dan dicatat sebagai perbedaan di laporan verifikasi.
- TIDAK ADA tombol CTA lain di hero yang tercatat selain "Join waitlist" di nav. Jangan tambah tombol.
- Positioning dari liputan berita (BUKAN copy live — jangan ditampilkan sebagai teks hero): "Traceline 67 is a Halden-based laboratory that develops AI models that turn written prompts into accurate, editable vector graphics such as diagrams, infographics, maps, charts, and branded documents." Argumen pendukung (liputan berita): general-purpose image models "can create striking pictures but often struggle with tasks that require exact proportions, accurate data representation and adherence to design rules" — model Traceline 67 "data-faithful", preserving "the information and specifications behind a visual". Kalimat-kalimat ini adalah kutipan berita, BUKAN teks situs live — hanya dicatat di sini, tidak dibangun sebagai copy halaman.

### 7.3 Kemampuan — "Precise. Editable. Yours."
- Judul section (verbatim): "Precise. Editable. Yours."
- Tiga item (judul verbatim; teks isi HANYA awalnya yang tercatat di Fase 0 — JANGAN lengkapi dengan karangan):
  - "Editable by design" — "Every graphic is built from real vector geometry…"
  - "Made for real work" — "Traceline 67 is built for professional workflows…"
  - "Precise, not approximate" — "Traceline 67 is trained to understand geometry, text and layout…"
  - Tanda "…" di atas adalah penanda teks terpotong di sumber, bukan bagian dari kalimat asli — kelanjutan tiap kalimat TIDAK tercatat.
- Tidak ada testimonial/quote di homepage.

### 7.4 Contact / waitlist (#contact)
- Section kontak di homepage; target anchor tautan nav "Contact us" (02).
- Memuat form email waitlist ("Join waitlist"). Field/placeholder/pesan sukses atau error form TIDAK tercatat — lihat section 12. Form TIDAK dikirim saat observasi dan TIDAK boleh dibangun dengan logika pengiriman sungguhan.
- Isi lain section kontak (alamat email, alamat kantor, teks pengantar) TIDAK tercatat — lihat section 12. Di replika hanya form + penanda, tanpa teks karangan.
- Penempatan persis form waitlist di halaman (di hero? di section kontak? di keduanya?) TIDAK tercatat — di replika form diletakkan di section kontak (#contact), dan tombol nav "Join waitlist" mengarah ke sana.

### 7.5 Footer
- Baris footer (verbatim): "Traceline 67 is coming soon. Join the waitlist to be the first to try it."
- Satu baris tautan (tanpa kolom, tanpa heading kolom): Contact, Careers, Privacy, Terms, Imprint, Cookie settings, plus X / LinkedIn / Instagram.
- Baris copyright / tahun / kredit TIDAK tercatat — jangan dibuat.
- KONFLIK: generation prompt format lama Tole memerintahkan footer credit "Traceline 67 — Halden. Founded by Jonas Brell and Ivo Sanderling." — baris itu TIDAK teramati di Fase 0. Nama pendiri dan Halden hanya berasal dari liputan berita, bukan dari live site. Build mengikuti Fase 0: kredit itu TIDAK dibangun. Lihat section 12.

### 7.6 Blog (/blog)
- H1 (verbatim): "Blog"
- Subhead (verbatim): "Read the latest news, ideas and updates from the Traceline 67 team."
- Daftar artikel — hanya SATU artikel:
  - Judul: "Announcing Traceline 67"
  - Ringkasan (verbatim, seperti tercatat di Fase 0): "Traceline 67 is coming out of stealth with $5M in funding to build AI models for precise, editable vector graphics."
  - Tanggal, author, gambar sampul, kategori artikel di halaman daftar TIDAK tercatat — jangan dibuat.
- Tidak ada artikel lain, tidak ada pagination/load more yang tercatat.

### 7.7 Artikel (/blog/announcing-traceline-67)
- H1 (verbatim): "Announcing Traceline 67"
- Tag: #announcements
- Paragraf pertama (verbatim, dua kalimat seperti tercatat di Fase 0):
  - "Today, Traceline 67 is coming out of stealth."
  - "We've raised $5 million to build AI models for precise graphics generation."
- Isi artikel selebihnya TIDAK tercatat — di replika diberi penanda, jangan dikarang.
- Author box, tanggal terbit, gambar di dalam teks, artikel terkait, komentar: TIDAK tercatat — jangan dibuat.
- Catatan angka: ringkasan di halaman Blog menulis "$5M", isi artikel menulis "$5 million" — keduanya dipertahankan apa adanya di tempatnya masing-masing, jangan diseragamkan.

## 8. KOMPONEN & INTERAKSI
- Prompt berputar di hero: teks contoh berganti secara berkala (3 contoh saja, sesuai section 7.2); panel demo berganti mengikuti prompt yang aktif. Durasi/interval pergantian dan efek transisi persis TIDAK tercatat — di replika dipakai pergantian berkala dengan fade halus (pendekatan, bukan hasil observasi).
- Demo panel: blok modular dengan measurement marks (tanda ukur halus) di tepi; menampilkan stand-in grafik vektor (weather card dengan peta mini, vintage poster, vintage infographic). Gambar asli berhak cipta — stand-in dicatat sebagai perbedaan.
- Form waitlist: satu field email + tombol "Join waitlist". TIDAK ada logika pengiriman (tidak dikirim). Pesan sukses/error TIDAK tercatat — jangan dibuat.
- Tautan nav bernomor: "01" di samping Blog, "02" di samping Contact us.
- "Cookie settings" di footer adalah tautan seperti tercatat; dialog/popup cookie TIDAK teramati — jangan dibangun sebagai popup.
- Hover/scroll: efek animasi rinci (durasi/easing) TIDAK tercatat — perilaku per gerakan ada di §8A. Grid teknis dan measurement marks tampil statis di replika (deskripsi galeri menyebut grid "draw themselves in" hanya di generation prompt Tole yang tidak terverifikasi live — jangan dibangun sebagai animasi yang mengubah konten).

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 4 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Rotator contoh hero (prompt + kartu tengah bertukar) | otomatis (waktu) | Kartu tengah bertukar: kartu cuaca untuk Łódź ("Design a weather card for major Polish cities…") → product sheet sepeda ("Create a simple product sheet for a bike…") → radial gauge "96.2% Uptime" ("Design a radial gauge chart for server uptime"), lalu kembali ke kartu cuaca. Prompt aktif gelap di atas; prompt sebelumnya tenggelam jadi stack yang lebih pudar di bawahnya. Latar grid titik "+" statis. 3 contoh terlihat dalam <1 menit; hold per contoh tidak terukur; cut/fade antar contoh tidak tertangkap frame-by-frame. Set contoh ini berbeda dari 3 contoh yang dicatat Fase 0 — lihat §12 | tidak tercatat | Terverifikasi (Fase 2 batch 11, 23 Nov 2026 — observasi live) |
| 2 | Accordion Capabilities | klik | Baris "01 Fast", "02 Accurate", "03 On brand", "04 Editable". Klik "02 Accurate" mengembangkannya ke bawah, menampilkan teks dan dua gambar (gambar teknis lampu dengan garis dimensi; chart hitam) dan mengubah "+" jadi "−"; klik menutup baris sebelumnya. Setelah scroll, "03 On brand" dan "04 Editable" juga terbuka tanpa diklik — pembukaan karena scroll MUNGKIN tapi tidak terisolasi | tidak tercatat | Terverifikasi — klik (Fase 2 batch 11, 23 Nov 2026); pemicu scroll BELUM TERAMATI — perlu observasi ulang: buka halaman, scroll tanpa klik, catat apakah baris terbuka sendiri |
| 3 | Tab Solutions | klik | Tiga tab — "AI Assistants", "Documents", "Products & Applications". Klik "Documents" (ditandai pressed) menukar gambar contoh di atas jadi slide presentasi "How Neural Networks Work", "Slide 07/39" | tidak tercatat | Terverifikasi (Fase 2 batch 11, 23 Nov 2026 — observasi live) |
| 4 | Sticky header | scroll | Header (logo Traceline 67, Blog, Contact us, tombol kuning "Join waitlist") tetap terlihat, melayang di atas gambar Solutions saat halaman di-scroll | tidak tercatat | Terverifikasi (Fase 2 batch 11, 23 Nov 2026 — observasi live) |
| 5 | Latar grid "+" / titik | idle | Grid "+" / titik samar di belakang hero dan section tidak terlihat bergerak atau berkelip di view yang diamati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati grid selama ≥10 detik idle dan saat scroll, catat apakah ada gerakan/kedip |
| 6 | Grid teknis + measurement marks menggambar diri saat load | load | Grid teknis putih dan tanda ukur halus menggambar diri saat halaman dimuat | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 7 | Demo beranimasi dari teks prompt ke output vektor | scroll | Blok demo beranimasi dari teks prompt menjadi output grafik vektor saat masuk viewport | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 8 | Hover demo — highlight measurement marks + tampilkan editable nodes | hover | Hover pada demo menyorot measurement marks dan menampilkan node vektor yang bisa diedit | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 9 | Section fade-in saat scroll | scroll | Section muncul dengan fade-in saat digulir | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 10 | Loader/preloader | load | Loader tampil sebelum konten | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang halaman 2× dari frame pertama, catat apakah ada loader |

- State komponen: empty/loading/error/hover/aktif sistematis TIDAK tercatat. Filter/sort/search, pagination, accordion, carousel yang diklik — tidak ada yang tercatat di situs ini.
- Teks scramble/glitch: tidak ada yang tercatat — jangan dibangun.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan diasumsikan.
## 9. ALUR (jika ada)
- Tidak ada alur keranjang/checkout/pencarian. Satu-satunya alur: navigasi dan waitlist.
  1. Klik "Blog" di nav → /blog → klik artikel "Announcing Traceline 67" → /blog/announcing-traceline-67.
  2. Klik "Contact us" (02) di nav → melompat ke section kontak /#contact di homepage.
  3. Klik "Join waitlist" di nav → ke form waitlist di section kontak; isi email (form tidak dikirim — replika tidak mengirim apa pun).
  4. Klik tautan footer → halaman terkait (URL tidak tercatat; di replika memakai "#", kecuali Contact → /#contact).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (browser Fase 0 + catatan Tole). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Catatan Tole (tidak terverifikasi live): grid teknis dengan measurement marks adalah elemen paling berisiko di mobile; demo harus menumpuk satu kolom di 390 px. Itu rekomendasi audit, BUKAN hasil observasi — replika memakai fallback responsif dasar (kolom menumpuk di layar sempit) dan menandainya sebagai asumsi di laporan verifikasi.

## 11. YANG TIDAK ADA
- Tidak ada testimonial/quote di homepage.
- Tidak ada video, audio, peta (sebagai komponen situs — peta hanya ada DI DALAM gambar contoh weather-card), atau 3D.
- Tidak ada tombol CTA di hero selain "Join waitlist" di nav; tidak ada harga/pricing di halaman mana pun yang tercatat.
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang; tema terang saja.
- Tidak ada login/paywall; tidak ada akun, keranjang, atau checkout.
- Tidak ada form lain selain form email waitlist; tidak ada kolom pencarian, newsletter terpisah, popup, modal, atau banner cookie yang teramati.
- Tidak ada pemutar video/audio.
- Tidak ada footer credit "Traceline 67 — Halden. Founded by Jonas Brell and Ivo Sanderling." di live site (hanya ada di generation prompt format lama Tole — lihat section 12); tidak ada baris copyright yang tercatat.
- Tidak ada tombol "Request early access" — itu copy dari generation prompt format lama Tole, BUKAN dari live site (lihat section 12).
- Halaman di balik login/paywall tidak ada — tidak dibangun.
- Penyimpangan sadar dari generation prompt Tole: prompt itu memerintahkan (a) situs satu halaman, (b) tombol "Request early access" + satu field email, (c) footer credit Halden/pendiri, (d) section "How it works" tiga langkah dengan copy berita, (e) animasi grid menggambar diri + demo yang beranimasi dari prompt ke output saat scroll. Semuanya instruksi format audit lama / rekonstruksi konsep, BUKAN situs live. Aturan Moy melarang menambah/mengubah: replika TIDAK menerapkan (a)–(e) sebagai elemen situs — yang dipakai hanya yang terverifikasi di Fase 0; materi berita hanya dicatat di spesifikasi ini, bukan dibangun sebagai copy halaman. Penyimpangan ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- KONFLIK ARSITEKTUR: generation prompt Tole menyatakan "one single-page site". Fase 0 (browser live) menyatakan multi-page: homepage + Blog (/blog) + artikel (/blog/announcing-traceline-67). Build mengikuti Fase 0.
- KONFLIK FOOTER: generation prompt Tole memerintahkan credit "Traceline 67 — Halden. Founded by Jonas Brell and Ivo Sanderling." Fase 0 mengamati footer satu baris (Contact, Careers, Privacy, Terms, Imprint, Cookie settings, X / LinkedIn / Instagram) + baris "Traceline 67 is coming soon. Join the waitlist to be the first to try it." — tanpa credit Halden/pendiri. Build mengikuti Fase 0. Nama pendiri (Jonas Brell dan Ivo Sanderling), pendanaan ($5 million pre-seed, dipimpin Ledgerline Ventures dan Ninefold Capital), dan keluar dari stealth (Sep 2026) hanya berasal dari liputan berita — TIDAK terverifikasi live; perlu cek ulang live.
- KONFLIK CTA: generation prompt Tole memerintahkan tombol "Request early access" + satu field email. Live site menurut Fase 0 memakai "Join waitlist" (nav) + form email waitlist; copy tombol/form persis TIDAK tercatat. Build memakai "Join waitlist".
- Teks lengkap ketiga prompt contoh hero TIDAK tercatat — hanya awalnya ("A weather card…", "A vintage poster…", "A vintage infographic…"). Kelanjutan tiap prompt tidak diketahui; jangan dikarang.
- Teks lengkap ketiga item kemampuan TIDAK tercatat — hanya judul + awal kalimat ("Every graphic is built from real vector geometry…", "Traceline 67 is built for professional workflows…", "Traceline 67 is trained to understand geometry, text and layout…"). Kelanjutannya tidak diketahui; jangan dikarang.
- Urutan section homepage: Fase 0 tidak mencatat urutan lengkap (hanya hero, kemampuan, kontak, footer). Urutan di section 6 adalah sintesis; posisi relatif panel demo vs kemampuan vs kontak TIDAK terverifikasi penuh. Posisi form waitlist (hero vs section kontak) TIDAK tercatat.
- Isi section kontak selain form waitlist TIDAK tercatat (tidak ada email/alamat/teks yang terekam).
- Field, placeholder, label, dan pesan sukses/error form waitlist TIDAK tercatat.
- URL tautan footer (Careers, Privacy, Terms, Imprint, Cookie settings, X / LinkedIn / Instagram) TIDAK tercatat; halaman-halaman itu tidak dibangun pada pass ini (hanya homepage, Blog, artikel).
- Bentuk persis logo Traceline 67, judul halaman (title tag), baris copyright — TIDAK tercatat. (Perilaku header saat scroll SUDAH terverifikasi: sticky — lihat §8A baris 4.)
- Kategori use-case demo dari liputan berita (data visualisations and charts; editorial infographics; scientific and educational diagrams; maps; brand-consistent presentation and marketing layouts) TIDAK terverifikasi live sebagai section halaman — hanya dicatat di sini dari berita/galeri, tidak dibangun sebagai section terpisah. Demo yang dibangun hanya 3 contoh prompt hero yang teramati live.
- "How it works" tiga langkah di generation prompt Tole ("Prompt the model with text, images or existing graphics." / "It generates editable vector outputs." / "Refine the work rather than starting again…") berasal dari liputan berita, BUKAN dari live site — tidak dibangun sebagai section.
- Semua nilai hex: PERKIRAAN VISUAL (tidak ada hex yang dipublikasikan). Semua nama font: TIDAK ADA yang dipublikasikan — jangan klaim nama font apa pun.
- Interval/efek transisi prompt berputar, efek hover/scroll, loader/preloader: TIDAK tercatat / tidak terverifikasi.
- Layout tablet/mobile: belum terverifikasi. Halaman di balik login/paywall: tidak ada.
- Konten dinamis: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta: contoh grafik (weather card, vintage poster, vintage infographic) tidak bisa disalin mentah — replika memakai stand-in SVG/CSS dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Catatan Tole adalah LIVE NOT VERIFIED (fetch 429) — seluruh klaim yang hanya berasal dari Tole/galeri/berita (bukan Fase 0) diperlakukan sebagai tidak terverifikasi live dan ditandai demikian di spesifikasi ini.
- REVISI §8A 23 Nov 2026 (Fase 2 batch 11, observasi live): 4 gerakan terverifikasi (rotator hero, accordion Capabilities — klik, tab Solutions, sticky header); 6 belum teramati (grid "+" tidak terlihat bergerak, 4 klaim lama Tole TIDAK terverifikasi, loader belum teramati). Detail di §8A.
- KONFLIK CONTOH HERO: Fase 0 mencatat 3 contoh prompt hero ("A weather card…", "A vintage poster…", "A vintage infographic…"); observasi live Fase 2 batch 11 (23 Nov 2026) menampilkan 3 contoh BERBEDA (weather card Łódź, product sheet sepeda, radial gauge "96.2% Uptime"). Mekanisme rotator terverifikasi di kedua observasi; set contohnya berbeda — kemungkinan konten situs berubah sejak Fase 0, atau Fase 0 menangkap set rotasi lain. Perlu observasi ulang untuk memastikan set contoh lengkap saat ini; teks lengkap tiap prompt tetap belum tercatat penuh.
- IDENTITAS — KONFIRMASI, BUKAN KOREKSI: observasi live Fase 2 batch 11 menegaskan situs ini produk AI yang menghasilkan vector graphics production-grade ("Traceline 67's models generate production-grade vector graphics", output "a clean SVG"), BUKAN studio desain konvensional. Spesifikasi ini sudah mengidentifikasinya sebagai startup AI grafik vektor sejak awal — TIDAK ada koreksi identitas yang diperlukan di file ini.
- GAP SECTION (baru teramati live, belum ada di §6/§7): observasi live Fase 2 batch 11 menemukan section Capabilities (accordion "01 Fast", "02 Accurate", "03 On brand", "04 Editable") dan section Solutions (tab "AI Assistants", "Documents", "Products & Applications") yang TIDAK dideskripsikan di §6/§7 (Fase 0 hanya mencatat hero, kemampuan "Precise. Editable. Yours.", kontak, footer). Apakah accordion Capabilities adalah section yang sama dengan "Precise. Editable. Yours." (3 item) yang berubah konten, atau section berbeda, BELUM dipastikan — perlu observasi ulang + pass dokumentasi dan perbaikan build.
