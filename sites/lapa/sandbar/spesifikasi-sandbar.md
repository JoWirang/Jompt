# SPESIFIKASI REPLIKA — Beacon Labs 32 (#837, Lapa, batch 168)

## 1. IDENTITAS
- Situs: Beacon Labs 32 (Stream — Private Voice Ring) — https://beaconlabs32.example
- Nomor: #837 (fase 2 Lapa)
- Folder: `lapa/Beacon Labs 32/`
- Judul tab homepage: "Stream: Private Voice Ring — Notes, Chat, Dictation"

## 2. RINGKASAN
Beacon Labs 32 menjual Stream, cincin suara privat (private voice ring) untuk menangkap pikiran dengan berbicara — notes, chat, dictation. Homepage: hero "Think free.", section pengenalan, video "A Day With Stream", section Connect (video disabled), second-brain, capture, bahasa, private mic, mode Notes/Chat/Dictation, footer "Stay Updated". /pricing, /blog, /contact 404 krem polos; /about redirect ke /press (tanpa H1); /careers hidup (tanpa H1/H2 di atas). Cookie banner hitam di semua halaman; popup "Stay Updated" muncul saat scroll — TIDAK dibangun sebagai popup. TIDAK ADA harga di mana pun.

## 3. STRUKTUR NAVIGASI
- Header/nav: logo "Beacon Labs 32", "Our Thinking", "Press", "Careers", "Contact Us", "Shop", tombol "Order Stream".
- Footer: "Stay Updated", "Early updates and exclusive drops", field email; kolom "About" (Our Thinking, Press, Careers, Contact Us), "Stream" (Shop, Building Stream, A Day with Stream), "Resources" (FAQs, Support Hub, Security, Downloads); sosial Instagram, X, Youtube, LinkedIn, Discord; "© 2026 Beacon Labs 32".

## 4. WARNA & TIPOGRAFI
- Warna (terminal): krem #dedbca (9×) / #e9e6d7; latar terang #faf8f0; aksen biru #00b2ff (18×); biru link #3898ec; abu-biru #4a5464 (10×); teks gelap #0c0b0b.
- Font (terminal): "Messina Sans", Arial, sans-serif (font utama situs).
- Ukuran teks (terminal): 1.6rem (48×), 2.2rem (32×), 2rem (19×), 1.4rem, 1.3rem, 1.8rem, 14px, 1.2rem, 4rem, 3rem.
- Breakpoint (terminal): max-width 479/991/767; min-width 480/768/1024.
- Radius (terminal): 50% (19×), 10px (19×), 100px (17×), 20px, 8px. prefers-reduced-motion: 0 aturan.
- Easing tersering (terminal): ease (44×); cubic-bezier(.215,.61,.355,1) (22×).

## 5. URUTAN SECTION HOMEPAGE
1. Hero: H1 "Think free."; sub "The private voice ring for everything on your mind" (baris ini dari HTML mentah, di samping H1 — lihat §12); label "Order Stream", "Scroll to Explore", "Explore Stream", "Shop Stream", "Get early access".
2. "Get to know Stream": pengenalan ringkas — Stream adalah cincin suara privat untuk menangkap pikiran dengan berbicara.
3. "The mind moves fast. Speak it.": pita krem kosong besar antar section; teks/gambar fade/slide-in saat scroll (panel catatan).
4. "Introducing: A Day With Stream": panel video berlabel — close-up mulut dengan kontrol play, tidak diputar (bukan player).
5. "Make a note, chat, dictate".
6. "Connect anywhere.": panel video disabled — "Unable to play media." (bukan player).
7. "Hear it. Don't miss it."
8. "Your Second Brain, Always Listening".
9. "Capture Anything, Keep Everything".
10. "Speak Naturally, In Any Language".
11. "Private Mic".
12. "Capture Anything, Keep Everything" (kemunculan kedua).
13. "Think It. Speak It."
14. Mode: "Notes", "Chat", "Dictation".
15. Panel catatan popup: popup "Stay Updated" muncul di tengah saat scroll (field email, "Submit", "No, thanks", kontrol tutup; latar blur/dim) — TIDAK dibangun sebagai popup; setelah reload popup tidak muncul lagi.
16. Footer (lihat §3). Cookie banner hitam kanan bawah (lihat §7).

## 6. HARGA & STATISTIK
- Harga: TIDAK ADA. Tidak ada harga di homepage, /press, /careers, atau halaman 404.
- Statistik: tidak ada statistik angka di laporan.

