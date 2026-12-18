# Spesifikasi — Bramble Labs 31 (batch 216, #1078)

Situs: https://bramblelabs31.example — studio desain & digital (Manchester & Chester). Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (DIBLOKIR).

## §1 Ringkasan
- Homepage: header "● Design & Digital Studio" (kiri atas) + "Say Hello" (kanan atas); wordmark raksasa "Bramble Labs 31"; H1 "We're a design and digital studio. We deliver beautifully crafted brands and websites that help you grow."; H2 "We make a real effort to get to know you and your business.", "We're a small team with a strong skillset.", "Do you have a project you'd like to discuss? Let's talk..."; H3 "Design", "Digital", "Andy", "Mark"; layanan "Web Design", "Web Development", "WordPress", "Mobile App Design" (sebagian terlihat, terpotong di balik banner); email hello@bramblelabs31.example; cookie banner fixed kanan-bawah; pita "SAY HELLO"; wordmark raksasa "Bramble Labs 31".
- /pricing, /blog, /careers 404: TIDAK ADA H1 yang terlihat, H2 kosong di listing — halaman catatan biru kosong (tanpa heading). /about + /contact redirect ke homepage (dibangun = homepage).
- Interstitial verifikasi otomatis awal TIDAK dibangun (§12 saja).
- Video: 0 di listing. Iframe: 0 di listing.

## §2 Struktur halaman
- `index.html` — homepage lengkap + cookie banner.
- `about.html`, `contact.html` — sama dengan homepage (redirect).
- `pricing.html`, `blog.html`, `careers.html` — halaman catatan biru kosong (tanpa heading) + cookie banner; header redup "NINE…" + "Design & Digital Studio" / "Say Hello" (listing-only) + pita "SAY HELLO" di bawah (SEEN di laporan).
- `style.css`, `script.js` — gaya + tutup banner cookie.

## §3 Homepage
- Header: "● Design & Digital Studio" (kiri atas) + "Say Hello" (kanan atas, link); wordmark "Bramble Labs 31".
- H1 "We're a design and digital studio. We deliver beautifully crafted brands and websites that help you grow."
- H2 "We make a real effort to get to know you and your business."; "Bramble Labs 31 is a design and digital studio based in Manchester & Chester. We work worldwide."
- H3 "Design", H3 "Digital"; layanan teks biasa: "Web Design", "Web Development", "WordPress", "Mobile App Design" + panel catatan (sebagian terlihat, terpotong di balik banner).
- H2 "We're a small team with a strong skillset."; H3 "Andy" + "Design & Art Direction"; H3 "Mark" + "Founder & Creative Director"; panel catatan (satu langkah scroll sempat tertahan antara seksi Andy dan Mark).
- Caption karya/blog: "VFC", "Vegan Fried Chick*n", "Frozen"; kartu blog "Leo Natsume brings Facebook into the third dimension" + tag "INSPIRATION" / "ILLUSTRATION".
- Panel bergaya testimoni TANPA nama yang terlihat — "quote text not verified", TANPA nama.
- H2 "Do you have a project you'd like to discuss? Let's talk..."; pita "SAY HELLO" (teks biasa, BUKAN heading); email hello@bramblelabs31.example.
- Wordmark raksasa "Bramble Labs 31".
- Footer: "Privacy Policy", "Cookie Policy"; "© 2026 Bramble Labs 31 Design LTD" + "Registered in England and Wales No.08531938" listing-only (teks biasa + catatan).
- Cookie banner (fixed kanan-bawah): "By visiting our site, you agree to our privacy policy regarding cookies, tracking statistics, etc." + "Read more" / "Accept" / "Decline".

## §4 Sub-halaman
- /pricing, /blog, /careers 404: TIDAK ADA H1 yang terlihat, H2 kosong di listing — dibangun sebagai halaman catatan biru kosong (tanpa heading); judul tab "404 - Page not found - Bramble Labs 31".
- /about + /contact redirect ke homepage — dibangun = homepage.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing. Iframe: 0 di listing. Tidak ada gambar yang ter-decode di listing.
- Tidak ada gerakan yang teramati di still browser; marquee "SAY HELLO" gerakannya tidak dikonfirmasi.
- Satu langkah scroll sempat tertahan di antara seksi Andy dan Mark (tanpa durasi).

## §6 Warna dan tipografi
- Terminal DIBLOKIR — tidak ada nilai CSS terukur. Warna biru terang dipakai sebagai perkiraan dari observasi browser (latar biru cerah, teks putih).
- Font: Helvetica Neue / Helvetica / Arial, sans-serif (perkiraan, bukan terukur).

## §7 Animasi — ringkasan
- Tidak ada nilai durasi/easing terukur (terminal diblokir; browser tidak mengamati gerakan berdurasi).
- Cookie banner fixed kanan-bawah (teramati di browser).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Cookie banner fixed (fixed kanan-bawah, teramati) | position:fixed (teramati) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | 0 <video> di listing | 0 <video> di listing | 0 <video> di listing | Terverifikasi |
| 3 | 0 <iframe> di listing | 0 <iframe> di listing | 0 <iframe> di listing | Terverifikasi |
| 4 | H1 masuk (tanpa durasi) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 5 | Layanan (tanpa durasi) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 6 | Marquee "SAY HELLO" (gerakan tidak dikonfirmasi) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 7 | Wordmark raksasa (tanpa durasi) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 8 | Scroll tertahan antara seksi Andy dan Mark (tanpa durasi) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 9 | Kartu blog (tanpa durasi) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 10 | Transisi hover (tidak terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0 di listing. Iframe: 0 di listing. Tidak ada gambar yang ter-decode di listing.

## §10 Responsif
- Tidak ada breakpoint terukur (terminal diblokir). Grid tim 2 kolom desktop, 1 kolom ≤700px; banner cookie full-width ≤700px.

## §11 Catatan teknis
- Terminal DIBLOKIR: curl homepage mengembalikan halaman challenge Cloudflare ("One moment, please...", 13.224 byte) pada percobaan pertama DAN pada retry dengan UA Chrome penuh (13.564 byte). §8A dari observasi browser saja, TANPA bypass.
- Nilai challenge (spinner "spin 1s ease-out", reload 5 detik) TIDAK dipakai — itu CSS halaman challenge, bukan situs.
- Interstitial verifikasi awal di browser ("One moment, please..." / "Please wait while your request is being verified...") TIDAK dibangun — itu challenge browser.

## §12 Perbedaan dan yang menunggu Moy
- **Interstitial verifikasi otomatis** — tidak dibangun, dicatat di sini.
- **/pricing /blog /careers 404** — tanpa H1, H2 kosong di listing; dibangun sebagai halaman catatan biru kosong.
- **/about + /contact redirect ke homepage** — dibangun = homepage.
- **Layanan sebagian terlihat** — dibangun sebagai teks biasa lengkap + panel catatan.
- **"© 2026 Bramble Labs 31 Design LTD" + "Registered in England and Wales No.08531938" listing-only** — teks biasa + catatan.
- **Panel testimoni tanpa nama** — "quote text not verified", tanpa nama.
- Warna biru + font adalah perkiraan (terminal diblokir, tidak ada nilai CSS terukur) — menunggu verifikasi Moy.
