# LAPORAN PERBEDAAN — Replika vs Situs Asli: Arunika Two (arunikatwo.example)
# URL: https://arunikatwo.example
# JENIS SITUS: Toko online / e-commerce (home goods / keramik / scent, Shopify)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:31 WIB | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (6 gerakan terdokumentasi, 8 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live batch 5 (8 Terverifikasi, 6 BELUM TERAMATI, 5 klaim lama tidak terverifikasi).
# Catatan: TIDAK ADA hex yang dipublikasikan di live site — semua hex di replika adalah
# PERKIRAAN VISUAL. Font "Helvetica Neue" adalah THIRD-PARTY REPORTED (metadata filter
# galeri Godly), bukan dari kode live site.
# Harga/stok = SNAPSHOT 22 Nov 2026, bukan nilai live.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/godly/30-houseplant/Arunika Two/) terhadap dokumen
# spesifikasi Fase 2 (replika-houseplant-spesifikasi.md) dan kedua berkas sumber
# (prompt.md Tole + godly-fase-0-batch3-2026-11-22.md section 9), termasuk parse HTML
# dan pengecekan string verbatim otomatis (rendered-text, 91 string kunci) serta cek
# sintaks JS. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan
# di browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah
# (item 17). Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi,
# bukan tebakan.

## Ringkasan
- File replika: index.html (homepage), shop-all.html, ashtray-by-seth.html, our-story.html
- Parse HTML: keempat file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): 91 string kunci terkonfirmasi ada —
  hero ("NOW LIVE", "UP TO 30% OFF", "Black Friday is open to everyone. No code needed, and quantities are limited.", "Shop the Sale", "Exclusions apply. While supplies last."), "WE LIKE NICE THINGS" + paragraf lengkap + "Seth, Evan & Mikey", kedelapan produk Best sellers dengan harga sale/reguler/SMS-code yang tercatat (termasuk "4.8/5", "26 reviews"), "Scents by Seth" + teks lengkap, ketiga kartu kolaborasi dengan deskripsi lengkap, kedua quote pers (termasuk yang terpotong "…mid-century-style..."), footer lengkap, Shop All (Ashtray by Seth $46.40/$58.00, Gloopy Candle $131.75/$155.00, Large Gloopy Planter $106.25/$125.00), halaman produk (deskripsi Ashtray by Seth lengkap, Sand/Moss), Our Story (H1 "Welcome to Arunika Two.", subhead, quote Seth Rogen, "Premium Design Meets High Function" dengan truncation "hi[gh standards]...").
