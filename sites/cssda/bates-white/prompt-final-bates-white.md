# Prompt Final — Ridgeline Prime Economic Consulting (batch 246, #1226)

Situs: https://ridgelineprime.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## Ringkasan
- Homepage: https://ridgelineprime.example — judul "Ridgeline Prime Economic Consulting". Semua halaman redirect ke versi www.
- Banner cookie fixed di bawah di setiap halaman ("By using this site, you agree to our updated Cookie Policy, Privacy Policy, and our Terms & Conditions." + "MANAGE COOKIES" / "REJECT COOKIES" / "ACCEPT AND CLOSE"), tidak pernah ditutup.
- Tidak ada modal, pop-up, sign-in wall, atau bot check yang SEEN.
- Header atas fixed (utility bar hijau tua + bar navigasi utama putih).
- H1: TIDAK ADA — "The course is clear." adalah teks biasa, bukan H1.
- Hero navy gelap: label "ECONOMIC CONSULTING" + "The course is clear." + tombol hijau "OUR EXPERTISE".
- Heading: H2 "Grow your career and thrive within a supportive team." (SEEN); H2 "News & publications" (SEEN); H2 "Get in touch." (SEEN). Label seksi "OUR EXPERTS", "THE STANDARD", "THE ENGAGEMENTS", "THE PATH", "THE LATEST" adalah teks biasa.
- Produk/layanan: "Antitrust & Competition" (SEEN); ahli "Assaph Aharoni", "Tetyana Shvydko", "Collin Cain", "Joseph Farrell"; tidak ada produk untuk dijual, tidak ada harga.
- Footer: "2001 K St, NW", "North Building, Suite 500", "Washington, DC 20006", "202.408.6110", "© 2026 Ridgeline Prime, All Rights Reserved".
- Testimoni: tidak ada. Video/iframe: 0/0.
- /pricing /blog: halaman 404 (H1 "PAGE NOT FOUND" SEEN). /about: H1 "OUR FIRM" SEEN + firma didirikan 1999 (URL akhir /about/ourfirm). /contact: H1 "Contact us" SEEN + formulir + gambar kode captcha SEEN sebagian. /careers: H1 "CAREERS AT Ridgeline Prime" SEEN + "VIEW OPENINGS" (URL akhir /careers/overview).

## Struktur halaman
- `index.html` — beranda (header fixed + hero navy gelap + OUR EXPERTS + THE STANDARD + THE ENGAGEMENTS + THE PATH + THE LATEST + Get in touch + footer + banner cookie).
- `pricing.html` — halaman 404 (H1 "PAGE NOT FOUND" SEEN + "We're sorry, but the page you're looking for doesn't exist." + "SEARCH" + "RETURN TO HOMEPAGE").
- `about.html` — H1 "OUR FIRM" SEEN + H2 "Innovative economic experts delivering tailored advice for complex challenges." + firma didirikan 1999.
- `blog.html` — halaman 404 (H1 "PAGE NOT FOUND" SEEN + teks yang sama seperti /pricing).
- `contact.html` — H1 "Contact us" SEEN + formulir "First name*" / "Last name*" / "Company name*" / "Phone number*" / "Email address*" / "Your message" + gambar kode captcha SEEN sebagian + alamat dan telepon Washington.
- `careers.html` — H1 "CAREERS AT Ridgeline Prime" SEEN + H2 "Join a thriving, inclusive community" + tombol "VIEW OPENINGS" + tautan "ON THIS PAGE".
- `style.css` — gaya (header fixed; hero navy; banner cookie sticky bawah).
- `script.js` — catatan.

## Homepage
- Header fixed (utility bar hijau tua + bar navigasi putih) + hero navy gelap (label "ECONOMIC CONSULTING" + "The course is clear." teks biasa + ringkasan + tombol hijau "OUR EXPERTISE") + "OUR EXPERTS" (ahli: Assaph Aharoni, Tetyana Shvydko, Collin Cain, Joseph Farrell) + "THE STANDARD" + "THE ENGAGEMENTS" ("Antitrust & Competition") + "THE PATH" (H2 "Grow your career and thrive within a supportive team.") + "THE LATEST" (H2 "News & publications") + "Get in touch." (H2) + footer + banner cookie.
- Ringkasan: firma konsultan ekonomi yang timnya yang berpengalaman memakai analisis ketat untuk memberi jawaban yang jelas dan membantu klien menavigasi tantangan kompleks — dibangun sebagai ringkasan ("Ringkasan laporan: ...").

