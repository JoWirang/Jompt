# Spesifikasi Replika 1:1 — SyncHarbor 84 — https://syncharbor84.example

Gabungan No. 860 (DPS #660, batch 132, SiteInspire). Diobservasi live 29 Nov 2026 ~13:26–13:58 Makkah (tugas browser, cloud Env 1, desktop). Homepage dimuat 2× (load awal + reload), di-scroll penuh atas-bawah, hover 2× pada elemen interaktif utama, satu halaman kedua dibuka (About) dan di-reload. URL https://syncharbor84.example me-redirect ke https://syncharbor84.example Tidak ada form yang diisi, tidak ada login, tidak ada kontrol cookie yang diklik.

## 1. Ringkasan

- Nama situs: SyncHarbor 84.
- URL: https://syncharbor84.example (redirect ke https://syncharbor84.example).
- Jenis: platform budaya makanan independen yang berakar di meja makan — riset, percakapan, dan storytelling tentang cita rasa Taiwan (food culture platform).
- Bahasa: Inggris dan Mandarin.
- Tidak ada login gate atau age gate; tidak ada cookie banner atau modal yang terlihat.

## 2. Struktur

- Hero slideshow foto full-screen dengan stempel "SyncHarbor 84" merah bergaris di tengah.
- Section About di atas bidang abu muda, dengan garis diagonal merah tipis yang turun dari header.
- Section Podcast: carousel kartu episode bergambar.
- Section Featured Content ("Pickup"): grid kartu foto makanan miring dengan judul panjang.
- Footer: navigasi kata raksasa dengan garis horizontal merah, wordmark "SyncHarbor 84" outline merah raksasa, dan baris bawah.
- Urutan halaman: hero — About — Podcast — Featured Content — footer navigasi raksasa.

## 3. Warna & Tipografi (kata-kata saja, described, no hex published)

- Bidang abu muda, putih, dan hitam; merah kuat untuk stempel, garis, heading, dan tombol "More about SyncHarbor 84"; foto makanan full-colour.
- Heading besar dan navigasi footer memakai sans tebal polos; body dan judul kartu memakai sans polos kecil; "SyncHarbor 84" memakai huruf stempel outline merah; karakter Mandarin di header dan di kartu.
- Tidak ada nama font yang dicatat di observasi browser; tidak ada kode hex yang dicatat di observasi browser. Nama font dan nilai hex terukur dari inspeksi terminal HANYA ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Header

- Sticky — tetap di atas di setiap screenshot yang di-scroll; putih di atas hero, hitam di atas section abu muda.
- Kiri: "≡ menu". Tengah: "台灣/風味學" (putih di atas hero, lalu merah di atas section). Kanan: "search" dengan kaca pembesar, garis pemisah vertikal, "中文" dan "English" ("English" abu pucat saat tidak di-hover).
- Hover 2×: hover "menu" dan "search" tidak menghasilkan perubahan yang terlihat; hover "中文" lalu "English" mengubah "English" dari abu pucat menjadi merah. Tidak ada menu yang terbuka saat hover.
- Item overlay menu (ABOUT, PODCAST, dan seterusnya) TIDAK terlihat di screenshot header collapsed — hanya terlihat di footer (lihat §6.4).

## 5. Hero

- Slideshow foto full-screen dengan stempel "SyncHarbor 84" outline merah yang miring di tengah.
- Load 1: foto bawang pucat dalam kantong jaring merah. Setelah sekitar 15 detik foto hero berubah menjadi gundukan mie pucat dalam nampan logam.
- Load 2 (reload): kembali ke foto bawang, seperti awal load 1 — slideshow ber-loop (bawang → mie → bawang lagi).
- Menurut inspeksi terminal, hero berisi 5 slide (hero-1…hero-5); hanya 2 foto yang teramati di screenshot (lihat §11).

## 6. Section demi section

### 6.1 About

- Stempel merah kecil: "About Us".
- Teks: "SyncHarbor 84 is an independent food culture platform rooted at the table. / Born from a community engaged in Taiwan's food culture, we explore / its rich flavors and build a shared language through research, / conversations, and storytelling."
- Tombol merah: "More about SyncHarbor 84".
- Garis diagonal merah tipis turun dari header melalui section ini.

### 6.2 Podcast

- Heading merah sangat besar: "Podcast".
- Stempel merah kecil: "Taiwanese Food Stories".
- Tujuh kartu episode bergambar dalam satu baris, dengan panah "<" dan ">" di tepinya:
  - "FESTIVAL FOODS OF TAIWAN (PART II)" / "ft. 林曉帆" / "和神明吃飯的日子（下）普渡與歲末祭儀" — "EP07" (ditandai garis vertikal merah).
  - "FESTIVAL FOODS OF TAIWAN (PART I)" / "ft. 林曉帆" / "和神明吃飯的日子（上）年夜飯到媽祖遶境" — "EP06".
  - "FOOD AND THE RITUALS OF LIFE" / "ft. 周遠山" / "食物如何陪我們走過一生？紅蛋、發糕與人生禮俗" — "EP05".
  - "CULTIVATING TASTE IN TAIWAN" / "ft. 許明哲Leo" / "我們能為「台灣味」辦一所學校嗎？" — "EP04".
  - "WHO SHAPES OUR TASTE" / "ft. 蔡文昊 & 李若晴" / "美味誰來說？美食評論的多元樣貌" — "EP03".
  - "EATING AS A DAILY CHOICE" / "ft. 方靜宜" / "入口之前被我們忽略的事：日常飲食的感官練習" — "EP02".
  - "THE MAKING OF TAIWANESE TASTE" / "ft. 何振宇" / "台味餐桌吃什麼？台灣味的前世今生" — "EP01".

### 6.3 Featured Content (Pickup)

- Heading merah sangat besar: "Pickup", dengan stempel merah kecil: "Featured Content".
- Grid 10 item, masing-masing foto makanan miring + judul panjang + label "FLAVOR ATLAS 風味索引":
  1. "Peanut Brittle: From hard and crunchy to crumbly or melt-in-your-mouth, which style do you prefer?"
  2. "Mooncakes: Savory, Sweet, and Flaky! From Mung Bean Pastries to Egg Yolk Pastries, How Did Taiwanese Mooncakes Become What They Are Today?"
  3. "Traditional Indigenous Grain Wines: It's Not About Getting Drunk. This Tipsy Experience is a Medium for Communicating with Spirits and a Testament to the Mountain Wisdom of the Taiwanese People"
  4. "What Does Grass Jelly Actually Taste Like?"
  5. "Niu Li: The Little Cake That Became Taiwan's "Macaron""
  6. "Milk Crumble Buns and the Afterlife of American Aid"
  7. "Sachima: From Palace Pastry to Convenience-Store Staple"
  8. "Egg Rolls: From a Hong Kong Treat to a Taiwanese Lunar New Year Tradition"
  9. "The Scallion Bun: A Taiwanese Classic Finds New Life"
  10. "Red Bean Bun: From Colonial-Era Introduction to Postwar Reinvention—and an Uncertain Future"

### 6.4 Footer

- Navigasi kata raksasa huruf hitam dengan garis horizontal merah: "ABOUT", "PODCAST", "FLAVOR ATLAS", "PROGRAMME", "SUPPORT".
- Wordmark outline merah raksasa: "SyncHarbor 84".
- Baris paling bawah: "© SyncHarbor 84 台灣/風味學" (kiri), "support" (tengah), "Instagram" / "facebook" (kanan).

## 7. Teks Verbatim

Semua teks di bawah ini verbatim dari screenshot (bukan page data):

- Header: "≡ menu" / "台灣/風味學" / "search" / "中文" / "English".
- "SyncHarbor 84" (stempel hero).
- About: "About Us" / "SyncHarbor 84 is an independent food culture platform rooted at the table. / Born from a community engaged in Taiwan's food culture, we explore / its rich flavors and build a shared language through research, / conversations, and storytelling." / "More about SyncHarbor 84".
- Podcast: "Podcast" / "Taiwanese Food Stories" / "FESTIVAL FOODS OF TAIWAN (PART II)" / "ft. 林曉帆" / "和神明吃飯的日子（下）普渡與歲末祭儀" / "FESTIVAL FOODS OF TAIWAN (PART I)" / "ft. 林曉帆" / "和神明吃飯的日子（上）年夜飯到媽祖遶境" / "FOOD AND THE RITUALS OF LIFE" / "ft. 周遠山" / "食物如何陪我們走過一生？紅蛋、發糕與人生禮俗" / "CULTIVATING TASTE IN TAIWAN" / "ft. 許明哲Leo" / "我們能為「台灣味」辦一所學校嗎？" / "WHO SHAPES OUR TASTE" / "ft. 蔡文昊 & 李若晴" / "美味誰來說？美食評論的多元樣貌" / "EATING AS A DAILY CHOICE" / "ft. 方靜宜" / "入口之前被我們忽略的事：日常飲食的感官練習" / "THE MAKING OF TAIWANESE TASTE" / "ft. 何振宇" / "台味餐桌吃什麼？台灣味的前世今生" / "EP07" / "EP06" / "EP05" / "EP04" / "EP03" / "EP02" / "EP01" / "<" / ">".
- Featured Content: "Pickup" / "Featured Content" / "Peanut Brittle: From hard and crunchy to crumbly or melt-in-your-mouth, which style do you prefer?" / "Mooncakes: Savory, Sweet, and Flaky! From Mung Bean Pastries to Egg Yolk Pastries, How Did Taiwanese Mooncakes Become What They Are Today?" / "Traditional Indigenous Grain Wines: It's Not About Getting Drunk. This Tipsy Experience is a Medium for Communicating with Spirits and a Testament to the Mountain Wisdom of the Taiwanese People" / "What Does Grass Jelly Actually Taste Like?" / "Niu Li: The Little Cake That Became Taiwan's "Macaron"" / "Milk Crumble Buns and the Afterlife of American Aid" / "Sachima: From Palace Pastry to Convenience-Store Staple" / "Egg Rolls: From a Hong Kong Treat to a Taiwanese Lunar New Year Tradition" / "The Scallion Bun: A Taiwanese Classic Finds New Life" / "Red Bean Bun: From Colonial-Era Introduction to Postwar Reinvention—and an Uncertain Future" / "FLAVOR ATLAS 風味索引" (pada setiap item).
- Footer: "ABOUT" / "PODCAST" / "FLAVOR ATLAS" / "PROGRAMME" / "SUPPORT" / "SyncHarbor 84" / "© SyncHarbor 84 台灣/風味學" / "support" / "Instagram" / "facebook".
- Halaman kedua About: "SyncHarbor 84 is an independent food culture platform based in Taiwan. Our work begins at the table." / "SyncHarbor 84 grew out of a group of people who have spent years working in food-producing communities, markets, kitchens, and research settings. We have seen the richness and variety of Taiwan's flavors, and how seldom they are explored with the time and care they deserve." / "Through research, conversation, and audio storytelling, we are building a shared language for understanding the flavors of Taiwan—and introducing a wider audience to the people and places behind them." / "Crispy" / "Crunchy" / "Tender" (sebagian terlihat di bawah).

## 8. Animasi & Interaksi

- Slideshow hero berubah antar screenshot (bawang → mie → bawang lagi, loop) tanpa klik — slideshow otomatis.
- Header sticky dan garis diagonal merah tetap mengikuti posisi saat scroll.
- Hover "English" berubah warna dari abu pucat menjadi merah — instant swap.

### 8A. Tabel per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Waktu, tanpa klik | Foto hero (slideshow) | Slide berganti: bawang → mie → bawang lagi, loop; fade + crossFade | Terverifikasi | Slide berganti tiap 4,2 detik; transisi fade 0,9 detik | FILL TERPETAKAN dari terminal: autoplay delay 4200 ms, speed 900, efek fade + crossFade, loop, 5 slide (hero-1…hero-5); batas teramati ~15 detik di observasi diganti nilai terukur 4,2 detik |
| 2 | Scroll | Header dan garis diagonal merah | Sticky; header tetap di atas, garis diagonal mengikuti | BELUM | tidak tercatat | Sticky, bukan animasi berwaktu |
| 3 | Hover, 2× | "English" (dan "中文") | Warna abu pucat berubah menjadi merah | BELUM | tidak tercatat | Instant swap, tanpa gerak |

Terverifikasi: 1 animasi. BELUM: 2 animasi.

## 9. Halaman Kedua

- About — https://syncharbor84.example — dibuka dari "More about SyncHarbor 84".
- Terlihat di screenshot hanya bagian atas (halaman kedua tidak di-scroll): header "menu" / "台灣/風味學" (merah) / "search" / "中文" / "English"; garis diagonal merah tipis, lalu garis loop abu pudar; teks "SyncHarbor 84 is an independent food culture platform based in Taiwan. Our work begins at the table." / "SyncHarbor 84 grew out of a group of people who have spent years working in food-producing communities, markets, kitchens, and research settings. We have seen the richness and variety of Taiwan's flavors, and how seldom they are explored with the time and care they deserve." / "Through research, conversation, and audio storytelling, we are building a shared language for understanding the flavors of Taiwan—and introducing a wider audience to the people and places behind them."; di bawah, stempel merah "Crispy", "Crunchy", "Tender" (sebagian terlihat).
- Reload akhir: identik.
- Halaman kedua ini dibangun di build sebagai view kedua di file index.html yang sama (klik "More about SyncHarbor 84" membuka view kedua; kembali ke homepage dari view kedua). Hanya bagian atas yang dibangun, sesuai yang teramati; stempel "Crispy", "Crunchy", "Tender" dibangun di bawah view sebagai stempel yang sebagian terlihat.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Perbedaan & Catatan

- Slideshow hero (§8A baris 1, Terverifikasi): dibangun di build sebagai slideshow JS ASLI — slide berganti tiap 4,2 detik dengan transisi fade 0,9 detik (nilai TERPETAKAN dari terminal). Build memakai kedua foto yang teramati (bawang dalam kantong jaring merah → mie dalam nampan logam → bawang lagi, loop); terminal mencatat 5 slide (hero-1…hero-5), tetapi 3 slide lainnya tidak teramati di screenshot sehingga tidak dibangun — tidak dikarang. Tidak ada stand-in durasi di situs ini.
- Sticky header dan garis diagonal (§8A baris 2, BELUM): dibangun sebagai header sticky dan garis diagonal merah tipis statis di section About; bukan animasi berwaktu.
- Hover (§8A baris 3, BELUM): dibangun sebagai instant swap tanpa durasi transisi — "English" berubah dari abu pucat menjadi merah saat hover; hover "menu" dan "search" tanpa perubahan.
- Carousel Podcast (§6.2): dibangun sebagai baris carousel 7 kartu episode EP01–EP07 dengan subtitle Mandarin verbatim dan panah "<" / ">" di tepi; carousel ini BUKAN autoplay (terminal: drag animasi JS, tanpa interval) — di build berupa baris yang bisa di-scroll horizontal.
- Grid Featured Content (§6.3): dibangun 10 item dengan judul panjang verbatim dan label "FLAVOR ATLAS 風味索引" di setiap item.
- Item overlay menu (§4): hanya terlihat di footer, bukan di header collapsed — build menampilkan nav footer apa adanya; overlay menu tidak dibangun.
- Stempel merah "Crispy", "Crunchy", "Tender" (§9): sebagian terlihat di bawah halaman About — dibangun di bawah view About sebagai stempel yang sebagian terlihat.
- Halaman kedua About (§9): hanya bagian atas yang dibangun (tidak di-scroll di observasi); bagian bawah halaman tidak dibangun.
- Tidak ada stand-in durasi di situs ini.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Cookie & Data

- Tidak ada cookie banner atau modal yang terlihat di situs ini pada tampilan mana pun.
- Tidak ada teks cookie yang dikutip.
- Tidak ada data lain yang dikutip dari page data sebagai copy teramati.
