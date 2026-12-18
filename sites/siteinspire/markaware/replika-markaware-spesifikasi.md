# Spesifikasi Replika 1:1 — Verdant Market Lab

- URL: https://verdantmarketlab.example
- Jenis situs: Toko online / e-commerce (apparel pria Jepang, Storefront)
- Tanggal observasi: Kamis, 26 November 2026 (observasi visual live desktop, sekitar 13:02–13:08 +03 / 10:02–10:08 UTC)
- Sumber: `inspeksi-visual-batch29-2026-11-26.md` (section "Verdant Market Lab")
- Catatan: nilai hex di bawah ini adalah perkiraan visual dari screenshot, bukan nilai dari stylesheet.

## §1 IDENTITAS

- Nama situs: Verdant Market Lab
- URL: https://verdantmarketlab.example
- Jenis situs: Toko e-commerce apparel pria Jepang (Storefront, mata uang JPY).
- Judul halaman homepage: "Verdant Market Lab".
- TIDAK ada subscription plan, billing toggle, free plan, atau trial di mana pun di situs ini — ini toko apparel, bukan layanan subscription.
- Bahasa situs: Jepang (konten produk memakai campuran Jepang dan Inggris); pemilih bahasa "JP", pemilih mata uang "JPY".
- Tidak ada mode gelap/terang yang teramati.

## §2 PETA SITUS

Situs banyak halaman (Storefront). Halaman utama yang ditiru: homepage + halaman-halaman yang teramati live.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | https://verdantmarketlab.example | — |
| Care Guide (blog) | https://verdantmarketlab.example | Section "Care Guide" homepage ("Read More") |
| Shopping Guide (halaman yang berjudul "Shopping Guide", bukan About brand) | https://verdantmarketlab.example | Link footer "Shopping Guide" |
| Sustainability (hanya teaser homepage yang teramati; isi halaman penuh tidak dibuka) | https://verdantmarketlab.example | Link "Read More" section Sustainability homepage |
| 404 branded | /pricing, /about, /blog, /careers | URL langsung (semuanya 404) |
| Halaman error polos | /contact | URL langsung (404 dengan tampilan berbeda) |
| Recruit (eksternal, bukan verdantmarketlab.example) | https://verdantmarketlab.example | Link footer "Recruit" |

- Halaman yang TIDAK ada di situs ini: /pricing, /about (sebagai halaman About brand), /blog (blog generik), /contact (sebagai halaman kontak bermodel form), /careers — semuanya mengembalikan 404.
- Dropdown header "Shop", "About", "Look": semuanya trigger dropdown dalam keadaan collapsed; "About" dan "Look" punya href "#". Isi dropdown TIDAK diklik dan tidak terverifikasi.
- Halaman di balik login ("Log In") tidak dibuka dan tidak terverifikasi.

## §3 PALET WARNA

Perkiraan visual dari screenshot (bukan nilai stylesheet):

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar utama halaman |
| Hitam / teks utama | #111111 | Teks utama, logo, harga, judul section |
| Abu-abu gelap | #333333 | Teks sekunder |
| Abu-abu muda | #F5F5F5 | Latar blok foto pengganti / area netral |
| Abu-abu garis | #E5E5E5 | Garis pemisah, border kartu |
| Hitam tombol | #000000 | Tombol "Shop", tombol "Join Mailing List" (teks putih di atas hitam — perkiraan visual) |

- Tidak ada warna aksen yang menonjol yang teramati; situs didominasi hitam-putih dengan foto produk berwarna.
- Foto asli diganti blok berlabel CSS di replika (bukan foto asli).

## §4 TIPOGRAFI

- Font display / logo: huruf kapital tanpa serif, "Verdant Market Lab", berat medium–bold (teramati), rata tengah di header.
- Font isi: sans-serif bersih, berat regular untuk teks isi, medium (teramati) untuk judul section dan nama produk.
- Judul section ("New In", "Care Guide", "Sustainability"): huruf kapital di awal kata, ukuran relatif besar, rata kiri (teramati).
- Harga produk: angka dengan simbol ¥, format "¥108,900" (koma pemisah ribuan).
- Teks Jepang memakai karakter Jepang standar (font sistem); tidak ada nama font yang terverifikasi dari stylesheet.
- Tidak ada font mono/label khusus yang teramati.

