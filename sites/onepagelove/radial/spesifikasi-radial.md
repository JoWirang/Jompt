# Spesifikasi — Ridgeline 352 (batch 225, #1124)

Situs: https://ridgeline352.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: hero terbelah. Kiri panel slate gelap: logo tanda asterisk biru + "Ridgeline 352" biru; nav "ABOUT", "PROGRAMS", "OPPORTUNITY AREAS", "CAREERS", "CONTACT"; H1 putih besar kiri bawah "Science needs a new operating system."; tombol "DISCOVER MORE" (kotak biru kecil + panah bawah). Kanan atas gambar abstrak untaian silver/teal; kanan bawah panel teal dengan tanda asterisk lime besar. Tidak ada sub-copy, tagline, atau tombol kedua di hero.
- Heading: H1 "Science needs a new operating system."; H3 "ABOUT Ridgeline 352", "Programs", "Prism", "The Stacks", "Open Kinetix", "The Deliverome project", "Contact"; H2 "Opportunity areas"; "Careers" — heading visual besar TETAPI teks biasa di listing (bukan heading semantik), diikuti "(6)". TIDAK ADA heading lain.
- Program: Prism, The Stacks, Open Kinetix, The Deliverome project (nomor 01–04; tautan "VIDEO OVERVIEW", "LEARN MORE"; domain PRISM.EXAMPLE, STACKS.EXAMPLE, OPENKINETIX.EXAMPLE, DELIVEROME.EXAMPLE).
- Opportunity areas (6): "Foundations of AI for science", "Open computational biology", "AI-designed small molecule therapeutics", "A unified theory of AI and science", "Building a scientific commons", "New modalities" — masing-masing "LEARN MORE".
- Careers: 6 peran, semua "Bayview HQ" + "Full Time" + "View all roles".
- Kontak: tautan "Email Ridgeline 352" (TANPA alamat email yang ditampilkan) + formulir (Your name, Your email, Message, Submit).
- Footer: "Ridgeline 352", "Ridgeline 352 is a division of Halden Group", tautan About/Programs/Opportunity areas/Careers/Contact, "TERMS & PRIVACY POLICY", "© 2026 Ridgeline 352. ALL RIGHTS RESERVED." TIDAK ADA email/telepon/alamat di footer.
- TIDAK ADA produk, harga, statistik, atau testimoni.
- Loading splash singkat di setiap load/reload/navigasi: layar teal gelap dengan asterisk lime besar, lalu hero yang sebagian kosong (panel kiri putih) — sebelum hero final muncul.
- /pricing, /about, /blog, /contact, /careers: SEMUA menampilkan hero homepage yang identik (tanpa redirect, tanpa 404) — tidak ada halaman berbeda di bagian atas; tab title "Ridgeline 352 — Science needs a new operating system." di semua halaman.
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah ("VIDEO OVERVIEW" hanya label tautan).

## §2 Struktur halaman
- `index.html` — homepage (header + hero + about + programs + opportunity areas + careers + contact + footer).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — bagian atas hero homepage saja + panel catatan (tidak ada konten berbeda).
- `style.css`, `script.js` — gaya + form tidak dikirim.

