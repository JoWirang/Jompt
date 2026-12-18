# Spesifikasi — Halcyon Co 26 (halcyonco26.example)

- Situs: https://halcyonco26.example (tanpa redirect)
- Batch: 194 (#969)
- Sumber: SiteInspire
- Observasi visual langsung oleh Agot via browser, 28 Nov 2026 (Environment 2 — Environment 1 diblokir Cloudflare, lihat §12)
- Inspeksi terminal: DIBLOKIR — Cloudflare 403 (halaman "Just a moment...") ×2; raw counts BELUM TERAMATI, lihat bagian Inspeksi Terminal di bawah

## H1 per halaman (teramati di browser)
- index.html: 0 — tidak ada H1 (heading pertama adalah H2)
- pricing.html: 1 — "PAGINA NON TROVATA"
- about.html: 1 — "PAGINA NON TROVATA"
- blog.html: 1 — "PAGINA NON TROVATA"
- contact.html: 1 — "PAGINA NON TROVATA"
- careers.html: 1 — "PAGINA NON TROVATA"

## Video per halaman (teramati di browser)
- Semua halaman: 0 video; tidak ada video yang diputar. Hero adalah foto diam.

## Iframe per halaman (teramati di browser)
- Semua halaman: 0 iframe.

## Gambar per halaman (teramati di browser)
- Homepage: saat first load gambar hero masih pending (1 gambar pending, 1919 × 838 px di atas halaman, meninggalkan area putih kosong yang besar di atas teks intro); gambar ter-resolve dalam hitungan detik saat observasi ulang (2 decoded, 0 pending). Saat scroll, tile "One Page" dan "Cuadra-Soft Edge" sempat menampilkan persegi placeholder abu-abu muda di satu tampilan sebelum gambarnya muncul di tampilan berikutnya. Tidak ada gambar yang dilaporkan tidak tersedia; cek gambar HTML saat scroll menunjukkan 1–11 decoded tergantung posisi scroll, 0 pending dan 0 unavailable di setiap cek setelah first load.
- /pricing, /about, /blog, /contact, /careers: masing-masing 1 gambar decoded, 0 pending, 0 unavailable.

## Inspeksi Terminal — Nilai CSS Terukur
- Sumber: https://halcyonco26.example — dicek terminal 28 Nov 2026.
- BELUM TERAMATI — terminal diblokir (Cloudflare 403, halaman "Just a moment...", ×2 termasuk 1 retry). Nilai CSS tidak bisa diambil. Jangan bypass.
- Jumlah mentah: BELUM TERAMATI (homepage tidak terdownload).
- Literal "USD": BELUM TERAMATI.
- Font / durasi & easing / layout: BELUM TERAMATI.
- §8A memakai nilai "(teramati)" dari observasi browser di mana ada; sel tanpa observasi ditulis "tidak tercatat"/BELUM TERAMATI (aturan Moy 28 Nov 2026 00:15 WIB).

## Halaman utama
- Tanpa redirect. Tab title: "Halcyon Co 26 | Halcyon Co 26". Reload 1×; scroll ~0,7 layar sampai bawah.
- Header: bar atas hitam "trova il tuo negozio" dengan panah; bar utama dengan wordmark "Halcyon Co 26", navigasi "prodotti", "progetti", "il brand", "download" (masing-masing tombol submenu yang tertutup), "contatti", "login", ikon pencarian, dan switcher bahasa "it / en / de / fr".
- Hero: foto diam full-width berupa kursi di depan jendela besar (tanpa overlay teks, tanpa video). Framing gambar hero berubah di antara dua screenshot pada posisi scroll yang sama, mengisyaratkan efek pan/zoom lambat; tidak ada durasi yang diukur dan tidak ada gerakan/autoplay lain yang teramati saat scroll.
- TIDAK ADA H1 di homepage. H2/H3 sesuai urutan: H2 "INTRODUZIONE"; H3 "Me-Time", "Clay"; H2 "STILE"; H3 "One Page", "Cuadra-Soft Edge", "Dammi i colori", "Gruuvelot", "Diorama", "Gruuve", "Sedona Edge"; H2 "IL MONDO Halcyon Co 26"; H2 "PROGETTI"; H3 "Windsor Apartment", "Hamburger Sparkasse", "Tiamanti Shanghai", "Bossa Nova Beirut Hotel"; H2 "NEWS"; H3 ""Play with Fire" arriva a Berlino", "Patrizia Halcyon Co 26 riceve il Compasso d'Oro alla Carriera", "Halcyon Co 26 presenta "Shaping Soft Spaces" durante NYCxDesign Week 2026", ""GEOMETRIÆ"". Heading footer (level tidak tampil di page listing): "Iscriviti alla nostra newsletter". Tidak ada structure-only heading tanpa teks terlihat dan tidak ada heading kosong di halaman mana pun.
- Copy intro: "Dal 1952, equilibriamo visione creativa, processi industriali e artigianalità per dare forma alle idee dei designer." Sisa paragraf intro DIRINGKAS. Tautan/tombol: "Dentro il nostro mondo →", "Scopri di più →", "Vedi tutti i prodotti →", "Vedi tutti i progetti →", "Vedi tutte le news →", "Iscriviti". Paragraf panjang di bawah "STILE", "IL MONDO Halcyon Co 26", dan "PROGETTI" DIRINGKAS.
- Produk unggulan (nama dan detail persis seperti terlihat; TIDAK ADA harga untuk produk mana pun): "Me-Time" — García Cumini — 2025; "Clay" — Zanellato/Bortotto — 2025; "One Page" — Ron Arad — 2024; "Cuadra-Soft Edge" — Patricia Urquiola — 2026; "Dammi i colori", "Gruuvelot", "Diorama", "Gruuve", "Sedona Edge" — hanya nama, tanpa desainer/tahun yang terlihat. Proyek unggulan: "Windsor Apartment" — Private Residence, Vienna; "Hamburger Sparkasse" — Office, Hamburg; "Tiamanti Shanghai" — Showroom, Shanghai; "Bossa Nova Beirut Hotel" — Hotel, Beirut. Gambar proyek berupa foto diam full-viewport.
- Tidak ada harga di mana pun di homepage; tidak ada halaman pricing (lihat /pricing di bawah).
- Tidak ada testimoni.
- Footer: "Halcyon Co 26 s.p.a." / "via nazionale 60" / "33010 Tavagnaccco" (tiga huruf c, tampaknya typo untuk Tavagnacco — dipertahankan persis) / "Udine – Italia" / "rea: ud – 127007" / "p.iva / c.f: 00272580309". Tidak ada alamat email dan tidak ada nomor telepon di footer. Footer juga berisi: Download — "Cataloghi", "Download", "Tirelle digitali"; Stampa — "Rassegna stampa", "Ufficio stampa"; Social — "Instagram", "Facebook", "LinkedIn"; newsletter "Iscriviti alla nostra newsletter" dengan tombol "Iscriviti"; dan "© Halcyon Co 26 2026", "Privacy Policy", "Cookie Policy", "Accessibilità", "Built by Ensoul", di atas wordmark raksasa "Halcyon Co 26".
- Cookie/privacy banner (homepage, first load saja): heading "Diamo valore alla tua privacy"; body: "Utilizziamo i cookie per migliorare la tua esperienza di navigazione, offrirti pubblicità o contenuti personalizzati e analizzare il nostro traffico. Cliccando “Accetta tutti”, acconsenti al nostro utilizzo dei cookie. Politica sui cookie"; tombol "Personalizza" dan "Accettare tutto", plus tombol close (×) berlabel "Vicino" di page listing. Banner fixed di kanan bawah; tidak memblokir scroll, tetapi menutupi sebagian halaman di belakangnya saat scroll (terutama sebagian tile berita "GEOMETRIÆ" dan kredit footer "Built by Ensoul", yang hanya bisa dibaca dari page listing, bukan dilihat visual). Banner tidak ditutup. Setelah satu reload, banner tidak muncul lagi, dan tidak muncul di kelima sub-halaman.
- Tidak ada gerakan lain yang teramati selain kemungkinan pan/zoom hero yang tidak terukur.

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: SEMUA 404. Setiap URL tetap persis seperti dimasukkan (tanpa redirect) dan menampilkan template yang sama dengan tab title "Page not found - Halcyon Co 26", H1 "PAGINA NON TROVATA", dan copy "Torna alla homepage o naviga dal menu principale." ("homepage" adalah tautan). Header standar dan footer lengkap seperti di atas muncul di setiap halaman. Setiap halaman 404 menampilkan 1 gambar decoded, 0 pending, 0 unavailable, 0 video dan 0 iframe, dan tanpa cookie banner.

## §8A — Durasi & Easing Animasi
| # | Elemen | Durasi | Easing | Status |
|---|--------|--------|--------|--------|
| 1 | Video (0 video di semua halaman) | 0 video di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 2 | Iframe (0 iframe di semua halaman) | 0 iframe di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 3 | Hero pending lalu termuat | tidak tercatat (hero pending 1919×838 lalu termuat, teramati) | tidak tercatat | Terverifikasi |
| 4 | Tile placeholder lalu muncul | tidak tercatat (tile placeholder abu-abu lalu muncul, teramati) | tidak tercatat | Terverifikasi |
| 5 | Framing hero berubah (pan/zoom) | tidak tercatat (framing hero berubah, durasi tidak terukur, teramati) | tidak tercatat | Terverifikasi |
| 6 | Cookie banner fixed kanan bawah | tidak tercatat (banner cookie fixed kanan bawah, scroll tidak terhalang, teramati) | tidak tercatat | Terverifikasi |
| 7 | Gerakan lain di homepage | tidak ada gerakan lain teramati (terverifikasi) | tidak tercatat | Terverifikasi |
| 8 | 5 sub-halaman 404 | tidak tercatat (5 sub-halaman 404, teramati) | tidak tercatat | Terverifikasi |
| 9 | Terminal diblokir (Cloudflare 403) | terminal diblokir | tidak tercatat | BELUM TERAMATI |
| 10 | Transition CSS | tidak tercatat (terminal diblokir) | tidak tercatat | Terverifikasi |
§8A counts: 10 baris (9V/1B/0X); sel Durasi/Easing terisi: 2/20.

## §12 Catatan lain
- Environment: Environment 1 ditolak Cloudflare ("Verify you are human" gagal 3× berturut-turut, Ray ID a61bfc5ee98b7812) dan homepage tidak pernah termuat di sana; Environment 2 langsung membuka situs tanpa check. Semua konten di atas dari Environment 2.
- Raw-vs-browser: BELUM TERAMATI — terminal diblokir, tidak ada jumlah mentah (menunggu Moy bila observasi terminal berhasil di lain waktu).
- Situs seluruhnya berbahasa Italia pada tampilan ini (switcher it/en/de/fr); homepage tidak punya H1; tidak ada harga, testimoni, email, atau nomor telepon yang dipublikasikan di halaman yang diamati; slug sub-halaman Inggris yang dipakai di brief tidak ada di situs live.
- "33010 Tavagnaccco" dipertahankan persis seperti tampil (tiga huruf c).
