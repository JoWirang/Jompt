# Prompt Replika 1:1 — AIR Studios — https://echoshift.example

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

# Spesifikasi Replika 1:1 — AIR Studios — https://echoshift.example

Gabungan No. 365 (DPS batch 33, Godly). Diobservasi live 27 Nov 2026. Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada tautan menu, satu halaman kedua dibuka (History). Tidak ada form yang diisi, tidak ada login, tidak ada tombol like/aksi yang diklik, tidak ada tombol cookie yang dipakai.

## 1. Identitas

- Nama situs: EchoShift
- URL: https://echoshift.example
- Jenis: situs musik (studio rekaman), satu homepage + halaman History.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; ada banner cookie di bagian bawah viewport pertama (dibiarkan utuh, teksnya hanya di bagian 12).

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Seluruh latar terus-menerus berubah warna — terlihat sebagai cokelat gelap, lalu merah terang, lalu merah muda pucat/salmon, lalu hijau zaitun gelap, lalu hijau limau di tampilan-tampilan berurutan.
- Spirograph berwarna kuning-hijau limau di atas latar cokelat, lalu kuning-hijau di atas merah, lalu wireframe merah gelap/hitam di atas hijau limau.
- Teks menu dan footer berwarna gelap/hitam di atas latar yang berubah, berubah menjadi putih saat di-hover.
- Huruf sans-serif polos di seluruh situs, besar untuk menu.
- Nama font persis dan token warna terukur dari inspeksi terminal ada di section INSPEKSI TERMINAL pada prompt.md (bukan dari pengamatan browser).

## 3. Header dan navigasi

- Kiri atas wordmark "AIR", kanan atas ikon spirograph kecil berbentuk lingkaran.
- Delapan tautan menu di tengah, di atas grafik spirograph: "STUDIOS", "ENGINEERS", "MASTERING", "COMPOSERS", "PROJECTS", "HISTORY", "SCHOLARSHIP", "CONTACT".
- Menu diulang di footer; tautan sosial "Instagram", "Twitter", "Facebook"; tautan legal "Terms and Conditions", "Privacy Policy", "Terms of Use", "Cookie Policy".
- Tombol cookie "Ok" dan "Privacy policy" (tidak dipakai).

## 4. Hero

- Grafik spirograph wireframe besar yang berputar/mengubah bentuk, dengan daftar menu di atasnya.
- Homepage pada dasarnya satu layar plus footer; tidak ada bagian konten tengah di homepage.

## 5. Isi homepage

- Wordmark "AIR" kiri atas; ikon spirograph kecil kanan atas.
- Menu: "STUDIOS" / "ENGINEERS" / "MASTERING" / "COMPOSERS" / "PROJECTS" / "HISTORY" / "SCHOLARSHIP" / "CONTACT".
- Spirograph wireframe besar di tengah yang berputar/mengubah bentuk terus-menerus.
- Seluruh latar halaman bersiklus melalui warna-warna: cokelat gelap → merah terang → merah muda pucat/salmon → hijau zaitun gelap → hijau limau.
- Menggulir ke bawah langsung memperlihatkan footer di bawah hero.

## 6. Footer

Teks footer, verbatim: "AIR" / "—" / "Associated" / "Independent" / "Recording" / "—" / "Lyndhurst Hall" / "Lyndhurst Road" / "Hampstead" / "London NW3 5NG" / "—" / "hello@echoshift.example" / "+44 (0)20 7794 0660" / "—" / "Instagram" / "Twitter" / "Facebook" / menu diulang ("STUDIOS", "ENGINEERS", "MASTERING", "COMPOSERS", "PROJECTS", "HISTORY", "SCHOLARSHIP", "CONTACT") / "Terms and Conditions" / "Privacy Policy" / "Terms of Use" / "Cookie Policy" / "AIR Studios (Lyndhurst) Ltd" / "Registered Office: Albany House" / "Claremont Lane, Esher" / "Surrey KT10 9FQ" / "Registered in England and Wales" / "No. 2534012." / "VAT No GB311795995" / "Copyright © 2019 AIR Studios" / "(Lyndhurst) Ltd".

