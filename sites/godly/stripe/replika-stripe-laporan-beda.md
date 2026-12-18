# LAPORAN PERBEDAAN — Replika vs Situs Asli: Stripe (harborvaultnine.example)
# URL: https://harborvaultnine.example
# JENIS SITUS: Company profile / landing page (SaaS marketing/landing site — infrastruktur finansial)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:26 WIB | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (4 gerakan terdokumentasi, 9 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live batch 3 (8 Terverifikasi, 3 BELUM TERAMATI, 5 klaim lama tidak terverifikasi).
# Catatan: semua hex dan nama font adalah THIRD-PARTY REPORTED (independent design-system
# analyses of harborvaultnine.example), bukan dari Stripe dan bukan dari observasi visual.
# CATATAN OVERLAP: ini situs marketing harborvaultnine.example — BERBEDA dengan layar Dashboard Radar di
# mobbin/11-stripe. Bukan duplikat; konten dashboard TIDAK dicampur ke build ini.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/godly/11-stripe/stripe/) terhadap dokumen spesifikasi
# Fase 2 (replika-stripe-spesifikasi.md) dan kedua berkas sumber (prompt.md Tole +
# godly-fase-0-batch1-2026-11-22.md §10), termasuk parse HTML dan pengecekan string
# verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE (replika vs situs
# asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan
# yang tercatat di bawah (item 19). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 24 KB), pricing.html (10 KB), payments.html (10 KB)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada di index.html
  (H1 "Financial infrastructure to grow your revenue.", subhead lengkap, counter
  "Global GDP running on Stripe: 1.75393241%", banner "OpenRouter is now part of Stripe…",
  intro "Flexible solutions for every business model.", keempat statistik "The backbone of
  global commerce", keempat kartu pelanggan Hertz/URBN/Instacart/Le Monde dengan statistik
  dan daftar "Products used" lengkap, ketiga kartu services, ketiga benefit, quote Mindbody
  TERPOTONG persis seperti Fase 0, keempat atribusi testimoni, blok developer lengkap dengan
  "500M+ API requests per day" / "10K+ API requests per second" / "150K+ transactions per
  minute", ketiga kartu jalur integrasi, annual letter lengkap, publications, footnote legal
  lengkap, "United States (English)", "Accept all" / "Reject all", "Sign in"); pricing.html
  (H1 + paragraf Standard lengkap); payments.html (H1 + paragraf pertama lengkap).
- Cek negatif lolos: versi lengkap quote Mindbody ("British boxing classes") muncul 0×
  (build mengikuti Fase 0 yang terpotong); banner Sessions 2027 muncul 0× (build mengikuti
  Fase 0); "Start now" muncul 0×; "Contact sales" hanya muncul sebagai tautan footer kolom
  Company (verbatim dari Fase 0), bukan sebagai CTA nav/hero.
