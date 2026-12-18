# Prompt Final — Vespera 90 (Batch 199)

## Informasi situs
- Nomor: #991
- Situs: Vespera 90 — vespera90.example
- Sumber: OnePageLove
- Judul tab: homepage "Vespera 90 László Kántor"; /blog "Notes – Vespera 90 László Kántor"; /pricing, /about, /contact, /careers "Not found – Vespera 90 László Kántor".
- Lingkungan observasi: Environment 1.
- Redirect: tidak ada redirect; /blog hanya mendapat trailing slash (/blog/).

## Struktur halaman
- index.html: homepage putih (layar "LOADING" lalu nama besar; TANPA H1; H2 hanya dari listing + panel catatan; dock ikon saja di bawah tengah; 4 kartu proyek; About, Contact, Socials).
- pricing.html / about.html / contact.html / careers.html: 404 yang sama ("404" sangat besar pucat + maskot biru bermata sebagai "0" tengah; H1 "404" HANYA dari listing + panel catatan; hitung mundur 8 detik kembali ke index).
- blog.html: "Notes" (H1 "Notes"; 2 entri: "09.11.2026 — Jobs" dan "08.11.2026 — A marker that draws itself" + gambar kecil).
- Jumlah H1 per halaman: index 0, pricing 1, about 1, blog 1, contact 1, careers 1.

## Isi homepage
- Layar awal: "LOADING" + persen (terlihat 73) + progress bar ~1/3, lalu konten muncul.
- Atas: "Δ○" kiri atas, "ようこそ。" tengah atas, nama sangat besar "Vespera 90" / "László Kántor" (teks biasa, BUKAN heading — tidak ada H1 di homepage), foto potret hitam-putih pria berkacamata hitam di kanan, titik hijau + "Available for work" kanan atas, "Based in Germany — working worldwide".
- Intro DIRINGKAS: pemilik adalah desainer dan developer multidisiplin berusia 21 tahun, bekerja di graphic design, interface, web design dan motion.
- Dock pill melayang di bawah tengah berisi ikon saja — TANPA label teks. Nav "Index"/"Work"/"Notes"/"Socials"/"About"/"Contact"/"Privacy Policy"/"Imprint" HANYA dari listing — dibangun sebagai tautan + panel catatan.
- "Selected Work" (teks biasa, BUKAN heading) + 4 kartu proyek (BUKAN produk, TANPA harga): "Cellwise" — Concept, UI/UX, 2026 (concept cell-biology app); "Lots" — Client Work, UI/UX, Web Design, 2026 (client lottery/giveaway web experience); "MBA" — Client Work, Brand Design, Web Design, 2025 (client brand and web work); "Taler" — Client Work, UI/UX, Web Design, 2026 (client card-and-finance interface). H2 kartu HANYA dari listing — dibangun sebagai H2 + panel catatan listing-only.
- 2 iframe (listing only, bernama "Lots" dan "Taler") — dibangun sebagai panel iframe berlabel. Maskot biru bermata di ubin "Lots" adalah salah satu iframe; menurut listing matanya mengikuti kursor.
- "See all my work" dan "More" (H2, HANYA dari listing + panel catatan).
- About DIRINGKAS: desainer/developer berbasis di Jerman, bekerja di seluruh dunia, terbuka untuk kerja. Contact: email "hello@vespera90.example" (pill "Copy email" + "Get in touch"), "Local Time in Germany" (detik maju antar observasi: 22:38:42, 22:38:49, 22:39:20 — interval tick tidak diukur). Socials (listing only): X, LinkedIn, Framer, Mail.
- TANPA alamat/telepon/testimoni/cookie banner/produk/harga. 0 video, 2 iframe (listing only). Reload TIDAK kembali ke atas (tetap di area footer/contact).
- Footer: "© 2026", "Based in Germany — working worldwide".

## Isi sub-halaman
- /pricing, /about, /contact, /careers: SEMUA 404 yang sama — "404" sangat besar pucat, lingkaran biru bermata sebagai "0" tengah, "Site was not found. Go back to index or wait 8 seconds.", pill "Back to index"; H1 "404" HANYA dari listing + panel catatan. Hitung mundur 8 detik kembali ke index; terlihat turun 8 → 7 detik, tetapi kembalinya tidak ditunggu.
- /blog: LIVE di /blog/ — H1 "Notes" kiri atas, "Vespera 90 László Kántor" kanan atas, 2 entri ("09.11.2026 — Jobs"; "08.11.2026 — A marker that draws itself" + gambar kecil), "© 2026", dock ikon saja. Tidak ada teks blog selain judul entri yang dibaca.