## 7. Halaman kedua — History (https://echoshift.example)

Dibuka dengan mengklik "HISTORY". Teks yang terlihat, verbatim:

Header "AIR" / "HISTORY" / "Sir George Martin" / "Legendary producer of The Beatles, Oscar-nominated composer and founder of AIR Studios, Sir George Martin was one of the music industry's most versatile and imaginative talents. He produced a record-breaking 30 number one singles in the UK, and was recognised by the industry with five Grammys and two Ivor Novello Awards." / "George entered the music business in 1950, and five years later became head of the Parlophone label at EMI. His early career was built on recording comedy with artists including Peter Sellers, Dudley Moore and Flanders & Swann. In 1962 he signed The Beatles to EMI and went on to produce every record they made until the band parted ways in 1970. He also produced a host of other artists in the 1960s and 1970s, Cilla Black, Gerry and the Pacemakers, Matt Monro, Elton John, Jeff Beck, John Williams, Cheap Trick and Ultravox." / "With three other leading record producers, Ron Richards, John Burgess and Peter Sullivan, he established Associated Independent Recordings and opened AIR Studios in central London in 1970. Its sister studio, AIR Montserrat, was opened in 1979, and for ten years hosted many of the biggest names in rock and pop. Soon after AIR Montserrat was hit by a hurricane and closed, Sir George found an empty church in Hampstead, north London, and created AIR Studios Lyndhurst." / "Sir George received his knighthood in 1996, in recognition of his services to the music industry and popular culture. He died at on 8 March 2016, at the age of 90. We are all very proud of his heritage and to continue his vision." [sic — "He died at on 8 March 2016" persis seperti yang ditampilkan] / "1965 Associated Independent Recordings" / "Photo Credit: Abbey Road" / "The story of AIR begins long before we made our home in a congregational church in north London." / "In August 1965, George Martin was helping the Beatles conquer the world. Help! had just knocked the Byrds' Mr Tambourine Man off the top of the UK singles chart. For the next 12 months Help!, followed by Rubber Soul and Revolver, would do battle with The Sound of Music soundtrack for the number one album spot (briefly assisted by the Rolling Stones' Aftermath). Despite the vast sales chalked up by the Beatles' records worldwide, Martin, their producer, was seeing none of the financial rewards, just a weekly salary from Parlophone. What he did next changed the record industry forever." / "George Martin assembled a supergroup of record producers for some of the UK's top acts – Ron Richards, John Burgess, Peter Sullivan and himself – to form Associated Independent Recordings, or AIR. They proposed a new arrangement where AIR would fund the production of new releases, relieving record labels of the cost, and in return take a royalty on sales." / "The new freelance producer set-up was a hit. From offices in Park Street, Mayfair, they continued to record the day's top artists at Abbey Road, Decca and other studios. Within two or three years they were making enough money to take on staff – young engineers like Chris Thomas, whose baptism of fire was The Beatles' White Album. They were able to bank enough of AIR's profits to build their own production facility." / "1970 AIR Studios, Oxford Circus" / "Previous" / "Next" / "Not far from Park Street, on the fourth floor of the Peter Robinson department store at Oxford Circus, was an old banqueting hall that George Martin decided could accommodate two spacious studios. The new facility would be a studio 'built by producers for producers'." / "AIR Studios eventually opened in October 1970 with a star-studded two-day party fuelled by 450 bottles of Bollinger champagne. The first session, overseen by Chris Thomas and John Punter, was for the Average White Band's third album. Studio rates were £35 per hour. AIR quickly gained a reputation as an academy for the very best young engineers, and became a byword for the latest studio technology, pioneering 24-track recording, multi-track tie-lines between studios and 48-track mixing." / "The larger Studio One had a live sound that was great for orchestral work, while the drier sound of Studio Two made it popular with bands. But the big drum sound that bands got in Studio One meant that it was booked out for months in advance, and film people couldn't get in. Two more studios were added to meet demand." / "Classic albums recorded or engineered at AIR in its first decade include Meddle by Pink Floyd, Queen's Sheer Heart Attack, Roxy Music's For Your Pleasure (and their three following albums), Paul McCartney's soundtrack to Live and Let Die, the Sex Pistols' Never Mind the Bollocks, Wuthering Heights by Kate Bush, and The Pretenders' eponymous debut album. T Rex, Genesis, Supertramp, ELO and a host of other big names all worked on new releases at Oxford Circus." / "The facility eventually closed in 1991, when its 22-year lease ran out. Its time had come, not least because it had become difficult for major artists to come and go without being recognised by the shoppers on Oxford Street." / "1979 AIR Montserrat" / "AIR's studio facility on Montserrat, a tiny British Overseas Territory in the eastern Caribbean, has passed into rock folklore. In 1977 George Martin fell in love with the island and decided to build the ultimate, get-away-from-it-all recording studio. Opened in 1979, AIR Studios Montserrat offered all of the technical facilities of its London counterpart, but with the advantages of an exotic location." / "For more than a decade, AIR Montserrat played host to recording sessions by a who's who of rock and pop. More than 70 albums were recorded there in ten years, including Hot Hot Hot by Arrow, Dire Straits' Brothers In Arms, Ghost in the Machine and Synchronicity by The Police, Elton John's Too Low for Zero and Steel Wheels by the Rolling Stones. Duran Duran, Ultravox, Lou Reed, Black Sabbath and Eric Clapton all passed through the idyllic Montserrat studio." / "Then, in 1989, disaster struck when Hurricane Hugo hit the island, destroying 90% of its structures. The building and its equipment were irreparably damaged, and, perhaps aware that record labels wanted their stars closer to home, George Martin called it a day. His love for Montserrat never faded and in the wake of a later devastating volcanic eruption his fundraising efforts went a long way towards putting the island back on its feet." / "1992 AIR Studios Lyndhurst" / "Previous" / "Next" / "It was a bold move for George Martin to make the beautiful Lyndhurst Hall in Hampstead, north London the site of his next studio. Originally a church and missionary school, Lyndhurst Hall was designed in the Romanesque style by the great Victorian architect Alfred Waterhouse (designer of the Natural History Museum) in 1884." / "Built for congregational singing, the hexagonal hall has extraordinary acoustic qualities, which George Martin quickly recognised. A multi-million pound conversion of the church into a state-of-the-art studio facility was undertaken. George Martin opened AIR Studios Lyndhurst in December 1992 with a gala performance of Under Milk Wood in the presence of HRH The Prince of Wales." / "One of only a handful of studios in the world with full orchestral recording capabilities, AIR Studios Lyndhurst has delivered the Oscar-winning scores for Atonement and Grand Budapest Hotel and countless other film and TV productions, including Love Actually, Harry Potter and the Philosopher's Stone, Darkest Hour, Wonder Woman, Interstellar, Casino Royale, Doctor Who, Sherlock and Black Mirror." / "The co-owners Chrysalis & Pioneer sold the studio to Strongroom's Richard Boote in 2006. Richard sold the business in 2018. The new owner is committed to take AIR into a new era and ensure that it continues to rank among the world's finest recording studios." / "Social Media" / "Enter the magical world of Lumbria. When a powerfu" [terpotong seperti yang ditampilkan] / "🎅 Code name: 'Red One.' When Santa Claus is kidnap" [terpotong seperti yang ditampilkan] / "After the Harvest. David Gray (@echoshift) has ret" [terpotong seperti yang ditampilkan] / "The Mirror and the Light. The acclaimed Tudor dram" [terpotong seperti yang ditampilkan] / "Thrilling to conduct. 🪄 In The Hall with @echoshift" [terpotong seperti yang ditampilkan] / "From the polar wilderness of Siberia to the coral" [terpotong seperti yang ditampilkan] / "Load More…" / "Follow on Instagram" / footer sama seperti di homepage, dengan "Copyright © 2019 AIR Studios (Lyndhurst) Ltd". Halaman ini menampilkan foto hitam-putih Sir George Martin di piano di bawah judul "Sir George Martin", dan tombol "Previous"/"Next" untuk bagian-bagian era (tidak diklik).

