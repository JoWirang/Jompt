# SPESIFIKASI REPLIKA — Bramble Labs 37 (#705, Lapa, batch 141)

## 1. IDENTITAS
- Situs: Bramble Labs 37 Studio — https://bramblelabs37.example
- Nomor: #705 (fase 2 Lapa)
- Folder: `lapa/Bramble Labs 37/`
- Bahasa: Inggris.
- Judul tab homepage: "Bramble Labs 37 Studio: Digital Design Agency, Greater London"
- Meta description (terminal): "Bramble Labs 37 Studio is a digital design agency in Greater London and Surrey crafting and elevating brands today for tomorrow."

## 2. RINGKASAN
Bramble Labs 37 Studio adalah agensi desain digital di Greater London dan Surrey. Homepage: hero hitam dengan scene 3D blok lime, intro "What we do" (headline BERBEDA antar load), marquee pil layanan dua baris, carousel Work 10 proyek, CTA footer, footer putih. Header transparan yang jadi pill olive gelap saat sticky. Loader lime + asterisk di load pertama. Cookie dialog hitam kanan bawah. /pricing, /about, /blog, /careers adalah 404 identik (Gus Cretaceous Cove + dinosaurus mainan); /contact ADA (latar lime). TIDAK ada harga.

## 3. STRUKTUR NAVIGASI
- Header homepage (transparan di atas hero hitam): "Br*mble" (asterisk menggantikan huruf "o") di kiri; ikon menu "III" di kanan. TIDAK ada tautan nav yang terlihat tanpa membuka menu (menu tidak dibuka).
- Menu (hanya dari page data, TIDAK terkonfirmasi visual): "Studio", "Work", "The latest", "Contact", "Brand Sprints", plus "Instagram", "LinkedIn", "Behance", "LDN -00:11".
- Header sticky: setelah scroll menjadi pill bar olive gelap selebar halaman, tetap menampilkan "Br*mble" kiri dan "III" kanan, terlihat di semua posisi scroll sampai footer.
- Cookie dialog (homepage, halaman 404, /contact): fixed kanan bawah, kotak hitam, tombol pil lime "Accept". Teks persis: "We use cookies to give you the best experience on our site. By continuing, we will assume that you are happy with this. To find out more please refer to our privacy and cookie policy." Kata "privacy" dan "cookie" adalah tautan bergaris bawah. TIDAK ada tombol Reject dan TIDAK ada tombol tutup "X". Tidak ditutup.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS tema + animate.css + owl): #101010 (hampir hitam), #ceff00 (lime), #666666, #ffcfd2, #586f7c, #f0eded, #f7f0f5.
- Font (terminal): a geometric sans-serif (Black/Bold/Light/Regular/SemiBold/Thin).
- Ukuran teks tersering (terminal): 1.6rem, 1.4rem, 1.8rem, 3rem. Radius: 50%, 0.9rem, 0.8rem. Breakpoint: min-width 768/1024/1200/1400/1800; max-width 1024/768/600/450. prefers-reduced-motion: 1 aturan.

## 5. URUTAN SECTION HOMEPAGE (first pass)
1. Hero (eyebrow lime; H1; scene 3D; cincin teks "NO HALF MEASURES"; tombol panah bawah)
2. Intro / "What we do" (headline first pass)
3. Services pill marquee (dua baris pil putih di atas hitam)
4. Work (teks display "Work"; tab Work/News; counter "1/10"; carousel 10 kartu)
5. Footer CTA (H3 + "Get in touch")
6. Footer (putih)

## 6. HARGA & STATISTIK
- TIDAK ada harga di mana pun. Homepage tidak menampilkan harga, /contact tidak menampilkan harga, /pricing adalah 404. Tidak ada simbol atau kode mata uang.
- Work: 10 kartu proyek; counter "1/10".

