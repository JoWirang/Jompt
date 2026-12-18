# SPESIFIKASI REPLIKA — Metrik Works (metrikworks.example)
# URL: https://metrikworks.example
# JENIS SITUS: SaaS / dashboard landing page (notebook / browser AI, "Metrik Works")
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text fetch live site + halaman galeri
# Lapa Ninja). Fase 0: 22 Nov 2026, 21:20–21:30 WIB (browser).
# Catatan: SEMUA nilai hex di bawah ini adalah PERKIRAAN VISUAL dari tema navy gelap
# yang teramati di Fase 0, BUKAN nilai dari stylesheet. TIDAK ADA hex atau nama font
# yang dipublikasikan di sumber mana pun (galeri Lapa Ninja maupun live site) —
# catatan Tole sendiri menegaskan hal ini. Jangan klaim hex/font di sini sebagai
# nilai terverifikasi.
# Sumber: ~/workspace/handoff-tole-98-sites/lapa-ninja/03-deta-surf/prompt.md
# (catatan Fase 1 Tole) dan
# ~/workspace/replika-website-tole/lapa-fase-0-batch1-2026-11-22.md (Fase 0).
# KONFLIK SUMBER: catatan Tole dan Fase 0 berbeda pada tema (terang vs navy gelap)
# dan pada ada/tidaknya quote/testimonial di homepage — lihat section 12.
# Build mengikuti FASE 0 (observasi browser live, paling baru) untuk kedua konflik itu.

---

## 1. IDENTITAS
- Nama situs: Metrik Works ("Metrik Works")
- URL: https://metrikworks.example
- JENIS SITUS: SaaS / dashboard landing page — landing page untuk "Metrik Works", sebuah intelligent notebook / browser AI buatan Metrik Works (Berlin). Produknya adalah browser, file manager, dan AI assistant dalam satu. Produk/aplikasi Metrik Works yang sebenarnya ada di balik alur Waitlist/Download app, bukan bagian dari landing publik.
- Pembuat: Metrik Works, Berlin ("handcrafted in the heart of Berlin").
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:30 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text fetch live site (bukan screenshot visual) ditambah halaman galeri Lapa Ninja (dibuka live, 22 Nov 2026 — deskripsi, tanggal terbit 2025-04-01, dan screenshot galeri terverifikasi sebagai gambar); Fase 0 dari pembukaan homepage dan halaman anak di browser.
- Status open source: pengumuman "Metrik Works becomes Open Source" tampil di halaman (lihat 7.1).

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman. Homepage: https://metrikworks.example
- Halaman yang diketahui (dari Fase 0 + catatan Tole):
  - Home (/) — halaman utama yang ditiru.
  - FAQ (/faq) — halaman anak, ditiru pada pass ini.
  - Students — tautan ada di homepage, TAPI /students mengembalikan halaman "Page not found" saat dicek langsung di Fase 0. Kedua fakta ini dicatat (lihat section 12); halaman Students TIDAK dibangun sebagai halaman isi — replika membangun halaman "Page not found" yang sesuai dengan perilaku live yang teramati.
  - Message from the Team — halaman yang ditautkan dari footer; isi TIDAK tercatat — tidak dibangun pada pass ini.
  - Legal — halaman yang ditautkan dari footer; isi TIDAK tercatat — tidak dibangun pada pass ini.
  - GitHub (eksternal) — disebut di peta situs Fase 0; label dan penempatan tautannya TIDAK tercatat — lihat section 12.
- Alur: Waitlist dan "Download the app" — CTA yang teramati di Fase 0; alur/langkah di baliknya (form? halaman eksternal?) TIDAK teramati (tidak ada form yang dikirim saat observasi) — lihat section 9 dan 12.
- Urutan replikasi (per Fase 0): Home, FAQ. Pada pass ini yang dibangun: homepage + FAQ (+ halaman "Page not found" untuk /students, sesuai perilaku live).
- Halaman login/paywall: tidak ada login/paywall di halaman yang terlihat (Fase 0). Alur Waitlist/Download app adalah satu-satunya gerbang ke produk.
- Sifat konten: copy marketing STATIS. Homepage punya visual produk besar; tidak ada video/audio/peta/3D yang terlihat (Fase 0). Bahasa: Inggris saja seperti yang teramati — tidak ditemukan pemilih bahasa. Tema: navy gelap (Fase 0); tidak ada toggle gelap/terang yang terlihat. TIDAK ADA toggle — lihat konflik tema di section 12 (catatan Tole mendeskripsikan halaman sebagai terang/airly — build mengikuti Fase 0).