Animasi di halaman ini: siklus warna latar otomatis berlanjut di halaman ini (headernya berwarna merah saat ditangkap); tidak ada gerakan scroll, fade, atau slide yang teramati di halaman History itu sendiri. Durasi: tidak tercatat.

## 8. Animasi

- Otomatis, terus-menerus: spirograph wireframe besar berputar/mengubah bentuk — pola durinya berada pada orientasi dan bentuk yang berbeda di setiap tangkapan layar berurutan (cincin padat di atas, lalu duri-duri panjang, lalu cincin lebar, lalu hanya busur putus-putus samar yang terlihat saat berputar menjauh). Terverifikasi, durasi tidak tercatat.
- Otomatis, terus-menerus: seluruh latar halaman bersiklus melalui warna-warna — cokelat gelap → merah terang → merah muda pucat/salmon → hijau zaitun gelap → hijau limau selama sekitar satu menit pengamatan; header halaman History juga berwarna merah saat ditangkap, menunjukkan siklus berlanjut di halaman kedua. Tidak ada waktu fade/slide yang bisa diukur dari tangkapan layar diam, jadi kedua durasi tidak tercatat (tidak ada periode siklus yang dinyatakan — tidak terukur). Terverifikasi, durasi tidak tercatat.
- Hover, diulang dua kali pada "STUDIOS" dan "HISTORY": tautan yang di-hover berubah menjadi putih — perubahan warna instan tanpa gerakan, bukan animasi.
- Scroll: footer sekadar tergulir masuk ke pandangan; tidak ada gerakan yang dipicu guliran yang teramati. Tidak ada hal lain yang bergerak.
- Perubahan keadaan instan (tidak dihitung): tautan menu berubah putih saat di-hover.
- Nilai CSS `transition:opacity 0.5s ease` dan animasi loading `stretch 1s` hanya ada di section INSPEKSI TERMINAL pada prompt.md — keduanya bukan milik animasi spirograph atau siklus warna latar, jadi tidak dipetakan ke baris §8A mana pun.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Spirograph wireframe besar berputar/mengubah bentuk terus-menerus | Otomatis, hero homepage | Terverifikasi | tidak tercatat |
| 2 | Seluruh latar halaman bersiklus melalui warna-warna (cokelat gelap → merah terang → merah muda pucat/salmon → hijau zaitun gelap → hijau limau) | Otomatis, seluruh halaman | Terverifikasi | tidak tercatat |
| 3 | Hover tautan menu: berubah menjadi putih | Hover, menu homepage ("STUDIOS", "HISTORY") | BELUM TERAMATI (perubahan warna instan tanpa gerakan, bukan animasi) | tidak tercatat |
| 4 | Scroll: footer tergulir masuk ke pandangan | Scroll, homepage | BELUM TERAMATI (tidak ada gerakan yang dipicu guliran yang teramati) | tidak tercatat |

