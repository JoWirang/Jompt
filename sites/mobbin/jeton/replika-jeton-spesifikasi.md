# SPESIFIKASI REPLIKA — Meridian Pay (meridianpay.example)
# URL layar Meridian Pay: TIDAK ADA — tidak ada URL layar Meridian Pay yang spesifik.
# URL halaman section Mobbin (sumber Fase 0): https://meridianpay.example
# URL live yang dicatat Tole: https://meridianpay.example
# JENIS SITUS: Company profile / landing page (fintech / e-wallet & payments — Meridian Pay Bank, digital financial partner)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text fetch live homepage, bukan observasi visual browser).
# Fase 0: 22 Nov 2026, 21:20–21:22 WIB (browser, halaman section Mobbin).
# Catatan: SEMUA nilai hex dan nama font di bawah ini berasal dari ANALISIS PIHAK KETIGA
# atas meridianpay.example, BUKAN dari Meridian Pay dan BUKAN dari observasi visual. Nilai-nilai itu
# diperlakukan sebagai "third-party reported" dan ditandai di tiap tempat muncul.
# Hex lain yang muncul adalah PERKIRAAN VISUAL.
# PERINGATAN — TIDAK TERVERIFIKASI SECARA VISUAL: Fase 0 TIDAK melihat satu pun teks,
# layout, warna, atau gambar layar Meridian Pay. Preview Meridian Pay di halaman section Mobbin tidak
# ter-render (video "Unable to play media." / placeholder abu). SELURUH isi visual
# layar Meridian Pay dalam spesifikasi ini berasal dari catatan Fase 1 Tole (text fetch
# homepage 22 Nov 2026) dan DITANDAI sebagai tidak terverifikasi visual di tiap bagian.
# Sumber: ~/workspace/handoff-tole-98-sites/mobbin/28-jeton/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/mobbin-fase-0-batch3-2026-11-22.md (Fase 0, bagian Meridian Pay).

---

## 1. IDENTITAS
- Nama situs: Meridian Pay (Meridian Pay Bank — Your Digital Financial Partner)
- URL live (dicatat Tole): https://meridianpay.example
- URL halaman section Mobbin (sumber Fase 0): https://meridianpay.example
- JENIS SITUS: Company profile / landing page — homepage marketing fintech / e-wallet & payments (Meridian Pay Bank — digital financial partner). (Tole — tidak terverifikasi visual.)
- Maker (dicatat Tole): Meridian Pay Bank Limited; rebrand dan website oleh Büro (Burocratik). (Tole — tidak terverifikasi visual.)
- Judul halaman (title tag, dicatat Tole): "Meridian Pay Bank — Your Digital Financial Partner". (Tole — tidak terverifikasi visual.)
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text fetch live homepage, kurang dari satu menit sebelum dibaca — per catatan Tole); Fase 0: 22 Nov 2026, 21:20–21:22 WIB (browser, halaman section Mobbin).
- Sumber observasi: catatan Fase 1 Tole ditulis dari text fetch homepage live (bukan screenshot/render browser) ditambah analisis pihak ketiga; Fase 0 dari pembukaan halaman section Downloads Mobbin di browser — TIDAK ADA layar Meridian Pay yang terlihat di Fase 0.
- Status verifikasi visual: TIDAK TERVERIFIKASI — tidak ada satu pun elemen layar Meridian Pay yang teramati secara visual di pass ini. Semua isi di bawah ini adalah "menurut catatan Tole" kecuali yang secara eksplisit ditandai "(Fase 0 — terverifikasi)".

