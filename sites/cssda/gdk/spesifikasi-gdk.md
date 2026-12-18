# Spesifikasi — Ridgeline North (batch 247, #1235)

Situs: https://ridgelinenorth.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

**KANDIDAT PENGGANTIAN WHOLESALE (modal-blocked)** — build ini dibuat dari listing + atas yang teramati; ganti seluruhnya begitu observasi langsung berhasil (lihat §12).

## §1 Ringkasan
- Homepage: https://ridgelinenorth.example — judul "Ridgeline North Kebab | Enjoy the Taste of Ridgeline North". Keenam halaman redirect ke path "/us"; blog dan contact juga berubah nama path (/blog → /us/latest-news, /contact → /us/contact-us).
- Pemuatan awal menampilkan pemeriksaan otomatis: judul "One moment, please..." dan "Please wait while your request is being verified..." dengan loader berputar. Ia teratasi sendiri dengan menunggu; tidak ada CAPTCHA atau puzzle yang muncul sesudahnya, dan tidak ada sign-in wall.
- Beranda kemudian menampilkan modal pemilih negara di tengah: heading "PLEASE SELECT YOUR COUNTRY", dengan tautan "UK", "IRELAND", "UAE", "SWEDEN", "CANADA", "USA" dan "SAUDI ARABIA", logo "Ridgeline North" dan grafis globe berapi oranye. Ia meredupkan beranda di belakangnya. Tidak ada kontrol tutup yang terlihat di screenshot atau listing. Ia tidak ditutup, sesuai instruksi.
- Banner cookie oranye menutupi lebar penuh di bawah. Teksnya, diringkas, menyatakan menerima memungkinkan fungsi situs esensial, pemasaran/konten personal dan analisis trafik, dan pengaturan dapat diubah kapan saja. Tombol: "Customize", "Deny All", "Accept All" dan "Close Consent Banner"; toggle/switch: "Do Not Sell or Share My Personal Information"; tautan: "View Policy" dan "Partner Privacy Policy". Ia tidak ditutup.
- Scrolling: tiga scroll terpisah ~0,7 layar dicoba. Halaman tidak bergerak sama sekali — ketiga screenshot identik dengan yang pertama. Header ("ORDER NOW", "Ridgeline North" di tengah, pemilih "USA" dan ikon hamburger), modal negara dan banner cookie karenanya tetap di posisi yang persis sama, tetapi ini karena scrolling tidak berpengaruh, bukan fixing independen yang terbukti. Footer tidak pernah tercapai secara visual.
- Home: ditekan satu kali. Ia bekerja dalam arti tidak ada navigasi dan halaman tetap di atas, dengan modal, banner, URL dan judul yang sama. Reload: dilakukan satu kali. Ia bekerja, tanpa varian: tidak ada pemeriksaan yang muncul lagi, dan URL, judul, modal, banner dan tampilan hero yang sama kembali.
- H1: tidak ada yang terlihat dan tidak ada di listing halaman. Tidak ada H1 yang dapat dikutip.
- Heading dalam urutan halaman (SEEN vs listing-only):
  Level 2 "PLEASE SELECT YOUR COUNTRY" — SEEN (modal); Level 2 "KEBABS DONE RIGHT" — listing-only sebagai heading lengkap; hanya fragmen "KEBA" yang terlihat di kanan bawah; Level 2 "THE KEBAB OF THE FUTURE" — listing-only; Level 2 "FUEL UP" — listing-only; Level 2 "WHY HIDE IT?" — listing-only; Level 2 "NOTHING BEATS A DINE-IN DONER" — listing-only; Level 5 "Sign up to our newsletter" — listing-only (footer).
  Setiap heading level 2 di atas muncul 7 kali di listing (dup 1/7 sampai 7/7); ini tampak seperti duplikasi listing/DOM, bukan tujuh seksi berbeda yang terlihat, jadi dihitung sekali di sini (dibangun sekali, dicatat di §12).
