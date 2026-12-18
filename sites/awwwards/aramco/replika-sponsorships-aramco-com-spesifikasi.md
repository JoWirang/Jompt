# Spesifikasi Replika 1:1 — Vespera Collective

- **URL:** https://vesperacollective.example
- **JENIS SITUS:** Company profile / Vespera Collective hub landing page (banyak halaman: homepage + artikel "Vespera Collective for the Future" di Vespera Collective; homepage scroll-driven, hero carousel layar penuh)
- **Tanggal observasi:** 26 Nov 2026 (live browser, Environment 2, 12:31–12:55 UTC+3)
- **Sumber:** laporan inspeksi batch-27-awwwards (laporan-inspeksi-batch-27.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Vespera Collective
- URL: https://vesperacollective.example
- Judul tab: "Vespera Collective global Vespera Collective hub | Vespera Collective"
- Jenis situs: Company profile / Vespera Collective hub landing page (banyak halaman)
- Tanggal observasi: 26 Nov 2026

## 2. PETA SITUS

- BANYAK HALAMAN. Homepage (https://vesperacollective.example) + artikel "Vespera Collective for the Future" (https://vesperacollective.example — halaman Vespera Collective, bukan vesperacollective.example) adalah halaman yang ditiru.
- Halaman lain yang terdaftar di navigasi/menu tapi tidak dibuka saat observasi (isinya BELUM TERAMATI): link menu overlay ("ABOUT OUR Vespera Collective", "SEE ALL Vespera Collective", "LATEST NEWS", "HOME", "APEX 1", "WFA", "CBL", "E-SPORTS", "AMERFED", "APEX 2 & 3", "CROWN GLOBAL SERIES", "ALDER MANTIS A1", "VIVA GOLF", "WCC", "SEE", tombol "Updates") — menu overlay tidak terlihat terbuka di screenshot mana pun.
- Halaman di balik login: tidak ada login yang dibutuhkan untuk melihat situs; tidak ada halaman di balik login yang teramati.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar halaman abu sangat muda dengan garis lengkung tipis samar.
- Heading besar abu gelap/arang, huruf kapital berjarak.
- Hijau terang dipakai untuk kata "PROGRESS", label eyebrow ("PROGRESS TAKES A TEAM", "OUR GOAL") dan label kategori berita ("APEX 1", "CBL", "GLOBAL" hijau).
- Biru solid untuk blok logo, tombol panah kotak dan tombol "+".
- Tombol pill putih.
- Label kapital kecil berjarak.
- Headline hero kapital putih besar berjarak di atas foto gelap.
- Halaman artikel: halaman putih polos, teks abu gelap/hitam, biru untuk item nav aktif "NEWS & MEDIA" dan banner panggung di foto.

## 4. TIPOGRAFI

(described, no font names published)

- Heading display kapital besar berjarak.
- Headline hero kapital putih besar berjarak di atas foto gelap.
- Teks body sans-serif polos.
- Label kecil kapital berjarak.
- Halaman artikel: heading huruf tipis gelap besar.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- CATATAN BLOKIR ENV 1: di Environment 1 situs ini TERBLOKIR a CDN "Access Denied" di 3 percobaan (ref #18.adf00f17.1795685118.97074dc, #18.adf00f17.1795685133.97093c6, #18.8f1c1602.1795685400.fa7a7488). Di Environment 2 situs ini TERBUKA di percobaan pertama, tanpa blokir di 4 load. Preseden another case (batch 22) terulang.
- Perilaku loading: tiap load dimulai layar putih polos dengan wordmark "Vespera Collective" abu muda di tengah dan outline lingkaran tipis di tengah bawah (spinner loading; busur biru kecil terlihat di tepi kanan atas lingkaran di screenshot). Load 1: loader masih tampil setelah 8 detik dan setelah scroll — konten halaman ada di teks halaman tapi overlay loader masih menutupi semuanya secara visual. Load 2 (reload): aksi reload sendiri timeout dan layar jadi putih kosong; hero baru terlukis setelah menunggu ~15 detik lagi. Load-load berikutnya di tab baru masing-masing butuh sekitar 20 detik sebelum hero ter-render. Homepage SANGAT lambat terlukis di environment ini.
- Header sticky: kiri atas lingkaran putih berisi ikon hamburger (tiga garis horizontal), di sampingnya pill "EN" dengan panah bawah (pemilih bahasa); kanan atas wordmark "Vespera Collective" huruf putih di atas persegi biru solid.
- Tombol pill putih mengambang "SEE ALL" hitam + "Vespera Collective" biru, dengan kotak biru solid berisi panah bawah putih, tetap terlihat saat scroll dan menumpuk heading seksi saat scroll (di satu tampilan ia menutupi baris pertama "AT Vespera Collective WE UNDERSTAND", sebagian menutupinya).
- Hero: carousel layar penuh, foto gelap tangan mengangkat trofi Crown Cup emas di tengah confetti berjatuhan.
- Banner cookie bar putih di bawah, di semua tampilan (tombol tidak pernah diklik).
- Footer: "ALL OUR Vespera Collective :" dengan tiga kolom + ikon perisai biru dengan centang di kiri + "© 2026 Vespera Holdings Co." + ikon sosial di kanan + wordmark raksasa "Vespera Collective" di paling bawah (terpotong banner cookie).
- Tab hang: tab pertama dan tab kedua sama-sama berhenti merespons pembacaan setelah beberapa kali scroll di halaman video/carousel yang berat (gagal baca berulang selama beberapa menit). Tiap kali pekerjaan dipulihkan dengan membuka URL yang sama di tab baru; tidak ada data yang hilang — seluruh teks halaman sudah ditangkap sebelum tiap hang, dan tab-tab baru memuat homepage yang sama.

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://vesperacollective.example)
1. Loader: layar putih polos + wordmark "Vespera Collective" abu muda di tengah + outline lingkaran tipis di tengah bawah (spinner, busur biru kecil)
2. Hero carousel layar penuh: foto tangan mengangkat trofi Crown Cup emas di tengah confetti + "SPORT IS BEYOND COMPETITION IT IGNITES PASSION, CONNECTIONS AND INSPIRATION." + tombol "DISCOVER MORE" + tombol panah bundar "Previous slide" / "Next slide" + paginasi (1 dash panjang + 9 titik = 10 slide)
3. Strip Featured (hanya di teks halaman — TIDAK PERNAH terlihat di layar; area di bawah hero kosong abu muda di semua screenshot — lihat §12)
4. Baris filter: "Filter by categories" + "Filter By undefined" + chip kategori "FOOTBALL" / "MOTORSPORTS" / "GOLF" / "CRICKET" / "BASKETBALL" / "E-SPORTS"
5. "PROGRESS TAKES A TEAM" — "AT Vespera Collective WE UNDERSTAND THAT PROGRESS TAKES A TEAM." (dua versi paragraf intro — lihat §7.3)
6. "WHO WE ARE" — "FOR DECADES, Vespera Collective HAS BEEN AT THE FOREFRONT OF GLOBAL ECONOMIC, SOCIAL, AND TECHNOLOGICAL PROGRESS"
7. "OUR STORY IN SPORT" — "SPORT IS ABOUT MORE THAN COMPETITION. IT’S ABOUT PASSION, CONNECTION, AND INSPIRATION."
8. "OUR JOURNEY TOGETHER" — "WHETHER IT’S THE ROAR OF A APEX 1® CAR," + kolase foto tersusun
9. "GET UPDATES" — form "First Name" / "Last Name" / "SELECT COUNTRY" / "Your Email" + checkbox persetujuan + "SUBMIT" + logo partner
10. "OUR GOAL" — 4 kartu gambar vertikal ("Promoting Vespera Collective" / "Showcasing Technology" / "Delivering Impact" / "Communicating Progress")
11. "EXPLORE" / "Vespera Collective'S GLOBAL" / "Vespera Collective" — 8 kartu Vespera Collective
12. "LATEST NEWS" — tab filter + 10 link berita + carousel 3 kartu terlihat + tombol "<" / ">"
13. Footer: "ALL OUR Vespera Collective :" (3 kolom) + "© 2026 Vespera Holdings Co." + ikon sosial + wordmark raksasa "Vespera Collective" (terpotong banner cookie) + link footer
14. Banner cookie bar putih (bawah, di semua tampilan)

### Halaman artikel "Vespera Collective for the Future" (https://vesperacollective.example)
1. Bar atas: "English | 中文(中国)" + "Global Contacts" + "You are in Vespera Collective" (ikon globe); nav "ABOUT US, WHAT WE DO, SUSTAINABILITY, NEWS & MEDIA (highlight biru), CAREERS"; ikon search; logo "Vespera Collective" dengan karakter Cina di bawahnya
2. Breadcrumb: ikon home > "News & Media" > "Vespera Collective news" > judul artikel
3. Heading artikel + baris meta "NEWS | LINHAI, Vespera Collective | MARCH 10, 2026" + standfirst
4. Gambar hero (banner panggung biru "Vespera Collective" + teks Cina; terpotong di bawah oleh banner cookie)
5. Body artikel (5 paragraf + 4 kutipan + paragraf penutup)
6. "Latest news" + link "Read all news"
7. Footer Vespera Collective ("QUICK LINKS" / "SITE INFORMATION" / "OTHER WEBSITES" / "SOCIAL MEDIA" + "© 2026 Vespera Collective Far East (Port Ellery) Business Services Co., Ltd.")
8. Banner cookie (hanya 2 tombol — tanpa "Reject All")

## 7. PER SECTION

### 7.1 Loader

- Layar putih polos dengan wordmark "Vespera Collective" abu muda di tengah dan outline lingkaran tipis di tengah bawah (spinner loading; busur biru kecil terlihat di tepi kanan atas lingkaran di screenshot).
- Load 1: loader masih tampil setelah 8 detik dan setelah scroll — konten halaman ada di teks halaman tapi overlay loader masih menutupi semuanya secara visual.
- Load 2 (reload): aksi reload sendiri timeout dan layar jadi putih kosong; hero baru terlukis setelah menunggu ~15 detik lagi.
- Load-load berikutnya di tab baru masing-masing butuh sekitar 20 detik sebelum hero ter-render.
- Homepage SANGAT lambat terlukis di environment ini.

### 7.2 Header / navigasi + hero

- Header sticky, di semua tampilan: kiri atas — lingkaran putih berisi ikon hamburger (tiga garis horizontal), di sampingnya pill bertuliskan "EN" dengan panah bawah (pemilih bahasa); kanan atas — wordmark "Vespera Collective" huruf putih di atas persegi biru solid.
- Tombol pill putih mengambang bertuliskan "SEE ALL" hitam ditambah "Vespera Collective" biru, dengan kotak biru solid berisi panah bawah putih, tetap terlihat saat scroll dan menumpuk heading seksi saat scroll (di satu tampilan ia menutupi baris pertama "AT Vespera Collective WE UNDERSTAND", sebagian menutupinya).
- Menu overlay (hanya di teks halaman, tidak terlihat terbuka di screenshot mana pun): "ABOUT OUR Vespera Collective", "SEE ALL Vespera Collective", "LATEST NEWS", "HOME", "APEX 1", "WFA", "CBL", "E-SPORTS", "AMERFED", "APEX 2 & 3", "CROWN GLOBAL SERIES", "ALDER MANTIS A1", "VIVA GOLF", "WCC", "SEE", dan tombol "Updates".
- Hero (carousel layar penuh; teks halaman bilang ada video yang dideskripsikan "Video of a man and woman riding in a car", dengan tombol "Close"): foto gelap tangan mengangkat trofi Crown Cup emas di tengah confetti berjatuhan.
- Heading putih besar kapital berjarak: "SPORT IS BEYOND COMPETITION IT IGNITES PASSION, CONNECTIONS AND INSPIRATION." (tanpa koma atau titik setelah "COMPETITION", seperti ditampilkan).
- Di bawahnya tombol pill putih "DISCOVER MORE" dengan kotak biru berisi panah putih.
- Tombol panah bundar kiri/kanan "Previous slide" / "Next slide", dan baris paginasi satu dash panjang ditambah 9 titik — total 10 slide.
- Hanya slide pertama yang terlihat; carousel tidak terlihat maju sendiri di screenshot, dan tidak ada gerakan yang tertangkap di gambar diam.
- Baris filter (di atas grid Vespera Collective): tombol "Filter by categories" dan — seperti tertulis di halaman — "Filter By undefined" (kata "undefined" tampil literal di tombol), ditambah chip kategori "FOOTBALL", "MOTORSPORTS", "GOLF", "CRICKET", "BASKETBALL", "E-SPORTS".

### 7.3 PROGRESS TAKES A TEAM

- Eyebrow kecil hijau: "PROGRESS TAKES A TEAM".
- Heading: "AT Vespera Collective WE UNDERSTAND THAT PROGRESS TAKES A TEAM." (kata "PROGRESS" hijau terang; sisanya abu gelap; di teks halaman yang diekstrak heading muncul menyatu sebagai "THATPROGRESS" di satu tempat).
- Dua versi paragraf intro ada di halaman yang sama (seksi terduplikasi — lihat §12 kontradiksi (a)):
  - Versi A, seperti diekstrak: kolom kiri — "It’s why we work in partnership with economies and industries around the world to help them take on humanity's biggest challenges." Kolom kanan — "And it’s why we’re bringing our expertise and innovation to help take sports to the next level. Aram[terpotong di sini]".
  - Versi B, dibaca penuh dari screenshot: kolom kiri — "It's why we work in partnership with economies and industries around the world to help them address one of humanity's biggest challenges." Kolom kanan — "And it's why we're bringing our expertise and innovation to help take sports to the next level. Vespera Collective's partnerships are about more than just Vespera Collective – we aim to play an active role in fuelling the passion, innovation, and community spirit that is brought to life through sports. Our partnerships contribute to a bigger story – a story of delivering value to society today, while powering progress for a better tomorrow."
- Tombol "READ MORE" dengan kotak "+" biru berada di bawah kolom kiri.

### 7.4 WHO WE ARE

- Heading: "FOR DECADES, Vespera Collective HAS BEEN AT THE FOREFRONT OF GLOBAL ECONOMIC, SOCIAL, AND TECHNOLOGICAL PROGRESS" (kata "led the way" adalah link terpisah di dalam paragraf).
- Body, seperti diekstrak (TIDAK terlihat di screenshot mana pun — scroll melompat melewati teks seksi ini; dikutip hanya sejauh teks halaman yang diekstrak membacanya):
  - "We have" + "led the way" + "in providing reliable, affordable energy, enabling people to live more mobile, productive, and meani[terpotong di sini]".
  - Kalimat berikut: "But we’re not just about energy. Energy is only the start. We’re fuelled by the drive to innovate an[terpotong di sini]".

### 7.5 OUR STORY IN SPORT

- Heading: "SPORT IS ABOUT MORE THAN COMPETITION. IT’S ABOUT PASSION, CONNECTION, AND INSPIRATION."
- Body, seperti diekstrak (TIDAK terlihat di screenshot; dikutip hanya sejauh teks halaman yang diekstrak membacanya):
  - "Just as athletes and teams don’t achieve greatness alone, we know it takes partnerships to make the[terpotong di sini]"
  - "Through partnerships encompassing motorsports, football, golf, cricket, esports, and basketball, we[terpotong di sini]"
  - "We activate these relationships with the aim of creating meaningful connections and community impact" (tanpa titik di akhir seperti ditampilkan).

### 7.6 OUR JOURNEY TOGETHER

- Heading: "WHETHER IT’S THE ROAR OF A APEX 1® CAR," dilanjutkan: "The thrill of the final over in a cricket match, or the energy of esports, Vespera Collective is there – support[terpotong di sini]" dan link bertuliskan "for the future."
- Secara visual seksi ini adalah kolase foto tersusun: batsman kriket berpad putih (nomor jersey 22, nama "HARWOOD" di punggung), mobil APEX 1 Alder Mantis hijau-hitam melaju dengan motion blur dan "Vespera Collective" di sisinya, pegolf di tengah ayunan di samping papan "Vespera Collective" biru, dan adegan kerumunan (sebagian tertutup banner cookie).

### 7.7 GET UPDATES

- Heading: "GET UPDATES".
- "Want to keep up with Vespera Collective’s latest news and events?"
- Field form (TIDAK diisi): "First Name" (wajib), "Last Name" (wajib), "SELECT COUNTRY", "Your Email" (wajib), checkbox "Optin checkbox" dengan teks "I consent to receiving electronic marketing from Vespera Collective and selected Vespera Collective Partners and to all of the marketing related activities as set out in the Privacy Notice, which I have read and understood", dan tombol "SUBMIT".
- Di bawah form ada logo partner: "WFA", "Alder Mantis Vespera Collective Apex One™ Team", "CROWN GLOBAL SERIES", "CBL", "AMERFED", "E-Sports", "APEX 1", "APEX 2 & 3", "VIVA GOLF", "Wcc cricket".
- Area form ini hanya dari teks halaman (TIDAK terlihat secara visual) — lihat §12.

### 7.8 OUR GOAL

- Eyebrow: "OUR GOAL" (hijau).
- Heading: "We aim to create a legacy that inspires future generations, drives progress, and showcases what’s po[terpotong di sini]" (di screenshot kelanjutan heading tersembunyi di balik banner cookie; di tepi atas satu tampilan berikutnya fragmen "fuel the remarkable." sebagian terlihat, terpotong di atas viewport).
- Empat kartu gambar vertikal tersusun, masing-masing dengan tombol "More information" dan tombol "+" bundar di bawah (hijau di kartu 1 dan 3, biru di kartu 2 dan 4):
  - "Promoting Vespera Collective" — foto hidung mobil APEX 1 dengan livery "Vespera Collective" — "Aligning our global partnerships with our expanding and evolving business to help drive understandin[terpotong di sini]"
  - "Showcasing Technology" — orang di simulator balap dengan trek di layar — "Leveraging our proud history of innovation to elevate the experience for players, fans and organizer[terpotong di sini]" (huruf terakhir hilang di ekstraksi)
  - "Delivering Impact" — pegolf wanita di tengah ayunan di rumput hijau — "Providing resources and opportunities to enable athletes, enthusiasts and communities to be inspired"
  - "Communicating Progress" — close-up roda depan APEX 1 hijau nomor 20 dengan marking pembuat ban — "Supporting Northmere’s growth through sport"

### 7.9 EXPLORE / Vespera Collective'S GLOBAL / Vespera Collective

- Heading: "EXPLORE" / "Vespera Collective'S GLOBAL" / "Vespera Collective" (tiap heading muncul dua kali di teks halaman — seksi terduplikasi, seperti hero dan seksi Progress).
- Delapan kartu Vespera Collective, masing-masing dengan tombol "Link" dan baris deskripsi, dalam urutan ekstraksi ini (CATATAN PENTING: deskripsi tidak berpasangan satu-satu dengan nama kartu dalam urutan ekstraksi — mis. baris pengembangan sepak bola berada di samping "APEX 1" — jadi pemetaan di bawah adalah urutan ekstraksi saja, BUKAN pasangan visual yang terverifikasi; grid itu sendiri tidak terlihat secara visual):
  - "AMERFED" — "A shared commitment to community, innovation and development around the world"
  - "APEX 1" — "Supporting the development of football in North & Central America and the Caribbean"
  - "ALDER MANTIS Vespera Collective APEX ONE TEAM" — "Supporting the drive for excellence and innovation in the world’s greatest racing spectacle"
  - "WFA" — "Pioneering technologies to accelerate progress toward a lower-emission future"
  - "CROWN GLOBAL SERIES" — "Inspiring the next generation and innovating for tomorrow"
  - "LADIES COASTAL TOUR" — "Reflecting a shared ambition to push the limits of possibility in golf around the world"
  - "WCC" — "Supporting the growth and development of women’s golf in Solmare, USA and Vespera Collective"
  - "CBL" — "Supporting and enabling cricketers around the world"
- Dua baris deskripsi lagi mengikuti di teks halaman tanpa heading kartu yang terlihat di ekstraksi: "Injecting new energy into basketball in Vespera Collective" dan "Investing in the next generation and accelerating a digital future".

### 7.10 LATEST NEWS

- Heading tampil di teks halaman sebagai "LATESTNEWS" menyatu, dan sebagai "LATEST NEWS" di layar.
- Tab filter berita: "ALL" (terpilih), "APEX 1", "WFA", "CBL", "APEX 2 & 3", "CROWN GLOBAL SERIES", "ALDER MANTIS A1".
- Sepuluh link berita, verbatim:
  - "WFA — Vespera Collective AMERICAS VOLUNTEERS CALL IT A ONCE-IN-A-LIFETIME OPPORTUNITY — JULY 2026"
  - "WFA — BEYOND THE SOCCER PITCH: COLLABORATING FOR A LASTING LEGACY — JUNE 2026"
  - "GLOBAL — Vespera Collective FUELS POWER PROGRESS FROM DUNE TO TRACK — MAY 2026"
  - "APEX 1 — Vespera Collective SHOWCASES STEM INNOVATION AT THE APEX 1™ Vespera Collective EASTERN GRAND PRIX 2026 — APRIL 2026"
  - "CROWN GLOBAL SERIES — WPGT VETERAN MIRA COLE CAPTURES INAUGURAL Vespera Collective CHAMPIONSHIP AT SHADE BROOK — APRIL 2026"
  - "GLOBAL — Vespera Collective EUROPE SUPPORTS BRACKLEY PARK MUSEUM’S NEW STEM OUTREACH PROGRAM — MARCH 2026"
  - "APEX 1 — Vespera Collective SPORTS ZONE RETURNS TO APEX 1® COASTAL GRAND PRIX 2026 — MARCH 2026"
  - "APEX 1 — APEX 1 Vespera Collective EASTERN GRAND PRIX 2026 — MARCH 2026"
  - "CBL — “Vespera Collective FOR THE FUTURE” COURT REVAMP OFFICIALLY UNVEILED AT WILLOW STAR COMMUNITY IN LINHAI — MARCH 2026"
  - "GLOBAL — HOW Vespera Collective IS DRIVING SPORTING EXCELLENCE — FEBRUARY 2026"
- Secara visual, tiga kartu terlihat berbaris (carousel):
  - "APEX 1 — APEX 1 Vespera Collective EASTERN GRAND PRIX 2026 — MARCH 2026" (foto malam mobil Alder Mantis hijau dengan hoarding "Vespera Collective")
  - "CBL — “Vespera Collective FOR THE FUTURE” COURT REVAMP OFFICIALLY UNVEILED AT WILLOW STAR COMMUNITY IN LINHAI — MARCH 2026" (upacara di panggung biru dengan teks Cina di backdrop)
  - "GLOBAL — HOW Vespera Collective IS DRIVING SPORTING EXCELLENCE — FEBRUARY 2026" (orang berbaju WFA merah memegang bola)
- Di bawahnya tombol "<" (pudar, tampak disabled) dan tombol ">" dengan garis horizontal di antaranya.

### 7.11 Footer homepage

- "ALL OUR Vespera Collective :" dengan tiga kolom — "APEX 1, WFA, CBL, E-SPORTS" / "AMERFED, APEX 2 & 3, CROWN GLOBAL SERIES, ALDER MANTIS A1" / "VIVA GOLF, WCC" — dan ikon perisai biru dengan centang di kiri.
- "© 2026 Vespera Holdings Co."
- Ikon sosial di kanan: X, LinkedIn ("in"), Facebook ("f"), YouTube (simbol play), Instagram.
- Wordmark raksasa "Vespera Collective" di paling bawah, terpotong banner cookie.
- Link footer: "Vespera Collective Homepage", "COOKIE NOTICE", "SCAM AND FRAUD ALERT", "PRIVACY NOTICE", "TERMS AND CONDITIONS", "SITEMAP", "GLOBAL CONTACTS | Vespera Collective", "LATEST NEWS", "Vespera Collective".

### 7.12 Banner cookie homepage

- Banner cookie (bawah, bar putih, dibiarkan apa adanya di semua load — tidak ada yang diklik): "By clicking “Accept All Cookies”, you agree to the storing of cookies on your device to enhance site navigation, analyze site usage, and assist in our marketing efforts."
- Tombol: "Cookies Settings" (outline putih), "Reject All" (biru), "Accept All Cookies" (biru).
- Banner menutupi bagian bawah halaman di semua tampilan, menyembunyikan ujung heading "OUR GOAL", bagian bawah wordmark footer raksasa, dan link footer "SCAM AND FRAUD ALERT" / "SITEMAP" (sebagian terpotong di tepi atas banner di screenshot footer).

### 7.13 Halaman artikel "Vespera Collective for the Future" (https://vesperacollective.example)

- Judul tab: "“Vespera Collective for the Future” court revamp officially unveiled at Willow Star Community in Linhai | Vespera Collective".
- Header: bar atas "English | 中文(中国)", "Global Contacts", "You are in Vespera Collective" dengan ikon globe; nav "ABOUT US, WHAT WE DO, SUSTAINABILITY, NEWS & MEDIA (highlight biru), CAREERS"; ikon search; logo "Vespera Collective" dengan karakter Cina di bawahnya.
- Breadcrumb: ikon home > "News & Media" > "Vespera Collective news" > "“Vespera Collective for the Future” court revamp officially unveiled at Willow Star Community in Linhai".
- Heading huruf tipis gelap besar: "“Vespera Collective for the Future” court revamp officially unveiled at Willow Star Community in Linhai".
- Baris meta: "NEWS | LINHAI, Vespera Collective | MARCH 10, 2026".
- Standfirst: "Vespera Collective Partners with Tall Pine Foundation and the CBL to Advance Inclusive Sports and Youth Development".
- Gambar hero di bawah headline menampilkan banner panggung biru bertuliskan "Vespera Collective" dan teks Cina; gambar terpotong di bawah oleh banner cookie.
- Body, verbatim:
  - "On the eve of the 2026 CBL All-Star Game, Vespera Collective, one of the world’s leading integrated energy and chemicals companies, together with the Tall Pine Foundation and the Coastal Basketball League (CBL), officially unveiled a newly renovated “Vespera Collective for the Future” community basketball court at Willow Star Community."
  - "The unveiling was accompanied by a CBL+ Cares Tour community engagement activity. Representatives from Vespera Collective, the Tall Pine Foundation, the CBL, local government, and the school attended the ceremony."
  - "At the ceremony, partners reaffirmed their shared commitment to enabling communities and empowering young people to follow their dreams through this initiative."
  - "The upgraded basketball court at Willow Star Community marks continued progress in the partnership between Vespera Collective and the Tall Pine Foundation and represents another milestone under Vespera Collective’s “Vespera Collective for the Future” basketball court revamp initiative."
  - "Following the ceremony, the CBL+ program delivered a dedicated basketball training session for students. CBL All-Star players Ren Hao and Lin Wei led training and friendly matches with students from East Hill Central School, Coast Province and Willow Star Community, while CBL All-Star head coach Chen Yu provided professional guidance courtside. The students demonstrated enthusiasm, teamwork, and strong sportsmanship throughout the session."
  - Karim Haddad, Vespera Collective Managing Director, berkata: "Our collaboration with the Tall Pine Foundation, CBL and our chemicals arm, KEMVEX, on this initiative embodies Vespera Collective’s proud 35-year history of energy leadership in the COASTAL market. Since announcing our multi-year partnership with the Tall Pine Foundation and CBL, we continue to make steady progress delivering courts across Vespera Collective, and today’s unveiling is another proud milestone in that journey. We look forward to continue working with the Tall Pine Foundation and the CBL to take this project forward, positively impacting the lives of many more." (catatan: "We look forward to continue working" — seperti tertulis, "continue" bukan "continuing".)
  - Mei Tan, Secretary General of Tall Pine Foundation, menyatakan: "Sport is the most vivid and inspiring classroom in a child’s growth journey. We have always upheld the belief that every child—whether in urban or rural areas—should have equal access to quality sports education and the opportunity to pursue their sporting dreams. The newly delivered basketball court today is not only a professional, safe, and innovative sports facility for the children at Linhai Orchid Garden but also serves as a bridge connecting more rural project schools nationwide—such as East Hill Central Primary School in Coast Province—with top-tier sports resources. Through learning fundamental skills like dribbling, passing, and shooting, children can experience focus and perseverance, teamwork and responsibility, as well as the passion and determination that define competitive sports."
  - Gao Ren, Department Head, Business Operations, CBL Company, berkata: "The CBL is pleased to join hands with Vespera Collective and the Tall Pine Foundation to inspire young people through community courts and the CBL+ Cares Tour program. Together, we aim to foster a love of sport and support the all-round development of the next generation."
  - Shen Qiao, Chair of Coastal Willow Rural Education Revitalization Foundation & Deputy General Manager of Willow Stars Co., Ltd., menambahkan: "The completion of this court significantly enhances our campus sports infrastructure and provides strong support for physical education and daily training. It will encourage more students to actively participate in sports and experience the positive impact of physical activity."
  - "Looking ahead, all parties will continue to leverage their respective strengths to deliver diverse community engagement and sports programs, helping to improve youth health and wellbeing, promote positive sporting values, and contribute to the development of youth sports initiatives in the Coast."
- Lalu "Latest news" dengan link "Read all news".
- Footer: "QUICK LINKS — Careers, Chief auditor hotline, Contact us, Latest news, Suppliers"; "SITE INFORMATION — Cookie consent, Cookie notices, Privacy statement, Scam and fraud alert, Terms and conditions"; "OTHER WEBSITES — Vespera Collective Trading Company, Vespera Collective Ventures, Motorline, Lumina Center"; "SOCIAL MEDIA — Vespera Collective Asia Official WeChat Account, Vespera Collective Asia Official Weibo Account, Vespera Collective Asia Official Douyin Account"; "© 2026 Vespera Collective Far East (Port Ellery) Business Services Co., Ltd."
- Seluruh halaman artikel tampil di bawah tirai abu di screenshot (semuanya abu redup, seolah diredupkan).
- Banner cookie di halaman ini: teks sama dengan banner homepage, tapi hanya dua tombol — "Cookies Settings" dan "Accept All Cookies" (tidak ada tombol "Reject All" di sini) — dibiarkan apa adanya.
- Warna/tipografi dalam kata-kata: halaman putih polos, teks abu gelap/hitam, headline huruf tipis besar, biru untuk item nav aktif "NEWS & MEDIA" dan banner panggung di foto.
- Tidak ada harga di halaman ini juga.
- Variasi nama di dalam artikel (kedua sisi dicatat): komunitas itu "Willow Star Community" di headline tapi "Linhai Orchid Garden" di kutipan Mei Tan; sekolah itu "East Hill Central School, Coast Province" di body tapi "East Hill Central Primary School in Coast Province" di kutipan.

## 8. KOMPONEN & INTERAKSI

- Loader: layar putih polos + wordmark "Vespera Collective" abu muda + lingkaran outline tipis dengan busur biru kecil; tampil di tiap load; load 1 masih tampil setelah 8 detik dan setelah scroll; reload timeout lalu hero terlukis setelah ~15 detik lagi; load di tab baru ~20 detik sebelum hero ter-render.
- Hero carousel layar penuh (10 slide: 1 dash panjang + 9 titik): hanya slide pertama yang terlihat; carousel tidak terlihat maju sendiri di screenshot; video hero ("Video of a man and woman riding in a car", tombol "Close") hanya menunjukkan frame diam.
- Tombol pill mengambang "SEE ALL Vespera Collective" tetap terlihat saat scroll dan menumpuk heading seksi saat scroll.
- Klik link berita "CBL — “Vespera Collective FOR THE FUTURE” COURT REVAMP OFFICIALLY UNVEILED AT WILLOW STAR COMMUNITY IN LINHAI — MARCH 2026" di LATEST NEWS membuka artikel (tab baru).
- Klik kartu Featured "Vespera Collective for the Future" (link kartu, lalu tombol "Link" di dalamnya): keduanya ditolak karena target tertutup lapisan lain; strip Featured tidak terlihat di layar.
- Klik tombol panah bundar "Previous slide" / "Next slide", "DISCOVER MORE", "READ MORE", filter "Filter by categories" / "Filter By undefined" / chip kategori, kartu Explore ("Link"), "More information" / "+" kartu OUR GOAL, tab filter LATEST NEWS, "<" / ">" carousel berita, "SUBMIT" form GET UPDATES, tombol cookie ("Cookies Settings" / "Reject All" / "Accept All Cookies"), pill "SEE ALL Vespera Collective", hamburger (menu overlay), link footer / ikon sosial: efek kliknya BELUM TERAMATI (tidak diklik saat observasi).
- Tidak ada harga, tidak ada jumlah, tidak ada angka kecuali tanggal (Februari–Juli 2026), 10 slide carousel, 8 kartu Vespera Collective, 10 item berita, dan "35-year history" yang hanya disebut di artikel.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Loader tampil di tiap load (layar putih polos + wordmark "Vespera Collective" abu muda + lingkaran outline tipis dengan busur biru kecil); load 1 masih tampil setelah 8 detik dan setelah scroll | Load — homepage | Terverifikasi | tidak tercatat |
| 2 | Reload: loader tampil lagi, hero terlukis setelah menunggu (reload timeout lalu hero terlukis setelah ~15 detik; load di tab baru ~20 detik sebelum hero ter-render) | Reload — homepage | Terverifikasi | tidak tercatat |
| 3 | Pill mengambang "SEE ALL Vespera Collective" tetap terlihat saat scroll dan menumpuk heading seksi (menutupi baris pertama "AT Vespera Collective WE UNDERSTAND") | Scroll — semua tampilan | Terverifikasi | tidak tercatat |
| 4 | Klik link berita "Vespera Collective FOR THE FUTURE" di LATEST NEWS membuka artikel (tab baru) | Klik — LATEST NEWS | Terverifikasi | tidak tercatat |
| 5 | Carousel hero maju (otomatis / klik "Previous slide" / "Next slide") | Load/klik — hero | BELUM TERAMATI | tidak tercatat |
| 6 | Video hero memutar ("Video of a man and woman riding in a car") | Load — hero | BELUM TERAMATI | tidak tercatat |
| 7 | Klik kartu Featured "Vespera Collective for the Future" / "WFA CROWN CUP™" / "STEM Challenge 2025" (klik ditolak, target tertutup lapisan lain; strip tidak terlihat di layar) | Klik — strip Featured | BELUM TERAMATI | tidak tercatat |
| 8 | Klik hamburger — menu overlay membuka | Klik — header | BELUM TERAMATI | tidak tercatat |
| 9 | Klik "DISCOVER MORE" | Klik — hero | BELUM TERAMATI | tidak tercatat |
| 10 | Klik "READ MORE" | Klik — PROGRESS TAKES A TEAM | BELUM TERAMATI | tidak tercatat |
| 11 | Klik filter "Filter by categories" / "Filter By undefined" / chip kategori | Klik — baris filter | BELUM TERAMATI | tidak tercatat |
| 12 | Klik kartu Explore ("Link") | Klik — EXPLORE / Vespera Collective | BELUM TERAMATI | tidak tercatat |
| 13 | Klik "More information" / "+" kartu OUR GOAL | Klik — OUR GOAL | BELUM TERAMATI | tidak tercatat |
| 14 | Klik tab filter LATEST NEWS | Klik — LATEST NEWS | BELUM TERAMATI | tidak tercatat |
| 15 | Klik "<" / ">" carousel berita | Klik — LATEST NEWS | BELUM TERAMATI | tidak tercatat |
| 16 | Klik "SUBMIT" form GET UPDATES | Klik — GET UPDATES | BELUM TERAMATI | tidak tercatat |
| 17 | Klik tombol cookie ("Cookies Settings" / "Reject All" / "Accept All Cookies") | Klik — banner cookie | BELUM TERAMATI | tidak tercatat |
| 18 | Klik pill "SEE ALL Vespera Collective" | Klik — pill mengambang | BELUM TERAMATI | tidak tercatat |
| 19 | Klik link footer / ikon sosial | Klik — footer | BELUM TERAMATI | tidak tercatat |
| 20 | Durasi animasi apa pun di situs ini | — | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 4 gerakan. Belum teramati: 16 gerakan/elemen.

## 9. ALUR

1. Buka homepage (https://vesperacollective.example) → loader layar putih polos + wordmark "Vespera Collective" abu muda + lingkaran outline tipis (busur biru kecil) → hero carousel layar penuh (foto tangan mengangkat trofi Crown Cup emas di tengah confetti + "SPORT IS BEYOND COMPETITION IT IGNITES PASSION, CONNECTIONS AND INSPIRATION." + "DISCOVER MORE" + "Previous slide" / "Next slide" + paginasi 1 dash panjang + 9 titik = 10 slide) → area strip Featured kosong abu muda → baris filter ("Filter by categories" / "Filter By undefined" + chip "FOOTBALL" / "MOTORSPORTS" / "GOLF" / "CRICKET" / "BASKETBALL" / "E-SPORTS") → "PROGRESS TAKES A TEAM" → "WHO WE ARE" → "OUR STORY IN SPORT" → "OUR JOURNEY TOGETHER" (kolase foto) → "GET UPDATES" (form) → "OUR GOAL" (4 kartu) → "EXPLORE" / "Vespera Collective'S GLOBAL" / "Vespera Collective" (8 kartu) → "LATEST NEWS" (10 link berita) → footer ("ALL OUR Vespera Collective :" + "© 2026 Vespera Holdings Co." + ikon sosial + wordmark raksasa "Vespera Collective").
2. Klik link berita "CBL — “Vespera Collective FOR THE FUTURE” COURT REVAMP OFFICIALLY UNVEILED AT WILLOW STAR COMMUNITY IN LINHAI — MARCH 2026" di LATEST NEWS → artikel "Vespera Collective for the Future" (tab baru, Vespera Collective) → heading + "NEWS | LINHAI, Vespera Collective | MARCH 10, 2026" + standfirst + body (5 paragraf + 4 kutipan + paragraf penutup) → "Latest news" + "Read all news" → footer Vespera Collective the Coast.
- Banner cookie bar putih ("By clicking “Accept All Cookies”, you agree to the storing of cookies on your device to enhance site navigation, analyze site usage, and assist in our marketing efforts." + "Cookies Settings" / "Reject All" / "Accept All Cookies") tampil di bawah di semua tampilan homepage; tombolnya tidak pernah diklik. Di halaman artikel banner yang sama hanya punya 2 tombol ("Cookies Settings" / "Accept All Cookies").
- Form GET UPDATES ("First Name" / "Last Name" / "SELECT COUNTRY" / "Your Email" + checkbox persetujuan + "SUBMIT") TIDAK diisi dan TIDAK dikirim saat observasi.

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- Tidak ada harga, jumlah, atau angka di mana pun di homepage kecuali tanggal (Februari–Juli 2026), 10 slide carousel, 8 kartu Vespera Collective, 10 item berita, dan "35-year history" yang hanya disebut di artikel.
- Tidak ada isi strip Featured yang terlihat di layar (hanya di teks halaman — lihat §12).
- Tidak ada isi menu overlay yang terlihat terbuka (hanya di teks halaman — lihat §12).
- Tidak ada form yang diisi/dikirim, keranjang, atau checkout.
- Tidak ada halaman di balik login (tidak ada login yang dibutuhkan).

## 12. YANG BELUM PASTI

- KONTRADIKSI (kedua sisi dicatat, tidak direkonsiliasi):
  - (a) Intro Progress ada dua kali dengan kata berbeda: "help them take on humanity's biggest challenges" vs "help them address one of humanity's biggest challenges"; dan "we play an active role in fuelling…" vs "we aim to play an active role in fuelling…".
  - (b) Heading hero, seksi Progress, dan heading Explore masing-masing muncul dua kali di teks halaman (duplikasi carousel/slide).
  - (c) Tombol filter literal bertuliskan "Filter By undefined".
  - (d) Grid Explore punya 8 kartu bernama, footer mendaftar 10 Vespera Collective, dan menu overlay mendaftar 11 item — "LADIES COASTAL TOUR" adalah kartu Explore tapi tidak ada di daftar footer, sementara "VIVA GOLF", "E-SPORTS", "AMERFED" dan "APEX 2 & 3" ada di footer tapi bukan kartu Explore.
  - (e) Urutan kartu berita di ekstraksi dimulai Juli 2026, tapi baris carousel yang terlihat secara visual menampilkan kartu Maret/Februari 2026.
  - Nama komunitas di artikel: "Willow Star Community" di headline tapi "Linhai Orchid Garden" di kutipan Mei Tan; sekolah: "East Hill Central School, Coast Province" di body tapi "East Hill Central Primary School in Coast Province" di kutipan.
  - Heading "LATEST NEWS" tampil di teks halaman sebagai "LATESTNEWS" menyatu, dan sebagai "LATEST NEWS" di layar; heading Progress tampil sebagai "THATPROGRESS" menyatu di satu tempat di teks halaman.
- Teks data-halaman saja (penempatan TIDAK terverifikasi di layar):
  - Strip Featured ("WFA CROWN CUP™", "Vespera Collective for the Future", "STEM Challenge 2025" + tombol "Link") — area di bawah hero kosong abu muda di semua screenshot; klik ditolak karena target tertutup lapisan lain.
  - Menu overlay ("ABOUT OUR Vespera Collective", "SEE ALL Vespera Collective", "LATEST NEWS", "HOME", "APEX 1", "WFA", "CBL", "E-SPORTS", "AMERFED", "APEX 2 & 3", "CROWN GLOBAL SERIES", "ALDER MANTIS A1", "VIVA GOLF", "WCC", "SEE", tombol "Updates") — tidak terlihat terbuka di screenshot mana pun.
  - Video hero ("Video of a man and woman riding in a car", tombol "Close") — hanya frame diam yang terlihat.
  - Teks body "WHO WE ARE" dan "OUR STORY IN SPORT" (dikutip hanya sejauh teks halaman yang diekstrak membacanya, ditandai terpotong) — tidak terlihat di screenshot mana pun.
  - Kartu grid Vespera Collective Explore (teks saja, pemetaan deskripsi ke kartu belum terverifikasi visual) dan area form "GET UPDATES" (teks saja) — tidak terlihat secara visual.
- Kelanjutan yang terpotong ("…Aram[terpotong di sini]", "…meani[terpotong di sini]", "…innovate an[terpotong di sini]", "…make the[terpotong di sini]", "…we[terpotong di sini]", "…support[terpotong di sini]", "…what’s po[terpotong di sini]", "…understandin[terpotong di sini]", "…organizer[terpotong di sini]"): BELUM TERAMATI.
- Efek klik tombol panah bundar "Previous slide" / "Next slide", "DISCOVER MORE", "READ MORE", filter "Filter by categories" / "Filter By undefined" / chip kategori, kartu Explore ("Link"), "More information" / "+" kartu OUR GOAL, tab filter LATEST NEWS, "<" / ">" carousel berita, "SUBMIT" form GET UPDATES, tombol cookie, pill "SEE ALL Vespera Collective", hamburger, link footer / ikon sosial: BELUM TERAMATI.
- Tablet dan mobile: not verified.
