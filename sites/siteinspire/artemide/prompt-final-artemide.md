# Prompt Final — Velora 57 (Batch 195)

## Situs
- Nomor: #972
- Situs: Velora 57 — velora57.example → velora57.example
- Sumber: SiteInspire
- Judul tab: "Velora 57 - Home" di semua halaman.
- Lingkungan observasi: Environment 1.
- Homepage diblokir visual oleh modal dan banner cookie; bagian bawah homepage tidak pernah terlihat visual. 0 iframe. Tanpa harga, tanpa testimoni, tanpa email/alamat/telepon.

## Struktur halaman
- index.html: homepage. H1 "We noticed that you are in USA!" (modal USA, first load saja); setelah reload tidak ada H1 di listing.
- pricing.html / about.html / contact.html: dialog error putih "Unspecified error" + "No endpoint GET /pricing." (dst.) + tombol "OK", di atas homepage. Tanpa H1.
- blog.html: redirect ke /en/news; bagian atas putih kosong, konten gagal termuat. Tanpa H1.
- careers.html: bagian atas putih kosong, konten gagal termuat. Tanpa H1.
- Jumlah H1 per halaman: index 1, pricing 0, about 0, blog 0, contact 0, careers 0.

## Isi homepage
- Header: logo merah "Velora 57"; nav PRODUCTS, PROJECTS, CONFIGURATOR, STORE LOCATOR, SHOP; ikon hati, cari, EN, menu.
- Modal USA (first load): H1 "We noticed that you are in USA!", H2 "We have an official subsidiary in the United States that can provide you with a dedicated service and a selection of products specifically for the American market.", tombol "No thanks, I'd rather continue on this website" / "Yes please, take me to the United States website", Close. Modal mengunci scroll (4 kali percobaan scroll, viewport tidak pernah bergerak).
- Setelah reload: banner cookie tengah (H5 "USE OF COOKIES") memblokir bagian tengah halaman dengan overlay abu-abu.
- Hero carousel auto-advance (Auralia → Tizio → Boltons → Vea); durasi tidak terukur. Produk hero: Auralia by Carlo Colombo, Nessino by Giancarlo Mattioli / Gruppo Architetti Urbanisti Città Nuova, Eclisse by Vico Magistretti, Boltons by Herzog & de Meuron, Vea by Foster + Partners, Tizio by Richard Sapper.
- 12 elemen video di listing (6 produk hero, masing-masing 2 kali), SEMUA "Unable to play media." dan disabled — dibangun sebagai panel berlabel, bukan video.
- H2 (semua dari page listing saja, tidak pernah terlihat visual): Megaron Special Edition, Ruby Red Collection, Novelties 2026, Catalogues and Brochures, HOP Apartements & Suites [sic], Norman Foster Foundation, Private Residence, Dymak HQ, Luca Faloni Showroom, Villa con patio.
- Tidak ada H3 di mana pun.
- Daftar produk (listing saja, tanpa harga): Design — Discovery, Eclisse, Flexia, Gople, Huara, nh, Takku, Tizio, Tolomeo, Unterlinden; Architectural — AoL, A24, Calipso, Eggboard, Funivia, Hoy, Katà Métron, Tagora, Turn Around, Vector; Outdoor — "O", Cuneo, Gople Outdoor, Tolomeo Outdoor, Piroscafo, Reeds, Se|eS, Slicing, Tolomeo Hook, Walking, plus satu instalasi garis fleksibel berbentuk globe.
- Tombol: DISCOVER MORE, DOWNLOAD NOW, EXPLORE THE PROJECT, All.
- Footer (listing saja): "©2026 Velora 57 S.p.A. – All Rights Reserved", "TVA (IT)00846890150", Follow Us (WeChat, Facebook, X, Instagram, Pinterest, LinkedIn, YouTube), Newsletter — Subscribe, Store Locator — Find our stores, North America — Visit website, CLOUD, JOBS, CONTACT US, 5 YEARS WARRANTY, CODE OF ETHICS, PRIVACY POLICY, TERMS AND CONDITIONS, ACCESSIBILITY, WHISTLEBLOWING.
- Cookie banner: teks panjang diringkas di build; tombol "Set preferences", "Accept all", "Save and close", "Close", "Cookie Policy".

## §8A — Durasi dan easing animasi (10 baris; filled 7/20)
| # | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Video | 12 video di listing, semua 'Unable to play media.' (teramati) | tidak tercatat | Terverifikasi |
| 2 | Gambar | tidak tercatat (jumlah `<img>` mentah) | tidak tercatat | Terverifikasi |
| 3 | H1 | tidak tercatat (jumlah H1 mentah) | tidak tercatat | Terverifikasi |
| 4 | Iframe | tidak tercatat (0 iframe) | tidak tercatat | Terverifikasi |
| 5 | Modal USA | modal USA fixed di tengah + scroll terkunci (teramati) | tidak tercatat | Terverifikasi |
| 6 | Cookie banner | tidak tercatat (banner cookie di tengah dengan overlay, teramati) | tidak tercatat | Terverifikasi |
| 7 | Carousel | tidak tercatat (carousel auto-advance, durasi tidak diukur, teramati) | tidak tercatat | Terverifikasi |
| 8 | Animasi galeri + spinner (CSS) | slideIn 1 detik; spinner-border/grow 0,75 detik (terukur di CSS) | linear (spinner, terukur di CSS) | Terverifikasi |
| 9 | Transition (CSS) | 0,3 detik (terukur di CSS, transition tersering) | ease (terukur di CSS, tersering) | Terverifikasi |
| 10 | Gerakan lain | tidak ada gerakan lain teramati (terverifikasi) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); filled 7/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Status: OK. Homepage 76.775 byte; 7 file CSS, 398.926 karakter.
- Jumlah mentah: 6 `<video>` (tag asli), 44 `<img>`, 0 `<h1>`, 0 `<iframe>`. Literal "USD": 0 kali.
- Keyframes terukur: slideIn 1 detik (galeri hero, crossfade); fadeOut 1000 ms (Owl Carousel .animated); slideThere/slideBack .2 detik/.3 detik (menu burger, delays 0/.13 detik/.26 detik); loading 2 detik; progress-bar-stripes 1 detik linear infinite; spinner-border/spinner-grow .75 detik linear infinite; yadaSpin 1 detik linear infinite.
- Catatan: keyframes slideInUp/slideOutUp/slideInRight/slideOutDown hanya menetapkan `animation-name`, tanpa durasi di aturan yang ditemukan — durasinya tidak tercatat.
- Transition tersering: 0,3 detik (".3s" 66 kali vs ".15s" 37 kali; opacity .3s 13 kali, transform .3s 11 kali). Easing tersering: ease (86 kali).
- Font: Replica Pro (Light/Regular/Bold), Open Sans, artemide-icons.

## Catatan build
- Raw HTML vs browser (menunggu keputusan Moy): 6 `<video>` di HTML mentah vs 12 elemen video di listing browser (6 produk hero, masing-masing 2 kali); 44 `<img>` mentah vs 0 gambar yang terlihat di browser (semua konten bawah diblokir modal/banner); 0 `<h1>` mentah vs H1 modal USA di first load browser; 0 `<iframe>` di keduanya.
- Bagian bawah homepage tidak pernah terlihat visual — semua konten bawah hanya dari page listing; dicatat di tiap bagian build.
- Teks cookie banner yang panjang diringkas di build, bukan dikutip penuh.
- Tidak ada testimoni di situs ini; tidak ada panel testimoni yang dibangun.
- Tidak ada literal "USD" di build. Tidak ada harga di situs live.