## §3 Homepage
- Header (pill navigasi tetap terlihat saat scroll): logo asterisk biru + "Ridgeline 352" biru; "ABOUT", "PROGRAMS", "OPPORTUNITY AREAS", "CAREERS", "CONTACT".
- Hero terbelah: kiri panel slate gelap — H1 "Science needs a new operating system." + tombol "DISCOVER MORE" (kotak biru kecil + panah bawah); kanan atas gambar abstrak untaian silver/teal (panel berlabel); kanan bawah panel teal dengan asterisk lime besar (panel berlabel). Tidak ada sub-copy, tagline, atau tombol kedua.
- H3 "ABOUT Ridgeline 352" + ringkasan (sains terhambat karena alat, institusi, dan infrastruktur bersama belum mengikuti perkembangan; Ridgeline 352 membangun dan mendanai infrastruktur bersama untuk sains, dimulai dari apa yang dibutuhkan sains).
- H3 "Programs" + ringkasan (empat program inti, sedang mengembangkan lebih banyak; masing-masing menangani bagian berbeda dari hambatan).
- H3 "Prism" (01.) + ringkasan (protein structure archive sebagai model fondasi bersama; data biologi struktural sebagai fondasi bersama yang dapat dipakai; kolaborasi yang didanai dan dikoordinasikan Ridgeline 352) + "VIDEO OVERVIEW", "LEARN MORE", "PRISM.EXAMPLE".
- H3 "The Stacks" (02.) + ringkasan (publikasi ilmiah tidak dibangun untuk mesin/kolaborasi terbuka/kecepatan riset modern; bereksperimen dengan berbagi riset dan mengukur penggunaan lanjutan) + "LEARN MORE", "STACKS.EXAMPLE".
- H3 "Open Kinetix" (03.) + ringkasan (prediksi perilaku molekul kecil di tubuh mendasar bagi pengembangan obat, tetapi model dan data terbatas; Ridgeline 352 mendukung pembuatan data dan platform) + "LEARN MORE", "OPENKINETIX.EXAMPLE".
- H3 "The Deliverome project" (04.) + ringkasan (pengobatan presisi bergantung pada pengiriman terapi ke sel yang tepat, tetapi sebagian besar terapi kuat tidak dapat mencapainya; proyek akan mengukur data yang dibutuhkan untuk pengiriman skala besar) + "LEARN MORE", "DELIVEROME.EXAMPLE".
- H2 "Opportunity areas" + 6 judul (masing-masing "LEARN MORE") + ringkasan (enam area yang dikejar/dijajaki Ridgeline 352).
- "Careers" (teks besar, BUKAN heading semantik) + "(6)" + ringkasan (Ridgeline 352 merekrut; enam peran penuh waktu, semua di "Bayview HQ") + 6 peran: "Halden Group Resident", "General Prism Job Application", "Principal/Senior Scientist, Ensemble–Function Mapping", "Scientific Writer, Life Science (Ridgeline 352)", "Principal/Senior Scientist, Structural Data Representation", "Software Engineer, Biomolecular Structure Software" — masing-masing "Bayview HQ" + "Full Time"; "View all roles".
- H3 "Contact" + tautan "Email Ridgeline 352" (tanpa alamat email yang ditampilkan) + "If you are interested in joining us as a funder, collaborator, or team member, we would love to hear from you." + formulir: "Your name", "Your email", "Message", "Submit" (form tidak dikirim).
- Footer: "Ridgeline 352"; "Ridgeline 352 is a division of Halden Group"; tautan "About", "Programs", "Opportunity areas", "Careers", "Contact", "TERMS & PRIVACY POLICY"; "© 2026 Ridgeline 352. ALL RIGHTS RESERVED." TIDAK ADA email/telepon/alamat.
- Loading splash (transient): layar teal gelap + asterisk lime besar, lalu hero sebagian kosong (panel kiri putih) — di first load, reload, dan setiap navigasi sub-halaman; durasi tidak tercatat.
- Gambar Prism sempat pending lalu decoded saat scroll; area putih besar di bawah hero pada satu langkah scroll sebelum section berikutnya tampil — transient, semua section tampil di footer.

## §4 Sub-halaman
- /pricing, /about, /blog, /contact, /careers: dibuka via URL langsung — URL tetap seperti dimasukkan, tanpa redirect, tanpa 404; bagian atas masing-masing adalah hero homepage yang identik (logo, nav, H1 "Science needs a new operating system.", tombol "DISCOVER MORE", gambar untaian, panel asterisk) — tidak ada heading sub-halaman, copy, pricing, daftar blog, detail kontak, daftar careers, atau pesan 404 di bagian atas. Tab title "Ridgeline 352 — Science needs a new operating system." di semua halaman.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah. Gambar mentah: 10 `<img>`.
- Animasi terukur (terminal): CSS situs TIDAK ADA @ridgeline352; TIDAK ADA deklarasi animation; transisi 0,2–0,4 detik (ease; flex-grow 0,4 detik cubic-bezier(.25,.1,.25,1)); `prefers-reduced-motion: reduce` ADA di CSS situs (3 aturan); header/nav pill position:fixed (terverifikasi di CSS + browser); TIDAK ADA elemen loader di HTML mentah. Library lightbox library (CSS terpisah): 22 @ridgeline352 f-* (fade/slide/zoom/spinner 0,15–2 detik, spinner 2 detik linear infinite + 2 detik ease-in-out infinite) — dicatat terpisah, bukan animasi situs.
- Gerakan teramati (browser): tidak ada gerakan kontinu; gambar hero dan gambar lain statis di screenshot; perubahan yang terlihat hanya loading splash, nav pill tetap di atas saat scroll, dan gambar Prism yang masuk (pending lalu decoded).