## 7. DETAIL HOMEPAGE
- H1: "Think free." (browser; HTML mentah "Think free" tanpa titik — build memakai bentuk browser).
- H2 (berurutan): "Get to know Stream"; "The mind moves fast. Speak it."; "Introducing: A Day With Stream"; "Make a note, chat, dictate"; "Connect anywhere."; "Hear it. Don't miss it."; "Your Second Brain, Always Listening"; "Capture Anything, Keep Everything"; "Speak Naturally, In Any Language"; "Private Mic"; "Capture Anything, Keep Everything" (kedua); "Think It. Speak It."; "Notes"; "Chat"; "Dictation"; "Stay Updated" (popup/footer).
- Cookie banner: ada di semua halaman, kotak hitam kanan bawah, tidak ditutup. Isi ringkasan: cookie dipakai untuk mengoptimalkan fungsi, menganalisis performa, dan mempersonalisasi pengalaman; sebagian esensial. Tombol "Accept" dan "Preferences", link "Learn more".
- Popup: "Stay Updated" muncul di tengah saat scroll sekitar section Speak/Introducing — "Early updates and exclusive drops", field email, "Submit", "No, thanks", kontrol tutup; latar blur/dim; tetap di tengah sementara halaman scroll di belakangnya; menutupi tengah section berikutnya. Setelah reload, popup tidak terlihat di tampilan yang dipulihkan.
- Video/iframe: satu elemen video untuk "Introducing: A Day With Stream" (close-up mulut + kontrol play; tidak diputar) — panel berlabel. Video kedua di section Connect berstatus disabled "Unable to play media." — panel berlabel. TIDAK ADA iframe.
- Loading/blank: cek gambar 0–4 decoded per tampilan, 0 pending, 0 unavailable. Pita krem kosong besar antar section (mis. viewport hanya menampilkan "The mind moves fast. Speak it.") — section tinggi yang dipicu scroll, bukan gagal load. Reload: kembali ke posisi tengah (sekitar Notes/Chat/Dictation), bukan ke atas; cookie banner tetap; popup tidak muncul lagi.
- Animasi/gerakan: teks dan gambar fade/slide-in saat scroll; tidak ada gerakan lain yang tertangkap di screenshot diam.
- Testimoni: TIDAK ADA nama testimoni.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Video hero "A Day With Stream" | elemen video dengan kontrol play, tidak diputar (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Video Connect disabled | video kedua berstatus disabled "Unable to play media." (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Fade/slide-in saat scroll + pita krem kosong | teks/gambar fade/slide-in saat scroll; pita krem kosong besar antar section (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 4 | Popup "Stay Updated" muncul saat scroll | popup muncul di tengah saat scroll, tetap di tengah sementara halaman scroll di belakang (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 5 | Logo press pending (8 pending) | 8 logo press masih pending saat sampling pertama di /press (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 6 | Plyr fade-in/popup (CSS) | animation plyr-fade-in .3s ease; plyr-popup .2s ease ada di CSS | ease | terverifikasi |
| 7 | Plyr progress + spin (CSS) | animation plyr-progress 1s linear infinite; spin .8s linear infinite ada di CSS | linear | terverifikasi |
| 8 | Swiper preloader spin (CSS) | animation swiper-preloader-spin 1s infinite linear ada di CSS | linear | terverifikasi |
| 9 | Transitions (CSS) | transition all 0.2s linear; all 0.6s cubic-bezier(0.625,0.05,0,1); all 350ms; transform 0.5s ease-out ada di CSS | cubic-bezier(0.625,0.05,0,1) | terverifikasi |
| 10 | Video di HTML mentah | 8 <video> di HTML mentah (bunny-bg, muted, playsinline); browser hanya mengekspos 1 video + 1 disabled | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Tombol/link: "Order Stream", "Scroll to Explore", "Explore Stream", "Shop Stream", "Get early access", "Go Home" (404), "Open Roles" (careers), "Submit" (newsletter), "Accept"/"Preferences" (cookie).
- Newsletter footer: field email + "Submit" (statis).
- Video: panel berlabel (bukan player). Popup: TIDAK dibangun sebagai popup (hanya panel catatan + blok footer "Stay Updated").
- Semua gambar sebagai panel berlabel kosong (bukan &lt;img&gt;).

## 9. SUBPAGE
- /pricing — 404, tanpa redirect. Title "Not Found". Halaman krem polos: H3 "Page Not Found", pesan ringkasan (halaman tidak ada atau telah dipindahkan), link "Go Home". Tanpa header/footer situs, tanpa harga. Hanya cookie banner.
- /about → /press. Title "Press: Stream, the Private Voice Ring | Beacon Labs 32". TANPA H1 di atas. H2: "Awards" dan "Press". Area Awards (badge penghargaan) dan Press (baris logo press) sebagai panel berlabel. Sampling pertama: 2 decoded, 8 pending; logo sebagian terlihat. Tanpa harga.
- /blog — 404, sama seperti /pricing (H3 "Page Not Found", "Go Home", hanya cookie banner).
- /contact — 404, sama seperti /pricing dan /blog.
- /careers — hidup, tanpa redirect. Title "Careers | Beacon Labs 32". TANPA H1/H2 di atas; konten paragraf tengah: perusahaan interface berbasis di New York City, didirikan 2023 oleh Mina Fahmi dan Kirak Hong, pengalaman di Meta, Apple, Peloton, Equinox, didukung Adjacent, Kindred, True, Upfront, Betaworks, bertujuan membantu orang berpikir lebih bebas, "self extension" sebagai north star. Diakhiri link "Open Roles". Foto: tangan memegang ponsel sambil memakai cincin (panel berlabel). Tanpa harga.

## 10. FOOTER
- Lihat §3.

## 11. ALUR PENGGUNA
- Homepage dan /careers hidup; /pricing, /blog, /contact 404; /about redirect ke /press. Tanpa redirect lain.

## 12. YANG BELUM PASTI
- Sub-line hero "The private voice ring for everything on your mind" ada di HTML mentah tepat setelah H1 (class p22 cc-hp-hero); laporan browser tidak mengutipnya secara terpisah — dibangun sebagai sub-line hero, dicatat di sini.
- H1 mentah "Think free" (tanpa titik) vs browser "Think free." — build memakai bentuk browser.
- 8 &lt;video&gt; di HTML mentah (bunny-bg, muted, playsinline); browser hanya mengekspos 1 video + 1 disabled — build mengikuti browser (panel berlabel).
- 1 "USD" di HTML mentah: di JSON `window.__WEBFLOW_CURRENCY_SETTINGS` (currencyCode "USD", symbol "$") — BUKAN harga tampil; tidak ada di build.