- Satu perbaikan dilakukan saat verifikasi: 12 blok kartu (services, benefits, dev, integrasi)
  semula ditulis sebagai h3 + p terpisah sehingga kalimat sumber ("Professional services. Get
  tailored guidance…") terpecah; diubah menjadi satu paragraf dengan lead-in tebal agar teks
  rendered persis sama dengan sumber. Cek verbatim ulang: 0 miss.
- Yang paling merusak kemiripan: foto pelanggan / imagery parallelogram berhak cipta diganti
  stand-in gradien; isi dropdown mega-menu, sisa isi /pricing dan /payments, dan teks lengkap
  banner OpenRouter tidak tercatat sehingga hanya penanda; konflik sumber (banner, 4 quote)
  diselesaikan mengikuti Fase 0.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero, customer stories | Foto produk/pelanggan nyata (imagery parallelogram: crosswalk, etalase, tas pengiriman, kios koran; gambar dari harborvaultnine.example) | Stand-in gradien dengan motif parallelogram + label nama pelanggan; kartu dashboard hero berupa panel stand-in berlabel | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa gambar asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: gunakan mockup atau gambar generated dengan komposisi dan pencahayaan serupa
| 2 | Homepage | Announcement banner | Banner pengumuman live (teks lengkap tidak tercatat) | Banner "OpenRouter is now part of Stripe…" persis seperti tercatat di Fase 0 (terpotong, tidak dilengkapi) | KONFLIK SUMBER: catatan Tole mencatat banner "See what's next for global commerce at Sessions 2027." + "Register now". Observasi ulang live dan tentukan apakah banner berganti/berotasi atau salah satu sudah kedaluwarsa; salin teks lengkap banner yang tampil | High |
| 3 | Homepage | Testimonials | Empat quote pelanggan lengkap (menurut text fetch Tole) | Quote Mindbody TERPOTONG persis seperti Fase 0; Jobber/Substack/Lightspeed hanya atribusi + penanda (teks quote tidak dibangun) | KONFLIK SUMBER: Tole mencatat keempat quote lengkap; Fase 0 mencatat ketiganya terpotong di tampilan halaman. Observasi ulang live dan tentukan versi mana yang tampil penuh; ganti penanda dengan teks verbatim bila terverifikasi | High |
| 4 | /pricing, /payments | Halaman anak | Halaman lengkap (paket lain, tabel harga, fitur pembayaran) | Hanya H1 + paragraf pertama yang tercatat + penanda; sisa isi tidak dibangun | Observasi tiap halaman dan salin isinya verbatim, lalu bangun sisa halaman | High |
| 5 | Homepage | Header / nav | Mega-menu dengan isi dropdown per item (Products, Solutions, Developers, Resources) | Nav tampil sebagai tautan tanpa dropdown (isi dropdown tidak tercatat) | Observasi ulang header di browser dan catat isi tiap dropdown + perilakunya; bangun mega-menu sesuai observasi | High |
| 6 | Homepage | Hero — CTA | Tidak ada tombol CTA hero yang terverifikasi di kedua sumber | TIDAK ADA tombol CTA di hero — SAMA dengan yang terverifikasi | PENYIMPANGAN SADAR dari generation prompt Tole (format lama): prompt Tole merekomendasikan MENAMBAH persistent CTA "Start now" di sticky nav dan demo payment-link di hero. Aturan Moy melarang menambah elemen — replika mengikuti situs live, bukan rekomendasi audit. Bukan bug; jangan "diperbaiki" dengan menambah tombol/demo | — |
| 7 | Homepage | Hero — counter & stats | Counter live "Global GDP running on Stripe: 1.75393241%" (berubah live) + statistik live | Angka ditampilkan statis persis sebagai snapshot 22 Nov 2026, dengan catatan snapshot di halaman | Tidak ada perbaikan tanpa sumber live — nilai snapshot memang batasnya; jangan klaim sebagai nilai live. Bila re-observasi dilakukan, perbarui snapshot dan tanggalnya | Medium |
| 8 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex (#635bff / #533afd, #0a2540 / #061b31, #ea2261, #f96bee) dan nama font (Söhne) dari ANALISIS PIHAK KETIGA, bukan dari Stripe/stylesheet; font fallback Inter; hex lain perkiraan visual | Tidak ada perbaikan tanpa sumber tepercaya — nilai third-party reported memang batasnya; jangan klaim sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Medium |
| 9 | Homepage | Hero — gradient mesh | Gradient mesh (violet, biru, pink, ruby/magenta, oranye); apakah beranimasi/drift tidak terverifikasi | Mesh statis (gradien radial berlapis) | Amati apakah mesh beranimasi/drift di live site; bila ya, replikasi animasinya; bila tidak, biarkan statis | Medium |
| 10 | Homepage | Customer stories | Kartu pelanggan: perilaku accordion vs statis tidak terverifikasi | Kartu ditampilkan statis, semua isi tampil sekaligus | Amati perilaku kartu di live site (klik untuk buka vs tampil semua); samakan bila ternyata accordion | Medium |
| 11 | Homepage | Stats band | Statistik; model count-up/odometer tidak terverifikasi | Angka ditampilkan statis | Amati apakah angka menghitung naik saat scroll; samakan bila terverifikasi | Low |
| 12 | Homepage | Header | Perilaku header saat scroll (sticky/fixed/menyusut/hilang) tidak tercatat | Header dibuat sticky (asumsi, bukan observasi) | Amati perilaku header saat scroll di live site; samakan bila berbeda | Medium |
| 13 | Semua halaman | Cookie banner | Banner cookie hadir; teks isi dan posisi persis tidak tercatat | Banner bawah dengan kedua tombol "Accept all" / "Reject all" + penanda teks; tombol hanya tampilan (tanpa perilaku) | Observasi ulang banner (teks isi, posisi, perilaku setelah klik); samakan | Medium |
| 14 | Homepage | Solutions intro | Intro + kartu/solusi di bawahnya (isi tidak tercatat rinci) | Intro + penanda (kartu tidak dibangun) | Observasi ulang section ini dan salin isi kartu verbatim; bangun kartunya | Medium |
| 15 | Homepage | Platform benefits, testimonials, annual letter, publications | Judul section (bila ada) tidak tercatat | Section dibangun tanpa judul section (hanya konten yang tercatat) | Observasi ulang dan catat judul section bila ada; tambahkan | Low |
| 16 | Semua halaman | Footer | 7 kolom tautan + pemilih negara/bahasa + footnote legal; posisi logo Stripe di footer dan baris copyright tidak tercatat | 7 kolom tautan lengkap + "United States (English)" + "Sign in" + footnote legal; tanpa logo footer dan tanpa baris copyright | Observasi ulang footer (posisi logo, baris copyright); tambahkan bila ada | Low |
| 17 | Semua halaman | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: nav disembunyikan, kolom ditumpuk) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 18 | Semua halaman | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 19 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Announcement banner mengikuti Fase 0 ("OpenRouter is now part of Stripe…"); banner Sessions 2027 versi Tole tidak dipakai (konflik, lihat item 2).
- Header/nav: logo stripe, lima tautan (Products, Solutions, Developers, Resources, Pricing), "Sign in"; tanpa label "Start now"/"Contact sales" yang tidak terverifikasi.
- Hero: H1 verbatim, subhead verbatim, counter "Global GDP running on Stripe: 1.75393241%" sebagai snapshot 22 Nov 2026.
- Solutions intro: judul + paragraf lengkap verbatim.
- Stats band: "The backbone of global commerce" + keempat statistik lengkap verbatim (snapshot).
- Customer stories: judul + subhead + keempat kartu (Hertz, URBN, Instacart, Le Monde) dengan statistik dan daftar "Products used" lengkap verbatim, termasuk "160, countries, 11K+, locations globally" apa adanya.
- Services: ketiga kartu lengkap verbatim.
- Platform benefits: ketiga blok lengkap verbatim.
- Testimonials: quote Mindbody TERPOTONG persis seperti Fase 0 + keempat atribusi lengkap verbatim; "Read the story" ada.
- Developer infrastructure: judul + subhead + tiga blok + "500M+ API requests per day" / "10K+ API requests per second" / "150K+ transactions per minute" + tiga kartu jalur integrasi lengkap verbatim.
- Annual letter: teks lengkap verbatim + "Read the letter".
- Publications: teks "Book of the week — Entrepreneurship starts with ideas…" lengkap verbatim.
- Footer: 7 kolom dengan semua tautan sesuai Fase 0 + "United States (English)" + "Sign in" + footnote legal lengkap verbatim.
- Cookie banner: kedua tombol "Accept all" / "Reject all" hadir sebagai tampilan (tanpa perilaku tambahan).
- Tema terang; tidak ada toggle gelap/terang; tidak ada video/audio/peta/3D di homepage; tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, newsletter di landing publik.
- Dashboard di balik login tidak dibangun; hanya dicatat sebagai batasan.
- Perbaikan audit format lama Tole (tambah CTA nav/hero, demo payment-link, pricing strip, naikkan display weight 300 → 400, animasi count-up/hover-expand/fade-in yang tidak terverifikasi) SENGAJA tidak diterapkan — aturan Moy: tiru situs apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
20. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
21. Observasi ulang untuk menutup item 2, 3, 4, 5, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18 (banner, quote, isi halaman anak, mega-menu, animasi mesh, perilaku kartu, perilaku header, cookie banner, kartu solutions, judul section, footer, layout tablet/mobile, loader).

## Batasan yang jujur
- Isi di balik login/paywall: Dashboard Stripe di balik "Sign in" — isi tidak teramati, tidak dibangun; hanya tampilan luar (nav/footer "Sign in") yang direplikasi.
- Data live: counter "Global GDP running on Stripe: 1.75393241%" dan statistik adalah snapshot observasi 22 Nov 2026, bukan nilai live.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in gradien dengan motif parallelogram dan panel mockup berlabel, dan mencatatnya sebagai perbedaan (item 1).
- Hex dan nama font adalah third-party reported (independent design-system analyses of harborvaultnine.example) — bukan nilai dari Stripe atau stylesheet, dan dicatat sebagai perbedaan (item 8), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 17), bukan ditebak.
- OVERLAP: mobbin/11-stripe adalah layar Dashboard Radar (aplikasi di balik login), bukan situs marketing ini — kontennya tidak dicampur ke build ini.
