# Spesifikasi — Q'in Meadowbrook Travel (batch 235, #1172)

Situs: https://meadowbrook.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://meadowbrook.example (redirect dari domain telanjang ke www + path /en). Judul: "Q’in Meadowbrook · Meadowbrook, thoughtfully yours".
- TIDAK ada banner cookie, modal, pop-up, sign-in wall, atau bot check di homepage, Contact, atau halaman 404 mana pun.
- Splash layar penuh: pada pemuatan homepage pertama, setelah reload homepage, dan saat membuka Contact, seluruh viewport berwarna burgundy pekat dengan logo profil ratu emas di tengah, tanpa heading, tanpa teks tombol, tanpa kontrol penutup. Splash hilang dengan sendirinya setelah menunggu sekitar 10 detik (tanpa klik). Tidak ada setelah Home.
- Lencana kecil "CSS Design Awards / SITE OF THE DAY" terlihat di kiri bawah di beberapa screenshot tengah halaman; tidak memblokir konten tengah. Navigasi atas tidak sticky di screenshot setelah scrolling.
- Pengguliran ~0,7 layar bekerja, tetapi sebagian besar terserap oleh bagian karusel panjang yang dipin: banyak langkah berturut-turut terus menampilkan slide "Wine & Dine" / "Secret Coves" yang sama, scrollbar bergerak sangat pelan. Tombol End mencapai footer; scroll ke atas dari sana mencapai "From our Journal".
- H1 SEEN "Meadowbrook, thoughtfully yours." di atas. Baris live "Now in Meadowbrook 10:20 Espresso time" (kemudian "10:22"). Baris "RATED 5.0 by 2,600+ travellers", "CRAFTED BY LOCALS IN Meadowbrook", "TAILORED TO YOU".
- TIDAK ada harga untuk journey/slice mana pun. TIDAK ada testimoni (baris "RATED 5.0 by 2,600+ travellers" adalah statistik, bukan testimoni bernama). Footer TANPA email/telepon/alamat: hanya "© 2026 Q’in Meadowbrook · A brand of IGR Craving Inc. · All rights reserved.", tautan "Privacy", "Cookie Policy", "Website by netfabrica", tautan footer "Home", "About Us", "Contact", "Privacy Policy", "Cookie Policy", "Terms of Service", "Journal", watermark besar "Meadowbrook".
- 0 video, 0 iframe di listing. /pricing, /about, /blog, /careers halaman 404 Next.js polos (H1 "404", H2 "This page could not be found.", tanpa header/footer/banner/salinan). /contact REAL, H1 "hello@meadowbrook.example".

## §2 Struktur halaman
- `index.html` — homepage (splash + header + hero H1 SEEN + stats + "Slices of authentic Meadowbrook" + "Meadowbrook is not one feeling" + "Your journey, tailor-made" + "Travel made simple, the Q’in Meadowbrook way." + "From our Journal" + footer; lencana SITE OF THE DAY).
- `pricing.html` — 404 Next.js polos (H1 "404" + H2 "This page could not be found.", tanpa header/footer).
- `about.html` — 404 yang sama.
- `blog.html` — 404 yang sama.
- `contact.html` — REAL (splash + H1 "hello@meadowbrook.example" + "WRITE TO US" / "OUR HOME" / "FOLLOW US").
- `careers.html` — 404 yang sama.
- `style.css` — gaya (krem/gading, burgundy, emas; token terukur dari terminal).
- `script.js` — catatan (splash disembunyikan saat dimuat — pilihan implementasi).