## §5 LAYOUT UMUM

- Full-width dengan container konten; header satu baris (tiga zona: kiri nav, tengah logo, kanan utilitas).
- Hero foto full-width.
- Grid produk "New In": 12 kartu (jumlah kolom persis tidak tercatat — tampil sebagai grid multi-kolom di desktop).
- Section berurutan dari atas ke bawah, dipisah jarak vertikal; tidak ada garis pemisah tebal yang teramati.
- Radius sudut: 0 atau sangat kecil (teramati: tampilan kotak/minimal).
- Bayangan: tidak ada bayangan yang teramati pada kartu.
- Footer: blok newsletter di atas, lalu kolom-kolom link, lalu baris bawah (pemilih bahasa/mata uang, "Site by SN", copyright).

## §6 URUTAN SECTION PER HALAMAN

### Homepage (https://verdantmarketlab.example)
1. Header (nav kiri, logo tengah, utilitas kanan)
2. Hero (foto full-width + overlay "POINT UP DAYS" / "Limited time Nov 23 - 29" + tombol "Shop")
3. "New In" + "View All" (12 produk)
4. "Care Guide" (3 artikel)
5. "Sustainability" (teaser + "Read More")
6. Footer (newsletter "Stay in Touch" + link + pemilih + "Site by SN" + copyright)
7. Overlay tetap: modal "POINT UP DAYS" (kiri bawah) + kotak "Stay in Touch" (kanan bawah) + tombol chat-bubble (kanan bawah)

### Care Guide (/blogs/care)
1. Header (sama)
2. Heading "Care Guide"
3. Daftar 3 artikel (sama seperti section homepage)
4. Footer (sama)

