# Spesifikasi — Cinder Works Systems (batch 240, #1200)

Situs: https://cinderworkssystems.example (redirect ke /en-int/). Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Halaman produk: https://cinderworkssystems.example — redirect dari https://cinderworkssystems.example — judul: "Cinder Works Systems - Derailleur Gear Electric Bike".
- Modal "IMPORTANT NOTICE" di tengah fixed di halaman produk + 4 halaman 404 bermerek, tidak pernah ditutup, menutupi tengah setiap bagian termasuk footer; muncul lagi setelah reload.
- Flyout "NEWSLETTER" fixed kanan bawah setelah scroll/jeda; menutupi konten footer.
- Header fixed/sticky: "Cinder Works Systems", "SMART BIKES NEW", "ELECTRIC BIKES", "KIDS BIKES", "FIND A STORE", "RETRO Cinder Works Systems", "Search", "International (EUR €)".
- H1 "Cinder Works Systems - DERAILLEUR GEAR ELECTRIC BIKE" SEEN; H1 kedua "DESCRIPTION" SEEN; H1 "NEWSLETTER" di flyout SEEN.
- Harga "€2.599,00" ("Regular price", "Tax included."), SKU "SKU:RMET1460", semua varian "Variant sold out or unavailable", warna "Night Blue"/"Sparkling White", ukuran rangka S 46 cm / M 51 cm / L 57 cm / XS 41 cm.
- Footer: "Call us: 01271 500194" (listing-only di halaman produk, SEEN di halaman 404), "Message us: via our form", "Responses may take up to 3 working days", "© Accell Global B.V. - All Rights Reserved."
- 0 video, 0 iframe di listing maupun HTML mentah.
- /pricing /about /blog /careers 404 (H1 "404 PAGE NOT FOUND" SEEN); /contact halaman error polos TIDAK ADA H1.

