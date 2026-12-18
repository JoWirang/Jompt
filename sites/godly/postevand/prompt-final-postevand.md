# PROMPT FINAL — Alder Systems East

Buat replika 1:1 situs Alder Systems East (https://aldersystemseast.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Area di bawah header blank putih, lalu gambar hero muncul | Load | Saat first load, area di bawah header mula-mula blank putih, lalu gambar hero muncul | hero fade-in opacity 0,4 detik ease (.home-scroll__hero) | Terverifikasi |
| 2 | Gambar karton berubah orientasi/posisi saat scroll | Scroll | Saat scroll, gambar karton berubah orientasi dan posisi | video section 3 scroll-driven (data-ref-home-scroll; muted+playsInline, tanpa autoplay) | Terverifikasi |
| 3 | Karton terpisah menjadi tampilan exploded CAP / CARTON / LINING | Scroll | Saat scroll lanjut, karton terpisah menjadi tampilan exploded berlabel CAP, CARTON, LINING | video section 3 scroll-driven (muted+playsInline, tanpa autoplay); transisi transform 0,4 detik ease | Terverifikasi |
| 4 | Dialog newsletter muncul / fading in setelah load | Load | Dialog newsletter muncul setelah load; di /pricing terlihat samar/fading in, di /about, /blog, dan /careers terlihat penuh | teks dialog tidak ada di HTML mentah (di-render JS); transisi opacity situs 0,2–0,4 detik ease | Terverifikasi |
| 5 | Tautan header (SHOP / IMPACT / 3% PLEDGE / WHOLESALE) | Klik | Tautan header tidak diklik — tujuannya tidak terverifikasi | header banner position:fixed; transisi umum situs opacity 0,2 detik / transform 0,4 detik ease (tidak ada durasi khusus tautan di CSS) | BELUM terverifikasi |
| 6 | Tombol "Subscribe" / kontrol close dialog | Klik | Tombol "Subscribe" dan kontrol close dialog tidak diklik — pengiriman newsletter dan penutupan dialog tidak terverifikasi | transisi opacity dialog 0,2–0,4 detik ease; dialog .newsletter-form position:fixed di tengah | BELUM terverifikasi |
| 7 | Tautan produk di shop | Klik | Tautan produk tidak diklik — harga di halaman produk tidak terverifikasi | hover kartu produk translateY(-4rem), transform 0,4 detik ease | BELUM terverifikasi |
| 8 | Tautan "Go back to home" di halaman 404 | Klik | Tautan "Go back to home" tidak diklik — tujuannya tidak terverifikasi | transisi umum situs opacity 0,2 detik / transform 0,4 detik ease (tidak ada durasi khusus tautan di CSS) | BELUM terverifikasi |
| 9 | Tautan footer | Klik | Tautan footer (Carton, Bottle, Wholesale, Water, Packaging, B Corp, Grievance, 3% Pledge, Privacy policy, Terms of service, Smiley Report, Contact us, Instagram, LinkedIn, Newsletter) tidak diklik — tujuannya tidak terverifikasi | transisi umum situs opacity 0,2 detik / transform 0,4 detik ease (tidak ada durasi khusus tautan di CSS) | BELUM terverifikasi |
| 10 | Cookie dialog | Load | Tidak ada cookie dialog yang terlihat di kunjungan ini | 0 elemen dialog cookie di HTML mentah (consent Shopify diinjeksikan JS; hanya blok style #shopify-buyer-consent) | TIDAK ada |
| 11 | Loader / spinner | Load | Tidak ada teks loader atau spinner yang terlihat di kunjungan ini | 0 'loader' di CSS tema (loader hanya di CSS checkout Shopify, bukan situs) | TIDAK ada |
| 12 | Video hero | Load | Tidak ada video yang terlihat memutar di homepage | 4 <video> di HTML mentah; 1 autoplay+loop+muted+playsInline (section 5 mobile); video section 3 scroll-driven tanpa autoplay | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 5 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://aldersystemseast.example — dicek terminal 27 Nov 2026, homepage 157.339 byte, CSS 2 file, total 63.487 karakter (app.css 49.675 + accelerated-checkout-backwards-compat.css 13.812, file checkout Shopify).
- Font: Nimbus Sans D OT (400/700, woff2 nimbus-sans-d-ot-400.woff2 / -700.woff2), fallback "Helvetica Neue"/Helvetica/Arial.
- Warna token: #121212, #000000, #ffffff, #f0f1ef, #d7d9d3, #dedede, #1990c6, #7ca7ce.
- Prompt box / elemen utama: tidak ada prompt box. Header banner .banner position:fixed (top 0,8rem). Dialog newsletter .newsletter-form position:fixed di tengah (left 50%, top 50%, translate(-50%,-50%)). Tidak ada H1 di HTML mentah. Root font-size 62,5% (1rem = 10px).
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber CSS/HTML |
| Hero fade-in (.home-scroll__hero) | opacity 0,4 detik | ease | app.css: transition:opacity .4s var(--easing-default) |
| Gambar lazy-load | opacity 0,2 detik | ease | app.css: .js img[loading=lazy] transition:opacity var(--duration-fast) var(--easing-default); --duration-fast:.2s |
| Hover kartu produk (.link-card__details) | transform 0,4 detik | ease | app.css: transition:transform var(--easing-default) .4s; hover translateY(-4rem) |
| Transisi umum | opacity 0,2 detik / width 0,2 detik | ease | app.css |
| Marquee bawah | digerakkan JS (data-behavior="marquee"); tidak ada animasi marquee di CSS | — | app.css: .marquee hanya overflow:hidden, tanpa @aldersystemseast |
| Video | 4 <video> di HTML mentah; 1 autoplay+loop+muted+playsInline (section 5 mobile); video section 3 scroll-driven (data-ref-home-scroll, muted+playsInline, tanpa autoplay) | — | HTML mentah |
| CSS checkout Shopify (BUKAN situs) | shopify-dash 1,4 detik ease-in-out infinite; shopify-rotator 1,4 detik linear infinite; skeleton 4 detik ease infinite | — | accelerated-checkout-backwards-compat.css — nilai checkout Shopify, TIDAK dipetakan ke §8A |
- Layout & mobile: breakpoint min-width 1024px (116x) / 768px / 1440px / 375px / 2048px; teks marquee 5,6rem (56px); prefers-reduced-motion: reduce ada (1 aturan).
- Yang BELUM TERAMATI: 0 'loader' di CSS tema (loader hanya di CSS checkout Shopify); teks dialog newsletter tidak ada di HTML mentah (di-render JS); 0 elemen dialog cookie di HTML mentah (consent Shopify diinjeksikan JS; hanya blok style #shopify-buyer-consent); tidak ada durasi khusus tautan header/footer di CSS (hanya transisi umum situs).