Terdokumentasi: 2 animasi. Belum teramati: 2 animasi.

## 9. Alur

Homepage: wordmark "AIR" + ikon spirograph — menu delapan tautan di atas spirograph yang berputar — latar bersiklus warna — scroll ke footer — klik "HISTORY" (halaman History). Halaman History: intro Sir George Martin — era 1965, 1970, 1979, 1992 (tombol "Previous"/"Next" tidak diklik) — Social Media (caption terpotong) — "Load More…" — "Follow on Instagram" — footer.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Spirograph dan siklus warna latar dibangun sebagai gerakan berkelanjutan yang periodenya tidak tercatat — build memakai siklus berkelanjutan tanpa durasi terukur yang dinyatakan; nilai CSS `transition:opacity 0.5s ease` dan animasi loading `stretch 1s` dari inspeksi terminal BUKAN milik kedua animasi ini dan tidak dipakai untuk keduanya.
- Foto hitam-putih Sir George Martin di piano diganti blok placeholder netral (tanpa aset eksternal, tanpa gambar) — build tidak memakai gambar apa pun.
- Caption media sosial di halaman History terpotong seperti yang ditampilkan — jangan dilengkapi.
- Tombol "Previous"/"Next" untuk bagian-bagian era tidak diklik di sesi observasi — di build keduanya tautan data-dead.
- Tautan menu selain "HISTORY" adalah tautan data-dead di build; hanya "HISTORY" yang menampilkan tampilan halaman History.
- Muat ulang memulihkan posisi guliran ke footer — dicatat seperti teramati, bukan sebagai cacat halaman.
- Tidak ada harga di situs ini.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Banner cookie, verbatim (dibiarkan utuh): "We use cookies to ensure that we give you the best experience on our website. If you continue to use this site we will assume that you are happy with it. Privacy policy" / "Ok" / "Privacy policy". Banner itu ikut tergulir keluar dari pandangan bersama halaman, bukan tetap menempel.
- Nilai CSS (lihat section INSPEKSI TERMINAL pada prompt.md): `transition:opacity 0.5s ease` (tersering di tema), `transition:background-color 0.75s linear`, animasi `stretch 1s ease-out 0s alternate infinite` pada `#loading` (layar loading). Tidak ada satu pun dari nilai ini yang jelas milik spirograph atau siklus warna latar — browser tidak melihat layar loading, jadi nilai itu tidak direplika sebagai animasi di build.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://echoshift.example — dicek terminal 27 Nov 2026 ~20:20 Makkah, homepage 64.513 byte (HTTP 200), CSS tema 4 file, 250.134 karakter (di luar CSS plugin yang tidak dianalisis).
  - `wp-content/themes/air_studios/theme/css/style.css` (65.890 byte — CSS tema situs, yang dipakai untuk nilai di bawah).
  - `wp-content/themes/air_studios/theme/css/bootstrap.css` (181.243 byte — Bootstrap library; nilainya library default, bukan khas situs).
  - `wp-content/themes/air_studios/theme/css/blocks.css` (2.160 byte) dan `spiro.css` (837 byte).
  - `use.typekit.net/otg0ssm.css` (1.259 byte — Adobe Fonts).
  - Catatan: homepage me-link ~20 file CSS plugin (WooCommerce, Instagram Feed, Contact Form 7, dsb.) — tidak didownload/dianalisis karena bukan CSS tema; hanya file tema + Typekit yang dibedah.
