# Spesifikasi — Sightline Craft (batch 243, #1212)

Situs: https://sightlinecraft.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK, setelah 1 retry dengan Referer).

## §1 Ringkasan
- Homepage: https://sightlinecraft.example — judul "Sightline Craft — Book Trailers, AI Film & Interactive Web".
- Studio 3D interaktif satu layar yang gelap ("The Sightline Craft studio"): banner "Sightline Craft" di atas tiga layar hitam besar, proyektor film di kanan bawah, kolam dengan tanaman di tengah bawah, meja dan monitor lama di kiri dan kanan, gulungan film di kiri bawah.
- Yang tetap menempel: kiri atas "Sightline Craft", kanan atas "MENU", kiri bawah "Privacy", kanan bawah "SOUND · CLICK ANYWHERE"; "DRAG TO LOOK AROUND" di tengah bawah.
- Scrolling TIDAK pernah meninggalkan adegan studio — tidak ada footer yang tercapai. Home dan reload mengembalikan keadaan awal.
- H1 (listing-only): "Sightline Craft: cinematic book trailers, AI film and interactive web. Designed and built by Darren" — teks lengkapnya TIDAK terlihat ter-render di screenshot; hanya fragmen "Sightline Craft" dan "BOOK TRAILERS AI FILM" yang SEEN di banner tengah.
- Label klip/reel SEEN di layar studio: "FLAMINGO DAWN", "DANGER CLOSE", "THE OPERATOR", "HOUSE OF MIRRORS", "DÍA DE MUERTOS", "ABOVE THE FALLS", "INTO THE DEEP", "SEA DRAGON", "VORTEX RISE", ditambah "SELECTED WORK 8-PAGE CASE STUDY" dan "THE PROJECTOR".
- Titik interaktif (wording listing-only): "VFX 1: play the next clip", "The operator's desk: open the resume (PDF)", "Feature screen: play the trailer with sound", "VFX 2: play the next clip", "The monitor bank: open the portfolio (PDF)", "The projector: change the reel".
- TIDAK ADA harga, testimoni, atau detail kontak. Footer tidak tercapai; tidak ada email, telepon, atau alamat.
- Jumlah video dan iframe dari listing halaman: 4 video, 0 iframe; 0 video, 0 iframe di HTML mentah.
- /pricing, /about, /blog, /contact, /careers: semuanya halaman yang sama — H1 "This reel is missing." + "There is nothing at this address. The studio is still open." + tombol "BACK TO THE ROOM".