- Sub-copy, DIRINGKAS: seksi "future kebab" mengajak pengunjung melupakan apa yang mereka kira tentang kebab dan menjelaskan makanan fresh-to-order dengan daging premium tanpa lemak, roti waffle buatan tangan, sayuran dari sumber lokal dan saus khas. "FUEL UP" menyatakan memilih adalah bagian tersulit dan menyebut O.G. kebab, box on the go dan menu Doner 2.0 yang berbeda. "WHY HIDE IT?" menjelaskan dapur terbuka, daging yang dipotong segar, sayuran yang disiapkan segar dan saus khas yang dibuat di toko setiap hari. Seksi dine-in menjelaskan mengambil stool, booth atau meja sebagai tempat beristirahat dan mengisi bahan bakar.
- Produk/layanan unggulan, nama persis: "O.G. Kebab" dan "Doner 2.0" (menu). Tautan terkait di listing termasuk "OUR MENU", "OUR FOOD", "RESTAURANT LOCATOR", "OFFERS", "OUR APP", "LATEST NEWS" dan "JOIN US". Harga: tidak ada — tidak ada harga yang ditampilkan di screenshot, listing, atau tampilan teks.
- Testimoni: tidak ada yang ditemukan. Tidak ada seksi testimoni dan tidak ada nama testimoni yang muncul di listing atau tampilan teks, jadi tidak ada nama yang dilaporkan dan tidak ada teks testimoni yang dikutip.
- Detail kontak footer sebagai string persis: tidak ada yang ditemukan — tidak ada alamat jalan, nomor telepon, atau alamat email yang muncul di listing atau tampilan teks. String footer yang muncul termasuk "© RIDGELINE NORTH 2026", "SITE CREDIT:" dan "THE MAKING ROOM", dengan tautan "HALAL CERTIFICATE", "PRIVACY POLICY", "COOKIE POLICY", "CONTACT US", "ALLERGENS INFO", "FRANCHISE ENQUIRIES", "MEDIA ENQUIRIES" dan "MODERN SLAVERY STATEMENT". Formulir newsletter di listing memiliki "Email Address *" dan "Submit".
- Jumlah video dan iframe dari listing halaman: 0 video dan 0 iframe yang terdaftar. Pemeriksaan gambar browser pada screenshot beranda melaporkan 1 gambar HTML decoded, 0 pending dan 0 tidak tersedia. Latar hero mungkin citra CSS, tetapi tidak terdaftar sebagai video atau iframe.
- Gerakan/animasi yang diamati: tidak ada yang jelas diamati di beranda itu sendiri. Tiga screenshot setelah scroll identik; globe modal dan hero tidak terlihat bergerak di antaranya. Satu-satunya gerakan yang terlihat adalah loader berputar pada interstitial verifikasi awal. Tidak ada durasi yang diperkirakan.
- Kegagalan pemuatan / area kosong: tidak ada yang terlihat di atas yang tampak — hero, header, modal dan banner cookie semuanya ter-render. Seksi beranda bawah tidak pernah terlihat, jadi pemuatannya tidak dapat diverifikasi.

## §2 Struktur halaman
- `index.html` — beranda (pemeriksaan verifikasi + header + modal negara + hero + KEBABS DONE RIGHT + THE KEBAB OF THE FUTURE + FUEL UP + WHY HIDE IT? + NOTHING BEATS A DINE-IN DONER + footer listing-only + banner cookie). TIDAK ada H1.
- `pricing.html` — atas identik dengan beranda (TIDAK ada H1, tidak ada fakta kunci yang berbeda; URL akhir /us/pricing).
- `about.html` — atas identik dengan beranda (TIDAK ada H1, tidak ada fakta kunci yang berbeda; URL akhir /us/about).
- `blog.html` — atas identik dengan beranda (TIDAK ada H1, tidak ada item blog/news yang terlihat di atas; URL akhir /us/latest-news).
- `contact.html` — atas identik dengan beranda (TIDAK ada H1, tidak ada detail kontak/formulir/alamat yang terlihat di atas; URL akhir /us/contact-us).
- `careers.html` — atas identik dengan beranda (TIDAK ada H1, tidak ada pekerjaan atau fakta careers yang terlihat di atas; URL akhir /us/careers).
- `style.css` — gaya (latar gelap; modal negara; banner cookie oranye).
- `script.js` — catatan.

## §3 Homepage
- Atas seperti SEEN: latar skyline kota malam yang gelap, huruf "G" putih besar di kiri, bentuk bercahaya oranye/kuning, "KEBA" sebagian terlihat di kanan bawah, dan "SCROLL" vertikal di tepi kanan. Header: pill "ORDER NOW" di kiri, logo "Ridgeline North" di tengah, "USA" dengan pin lokasi dan panah dropdown plus ikon hamburger di kanan. Modal negara menutupi tengah dan banner cookie oranye menutupi bawah, sehingga sebagian besar hero tertutup.
- H1: TIDAK ADA.
- Ringkasan: kebab fresh-to-order (lihat §1).
- Heading dalam urutan halaman: lihat daftar lengkap di §1.
- Produk/layanan: "O.G. Kebab", "Doner 2.0"; tautan "OUR MENU", "OUR FOOD", "RESTAURANT LOCATOR", "OFFERS", "OUR APP", "LATEST NEWS", "JOIN US"; tidak ada harga.
- Footer (listing-only): "© RIDGELINE NORTH 2026", "SITE CREDIT:", "THE MAKING ROOM", tautan 8 item, newsletter "Email Address *" + "Submit"; tidak ada alamat/tel/email.
- Varian setelah reload: tidak ada — tidak ada pemeriksaan yang muncul lagi, dan URL, judul, modal, banner dan tampilan hero yang sama kembali.