## §3 Homepage
- Splash: viewport burgundy pekat + logo profil ratu emas di tengah; hilang sendiri setelah ~10 detik; muncul lagi setelah reload dan saat membuka Contact; tidak ada setelah Home.
- Bar atas: logo "Q'in Meadowbrook" kiri; "Destinations", "Journeys", "How it works", "Journal", "About Us", "EN", "Begin your journey" kanan; baris live "Now in Meadowbrook 10:20 Espresso time" (kemudian "10:22").
- Hero: salinan kiri dengan kata "SLOW" bergaris luar; foto hero besar membulat di kanan (perahu di teluk turquoise pada pemuatan pertama); H1 "Meadowbrook, thoughtfully yours." SEEN.
- Ringkasan (undangan perjalanan Italia yang lambat, buatan tangan, dibuat khusus; tidak terburu-buru dan personal; situs adalah surat cinta untuk Italia).
- Baris: "RATED 5.0 by 2,600+ travellers", "CRAFTED BY LOCALS IN Meadowbrook", "TAILORED TO YOU".
- H2 "Slices of authentic Meadowbrook" SEEN; H3 "Wine & Dine" SEEN, "Secret Coves" SEEN, "Amalfi Dawn", "Renaissance Villas", "Vineyard Trails", "Aperitivo Hours" listing-only.
- H2 "Meadowbrook is not one feeling" SEEN; H3 "Secret Coves" (set kedua) SEEN, "Amalfi Dawn", "Renaissance Villas", "Vineyard Trails", "Aperitivo Hours" listing-only.
- H2 "Your journey, tailor-made" listing-only; H3 "Share your dream", "We design your journey", "You travel, beautifully" listing-only.
- H2 "Travel made simple, the Q’in Meadowbrook way." SEEN; H2 "From our Journal" SEEN; H3 "The Art of Slow Travel" SEEN, "Wine beyond Tuscany" SEEN, "Amalfi at Dawn" SEEN (tepi bawah).
- Teks call-to-action footer "Meadowbrook, thoughtfully yours." SEEN, tidak terdaftar sebagai heading.
- Footer: "© 2026 Q’in Meadowbrook · A brand of IGR Craving Inc. · All rights reserved."; "Privacy", "Cookie Policy", "Website by netfabrica"; "Home", "About Us", "Contact", "Privacy Policy", "Cookie Policy", "Terms of Service", "Journal"; watermark "Meadowbrook". TANPA email/telepon/alamat pos.

## §4 Sub-halaman
- /pricing, /about, /blog, /careers: halaman 404 Next.js putih polos yang sama, di tengah "404 | This page could not be found.", H1 "404" + H2 "This page could not be found.", tanpa header, footer, banner, salinan, atau fakta kunci. Masing-masing dicoba ulang satu kali, hasil sama. Tab title "404: This page could not be found."
- /contact: H1 "hello@meadowbrook.example" SEEN, besar dan di tengah; salinan atas diringkas ("One name, three ways to find us.", mengundang kontak lewat email, di rumahnya, atau di media sosial); fakta kunci di atas: "WRITE TO US" dengan "hello@meadowbrook.example" dan tombol "COPY"; "OUR HOME" (tidak ada teks alamat di viewport atas); "FOLLOW US" dengan "Instagram @meadowbrook", "Facebook Q'in Meadowbrook", "X @meadowbrook", "LinkedIn Q'in Meadowbrook". Alamat "298 Third Ave, Chula Vista, CA" hanya muncul di listing halaman di bawah bagian atas, bukan di viewport atas. Splash burgundy juga muncul saat membuka Contact. Tab title "Contact | Q'in Meadowbrook".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 7 di HTML mentah (hero loop ×3 + ombre ×4, muted loop playsInline, preload metadata). Iframe: 0 di listing; 0 di HTML mentah.
- Animasi teramati browser: splash burgundy hilang dengan sendirinya; karusel hero berganti gambar antar pemuatan (perahu di teluk turquoise → "DAWN ON THE DOLOMITES" punggung Seceda setelah reload); waktu "Now in Meadowbrook" maju 10:20 → 10:22; slide karusel yang dipin ("Wine & Dine", "Secret Coves") bertahan di banyak langkah scroll. Tidak ada durasi yang dinyatakan dari browser.
- Kegagalan pemuatan: pada pemuatan pertama area foto hero panel kosong beige dengan gambar pending; gambar jurnal "Wine beyond Tuscany" panel beige kosong di satu screenshot; satu tampilan tengah scroll "Travel made simple" menampilkan area hijau sage kosong besar dengan hanya garis emas diagonal dan fragmen foto kecil. Setelah menunggu, sebagian besar gambar dimuat.
- Varian setelah reload: layout, judul, URL sama; gambar hero berubah (teluk perahu → "DAWN ON THE DOLOMITES"), splash muncul lagi dan hilang, waktu tetap 10:22.

## §6 Warna dan tipografi (terukur dari terminal)
- Token dari CSS situs: --color-avorio #f2ede4; --color-brunello #652733; --color-notte #203b39; --color-oliva #3f493e; --color-ottone #ad8958; --color-sabbia #d8cbb8; --color-bg var(--color-avorio); --color-text var(--color-notte).
- Font: Jost (+ Jost Fallback); mollie (+ mollie Fallback, Times New Roman, serif).
- Layout: --header-height 72px (96px di breakpoint max-width 899px); --gutter 20px (32px); breakpoint max-width 899px / 599px / min-width 900px.