### Shopping Guide (/pages/about — berjudul "Shopping Guide", BUKAN halaman About brand)
1. Header (sama)
2. Heading "Shopping Guide"
3. 12 tab FAQ (daftar; isi jawaban tidak teramati — tidak dikarang)
4. Section "Contact" (anchor #contact; info kontak, tanpa form)
5. Footer (sama)

### 404 branded (/pricing, /about, /blog, /careers)
1. Header (sama)
2. H1 "ページが見つかりません" + tombol "買い物を続ける"
3. Footer (sama)

### Halaman error polos (/contact)
1. Halaman error polos: "問題が発生しました。" / "何が起きましたか？" / "404 Not Found" / "どうすればよいですか？" / "前のページに戻る。" (tanpa header/footer situs yang teramati)

## §7 PER SECTION

### 7.1 Header (semua halaman)
- Kiri: "Shop", "About", "Look" — semuanya trigger dropdown collapsed; "About" dan "Look" href "#".
- Tengah: logo "Verdant Market Lab".
- Kanan: "JP" (pemilih bahasa), "Log In", ikon search, tombol cart "0".
- Pemilih mata uang "JPY".
- Perilaku saat scroll: tidak tercatat.
- Halaman sign-in / "Log In" tidak dibuka.

### 7.2 Hero (homepage)
- TIDAK ada H1 atau subtext yang terlihat.
- Hero adalah foto full-width dengan link overlay "POINT UP DAYS" dan teks "Limited time Nov 23 - 29" dan tombol "Shop".
- Tidak ada carousel, tidak ada gerakan yang teramati.

### 7.3 "New In" (homepage)
- Judul: "New In". Link: "View All".
- 12 produk, masing-masing kartu berisi: foto produk, nama produk, warna, harga (¥). Tidak ada harga sale / compare-at untuk produk mana pun.
- Ukuran produk: 1/2/3 (opsi "Size").
- Daftar persis (nama + warna + harga, seperti tertulis live):

| # | Nama produk | Warna | Harga |
|---|---|---|---|
| 1 | Barrow x Verdant Market Lab EX OLD BEDALE | Black | ¥108,900 |
| 2 | ポロワースタキシードクロス / ダブルプリーテッドセミイージートラウザーズ | Black | ¥49,500 |
| 3 | カシミヤリバー / ダッフルコート | Black | ¥374,000 |
| 4 | Schorr × Verdant Market Lab for ALAIN ET ROSE HOMME / EX ONESTAR MW | Black | ¥242,000 |
| 5 | シルクヘビーツイル / シルクMA-1 | Black | ¥220,000 |
| 6 | ポロワーストロピカル / スクエアジャケット | Dark Olive | ¥88,000 |
| 7 | Leigh × Verdant Market Lab for ALAIN ET ROSE EX 101 SP Denim Pants | Indigo | ¥38,500 |
| 8 | ポロワースタキシードクロス / ピークドラペルツーボタンジャケット | Black | ¥132,000 |
| 9 | オーガニックウールビエラチェック / コンフォートフィットシャツ | Moss Gray Check | ¥37,400 |
| 10 | シルクフランネル / ユーティリティシャツ | Ecru | ¥59,400 |
| 11 | オーガニックウール 2/80 ギャバジン / イタリアンオープンカラーシャツ | Dark Olive | ¥48,400 |
| 12 | I / Laying Plans Oversized Shirt | Black | ¥19,800 |

- Harga live cocok dengan harga katalog (catalogue tool/API toko): 108900, 49500, 374000, 242000, 220000, 88000, 38500, 132000, 37400, 59400, 48400, 19800 JPY. Harga live yang menang bila ada selisih.
- Kolaborasi yang tercantum: Barrow x Verdant Market Lab, Schorr x Verdant Market Lab for ALAIN ET ROSE HOMME, Leigh x Verdant Market Lab for ALAIN ET ROSE, GOODMADE x verda.

### 7.4 "Care Guide" (homepage + /blogs/care)
- Judul halaman blog: "Care – Verdant Market Lab"; heading: "Care Guide".
- 3 artikel, masing-masing dengan subtitle Jepang + "Read More":
1. "How to Care for Wool Pants" — subtitle Jepang: "ウール素材のパンツの正しいケア方法"
2. "How to Care for Wool Shirts" — subtitle Jepang: tidak tercatat
3. "How to Care for Alpaca Garments" — subtitle Jepang: tidak tercatat
- Isi artikel tidak dibuka/dibaca; hanya judul dan subtitle yang teramati.

### 7.5 "Sustainability" (homepage teaser)
- Teks diringkas (bukan verbatim penuh): brand memakai organic cotton, wool, alpaca, dan bahan alami lainnya, serta mengejar keberlanjutan dalam fashion sambil peduli lingkungan dan manusia.
- Link "Read More" → /pages/sustainability. Isi halaman Sustainability penuh tidak dibuka — tidak dikarang.

### 7.6 Footer (semua halaman)
- Heading newsletter: "Stay in Touch".
- Teks Jepang: "新着商品やトレンド、セール、イベントなどのお得な情報をお届けします。この機会にぜひご登録ください。"
- Tombol: "Join Mailing List".
- Link footer (berurutan seperti teramati): "Our Store", "Brands", "Stockists", "Shopping Guide", "Contact", "Recruit", "Sustainability", "Legal", "Instagram", "Facebook", "YouTube".
- Pemilih: "JP" dan "JPY".
- "Site by SN".
- Copyright: "©2026 Verdant Market Lab".
- TIDAK ada alamat email atau nomor telepon di footer itu sendiri.

### 7.7 Modal "POINT UP DAYS" (kiri bawah, setiap halaman)
- Teks Jepang: "Verdant Market Lab / verdaでは、11月23日(月)より期間限定のポイントアップキャンペーンを開催いたします。期間中、公式オンラインショップおよび直営店STATIONでのお買い物に、通常よりも高い特別なポイント還元が適用されます。"
- Tingkat pengembalian poin (bukan harga): "Bronze：2% → 3%", "Silver：3% → 5%", "Gold：5% → 7%", "Platinum：7% → 10%", "Black：10% → 13%".
- Periode kampanye: "11月23日(月) 12:00 ～ 11月29日(日) 23:59".
- Target: "公式オンラインショップ / 直営店STATION".
- Tombol close "×". Modal TIDAK diklik saat observasi.

### 7.8 Kotak "Stay in Touch" (kanan bawah, setiap halaman)
- Teks Jepang: "新着商品やトレンド、セール、イベントなどのお得な情報をお届けします。この機会にぜひご登録ください。"
- Tombol: "Join Mailing List". Tombol close "×".
- Tombol chat-bubble juga terlihat di kanan bawah.
- Kotak ini TIDAK diklik saat observasi.

### 7.9 Shopping Guide — 12 tab FAQ (/pages/about)
- Judul halaman: "Shopping Guide – Verdant Market Lab". Heading: "Shopping Guide".
- 12 tab FAQ (berurutan): "よくある質問", "商品について", "ご注文について", "お支払いについて", "お届けについて", "返品・交換・返金について", "会員情報について", "会員サービス「Note Club」について", "便利な機能について", "サイトについて", "18karatについて", "ポイント交換について".
- Isi jawaban FAQ tidak teramati — ditampilkan sebagai daftar tab saja, tanpa mengarang isi jawaban.

### 7.10 Section "Contact" (kaki /pages/about/#contact)
- TIDAK ada form — tidak ada field sama sekali.
- "お問い合わせ" hello@verdantmarketlab.example
- Alamat: "〒 000-0000 東京都例示区 1-1-1 サンプルビル 1F"
- "TEL: 03-0000-0000"
- Link sosial: Instagram, Facebook, YouTube.
- Jam telepon: siang–8 malam, tutup hari Rabu.
- Kebijakan: pembatalan/return karena kesalahan pelanggan ditolak dan return/refund tidak diterima sama sekali; barang cacat/salah ditukar dalam 7 hari.

### 7.11 Recruit (eksternal — READY TO STYLE)
- Link footer "Recruit" meninggalkan verdantmarketlab.example ke https://verdantmarketlab.example (READY TO STYLE, perusahaan 株式会社 サンプル).
- 1 daftar pekerjaan ("1/1"): "メンズブランド（Verdant Market Lab / verda）直営店での販売", "正社員", "転職・中途", "東京都例示区", "販売", gaji "月給 270,000~420,000円", di-update "更新2026/10/14".
- Halaman eksternal ini tidak direplikasi; di build, link "Recruit" mengarah ke URL eksternal itu (target _blank).

### 7.12 Halaman 404 branded (/pricing, /about, /blog, /careers)
- Judul browser: "404 Not Found – Verdant Market Lab".
- H1: "ページが見つかりません" ("Page not found").
- Tombol: "買い物を続ける" ("Continue shopping").
- Tanpa redirect.

### 7.13 Halaman error polos (/contact)
- Judul: "404 Not Found".
- Teks: "問題が発生しました。" / "何が起きましたか？" / "404 Not Found" / "どうすればよいですか？" / "前のページに戻る。"
- Berbeda dari 404 branded: halaman error polos tanpa header/footer situs yang teramati.

### 7.14 Varian warna katalog (suplemen katalog, BUKAN daftar homepage)
- Katalog juga mencantumkan: シルクフランネル / ユーティリティシャツ Black/Dark Olive di ¥59,400; shirt オーガニックウール 2/80 ギャバジン Black/Dark Bronze di ¥48,400; shirt GOODMADE Blue/Gray di ¥19,800.
- Didokumentasikan sebagai varian warna di sini; di homepage replika hanya tampil 12 produk yang teramati live.
- Catatan ketersediaan katalog: Barrow EX OLD BEDALE Size 2 TIDAK tersedia, Size 1 dan 3 tersedia; カシミヤリバー ダッフルコート Size 2 dan 3 tersedia, Size 1 tidak; シルクMA-1 Size 1–3 tersedia; shirt オーガニックウールビエラチェック Moss Gray Check semua ukuran tidak tersedia di pembacaan katalog.

## §8 KOMPONEN & INTERAKSI

- Dropdown header "Shop" / "About" / "Look": trigger collapsed; isi tidak terverifikasi (tidak diklik). Di replika, klik menampilkan panel berisi catatan "tidak tercatat".
- Modal "POINT UP DAYS" dan kotak "Stay in Touch": tampil statis di setiap halaman; tombol close "×" menutup panel (perilaku close di replika; perilaku asli tombol close tidak diklik saat observasi).
- Tombol chat-bubble: terlihat di kanan bawah; perilakunya tidak terverifikasi (tidak diklik).
- Ikon search, "Log In", tombol cart "0": tidak diklik; perilakunya tidak terverifikasi.
- Tab FAQ Shopping Guide: ditampilkan sebagai daftar; perilaku tab (klik untuk membuka jawaban) tidak terverifikasi karena isi jawaban tidak teramati.
- "Join Mailing List": alur setelah klik tidak terverifikasi (tidak diklik/diisi).
- Tidak ada cookie banner. Tidak ada form kontak. Tidak ada <video>.
- Tidak ada loader/preloader yang teramati: setiap halaman langsung dimuat ke kontennya.

## §8A TABEL ANIMASI / GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loader / preloader saat halaman dimuat | Load halaman | Tidak ada layar loading, spinner, atau teks loading yang teramati; halaman langsung menampilkan konten | tidak tercatat | X |
| 2 | Carousel / pergantian gambar hero | Otomatis / waktu | Hero adalah satu foto full-width statis; tidak ada pergantian slide yang teramati | tidak tercatat | X |
| 3 | Animasi masuk teks hero | Load halaman | Tidak ada H1/subtext yang terlihat; tidak ada animasi masuk teks yang teramati | tidak tercatat | B |
| 4 | Reveal grid produk "New In" saat scroll | Scroll | Grid produk statis di setiap screenshot; tidak ada efek reveal saat scroll yang teramati | tidak tercatat | B |
| 5 | Animasi hover kartu produk | Hover | Tidak ada animasi hover yang teramati | 1s (transition-duration:1s, a.hover--zoom img; shorthand .5s cubic-bezier(.215,.61,.355,1)) | B |
| 6 | Animasi hover kartu artikel Care Guide | Hover | Tidak ada animasi hover yang teramati | 1s (transition-duration:1s, a.hover--zoom img; shorthand .5s cubic-bezier(.215,.61,.355,1)) | B |
| 7 | Reveal section Sustainability saat scroll | Scroll | Section statis di setiap screenshot; tidak ada efek reveal yang teramati | tidak tercatat | B |
| 8 | Header sticky / menyusut saat scroll | Scroll | Perilaku header saat scroll tidak teramati | tidak tercatat | B |
| 9 | Dropdown "Shop" membuka / menutup | Klik | Trigger dropdown ada (collapsed); isi dan animasi buka/tutup tidak teramati karena tidak diklik | tidak tercatat | B |
| 10 | Dropdown "About" membuka / menutup | Klik | Trigger dropdown ada (href "#"); isi dan animasi buka/tutup tidak teramati karena tidak diklik | tidak tercatat | B |
| 11 | Dropdown "Look" membuka / menutup | Klik | Trigger dropdown ada (href "#"); isi dan animasi buka/tutup tidak teramati karena tidak diklik | tidak tercatat | B |
| 12 | Kemunculan modal "POINT UP DAYS" | Load halaman | Modal sudah ada saat load; animasi kemunculannya tidak teramati | 400ms (transition:all .4s, .vm-transition--modal-enter-active; masuk dari translateY(-20px)) | B |
| 13 | Kemunculan kotak "Stay in Touch" | Load halaman | Kotak sudah ada saat load; animasi kemunculannya tidak teramati | 400ms (transition:all .4s, .vm-transition--modal-enter-active; masuk dari translateY(-20px)) | B |
| 14 | Tombol chat-bubble | Klik | Tombol terlihat di kanan bawah; perilaku setelah diklik tidak teramati | tidak tercatat | B |
| 15 | Marquee / ticker berjalan | Otomatis | Tidak ada marquee atau ticker yang teramati di halaman mana pun | tidak tercatat | X |
| 16 | Animated counter / angka menghitung naik | Scroll | Tidak ada angka counter atau statistik beranimasi yang teramati | tidak tercatat | X |
| 17 | Video autoplay / gerakan video | Otomatis | Tidak ada elemen video, tombol play, atau autoplay di halaman mana pun yang dibuka | tidak tercatat | X |
| 18 | Animasi hover tombol "Join Mailing List" | Hover | Tidak ada animasi hover yang teramati | tidak tercatat | B |
| 19 | Animasi hover link footer | Hover | Tidak ada animasi hover yang teramati | tidak tercatat | B |
| 20 | Overlay pencarian (ikon search) | Klik | Ikon search ada; overlay/perilaku pencarian tidak teramati karena tidak diklik | tidak tercatat | B |

Ringkasan §8A: Total: 20 gerakan. Terverifikasi (V): 0 gerakan. Belum teramati (B): 15 gerakan. Tidak ada di situs (X): 5 gerakan.

## §9 ALUR

- Tidak ada alur form/keranjang/checkout yang teramati (tidak ada yang diisi, dibeli, atau dikirim).
- Alur yang teramati hanya navigasi baca: homepage → Care Guide / Shopping Guide / Sustainability (link), dan URL langsung → halaman 404 branded / halaman error polos.
- Alur "Join Mailing List", pencarian, "Log In", cart, dan checkout: tidak terverifikasi.
- Alur kontak: tidak ada form; kontak hanya via email hello@verdantmarketlab.example dan telepon 03-0000-0000 (lihat §7.10).

## §10 RESPONSIF

- Observasi hanya di viewport desktop (live browser desktop). Layout mobile/tablet TIDAK terverifikasi — jangan ditebak.
- Replika memakai layout responsif generik (grid menyempit di layar kecil) sebagai pendekatan praktis; perilaku responsif asli tidak tercatat.

## §11 YANG TIDAK ADA

- Tidak ada subscription plan / pricing / billing toggle / free plan / trial.
- Tidak ada H1 atau subtext di hero.
- Tidak ada harga sale / compare-at pada produk mana pun.
- Tidak ada cookie banner.
- Tidak ada elemen <video>.
- Tidak ada loader/preloader.
- Tidak ada marquee, carousel hero, atau animated counter.
- Tidak ada form kontak (di section Contact hanya info email/telepon/alamat).
- Tidak ada halaman About brand (yang ada adalah halaman "Shopping Guide").
- Tidak ada blog generik (yang ada adalah blog Care Guide).
- Tidak ada email/telepon di footer itu sendiri.
- Tidak ada gerakan yang teramati sama sekali (lihat §8A: V = 0).

## §12 YANG BELUM PASTI

- Isi dropdown Shop/About/Look (link "#" dan tidak diklik).
- Halaman produk individual TIDAK dibuka di browser live — harga produk berasal dari katalog/API toko, bukan observasi halaman live; ketersediaan ukuran berasal dari pembacaan katalog (lihat §7.14).
- Layout mobile/tablet.
- Halaman sign-in / "Log In"; alur akun, cart, dan checkout; pencarian.
- Isi jawaban 12 tab FAQ Shopping Guide.
- Isi penuh halaman /pages/sustainability (hanya teaser homepage yang teramati).
- Halaman "Our Store", "Brands", "Stockists", "Legal", dan sosial media di luar label link-nya.
- Subtitle Jepang artikel "How to Care for Wool Shirts" dan "How to Care for Alpaca Garments" (hanya subtitle artikel Wool Pants yang tercatat verbatim).
- Perilaku tombol close modal/kotak pop-up, tombol chat-bubble, ikon search, dan alur "Join Mailing List" (tidak diklik).
- Katalog lengkap di luar 12 produk yang tercantum.
- Warna hex dan nama font adalah perkiraan visual, bukan nilai dari stylesheet.