## §4 Sub-halaman
- Untuk setiap sub-halaman, bagian atas yang terlihat identik dengan atas beranda: header yang sama, modal negara yang sama, banner cookie yang sama, fragmen hero gelap yang sama dan judul tab yang sama. Tidak ada H1 yang berbeda dan tidak ada fakta kunci yang berbeda di atas yang dapat diamati untuk satu pun di antaranya, dan listing halaman untuk masing-masing mengembalikan heading beranda yang sama seperti yang tercantum di §1, tanpa H1.
- /pricing — URL akhir https://ridgelinenorth.example atas: tampilan beranda di balik modal, seperti di atas.
- /about — URL akhir https://ridgelinenorth.example atas: sama.
- /blog — URL akhir https://ridgelinenorth.example atas: sama; tidak ada item blog/news yang terlihat di atas.
- /contact — URL akhir https://ridgelinenorth.example atas: sama; tidak ada detail kontak, formulir, atau alamat yang terlihat di atas.
- /careers — URL akhir https://ridgelinenorth.example atas: sama; tidak ada pekerjaan atau fakta careers yang terlihat di atas.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar: 13 `<img>` di HTML mentah.
- Gerakan: tidak ada yang jelas diamati di beranda itu sendiri; tiga screenshot setelah scroll identik; satu-satunya gerakan yang terlihat adalah loader berputar pada interstitial verifikasi awal. Tidak ada durasi yang diperkirakan.
- Loading: tidak ada yang terlihat di atas yang tampak; seksi beranda bawah tidak pernah terlihat, jadi pemuatannya tidak dapat diverifikasi.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: grotesk lebar (Black s.d. Light) + grotesk standar (Black/Bold/Regular).
- Warna token: latar gelap #0a0a0a; teks putih #fff; oranye #ff6b00 (tombol ORDER NOW); oranye banner cookie #ff7a1a.
- Elemen utama: TIDAK ada aturan position untuk header situs di CSS yang diambil — posisi header tidak terverifikasi karena scrolling terkunci modal; modal negara dan banner cookie menutupi hero.