## §7 Animasi — ringkasan
- Keyframes: 8 @meadowbrook di CSS — atlas-compass-in .6s var(--ease-out); cookie-bar-in var(--duration-base) var(--ease-out) both; footer-marquee 60s linear infinite; footer-pulse 2.4s ease-in-out infinite; header-pulse 2.4s ease-in-out infinite; hero-carousel-progress var(--interval) linear forwards; picto-draw 1.5s cubic-bezier(.65,0,.35,1); picto-fill .8s ease.
- Variabel: --duration-base .6s; --duration-fast .25s; --ease-out cubic-bezier(.22,1,.36,1); --menu-open 1300ms; --menu-close 1100ms; --menu-ease cubic-bezier(0.76,0,0.24,1); --picto-start 850ms; --interval 5000ms (di HTML mentah, inline).
- Header: .site-header position:fixed; transisi transform .65s var(--ease-out).
- Splash: .page-revealer position:fixed, inset 0, z-index 300; durasi hilang tidak ada di CSS/HTML.
- Cookie bar: .cookie-bar position:fixed (markup tidak ada di HTML mentah; banner tidak terlihat di browser).
- prefers-reduced-motion ADA (9 aturan @meadowbrook).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Splash burgundy (page-revealer, hilang sendiri) | ~10 detik (teramati browser) | tidak tercatat | Terverifikasi |
| 2 | Karusel hero (hero-carousel-progress) | 5 detik (var(--interval)=5000ms, terukur di HTML mentah) | linear | Terverifikasi |
| 3 | 7 `<video>` di HTML mentah (muted loop playsinline) | 7 `<video>` di HTML mentah | 7 `<video>` di HTML mentah | Terverifikasi |
| 4 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 5 | Header position:fixed | 0.65s (transisi transform, terukur di CSS) | cubic-bezier(.22,1,.36,1) | Terverifikasi |
| 6 | Marquee footer | 60s (footer-marquee, terukur di CSS) | linear | Terverifikasi |
| 7 | prefers-reduced-motion di CSS | ADA (9 aturan) | ADA (9 aturan) | Terverifikasi |
| 8 | Jam "Now in Meadowbrook" maju 10:20 → 10:22 | tidak tercatat (interval tidak terukur) | tidak tercatat | Belum terverifikasi |
| 9 | Karusel yang dipin (slide bertahan di banyak scroll) | tidak tercatat (durasi pin tidak terukur) | tidak tercatat | Belum terverifikasi |
| 10 | Tidak ada gerakan lain teramati | tidak ada gerakan teramati (teramati browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=8, B=2, X=0. Filled: 13/20.

## §9 Media
- Video: 0 di listing; 7 di HTML mentah (hero-1/2/3-loop.mp4 + ombre-foglie.mp4 ×2 + ombre-vite-loop.mp4 + ombre-limoni-loop.mp4; semua muted loop playsInline, preload metadata). Iframe: 0 di listing; 0 di HTML mentah. Gambar: 50 `<img>` di HTML mentah.

## §10 Testimoni
- Tidak ada bagian testimoni di homepage; tidak ada nama testimoni. "RATED 5.0 by 2,600+ travellers" adalah statistik, bukan testimoni bernama.

## §11 Harga
- Tidak ada harga untuk journey/slice mana pun di homepage; tidak ada harga produk/layanan yang terlihat atau terdaftar.

## §12 Catatan dan perbedaan
- **Terminal OK:** homepage 197.946 byte; CSS 8 file Next.js, total 60.719 karakter.
- **Raw HTML:** H1 mentah ×1 ("Meadowbrook, thoughtfully yours."); video mentah 7; iframe mentah 0; img mentah 50.
- **Raw vs browser — video/iframe:** video 7 mentah vs 0 listing (video hero/ombre tidak muncul di listing browser); iframe 0 = 0.
- **Varian hero (hanya §12, TIDAK di SPOT):** pemuatan pertama perahu di teluk turquoise; setelah reload "DAWN ON THE DOLOMITES" punggung Seceda. Build memakai pemuatan pertama.
- **Splash:** .page-revealer position:fixed; durasi hilang tidak terukur di CSS/HTML — "~10 detik" hanya dari pengamatan browser. Di build, splash disembunyikan saat halaman selesai dimuat (pilihan implementasi, bukan nilai terukur).
- **Cookie bar:** aturan .cookie-bar position:fixed + animasi cookie-bar-in .6s ada di CSS, tetapi markup tidak ada di HTML mentah dan banner tidak terlihat di browser.
- **Jam "Now in Meadowbrook":** waktu live di HTML mentah; interval tick tidak tercatat.
- **Tab title:** homepage "Q’in Meadowbrook · Meadowbrook, thoughtfully yours"; /pricing, /about, /blog, /careers "404: This page could not be found."; /contact "Contact | Q'in Meadowbrook".
- **Redirect:** keenam halaman redirect dari domain telanjang ke www + path /en.
- **§8A counts:** V=8, B=2, X=0. Filled: 13/20.