## 7. DETAIL HOMEPAGE
- Loader (load pertama): overlay full-screen lime dengan asterisk/bintang hitam di tengah, lalu hilang memperlihatkan hero. Saat reload, loader TIDAK tertangkap di screenshot; browser mengembalikan posisi scroll dekat footer/Work.
- Hero: eyebrow lime persis "Preparing brands today for tomorrow". H1 persis "Brand strategy & digital design agency for ambitious brands." Visual hero: scene 3D lime-hijau besar berupa pilar/blok persegi hitam dengan kubus lime di atasnya, di atas latar hitam. Cincin teks melingkar "NO HALF MEASURES" sebagian terlihat di tepi kiri. Tautan "See our work" (ada di page; hanya tombol lingkaran lime dengan panah bawah di tengah bawah hero yang jelas terlihat di screenshot). Tidak ada paragraf hero yang lebih panjang.
- Intro / "What we do" — FIRST PASS: label kecil "What we do". Headline persis: "Building brands is our business, making yours better is what we live for." Paragraf di bawahnya (ringkasan): Bramble Labs 37 adalah agensi desain digital yang bekerja di seluruh customer journey sebuah brand. Tombol: "Find out more".
- Intro — LOAD KEDUA (saat homepage dibuka lagi lewat URL langsung untuk verifikasi wording): headline persis "Designed to function, crafted for beauty", diikuti paragraf ringkasan (Bramble Labs 37 adalah branding and digital studio yang punya passion menciptakan brand yang punya presence dan tahan uji waktu; bermitra dengan bisnis ambisius untuk membangun, menumbuhkan, dan berevolusi lewat strategic thinking, scalable design systems, dan digital experiences), lalu tautan "What we do" dan tiga langkah — "01 Kick-off discovery", "02 Build the foundations", "03 Brand-to-life" — dan tautan "Start a project". TIDAK bisa diverifikasi apakah ini konten berputar/A-B atau section berbeda; kedua headline dikutip jujur.
- Services pill marquee: TIDAK ada H2 yang terlihat. Dua baris label pil putih di atas hitam, bergerak horizontal. Pil yang terlihat (sebagian): "Brand Development", "3D Visualisation", "Illustration", "Typography", "Animation", "Copywriting", "Iconography", "App Development", "Social Media", "UI/UX", dan terpotong "Brand Gu…".
- Work: teks display outline besar "Work", tab "Work" (lime, aktif) dan "News", counter "1/10". Carousel horizontal 10 kartu proyek, masing-masing nama + tagline persis:
  - "TALLHOUSE" — "Don't get grounded by clunky tech"
  - "OPEN MEADOW" — "A haven for your furry friends"
  - "WANDER OR WAIT" — "Are we mad or just nomads?"
  - "THE HOPWORKS" — "Great beer will always shine brightest"
  - "SMOOTHLINE" — "Hair today, gone tomorrow."
  - "GREYBIRCH HOMES" — "Helping you discover hidden gems"
  - "THE QUIET SHIFT" — "Illuminating a path for future generations"
  - "RISELAB SKIN" — "The home of science-led beauty"
  - "HIVEWELL®" — "Eco-friendly hive products"
  - "FRAMESPOT" — "Creative style, fresh approach"