## §2 Struktur halaman
- `index.html` — halaman produk (header sticky + breadcrumb + galeri 1/8 + H1 + harga + pemilih varian + "DESCRIPTION" + "KEY FEATURES" + "SPECIFICATIONS" + footer + modal + flyout).
- `pricing.html` — halaman 404 bermerek (H1 "404 PAGE NOT FOUND" SEEN + "Continue shopping" + Newsletter + Contact Form + footer + header + modal).
- `about.html` — halaman 404 bermerek (sama seperti /pricing).
- `blog.html` — halaman 404 bermerek (sama seperti /pricing; catatan: Newsletter tidak ada di listing retry).
- `contact.html` — halaman error polos (TIDAK ADA H1; H3 "What happened?" + "404 Not Found", H3 "What can I do?" + "Return to the previous page.", "Something went wrong.").
- `careers.html` — halaman 404 bermerek (sama seperti /pricing).
- `style.css` — gaya (abu #f3f3f3 / #d1d4d2, krem #f9f6f1; Apercu Mono Pro + Albertus Nova; token terukur dari terminal).
- `script.js` — catatan + modal dan flyout tidak ditutup.

## §3 Homepage / halaman produk
- Atas (SEEN): header seperti di atas; breadcrumb "Home / Electric Bikes / Cinder Works Systems - Derailleur Gear Electric Bike"; gambar sepeda biru gelap besar, galeri "1 / 8", dengan 8 thumbnail di bawah; "Bosch Performance Line"; harga dan pemilih varian di kanan. Modal menutupi tengah gambar dan area harga di screenshot.
- H1, teks persis, SEEN: "Cinder Works Systems - DERAILLEUR GEAR ELECTRIC BIKE".
- Sub-copy (diringkas): deskripsi menyajikan Cinder Works Systems derailleur sebagai pemberi perpindahan gigi yang tajam dan percaya diri, ditenagai motor Bosch Performance Line (75Nm, baterai 500Wh), dengan rangka yang lebih ringan, rapi, dan ramping, mudguard penuh, lampu terintegrasi, dan rak, siap dikendarai. Tautan Bosch Range Calculator terdaftar.
- Heading dalam urutan halaman: "COUNTRY/REGION" — level 2, listing-only (tombolnya "International (EUR €)" SEEN, dua kali: header dan footer); "Cinder Works Systems - DERAILLEUR GEAR ELECTRIC BIKE" — level 1, SEEN; "DESCRIPTION" — level 1, SEEN; "KEY FEATURES" — level 2, SEEN (bagian hitam); "BOSCH PERFORMANCE LINE MOTOR" — level 3, SEEN; "UPGRADED FRAME" — level 3, SEEN; "FULLY EQUIPPED – MUDGUARDS, RACK, LIGHTS" — level 3, SEEN; "SPECIFICATIONS" — level 2, SEEN; "E-SYSTEM", "FRAME", "DRIVE", "SUSPENSION", "COMPONENTS", "WHEELSET", "DOCUMENTS" — level 2, SEEN sebagai label accordion yang tertutup; "IMPORTANT NOTICE" — level 2, SEEN (modal); "NEWSLETTER" — level 1, SEEN (dialog flyout).
- Produk: hanya Cinder Works Systems sendiri yang ada di listing halaman. Nama persis: "Cinder Works Systems - DERAILLEUR GEAR ELECTRIC BIKE"; "SKU:RMET1460"; "Regular price" "€2.599,00"; "Tax included."; "Wheel size" "28"; Frame Kind "LOW"; Frame Sizes "S 46 cm", "M 51 cm", "L 57 cm", "XS 41 cm"; Colours "Night Blue" (tercentang) dan "Sparkling White". Setiap opsi frame kind/size terdaftar sebagai "Variant sold out or unavailable". Tidak ada produk unggulan lain dan tidak ada harga lain di listing — secara eksplisit, tidak ada bagian "You may also like" / produk terkait dan tidak ada harga produk lain yang ditemukan.
- Modal "IMPORTANT NOTICE": teks singkatnya, persis seperti yang ditampilkan, dimulai: "Oliver Wright, Joanne Hewitt-Schembri and Shamil Malde of FTI Consulting LLP ("FTI") were appointed as Joint Administrators (the "Joint Administrators") of Accell UK & Ireland Ltd ("the Company") on 6 August 2026." Tombol "I understand".
- Flyout "NEWSLETTER": teks "Sign up to receive the latest news and product launches.", field "Email address", dan "Subscribe".
- Footer: "Contact Form"; "Message us: via our form" (SEEN); "Responses may take up to 3 working days" (SEEN); "Call us: 01271 500194" (listing-only di halaman produk, SEEN di halaman 404); "Monday - Friday". Footer juga menampilkan, SEEN: "Follow us on" (Facebook, X (Twitter), Instagram, YouTube) dan "© Accell Global B.V. - All Rights Reserved.", plus grup tautan COMPANY, SUPPORT, INFORMATION, TOP CATEGORIES, dan TOP RANGES.

## §4 Sub-halaman
- /pricing, /about, /blog, dan /careers: H1 teks persis, SEEN: "404 PAGE NOT FOUND". Salinan atas (diringkas): halaman mengatakan halaman yang diminta tidak ada, dengan tautan "Continue shopping"; di bawahnya Newsletter, Contact Form, dan footer yang sama seperti di halaman produk terdaftar. Tidak ada konten pricing, about, blog, atau careers. Fakta kunci di atas: header Cinder Works Systems dan modal "IMPORTANT NOTICE" ada di masing-masing. Judul: "404 Not Found".
- /contact: tidak ada H1. Halaman error polos, SEEN, berbunyi "Something went wrong.", heading level 3 "What happened?" dengan "404 Not Found", dan heading level 3 "What can I do?" dengan tautan "Return to the previous page." Tidak ada header Cinder Works Systems, modal, newsletter, atau footer, dan 0 gambar diperiksa. Judul: "404 Not Found".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar: 65 `<img>` di HTML mentah.
- Animasi teramati: tidak ada autoplay, gerakan karusel, atau animasi lain yang teramati di screenshot. Satu-satunya perubahan yang dicatat adalah gambar selesai dimuat dan flyout newsletter muncul setelah scrolling / jeda.
- Kegagalan: pada pemuatan pertama 2 gambar HTML terdekod dan 9 pending, dengan 0 tidak tersedia; setelah Home dan setelah reload, 12 terdekod dan 0 pending. Tidak ada gambar yang dilaporkan tidak tersedia. Tengah halaman berulang kali dikosongkan/ditutupi oleh modal, bukan oleh kegagalan pemuatan. Halaman /contact sebagian besar putih kosong selain teks error-nya.
- Varian setelah reload: judul, URL, H1, SKU, dan harga "€2.599,00" identik; modal "IMPORTANT NOTICE" muncul lagi; pemuatan gambar selesai (12 terdekod, 0 pending) dibanding 9 pending awal; flyout newsletter tidak ada di screenshot segera setelah reload tetapi ada di tampilan berikutnya dari atas yang sama.

## §6 Warna dan tipografi (terukur dari terminal)
- Warna token: abu #f3f3f3 (6×); abu #d1d4d2 (6×); krem #f9f6f1; hijau #0d8756; merah #c4301c; kuning #cea100; abu teks #888c8d / #727272 / #626667.
- Font: "Apercu Mono Pro", Courier New (body/navigasi) + "Albertus Nova", Courier New (judul).

## §7 Animasi — ringkasan
- Keyframes di CSS (22): acceleratedCheckoutLoadingSkeleton, dash, dotscale, fade-in, fade-in-up, inventory-pulse, lineDraw, move-up-down, move-up-down-reverse, rotator, scrolling-left, scrolling-left-rtl, scrolling-right, scrolling-right-rtl, shopify-dash, shopify-rotator, spin, text-underlined, twinkle, waveDraw, zoom-fade, zoom-fade-short.
- Durasi terukur: --duration-default: 200ms; --animation-default: .5s cubic-bezier(.3,1,.3,1); --animation-fast: .3s cubic-bezier(.7,0,.3,1); fade-in-up var(--duration-default) ease; inventory-pulse 2s linear infinite; move-up-down var(--mover-duration, 2s/3s) linear infinite alternate; lineDraw 1.3s cubic-bezier(.65,0,.35,1); dash 1.4s ease-in-out infinite; spin 1s linear infinite; text-underlined .6s; twinkle 2s infinite; waveDraw 2s ease-in-out forwards; shopify-dash 1.4s ease-in-out infinite; shopify-rotator 1.4s linear infinite.
- Transisi terukur: .2s all / .3s all (tersering); .54s transform cubic-bezier(.4,0,.2,1), .54s opacity cubic-bezier(.4,0,.2,1); .85s cubic-bezier(.4,0,.2,1); .8s cubic-bezier(.7,0,.2,1); .5s cubic-bezier(.3,1,.3,1); background .2s ease-in-out.
- prefers-reduced-motion: ADA (4 penyebutan di CSS).
- Header: `<header … is="sticky-header" data-sticky-type="always">` + `.header-sticky{z-index:30;position:sticky;inset-block-start:0}`.
- Modal "IMPORTANT NOTICE", flyout "NEWSLETTER", SKU, dan harga TIDAK ADA di HTML mentah (di-render JS/aplikasi).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header tetap di atas (position:sticky) | position:sticky, inset-block-start:0 (terverifikasi di CSS; sticky-header data-sticky-type="always") | tidak berlaku (header tetap, tanpa gerakan animasi) | Terverifikasi |
| 2 | Modal "IMPORTANT NOTICE" di tengah fixed, tidak pernah ditutup | tidak tercatat (teks modal tidak ada di HTML mentah; tidak ada aturan position untuk modal ini yang terverifikasi di CSS situs) | tidak tercatat | Belum terverifikasi |
| 3 | Flyout NEWSLETTER fixed kanan bawah | tidak tercatat (flyout tidak ada di HTML mentah; tidak ada aturan position untuk flyout yang terverifikasi di CSS situs) | tidak tercatat | Belum terverifikasi |
| 4 | 0 `<video>` di HTML mentah | tidak tercatat (hitungan video bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 5 | Konten memudar/masuk (fade-in-up, zoom-fade) | 0,2 detik (fade-in-up var(--duration-default): 200ms, terverifikasi di CSS) | ease | Terverifikasi |
| 6 | Transisi umum (tersering di CSS) | 0,2 detik / 0,3 detik (transition: .2s/.3s all, terverifikasi di CSS) | ease (default CSS, tanpa timing-function di shorthand) | Terverifikasi |
| 7 | Accordion SPECIFICATIONS tertutup | tidak tercatat (isi tidak terlihat; durasi buka/tutup tidak terukur) | tidak tercatat | Belum terverifikasi |
| 8 | prefers-reduced-motion di CSS | ADA (4 penyebutan di CSS) | tidak berlaku (animasi hanya saat motion diizinkan) | Terverifikasi |
| 9 | Tidak ada gerakan lain teramati | tidak ada gerakan teramati (teramati browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 10 | Indikator loading Shopify (shopify-dash / shopify-rotator / spin) | 1,4 detik / 1 detik (terverifikasi di CSS) | ease-in-out / linear | Terverifikasi |

§8A counts: V=6, B=4, X=0. Filled: 12/20.

## §9 Media
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar: 65 `<img>` di HTML mentah.
- Pada pemuatan pertama 2 gambar terdekod dan 9 pending; setelah Home dan setelah reload, 12 terdekod dan 0 pending.

## §10 Testimoni
- Tidak ada. Tidak ada teks testimoni dan tidak ada nama testimoni yang terlihat atau terdaftar.

## §11 Harga
- "Regular price" "€2.599,00"; "Tax included."; SKU "SKU:RMET1460". Semua varian "Variant sold out or unavailable". Tidak ada produk lain dan tidak ada harga produk lain. Harga dengan simbol "€" ditulis apa adanya; tidak ada literal "USD" di situs ini.

## §12 Perbedaan dan catatan
- H1 mentah ×3: "Cinder Works Systems - Derailleur Gear Electric Bike" (×2, salah satunya duplikat template) + "Description" (rich-text heading dengan motion-element fade-up). Browser menampilkan ketiganya sebagai "Cinder Works Systems - DERAILLEUR GEAR ELECTRIC BIKE", "DESCRIPTION", dan "NEWSLETTER" (flyout).
- Raw vs browser — modal "IMPORTANT NOTICE", flyout "NEWSLETTER", SKU, dan harga tidak ada di HTML mentah (di-render JS/aplikasi); semuanya tetap dibangun mengikuti observasi browser.
- Raw vs browser — H1 mentah "Cinder Works Systems - Derailleur Gear Electric Bike" (Title Case) vs H1 SEEN "Cinder Works Systems - DERAILLEUR GEAR ELECTRIC BIKE" (huruf besar semua); build memakai bentuk SEEN.
- Raw vs browser — "Call us: 01271 500194" ada di HTML mentah; di halaman produk string ini listing-only karena modal menutupi baris itu di screenshot footer, tetapi SEEN di halaman 404.
- Pada retry /blog, bagian Newsletter tidak ada di listing/screenshot itu, tidak seperti halaman 404 bermerek lainnya; inkonsistensi ini tidak dapat dijelaskan dari tampilan atas saja.
- Tidak ada literal "USD" di situs ini.
