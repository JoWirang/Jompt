# Prompt Final — Bramble Labs 636 (Batch 197)

## Informasi situs
- Nomor: #982
- Situs: Bramble Labs 636 — bramblelabs636.example
- Sumber: SiteInspire
- Judul tab: "Bramble Labs 636" (homepage); "Not Found" (/pricing, /about, /blog, /careers); "Contact Bramble Labs 636 | Design & Product Inquiries" (/contact).
- Lingkungan observasi: Environment 1.
- Redirect: homepage bramblelabs636.example → bramblelabs636.example; tidak ada redirect lain (404 tidak redirect ke homepage).

## Struktur halaman
- index.html: homepage (H1 "Bramble Labs 636 - Bramble Labs 636" dari listing; H3 proyek; H2 "Bramble Labs 636"). pricing.html / about.html / blog.html / careers.html: 404 situs (H2 "PAGE NOT FOUND", TANPA H1). contact.html: halaman Contact (TANPA heading di listing).
- Jumlah H1 per halaman: index 1, pricing 0, about 0, blog 0, contact 0, careers 0.

## Isi homepage
- Header: kiri "APPROACH", "PORTFOLIO", "STORY", "AFFILIATES"; tengah wordmark kecil "Bramble Labs 636"; kanan "CONTACT", "SEARCH".
- Grid masonry foto proyek besar di atas putih, dengan gambar tengah besar ber-caption "Onuki Athens". Teks "MOVE MOUSE" di dekat tengah bawah.
- H1 "Bramble Labs 636 - Bramble Labs 636" (listing; wordmark terlihat kecil di atas, bukan heading besar — dibangun sebagai H1 + panel catatan). H3 proyek: "THE ARCHER", "Onuki Athens", "THE ACADEMY", "TIGERMOTH", "THE WANDERER", "THE LOST EXPLORER", "JW MARRIOTT", "THE PENINSULA". H2 "Bramble Labs 636".
- Catatan tulisan tangan di kiri bawah, sebagian terpotong tepi viewport, mengajak pengunjung masuk ke cerita studio — hanya sebagian terlihat dan tidak ada di listing (mungkin teks gambar), jadi kalimat lengkapnya tidak dikutip.
- Homepage awal putih kosong (0 elemen, 0 gambar) untuk tiga tampilan berurutan sebelum grid muncul setelah scroll; setelah reload muncul loading screen "Bramble Labs 636" di tengah sebelum grid tampil penuh. Grid tampak berulang/siklus (Onuki Athens muncul lagi di tengah); TIDAK ADA footer yang tercapai dan listing homepage tidak memuat elemen footer.
- Tanpa harga, produk, testimoni, banner cookie. 0 video terlihat di browser, 0 iframe terlihat di browser. Gambar: 9 decoded di tampilan homepage (10 setelah reload), 0 pending, 0 unavailable.

## Isi sub-halaman
- /pricing, /about, /blog, /careers: 404 situs (H2 "PAGE NOT FOUND", "The page you are looking for doesn't exist or has been moved", link "BACK HOME" dengan panah melingkar; tanpa navigasi). /careers sempat putih kosong untuk dua tampilan sebelum 404 tampil.
- /contact: halaman distinct (latar coklat; foto kiri ber-caption "INFORMATION DESK"; kartu form putih kanan berjudul "I would like to" — level heading tidak terkonfirmasi, dibangun sebagai teks biasa + catatan; "NEW_YORK" dan "TORONTO", jam "04:08 PM"; tombol "GET IN TOUCH", "START A PROJECT", "CREATE A PRODUCT"; field "FIRST NAME*", "LAST NAME*", "EMAIL*", "COMPANY*", "INQUIRE TYPE", "TELL US ABOUT YOUR INQUIRY*", "UPLOAD FILE", tombol "SUBMIT"; area index/footer: "INDEX", "SPACES", "PRODUCT", "TEAM & CAREERS", "GEORGE & GLENN", "TIMELINE", "TERMS", "NEW_YORK", "TORONTO", "66 WHITE STREET 3F NY 10013", "+1 212 226 0808", "SOCIAL", "INSTAGRAM", "LINKEDIN", "PINTEREST", "Bramble Labs 636 ©2026"; TANPA email terlihat; TANPA heading di listing).

## §8A — Durasi dan easing animasi (10 baris; filled 8/20)
| # | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Video | 1 `<video>` di HTML mentah (placeholder Webflow, src bukan file video; tidak terlihat di browser) | tidak tercatat | Terverifikasi |
| 2 | Gambar | tidak tercatat (jumlah `<img>` mentah) | tidak tercatat | Terverifikasi |
| 3 | H1 | tidak tercatat (jumlah H1 mentah) | tidak tercatat | Terverifikasi |
| 4 | Iframe | tidak tercatat (jumlah iframe mentah) | tidak tercatat | Terverifikasi |
| 5 | Homepage blank putih / loading screen | tidak tercatat (blank putih lalu grid muncul; loading screen hilang sendiri, durasi tidak diukur, teramati) | tidak tercatat | Terverifikasi |
| 6 | Grid berulang/siklus | tidak tercatat (grid tampak berulang, durasi tidak diukur, teramati) | tidak tercatat | Terverifikasi |
| 7 | Animasi splide-loading (CSS) | 1 detik linear infinite (terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 8 | Animasi spin (CSS) | 0,8 detik linear infinite (terukur di CSS, Webflow default) | linear (terukur di CSS) | Terverifikasi |
| 9 | Transition (CSS) | 0,5 detik (terukur di CSS, transition tersering) | cubic-bezier(.19,1,.22,1) (terukur di CSS, tersering) | Terverifikasi |
| 10 | Gerakan lain | tidak ada gerakan lain teramati (terverifikasi) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); filled 8/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Status: OK. Homepage 77.279 byte; 2 file CSS, 140.078 karakter.
- Jumlah mentah: 1 `<video>` (placeholder Webflow, src "This is the default text value", bukan file video), 32 `<img>`, 0 `<h1>`, 1 `<iframe>` (GTM noscript). Literal "USD": 0 kali.
- Keyframes terukur: splide-loading 1 detik linear infinite (spinner); spin 0,8 detik linear infinite (Webflow default).
- Transition terukur: border-color 0,5 detik (4 kali); background-color 0,4 detik (3 kali); opacity 0,5 detik; transform 0,6 detik; all 0,3 detik; all 0,2 detik; height 0,5 detik; transform 1 detik / 0,75 detik / 0,9 detik cubic-bezier(.19,1,.22,1). Transition tersering: 0,5 detik. Easing tersering: cubic-bezier(.19,1,.22,1) (4 kali).
- Font: Austin Light, Miera, Generalgrotesquemono.
- JS: GSAP 3.15.0 + ScrollTrigger dimuat (grid bergerak mengikuti scroll); durasi tidak terukur di CSS.

## Catatan build
- Raw HTML vs browser (menunggu keputusan Moy): 1 `<video>` di HTML mentah (placeholder Webflow; 0 video terlihat di browser); 32 `<img>` mentah; 0 `<h1>` mentah (browser H1 dari listing); 1 `<iframe>` mentah (GTM noscript).
- Terminal: OK. Lihat "INSPEKSI TERMINAL" di prompt-final.
- H1 homepage hanya dari listing — dibangun sebagai H1 + panel catatan.
- "I would like to" di /contact levelnya tidak terkonfirmasi — dibangun sebagai teks biasa + catatan.
- Catatan tulisan tangan terpotong tidak dilengkapi kalimatnya.
- Tidak ada harga, produk, testimoni, atau banner cookie di situs ini; tidak ada panel testimoni yang dibangun.