- Cek negatif lolos: tidak ada penyederhanaan harga ala audit Tole ("one clear payable price", "extra 20% off"), tidak ada tombol "Add to cart" karangan, tidak ada brand band tambahan.
- Cek sintaks JS: 6 blok script di 4 file lolos `node --check`.
- Yang paling merusak kemiripan: banyak isi tidak tercatat di kedua sumber (isi dropdown Shop, isi "Scents by Seth" selain intro, isi "A note from our founders" dan "Our Process", caption 16 post Instagram, atribusi quote pers, visual persis grafik animasi hero) sehingga bagian itu hanya penanda/stand-in; dan semua foto produk adalah stand-in, bukan foto asli.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Semua halaman | Foto produk, kolaborasi, Instagram | Foto produk/keramik asli (beresolusi tinggi), foto kolaborasi, 16 post Instagram asli | Blok stand-in gradien dengan label "[product photo stand-in]" (aria-label saja) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa gambar asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: gunakan mockup atau gambar generated dengan komposisi dan pencahayaan serupa
| 2 | Homepage | Hero | Grafik animasi BLACK FRIDAY asli (visual/gerakan persis tidak tercatat) + kontrol "Pause animation" | Grafik animasi sederhana (teks "BLACK FRIDAY" / "UP TO 30% OFF" beranimasi naik-turun) + tombol "Pause animation" yang berfungsi (label berubah jadi "Play animation" saat dijeda) | Amati grafik animasi hero di live site (bentuk, warna, gerakan) dan bangun ulang visualnya; verifikasi label tombol saat dijeda | High |
| 3 | Homepage | Best sellers | Kartu produk dengan pemilih warna + jumlah review per produk | Pemilih warna tidak dibangun (opsi warna per produk tidak tercatat); jumlah review hanya di Glass Stash Jar (4.8/5, 26 reviews) | Observasi ulang: catat opsi warna tiap produk Best sellers dan rating/jumlah review tiap produk; tambahkan ke kartu | High |
| 4 | Homepage | Best sellers | Harga SMS-code di semua kartu yang punya harga SMS | Harga SMS-code hanya di 5 produk yang tercatat (Glass Stash Jar $80.00, Ashtray 3.0 $60.80, Stash Table $278.44, Gloopy Vase $104.76, Ashtray Set $48.02); 3 produk tanpa harga SMS | Observasi ulang harga SMS-code Standing Ashtray, Droplet Ash and Scent Set, Droplet Reed Diffuser — JANGAN dihitung dari persentase (diskon SMS bervariasi 15–30%) | Medium |
| 5 | Homepage | Best sellers | Beberapa kartu menampilkan indikator varian "+1" / "+2" | Tidak ada indikator "+1"/"+2" (pemetaan ke produk tidak tercatat) | Observasi ulang kartu mana yang menampilkan "+1"/"+2"; tambahkan hanya ke produk yang teramati | Medium |
| 6 | Homepage | Press carousel | Carousel quote dari 8 outlet (AD, Rolling Stone, Vice, Ad Week, UPROXX, Esquire, Bespoke, Wallpaper) dengan atribusi tiap quote | Dua quote yang tercatat (quote pertama + quote terpotong) dengan tombol Previous/Next; atribusi ditulis "Press" (bukan nama outlet) + penanda bahwa atribusi tidak tercatat | Observasi ulang: catat teks lengkap + atribusi tiap quote ke outletnya, dan kontrol carousel persisnya (panah/dot/auto-rotate) | Medium |
| 7 | Homepage | Scents by Seth | Section scent dengan produk (nama/harga tidak tercatat) | Hanya judul + teks intro "From Grasse, to your living room. Scents developed by Seth in the fragrance capital of the world." | Observasi ulang section ini dan catat produk scent + harganya | Medium |
| 8 | Homepage, Our Story | Feed Instagram | 16 post Instagram asli, klik → popup dengan post | 16 ubin stand-in, klik → popup dengan penanda "[Instagram post — image stand-in…]" | Isi/caption post tidak bisa direplikasi tanpa observasi ulang; bila direplikasi, pakai tangkapan observasi (bukan karangan) | Medium |
| 9 | Our Story | A note from our founders / Our Process | Isi kedua section (tidak tercatat) | Heading + penanda "[Content not recorded…]" | Observasi ulang /pages/our-story dan salin isi kedua section verbatim | Medium |
| 10 | Shop All / Black Friday | Halaman koleksi | Grid koleksi live (komposisi persis tidak tercatat) | Grid 11 produk dari data katalog teramati (5 katalog Poppy s2 + 8 Best sellers, dideduplikasi) + penanda | Observasi ulang halaman Shop All / Black Friday sale: catat komposisi grid persis, filter/sort, dan apakah Black Friday punya URL koleksi sendiri | Medium |
| 11 | Ashtray by Seth | Halaman produk | Galeri foto, review, produk terkait (tidak tercatat) | Foto stand-in + harga + deskripsi + pemilih warna Sand (Sold out) / Moss | Observasi ulang halaman produk dan catat galeri, review, produk terkait | Medium |
| 12 | Semua halaman | Header | Dropdown Shop (isi tidak tercatat) | Dropdown berisi 12 tautan "Shop by collection" (diambil dari baris koleksi yang tercatat) | Observasi ulang isi dropdown Shop dan samakan; bila berbeda dari baris koleksi, ganti | Medium |
| 13 | Semua halaman | Header/footer | Perilaku header saat scroll; bentuk persis logo; baris copyright footer | Header statis; logo berupa teks "Arunika Two"; tidak ada baris copyright | Observasi ulang: perilaku scroll header, bentuk logo, dan baris copyright footer | Low |
| 14 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex krem/beige (#F5EFE4, #EDE3D0, dst.) adalah PERKIRAAN VISUAL; font Helvetica Neue adalah THIRD-PARTY REPORTED (metadata galeri Godly) | Tidak ada perbaikan tanpa sumber tepercaya — nilai perkiraan/third-party memang batasnya; jangan klaim sebagai nilai stylesheet. Bila hex/font teridentifikasi dari sumber tepercaya, ganti | Medium |
| 15 | Semua halaman | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: grid 4→2→1 kolom, feed 8→4 kolom) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 16 | Semua halaman | Loader, dialog Account | Loader (tidak disebutkan di kedua sumber); dialog Account (tidak dibuka saat observasi) | Tidak ada loader; tautan Account tidak membuka dialog | Amati apakah situs punya loader (reload 2×, dari frame pertama); buka dialog Account dan catat isinya (tanpa sign-in) | Low |
| 17 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header/nav: logo Arunika Two, Shop (dropdown), BLACK FRIDAY SALE, New, The Gift Guide, Ashtrays, Scent, Furniture; search, Account, Cart; baris "Shop by collection" 12 tautan.
- Hero: "NOW LIVE" / "UP TO 30% OFF" / "Black Friday is open to everyone. No code needed, and quantities are limited." / "Shop the Sale" / "Exclusions apply. While supplies last." + kontrol "Pause animation".
- Welcome: "Welcome to Arunika Two" / "WE LIKE NICE THINGS" + paragraf lengkap + "— Seth, Evan & Mikey" + "How We Got Here".
- Best sellers: 8 produk dengan harga sale/reguler/SMS-code persis seperti tercatat (termasuk Glass Stash Jar 4.8/5, 26 reviews); harga ditampilkan BERTINGKAT seperti situs asli — TIDAK disederhanakan.
- Scents by Seth: teks intro lengkap verbatim.
- Collaborations: 3 kartu dengan judul + deskripsi lengkap verbatim.
- Press: quote pertama lengkap + quote kedua terpotong persis seperti tercatat (tidak dilengkapi).
- Footer: 4 kolom (Shop, Company, Support, Social) + newsletter ("Sign up for the Newsletter", email + "Subscribe", "By signing up you are agreeing with our Privacy Policy.") + Accessibility, Privacy Policy, Terms of Service.
- Shop All: 5 produk katalog Poppy s2 dengan harga persis (Ashtray by Seth $46.40/$58.00, Gloopy Candle $131.75/$155.00, Gloopy Vase $123.25/$145.00, Droplet Ash and Scent Set $76.50/$85.00, Large Gloopy Planter $106.25/$125.00).
- Halaman produk Ashtray by Seth: deskripsi lengkap verbatim, varian Sand (sold out) / Moss (tersedia).
- Our Story: H1 "Welcome to Arunika Two.", subhead "We make nice things for people who love weed.", quote Seth Rogen lengkap, "Premium Design Meets High Function" dengan truncation "hi[gh standards]..." persis seperti tercatat.
- Multi-page dipertahankan (homepage + Shop All + produk + Our Story); TIDAK dijadikan satu halaman panjang.
- Yang TIDAK ADA tetap tidak ada: tidak ada video/audio/peta/3D, tidak ada pengalih bahasa, tidak ada toggle gelap/terang, tidak ada age gate, tidak ada popup/banner cookie, tidak ada form pencarian/keranjang/checkout yang dibangun.
- Perbaikan audit format lama Tole SENGAJA tidak diterapkan: harga TIDAK disederhanakan jadi satu harga, brand band TIDAK ditambah, atribusi quote TIDAK dikarang, interaksi klik-"SMS code"-untuk-reveal TIDAK dibangun, animasi hover/fade-in Tole TIDAK dibangun, situs TIDAK dijadikan satu halaman — aturan Moy: tiru situs apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
18. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
19. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 16 (visual hero, pemilih warna/review, harga SMS, indikator varian, atribusi quote, produk scent, caption Instagram, isi Our Story, grid Shop All, detail halaman produk, isi dropdown, header/logo/copyright, layout tablet/mobile, loader/dialog Account).

## Batasan yang jujur
- Isi di balik login: dialog Account tidak dibuka/dimasuki — isi tidak teramati, tidak dibangun.
- Data live: harga, stok, dan feed Instagram adalah snapshot 22 Nov 2026 — nilai di replika bukan live.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in gradien dan mencatatnya sebagai perbedaan (item 1).
- Hex adalah perkiraan visual dan font Helvetica Neue adalah third-party reported (metadata galeri Godly) — bukan nilai dari stylesheet, dan dicatat sebagai perbedaan (item 14), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 15), bukan ditebak.
- "Ashtray by Seth" ($46.40) dan "Ashtray 3.0 by Seth" ($76.00) adalah dua produk berbeda, bukan konflik harga — keduanya dipakai apa adanya.
