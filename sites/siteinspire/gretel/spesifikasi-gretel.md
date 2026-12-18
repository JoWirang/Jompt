# Spesifikasi — Meridian Studio 89 (#898, SiteInspire, batch 180)

Replika 1:1 homepage Meridian Studio 89 (https://meridianstudio89.example) + 5 sub-halaman, dari laporan inspeksi visual batch 180 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan.

## §1 Ringkasan
- Situs: Meridian Studio 89 — studio desain (New York). Judul tab homepage: "Meridian Studio 89".
- Homepage: H2 pernyataan clarity yang panjang, H2 "New Work:", 3 proyek (Philadelphia Museum of Art, Finer Sounds, Hija de Sanchez), area putih besar, footer kontak.
- Sub-halaman: /contact LIVE (H3 "Contact." + email New Business/Hiring/Talks/Press + H1 alamat + tel structure-only); /pricing, /about, /blog, /careers 404 template not-found identik TANPA H1/H2.
- TIDAK ADA cookie banner. TIDAK ADA harga. TIDAK ADA testimoni. 0 video/iframe di semua halaman.

## §2 Navigasi
- Header: logo "Meridian Studio 89", tautan Work, Contact, Company.
- Footer: hello@meridianstudio89.example, 197 Clifton Place, Brooklyn, NY 11216, 212.226.6211, Instagram, LinkedIn, Pinterest, mark "G" bentuk rumah kecil.

## §3 Homepage
- H2 (pembuka): "We create clarity. Clarity of purpose and clarity of communication through insightful strategy and memorable design."
- H2: "New Work:"
- H1: "Philadelphia Museum of Art —" (em dash; teks besar terlihat "Philadelphia Museum of Art").
- H2: "Embracing Philly’s independent spirit" + panel foto (orang di depan gedung museum, "REVOLUTIONARY SINCE 1876" di punggung atasannya).
- H2: "Finer Sounds:" + H2: "A curated vinyl and audio goods shop".
- H2: "Hija de Sanchez:" + H2: "Mexican Modern in CPH" + panel foto (interior restoran kuning, kantong kopi).
- Tidak ada proyek keempat, tahun, kategori, atau tagline lain.
- Area putih besar: antara pernyataan pembuka dan "New Work:", dan antara heading "Hija de Sanchez:" dan footer (area putih tinggi tanpa teks/gambar/kontrol). Apakah area putih bawah itu spacing disengaja atau seksi yang tidak ter-render tidak dapat dipastikan dari observasi visual saja.
- Gambar pending saat scroll bersifat transient loading, bukan bukti gagal; tidak ada gambar yang dilaporkan unavailable.

## §4 /pricing — 404
- TANPA H1/H2. Pesan not-found (diringkas): halaman tidak dapat ditemukan, entah karena kesalahan URL yang dimasukkan atau karena halaman dipindahkan/dihapus, dengan tautan kembali ke homepage atau mencari. Footer blok kontak di bawahnya.

## §5 /about — 404
- Identik dengan §4: TANPA H1/H2, pesan not-found sama, footer sama.

## §6 /blog — 404
- Identik dengan §4: TANPA H1/H2, pesan not-found sama, footer sama.

## §7 /contact — LIVE
- Terlihat di atas: H3 "Contact." (kiri); kanan H3 "New Business:" + H2 hello@meridianstudio89.example, H3 "Hiring/Internships:" + H2 hello@meridianstudio89.example, H3 "Talks/Judging:" + H2 hello@meridianstudio89.example, H3 "Press:" di kaki viewport pertama.
- Structure-only (tidak terlihat di viewport pertama): H1 "197 Clifton Place Brooklyn, NY 11216", H1 "Tel: 212.226.6211", H2 hello@meridianstudio89.example, H2 "Instagram LinkedIn Vimeo" di bawah H3 "Social:".
- "Contact" di navigasi digarisbawahi. Tidak ada paragraf intro.

## §8 /careers — 404
- Identik dengan §4: TANPA H1/H2, pesan not-found sama, footer sama.

## §9 Animasi & timing
- Tidak ada carousel, autoplay, animated headline, atau elemen bergerak yang teramati. Teks dan foto muncul statis saat di-scroll; satu-satunya perubahan antar screenshot adalah seksi yang dibawa ke tampilan oleh scroll dan state loading gambar transient. Tidak ada durasi yang diukur di browser.
- Nilai CSS terukur (Squarespace site.css): moveup 1.2s cubic-bezier(.33,0,.2,1); slideInProjectImage .5s cubic-bezier(.33,0,.2,1); mobileSlideInProjectImage .5s cubic-bezier(.33,0,.2,1); slideintoview .5s cubic-bezier(.33,0,.2,1); sqs-spin 1s infinite linear; loading-indicator-dash 1.5s ease-in-out infinite; loading-indicator-rotate-spinner 2s linear infinite; colorPulse 1000ms infinite alternate. Transisi clip-path 800ms cubic-bezier(.4,0,.2,1). Easing tersering cubic-bezier(.33,0,.2,1) (×143).

### §8A Durasi & easing (10 baris; Status V/B/X)
| No | Elemen | Durasi | Easing | Status |
| 1 | Moveup | 1.2s (terukur di CSS) | cubic-bezier(.33,0,.2,1) (terukur di CSS) | Terverifikasi |
| 2 | SlideInProjectImage | .5s (terukur di CSS) | cubic-bezier(.33,0,.2,1) (terukur di CSS) | Terverifikasi |
| 3 | Slideintoview | .5s (terukur di CSS) | cubic-bezier(.33,0,.2,1) (terukur di CSS) | Terverifikasi |
| 4 | sqs-spin | 1s infinite linear (terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 5 | Loading-indicator rotate-spinner | 2s linear infinite (terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 6 | Loading-indicator dash | 1.5s ease-in-out infinite (terukur di CSS) | ease-in-out (terukur di CSS) | Terverifikasi |
| 7 | ColorPulse | 1000ms infinite alternate (terukur di CSS) | tidak tercatat | Terverifikasi |
| 8 | Transisi clip-path | 800ms (terukur di CSS) | cubic-bezier(.4,0,.2,1) (terukur di CSS) | Terverifikasi |
| 9 | 0 <video> di HTML mentah | 0 <video> di HTML mentah (terverifikasi terminal) | tidak tercatat | Terverifikasi |
| 10 | 7 <img> di HTML mentah | 7 <img> di HTML mentah (terverifikasi terminal) | tidak tercatat | Terverifikasi |

## §10 Media
- Video: 0 di semua halaman. Iframe: 0 di semua halaman.
- Gambar: foto besar proyek (PMA, interior restoran kuning, kantong kopi) sebagai panel berlabel; gambar pending saat scroll transient.

## §11 Form & kontak
- Tidak ada form di halaman yang diobservasi.
- Kontak: hello@meridianstudio89.example (footer); /contact: hello@meridianstudio89.example (New Business), hello@meridianstudio89.example (Hiring/Internships), hello@meridianstudio89.example (Talks/Judging), hello@meridianstudio89.example (Press, structure-only).
- Alamat: 197 Clifton Place, Brooklyn, NY 11216. Telp: 212.226.6211.

## §12 Catatan & temuan
- RAW vs BROWSER (menunggu Moy): (1) 2 &lt;h1&gt; di HTML mentah — "Home" (H1 judul situs tersembunyi) + "Philadelphia Museum of Art —" — vs 1 H1 terlihat di browser; (2) 7 &lt;img&gt; mentah; (3) 4 kemunculan literal "USD" di HTML mentah HANYA di dalam JSON konfigurasi commerce Squarespace (currenciesSupported / defaultCurrency) — BUKAN copy terlihat; build TIDAK mengandung literal tersebut, sesuai aturan mata uang Jo.
- Area putih bawah homepage: disengaja atau tidak ter-render — tidak dapat dipastikan; dicatat sebagai panel catatan.
- H1 per halaman: index 1, pricing 0, about 0, blog 0, contact 2 (structure-only), careers 0.
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 16.