- Font: **akzidenz-grotesk** (Adobe Fonts/Typekit, `font-family:"akzidenz-grotesk",sans-serif`) — satu-satunya font tema. Fallback Bootstrap: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; mono SFMono-Regular, Menlo, Monaco, Consolas.
- Warna token (tema `style.css`): `#1A1B1B` (36× — hitam arang utama), `#000` (28×), `#fff` (24×), aksen **`#ff2c34`** (20× — merah), **`#00ff34`** (12× — hijau terang), `#ffc8ca`, `#c7ff64` / `#c8ff65` (hijau limau), `#454731`, `#8f7f68`, `#ff546e`. (Bootstrap menambah `#007bff`, `#dc3545`, `#28a745`, `#ffc107`, `#17a2b8`, `#343a40`, `#f8f9fa`, `#212529`, `#dee2e6` — library default.)
- Durasi & easing (tema `style.css`; Bootstrap dicatat terpisah):
  - `transition:opacity 0.5s ease` (9× — 500 ms, tersering di tema), `transition:opacity 0.5s` (3×), `transition:0.3s` (3× — 300 ms), `transition:background-color 0.75s linear` (3× — 750 ms), `transition:120ms transform ease-in-out` (1×), `transition:all .25s linear` (1× — 250 ms), `transition:color 0.15s ease-in-out, background-color 0.15s ease-in-out, border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out` (150 ms, gaya Bootstrap yang dipakai tema).
  - Animasi tema: `animation:stretch 1s ease-out 0s alternate infinite` pada `#loading` (layar loading, 1 detik). Keyframes tema: **stretch** saja. (Keyframes `fadeIn` hanya ada di gabungan karena Bootstrap; bukan animasi tema.)
  - Easing tema: `ease-in-out` dominan di gabungan (144×, mayoritas Bootstrap), `ease` 18×, `ease-out` 8×. `prefers-reduced-motion: reduce` ada (14 aturan, mayoritas Bootstrap).
  - `transition-duration` eksplisit di gabungan: `0.75s` (3×), `10s` (3× — transisi carousel Bootstrap), `0.5s` (3×).