## 3. PALET WARNA (perkiraan visual — BUKAN nilai observasi stylesheet)
- Latar: navy gelap — perkiraan visual #0a1626 (navy sangat gelap, hampir hitam-biru). Dipakai sebagai latar seluruh halaman.
- Panel: navy sedikit lebih terang dari latar — perkiraan visual #101f33 / #13263f. Dipakai untuk panel visual produk dan kartu.
- Garis pemisah: garis tipis navy keabu-abuan — perkiraan visual #22344d.
- Teks utama: near-white — perkiraan visual #f2f5f9.
- Teks sekunder: abu kebiruan terang — perkiraan visual #b8c4d4; muted: #8ba0b8.
- Aksen: TIDAK ADA warna aksen yang terverifikasi di kedua sumber. Catatan Tole menyebut "one quiet accent for CTAs" TANPA nama/warna — itu deskripsi, bukan nilai. Di replika, CTA memakai tombol terang netral (putih/perkiraan visual #f2f5f9 dengan teks navy gelap) supaya tidak mengarang warna merek; ini pendekatan, bukan hasil observasi — lihat section 12.
- TIDAK ADA gradien yang tercatat; tidak ada warna saturasi di luar visual produk.
- Semua hex di atas adalah PERKIRAAN VISUAL. Tidak ada hex yang dipublikasikan di galeri Lapa Ninja maupun di live site (ditegaskan catatan Tole).

## 4. TIPOGRAFI
- Satu keluarga sans-serif yang bersih di seluruh situs. TIDAK ADA nama font yang dipublikasikan di sumber mana pun (ditegaskan catatan Tole) — jangan karang nama font; di replika dipakai system sans stack.
- Headline pernyataan pendek ("Elevate your thinking", "Generate personal notes from your media.", dst.) dalam sans-serif BERAT MEDIUM (teramati/dideskripsikan) — JANGAN dibuat extra-bold.
- Body copy: sans-serif regular, lebih kecil dari headline, di bawah tiap pernyataan.
- Ritme tipografi: pernyataan (statement) lalu penjelasan singkat, berulang ke bawah halaman.
- Ukuran relatif: headline hero paling besar; headline section pernyataan berukuran sedang; body copy kecil. Nilai px persis TIDAK tercatat — lihat section 12.
- Alignment: tidak tercatat rinci di kedua sumber (tengah vs kiri) — lihat section 12; replika memakai rata tengah untuk hero dan rata kiri untuk blok pernyataan, sebagai pendekatan layout yang paling umum untuk halaman seperti ini, dan menandainya sebagai pendekatan.
- Radius sudut: tidak tercatat — replika memakai sudut membulat kecil pada prompt bar dan tombol (pendekatan, lihat section 12). Bayangan: tidak tercatat. Divider: garis tipis antar-area (perkiraan).

## 5. LAYOUT UMUM
- Single column vertikal, ritme lega dengan banyak ruang kosong (whitespace) — halaman tenang, bukan halaman SaaS yang ramai.
- Pola inti yang berulang: blok "statement + explanation" (headline pendek + satu-dua baris penjelasan), dipakai lima kali dengan ritme identik.
- Visual produk besar di hero (notebook-interface visual) sebagai satu-satunya imagery kuat di halaman.
- Tidak ada feature grid dua belas item, tidak ada tabel harga, tidak ada urgensi palsu (per catatan Tole — ini karakter halaman, bukan elemen yang ditambahkan).

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — SINTESIS dari kedua sumber; urutan relatif bagian yang hanya ada di satu sumber dicatat di section 12:
1. Header / navigasi (label nav TIDAK terverifikasi — lihat 7.1 dan 12)
2. Announcement — "Metrik Works becomes Open Source"
3. Hero — H1 "Elevate your thinking" + subhead (TERPOTONG seperti tercatat) + prompt bar "Ask anything or navigate..." + visual produk besar
4. Feature statement — "Generate personal notes from your media."
5. Feature statement — "Explore your interests from another level."
6. Feature statement — "Private and open."
7. Feature statement — "All in one place."
8. "Wait — There's More" — "Find your curiosity."
9. Beta CTA — "Join the open Beta for Metrik Works now."
10. Footer — "felix notebook" + "handcrafted in the heart of Berlin" + tautan X, Legal, FAQ, Message from the Team
CATATAN URUTAN: catatan Tole menempatkan press quotes (Fast Company, XDA Developers) setelah hero dan testimonials ("What people are saying about Metrik Works") sebelum "Wait — There's More". Fase 0 menyatakan TIDAK ADA testimonial/quote di homepage. KONFLIK — build mengikuti Fase 0: kedua blok itu TIDAK dibangun; isinya tetap dicatat di 7.4/7.8 dengan penanda konflik (lihat section 12).
Halaman FAQ (atas ke bawah):
1. Header / navigasi (sama seperti homepage)
2. H1 "Frequently Asked Questions"
3. Q&A 1 — "Who is Metrik Works for?"
4. Q&A 2 — "What's your business model?"
5. Footer (sama seperti homepage)
Jumlah total Q&A di halaman FAQ TIDAK tercatat (hanya dua pertama yang terekam) — lihat section 12.

## 7. PER SECTION
### 7.1 Header / navigasi + Announcement
- Header: label navigasi TIDAK TERVERIFIKASI di kedua sumber (text fetch Tole tidak mengembalikan label nav; Fase 0 tidak mencatat label nav). Yang terverifikasi ada di situs: CTA "Waitlist" dan "Download the app" (Fase 0). Wordmark: "Metrik Works" (nama produk; bentuk wordmark persis TIDAK tercatat — lihat section 12).
- Di replika, header dibangun minimal: wordmark "Metrik Works" kiri; tautan "Students" dan "FAQ" (keduanya terverifikasi ADA sebagai tautan di situs — Students di homepage, FAQ di footer dan sebagai halaman /faq); CTA "Waitlist" dan "Download the app" kanan. Penempatan tautan/CTA di header adalah PENDEKATAN (tidak tercatat) — lihat section 12.
- Announcement (verbatim): "Metrik Works becomes Open Source"
  - Posisi persis strip pengumuman (di atas header? di bawah header? di atas hero?) TIDAK tercatat — di replika diletakkan tepat di bawah header, di atas hero, sebagai pendekatan (lihat section 12).
  - Apakah pengumuman ini tautan ke repositori atau teks biasa TIDAK tercatat — di replika ditampilkan sebagai teks biasa (bukan tautan), karena rekomendasi audit Tole ("seharusnya menaut ke repositori") adalah rekomendasi, BUKAN observasi.

### 7.2 Hero
- H1 (verbatim, mengikuti Fase 0 — tanpa titik): "Elevate your thinking"
  - KONFLIK TANDA BACA: catatan Tole menulis H1 dengan titik di tiga tempat ("Elevate your thinking."). Build mengikuti Fase 0 (tanpa titik) — lihat section 12.
- Subhead (verbatim, TERPOTONG seperti tercatat di Fase 0 — JANGAN DILENGKAPI): "Metrik Works is an intelligent notebook that brings your files and the web directly into your stream of thou…"
  - KONFLIK: text fetch Tole mencatat kalimat lengkap "...directly into your stream of thought." Build mengikuti instruksi Fase 0: tampilkan apa adanya dengan penanda terpotong — lihat section 12.
- Prompt bar (verbatim, placeholder/teks bar): "Ask anything or navigate..."
  - Ini adalah input produk yang ditampilkan di hero. Perlakuan visual persisnya (ukuran, posisi, ikon) TIDAK terverifikasi (catatan Tole: "visual treatment is not verified").
  - Di replika: input teks sungguhan dengan label (bukan gambar dekoratif), tanpa animasi mengetik — animasi mengetik yang diminta generation prompt Tole adalah karangan format lama, bukan observasi (lihat 7.9 dan 12).
- Visual produk besar: notebook-interface visual di bawah/di sekitar hero (Fase 0: "homepage punya visual produk besar"). Isi persis visualnya (teks di dalam screenshot produk, layout jendela) TIDAK tercatat di kedua sumber — di replika diganti mockup UI notebook yang dibangun dari copy terekam + panel kosong, dan dicatat sebagai perbedaan di laporan verifikasi. TIDAK ADA video/audio di hero.
- Tombol di hero: TIDAK ADA tombol CTA hero yang terverifikasi terpisah dari CTA "Waitlist"/"Download the app" (Fase 0). Tombol "Join the Beta" di header pada generation prompt Tole adalah REKONSTRUKSI (pengakuan Tole sendiri) — TIDAK dibangun.
- Deskripsi galeri lama (BUKAN copy live — jangan dibangun): "Metrik Works puts you at the center of your digital life. It's a browser, file manager, and AI assistant — all in one." Ini deskripsi halaman galeri Lapa Ninja; catatan Tole sendiri menyatakan hero live saat ini berbeda ("Elevate your thinking"). Generation prompt Tole yang menyuruh "keep the product promise line" di hero adalah instruksi format lama yang MENAMBAH teks — aturan Moy melarang. TIDAK dibangun; dicatat di sini supaya tidak "diperbaiki" kembali.

### 7.3 Feature statement 1 — "Generate personal notes from your media."
- Headline (verbatim): "Generate personal notes from your media."
- Penjelasan (verbatim, dua baris seperti tercatat):
  - "Less scrolling, typing, and copying than your browser."
  - "Trillions of pages more powerful than your notes app."
- Visual: notebook-interface visual menyertai blok ini (per catatan Tole) — isi persisnya TIDAK tercatat; di replika memakai stand-in panel yang sama dengan visual hero (lihat 7.2).

### 7.4 Feature statement 2 — "Explore your interests from another level."
- Headline (verbatim): "Explore your interests from another level."
- Penjelasan (verbatim): "Get the summary and the deep dive."
- KONFLIK URUTAN/PRESS QUOTES: catatan Tole menempatkan DUA press quote di antara hero dan blok-blok feature statement ini:
  - "The new Metrik Works browser shows why everyone's trying to connect AI to the web" — dengan baris "As a way to actually make sense of ... research you do around [your browser tabs], there's nothing else like it." — Fast Company
  - "Its main selling point is AI (I know, I know, bear with me), but in a way that actually makes sense." — XDA Developers
  - Fase 0 menyatakan TIDAK ADA testimonial/quote di homepage. KONFLIK — build mengikuti Fase 0: blok press quote TIDAK dibangun. Kutipan di atas dicatat di sini (verbatim dari catatan Tole) supaya tidak hilang, dan konfliknya dicatat di section 12 + laporan verifikasi. Perlu observasi ulang live untuk memutuskan.

### 7.5 Feature statement 3 — "Private and open."
- Headline (verbatim): "Private and open."
- Penjelasan (verbatim): "Metrik Works is designed to be both radically personal and open."

### 7.6 Feature statement 4 — "All in one place."
- Headline (verbatim): "All in one place."
- Penjelasan (verbatim): "Explore the web, your favorite YouTube videos, and your PDFs without leaving your notes. Ask questions, get answers, and keep writing—without context switching."

### 7.7 "Wait — There's More"
- Headline (verbatim): "Wait — There's More"
- Baris di bawahnya (verbatim): "Find your curiosity."
- Isi/detail lain section ini TIDAK tercatat — lihat section 12.

### 7.8 Beta CTA
- Baris (verbatim): "Join the open Beta for Metrik Works now."
- Aksi enrolment: SATU aksi enrolment (per catatan Tole). Bentuk persis aksi itu (tombol? form email? tautan Waitlist?) TIDAK tercatat — di replika ditampilkan sebagai tombol "Waitlist" (CTA yang terverifikasi di Fase 0), sebagai pendekatan; lihat section 12.
- KONFLIK TESTIMONIAL: catatan Tole menempatkan heading "What people are saying about Metrik Works" (testimonials) sebelum section ini. Fase 0 menyatakan TIDAK ADA testimonial/quote di homepage. KONFLIK — build mengikuti Fase 0: blok testimonial TIDAK dibangun. Isi tiap testimonial TIDAK tercatat di catatan Tole (hanya headingnya); generation prompt Tole yang menyuruh membuat "three short testimonial cards" dengan nama karangan adalah instruksi format lama — aturan Moy melarang mengarang nama/testimonial. TIDAK dibangun. Lihat section 12.

### 7.9 Footer
- Footer TANPA heading kolom (Fase 0).
- Baris (verbatim): "handcrafted in the heart of Berlin"
- Baris (verbatim, dari live fetch Tole): "felix notebook"
- Tautan footer (terverifikasi Fase 0): X, Legal, FAQ, Message from the Team.
- URL persis tiap tautan footer (kecuali FAQ = /faq) TIDAK tercatat — di replika: FAQ → faq.html; Legal dan Message from the Team → "#" (halaman tidak dibangun, isi tidak tercatat); X → "#" (URL persis tidak tercatat). Lihat section 12.
- Baris copyright (teks hak cipta, tahun): TIDAK tercatat di kedua sumber — tidak dibangun.
- Penempatan "felix notebook" relatif terhadap baris Berlin TIDAK tercatat — di replika diletakkan di atas baris Berlin, sebagai pendekatan (lihat section 12).

### 7.10 Halaman FAQ (/faq)
- H1 (verbatim): "Frequently Asked Questions"
- Q&A 1 — Pertanyaan (verbatim): "Who is Metrik Works for?"
  - Jawaban (verbatim): "Metrik Works is built for thinkers and creators — for anyone who spends long hours working with information. People who think for a living, yet have no tool designed for how they think. It's for strategists, consultants, lawyers, researchers, product builders, content creators, and students."
- Q&A 2 — Pertanyaan (verbatim): "What's your business model?"
  - Jawaban (verbatim): "Metrik Works is free to use today. As we grow, we plan to offer advanced features and capabilities for power users as part of a premium offering. In time, we also plan to offer hosted services."
- Jumlah total Q&A di halaman ini TIDAK tercatat — hanya dua pertama yang terekam; JANGAN mengarang Q&A tambahan.
- Model interaksi FAQ (accordion vs semua jawaban tampil sekaligus) TIDAK tercatat di kedua sumber — di replika SEMUA jawaban ditampilkan sekaligus (tampil penuh, tanpa accordion), dan ketidakpastian ini dicatat di section 8 dan 12. Jangan diubah menjadi accordion tanpa observasi.
- Intro/teks lain di halaman FAQ (di luar H1 dan dua Q&A): TIDAK tercatat — tidak dibangun.

### 7.11 Halaman Students (/students) — "Page not found"
- Tautan "Students" ADA di homepage (Fase 0).
- /students mengembalikan halaman "Page not found" saat dicek langsung di Fase 0.
- Teks persis halaman "Page not found" itu (selain frasa tersebut) TIDAK tercatat — replika membangun halaman minimal dengan heading "Page not found" dan tautan kembali ke Home; tidak ada isi lain yang dikarang.

## 8. KOMPONEN & INTERAKSI
- Statement + explanation block: headline pendek + satu-dua baris penjelasan. Dipakai lima kali (7.3–7.6 + pola yang sama) dengan ritme identik — komponen inti halaman.
- Prompt bar: input "Ask anything or navigate..." di hero. Di replika: input teks sungguhan berlabel, keyboard-focusable, tanpa animasi mengetik (animasi mengetik yang diminta generation prompt Tole TIDAK teramati — jangan dibangun). Perilaku submit TIDAK tercatat — input tidak mengirim ke mana pun di replika.
- Announcement strip: teks "Metrik Works becomes Open Source" (bukan tautan — lihat 7.1).
- Beta CTA block: satu baris + aksi enrolment, dipakai sekali di penutup.
- Tombol: "Waitlist" dan "Download the app" (Fase 0). Bentuk persis (pill? persegi? warna?) TIDAK tercatat — replika memakai tombol pill terang netral (pendekatan, lihat 12).
- FAQ: semua jawaban tampil sekaligus (lihat 7.10) — BUKAN accordion (tidak terverifikasi sebagai accordion; jangan ubah modelnya).
### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 9 gerakan. Belum teramati: 4 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Animasi typewriter prompt di kotak search hero | auto (loop) | Prompt diketik bergantian di kotak search hero: "Find theologica \|" → "Summarize interesting articles from all-tabs today \|" → "Research this city council candidate using NYC City Council Tab \|" → "Turn this CSV into an interactive table with visio \|" | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser Env 2) |
| 2 | Fade-in kartu melayang hero saat load | load | Kartu melayang di sekitar hero fade-in tak lama setelah load | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser Env 2) |
| 3 | Drift halus gambar melayang hero | kontinu | Empat gambar melayang di sekitar hero drift halus terus-menerus | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser Env 2) |
| 4 | Latar langit/awan hero | — | Statis — tidak ada gerakan teramati antar shot | tidak tercatat | Terverifikasi: tidak ada gerakan (observasi live 23 Nov 2026, cloud browser Env 2) |
| 5 | Ganti quote testimonial via dot | klik dot testimonial | Klik dot 2 mengganti quote ke quote Fast Company ("As a way to actually make sense of ... research you do around [your browser tabs], there's nothing else like it.") dan dot 2 menjadi dot terisi/aktif | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser Env 2) |
| 6 | Seleksi kartu "Open Source" di "Private and open." | klik kartu | Kartu "Open Source" menjadi biru/highlight dan media fitur di atasnya berganti ke screenshot notebook Godot ("Metrik Works / Learning Godot", "Chapter 2: Core Concepts"); kartu "Local & open data" dan "Open Intelligence" tetap putih | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser Env 2) |
| 7 | Hover tombol "Download" | hover | Tidak ada perubahan terlihat saat hover tombol biru "Download" | tidak tercatat | Terverifikasi: tidak ada animasi hover (observasi live 23 Nov 2026, cloud browser Env 2) |
| 8 | Loader/preloader | load | Tidak ada preloader text/logo/counter — halaman terbuka terbentuk penuh (hero langit biru) dan langsung bisa dipakai | tidak tercatat | Terverifikasi: tidak ada loader (observasi live 23 Nov 2026, cloud browser Env 2) |
| 9 | Scroll halaman — pinned / scroll-jacking | scroll | Hero sangat tinggi (satu langkah scroll penuh hampir tidak menggerakkan halaman); tidak ada section pinned atau scroll-jacking yang terkonfirmasi | tidak tercatat | Terverifikasi: tidak ada pinned/scroll-jacking (observasi live 23 Nov 2026, cloud browser Env 2) |
| 10 | Fade-and-rise statement block saat scroll | scroll | Klaim Tole: tiap blok statement memudar dan naik saat masuk viewport — tidak terkonfirmasi saat scroll live 23 Nov | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll dilakukan, fade-and-rise tidak teramati secara eksplisit |
| 11 | Parallax visual notebook | scroll | Klaim Tole: visual notebook bergeser sangat sedikit mengikuti scroll — tidak terkonfirmasi saat scroll live 23 Nov | tidak tercatat | BELUM TERAMATI — perlu observasi ulang |
| 12 | Fade-in berurutan kartu press-quote | scroll | Kartu quote/testimonial ADA live (lihat baris 5), tapi fade-in berurutan saat scroll tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang |
| 13 | Video promo/demo ("Metrik Works promo video", "Browser demonstration video") | klik/play | Video tidak diputar saat observasi 23 Nov (aturan tanpa audio); perilaku play/animasi video tidak diketahui | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: putar video promo/demo dan amati |
- State komponen: empty/no-data, loading, error, hover, aktif/nonaktif — TIDAK tercatat di kedua sumber. Filter/sort/search, pagination, load more, infinite scroll — tidak ada yang tercatat di halaman yang ditiru.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan asumsikan; tidak dibangun.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di halaman yang ditiru.
- Alur yang diketahui namanya saja: Waitlist dan "Download the app" (Fase 0). Langkah-langkahnya (klik → apa?) TIDAK teramati — tidak ada form yang dikirim saat observasi. Di replika, kedua CTA memakai href "#" (tidak mengarah ke alur sungguhan); dicatat di section 12.
- Navigasi: klik tautan nav/footer → halaman terkait (Home, FAQ, Students → "Page not found"); klik Legal / Message from the Team / X → tidak dibangun pada pass ini (href "#").

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Catatan Tole (tidak terverifikasi): prompt bar dan layout press-quote adalah risiko mobile yang paling jelas. Karena press quote tidak dibangun (konflik Fase 0), risiko yang tersisa adalah prompt bar — di replika, prompt bar memakai lebar penuh dengan max-width supaya tidak overflow di layar kecil; ini fallback dasar, BUKAN hasil observasi.

