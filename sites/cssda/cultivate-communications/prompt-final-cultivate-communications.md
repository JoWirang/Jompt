# Prompt Final — Velora Works (batch 249, #1243)

Situs: https://veloraworks.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## Ringkasan
- Homepage: https://veloraworks.example → https://veloraworks.example (redirect ke www). Judul: "Velora Works | Strategic and Creative Comms Agency".
- Banner cookie gelap fixed di kanan bawah di setiap halaman: "Cookie policy" + "We use cookies to improve user experience and analyse website traffic. By clicking “Accept”, you agree to our website’s cookie use as described in our Cookie Policy. You can change your cookie settings at any time by clicking “Preferences”." + "Preferences" + tombol "AGREE" (body menyebut "Accept", tombol "AGREE"). Tidak ada modal, pop-up, sign-in wall, bot check, atau CAPTCHA. Panel preferensi cookie tidak ditampilkan; tidak ada tantangan CAPTCHA.
- Header TIDAK fixed — menghilang saat scrolling ke bawah, kembali setelah Home. Home dan reload bekerja; tidak ada varian setelah reload kecuali animasi intro hero diputar ulang (baris terakhir masih fading in). Seksi layanan pinned/sticky, menghabiskan beberapa langkah 0,7 layar.
- H1: satu-satunya H1 "Our clients are changing the world" (SEEN, seksi klien). Pernyataan hero "We are a Velora Works agency for organisations shaping a better future for people and the planet." adalah teks polos, bukan heading.
- Heading: H3 "We are curious communicators who always begin with understanding you and your needs." (SEEN); 9 H3 kutipan testimoni (teks tidak dikutip); 9 H6 nama testimoni (Roy Bealey dan Dharini Parthasarathy SEEN; tujuh lainnya listing-only). Tidak ada H2, H4, H5.
- Sub-copy (diringkas): intro komunikator penasaran; "WHY CHOOSE US" / "SELECTED WORK"; intro layanan; intro klien; "WHAT OUR CLIENTS SAY"; kontak penutup "Ready to get started?" / "Interested in working together?" + formulir + newsletter.
- Karya terpilih (tanpa harga): "American Heart Association • Video Documentary on Brazil’s National School Feeding Program"; "A Digital-First Annual Report for ICARDA"; "RAID Network • Video Inspiring future leaders through Indigenous knowledge"; "Colorado State University School of Sustainable Futures…" (terpotong); "American Heart Association • Video Food Quality, Culture and Health in Ghana"; "American Heart Association • Video Reclaiming Traditional Foods for Health and Resilience in Fiji". Layanan 01–08: STRATEGY, CONTENT, SOCIAL, DESIGN, VIDEO, WEB, EVENTS, TRAINING.
- Testimoni nama saja: Cathy Reade; Dharini Parthasarathy; Roy Bealey; James Pursey; Izabella Koziell; Sarah Fernandes; Fanny Thiên Nga Perdu; Laurie Vasily; Valerie Poire.
- Footer: "7 William Street / Coolum Beach, QLD / Australia 4573"; "hello@veloraworks.example"; "+61 7 5309 3946"; "© 2026 Velora Works Australia Pty Ltd"; pengakuan Traditional Owners (Kabi Kabi dan Jinibara) diringkas; tautan WORK, SERVICES, INTELLIGENCE, ABOUT, INSIGHTS, CONTACT, "Vacancies", "Privacy", "Terms"; newsletter; wordmark "Velora Works" besar; sebagian tertutup banner cookie.
- Video/iframe listing: 0 video, 1 iframe (reCAPTCHA, "protected by"). Tidak ada pemutar video yang terlihat.
- Gerakan: huruf "Velora Works" arc/rise in, huruf hero fade/slide in saat dimuat; marquee "Ready to get started?"; carousel testimoni berubah antar tampilan; sorotan melingkar merah di grid layanan; teks melingkar "PAGE NOT FOUND" berputar di halaman 404. Tidak ada durasi yang ditebak dari browser.
- /pricing /blog /careers: halaman 404 ("4 4" + "PAGE NOT FOUND" berputar + "OOPS! THE PAGE YOU REQUESTED IS NO LONGER AVAILABLE."), tanpa H1. /about: tanpa H1 (pernyataan hero versi pendek + lencana "ABOUT" berputar + "EXPERTISE"). /contact: dari /contact-us/, tanpa H1 ("Interested in working together?" + formulir + checkbox layanan + "LET’S GO!").

