# Prompt Replika 1:1 — Echoes Studio — https://echoesstudio.example

Buat replika 1:1 situs di atas sebagai SATU file index.html mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview). Ikuti spesifikasi di bawah ini persis.

ATURAN DASAR (tidak boleh dilanggar):
1. Teks disalin VERBATIM persis seperti di spesifikasi, termasuk typo, ejaan aneh, dan kata yang tersambung tanpa spasi. Jangan lengkapi teks yang terpotong.
2. Warna dideskripsikan dengan kata-kata saja. JANGAN karang kode hex warna dan JANGAN karang nama font. Di build, font-family hanya keluarga generik (sans-serif, serif, monospace). Nama font dan token hex di section INSPEKSI TERMINAL adalah data terukur dari inspeksi terminal — hanya untuk teks prompt, JANGAN disalin ke build.
3. Durasi animasi: pakai "tidak tercatat" kecuali spesifikasi mencatat durasi terukur. JANGAN karang angka durasi.
4. Banner cookie/persetujuan dan dialog pop-up TIDAK PERNAH direplika di build. Teksnya hanya ada di bagian 12 spesifikasi.
5. TANPA elemen audio di build. Video diganti placeholder berlabel tanpa pemutaran.
6. Tulis huruf kapital secara literal apa adanya; jangan pakai properti CSS yang mengubah kapitalisasi teks.
7. Teks yang hanya ada di data halaman (bagian 12) TIDAK masuk ke build.
8. Tabel per-animasi di bagian 8A harus direplika apa adanya; hanya animasi berstatus Terverifikasi yang diimplementasikan sebagai gerakan di build, sisanya tampil statis.
9. Durasi/easing di tabel 8A HANYA dari section INSPEKSI TERMINAL; bila nilainya tidak ada di sana atau tidak dapat dipetakan pasti ke animasi tersebut, tulis "tidak tercatat".

---

# Spesifikasi Replika 1:1 — Echoes Studio — https://echoesstudio.example