## §6 Warna dan tipografi (terukur dari terminal)
- Font: a neo-grotesque display sans (CSS situs); stack sistem di lightbox library.
- Warna token: #1e1e1e (teks gelap), #344f51 (teal gelap), #c6e758 (lime asterisk), #5e6a60, #3e5b63, #c7cdc8.
- `prefers-reduced-motion: reduce` ADA di CSS situs (3 aturan).

## §7 Animasi — ringkasan
- Keyframes (CSS situs): TIDAK ADA. Keyframes (library lightbox library): 22 f-* (fade/slide/zoom/spinner).
- Deklarasi animation (CSS situs): TIDAK ADA. (lightbox library: 0,15–2 detik; spinner 2 detik linear infinite / 2 detik ease-in-out infinite.)
- Transisi (CSS situs): 0,2–0,4 detik ease; flex-grow 0,4 detik cubic-bezier(.25,.1,.25,1); (lightbox library: 0,15–0,35 detik, cubic-bezier(0.16, 1, 0.3, 1) tersering.)
- Header/nav pill position:fixed; satu position:sticky di CSS situs.
- Loader: TIDAK ADA elemen loader di HTML mentah (splash hanya teramati di browser).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Transisi situs (0,2–0,4 detik) | 0,2–0,4 detik | ease / cubic-bezier(.25,.1,.25,1) | Terverifikasi |
| 2 | Tidak ada @ridgeline352 di CSS situs (22 keyframes f-* hanya dari library lightbox library) | tidak ada @ridgeline352 di CSS situs | tidak ada @ridgeline352 di CSS situs | Terverifikasi |
| 3 | Tidak ada deklarasi animation di CSS situs | tidak ada deklarasi animation di CSS situs | tidak ada deklarasi animation di CSS situs | Terverifikasi |
| 4 | Loading splash teal gelap + asterisk lime (teramati browser di setiap load, durasi tidak tercatat) | tidak tercatat | tidak tercatat | Terverifikasi |
| 5 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 6 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 7 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 8 | 10 `<img>` di HTML mentah | 10 `<img>` di HTML mentah | 10 `<img>` di HTML mentah | Terverifikasi |
| 9 | Header/nav pill position:fixed (terverifikasi di CSS + browser) | header position:fixed (terverifikasi di CSS) | header position:fixed (terverifikasi di CSS) | Terverifikasi |
| 10 | Tidak ada animasi lain yang teramati | tidak ada animasi lain yang teramati | tidak ada animasi lain yang teramati | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 14/20.

## §9 Media
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah. Gambar mentah: 10 `<img>`.

## §10 Testimoni
- TIDAK ADA testimoni — tidak ada nama dan tidak ada teks kutipan.

## §11 Harga
- TIDAK ADA harga di situs ini.

## §12 Catatan dan perbedaan
- **Raw vs browser — heading:** H2 mentah ×3: "Today's research is constrained by rigid funding cycles and arbitrary timelines, rather than data-driven logic." (pernyataan panjang — TIDAK ADA di listing browser sebagai H2), "Programs", "Opportunity areas". H3 mentah ×4 (hanya 4 program) — "ABOUT Ridgeline 352" dan "Contact" TIDAK ADA di HTML mentah (kemungkinan JS-rendered). Build memakai heading sesuai browser; menunggu verifikasi Moy.
- **Raw — careers:** 6 nama peran TIDAK ADA di HTML mentah (konten diambil via JS); "(6)" juga TIDAK ADA di HTML mentah. Build memakai data browser.
- **Raw HTML (terminal):** homepage 42.021 byte; H1 ×1 (sama dengan browser); H2 ×3; H3 ×4; 0 `<video>`; 0 `<iframe>`; 10 `<img>`; CSS situs 51.396 karakter + lightbox library 25.343 karakter; TIDAK ADA elemen loader.
- **Tab title:** semua halaman "Ridgeline 352 — Science needs a new operating system."
- **§8A counts:** V=10, B=0, X=0. Filled: 14/20.
