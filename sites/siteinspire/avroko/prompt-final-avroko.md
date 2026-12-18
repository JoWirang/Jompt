# Prompt Final — Ridgeline 52 (Batch 197)

## Informasi situs
- Nomor: #983
- Situs: Ridgeline 52 — ridgeline52.example
- Sumber: SiteInspire
- Judul tab: "Ridgeline 52 — Interior Design" (homepage); "Not Found" (/pricing, /blog, /careers); "Ridgeline 52 — About" (/about); "Ridgeline 52 — Contact" (/contact).
- Lingkungan observasi: Environment 1.
- Redirect: homepage ridgeline52.example → ridgeline52.example; tidak ada redirect lain.

## Struktur halaman
- index.html: homepage (H1 "Celebrating excellence and innovation in hospitality design"; H2, H3, H5). pricing.html / blog.html / careers.html: 404 situs (H2 "404 Error", TANPA H1). about.html: halaman About (H2, TANPA H1 di atas). contact.html: halaman Contact (H1 "NYC", "SF", "LON", "BKK").
- Jumlah H1 per halaman: index 1, pricing 0, about 0, blog 0, contact 4, careers 0.

## Isi homepage
- Latar krem; kiri atas wordmark "AVRO|KO"; kanan atas navigasi "About", "Work", "Services", "Awards & Press", "Culture", "Contact".
- H1 "Celebrating excellence and innovation in hospitality design" + link bergaris bawah "Explore Projects". Di kanan, blok kutipan pers kecil atribusi SURFACE (teks tidak dikutip — panel nama saja).
- Hero carousel 8 slide (foto restoran): label berubah antar observasi — "Oiji Mi" / "06 OF 08" saat load pertama, "La Méditerannée" / "02 OF 08" setelah reload, "Reading Room & Seneca" / "03 OF 08" di tampilan berikutnya — auto-advance, durasi TIDAK diukur.
- H2 "Awards & Press"; H5 "HOSPITALITY DESIGN"; H2 "Change Agents: The People Issue"; H5 "ANNOUNCEMENTS"; H3 "Ridgeline 52 named on Architectural Digest's AD100 2026 list"; H3 "Shangri-La Hotels: AvroKO-Designed Spaces at Shangri-La The Shard, London"; kutipan pers RHAPSODY (nama saja); link "View All".
- H2 "WILLIAM HARRIS: A Vision for the New Century at the Morgan Library & Museum".
- H2 "Ridgeline 52 World"; H3 "Brand Bureau", "Ridgeline 52 Hospitality Group", "HOST on Howard"; ringkasan: tiga bisnis terkait — studio branding, grup hospitality, dan lini furnitur/lighting.
- H2 "Selected Work"; H3 "Quality Bistro" (New York City), "Perry Lane Hotel" (Savannah), "Chief Chicago" (Chicago), "Nan Bei" (New York City); link "View All". Tanpa harga.
- H2 "JOIN OUR COMMUNITY" + tombol "Subscribe" (undangan langganan email untuk berita).
- Footer: H5 "New York", "London", "San Francisco", "Bangkok" (nama kota saja, tanpa alamat/email/telepon); link "PRIVACY POLICY", "SITEMAP", "Instagram", "Facebook", "LinkedIn", "Pinterest"; "©Ridgeline 52 2026" hanya dari listing.
- Loading screen krem layar penuh saat load pertama dan setelah reload: layar krem polos dengan angka persentase ("5%" lalu "100%"), hilang sendiri tanpa aksi. Setelah reload, area di bawah nav sempat blank krem sekitar 5 detik sebelum heading dan foto hero muncul. Gambar muncul progresif saat scroll (lazy loading).
- Tanpa harga, produk, banner cookie. 0 video, 0 iframe.

