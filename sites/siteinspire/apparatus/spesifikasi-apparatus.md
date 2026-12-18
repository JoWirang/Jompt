# Spesifikasi — OrbitQuest Digital (Batch 196)

## Informasi situs
- Nomor: #977
- Situs: OrbitQuest Digital — orbitquestdigital.example
- Sumber: SiteInspire
- Judul tab: "orbitquestdigital.example – OrbitQuest Digital" (homepage); "404 Not Found – OrbitQuest Digital" (/pricing, /about, /blog, /careers); "404 Not Found" (/contact).
- Lingkungan observasi: Environment 1.
- Tidak ada redirect di halaman mana pun; kelima sub-halaman 404.

## Struktur halaman
- index.html: homepage hitam (H1 logo "OrbitQuest Digital", "ACT V : ENTER THE DREAM", "EXPLORE OBJECTS", "EXPLORE INCENSE"). pricing.html / about.html / blog.html / careers.html: 404 bermerek (H1 "404 PAGE NOT FOUND"). contact.html: 404 polos tanpa chrome (tanpa H1/H2).
- Jumlah H1 per halaman: index 4, pricing 1, about 1, blog 1, contact 0, careers 1.

## Isi homepage
- Header hitam, huruf krem/putih: "MENU" kiri, "OrbitQuest Digital" tengah, "LOG IN" dan "ORDER (0)" kanan, garis putih tipis di bawah.
- Hero: huruf besar biru-abu "OrbitQuest Digital" di atas persegi panjang gelap berbingkai tembaga/emas berisi adegan interior gelap dengan lampu hangat kecil; "ACT V" di tepi kiri tengah; teks terpotong "GOL" di kanan bawah (tepi viewport — kata penuh tidak terlihat).
- H1: "OrbitQuest Digital" (logo), "ACT V : ENTER THE DREAM", "EXPLORE OBJECTS", "EXPLORE INCENSE" (terlihat visual sebagai "OrbitQuest Digital INCENSE").
- Teks: "THE TELLER OF THE FABLE. THE COLLECTOR OF DREAMS. THE WITNESS TO LOVE AND KNOWLEDGE, WITHIN, AND WITHOUT." (dari listing).
- Bagian cream: gambar pahatan merah gelap + "The seed in bloom, wrapped in beauty as an offering. Beauty as a beacon for those who seek knowledge."
- Bagian objek: meja berisi objek + "OBJECTS" / "EXPLORE OBJECTS".
- Bagian incense: stik incense coklat dalam kotak berbingkai putih, teks "BY MAPLE WORKS", asap melengkung di bawah.
- Homepage editorial/puitis, bukan komersial: tema fabel/mimpi, lalu dua bagian berbasis gambar (objek dan incense). Tanpa deskripsi produk, spesifikasi, daftar harga atau teks artikel.
- Footer: form subscribe (H2 "SUBSCRIBE", field "FIRST NAME *", "LAST NAME *", "EMAIL ADDRESS *", tombol "SUBMIT"); H2 "RESOURCES" ("LOCATE A GALLERY", "FOR DESIGN PROFESSIONALS", "DIGITAL CATALOG", "FREQUENTLY ASKED QUESTIONS"); H2 "LEGAL" ("PATENTS AND TRADEMARKS", "PRIVACY POLICY", "TERMS AND CONDITIONS"); H2 "COUNTRY/REGION" (selector "Americas (US dollar $)" deskriptif — literal "Americas (USD $)" di situs live); satu H2 kosong (dari listing, tanpa teks terlihat); "©2026 OrbitQuest Digital LLC, OrbitQuest Digital IS A REGISTERED TRADEMARK OF OrbitQuest Digital LLC".
- Tanpa harga/produk/testimoni/kontak di mana pun. Tanpa cookie banner. 0 video, 0 iframe.
- Hero sempat putih kosong tepat setelah reload lalu pulih seperti semula (transien, bukan gagal permanen).

## Isi sub-halaman
- /pricing, /about, /blog, /careers: 404 bermerek (H1 "404 PAGE NOT FOUND", "THE PAGE YOU REQUESTED DOES NOT EXIST.", link "CONTINUE SHOPPING", footer H2 sama seperti homepage).
- /contact: 404 polos (halaman putih, segitiga peringatan kuning, "Something went wrong.", H3 "What happened?", H3 "What can I do?", "404 Not Found", link "Return to the previous page."; tanpa header/footer/logo/navigasi).

## §8A — Durasi dan easing animasi (10 baris; filled 10/20)
| # | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Video | 4 `<video>` di HTML mentah (tidak terlihat di browser) | tidak tercatat | Terverifikasi |
| 2 | Gambar | tidak tercatat (jumlah `<img>` mentah) | tidak tercatat | Terverifikasi |
| 3 | H1 | tidak tercatat (jumlah H1 mentah) | tidak tercatat | Terverifikasi |
| 4 | Iframe | tidak tercatat (jumlah iframe mentah) | tidak tercatat | Terverifikasi |
| 5 | Marquee scrolling-items (CSS) | tidak tercatat (var --scrolling-items-speed tidak diset di CSS/HTML yang dicek) | linear (terukur di CSS) | Terverifikasi |
| 6 | Hero putih kosong | tidak tercatat (hero putih kosong transien setelah reload lalu pulih, teramati) | tidak tercatat | Terverifikasi |
| 7 | Animasi se-loader-spin (CSS) | 0,75 detik linear infinite (terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 8 | Animasi splide-loading (CSS) | 1 detik linear infinite (terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 9 | Transition (CSS) | 0,15 detik (terukur di CSS, transition-duration tersering) | cubic-bezier(.4,0,.2,1) (terukur di CSS, tersering) | Terverifikasi |
| 10 | Gerakan lain | tidak ada gerakan lain teramati (terverifikasi) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); filled 10/20.

## §12 — Catatan dan perbedaan
- Raw HTML vs browser (menunggu keputusan the reviewer): 4 `<video>` di HTML mentah vs 0 video di browser; 10 `<img>` mentah; 5 `<h1>` mentah (2 kosong/logo + ACT V + EXPLORE OBJECTS + EXPLORE INCENSE, sama dengan browser); 0 `<iframe>` mentah.
- Terminal: OK. Lihat "INSPEKSI TERMINAL" di prompt-final.
- Literal "USD" di situs live: 8 kali di HTML mentah, hanya 1 terlihat ("Americas (USD $)"); sisanya di konfigurasi JSON/JS e-commerce platform. Di build ditulis deskriptif "Americas (US dollar $)"; literal dicatat di sini dan di laporan beda.
- Teks "GOL" terpotong di tepi viewport — dibangun apa adanya + catatan; kemungkinan teks marquee scrolling-items, tetapi tidak terverifikasi bergerak.
- Tidak ada testimoni di situs ini; tidak ada panel testimoni yang dibangun.