## §8A — Durasi dan easing animasi (10 baris; filled 9/20)
| # | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Video | 0 `<video>` di HTML mentah (terverifikasi) | tidak tercatat | Terverifikasi |
| 2 | Gambar | tidak tercatat (22 `<img>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 3 | H1 | tidak tercatat (0 `<h1>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 4 | Iframe | tidak tercatat (2 `<iframe>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 5 | Loader "LOADING" | 0,25 detik ease-out (loader-in) + fade 0,5 detik ease (terukur di CSS) | ease-out / ease (terukur di CSS) | Terverifikasi |
| 6 | Jam "Local Time in Germany" | tidak tercatat (detik jam maju antar observasi, interval tidak diukur, teramati) | tidak tercatat | Terverifikasi |
| 7 | Animasi welcome-in / stagger-in (CSS) | 0,55 detik (welcome-in) / 0,8 detik (stagger-in, stagger 90ms per item) (terukur di CSS) | cubic-bezier(0.16, 1, 0.3, 1) (terukur di CSS) | Terverifikasi |
| 8 | Transition (CSS) | 0,2 detik (terukur di CSS, tersering, 10 kali) | ease (terukur di CSS, tersering, 37 kali) | Terverifikasi |
| 9 | Hitung mundur 404 | 8 detik (kembali ke index; 8→7 teramati) | tidak tercatat | Terverifikasi |
| 10 | Gerakan lain | tidak ada gerakan lain teramati (terverifikasi) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); filled 9/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Status: OK. Homepage 33.287 byte; 2 file CSS (style.css 52.621 byte + inter.css 909 byte), total 53.520 karakter.
- Jumlah mentah: 0 `<video>`, 22 `<img>`, 0 `<h1>`, 2 `<iframe>`. Literal "USD": 0 kali.
- Keyframes terukur (20 nama): loader-in 0,25 detik ease-out; welcome-in 0,55 detik cubic-bezier(0.16, 1, 0.3, 1); stagger-in 0,8 detik cubic-bezier(0.16, 1, 0.3, 1) dengan stagger 90ms per item (delay awal 100ms); logo-in 0,65 detik cubic-bezier(0.16, 1, 0.3, 1); logo-out 0,42 detik cubic-bezier(0.6, 0, 0.8, 0.2); welcome-out 0,28 detik cubic-bezier(0.6, 0, 0.8, 0.2); hint-pulse 1,4 detik ease-in-out infinite; hint-think 0,9 detik ease-in-out infinite; chess-board-in 0,9 detik; chess-piece-in 0,6 detik; chess-pop 0,4/0,6 detik; sq-in 0,6 detik; ui-tl-in 460ms / ui-tl-out 320ms cubic-bezier(0.22, 1, 0.36, 1); ui-tl-ray 800ms linear infinite; ui-tl-sweep 1,8 detik linear infinite; last-off 0,5 detik ease 0,5 detik forwards; shake 0,35 detik; code-in 0,3 detik ease; chess-fade 0,3 detik ease-out.
- Loader: animasi loader-in 0,25 detik ease-out; fade-out loader transition opacity 0,5 detik ease.
- Transition terukur: tersering 0,2 detik (10 kali); easing tersering ease (37 kali), lalu cubic-bezier(0.22, 1, 0.36, 1) (8 kali). Variabel spring: --spring / --spring-soft memakai fungsi linear() multi-stop, bukan cubic-bezier tunggal.
- Maskot: mascot-eyes transition transform 0,3 detik cubic-bezier(.34, 1.25, .64, 1).
- Font: Inter, "Apercu Mono Pro", "Geist Pixel".
- Breakpoint: max-width 600px (4 aturan), max-width 760px (2 aturan); prefers-reduced-motion: reduce (12 aturan).
- Yang BELUM TERAMATI: interval tick jam "Local Time in Germany" (tidak ada di HTML mentah — dirender JS); durasi hitung mundur 404 diukur dari teks halaman (8 detik) + observasi browser (8→7), bukan dari CSS; nilai layout container/grid dari class tidak dibedah di langkah ini.

## Catatan build
- Raw HTML vs browser (menunggu keputusan Moy): 0 `<video>`, 22 `<img>`, 0 `<h1>`, 2 `<iframe>` di HTML mentah. Literal "USD": 0 kali di HTML mentah.
- H2 "MBA" di listing browser vs H2 mentah "Mitteldeutsche Basketball Academy" — build mengikuti browser ("MBA"), varian mentah dicatat di spesifikasi §12.
- Level heading homepage: tidak ada H1; nama besar dan "Selected Work" adalah teks biasa, bukan heading; H2 hanya dari listing.
- H1 "404" di sub-halaman 404 level 1 HANYA dari listing — dibangun sebagai H1 + panel catatan listing-only.
- Maskot biru bermata di ubin "Lots" adalah salah satu dari 2 iframe (listing only); matanya mengikuti kursor menurut listing.
- Reload di homepage tidak kembali ke atas (tetap di area footer/contact).
