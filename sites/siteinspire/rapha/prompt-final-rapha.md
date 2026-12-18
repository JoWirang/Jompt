# Prompt Final — Meridian Studio 435 (#923, SiteInspire)

Replikakan situs Meridian Studio 435 (https://meridianstudio435.example) sebagai situs statis 6 halaman: index.html, pricing.html, about.html, blog.html, contact.html, careers.html, plus style.css dan script.js. Judul tab homepage: "The World's Finest Cycling Clothing and Accessories | Meridian Studio 435".

## Halaman utama
- H1: "BLACK FRIDAY: UP TO 50% OFF".
- Top banner: "SALE ENDS ON MONDAY" dan "SHOP NOW". Hero: "BLACK FRIDAY: UP TO 50% OFF" dan "SHOP NOW". Navigasi: "Men", "Women", "Clubs & Communities", "Stories", "Clubhouses"; search dan bag.
- H2 "BEST OF SALE" — 8 produk (H3) + harga £ persis seperti spesifikasi ("SHOP ALL SALE", "SHOP ALL WOMEN'S SALE", "SHOP ALL MEN'S SALE").
- H2 "JERSEYS", H2 "BIBS & TIGHTS", H2 "ACCESSORIES".
- H2 "Meridian Studio 435 CYCLING CLUB" — paragraf diringkas (16.000+ anggota, 60+ negara); tautan "LEARN MORE ABOUT THE CLUB".
- H2 "LATEST STORIES" — story (H2): "Meridian Studio 435 + Red Bull-BORA-Hansgrohe", "USA Cycling", "Pro Team: Every Second Counts", "Stripes Are Earned". "The Handbook: Winter Riding" £12.00. Tautan "READ ALL STORIES".
- H2 "SIGN UP FOR Meridian Studio 435 NEWS" — paragraf diringkas.
- H2 "DOWNLOAD THE RCC APP".
- Overlay sign-up (panel): heading "SIGN UP TODAY", 10% off pesanan pertama + setahun keanggotaan RCC, field email, "Sign up" / "No thanks".
- Footer H2: "SERVICES", "INFORMATION", "SOCIAL" + daftar tautan; "© 2026 Meridian Studio 435 Racing Limited". TIDAK ADA email/alamat/telepon di footer.
- Cookie banner TIDAK ADA di homepage.
- Testimonial: TIDAK ADA.

## Sub-halaman
- /pricing (pricing.html): 404 live. H1: "WHOOPS". Intro: "It looks like something has gone wrong, either the link is broken or the page has been removed from meridianstudio435.example". Tombol: "Shop Men's" dan "Shop Women's". Gambar pesepeda (panel foto). Area kosong besar di bawah pesan. 0 video, 0 iframe.
- /about (about.html): live. Eyebrow: "ABOUT Meridian Studio 435". H1: "BUILT AROUND THE RIDE". Intro persis seperti spesifikasi. Paragraf lanjutan diringkas. Tidak ada H2 di atas. 0 video, 0 iframe.
- /blog (blog.html): 404, template SAMA seperti /pricing. H1: "WHOOPS", copy dan tombol yang sama. 0 video, 0 iframe.
- /contact (contact.html): 404, template SAMA seperti /pricing. H1: "WHOOPS", copy dan tombol yang sama. 0 video, 0 iframe.
- /careers (careers.html): redirect ke Teamtailor (meridianstudio435.example). TIDAK ADA H1. Pesan: "The page you were looking for doesn't exist.", "You may have mistyped the address or the page may have moved.", "Visit our start page." Header "CAREER MENU"; footer "Career site by Teamtailor". Dialog cookie dengan teks dan tombol persis seperti spesifikasi. Tidak ada lowongan yang tercatat. 0 video, 0 iframe.

## Aturan build
- 0 elemen <video>, 0 elemen <img>, 0 inline <script> — video dan gambar sebagai panel berlabel; script eksternal saja.
- JANGAN pernah membuat <h1> di halaman yang tidak ada H1 live-nya (/careers TIDAK ADA H1).
- JANGAN invent testimoni, produk, harga, atau teks apa pun — hanya yang tercatat di observasi.
- Harga dalam £ ditulis apa adanya; literal "USD" (hanya di script/data mentah) TIDAK ditulis di build.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://meridianstudio435.example — dicek terminal 28 Nov 2026, homepage 420.660 byte, CSS 89 file (87 berhasil, 2 gagal), total 279.393 karakter.
- Font: kings-caslon / kings-caslon-display, neue-haas-unica, nitti, tgn-soft-round, trade-gothic-next.
- Warna token: #000, #595959, #121212, #e2e2e2, #f2f2f2 (tersering di CSS).
- Durasi & easing: strip/marquee 175 detik linear infinite; 1 detik linear infinite; 2 detik cubic-bezier(.4,0,.6,1) infinite; 1.1 detik cubic-bezier(.4,0,.6,1) delay 0.8 detik forwards; 0.9 detik cubic-bezier(.2,.7,.1,1); animasi fade/slide 0.15–0.4 detik ease-out; transition tersering opacity 0.25 detik ease-in-out, color 0.15 detik ease-in-out, transform 0.3 detik ease-out / cubic-bezier(.2,0,0,1); easing tersering ease-in-out (29×), ease-out (24×), cubic-bezier(.22,1,.36,1) (8×).
- Layout & mobile: breakpoint min-width 768 / 992 / 1200 px; `prefers-reduced-motion` ada (reduce + no-preference); radius tersering 999px, lalu 50%.
- Hitungan mentah: 0 `<video>`, 17 `<img>`, 1 `<h1>`, 1 `<iframe>` (GTM noscript); literal "USD" 80× hanya di dalam `<script>`/data JSON.
- Yang BELUM TERAMATI: tidak ada — homepage dan CSS berhasil diambil (2 file CSS gagal, 83–84 byte).

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Hero carousel berputar (kontrol Pause/Previous/Next, 3 slide) | tidak tercatat (interval rotasi tidak terukur; teramati) | tidak tercatat | Terverifikasi |
| 2 | 0 video di homepage (browser) | 0 video di homepage (teramati) | tidak tercatat | Terverifikasi |
| 3 | 0 iframe di homepage (browser) | 0 iframe di homepage (teramati) | tidak tercatat | Terverifikasi |
| 4 | 1 <iframe> di HTML mentah (GTM noscript) | 1 <iframe> di HTML mentah | tidak tercatat | Terverifikasi |
| 5 | Strip/marquee 175 detik (CSS) | 175 detik linear infinite (terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 6 | Animasi fade/slide (CSS) | 0.15–1.1 detik (terukur di CSS) | ease-out (terukur di CSS) | Terverifikasi |
| 7 | Animasi 2 detik cubic-bezier (CSS) | 2 detik (terukur di CSS) | cubic-bezier(.4,0,.6,1) (terukur di CSS) | Terverifikasi |
| 8 | Transition tersering (CSS) | 0.2 detik (terukur di CSS) | ease-in-out (terukur di CSS) | Terverifikasi |
| 9 | Pop-up sign-up "SIGN UP TODAY" muncul saat scroll pertama | tidak tercatat (hanya kemunculan; teramati) | tidak tercatat | Terverifikasi |
| 10 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 10/20.