## Struktur halaman
- `index.html` — beranda (header + hero teks polos + intro H3 + SELECTED WORK + layanan 01–08 + H1 klien + carousel testimoni nama saja + kontak/marquee + footer + banner cookie fixed + panel iframe reCAPTCHA; 0 video di listing, 1 iframe).
- `pricing.html` — halaman 404 ("4 4" + "PAGE NOT FOUND" berputar + "OOPS! THE PAGE YOU REQUESTED IS NO LONGER AVAILABLE."; tanpa H1).
- `about.html` — halaman About (pernyataan hero versi pendek + lencana "ABOUT" berputar + "EXPERTISE" + intro tim global; tanpa H1).
- `blog.html` — halaman 404, identik dengan /pricing (tanpa H1).
- `contact.html` — halaman Contact dari /contact-us/ (heading teks polos "Interested in working together?" + formulir + checkbox layanan + "LET’S GO!"; tanpa H1).
- `careers.html` — halaman 404, identik dengan /pricing (tanpa H1).
- `style.css` — gaya (krem/off-white; hijau gelap; merah; panel catatan).
- `script.js` — catatan.

## Homepage
- Header (wordmark "Velora Works" + nav WORK/SERVICES/INTELLIGENCE/ABOUT/INSIGHTS + "CONTACT US" outline merah) + hero (pernyataan 4 baris + "EXPLORE" vertikal + intro + "MORE ABOUT US") + intro H3 + SELECTED WORK (6 karya) + layanan 01–08 + H1 "Our clients are changing the world" + carousel testimoni (9 nama saja) + kontak penutup ("Ready to get started?" marquee + "Interested in working together?" + formulir + newsletter) + footer + banner cookie fixed + panel iframe reCAPTCHA.
- Tidak ada harga, teks testimoni, atau pemutar video. 0 video di listing, 1 iframe.

## Sub-halaman
- /pricing, /blog, /careers: masing-masing halaman 404 ("4 4" merah besar + teks melingkar "PAGE NOT FOUND" berputar + dot merah + pill "OOPS! THE PAGE YOU REQUESTED IS NO LONGER AVAILABLE." + band melengkung abu-abu). Tanpa H1.
- /about: pernyataan hero versi pendek ("A Velora Works agency for organisations shaping a better future for people and the planet.") + lencana "ABOUT" melingkar berputar dengan panah bawah + "EXPERTISE" + intro tim global (segala ukuran, di mana pun, berbasis proyek dan mitra jangka panjang); ABOUT aktif di nav. Tanpa H1.
- /contact: dari /contact-us/ — "Interested in working together?" (teks polos, SEEN) + formulir (Name*, Organisation*, Email Address*, Message, checkbox Strategy/Video/Events/Web/Social/Training/Content/Design/Not sure, "LET’S GO!"). Tanpa H1.

## Media dan animasi — ringkasan
- Video: 0 di listing; 4 mentah (autoplay loop muted). Iframe: 1 di listing (reCAPTCHA); 0 mentah. Gambar: 35 `<img>` mentah.
- Gerakan: huruf logo/hero masuk saat dimuat; marquee; carousel testimoni; sorotan layanan; teks 404 berputar. Tidak ada durasi yang ditebak dari browser.
- Loading: tidak ada kegagalan yang dilaporkan; celah putih/krem antar seksi tampak disengaja.