## 11. YANG TIDAK ADA
- TIDAK ADA testimonial/quote di homepage (Fase 0) — press quote Fast Company/XDA dan heading testimonial "What people are saying about Metrik Works" dari catatan Tole TIDAK dibangun karena konflik ini; lihat 7.4, 7.8, dan 12.
- TIDAK ADA tombol "Join the Beta" di header — itu rekonstruksi generation prompt Tole, bukan observasi. CTA yang terverifikasi adalah "Waitlist" dan "Download the app".
- TIDAK ADA "how it works" strip tiga langkah — itu rekomendasi audit format lama Tole ("add one short 'how it works' strip"), BUKAN situs asli. Jangan ditambahkan.
- TIDAK ADA tautan "Read the docs / see it in action" di samping beta CTA — rekomendasi audit Tole, bukan observasi.
- TIDAK ADA animasi mengetik di prompt bar, fade-and-rise saat scroll, parallax visual notebook, atau fade-in berurutan — semua itu diminta generation prompt Tole, TIDAK teramati.
- TIDAK ADA kartu testimonial karangan (generation prompt Tole menyuruh tiga kartu testimonial tanpa nama nyata — tetap karangan; aturan Moy melarang).
- TIDAK ADA tabel harga/pricing, feature grid, form newsletter, popup, modal, banner cookie, kolom pencarian, keranjang, atau checkout yang teramati di halaman yang ditiru.
- TIDAK ADA video, audio, peta, penampil 3D, atau embed di homepage (terkonfirmasi Fase 0).
- TIDAK ADA pengalih bahasa; TIDAK ADA toggle gelap/terang (terkonfirmasi Fase 0).
- TIDAK ADA halaman Students yang berfungsi — /students mengembalikan "Page not found" (Fase 0).
- TIDAK ADA baris copyright yang tercatat — tidak dibangun.
- Produk/aplikasi Metrik Works di balik Waitlist/Download TIDAK dibangun; hanya tampilan luar (CTA) yang direplikasi.
- Deskripsi galeri lama "Metrik Works puts you at the center of your digital life..." TIDAK dibangun (bukan copy live saat ini).