## §7 Animasi — ringkasan
- Animasi terukur (CSS): lightbox f-fadeIn .2s ease-out / f-fadeOut .2s ease / f-fadeFastIn .2s ease-out / f-fadeSlowIn .5s ease; f-zoomInUp .2s ease; f-classicInNext/Prev .85s cubic-bezier(0.16, 1, 0.3, 1); f-slideInNext/Prev .85s cubic-bezier(0.16, 1, 0.3, 1); f-spinner-rotate 2s linear infinite; f-spinner-dash 2s ease-in-out infinite; fa-spin 1s infinite steps(8) / 2s infinite linear; play 1s steps(30) infinite; spin 1s ease-out. Keyframes: 25 (f-classicInNext/Prev, f-classicOutNext/Prev, f-crossfadeIn/Out, f-fadeFastIn/Out, f-fadeIn/Out, f-fadeSlowIn/Out, f-slideInNext/Prev, f-slideOutNext/Prev, f-spinner-dash, f-spinner-rotate, f-throwOutDown/Up, f-zoomInUp, f-zoomOutDown, fa-spin, play, spin).
- Transisi: all .15s ease; all .2s ease-in; all .3s/.4s/.6s cubic-bezier(0.215, 0.61, 0.355, 1); all 300ms ease; background-color .4s cubic-bezier(0.215, 0.61, 0.355, 1); opacity .4s/.6s cubic-bezier(0.215, 0.61, 0.355, 1); padding .6s cubic-bezier(0.215, 0.61, 0.355, 1); top .6s cubic-bezier(0.215, 0.61, 0.355, 1); transform .2s/.3s; max-height .35s cubic-bezier(0.23, 1, 0.32, 1); clip-path .33s ease.
- Easing tersering: cubic-bezier(0.215, 0.61, 0.355, 1) ×32; ease ×21; linear ×19; ease-out ×11.
- prefers-reduced-motion: TIDAK ADA (0 penyebutan di CSS dan inline).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header (posisi tidak terverifikasi — scroll terkunci modal) | tidak tercatat (scroll terkunci modal negara, tidak ada aturan position di CSS) | tidak tercatat | Belum terverifikasi |
| 2 | Loader verifikasi berputar (teramati, durasi tidak terukur) | tidak tercatat (durasi loader verifikasi tidak terukur; spinner lightbox 2s di CSS bukan loader verifikasi) | tidak tercatat | Belum terverifikasi |
| 3 | Animasi lightbox f-fadeIn .2s ease-out | 0,2 detik (animation:f-fadeIn .2s ease-out, terverifikasi di CSS) | ease-out | Terverifikasi |
| 4 | Animasi f-classicInNext .85s cubic-bezier(0.16,1,0.3,1) | 0,85 detik (animation:f-classicInNext .85s cubic-bezier(0.16, 1, 0.3, 1), terverifikasi di CSS) | cubic-bezier(0.16, 1, 0.3, 1) | Terverifikasi |
| 5 | Spinner lightbox f-spinner-rotate 2s linear infinite | 2 detik (animation:f-spinner-rotate 2s linear infinite, terverifikasi di CSS) | linear | Terverifikasi |
| 6 | Transisi all .4s cubic-bezier(0.215,0.61,0.355,1) | 0,4 detik (transition:all .4s cubic-bezier(0.215, 0.61, 0.355, 1), terverifikasi di CSS) | cubic-bezier(0.215, 0.61, 0.355, 1) | Terverifikasi |
| 7 | Transisi top .6s cubic-bezier(0.215,0.61,0.355,1) | 0,6 detik (transition:top .6s cubic-bezier(0.215, 0.61, 0.355, 1), terverifikasi di CSS) | cubic-bezier(0.215, 0.61, 0.355, 1) | Terverifikasi |
| 8 | 0 `<video>` di listing dan di HTML mentah | tidak berlaku (0 video di listing dan 0 di HTML mentah, terverifikasi) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | 0 `<iframe>` di listing | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion di CSS | TIDAK ADA (0 penyebutan di CSS dan inline) | tidak berlaku (tidak ada aturan motion terkurangi) | Terverifikasi |

§8A counts: V=7, B=3, X=0. Filled: 14/20.

## §9 Media
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar: 13 `<img>` di HTML mentah.
- Area kosong: tidak ada yang terlihat di atas yang tampak; seksi beranda bawah tidak pernah terlihat.

## §10 Testimoni
- Tidak ada — tidak ada seksi testimoni dan tidak ada nama testimoni yang muncul di listing atau tampilan teks.

## §11 Harga
- Tidak ada harga yang ditampilkan di screenshot, listing, atau tampilan teks.
- Tidak ada literal "USD" di HTML mentah (0 penyebutan).

## §12 Perbedaan dan catatan
- Raw vs browser — H1: mentah ×0, listing ×0 — sama (beranda tanpa H1).
- Raw vs browser — video: mentah 0, listing 0 — sama.
- Raw vs browser — iframe: mentah 0, listing 0 — sama.
- Raw vs browser — heading: mentah H2 ×6 ("please select your COUNTRY", "KEBABSDONE RIGHT", "THE KEBABOF THE FUTURE", "FUELUP", "WHYHIDE IT?", "NOTHING BEATS ADINE-IN DONER") — heading mentah terbelah antar span sehingga spasi hilang; build mengikuti teks listing. Mentah H4 ×1: "Do you want to visit the Ridgeline North Canada site or browse the conte..." (prompt pengalihan negara, terpotong) — TIDAK ada di listing observasi; dicatat di sini, tidak dibangun. Mentah H5 ×1 "Sign up to our newsletter" — sama dengan listing.
- Setiap H2 listing muncul 7× di listing (duplikasi DOM) — dibangun sekali.
- **KANDIDAT PENGGANTIAN WHOLESALE (modal-blocked)**: modal pemilih negara tidak pernah ditutup dan tampak mengunci scrolling; footer tidak pernah tercapai secara visual; semua sub-halaman atasnya identik dengan beranda. Build ini dibuat dari listing + atas yang teramati; ganti seluruhnya begitu observasi langsung berhasil.
- Semua halaman redirect ke path "/us" (blog → /us/latest-news, contact → /us/contact-us).