## §2 Struktur halaman
- `index.html` — adegan studio 3D satu layar (banner + tiga layar + label reel + titik interaktif + 4 panel video + sudut fixed).
- `pricing.html` — halaman "This reel is missing." (H1 + teks + tombol "BACK TO THE ROOM").
- `about.html` — halaman "This reel is missing." yang sama.
- `blog.html` — halaman "This reel is missing." yang sama.
- `contact.html` — halaman "This reel is missing." yang sama.
- `careers.html` — halaman "This reel is missing." yang sama.
- `style.css` — gaya (latar #05090a; krem #e9e2d0; teal #5fc9c2; amber #f0a75a; Cinzel / Inter; token terukur dari terminal).
- `script.js` — catatan + tombol MENU (panel catatan).

## §3 Homepage
- Atas seperti SEEN: studio 3D interaktif satu layar yang gelap. Kiri atas "Sightline Craft", kanan atas "MENU". Tengah: banner besar "Sightline Craft" di atas tiga layar hitam besar, dengan proyektor film di kanan bawah, kolam dengan tanaman di tengah bawah, meja dan monitor lama di kiri dan kanan, serta gulungan film di kiri bawah. Kiri bawah "Privacy", kanan bawah "SOUND · CLICK ANYWHERE". Pada pemuatan pertama ketiga layar besar itu hitam; setelah scrolling, gambar/klip muncul di layar-layar itu.
- H1, teks persis (listing-only): "Sightline Craft: cinematic book trailers, AI film and interactive web. Designed and built by Darren". Teks lengkapnya TIDAK terlihat ter-render di screenshot mana pun. Hanya fragmen yang SEEN di banner tengah: "Sightline Craft" dan "BOOK TRAILERS AI FILM".
- Ringkasan: listing tidak memberikan paragraf sub-copy terpisah di luar H1; label studio yang terlihat menampilkan studio sebagai tempat untuk book trailer, AI film, dan web interaktif, dengan studi kasus karya terpilih dan resume/portofolio.
- Heading dalam urutan halaman: H1 (listing-only) seperti di atas. Tidak ada H2 atau heading lain yang ada di listing beranda atau SEEN.
- Produk/layanan: label klip/reel seperti §1; tidak ada harga.
- Testimoni: tidak ada yang SEEN dan tidak ada di listing.
- Footer: tidak ada yang diamati. Tidak ada footer yang tercapai lewat scrolling, dan tidak ada email, nomor telepon, atau alamat yang muncul di screenshot mana pun atau di listing beranda. Satu-satunya string sudut bawah yang SEEN adalah "Privacy" dan "SOUND · CLICK ANYWHERE".
- Kegagalan pemuatan: pada pemuatan pertama dan setelah reload, tiga layar besar di tengah hitam, dan listing melaporkan keempat video sebagai "Unable to play media." (wording listing-only; layar-layar itu sendiri SEEN hitam). Pada pemuatan pertama pemeriksaan gambar melaporkan 0 ter-decode dan 8 pending; setelah reload melaporkan 4 ter-decode dan 4 pending.
- Varian setelah reload: reload mengembalikan halaman ke keadaan awal — tiga layar tengah hitam, banner "Sightline Craft" terlihat, klip di-reset ke "FLAMINGO DAWN 01/10" dan "DANGER CLOSE 01/10", dan string header/footer yang sama tetap. URL dan judul tidak berubah.

## §4 Sub-halaman
- /pricing: H1 SEEN "This reel is missing."; "There is nothing at this address. The studio is still open."; tombol "BACK TO THE ROOM". Tidak ada pricing, paket, atau harga.
- /about: H1 SEEN "This reel is missing."; teks dan tombol yang sama. Tidak ada konten about.
- /blog: H1 SEEN "This reel is missing."; teks dan tombol yang sama. Tidak ada posting blog.
- /contact: H1 SEEN "This reel is missing."; teks dan tombol yang sama. Tidak ada detail kontak atau formulir.
- /careers: H1 SEEN "This reel is missing."; teks dan tombol yang sama. Tidak ada konten pekerjaan atau karier.
- Header "Sightline Craft" / "MENU" dan footer "Privacy" / "SOUND · CLICK ANYWHERE" juga SEEN di halaman-halaman ini.

## §5 Media dan animasi — ringkasan
- Video: 4 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar: 0 `<img>` di HTML mentah.
- Animasi teramati browser: scrolling mengubah sudut kamera di dalam studio dan mengubah label/hitungan klip di layar (misalnya "FLAMINGO DAWN 01/10" lalu "DÍA DE MUERTOS 02/10", "DANGER CLOSE 01/10" lalu "ABOVE THE FALLS 02/10", lalu "INTO THE DEEP 03/10", "SEA DRAGON 03/10", "VORTEX RISE 04/10"). Pada pemuatan awal beberapa label di layar tampak glitch/sebagian, misalnya "THE OPERATOR — RES0-#" dan "HOUSE OF 00_/". Tidak ada durasi yang diamati atau diperkirakan.
- Kegagalan: tiga layar tengah hitam saat pemuatan dan setelah reload; keempat video "Unable to play media."; gambar 0 ter-decode / 8 pending saat pemuatan pertama, 4 ter-decode / 4 pending setelah reload.
- Varian setelah reload: kembali ke keadaan awal (lihat §3).

## §6 Warna dan tipografi (terukur dari terminal)
- Warna token: --ink #05090a; --deep #0a1416; --panel #0f1d20; --line rgba(233, 226, 208, 0.12); --cream #e9e2d0; --muted #9aa7a6; --teal #5fc9c2; --amber #f0a75a.
- Font: display 'Cinzel', 'Trajan Pro', Georgia, serif; body 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif; mono 'Share Tech Mono', ui-monospace, 'Cascadia Mono', Consolas, monospace.

## §7 Animasi — ringkasan
- Keyframes di CSS (11): co-ping, cue, m-flick, m-flick-in, menu-in, tw-dark, tw-flash, tw-glow, twc-in, wf-a, wf-b.
- Durasi terukur: co-ping 2.8s ease-out infinite (.co .ping); cue 2.2s ease-in-out infinite (.scroll-cue::after); m-flick .43s linear both; m-flick-in .52s linear both; menu-in .16s ease-out; twc-in .18s ease-out; wf-a 23s linear infinite (.waterfx .wf-spk-a); wf-b 15s linear infinite (.waterfx .wf-spk-b); transisi tersering opacity .6s ease (2×), lalu .15s–.8s (border-color .15s, background .2s, color .2s, opacity .38s ease, opacity .25s + transform .25s, transform .6s ease).
- Keyframes tw-dark / tw-flash / tw-glow ADA di CSS tetapi animasinya dimatikan (`.ambientfx .flick, .ambientfx .fglow { animation: none !important; }`).
- Easing: ease 8×, ease-out 3×, ease-in-out 1×, cubic-bezier(.3,.7,.25,1) 2×.
- prefers-reduced-motion: ADA (4 penyebutan di CSS).
- Posisi fixed di CSS: .nav (inset 0 0 auto 0, z-index 20); .tw-privacy-panel; .tw-privacy-trigger; .tw-contact (inset 0). Sticky: .tw-m .m-sheet.
- CSS sempat diblokir: pengambilan pertama ketiga file CSS mengembalikan 406 Not Acceptable (Mod_Security); 1 retry dengan header Referer berhasil.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Navigasi tetap di atas (.nav position:fixed) | tidak berlaku (position:fixed, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | 4 video di listing ("Unable to play media.") vs 0 di HTML mentah | tidak berlaku (video tidak dapat diputar — "Unable to play media.", terverifikasi di listing; 0 `<video>` di HTML mentah) | tidak berlaku (tidak ada video yang diputar) | Terverifikasi |
| 3 | Label klip berubah saat scroll (01/10 → 04/10) | tidak tercatat (perubahan teramati tanpa durasi; interval tidak tercatat) | tidak tercatat | Belum terverifikasi |
| 4 | Animasi wf-a (waterfx spark) | 23 detik (wf-a 23s linear infinite, terverifikasi di CSS) | linear | Terverifikasi |
| 5 | Animasi wf-b (waterfx spark) | 15 detik (wf-b 15s linear infinite, terverifikasi di CSS) | linear | Terverifikasi |
| 6 | Animasi cue (scroll-cue) | 2,2 detik (cue 2.2s ease-in-out infinite, terverifikasi di CSS) | ease-in-out | Terverifikasi |
| 7 | Animasi co-ping | 2,8 detik (co-ping 2.8s ease-out infinite, terverifikasi di CSS) | ease-out | Terverifikasi |
| 8 | Animasi m-flick / m-flick-in | 0,43 detik (m-flick) / 0,52 detik (m-flick-in) (terverifikasi di CSS) | linear | Terverifikasi |
| 9 | Animasi masuk menu / kontak (menu-in / twc-in) | 0,16 detik (menu-in) / 0,18 detik (twc-in) (terverifikasi di CSS) | ease-out | Terverifikasi |
| 10 | prefers-reduced-motion di CSS | ADA (4 penyebutan di CSS) | tidak berlaku (animasi hanya saat motion diizinkan) | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 18/20.

## §9 Media
- Video: 4 di listing ("Unable to play media."); 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar: 0 `<img>` di HTML mentah.
- Layar hitam saat pemuatan dan setelah reload; gambar 0 ter-decode / 8 pending saat pemuatan pertama, 4 ter-decode / 4 pending setelah reload.

## §10 Testimoni
- TIDAK ADA testimoni dan TIDAK ADA nama testimoni yang SEEN atau listing-only.

## §11 Harga
- TIDAK ADA harga yang SEEN atau listing-only.

## §12 Perbedaan dan catatan
- H1 mentah ×1: "Sightline Craft: cinematic book trailers, AI film and interactive web. Designed and built by Darren Brazeal." — listing browser memotongnya pada "Designed and built by Darren" (tanpa "Brazeal"); build memakai teks mentah lengkap.
- Raw vs browser — video: 4 video di listing ("Unable to play media.") vs 0 `<video>` di HTML mentah — video di listing dimuat lewat JS, bukan elemen video di HTML mentah; build memakai 4 panel berlabel "Unable to play media.".
- Raw vs browser — /pricing: H1 mentah ×1 "This reel is missing." — sama dengan listing browser (SEEN).
- CSS sempat diblokir 406 Mod_Security pada pengambilan pertama; 1 retry dengan header Referer berhasil (3 file CSS, 38.125 karakter).
- Keyframes tw-dark / tw-flash / tw-glow dimatikan di CSS (animation: none !important) — tidak dibangun sebagai animasi berjalan.
- Menu tidak pernah dibuka dalam observasi — isi menu tidak tercatat; tombol MENU di replika hanya menampilkan panel catatan.
- Tidak ada literal "USD" di situs ini; tidak ada harga dengan simbol "$" di situs ini.