## Sub-halaman
- /pricing, /blog: masing-masing halaman 404 (H1 "PAGE NOT FOUND" SEEN + "We're sorry, but the page you're looking for doesn't exist." + "SEARCH" + "RETURN TO HOMEPAGE").
- /about: H1 "OUR FIRM" SEEN + H2 "Innovative economic experts delivering tailored advice for complex challenges." + firma didirikan 1999.
- /contact: H1 "Contact us" SEEN + formulir + gambar kode captcha SEEN sebagian (panel berlabel) + alamat dan telepon Washington.
- /careers: H1 "CAREERS AT Ridgeline Prime" SEEN + H2 "Join a thriving, inclusive community" + "VIEW OPENINGS" + "ON THIS PAGE" ("Career paths", "The work we do", "Professional development", "Benefits & perks", "Favorite things").

## Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah. Gambar: 19 `<img>` mentah.
- Gerakan: tidak ada gerakan atau animasi yang diamati di screenshot; seksi tampak statis antar langkah scroll. Tidak ada durasi yang dinyatakan.
- Loading: tidak ada kegagalan pemuatan atau area kosong yang diamati.

## Warna dan tipografi (terukur dari terminal)
- Font: "apertura" (sans) + "p22-mackinac-pro" (serif) — Adobe Typekit.
- Warna: hijau tua #07453C; hijau terang #00B451; tan #F1EBD1; putih #fff; hitam #000.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header fixed (#header) | tidak berlaku (position:fixed, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Banner cookie sticky bawah (#cookieBanner) | tidak berlaku (position:sticky bottom:0, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 3 | Transisi umum (all .3s ease) | 0,3 detik (transition:all 0.3s ease, terverifikasi di CSS) | ease | Terverifikasi |
| 4 | Transisi all 150ms | 0,15 detik (transition:all 150ms, terverifikasi di CSS) | tidak tercatat | Terverifikasi |
| 5 | Transisi all 350ms | 0,35 detik (transition:all 350ms, terverifikasi di CSS) | tidak tercatat | Terverifikasi |
| 6 | Ikon reload captcha (reloadRotate 600ms linear) | 0,6 detik (animation:reloadRotate 600ms linear 10, terverifikasi di CSS) | linear | Terverifikasi |
| 7 | Transisi width 350ms ease-in-out | 0,35 detik (transition:width 350ms ease-in-out, terverifikasi di CSS) | ease-in-out | Terverifikasi |
| 8 | 0 `<video>` di listing dan di HTML mentah | tidak berlaku (0 video di listing dan 0 di HTML mentah, terverifikasi) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | 0 `<iframe>` di listing | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion di CSS | TIDAK ADA (0 penyebutan di CSS) | tidak berlaku (tidak ada aturan motion terkurangi) | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 16/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://ridgelineprime.example — dicek terminal 29 Nov 2026, homepage 52.865 byte, CSS 2 file (130.120 karakter; index-minified.css 118.364, Typekit leg5ynn.css 11.756) + 0 blok inline `<style>`.
- Font: "apertura" (sans) + "p22-mackinac-pro" (serif) — Adobe Typekit.
- Warna token: hijau tua #07453C; hijau terang #00B451; tan #F1EBD1; putih #fff; hitam #000; container max-width 1280px, body-side-padding 16px.
- Elemen utama: `#header { position:fixed; z-index:2000; top:0; height:120px; background:#fff }`; `#cookieBanner { position:sticky; z-index:9999; bottom:0 }`; H1 mentah ×0; video mentah 0; iframe mentah 0; img mentah 19; literal "USD" ×0 di HTML mentah.
- Durasi & easing: reloadRotate 600ms linear 10 (ikon reload captcha); keyframes reloadRotate saja; transisi all 0.3s ease; all 150ms; all 350ms; width 350ms ease-in-out; opacity 250ms linear; fill 0.5s ease-out; opacity 0.25s; left 0.7s; easing tersering ease ×25.
- Layout & mobile: container max-width 1280px, padding samping 16px.
- Yang BELUM TERAMATI: durasi animasi lain yang tidak ada di CSS yang diambil; tidak ada prefers-reduced-motion di CSS.