## 2. PETA SITUS
- Arsitektur: SATU HALAMAN yang ditiru (homepage https://meridianpay.example). Apakah situs aslinya multi-page atau satu halaman TIDAK TERCATAT — nav dan footer tidak tertangkap di text fetch Tole, jadi halaman lain (jika ada) tidak diketahui. (Tole — tidak terverifikasi visual.)
- Halaman yang ditiru pada pass ini: homepage saja.
- Halaman di balik login/paywall: tidak tercatat apakah ada area login/paywall; tidak dimasuki, tidak dibangun.
- Konteks galeri (Fase 0 — terverifikasi): Meridian Pay muncul TIGA KALI di grid halaman section Downloads Mobbin, masing-masing dengan tag "Downloads, Finance, 3D, Scroll Effects, Glass" (yang ketiga juga "Stats Section"). Halaman section itu sendiri: "Download Page UI | Top Download Page UI Examples", heading "1,032 Download page UI examples", sub-copy "Download pages are where visitors grab resources like apps, reports, or files. Explore download page design examples to improve conversions and streamline access.", filter Categories / Sections / Styles, sort "Latest", jumlah tag "Sections 1,031, Categories 7, Styles 10, Finance 32, Minimal 10, 3D 5, Light 16, Motion 6, Scroll Effects 5, Technology 11, Glass 6, Dark 4, Fun 3, Illustration 4, Large Type 2, Editorial 1, Green 1, Social Proof 1, Business 1, E-commerce 1, Health 1, Purple 1, Black & White 1, Music 1". Brand lain yang terlihat di halaman itu: Legend, Luma, Mercury, Paraform, Tally, Pika, Wrike, Mural, Vercel, Retool, Airtable, Notion. Halaman berakhir di gate login Mobbin: "Log in or join for free to continue browsing, Continue with Google, See other options" — tidak sign-in.
- Sifat konten (Tole — tidak terverifikasi visual): sebagian besar konten marketing STATIS; ada elemen interaktif yang tidak teramati perilakunya (tab kapabilitas, converter exchange, 3D coin loops). Gambar dilayani dari Sanity CDN (cdn.sanity.io) dengan parameter width/quality (w=425&q=90; satu foto testimonial besar w=3400&fm=webp&q=80). Tech stack live site tidak dipublikasikan di halaman. Tidak ada video/audio/peta yang teramati di text fetch. Bahasa: Inggris saja seperti yang teramati. Mode gelap/terang: tidak tercatat. Tidak ada data live yang teramati selain angka "8,58" di section Exchange (pasangan mata uangnya tidak tertangkap — lihat section 12).
- Catatan galeri: URL Mobbin di atas adalah halaman section bersama (Downloads), bukan halaman detail per-produk — Meridian Pay terdaftar di section Downloads; tidak ada halaman detail Meridian Pay terpisah di Mobbin untuk dikutip. (Tole + Fase 0 — terverifikasi di Fase 0.)

## 3. PALET WARNA (third-party reported — BUKAN nilai observasi; tiap nilai dilabeli)
- Canvas halaman: putih — dilaporkan pihak ketiga sebagai #ffffff (third-party reported).
- Aksen merek: satu oranye-merah menyala — dilaporkan pihak ketiga sebagai #f73b20 ("Signal Orange"), dengan tint #f84d35 (third-party reported). Dipakai hanya untuk CTA utama, momen merek, dan pungtuasi visual (menurut catatan Tole).
- Tinta teks: cokelat nyaris-hitam yang hangat — dilaporkan pihak ketiga sebagai #360802 ("Ink Roast") (third-party reported).
- Cucian pastel sesekali untuk kartu fitur — dideskripsikan, TIDAK ADA hex yang dilaporkan (third-party reported: tidak ada nilai).
- Citra merek 3D berbentuk koin membawa cerita warna (menurut catatan Tole; tidak teramati visual).
- Tidak ada warna lain yang dilaporkan. Tidak ada gradien yang dilaporkan kecuali efek kaca (glass) yang disebut di tag Mobbin (Fase 0 — terverifikasi sebagai tag, bukan sebagai warna teramati).
- TIDAK ADA hex yang dipublikasikan Meridian Pay sendiri di homepage-nya — semua hex di atas adalah laporan pihak ketiga, bukan nilai dari Meridian Pay dan bukan dari observasi visual.

## 4. TIPOGRAFI
- Satu keluarga sans di seluruh situs. Analisis pihak ketiga melaporkan Sequel Sans sebagai keluarga yang dipakai di semua ukuran dan berat — nama font ini TIDAK dinyatakan di mana pun di halaman live itu sendiri, jadi dilaporkan di sini sebagai analisis pihak ketiga, bukan fakta terverifikasi di halaman (third-party reported).
- Headline display: oversized dan tight-set — dilaporkan line-height 0.9–1.0 pada 72–155px (third-party reported). Berat: regular-to-medium (dilaporkan pihak ketiga).
- Section heading: dilaporkan 40–56px (third-party reported). Body copy: dilaporkan 16–18px (third-party reported).
- Headline memakai sentence case (menurut catatan Tole).
- Radius sudut: dilaporkan 16px untuk kartu (third-party reported). Elemen pill hanya untuk pill/tag sejati. Permukaan flat dengan "inverted shadow" lift yang dilaporkan analisis pihak ketiga (bayangan dari bawah, bukan dari atas) (third-party reported).
- Tidak ada nama font atau nilai hex lain yang ditambahkan. Pengganti font di replika: Inter (pengganti terdekat untuk Sequel Sans yang dilaporkan pihak ketiga — dicatat sebagai pengganti di laporan verifikasi).

## 5. LAYOUT UMUM
- Kanvas putih luas, flat, spacious, sengaja tanpa dekorasi (menurut catatan Tole — tidak terverifikasi visual).
- Satu oranye, satu typeface, kartu geometris membulat, 3D coin loops, whitespace besar (menurut catatan Tole).
- Tidak ada elevasi berat atau border dekoratif; kedalaman berasal dari kartu membulat, coin loop 3D, dan whitespace (menurut catatan Tole).
- Narasi scroll dari atas ke bawah: unify finances → move money across Europe → add/send dalam beberapa tap → payment methods → fast/safe → one app → card → exchange → client voices (menurut catatan Tole).
- Lebar maksimum container, padding sisi, dan jarak antar-section TIDAK TERCATAT — lihat section 12.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — SELURUHNYA menurut catatan Tole (tidak terverifikasi visual):
1. Header / navigasi (label TIDAK TERCATAT — lihat section 12)
2. Hero — "Unify your finances" + app-snippet cards (Deposit, Send, Pay, Send, Exchange)
3. Promise strip — "All currencies" / "One App" / "Move your money across Europe"
4. Add / send — "Add or send in a few taps"
5. Reach — "50+ payment methods across Europe"
6. Trust — "Fast and safe transactions" / "Simple, fast & safe"
7. One app — "All your finances, in one app."
8. Meridian Pay Card — "Meridian Pay Card"
9. Exchange — "Exchange" / "8,58"
10. Testimonials — "Hear it from our clients"
11. Footer (tautan TIDAK TERCATAT — lihat section 12)
- Urutan di atas mengikuti urutan tercantum di catatan Tole; tidak ada sumber kedua yang mengonfirmasi urutan ini — lihat section 12.

## 7. PER SECTION
Semua teks di bawah ini disalin VERBATIM dari catatan Tole (text fetch 22 Nov 2026). TIDAK ADA satu pun yang terverifikasi secara visual di pass ini — tiap section ditandai demikian.

### 7.1 Header / navigasi (Tole — tidak terverifikasi visual; label TIDAK TERCATAT)
- Text fetch TIDAK mengembalikan label nav header atau daftar tautan footer, jadi label nav persis TIDAK TERVERIFIKASI.
- Yang dicatat Tole: navigasi atas minimal putih, wordmark Meridian Pay kiri, tautan, dan CTA download pill oranye — ini adalah DESKRIPSI dari generation prompt Tole, BUKAN label teramati. Label tautan dan label CTA TIDAK TERCATAT. Di replika, header hanya menampilkan wordmark "Meridian Pay" + penanda — jangan dikarang labelnya. Lihat section 12.
- Tidak ada: kolom pencarian, ikon keranjang/akun, pengalih bahasa — TIDAK TERCATAT (bukan "tidak ada"), lihat section 12.
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK TERCATAT — lihat section 12.

### 7.2 Hero (Tole — tidak terverifikasi visual)
- Judul halaman (title tag): "Meridian Pay Bank — Your Digital Financial Partner"
- Headline (verbatim): "Unify your finances"
- Visual: app-snippet imagery dengan label (verbatim, dalam urutan tercantum): Deposit, Send, Pay, Send, Exchange. (Perhatikan: "Send" muncul dua kali seperti tercatat — jangan "diperbaiki" menjadi satu.)
- Visual 3D coin loop: dideskripsikan oleh agensi rebrand (koin bergerak) dan tag Mobbin "3D" — TIDAK TERAMATI di text fetch maupun di Fase 0. Di replika diganti stand-in (cakram oranye sederhana) dan dicatat sebagai perbedaan di laporan verifikasi.
- Tombol app-store / download di hero: TIDAK TERCATAT (text fetch tidak mengembalikannya). Jangan dibuat — lihat section 12.

### 7.3 Promise strip (Tole — tidak terverifikasi visual)
- Teks (verbatim): "All currencies" / "One App" / "Move your money across Europe" / "Send money anywhere in the EU, effortlessly."

### 7.4 Add / send (Tole — tidak terverifikasi visual)
- Judul (verbatim): "Add or send in a few taps"
- Sub-copy (verbatim): "Easily add or send money from your account."

### 7.5 Reach (Tole — tidak terverifikasi visual)
- Judul (verbatim): "50+ payment methods across Europe"
- Sub-copy (verbatim): "Meridian Pay is seamlessly connected with more than 25 countries, and 50 payment methods."

### 7.6 Trust (Tole — tidak terverifikasi visual)
- Judul (verbatim): "Fast and safe transactions"
- Sub-copy (verbatim): "Fast and safe transactions at your fingertips."
- Strip kepercayaan (verbatim): "Simple, fast & safe" — fragmen "Simple" dan "fast & safe" juga tercatat sebagai bagian dari strip ini.
- TIDAK ADA proof line (standar keamanan / waktu settlement) di bawah strip ini di catatan Tole — generation prompt Tole merekomendasikan MENAMBAHKANNYA sebagai "fix" audit. Itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah elemen: replika TIDAK menambahkan proof line. Lihat section 11 dan laporan verifikasi.

### 7.7 One app (Tole — tidak terverifikasi visual)
- Judul (verbatim): "All your finances, in one app."
- Sub-copy (verbatim): "Join 1M+ happy users today."

### 7.8 Meridian Pay Card (Tole — tidak terverifikasi visual)
- Judul (verbatim): "Meridian Pay Card"
- Copy (verbatim): "Contactless payments? Sure. Spending limits? Check. Card freezing? Also check."
- Visual kartu: tidak dideskripsikan rinci di catatan Tole selain "card visual" di generation prompt — bentuk/warna kartu TIDAK TERCATAT. Di replika ditampilkan sebagai kartu checklist + stand-in visual kartu, dicatat sebagai perbedaan.

### 7.9 Exchange (Tole — tidak terverifikasi visual)
- Judul (verbatim): "Exchange"
- Sub-copy (verbatim): "Convert fiat cash easily."
- Angka konversi (verbatim, seperti ter-render di fetch): "8,58" — pasangan mata uangnya TIDAK TERTANGKAP, jadi dikutip tanpa pasangan. JANGAN dilengkapi menjadi "1 EUR = 8,58 …" atau ditambah timestamp — generation prompt Tole merekomendasikan itu sebagai "fix" audit, BUKAN situs asli. Aturan Moy: salin apa adanya ("8,58" telanjang seperti teramati). Lihat section 11 dan laporan verifikasi.

### 7.10 Testimonials — "Hear it from our clients" (Tole — tidak terverifikasi visual)
- Judul section (verbatim): "Hear it from our clients"
- Empat kartu testimonial (verbatim, judul — isi — atribusi):
  1. "Recommended — Very happy with the app. Does what it says, simple payments and transactions. Quick account verification and withdrawals. 24/7 support available." — VK Vamsi K.
  2. "Awesome app very user friendly — Would highly recommend Meridian Pay to my friends." — LA Leonie A.
  3. "The best payment solution for German customers — I've been a Meridian Pay user for a few years! The support was always great and I'm always able to make my payments to the websites I want with no problem." — KR Karl R.
  4. "Easy and Fast — Great app for fast and easy transfers. I have been using Meridian Pay for a while now without any problem. I have recently started using their Meridian Pay Card for my everyday purchases too." — DP Dennis P.
- Foto testimonial besar (w=3400&fm=webp&q=80) disebut di catatan Tole sebagai aset Sanity CDN — isi/posisi foto TIDAK TERCATAT. Di replika tidak ada foto testimonial; dicatat sebagai perbedaan.

### 7.11 Footer (Tole — tidak terverifikasi visual; TIDAK TERCATAT)
- Daftar tautan footer TIDAK TERTANGKAP di text fetch. Label tautan, baris copyright, dan kredit TIDAK TERCATAT.
- Tombol download app-store di footer: TIDAK TERCATAT (section Downloads Mobbin mengimplikasikan area download, tapi tidak ada label tombol yang dikembalikan). Di replika, footer hanya penanda — jangan dikarang. Lihat section 12.
- Generation prompt Tole menyebut "minimal white footer with download buttons and legal links" — itu deskripsi generik, BUKAN daftar tautan teramati.

## 8. KOMPONEN & INTERAKSI
- App-snippet image cards (Deposit, Send, Pay, Send, Exchange) dengan imagery Sanity CDN; capability tabs DIIMPLIKASIKAN oleh label snippet (menurut catatan Tole) — perilaku tab TIDAK TERAMATI di rendered browser. Di replika, kartu snippet ditampilkan STATIS; tab switching TIDAK dibangun sebagai interaksi berfungsi (perilaku tidak terverifikasi).
- Reach stat block: "50+ methods, 25+ countries" (verbatim di section 7.5).
- Three-word trust strip: "Simple, fast & safe".
- Meridian Pay Card feature checklist: contactless / spending limits / card freezing, masing-masing dijawab "check" (verbatim di section 7.8: "Sure." / "Check." / "Also check.").
- Exchange converter menampilkan "8,58" (tanpa pasangan — lihat 7.9). Converter TIDAK dibangun sebagai converter yang berfungsi/berupdate — perilakunya tidak teramati.
- Testimonial cards: judul pendek, isi, inisial + nama reviewer.
- Animasi: 3D coin loops (tidak teramati), scroll reveal "unhurried, minimal motion" (deskripsi agensi rebrand, bukan observasi) — TIDAK DIBANGUN sebagai animasi; replika statis. Testimonial "drift gently on hover" dari generation prompt Tole adalah instruksi generasi, BUKAN perilaku teramati — TIDAK DIBANGUN.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 0 gerakan. Belum teramati: 7 gerakan/elemen.
Klaim Tole yang tidak terverifikasi: 5 gerakan.

Catatan batas: layar ini adalah SATU capture statis Mobbin (bukan video/situs live). Gerakan hanya bisa dinilai dari keadaan akhir yang terekam; tidak ada gerakan yang teramati berfungsi di capture ini. Jangan membangun gerakan apa pun dari tabel ini tanpa observasi ulang live.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | 3D coin loops rotate pelan | auto | Koin 3D berputar pelan di hero dan di samping tiap section aplikasi (dengan poster statis sebagai fallback) | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 2 | Scroll reveals unhurried minimal | scroll | Section muncul dengan gerakan minimal dan tidak terburu-buru | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 3 | Capability tabs switch snippet card | klik | Tab kapabilitas (Deposit/Send/Pay/Exchange) mengganti kartu snippet | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 4 | Exchange converter update rate display | auto | Converter exchange memperbarui tampilan kurs | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | Testimonial cards drift saat hover | hover | Kartu testimoni bergeser lembut saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | Teks scramble/glitch saat load | load | Tidak ada yang bisa diamati — tidak ada layar yang ter-render di Fase 0 (preview video "Unable to play media.") | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka live site dan amati teks headline saat load |
| 7 | Loader/preloader saat layar dimuat | load | Tidak ada yang bisa diamati — tidak ada layar yang ter-render di Fase 0 (preview video "Unable to play media.") | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati layar saat pertama dimuat di browser |
- State komponen (kosong/loading/error/hover/aktif/nonaktif): TIDAK TERCATAT.
- Filter/sort/search, pagination, load more, infinite scroll: TIDAK TERCATAT di homepage.
- Loader/preloader: TIDAK DISEBUTKAN di catatan Tole — tidak terverifikasi apakah ada; jangan diasumsikan.
- Konsistensi (menurut catatan Tole): tinggi — satu oranye, satu typeface, radius kartu 16px (dilaporkan pihak ketiga), pill hanya untuk pill/tag sejati, permukaan flat dengan "inverted shadow" lift (dilaporkan pihak ketiga).
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian yang tercatat di homepage.
- Satu-satunya alur yang tercatat (menurut catatan Tole): funnel menuju download app / join — Hero promise ("Unify your finances") → capability tabs (Deposit / Send / Pay / Exchange) → reach (25+ countries, 50+ methods) → trust (fast & safe) → app + 1M+ users → Meridian Pay Card → Exchange → testimonials.
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi (tidak ada observasi browser atas layar Meridian Pay sama sekali di pass ini).
- Tombol download app-store: label TIDAK TERCATAT, jadi alur download tidak bisa dibangun — hanya dicatat.

## 10. RESPONSIF
- Diamati hanya dari SATU text fetch desktop (Tole) + halaman section Mobbin desktop (Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Replika dibangun SATU layar desktop 1440×900 landscape sesuai penugasan; fallback responsif dasar di replika adalah asumsi, bukan hasil observasi — dicatat sebagai perbedaan di laporan verifikasi.

## 11. YANG TIDAK ADA
- TIDAK ADA fees/limits/exchange rates yang terlihat di homepage (menurut catatan Tole). Generation prompt Tole merekomendasikan MENAMBAH "fees-at-a-glance strip" sebagai fix audit — itu BUKAN situs asli. Aturan Moy: replika TIDAK menambahkan fees strip.
- TIDAK ADA proof line di bawah trust strip di catatan Tole — JANGAN ditambahkan (lihat 7.6).
- TIDAK ADA pasangan mata uang / timestamp pada angka "8,58" — JANGAN ditambahkan (lihat 7.9).
- TIDAK ADA harga/pricing di homepage (menurut catatan Tole).
- TIDAK ADA label nav, label tombol app-store/download, dan daftar tautan footer yang tercatat — ketiganya TIDAK DIBANGUN (hanya penanda), bukan dikarang.
- TIDAK ADA video, audio, peta, atau embed yang teramati di text fetch (Tole).
- TIDAK ADA form, kolom pencarian, keranjang, checkout, popup, modal, atau banner cookie yang tercatat.
- TIDAK ADA newsletter signup yang tercatat.
- TIDAK ADA loader/preloader yang tercatat (bukan berarti tidak ada — lihat section 12).
- TIDAK ADA tab switching / converter live / animasi coin yang terverifikasi — ketiganya TIDAK DIBANGUN sebagai interaksi berfungsi.
- Catatan format lama Tole (bagian "IMPROVEMENT RECOMMENDATIONS" dan "ROBUSTNESS" di generation prompt-nya) merekomendasikan MENAMBAH proof line, fees strip, pasangan mata uang + timestamp pada "8,58", dan server-rendered nav/app-store buttons/footer sebagai "fix" audit — itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah/mengubah: replika TIDAK menerapkan satu pun rekomendasi itu. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- TIDAK TERVERIFIKASI SECARA VISUAL (Critical): TIDAK ADA satu pun teks, layout, warna, atau gambar layar Meridian Pay yang teramati secara visual di pass ini. Fase 0 hanya melihat halaman section Downloads Mobbin (preview Meridian Pay tidak ter-render: video "Unable to play media." + placeholder abu). Catatan Tole berasal dari text fetch homepage (bukan render browser) + analisis pihak ketiga. SELURUH isi visual spesifikasi ini — teks, urutan section, warna, font, komponen — bersandar pada catatan Tole dan harus dicek ulang di live site dengan observasi browser sebelum replika dinyatakan final.
- Label nav header: tidak terverifikasi (text fetch tidak mengembalikannya). Jangan dikarang.
- Label tombol download / app-store (header, hero, footer): tidak tercatat; area download yang diimplikasikan listing Mobbin Downloads tidak terbukti di fetch. Jangan dikarang.
- Daftar tautan footer, baris copyright, kredit: tidak tercatat. Jangan dikarang.
- Angka "8,58": pasangan mata uang, arah konversi, dan konteks tidak tertangkap. Jangan dilengkapi.
- Bentuk/warna visual Meridian Pay Card: tidak dideskripsikan rinci. Stand-in di replika adalah pendekatan.
- Isi/posisi foto testimonial besar (Sanity CDN w=3400): tidak tercatat.
- 3D coin loops dan efek glass (tag Mobbin "3D", "Glass" — Fase 0 terverifikasi sebagai TAG, bukan sebagai visual teramati): bentuk, posisi, dan perilaku tidak teramati. Stand-in di replika adalah pendekatan.
- Urutan section: hanya mengikuti urutan tercantum di catatan Tole; tidak ada sumber kedua yang mengonfirmasi.
- Perilaku capability tabs (Deposit / Send / Pay / Exchange): hanya diimplikasikan label snippet; switching tidak teramati.
- Perilaku converter exchange, animasi scroll reveal, dan hover testimonial: tidak teramati.
- Loader/preloader: tidak disebutkan di catatan Tole — tidak terverifikasi apakah ada.
- Apakah situs aslinya satu halaman atau multi-page: tidak tercatat (nav/footer tidak tertangkap).
- Lebar maksimum container, padding sisi, jarak antar-section: tidak tercatat.
- Semua nilai hex dan nama font: third-party reported (bukan dari Meridian Pay, bukan dari observasi visual) — perlakukan sebagai laporan pihak ketiga, bukan nilai terverifikasi.
- Layout tablet/mobile: belum terverifikasi.
- Halaman di balik login/paywall (jika ada): isi tidak teramati, tidak dibangun.
- Konten dinamis: angka "8,58" adalah snapshot fetch 22 Nov 2026, bukan live.
- Foto/gambar berhak cipta: citra Sanity CDN dan foto testimonial tidak bisa disalin mentah — replika memakai stand-in, dicatat sebagai perbedaan di laporan verifikasi.
- KONFLIK SUMBER: tidak ada konflik isi antara Tole dan Fase 0 karena Fase 0 tidak melihat layar Meridian Pay sama sekali — Fase 0 hanya mengonfirmasi konteks galeri (Meridian Pay terdaftar 3× di section Downloads dengan tag "Downloads, Finance, 3D, Scroll Effects, Glass" (+ "Stats Section" pada yang ketiga)). Satu-satunya ketegangan: Tole mengklaim homepage live di-fetch langsung 22 Nov 2026, sementara di Mobbin tidak ada satu pun preview Meridian Pay yang ter-render — keduanya bisa benar bersamaan (fetch teks vs preview video gagal), tapi tidak ada yang memverifikasi tampilan visualnya.
- Skor audit Tole (Visual 8, UI Consistency 8, UX 7, Typography 9, Layout 8, Accessibility 7, Overall 8) adalah penilaian subjektif Tole dari text fetch — bukan fakta observasi, tidak dipakai sebagai dasar build.
