Bangun ulang website Wildwood Table agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Wildwood Table

- URL: https://wildwoodtable.example (redirect ke https://wildwoodtable.example)
- Jenis situs: Direktori kurasi tempat stay / eat / drink (hotel, restoran, bar)
- Tanggal observasi: 27 Nov 2026, viewport desktop 1919×998; homepage discroll penuh lalu direload sekali; kelima path dibuka di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Wildwood Table
- URL: https://wildwoodtable.example (redirect ke https://wildwoodtable.example)
- Jenis situs: Direktori kurasi tempat menginap / makan / minum — hotel, restoran, bar
- Bahasa: Inggris
- Tanggal observasi: 27 Nov 2026, viewport desktop 1919×998

## §2. PETA SITUS

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / → www | Termuat |
| Pricing | /pricing | 404 |
| About | /about | Termuat |
| Blog | /blog | 404 |
| Contact | /contact | 404 |
| Careers | /careers | 404 |

- /pricing, /blog, /contact, /careers semua 404 dengan pesan yang sama — replika memakai SATU 404.html bersama.
- TIDAK ADA harga di mana pun di situs ini.

## §3. DESAIN GLOBAL

- Latar putih untuk kolom kiri; panel kanan beige/tan (#D8C9A8 perkiraan) yang PINNED; footer hitam; aksen pill hijau zaitun gelap (#5A5A3A perkiraan) untuk tombol panel kanan.
- Tipografi serif untuk H1 dan heading besar; sans-serif untuk kartu dan teks kecil.
- Header sticky/fixed — tetap terlihat di atas di setiap screenshot saat scroll, termasuk di footer. Header TIDAK punya latar sendiri yang terlihat; berada di atas kolom kiri putih dan panel kanan beige.
- TIDAK ADA loader, TIDAK ADA dialog cookie, TIDAK ADA banner/popup.

## §4. HEADER / NAVIGASI (SEMUA HALAMAN)

- Kiri: wordmark "Wildwood Table" dengan doodle garis kecil (mark mirip koper/penanda).
- Tengah: field pencarian pill abu-abu muda bertuliskan "Search for places..." dengan tombol pencarian bundar hitam di ujung kanannya.
- Kanan: pill abu-abu muda berisi "Stays", "Eat & Drink", dan tombol pill hitam "Sign in".
- TIDAK ADA sub-navigasi, hamburger, atau elemen header lain yang terlihat.
- Daftar saran pencarian (heading "Stays" dan "Eat & Drink", dengan tombol termasuk "Everything", "Family-friendly Hotels", "Adult-Only Hotels", "Wellness Hotels", "Aparthotels, Chalets and Houses", "Breakfast, Coffee & Sweets", "Pizza & Pasta", "Bars, Wine Bars & Cocktail Bars") ada di konten halaman, tetapi dropdown saran TIDAK PERNAH terbuka di screenshot — tampilan visualnya tidak terverifikasi.

## §5. HOMEPAGE — LAYOUT

- Dua kolom. Kolom kiri (sekitar setengah lebar) bisa discroll. Kolom kanan panel beige/tan yang TETAP di posisi viewport yang sama selama scroll sementara kolom kiri bergerak, dengan satu foto miring dan tombol pill hijau zaitun gelap di bawahnya.
- Di atas, foto menampilkan tangan meraih di atas air disinari matahari saat sunset dan tombol bertuliskan "Design-led Hotels in Greece". Setelah scroll ke bawah, panel dan foto yang sama masih di tempatnya dan tombol bertuliskan "Family-friendly Hotels". Momen/cara perubahan label TIDAK teramati — durasi/animasi TIDAK ditebak.
- TIDAK ADA gerakan, fade, atau slide lain yang terlihat dari screenshot; scroll adalah satu-satunya gerakan yang teramati.

### Hero (atas)
- TIDAK ADA subheadline dan TIDAK ADA tombol CTA di kolom kiri. H1: "Find beautiful places to stay, eat and drink." — kata "beautiful" diikuti doodle penanda kecil gambar tangan di barisnya. Di bawah H1 ada area putih besar sebelum carousel pertama.

### Urutan section homepage (heading berurutan, tiap baris carousel kecuali dinyatakan lain)
1. "Where to stay in Copenhagen"
2. "Design-led Hotels in Greece"
3. "Family-friendly Hotels"
4. "Where to eat in Copenhagen"
5. "Where to stay in" — daftar baris teks besar, bukan kartu: "Antwerp", "Berlin", "Puglia", "Vienna", masing-masing dengan thumbnail kecil di kanan dan garis pemisah.
6. "Wellness Hotels in Austria"
7. "The Beauty of South Tyrol"
8. "Discover Selected Destinations" — baris teks besar: "Copenhagen", "London", "Berlin", masing-masing dengan thumbnail kecil di kanan.
9. "Where to eat in Vienna"
10. Elemen penutup berlabel "Find places" berisi tombol "Design-led Hotels in Greece".
- Lalu footer.

### Baris carousel
- Setiap baris: heading di kiri, tombol panah kiri dan panah kanan di kanan, dan tautan pill "Explore more". Di setiap baris panah kiri tampak abu-abu/nonaktif di posisi awal dan panah kanan tampak aktif; TIDAK ADA panah yang diklik — fungsinya tidak terverifikasi. Setiap baris diakhiri kartu "Find More Places". Setiap kartu tempat menampilkan foto, pill tag yang tumpang tindih di bawah foto, lalu baris tipe-dan-lokasi, lalu nama tempat sebagai heading. Tombol "Save [place]" yang disebut di konten halaman tidak terlihat jelas di screenshot — bentuk visualnya tidak terverifikasi.

### Kartu tempat yang terlihat (nama — tipe · lokasi — tag)
- Copenhagen stays: "Hotel SP34" — Hotel · Copenhagen, Denmark — Rooftop, Breakfast, Cocktails; "Coco Hotel" — Hotel · Copenhagen, Denmark — Breakfast, Snacks, Cocktails; "Zoku" — Aparthotel · Copenhagen, Denmark — Breakfast, Rooftop, Aparthotel; "Hotel Sanders" — Hotel · Copenhagen, Denmark — Rooftop, Breakfast, Cocktails; "Grand Joanne" — Hotel · Copenhagen, Denmark — Breakfast, Rooftop, Gym.
- Greece: "Lindos Aqua Terra" — Hotel · Lindos, Greece — Beachfront, Pool, Breakfast; "Koia All-Suite" — Resort · Kos, Greece — Adults only, Wellness, Beachfront; "Stamna Sifnos" — Hotel · Apollonia, Greece — Couples, Pool, Massage; "Euphoria Retreat" — Hotel · Mystras, Greece — Wellness, Spa treatments, Pool; "Cielo Villas" — Hotel · Zakynthos, Greece — Couples, Pool, Spa treatments.
- Family-friendly: "Gradonna Mountain Resort" — Hotel · Kals am Grossglockner, Austria — Ski-in ski-out, Wellness, Family friendly; "Bella Posta" — Wellness Hotel · Ritten, Italy — Family friendly, Wellness, Aparthotel; "Puradies" — Hotel · Leogang, Austria — Wellness, Ski-in ski-out, Family friendly; "Hirschen Schwarzenberg" — Hotel · Schwarzenberg, Austria — Wellness, Gym, Spa treatments; "Superbude" — Hotel · Vienna, Austria — Breakfast, Rooftop, Family friendly.
- Copenhagen eating: "Bottega Barlie" — Wine Bar · Copenhagen, Denmark — Wine Bar, Breakfast, Outdoor Seating; "Barabba" — Restaurant · Copenhagen, Denmark — Pasta, Italian, Wine; "Vespa" — Osteria · Copenhagen, Denmark — Osteria, Italian, Wine; "Olise" — Bistro · Copenhagen, Denmark — Bistro, French, Cocktails; "Donna" — Restaurant & Bar · Copenhagen, Denmark — Italian, Pizza, Seafood.
- Wellness Austria: "Haven Alpendorf" — Aparthotel · St. Johann im Pongau, Austria — Ski-in ski-out, Wellness, Family friendly; "Wiesergut" — Wellness Hotel · Hinterglemm, Austria — Wellness Hotel, Pool, Ski-in ski-out; "Hotel Neue Post" — Wellness Hotel · Zell am See, Austria — Wellness Hotel, Pool, Family friendly; "Hotel Sepp" — Hotel · Maria Alm, Austria — Adults only, In Ski resort, Wellness; "Rote Wand Gourmet Hotel" — Wellness Hotel · Lech am Arlberg, Austria — Family friendly, Ski-in ski-out, Wellness.
- South Tyrol: "Lindenhof" — Wellness Hotel · Naturno, Italy — Wellness, Family friendly, Countryside; "Seehof Nature Retreat" — Wellness Hotel · Natz-Schabs, Italy — Wellness, Pool, Spa treatments; "Hotel Solvie" — Wellness Hotel · Falzes, Italy — Wellness Hotel, Pool, Spa treatments; "Ama Stay" — Aparthotel · San Vigilio di Marebbe, Italy — Wellness, Gym, In Ski resort; "Naturhotel Rainer" — Wellness Hotel · Racines, Italy — Wellness, Pool, Sauna.
- Vienna eating: "Nosh" — Restaurant · Vienna, Austria — Modern european, Wine, Cocktails; "Jola" — Restaurant · Vienna, Austria — Vegetarian, Vegan, Wine; "Bouvier" — Bistro · Vienna, Austria — Bistro, Modern european, Wine; "Il Sestante" — Pizzeria · Vienna, Austria — Pizza, Outdoor Seating, Seafood; "Leon 29 Coffee & Bakery" — Bakery · Vienna, Austria — Bakery, Breakfast, Coffee.
- Hanya dua-tiga kartu yang sepenuhnya terlihat sekaligus di kolom kiri; kartu selanjutnya terpotong di tepi kolom, dan nama kartu di atas dibaca dari konten halaman di mana screenshot memotong kartu.

## §6. FOOTER (sama di homepage, /about, dan halaman 404)

- Latar hitam. Kiri: doodle garis putih kecil (mirip koper). Tiga kolom: "Discover" — "Family-friendly Hotels in Austria", "Hotels in Vienna", "Restaurants in Vienna", "Restaurants in Berlin", "Beautiful Adult-only Hotels", "Design-led Hotels in Greece", "Wellness-Hotels in Austria"; "About" — "About", "Contact Us", "Terms", "Privacy"; "Social Media" — "Instagram". Di bawahnya, wordmark "Wildwood Table" abu-abu gelap sangat besar terpotong di tepi bawah halaman. TIDAK ADA baris copyright, TIDAK ADA alamat email, TIDAK ADA nomor telepon, dan TIDAK ADA alamat pos yang terlihat di footer di screenshot mana pun atau di konten halaman.

## §7. RELOAD HOMEPAGE

- Halaman direload tanpa loader dan tanpa dialog cookie; browser mengembalikan posisi scroll dekat footer; header, panel kanan beige, dan footer tidak berubah setelah reload.

## §8. ABOUT (/about)

- URL https://wildwoodtable.example judul tab "About • Wildwood Table". Label pill kecil: "Fewer places, better reasons". H1: "A collection of personal favorites."
- Halaman ini catatan orang pertama yang ditandatangani "Christian", menjelaskan daftar tempat yang dimulai sekitar enam tahun sebelumnya dengan screenshot Coco Hotel di Copenhagen, tumbuh menjadi beberapa ratus tempat, dimaksudkan terbit akhir 2025 dan dibangun musim panas 2026; situs ini dikurasi, tempat-tempatnya benar-benar dikunjungi, dan tidak ada iklan, tidak ada tautan afiliasi, dan tidak ada listing bersponsor. (Teks catatan lengkap tidak dikutip verbatim di observasi — hanya fakta-fakta di atas yang terverifikasi; lihat §12.)
- Kolom kiri berisi teks; kolom kanan panel beige yang sama dengan foto miring kecil. Di bawah teks ada pita oranye terang full-width dengan foto kaki telanjang di atas tempat tidur berantakan di tengah, dan H2 "Days worth remembering." yang terbagi di pita — "Days worth" di tepi kiri dan "remembering." di tepi kanan. Header dan footer hitam yang sama seperti homepage mengikuti.

## §9. HALAMAN 404 BERSAMA (/pricing, /blog, /contact, /careers)

- URL tetap (tanpa redirect). Judul tab browser: "404: This page could not be found". Konten utama, di tengah halaman putih polos: H1 "404", garis pemisah vertikal, lalu H2 "This page could not be found." TIDAK ADA tombol atau tautan yang terlihat di area utama 404; header biasa dan footer hitam muncul di atas dan di bawahnya.
- Catatan: footer masih berisi tautan "Contact Us"; tautan itu TIDAK diklik — tujuannya tidak terverifikasi.

## §10. KOMPONEN & INTERAKSI

- Carousel: panah kiri/kanan + tautan "Explore more" + kartu akhir "Find More Places"; tidak ada yang diklik.
- Pencarian: field "Search for places..." + tombol bundar hitam; dropdown saran tidak pernah terbuka di screenshot.
- Panel kanan: pinned; label tombol berubah antara dua state yang teramati (momen/cara tidak terverifikasi).
- TIDAK ADA loader, TIDAK ADA dialog cookie, TIDAK ADA harga, TIDAK ADA statistik/jumlah.

## §11. RESPONSIF

- Hanya viewport desktop 1919×998 yang diamati. Perilaku tablet/mobile TIDAK terverifikasi.

## §12. YANG TIDAK ADA

- TIDAK ADA harga di mana pun (termasuk di kartu tempat), TIDAK ADA angka "$", TIDAK ADA statistik/jumlah, TIDAK ADA loader, TIDAK ADA dialog cookie, TIDAK ADA baris copyright, TIDAK ADA email/telepon/alamat, TIDAK ADA halaman pricing/blog/contact/careers yang termuat.

## §13. YANG BELUM PASTI

- Perilaku/tujuan tautan, tombol, panah carousel, tombol "Save", field pencarian, tautan "Explore more", kartu "Find More Places", tautan footer, atau tombol "Sign in" — TIDAK ADA yang diklik.
- Tampilan visual dropdown saran pencarian — tidak pernah terbuka di screenshot.
- Subjek persis foto miring kecil di /about.
- Timing/easing animasi apa pun — tidak ada durasi yang dinyatakan atau terukur dari screenshot.
- Apakah label tombol panel kanan berubah saat scroll atau timer — hanya dua state yang teramati yang terlihat.
- Isi di bawah wordmark footer "Wildwood Table" yang terpotong — tidak ada konten lebih lanjut yang muncul saat scroll ke paling bawah.
- Teks lengkap catatan About (hanya fakta-fakta di §8 yang terverifikasi; kalimat lengkap tidak dikutip verbatim di observasi).
### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Label tombol panel kanan berubah ("Design-led Hotels in Greece" → "Family-friendly Hotels") | Scroll / waktu | Label berubah antar capture; momen dan cara perubahan tidak teramati | Tidak ditiming | BELUM terverifikasi |
| 2 | Carousel row bergeser (panah kiri / kanan) | Klik panah | Panah kiri tampak nonaktif, kanan aktif; fungsi tidak terverifikasi | Tidak terverifikasi | BELUM terverifikasi |
| 3 | Dropdown saran pencarian muncul | Klik / fokus search | Daftar saran ada di teks halaman tapi tidak pernah terbuka di screenshot | Tidak terverifikasi | BELUM terverifikasi |
| 4 | Animasi reveal / fade saat scroll | Scroll | Tidak ada gerakan yang teramati selain scroll | Tidak terverifikasi | BELUM terverifikasi |
| 5 | Loader / spinner saat load | Load | Tidak ada loader atau spinner | Tidak ada | TIDAK ada |
| 6 | Dialog cookie muncul | Load | Tidak ada dialog cookie | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 0 gerakan. Belum teramati: 4 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://wildwoodtable.example — dicek terminal 27 Nov 2026, homepage 592.881 byte, CSS 1 file eksternal 1.592 karakter (hanya @font-face) + 37.581 karakter inline (styled-components), total 39.173 karakter.
- Font: ABC Diatype (H1 + body) + Soehne + Aeonik + FF More Pro + "Value Serif" + "Family" (serif). File woff2: ABCDiatype-Regular.woff, soehne-buch.woff2, Aeonik-Regular.woff2, FF-More-Pro-Light.woff2, value-serif-regular.woff2, Family-Regular.woff2.
- Warna token: #FFFFFF, #141414 (teks), #A1A1A1 (abu), #F3F3F3 (pill), panel beige #d9d5ce / #f4f3f2.
- Prompt box / elemen utama: tidak ada prompt box; field pencarian berupa tombol (bukan input). Transisi umum 160ms ease; 0.22s/0.3s cubic-bezier(.42,0,.22,0.9).
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber (CSS/HTML) |
|---|---|---|---|
| Transisi umum (warna, opacity) | 160ms | ease | inline style |
| Transisi panel/posisi | 0.22s | cubic-bezier(.42,0,.22,0.9) | inline style |
| Fade | 0.3s | cubic-bezier(.42,0,.22,0.9) | inline style |
| Transform hover | 180ms | cubic-bezier(0.34,1.56,0.64,1) | inline style |
- Layout & mobile: H1 42px, ABC Diatype 400, line-height 1; layout dua kolom (kiri scroll, kanan panel beige fixed); breakpoint max-width 420/720/768/1024/1180/1279px, min-width 1025/1600px; radius tersering 999px (pill) lalu 4px; prefers-reduced-motion TIDAK ADA (0 aturan).
- Yang BELUM TERAMATI: TIDAK ADA @keyframes sama sekali di CSS — tidak ada animasi CSS di homepage; durasi perubahan label tombol panel kanan (tidak ada aturan animasi di CSS); durasi geser carousel (panah tidak terikat durasi di CSS); durasi muncul dropdown saran pencarian (container tidak punya transition); durasi reveal/fade saat scroll (tidak ada). 0 tag video di HTML mentah.