## 12. YANG BELUM PASTI
- KONFLIK TEMA (Critical): catatan Tole mendeskripsikan halaman sebagai TERANG, airy, minimal — "light background with dark text", "light neutral background, dark text, and one quiet accent" — dan menyatakan tidak ada hex yang dipublikasikan. Fase 0 (browser live, 22 Nov 2026, 21:20–21:30 WIB) menyatakan tema NAVY GELAP. Build mengikuti Fase 0 (observasi browser live, paling baru). Kemungkinan halaman berubah sejak fetch Tole, atau salah satu sumber salah baca. Perlu observasi ulang live (screenshot) untuk memastikan tema dan mengambil perkiraan hex yang benar.
- KONFLIK PRESS QUOTE / TESTIMONIAL (Critical): catatan Tole (text fetch live) memverifikasi dua press quote (Fast Company, XDA Developers) di bawah hero dan heading "What people are saying about Metrik Works". Fase 0 menyatakan TIDAK ADA testimonial/quote di homepage. Build mengikuti Fase 0: kedua blok TIDAK dibangun. Kutipan dicatat verbatim di 7.4/7.8 supaya tidak hilang. Perlu observasi ulang live (scroll homepage penuh) untuk memutuskan mana yang benar.
- KONFLIK SUBHEAD HERO (High): text fetch Tole mencatat subhead lengkap "...directly into your stream of thought." Ekstraksi Fase 0 terpotong: "...directly into your stream of thou…". Build menampilkan versi TERPOTONG sesuai instruksi Fase 0 (jangan dilengkapi). Perlu cek ulang live untuk konfirmasi kalimat lengkap — bila terkonfirmasi, ganti penanda terpotong dengan kalimat lengkap.
- KONFLIK TANDA BACA H1 (Low): Tole menulis "Elevate your thinking." (dengan titik) di tiga tempat; Fase 0 menulis "Elevate your thinking" (tanpa titik). Build mengikuti Fase 0. Perlu cek ulang live.
- Label navigasi header: TIDAK terverifikasi di kedua sumber. Penempatan "Students"/"FAQ" di header replika dan penempatan CTA "Waitlist"/"Download the app" di header adalah PENDEKATAN, bukan observasi.
- Bentuk wordmark "Metrik Works": TIDAK tercatat (teks? logo? "Metrik Works"?). Replika memakai teks "Metrik Works".
- Posisi strip pengumuman "Metrik Works becomes Open Source" (di atas/bawah header) TIDAK tercatat — pendekatan di replika: di bawah header, di atas hero.
- Apakah pengumuman itu tautan ke repositori: TIDAK tercatat — replika memakai teks biasa.
- Perlakuan visual prompt bar, ukuran/posisi, dan isi visual produk hero: TIDAK terverifikasi (catatan Tole: image-led area, tidak bisa dideskripsikan dari text fetch). Mockup notebook di replika adalah stand-in.
- Bentuk persis tombol "Waitlist"/"Download the app" (pill? warna? posisi persis?) TIDAK tercatat — pendekatan tombol pill terang netral.
- Bentuk persis aksi enrolment beta ("Join the open Beta for Metrik Works now."): TIDAK tercatat — replika memakai tombol "Waitlist" sebagai pendekatan.
- Isi section "Wait — There's More" selain "Find your curiosity.": TIDAK tercatat.
- Jumlah total Q&A di /faq: TIDAK tercatat (hanya dua pertama terekam). Model interaksi FAQ (accordion vs tampil semua): TIDAK tercatat — replika menampilkan semua jawaban sekaligus.
- Isi halaman Message from the Team dan Legal: TIDAK tercatat — tidak dibangun.
- Label dan penempatan tautan GitHub eksternal: TIDAK tercatat (hanya disebut di peta situs Fase 0).
- URL persis tautan X di footer dan URL Legal/Message from the Team: TIDAK tercatat.
- Penempatan "felix notebook" relatif terhadap "handcrafted in the heart of Berlin": TIDAK tercatat — pendekatan di replika: di atas baris Berlin.
- Teks persis halaman "Page not found" di /students selain frasa itu: TIDAK tercatat.
- Semua nilai hex dan nama font: TIDAK ADA yang dipublikasikan; semua hex di section 3 adalah PERKIRAAN VISUAL dari tema navy gelap Fase 0, dan nama font tidak dikarang (system sans stack). Bila hex/font teridentifikasi dari sumber tepercaya, ganti.
- Ukuran px persis, alignment (tengah vs kiri) tiap section, radius sudut, bayangan: TIDAK tercatat — nilai di replika adalah pendekatan.
- Alur Waitlist/Download app (langkah 1 → 2 → 3): TIDAK teramati.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada.
- Judul halaman (title tag): tidak tercatat di kedua sumber.
- Perilaku header saat scroll (fixed? menyusut?): tidak tercatat.
- Layout tablet/mobile: belum terverifikasi.
- Foto/gambar berhak cipta: screenshot produk tidak bisa disalin mentah — replika memakai mockup UI yang dibangun ulang dari teks terekam dan stand-in panel, dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Konten dinamis: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.

