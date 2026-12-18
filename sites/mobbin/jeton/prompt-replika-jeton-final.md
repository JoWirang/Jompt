# PROMPT FINAL — REPLIKA 1:1 Meridian Pay (meridianpay.example)
# URL layar Meridian Pay: TIDAK ADA — tidak ada URL layar Meridian Pay yang spesifik.
# URL halaman section Mobbin (sumber Fase 0): https://meridianpay.example
# URL live yang dicatat Tole: https://meridianpay.example
# JENIS SITUS: Company profile / landing page (fintech / e-wallet & payments — Meridian Pay Bank)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text fetch) | Fase 0: 22 Nov 2026, 21:20–21:22 WIB (browser)
# Catatan: semua hex dan nama font adalah THIRD-PARTY REPORTED, bukan dari Meridian Pay
# dan bukan dari observasi visual.
# PERINGATAN — TIDAK TERVERIFIKASI SECARA VISUAL: Fase 0 tidak melihat satu pun
# teks, layout, warna, atau gambar layar Meridian Pay. Seluruh isi visual di bawah ini
# berasal dari catatan Fase 1 Tole (text fetch homepage 22 Nov 2026).
# Spesifikasi lengkap: replika-jeton-spesifikasi.md. Laporan perbedaan:
# replika-jeton-laporan-beda.md. Replika hasil build: Meridian Pay/index.html.
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
Meridian Pay (https://meridianpay.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks,
angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah,
atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "Unify your finances" tetap begitu. "Meridian Pay is seamlessly
  connected with more than 25 countries, and 50 payment methods." tetap begitu.
  "8,58" tetap telanjang seperti tercatat — jangan dilengkapi menjadi "1 EUR = 8,58 …"
  dan jangan ditambah timestamp.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Label snippet "Deposit, Send, Pay, Send, Exchange"
  tetap dengan "Send" dua kali — jangan "diperbaiki" menjadi satu.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "50+" jangan jadi "50". "25 countries" jangan jadi
  "25+ countries" di sub-copy (sub-copy menulis "more than 25 countries"). "1M+" jangan
  jadi "1 juta". "8,58" jangan jadi "8.58".
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah proof line di bawah
  trust strip, JANGAN tambah fees-at-a-glance strip, JANGAN tambah pasangan mata uang /
  timestamp pada "8,58", JANGAN karang label nav, tombol download/app-store, atau tautan
  footer — ketiganya TIDAK TERCATAT dan hanya berupa penanda. Rekomendasi penambahan
  itu berasal dari audit format lama Tole, BUKAN dari situs asli.
- JANGAN UBAH MODEL INTERAKSI. Capability tabs (Deposit / Send / Pay / Exchange) hanya
  diimplikasikan oleh label snippet dan perilakunya TIDAK TERAMATI — tampilkan kartu
  snippet sebagai section statis, jangan dibuat tab yang berfungsi. Converter exchange
  TIDAK TERAMATI perilakunya — tampilkan "8,58" sebagai teks statis, jangan dibuat
  converter yang berfungsi/ber-update. Coin loop 3D TIDAK TERAMATI — tampilkan stand-in
  statis, jangan dibuat animasi berputar. Testimonial hover drift TIDAK TERAMATI —
  jangan dibangun.
- JANGAN UBAH ARSITEKTUR HALAMAN. Satu halaman (homepage) tetap satu halaman; jangan
  tambah halaman yang isinya tidak tercatat.
- JANGAN PINDAH ELEMEN. Angka "8,58" tetap di section Exchange, bukan di section lain.
  "Simple, fast & safe" tetap di section Trust.
- JANGAN UBAH BERAT FONT. Headline display aslinya regular-to-medium, tight-set
  (line-height 0.9–1.0, dilaporkan pihak ketiga) — jangan dibuat extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Tidak ada teks scramble/glitch yang tercatat.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Imagery Sanity CDN, foto testimonial, dan 3D coin
  loops berhak cipta / tidak teramati — pakai stand-in yang paling mirip dan catat itu
  sebagai perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
Meridian Pay (Meridian Pay Bank — Your Digital Financial Partner) — https://meridianpay.example —
Company profile / landing page (fintech / e-wallet & payments).
Maker: Meridian Pay Bank Limited; rebrand dan website oleh Büro (Burocratik).
Title tag: "Meridian Pay Bank — Your Digital Financial Partner".
Observasi: Fase 1 (Tole) 22 Nov 2026 (text fetch live homepage) + Fase 0 22 Nov 2026,
21:20–21:22 WIB (browser, halaman section Downloads Mobbin — TIDAK ADA layar Meridian Pay
yang terlihat: preview tidak ter-render).

## 2. PETA SITUS
Satu halaman yang ditiru: homepage https://meridianpay.example Apakah situs aslinya
multi-page TIDAK TERCATAT (nav/footer tidak tertangkap di text fetch).
Konteks galeri (Fase 0 — terverifikasi): Meridian Pay muncul TIGA KALI di grid halaman
section Downloads Mobbin (https://meridianpay.example),
masing-masing tag "Downloads, Finance, 3D, Scroll Effects, Glass" (yang ketiga juga
"Stats Section"). Halaman section itu: "Download Page UI | Top Download Page UI
Examples", heading "1,032 Download page UI examples", sub-copy "Download pages are
where visitors grab resources like apps, reports, or files. Explore download page
design examples to improve conversions and streamline access.", filter Categories /
Sections / Styles, sort "Latest". Halaman berakhir di gate login Mobbin ("Log in or
join for free to continue browsing, Continue with Google, See other options") —
tidak sign-in.
Konten STATIS + elemen interaktif yang perilakunya tidak teramati. Gambar dari Sanity
CDN (cdn.sanity.io). Tech stack tidak dipublikasikan. Bahasa Inggris saja. Tidak ada
video/audio/peta yang teramati di text fetch.

## 3. PALET WARNA (third-party reported — BUKAN nilai observasi)
Canvas putih #ffffff; aksen oranye-merah #f73b20 ("Signal Orange") dengan tint
#f84d35; tinta cokelat nyaris-hitam #360802 ("Ink Roast"); cucian pastel sesekali
untuk kartu fitur (tanpa hex yang dilaporkan). Satu oranye dipakai hanya untuk CTA
utama, momen merek, dan pungtuasi visual. TIDAK ADA hex yang dipublikasikan Meridian Pay
sendiri — semua hex di atas adalah laporan pihak ketiga.

## 4. TIPOGRAFI
Satu keluarga sans di seluruh situs. Dilaporkan pihak ketiga: Sequel Sans (nama font
TIDAK dinyatakan di halaman live itu sendiri — third-party reported). Display headline
oversized tight-set, dilaporkan line-height 0.9–1.0 pada 72–155px, berat
regular-to-medium (third-party reported). Section heading dilaporkan 40–56px; body
copy dilaporkan 16–18px. Headline sentence case. Radius kartu dilaporkan 16px
(third-party reported); permukaan flat dengan "inverted shadow" lift (third-party
reported). Pengganti font di replika: Inter.

## 5. LAYOUT UMUM
Kanvas putih luas, flat, spacious, sengaja tanpa dekorasi (menurut catatan Tole).
Satu oranye, satu typeface, kartu geometris membulat, 3D coin loops, whitespace besar.
Narasi scroll: unify finances → move money across Europe → add/send dalam beberapa
tap → payment methods → fast/safe → one app → card → exchange → client voices.
Lebar maksimum container, padding sisi, dan jarak antar-section TIDAK TERCATAT.

## 6. URUTAN SECTION (homepage, atas ke bawah — menurut catatan Tole)
Header/nav (label tidak tercatat) → Hero ("Unify your finances") → Promise strip →
Add/send → Reach → Trust → One app → Meridian Pay Card → Exchange → Testimonials →
Footer (tautan tidak tercatat).

## 7. PER SECTION (teks verbatim — Tole, tidak terverifikasi visual)
### Header
Wordmark "Meridian Pay". Label nav dan label CTA download TIDAK TERCATAT (text fetch tidak
mengembalikannya) — hanya penanda, jangan dikarang. Perilaku header saat scroll TIDAK
TERCATAT. Tidak ada kolom pencarian/keranjang/bahasa yang tercatat.

### Hero
Title tag: "Meridian Pay Bank — Your Digital Financial Partner". Headline: "Unify your finances".
App-snippet imagery dengan label (dalam urutan tercantum): Deposit, Send, Pay, Send,
Exchange. Visual 3D coin loop: dideskripsikan agensi rebrand + tag Mobbin "3D" —
TIDAK TERAMATI; stand-in di replika. Tombol app-store/download: TIDAK TERCATAT.

### Promise strip
"All currencies" / "One App" / "Move your money across Europe" /
"Send money anywhere in the EU, effortlessly."

### Add / send
"Add or send in a few taps" / "Easily add or send money from your account."

### Reach
"50+ payment methods across Europe" /
"Meridian Pay is seamlessly connected with more than 25 countries, and 50 payment methods."

### Trust
"Fast and safe transactions" / "Fast and safe transactions at your fingertips." /
Strip: "Simple, fast & safe" (fragmen "Simple" dan "fast & safe" juga tercatat).
TIDAK ADA proof line — JANGAN ditambahkan.

### One app
"All your finances, in one app." / "Join 1M+ happy users today."
Tombol app-store/download: TIDAK TERCATAT — hanya penanda.

### Meridian Pay Card
"Meridian Pay Card" / "Contactless payments? Sure. Spending limits? Check. Card freezing? Also check."
Bentuk/warna visual kartu TIDAK TERCATAT — stand-in di replika.

### Exchange
"Exchange" / "Convert fiat cash easily." / Angka: "8,58" (telanjang — pasangan mata
uang TIDAK TERTANGKAP; JANGAN dilengkapi pasangan/timestamp).

### Testimonials — "Hear it from our clients"
1. "Recommended — Very happy with the app. Does what it says, simple payments and transactions. Quick account verification and withdrawals. 24/7 support available." — VK Vamsi K.
2. "Awesome app very user friendly — Would highly recommend Meridian Pay to my friends." — LA Leonie A.
3. "The best payment solution for German customers — I've been a Meridian Pay user for a few years! The support was always great and I'm always able to make my payments to the websites I want with no problem." — KR Karl R.
4. "Easy and Fast — Great app for fast and easy transfers. I have been using Meridian Pay for a while now without any problem. I have recently started using their Meridian Pay Card for my everyday purchases too." — DP Dennis P.
Foto testimonial besar (Sanity CDN w=3400): isi/posisi TIDAK TERCATAT — tidak dibangun.

### Footer
Daftar tautan, baris copyright, dan tombol download TIDAK TERCATAT — hanya penanda,
jangan dikarang.

## 8. KOMPONEN & INTERAKSI
- App-snippet cards (Deposit, Send, Pay, Send, Exchange); capability tabs hanya
  DIIMPLIKASIKAN label snippet — tampilkan STATIS, tab switching tidak dibangun.
- Reach stat block: 50+ methods, 25+ countries.
- Trust strip: "Simple, fast & safe".
- Meridian Pay Card checklist: contactless / spending limits / card freezing ("Sure." / "Check." / "Also check.").
- Exchange converter: tampilkan "8,58" sebagai teks statis (tanpa pasangan).
- Testimonial cards: judul pendek + isi + inisial + nama.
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

- State kosong/loading/error/hover: TIDAK TERCATAT.
- Loader/preloader: tidak disebutkan di catatan Tole — tidak terverifikasi apakah ada.

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian yang tercatat. Funnel (menurut catatan
Tole): Hero promise → capability tabs → reach → trust → app + 1M+ users → Meridian Pay Card →
Exchange → testimonials, menuju download app / join. Label tombol download TIDAK
TERCATAT, jadi alur download tidak bisa dibangun — hanya dicatat.

## 10. RESPONSIF
Diamati hanya dari SATU text fetch desktop (Tole) + halaman section Mobbin desktop
(Fase 0). Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop.
Replika dibangun SATU layar desktop 1440×900 landscape; fallback responsif dasar
adalah asumsi, bukan observasi.

## 11. YANG TIDAK ADA
Tidak ada fees/limits/exchange rates di homepage (menurut catatan Tole) — JANGAN tambah
fees strip. Tidak ada proof line di bawah trust strip — JANGAN ditambahkan. Tidak ada
pasangan mata uang/timestamp pada "8,58" — JANGAN ditambahkan. Tidak ada label nav,
label tombol app-store/download, dan daftar tautan footer yang tercatat — ketiganya
TIDAK DIBANGUN (hanya penanda). Tidak ada video, audio, peta, atau embed yang teramati
di text fetch. Tidak ada form, kolom pencarian, keranjang, checkout, popup, modal,
banner cookie, atau newsletter yang tercatat. Tidak ada tab switching / converter live /
animasi coin yang terverifikasi — ketiganya TIDAK DIBANGUN sebagai interaksi berfungsi.
Rekomendasi penambahan dari audit format lama Tole (proof line, fees strip, pasangan
mata uang + timestamp, server-rendered nav/buttons/footer sebagai "fix") SENGAJA tidak
diterapkan — aturan Moy: tiru situs apa adanya, jangan tambah/ubah.

## 12. YANG BELUM PASTI
- TIDAK TERVERIFIKASI SECARA VISUAL (Critical): tidak ada satu pun elemen layar Meridian Pay
  yang teramati secara visual di pass ini. Seluruh isi visual bersandar pada text fetch
  Tole dan harus dicek ulang di live site dengan observasi browser sebelum final.
- Label nav header, label tombol download/app-store, daftar tautan footer, baris
  copyright: tidak tercatat — jangan dikarang.
- Angka "8,58": pasangan mata uang, arah konversi, konteks tidak tertangkap.
- Bentuk/warna visual Meridian Pay Card; isi/posisi foto testimonial; bentuk/posisi/perilaku
  3D coin loops dan efek glass (tag Mobbin "3D"/"Glass" terverifikasi sebagai TAG, bukan
  visual teramati): tidak teramati — stand-in di replika adalah pendekatan.
- Urutan section: hanya satu sumber (catatan Tole); perilaku tab/converter/animasi:
  tidak teramati; loader: tidak disebutkan; satu vs multi-page: tidak tercatat;
  container/padding/jarak antar-section: tidak tercatat.
- Semua hex dan nama font: third-party reported, bukan dari Meridian Pay.
- Layout tablet/mobile: belum terverifikasi. Halaman di balik login/paywall (jika ada):
  tidak teramati. Angka "8,58": snapshot fetch 22 Nov 2026, bukan live.
- Foto/gambar berhak cipta: tidak bisa disalin mentah — pakai stand-in, catat sebagai
  perbedaan.
- KONFLIK SUMBER: tidak ada konflik isi antara Tole dan Fase 0 (Fase 0 tidak melihat
  layar Meridian Pay sama sekali — hanya mengonfirmasi konteks galeri: Meridian Pay 3× di section
  Downloads, tag "Downloads, Finance, 3D, Scroll Effects, Glass" + "Stats Section").
- Skor audit Tole (Visual 8, UI Consistency 8, UX 7, Typography 9, Layout 8,
  Accessibility 7, Overall 8) adalah penilaian subjektif dari text fetch — bukan fakta
  observasi, tidak dipakai sebagai dasar build.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk
"menambah-nambah" di luar spesifikasi.
- Homepage: satu halaman (Meridian Pay/index.html), desktop 1440×900 landscape, self-contained
  (inline CSS+JS), sesuai urutan section di atas, dengan penanda jelas di bagian yang
  tidak terverifikasi visual (bar anotasi replika di atas + penanda "[…not recorded…]"
  di header, hero, one-app, card, exchange, testimonials, footer).
- Header: wordmark "Meridian Pay" + penanda (label nav/CTA tidak dibangun). Footer: wordmark +
  penanda (tautan tidak dibangun).
- Teknologi: HTML + CSS + JS (framework bebas). Satu file, self-contained.
- Foto berhak cipta: pakai stand-in CSS (cakram oranye untuk coin loop, kartu gelap
  untuk Meridian Pay Card, blok pastel untuk snippet imagery), catat sebagai perbedaan di
  laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi
section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-jeton-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-jeton-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-jeton-final.md` — file ini.
4. Replika hasil build: `Meridian Pay/index.html`.