## Isi sub-halaman
- /pricing, /blog, /careers: 404 situs (grid foto interior hitam-putih, teks serif besar "404 Error" (H2) di tengah, link bergaris bawah "Back to Home"; tanpa header/nav). Ketiganya sempat tampil sebagai halaman putih kosong sebelum grid tampil.
- /about: halaman distinct (H2 "Connecting meaning and purpose through innovation in hospitality design.", TANPA H1 di atas; foto besar jendela melengkung/pemandangan kota dengan rak oval emas; paragraf pengantar singkat diringkas: studio menjelaskan pendekatannya terhadap desain hospitality).
- /contact: halaman distinct (kolom H1 "NYC", "SF", "LON", "BKK" + alamat & telepon: NYC "325 W 38th St, Floor 2, New York, NY 10018", "+1 212 226 8344"; SF "447 Sutter St, Suite 100, San Francisco, CA 94108", "+1 415 780 0181"; LON "17 Linen House, 253-258 Goswell Rd, London EC1V 7JL", "+44 (0) 113 8417580" (seperti ditampilkan); BKK "55/5 Soi Somkid, Ploenchit Rd, Bangkok 10330", "+66 95 592 9594"; baris kedua "New Projects", "Press", "Library", "General" dengan email "hello@ridgeline52.example", "hello@ridgeline52.example", "hello@ridgeline52.example", "hello@ridgeline52.example" — ditulis huruf besar persis seperti ditampilkan).

## §8A — Durasi dan easing animasi (10 baris; filled 7/20)
| # | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Video | 0 video teramati di browser (teramati) | tidak tercatat | Terverifikasi |
| 2 | Gambar | tidak tercatat (jumlah `<img>` mentah) | tidak tercatat | Terverifikasi |
| 3 | H1 | tidak tercatat (jumlah H1 mentah) | tidak tercatat | Terverifikasi |
| 4 | Iframe | tidak tercatat (jumlah iframe mentah) | tidak tercatat | Terverifikasi |
| 5 | Carousel hero auto-advance | tidak tercatat (slide berubah antar observasi, durasi tidak diukur, teramati) | tidak tercatat | Terverifikasi |
| 6 | Loading screen krem | sekitar 5 detik (area blank krem setelah reload lalu konten muncul, teramati) | tidak tercatat | Terverifikasi |
| 7 | Animasi spin (CSS) | 0,8 detik linear infinite (terukur di CSS, Webflow default) | linear (terukur di CSS) | Terverifikasi |
| 8 | Transition (CSS) | 0,2 detik (terukur di CSS, transition tersering) | ease-out / ease-in-out (terukur di CSS, masing-masing 3 kali) | Terverifikasi |
| 9 | Gambar lazy loading | tidak tercatat (gambar muncul progresif saat scroll, durasi tidak diukur, teramati) | tidak tercatat | Terverifikasi |
| 10 | Gerakan lain | tidak ada gerakan lain teramati (terverifikasi) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); filled 7/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Status: OK. Homepage 92.897 byte; 1 file CSS, 109.971 karakter.
- Jumlah mentah: 0 `<video>`, 24 `<img>`, 9 `<h1>`, 1 `<iframe>` (GTM noscript). Literal "USD": 0 kali.
- Keyframes terukur: spin 0,8 detik linear infinite (Webflow default, .w-lightbox-spinner).
- Transition terukur: opacity 0,2 detik ease-in-out (3 kali); all 0,4 detik (2 kali); filter 0,25 detik / 0,3 detik ease-out; color 0,2 detik ease-out; all 0,3 detik; background-color 0,1 detik, color 0,1 detik. Transition tersering: 0,2 detik. Easing: ease-out 3 kali, ease-in-out 3 kali (seri).
- Font: GT America, GT America Extended, Roslindale, Roslindale Deck Narrow.

## Catatan build
- Raw HTML vs browser (menunggu keputusan Moy): 0 `<video>` di HTML mentah; 24 `<img>` mentah; 9 `<h1>` mentah (item navigasi sebagai h1 + H1 terbelah di dua tag h1 + "Celebrating 20 Years..."; browser H1 = 1); 1 `<iframe>` mentah (GTM noscript).
- Terminal: OK. Lihat "INSPEKSI TERMINAL" di prompt-final.
- Kutipan pers SURFACE dan RHAPSODY: nama saja, teks tidak dikutip.
- Email /contact ditulis huruf besar persis seperti ditampilkan.
- Tidak ada harga, produk, atau banner cookie di situs ini; tidak ada panel testimoni yang dibangun.