- REVISI 23 NOV — KONFLIK TEMA TERSELESAIKAN (live): observasi live 23 Nov 2026 menampilkan hero langit biru (tema TERANG) — mendukung catatan Tole, membantah Fase 0 (navy gelap). Build yang mengikuti Fase 0 (navy gelap) PERLU PERBAIKAN tema.
- REVISI 23 NOV — KONFLIK TESTIMONIAL TERSELESAIKAN (live): section "What people are saying about Metrik Works" ADA live 23 Nov, dengan dot navigasi dan quote Fast Company — membantah Fase 0. Build TIDAK membangun blok ini — PERLU PERBAIKAN (tambah section testimonial + dot + pergantian quote).
- REVISI 23 NOV — Animasi typewriter di prompt bar TERVERIFIKASI live (lihat §8A baris 1) — membantah klaim lama di §8/§11 "TIDAK ADA animasi mengetik"; prosa §8/§11 perlu diperbarui dan build perlu menambahkan animasi typewriter.
- REVISI 23 NOV — Logo Fast Company gagal load live (teks alt "Fast Company logo" tampil sebagai broken-image) — cacat pemuatan gambar yang teramati, BUKAN pilihan desain; jangan direplikasi sebagai teks.
- REVISI 23 NOV — Isi "Wait — There's More" teramati live: Citations, Personalize your Notebooks, Vertical Tabs, Surflets, Dark Mode, Import local Files. Kartu "Private and open.": "Local & open data", "Open Intelligence", "Open Source" (klik memilih kartu + mengganti media fitur — lihat §8A baris 6).
- REVISI 23 NOV — Laporan observasi menulis H1 "Elevate your thinking." (dengan titik) — mendukung Tole; konfirmasi via screenshot sebelum mengubah build.