- Footer CTA: H3 persis "Where do you want to take your brand experience?" dengan tautan "Get in touch".
- Footer (putih, teks hitam): "Get in touch" dan H3 di atas. Tautan email: "hello@bramblelabs37.example". Tautan di page: "Instagram", "Linkedin", "Behance", "T&C's", "Privacy", "Cookies", "Sitemap". Teks: "LDN -00:11" (kemudian "-00:21" di page data), "© Copyright Bramble Labs 37 2026 | design + build", dan teks melingkar "NO HALF MEASURES NO HALF MEASURES" dengan logo asterisk besar di kiri. Tombol back-to-top lingkaran lime dengan panah atas di kanan bawah. TIDAK ada alamat pos atau nomor telepon di footer.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 + scene 3D | slideUp ease 1.2s forwards 0.6s ada di CSS (elemen pemakai tidak terverifikasi) | ease | BELUM terverifikasi |
| 2 | Loader lime + asterisk | loader lime + asterisk terlihat di browser (first load); durasi tampil tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Services pill marquee | marquee bergerak (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 4 | Work carousel | carousel bergeser horizontal (terverifikasi observasi); counter tetap "1/10"; durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 5 | Header sticky pill | header sticky jadi pill olive gelap (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 6 | Cookie dialog | cookie dialog fixed bottom-right (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 7 | Tombol/hover | transition all .4s–1s ease-in/ease-out/ease-in-out ada di CSS | ease-in/ease-out/ease-in-out | terverifikasi |
| 8 | Video hero (#homevid) | 1 <video> di HTML mentah (#homevid, loop muted, poster Cityscape.png, Hero_Animation.mp4); tidak ada player terlihat di browser | tidak tercatat | tidak terverifikasi |
| 9 | Footer | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 10 | Halaman 404 | 404 statis (terverifikasi observasi) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Loader overlay lime dengan asterisk hitam, hilang memperlihatkan hero (load pertama).
- Scene 3D hero: pilar hitam dan kubus lime berada di susunan dan ketinggian berbeda antara load pertama, langkah scroll berikutnya, dan load kembali — scene berubah, bukan gambar diam.
- Cincin teks "NO HALF MEASURES" di tepi kiri hero dan lagi di footer; bagian/orientasi yang terlihat berubah saat scroll dan antar tampilan.
- Services pill marquee: dua baris pil berada di offset horizontal berbeda di tampilan berurutan, bergerak menyamping.
- Work carousel: kartu proyek bergeser horizontal antar langkah scroll (mis. "TALLHOUSE"/"OPEN MEADOW" di tengah dulu, lalu "GREYBIRCH HOMES"/"THE QUIET SHIFT"/"RISELAB SKIN" di tengah), sementara counter tetap "1/10".
- Header berubah menjadi pill bar gelap yang sticky saat scroll dan tetap fixed sampai footer.
- Layar transisi hitam penuh tertangkap saat navigasi ke /about dan /blog sebelum konten 404 muncul.
- Cookie dialog tetap fixed di kanan bawah saat homepage di-scroll.
- Waktu "LDN" di page data berubah dari "-00:11" menjadi "-00:21" antar tampilan, konsisten dengan jam yang berdetak; menu yang memuatnya tidak dibuka, jadi tidak terkonfirmasi visual.

## 9. SUBPAGE
- /pricing — 404. TIDAK ada H1 untuk pricing, tidak ada harga. Teks besar "Oooops!" dan "Page not found". Copy persis: "In the words of Gus from Cretaceous Cove. Ah ah ah, you didn't say the magic word!" Tombol: "Return to safety". Gambar: dua dinosaurus mainan kecil di atas latar putih. Cookie dialog dan header sama seperti homepage.
- /about — 404. Identik dengan /pricing: "Oooops!", "Page not found", copy Gus/Cretaceous Cove yang sama, tombol "Return to safety", gambar dinosaurus yang sama. Tidak ada copy about, tim, H1, atau harga.
- /blog — 404. Identik dengan /pricing dan /about. Tidak ada daftar blog, H1, atau harga.
- /contact — ADA, latar lime, teks hitam. H1 persis: "Ready to shape your future with us?" ("with us" digarisbawahi). Copy persis: "Send us a message or jump on a call? Whatever is best for you, we would love to hear from you 😊". "General Enquiries" — "hello@bramblelabs37.example"; "New Business" — "hello@bramblelabs37.example"; "Call us" — "+00 (0)555 0100 137". Tautan/tombol: "Contact form". H2: "Social" — "Instagram", "LinkedIn", "Behance". H2: "Join us" — "Opportunites" (dieja seperti ini di halaman). Tidak ada harga dan tidak ada field form yang terlihat di atas.
- /careers — 404. Identik dengan /pricing, /about, dan /blog. Tidak ada pekerjaan, H1, atau harga.

## 10. FOOTER
- Lihat §7. Footer putih: H3 CTA + "Get in touch", email hello@bramblelabs37.example, tautan sosial/legal, "LDN -00:11", "© Copyright Bramble Labs 37 2026 | design + build", teks melingkar "NO HALF MEASURES NO HALF MEASURES" + asterisk besar, tombol back-to-top lime.

## 11. ALUR PENGGUNA
- Hero → Intro "What we do" → Services pill marquee → Work → Footer CTA → Footer.
- /contact: H1 + copy + kontak + "Contact form"; /pricing, /about, /blog, /careers: 404 dengan "Return to safety".

## 12. YANG BELUM PASTI
- Apakah header sticky di sub-halaman; hanya homepage yang di-scroll, sub-halaman hanya diamati di atasnya.
- Tujuan/label perilaku tautan hero "See our work" dan tombol panah bawah; hanya lingkaran panah bawah yang jelas terlihat di screenshot hero.
- Wording lengkap paragraf intro homepage; diringkas, bukan dikutip penuh, karena teks yang diekstrak terpotong di beberapa tempat.
- Daftar lengkap pil layanan dan apakah section itu punya H2; pil di tepi layar terpotong.
- Tab "News" di section Work, halaman proyek individual, dan konten di bawah atas sub-halaman; tidak ada yang dibuka.
- Tautan sosial footer secara visual: area kanan footer tertutup cookie dialog di screenshot, meskipun "Instagram", "Linkedin", "Behance" tercantum di page.
- Apakah visual hero adalah video, WebGL, atau gambar beranimasi, dan status autoplay/muted/loop-nya; tidak ada kontrol player yang terlihat. 1 <video> #homevid di HTML mentah TIDAK dibangun sebagai video.
- Durasi animasi apa pun; tidak ada yang diukur.
- Apakah perbedaan headline intro antara load pertama dan load kembali adalah konten berputar, konten A/B, atau dua section; kedua versi dilaporkan; build memakai first-pass + panel anotasi.
- Apa yang terjadi setelah "Accept" di cookie dialog, dan isi contact form; tidak ada yang diklik/dibuka.
- Apakah /pricing, /about, /blog, /careers ada di URL berbeda; hanya lima URL langsung yang diuji, dan empat mengembalikan halaman 404 yang sama tanpa redirect.
- Perilaku loader saat reload: reload mengembalikan posisi scroll dan tidak ada loader yang tertangkap di screenshot itu, jadi tidak bisa dikatakan muncul di setiap load.
- H1 counts: 1/0/0/0/1/0 (index/pricing/about/blog/contact/careers — 404 tidak punya H1; "Oooops!" bukan H1).
- §8A counts: 10 baris (3V/6B/1X); sel Durasi/Easing terisi: 11.