- Radius: tema `style.css` — **`border-radius:0`** (13× + 1× `0 !important` + 1× `0px`) — situs ini sengaja tanpa radius (sudut tajam).
- Ukuran teks (tema `style.css`): tersering **1.5rem** (10×), 1.125rem (7×), 2rem (4×), 2.25rem (4×), 1.25rem (4×), 0.875rem (4×), 20px (3×), 12px (2×), 1.875rem, 1.625rem, 1.313rem, 35px (1×). `h1`: **1.5rem** (default maupun `@media (max-width:768px)` — sama).
- Layout & mobile (tema): breakpoint **768px** (19×), **992px** (7×), lalu max-width 575px / 767px / 768px, `min-aspect-ratio:16/9` / `max-aspect-ratio:16/9` (video splash), print. Bootstrap menambah 576px dan 1200px. Container: class `container` / `container-fluid` (Bootstrap); max-width eksplisit tema: 267px, 322px, 450px (elemen spesifik, bukan container halaman).
- H1/container/grid: **tidak ada `<h1>`/`<h2>` di HTML mentah** (judul halaman "AIR Studios - Recording, mixing, mastering and representation" hanya ada di `<title>`). Inline `style="...transition..."`: 0. Tidak ada class `max-w-[...]` / `grid-cols-*`.
- Yang BELUM TERAMATI: H1 tidak ada di HTML mentah (kemungkinan judul di-render sebagai elemen non-heading); nilai Bootstrap adalah default library, bukan nilai khas situs — hanya nilai `style.css` tema yang dipakai sebagai nilai situs.
- Pemetaan ke §8A: TIDAK ADA nilai di atas yang jelas milik spirograph yang berputar/mengubah bentuk atau siklus warna latar — `transition:opacity 0.5s ease` dan animasi loading `stretch 1s` bukan milik kedua animasi itu dan tidak dipakai untuk keduanya. Kedua durasi §8A yang Terverifikasi tetap "tidak tercatat".

---

## GENERATION PROMPT

Bangun replika 1:1 situs AIR Studios sebagai satu file `index.html` mandiri (CSS/JS inline, tanpa aset eksternal, tanpa gambar/video/audio) dari spesifikasi di atas. Tampilkan homepage desktop (wordmark "AIR" kiri atas, ikon spirograph kecil kanan atas, menu delapan tautan "STUDIOS" / "ENGINEERS" / "MASTERING" / "COMPOSERS" / "PROJECTS" / "HISTORY" / "SCHOLARSHIP" / "CONTACT" di atas grafik spirograph wireframe besar di tengah, footer lengkap di bawah hero) dan halaman kedua History sebagai view terpisah dalam file yang sama (klik "HISTORY" menampilkannya; semua teks verbatim termasuk "He died at on 8 March 2016" dan caption media sosial yang terpotong). Spirograph dibangun sebagai grafis wireframe (canvas/JS) yang berputar/mengubah bentuk terus-menerus, dan latar halaman bersiklus warna terus-menerus (cokelat gelap → merah terang → merah muda pucat/salmon → hijau zaitun gelap → hijau limau) — keduanya siklus berkelanjutan yang periodenya tidak tercatat; JANGAN pakai nilai CSS opacity .5s atau loading stretch 1s untuk keduanya. Hover tautan menu berubah putih secara instan (tanpa transisi). Semua teks verbatim dari spesifikasi, huruf kapital ditulis persis huruf besar (jangan pakai CSS text-transform). Foto Sir George Martin diganti blok placeholder netral. Jangan replika banner cookie. Jangan tambah elemen yang tidak ada di spesifikasi. Warna memakai nama warna CSS deskriptif (bukan kode hex); font memakai keluarga generik sans-serif.
