# Spesifikasi — Order (#899, SiteInspire, batch 180)

Replika 1:1 homepage Order (https://kestrelworks722.example) + 5 sub-halaman, dari laporan inspeksi visual batch 180 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan.

## §1 Ringkasan
- Situs: Order — design office (Brooklyn + Miami). Judul tab homepage: "Order". Latar hitam di seluruh situs.
- Homepage: nav (work, contact, index, otf, change + "Order"), area hitam besar, 97 proyek (nama + kategori, tanpa tahun/tagline), 10 item News ber-tanggal tersisip, blok footer "everything is in order", seksi About bawah (2 H1 + Capabilities/Offices/General/Press), 20 iframe animasi logo.
- Sub-halaman: /contact LIVE (konten About yang sama + foto kantor "Order Office"); /pricing, /about, /blog, /careers 404 (H1 "404" + "Out of order.").
- TIDAK ADA cookie banner. TIDAK ADA harga ("$79" adalah headline pers, BUKAN harga). TIDAK ADA testimoni (Press adalah artikel pers, bukan testimoni).

## §2 Navigasi
- Header kiri ke kanan: "work", "contact", "index", "otf", "change"; "Order" di kanan atas. "work" tampak disorot di tampilan atas.
- Footer: "everything is in order", hello@kestrelworks722.example +1 330 507 2567, hello@kestrelworks722.example +1 305 705 5272, instagram, linkedin, standardsmanual.com, standards.site, kolom subscribe (email), "↑".

## §3 Homepage
- TIDAK ADA H1 terlihat di atas homepage. Heading pertama yang terlihat di atas adalah H2 "Salt Lick on Salt Creek", di bawah navigasi dan area hitam besar.
- H1 (keduanya di seksi About bagian bawah, terlihat, bukan structure-only):
  1. "Order is a design office. Our approach is research-based, systematic, and practical. We make useful work that lasts."
  2. "About"
- 112 H2 total dalam urutan halaman: 97 nama proyek + 10 tanggal News + subscribe, Capabilities, Offices, General, Press. Daftar lengkap 97 proyek beserta kategorinya ada di prompt-final; tanggal News: 13 May, 2026; 24 April, 2025; 01 November, 2024; 24 April, 2024; 02 June, 2023; 03 September, 2025; 25 May, 2017; 05 May, 2016; 16 August, 2018; 24 November, 2017.
- Fragmen News (diringkas): identity untuk Erupcja, disutradarai Pete Ohs (13 May, 2026); judul Offcuts baru, PA200, termasuk poster untuk program Master Arsitektur University of Tennessee (24 April, 2025); Lichen Standard Clock interaktif dikembangkan bersama Ji Park (01 November, 2024); "Second Hand", buku co-founder Jesse Reed, diterbitkan Vernacular (24 April, 2024); jam multi-zona-waktu tiga dimensi diproduksi bersama Lichen (02 June, 2023); "Try for free at standards.site" (03 September, 2025); Fast Company tentang pembukaan kantor Order (25 May, 2017); Order partners di Vanity Fair membahas reissue manual NYCTA dan NASA yang didanai Kickstarter (05 May, 2016); branding Floyd oleh Communication Arts (16 August, 2018); rebrand Kickstarter di It's Nice That (24 November, 2017).
- Teks About (diringkas): Order didirikan 2017 oleh Jesse Reed dan Hamish Smyth, bekerja dengan klien ambisius lintas bidang dan format, menyesuaikan pekerjaan dengan kesuksesan bisnis jangka panjang klien; dua kantor, Brooklyn dan Miami, beroperasi independen di bawah seorang co-founder; pengunjung diminta menghubungi kantor yang diinginkan.
- Capabilities: Brand identity, Type design, Design systems, Brand strategy, Exhibitions, Naming, Guidelines, Packaging, Campaigns, Environmental, Wayfinding.
- Offices: Brooklyn — 212 Franklin Street Ground Floor Brooklyn, NY 11222, Principal: Jesse Reed; Miami — Coconut Grove, Miami, By Appointment, Principal: Hamish Smyth. H3: "Brooklyn", "Miami".
- General: Jobs — hello@kestrelworks722.example; Order Type Foundry (OTF) — hello@kestrelworks722.example.
- Press: artikel tentang Frank Lloyd Wright Building Conservancy, Herman Miller, Order Type Foundry, Standards Manual, Floyd, manual NYCTA dan NASA, Kickstarter. Headline New York Times: "$79 for an Out-of-Date Book About a Modern NASA Logo" — "$79" adalah headline, BUKAN harga.
- Tombol subscribe tidak punya label terlihat di struktur.

## §4 /pricing — 404
- H1: "404". Copy intro: "Out of order." Tidak ada yang lain di atas selain navigasi. Halaman hampir seluruhnya hitam dan kosong.

## §5 /about — 404
- Sama seperti §4: H1 "404", "Out of order.".

## §6 /blog — 404
- Sama seperti §4: H1 "404", "Out of order.".

## §7 /contact — LIVE
- Judul tab "Order". H1: "Order is a design office. Our approach is research-based, systematic, and practical. We make useful work that lasts." Di sampingnya foto besar interior kantor (gambar "Order Office"). Di bawahnya H1 "About" + teks founding/intro yang diringkas di §3, lalu H2 "Capabilities", H2 "Offices" dengan H3 "Brooklyn" dan H3 "Miami", H2 "General", H2 "Press". Konten About/Offices/Press yang sama dengan bagian bawah homepage.

## §8 /careers — 404
- Sama seperti §4: H1 "404", "Out of order.".

## §9 Animasi & timing
- Tidak ada carousel, animated headline, atau elemen bergerak yang terlihat di screenshot statis; tidak ada durasi yang diukur di browser.
- Gambar proyek muncul progresif saat halaman di-scroll, beberapa pertama muncul sangat blur lalu tajam (blur-up loading/reveal saat scroll).
- 20 iframe homepage adalah aset animasi/video berdasarkan nama (animasi logo, file .mov/.mp4), tapi di screenshot statis tampak sebagai frame diam atau persegi hitam solid; apakah benar-benar beranimasi tidak dapat dikonfirmasi dari stills; tidak ada yang diputar.
- Seksi About/Offices/Press dan iframe belakangan hanya muncul setelah scroll mendekati — konsisten dengan lazy loading saat scroll.
- Nilai CSS terukur: fadeInAndUp .75s forwards, 1 iterasi (translateY 9rem→0, opacity 0→1). Transisi: all .75s; filter .75s/opacity .5s; transform .3s/.4s/.5s/.9s ease-in/ease-out/1.4s ease-in-out; opacity .2s/.25s/.4s/.5s; height .3s/.35s; background-position .15s.

### §8A Durasi & easing (10 baris; Status V/B/X)
| No | Elemen | Durasi | Easing | Status |
| 1 | FadeInAndUp | .75s forwards (terukur di CSS) | tidak tercatat | Terverifikasi |
| 2 | Transisi all | .75s (terukur di CSS) | tidak tercatat | Terverifikasi |
| 3 | Transisi transform | .3s / .4s / .5s / .9s / 1.4s (terukur di CSS) | ease-in-out / ease-in / ease-out (terukur di CSS) | Terverifikasi |
| 4 | Transisi opacity | .2s / .25s / .4s / .5s (terukur di CSS) | tidak tercatat | Terverifikasi |
| 5 | Transisi height | .3s / .35s (terukur di CSS) | tidak tercatat | Terverifikasi |
| 6 | Transisi filter/opacity | filter .75s, opacity .5s (terukur di CSS) | tidak tercatat | Terverifikasi |
| 7 | Blur-up reveal gambar saat scroll | reveal saat scroll, durasi tidak diketahui (terverifikasi observasi) | tidak tercatat | Terverifikasi |
| 8 | 20 iframe logo-animasi | 20 iframe (terverifikasi observasi) | tidak tercatat | Terverifikasi |
| 9 | 0 <video> di HTML mentah | 0 <video> di HTML mentah (terverifikasi terminal) | tidak tercatat | Terverifikasi |
| 10 | 294 <img> di HTML mentah | 294 <img> di HTML mentah (terverifikasi terminal) | tidak tercatat | Terverifikasi |

## §10 Media
- Video: 0 &lt;video&gt; di semua halaman. Iframe: homepage 20 (nama: SONNYS_LOGO_IG-03, Knoll, AidKit, Herman Miller, Munson, Slave Play, MoMA, Teal, Justworks, Block by Block, All the Streets Are Silent, Heyday, Sourdough Disco, Gathering Growth Foundation, Żywieckie Suwakowanie, Breaker, Hillary for America, The Underline, Everything Beautiful is Far Away, Gaslit Nation) — dibangun sebagai panel iframe berlabel; beberapa render sebagai persegi hitam solid di stills (bukan bukti gagal). 404 dan /contact: 0 iframe.
- Gambar: muncul progresif saat scroll, beberapa blur dulu lalu tajam; tidak ada gambar yang dilaporkan unavailable.

## §11 Form & kontak
- Form: kolom subscribe (email) di footer; tombol tanpa label terlihat. Tidak ada form lain.
- Kontak: hello@kestrelworks722.example +1 330 507 2567; hello@kestrelworks722.example +1 305 705 5272. Alamat pos di blok footer: tidak ada (alamat hanya di seksi Offices).

## §12 Catatan & temuan
- RAW vs BROWSER (menunggu Moy): (1) 0 &lt;h1&gt; di HTML mentah vs 2 H1 di browser (seksi About, JS-rendered); (2) 0 &lt;iframe&gt; di HTML mentah vs 20 iframe di browser (lazy-loaded saat scroll); (3) 294 &lt;img&gt; mentah; (4) 0 &lt;video&gt; mentah = 0 browser.
- "$79" adalah headline pers New York Times, BUKAN harga — dibangun sebagai teks headline press dengan catatan, bukan sebagai harga.
- TIDAK ADA mata uang "USD" di situs ini (0 di HTML mentah).
- H1 per halaman: index 2, pricing 1, about 1, blog 1, contact 2, careers 1. H2 homepage: 112.
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 8.