## Warna dan tipografi (terukur dari terminal)
- Font: "Neue Montreal" (sans-serif, main) + "P22 Mackinac Pro" / "P22 Mackinac" (serif).
- Warna: hijau gelap #1e363e; merah #fc513f; abu-abu #a7afb2; putih #fff.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Banner cookie fixed (.popup) | tidak berlaku (position:fixed, bottom:80px, right:80px, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Header TIDAK tetap terlihat (teramati menghilang saat scroll) | tidak berlaku (header tidak tetap terlihat — teramati menghilang saat scroll, meskipun CSS memakai position:fixed) | tidak berlaku (tidak ada gerakan terukur) | Terverifikasi |
| 3 | Teks melingkar berputar circle-rotate 20s linear infinite | 20 detik (animation:circle-rotate 20s linear infinite, terverifikasi di CSS) | linear | Terverifikasi |
| 4 | Transisi preloader .path .8s (delay 2.0s path-10) | 0,8 detik (transition:.8s, transition-delay 2.0s untuk path-10, terverifikasi di inline `<style>`) | ease (nilai default CSS) | Terverifikasi |
| 5 | Animasi trace-in/trace-out .25s | 0,25 detik (animation:.25s cubic-bezier(0.3,0.45,0.5,1) 0s trace-in/trace-out forwards, terverifikasi di CSS) | cubic-bezier(0.3,0.45,0.5,1) | Terverifikasi |
| 6 | Marquee "Ready to get started?" bergerak horizontal | tidak tercatat (gerakan marquee teramati, durasi tidak ada di CSS) | tidak tercatat | Belum terverifikasi |
| 7 | Carousel testimoni berubah antar tampilan | tidak tercatat (pergantian slide teramati, interval tidak ada di CSS) | tidak tercatat | Belum terverifikasi |
| 8 | 4 `<video>` di HTML mentah (autoplay loop muted) | tidak berlaku (4 video mentah autoplay loop muted preload none, terverifikasi di HTML mentah; listing 0 video) | tidak berlaku (autoplay, loop, muted) | Terverifikasi |
| 9 | 1 `<iframe>` di listing (reCAPTCHA) | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion di CSS | ADA (2 aturan @veloraworks prefers-reduced-motion: reduce di CSS) | tidak berlaku (aturan motion terkurangi ada) | Terverifikasi |

§8A counts: V=7, B=3, X=0. Filled: 14/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://veloraworks.example — dicek terminal 29 Nov 2026, homepage 405.921 byte, CSS 2 file (354.006 karakter; style.min.css 279.665 byte + intelligence.css 74.357 byte) + 5 blok inline `<style>` 1.325 karakter.
- Font: "Neue Montreal" + "P22 Mackinac Pro" / "P22 Mackinac".
- Warna token: hijau gelap #1e363e (×88); merah #fc513f (×72); abu-abu #a7afb2 (×58); putih #fff.
- Elemen utama: `.header { position:fixed; z-index:100; left:0; top:0; width:100%; padding:8px 0; background:#fff }`; `.popup { position:fixed; bottom:80px; right:80px; width:564px; background:#1e363e; color:#fff; z-index:99; opacity:0; pointer-events:none; transition:.3s }`; `.preloader .path { transition:.8s }`, `.preloader .path.path-10 { transition-delay:2.0s }` (inline `<style>`); breakpoint `@veloraworks(max-width: 1919px)` (×476), 640px (×419), 1080px (×363); H1 mentah ×1 ("Our clients are changing the world"); video mentah 4 (autoplay loop muted); iframe mentah 0; img mentah 35; literal "USD" ×0.
- Durasi & easing: circle-rotate 20s/60s linear infinite; circle-rotate-reverse 10s/20s/90s linear infinite; intel-logos-scroll 50s linear infinite; intel-tagbar-scroll 60s linear infinite; intel-dot-pulse 1.6s ease-in-out infinite; intel-link-underline .9s cubic-bezier(0.65,0,0.35,1) forwards; intel-modal-in .25s ease-out; trace-in/trace-out .25s cubic-bezier(0.3,0.45,0.5,1) forwards; transisi .1s–1.1s, tersering cubic-bezier(0.3,0.45,0.5,1) ×17; keyframes 11.
- Yang BELUM TERAMATI: durasi marquee dan interval carousel testimoni tidak ada di CSS; seksi layanan pinned tidak punya aturan position:sticky di CSS beranda; tidak ada durasi animasi lain yang tidak ada di CSS yang diambil.