Gabungan No. 348 (DPS batch 30, Godly). Diobservasi live 27 Nov 2026 (16:22–16:40 UTC). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (#00 Domains Issue). Tidak ada form yang diisi, tidak ada login, tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.

## 1. Identitas

- Nama situs: Echoes Studio
- URL: https://echoesstudio.example
- Jenis: situs editorial (majalah/buku) — homepage hampir kosong + halaman issue panjang.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner yang teramati.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar putih; teks hitam tebal sans-serif untuk wordmark "Echoes Studio"; garis-garis hitam tipis memancar di atas wordmark; foto-foto oval warna-warni (hijau, merah-kuning, ungu, pink, hijau).
- Wordmark dirender sebagai gambar/SVG, bukan teks yang bisa dipilih.
- Nama font persis dan token warna terukur dari inspeksi terminal ada di section INSPEKSI TERMINAL pada prompt.md (bukan dari pengamatan browser).

## 3. Header dan navigasi

- Tidak ada menu, bar header, atau footer di homepage.
- Kanan atas: titik hitam kecil diikuti "#00" (tautan "●#00" ke halaman issue).
- Ikon Instagram kecil di kanan wordmark.

## 4. Hero

- Tidak ada hero terpisah; seluruh homepage adalah wordmark raksasa "Echoes Studio" di tengah-bawah, garis memancar di atasnya, dan foto-foto oval yang melayang di halaman.

## 5. Isi homepage

- Teks terlihat verbatim: "Echoes Studio", "●#00".
- Foto (crop oval): saat load pertama, foto interior oval kecil (rak pakaian, meja) di kiri dan oval hijau kecil di kiri bawah; saat load kedua, foto interior oval besar di kiri, oval merah-kuning kecil di tengah-kiri, dan oval besar warna-warni (ungu, pink, hijau) di belakang bagian "RICE" dari wordmark. Komposisinya berbeda antar load.
- Homepage tidak punya konten scroll vertikal di screenshot.

## 6. Footer

- Tidak ada footer di homepage.

## 7. Halaman kedua — #00 Domains Issue (https://echoesstudio.example)

- Layout: halaman putih, halaman contents vertikal panjang. Kiri atas: wordmark "Echoes Studio" dengan garis hitam memancar di atasnya. Di sampingnya, heading hitam tebal "#00 Domains Issue". Kanan atas, tetap: tombol hitam dengan titik abu-abu dan teks putih "●BUY NOW".
- Di bawah, foto besar buku: seseorang dengan ponsel di depan bunga matahari, dengan pita kuning besar berbentuk "X" di atasnya, garis hitam memancar di atas sampul, dan punggung buku bertuliskan vertikal "Echoes Studio" dan "978-4-9912115-0…" (terpotong). Lalu "FROM THE EDITOR" dan "CONTENTS".
- Pengantar editor, verbatim (baris pertama; tampilan tool memotong paragraf, jadi tidak dilengkapi di sini): "We hereby launch Echoes Studio, a project encompassing emergent creative culture from across Asia."; "What exactly is “Asia” to begin with? Of course, each person conjures up different cultures or regio[ns]…"; "Echoes Studio’s goal is not to discover the answer to this question. We are neither concerned with unifyi[ng]…"; "Echoes Studio #00 is a sort of rough sketch, one that we hope to continue to fill in together with everyo[ne]…".
- Daftar contents, verbatim: "CONTENTS"; "PRAXIS" — "01 GIRL GAZE THROUGH THE ANXIETY — Lunadira | Senja | Yugo Tham | Lil Asian Thiccie | Victoria Yam — Photography by Amani Azlin | Interview & Text by Kelly Lim"; "02 MAKING SOME DECISION — Fauxe — Photography by Siew Png Sim | Interview by Koki Noguchi | Text by Yohei Kawada"; "03 YETI KEEPS METAMORPHOSING — Yeti Out — Interview & Text by Shintaro Yonezawa"; "04 NEW SCENES OF THE SHOPPING MALL ERA — Mall Boyz — Photography by Ichisei Hiramatsu | Interview & Text by Shintaro Yonezawa"; "05 UNSEEN BARKADA AS ECOSYSTEM — Seekersinternational — Collages by Mysteryforms | Photography by Donnel Garcia | Interview & Text by Hajime Oishi"; "06 MODULAR ARCHIPELAGO — Interview & Text by Nyshka Chandran"; "07 MORE THAN JUST A SLOGAN — Shelhiel | I-SKY | Reddi Rocket — Collages by Mysteryforms | Photography by Donnel Garcia | Interview & Text by Hajime Oishi". "INTERPLAY" — "01 VIRTUAL SPACES THAT CAN NEVER BE COLONIZED — similarobjects | tomad — Text by Yohei Kawada"; "02 HOMECOMING — Lumi | object blue | Saphy Vong a.k.a. Neo Geodesia — Photography by Nhu Xuan Hua | Text by Yohei Kawada"; "03 ESCAPES TO RESTART — MRSHLL | Aisho Nakajima — Collages by Mami Hanai | Photography by Masami Sano [Aisho], Yang Joongsan [MRSHLL] | Text by Shinta[ro Yonezawa]" (terpotong di tampilan tool). "DISPLAY" — "01 SAME COLOR VISIONS — Maya Akashika"; "02 THE DEATH OF HOMETOWN — Zhang Xiao"; "03 BLUE WATER IN YOUR EYE — Kanrapee Chokpaiboon"; "04 NIGHT FREAKS — Lee Eunsae"; "05 PICNIC, BABY’S BABY, CHROMOSOMES — Wu MeiChi"; "06 MODERN SHANGHAI — Chen Ronghui"; "07 KIN — Charmaine Poh"; "08 RAYAU — Alvin Lau". "STORY" — "EVEN IN THE FAINTEST LIGHT — Choi Eunyoung — Translation by Helen Cho | Illustration by Noriko Sato". "VIBE" — "01 LOOSING — Photography by Min Hyunwoo | Styling by Bah No"; "02 THE BEAUTIFUL FOOLISHNESS OF THINGS — Photography by Yuichiro Noda | Styling by Shotaro Yamaguchi". "CHRONICLE" — "01 SAIYOR: MUTANT SOUNDS OF THE CLUB — Photography & Text by Soi48"; "02 MY JOURNEY THROUGH THE HISTORY OF TAIWANESE INDIGENOUS POPULAR MUSIC — Images & Text by Eric Scheihagen"; "03 FRAGMENTS OF THE CITY POP MOVEMENT — Interview & Text by Yusuke Nagaoka". "SKETCH" — "01 JIAFENG — Photography by Ka Xiaoxi"; "02 YEHAIYAHAN — Photography by Wang Wei"; "03 LE MAKEUP — Photography by Motoyuki Daifu"; "04 ROOM 307 — Photography by Harry Chan"; "05 MONG TONG — Photography by Chen Etang"; "06 GABBER MODUS OPERANDI — Photography by Sharon Angelia"; "07 SPACE MOSES — Photography by Lancelot"; "08 Y2K92 — Photography by Snakepool". "LOGOS" — "01 BALLING OUR FISTS AND LAUGHING OUT LOUD — Text by Diana Zaw Win"; "02 A NEW DEITY FOR AN AGE OF CALAMITY — Text by Yosuke Tsuji"; "03 ART IN THE AGE OF PANDEMIC — Text by Art Labor"; "04 STANDING ON THE SHOULDERS OF ZOMBIES — Text by Lee Miyeon"; "05 GAGGING ON NFTS — Text by Tropical Futures Institute"; "06 TOKYO TONKATSU GUIDE — Text by Tatsuhiko Togashi". "WINDOW" — "01 EDMUND YEO"; "02 CARL JAN CRUZ"; "03 KO HUIHUANG"; "04 KEI IMAZU"; "05 NEANG KAVICH"; "06 WANG HUAN"; "07 ENGKU IMAN". "CATALOGUE" — "01 GURUGURU BRAIN"; "02 ETERNAL DRAGONZ"; "03 CHINABOT"; "04 CHICHING RECORDS". "ROAMING" — "01 HOME SWEET HOME: REFERENCING 1, 2, 3, 4, 5 CHEESE — Mak Ying Tung2"; "02 WARM STORM — Fei Yining"; "03 MY PLACE — Kentaro Okawara"; "04 HOME — Anthony Ko"; "05 A STUDY OF SOLITUDE — Vvzela Kook"; "06 MAHARANCA — Pinkygurl"; "07 A WISH FROM PRISON — Renzo Navarro"; "08 DOMAIN — Nhozagri"; "09 THAT TIME LIKE A HOLE IN ME NOW — Lulu Lin"; "10 NARROW PATH — Ko Sin Tung".
- Footer halaman: "Echoes Studio #00 Domains Issue", "4,950JPY", "Publisher: MOTE Inc.", "Format: 296 x 229 x 28 mm / 1.6 kg / Softcover", "Pages: 464", "Language: English", tombol "Add to cart" (di dalam frame, tidak diklik), "hello@echoesstudio.example", "INSTAGRAM", "BACK TO HOME", "↑↑".

## 8. Animasi

- Load, homepage (kedua load): perubahan nyata dan terlihat seiring waktu — garis-garis hitam tipis memancar di atas wordmark mulai sebagai fragmen pendek lalu tumbuh makin panjang, mengipas ke luar; setelah sekitar 5 detik pada load pertama garis itu panjang mencapai kiri-atas dan kanan-atas. Foto-foto oval juga muncul seiring waktu/saat scroll (foto interior dan oval warna-warni tidak semuanya ada di screenshot pertama). Apakah ini berbasis waktu, terikat scroll, atau keduanya tidak bisa dipisahkan dari pengamatan. Susunan garis berbeda antar kedua load (load pertama: kipas kiri-atas dan kanan-atas; load kedua: garis condong terutama kanan-atas), jadi komposisinya tidak identik di tiap load.
- Scroll, homepage: setelah scroll ke bawah dan kembali ke atas, garis memancar telah memudar kembali jadi fragmen kecil dan foto-foto oval terlihat; titik "●#00" tampak abu-abu bukan hitam di satu tampilan. Ini perubahan keadaan yang terkait scroll/waktu, tanpa durasi terukur.
- Klik, "●#00": bernavigasi ke https://echoesstudio.example tidak ada transisi yang tertangkap.
- Halaman issue: scroll lambat/berat di sesi ini (satu aksi scroll timeout), dan tombol "●BUY NOW" tetap di kanan atas saat scroll. Tidak ada fade, slide, loop, atau skeleton loading lain yang teramati.
- Durasi garis memancar dari inspeksi terminal: shape-start/shape-end 1.6s cubic-bezier(1,0,0,1); foto galeri muncul: opacity 2s ease (lihat section INSPEKSI TERMINAL pada prompt.md). Catatan: durasi CSS garis memancar = 1.6s, sementara browser mengamati garis baru penuh setelah ~5 detik — keduanya dicatat apa adanya, jangan disamakan (1.6s adalah durasi animasi garisnya, bukan total waktu sampai penuh).

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Thin black radiating lines above the wordmark grow from short fragments into long lines fanning outwards (up-left and up-right) | Load, homepage, above "Echoes Studio" wordmark | Terverifikasi | 1.6s, cubic-bezier(1,0,0,1) |
| 2 | Oval photographs appear over time / on scroll (interior photo and coloured ovals not all present in first screenshot) | Load/scroll, homepage | Terverifikasi | 2s, ease |
| 3 | Radiating lines fade back to tiny fragments and oval photographs become visible after scrolling down and back up; "●#00" dot appears grey rather than black in one view | Scroll, homepage | BELUM TERAMATI (change of state linked to scrolling/time, no measured duration) | tidak tercatat |
| 4 | Click "●#00" navigates to the issue page | Click, top-right link | BELUM TERAMATI (no transition captured) | tidak tercatat |

Terdokumentasi: 2 animasi. Belum teramati: 2 animasi.

## 9. Alur

Homepage: klik "●#00" — halaman issue #00 Domains Issue; klik ikon Instagram — tautan Instagram (tidak diklik saat observasi). Halaman issue: tombol "●BUY NOW" tetap di kanan atas saat scroll; "Add to cart" tidak diklik; "BACK TO HOME" — kembali ke homepage.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Susunan garis memancar berbeda antar load (load 1: kipas kiri-atas dan kanan-atas; load 2: garis condong terutama kanan-atas) — build memakai SATU susunan tetap.
- Foto-foto oval adalah foto asli situs; build memakai placeholder oval berwarna datar tanpa gambar eksternal.
- Wordmark asli adalah gambar/SVG; build memakai teks bergaya yang sama.
- Scroll halaman issue lambat/berat di sesi observasi (satu aksi scroll timeout) — dicatat sebagai perilaku teramati, bukan cacat build.
- "Add to cart" tidak diklik saat observasi; tombol di build tidak berfungsi (data-dead).

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.
- Keyframes gallery-h / gallery-v / galleryChild-h / galleryChild-v ADA di CSS tapi TIDAK ditemukan pemakaian `animation:` — bukan animasi aktif (inspeksi terminal).
- Kedip titik (tenmetsu, 1s linear infinite) dan goyang (shake, .3s infinite) ada di CSS tema (inspeksi terminal) tapi tidak teramati di browser — tidak direplika sebagai animasi di build; hanya dicatat di section INSPEKSI TERMINAL pada prompt.md.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://echoesstudio.example — dicek terminal 27 Nov 2026, homepage 48.714 byte, CSS 1 file `wp-content/themes/Echoes Studio/dist/assets/css/site.css` (64.159 karakter). Blok `<style>` inline: 0. Inline `style="...transition..."`: tidak ada.
- Font: TIDAK ADA @font-face. font-family: **Passenger Sans**, **Helvetica Neue**, Helvetica, Arial, **Noto Serif JP**, sans-serif. H1 berisi SVG (wordmark Echoes Studio sebagai SVG, bukan teks).
- Warna token: rgba(0,0,0,.09) ×20, #000 ×7, #fff ×5, #e7e7e7 ×2, rgba(0,0,0,.6) ×4.
- Ukuran teks: tersering 20.8px/1.73333rem ×3, 12.8px/1.06667rem ×3, 28px, 40px, 16px.
- Durasi & easing:

| Nilai | Sumber |
|---|---|
| Transisi tema tersering: .6s ×19, .8s ×5, .3s ×8 (semua cubic-bezier(.19,1,.22,1)) | `site.css` |
| Garis memancar home-logo (shape-start / shape-end): **1.6s cubic-bezier(1,0,0,1)** | `site.css` |
| Kedip titik (tenmetsu, `.fixed-link:before` + `.issue-buy:before`): 1s linear infinite | `site.css` |
| Goyang (shake, `.issue-content-element.is-active`): .3s infinite | `site.css` |
| Foto galeri muncul (`.home-gallery .post.loaded img`): opacity **2s ease** | `site.css` |
| Easing tema: cubic-bezier(.19,1,.22,1) ×22; linear ×14; ease ×6 | `site.css` |
| Keyframes gallery-h / gallery-v / galleryChild-h / galleryChild-v: ADA di CSS, tapi TIDAK ditemukan pemakaian `animation:` — bukan animasi aktif, tidak tercatat sebagai durasi | `site.css` |
| `--default-transition-duration` | tidak tercatat |

- Layout & mobile: breakpoint max-width 374px/413px/767px/1023px/1200px. Container max-width 1000px. Radius: 100% ×2, 0 ×2. Grid: tidak ada grid-template-columns.
- Yang BELUM TERAMATI: `--default-transition-duration` tidak ada. Durasi CSS garis memancar = 1.6s, sementara browser mengamati garis baru penuh setelah ~5 detik — keduanya dicatat apa adanya, jangan disamakan (1.6s adalah durasi animasi garisnya, bukan total waktu sampai penuh).
