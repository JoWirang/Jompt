# Prompt Final — Sightline Craft (batch 243, #1212)

Situs: https://sightlinecraft.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK, setelah 1 retry dengan Referer).

## Ringkasan
- Homepage: https://sightlinecraft.example — judul "Sightline Craft — Book Trailers, AI Film & Interactive Web".
- Studio 3D interaktif satu layar yang gelap ("The Sightline Craft studio"): banner "Sightline Craft" di atas tiga layar hitam besar, proyektor film di kanan bawah, kolam dengan tanaman di tengah bawah, meja dan monitor lama di kiri dan kanan, gulungan film di kiri bawah.
- Yang tetap menempel: "Sightline Craft" kiri atas, "MENU" kanan atas, "Privacy" kiri bawah, "SOUND · CLICK ANYWHERE" kanan bawah, "DRAG TO LOOK AROUND" tengah bawah.
- Scrolling TIDAK pernah meninggalkan adegan studio — tidak ada footer yang tercapai; tidak ada email, telepon, atau alamat. H1 listing-only (teks lengkap di HTML mentah, termasuk "Darren Brazeal").
- Label klip/reel: "FLAMINGO DAWN", "DANGER CLOSE", "THE OPERATOR", "HOUSE OF MIRRORS", "DÍA DE MUERTOS", "ABOVE THE FALLS", "INTO THE DEEP", "SEA DRAGON", "VORTEX RISE", "SELECTED WORK 8-PAGE CASE STUDY", "THE PROJECTOR".
- Video/iframe: 4 video di listing ("Unable to play media."), 0 di HTML mentah; 0 iframe.
- /pricing, /about, /blog, /contact, /careers: semuanya halaman yang sama — H1 "This reel is missing." + "There is nothing at this address. The studio is still open." + tombol "BACK TO THE ROOM".

## Struktur halaman
- `index.html` — adegan studio 3D satu layar (banner + tiga layar + label reel + titik interaktif + 4 panel video + sudut fixed).
- `pricing.html` — halaman "This reel is missing." (H1 + teks + tombol "BACK TO THE ROOM").
- `about.html` — halaman "This reel is missing." yang sama.
- `blog.html` — halaman "This reel is missing." yang sama.
- `contact.html` — halaman "This reel is missing." yang sama.
- `careers.html` — halaman "This reel is missing." yang sama.
- `style.css` — gaya (latar #05090a; krem #e9e2d0; teal #5fc9c2; amber #f0a75a; Cinzel / Inter).
- `script.js` — catatan + tombol MENU (panel catatan).

## Homepage
- Header fixed (.nav) + banner "Sightline Craft" + "BOOK TRAILERS AI FILM" + tiga layar hitam dengan label klip ("FLAMINGO DAWN 01/10", "DANGER CLOSE 01/10", "THE OPERATOR") + daftar reel + titik interaktif (VFX 1, meja operator, feature screen, VFX 2, monitor bank, proyektor) + 4 panel video "Unable to play media." + sudut fixed (Privacy, DRAG TO LOOK AROUND, SOUND · CLICK ANYWHERE).
- H1 lengkap dari HTML mentah, dibangun tersembunyi secara visual (di situs asli teks lengkapnya hanya listing-only).

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: masing-masing halaman "This reel is missing." yang identik (H1 + teks + tombol "BACK TO THE ROOM" ke beranda).

## Media dan animasi — ringkasan
- Video: 4 di listing ("Unable to play media."); 0 mentah. Iframe: 0 di listing; 0 mentah. Gambar: 0 `<img>` mentah.
- Animasi teramati browser: sudut kamera dan label/hitungan klip berubah saat scrolling (01/10 → 02/10 → 03/10 → 04/10); beberapa label tampak glitch/sebagian saat pemuatan awal ("THE OPERATOR — RES0-#", "HOUSE OF 00_/"). Tidak ada durasi yang diamati.

## Warna dan tipografi (terukur dari terminal)
- Token: --ink #05090a; --deep #0a1416; --panel #0f1d20; --cream #e9e2d0; --muted #9aa7a6; --teal #5fc9c2; --amber #f0a75a. Font: display 'Cinzel', 'Trajan Pro', Georgia, serif; body 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif; mono 'Share Tech Mono', ui-monospace, 'Cascadia Mono', Consolas, monospace.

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

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://sightlinecraft.example — dicek terminal 29 Nov 2026, homepage 9.932 byte, CSS 3 file, total 38.125 karakter (site.css 28.544, contact.css 5.283, analytics-privacy.css 4.295). Pengambilan pertama ketiga file CSS mengembalikan 406 Not Acceptable (Mod_Security); 1 retry dengan header Referer berhasil.
- Font: display 'Cinzel', 'Trajan Pro', Georgia, serif; body 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif; mono 'Share Tech Mono', ui-monospace, 'Cascadia Mono', Consolas, monospace.
- Warna token: --ink #05090a; --deep #0a1416; --panel #0f1d20; --line rgba(233, 226, 208, 0.12); --cream #e9e2d0; --muted #9aa7a6; --teal #5fc9c2; --amber #f0a75a.
- Elemen utama: `.nav { position: fixed; inset: 0 0 auto 0; z-index: 20; }`; `.tw-privacy-panel`, `.tw-privacy-trigger`, `.tw-contact` position:fixed; `.tw-m .m-sheet` position:sticky; H1 mentah ×1 (teks lengkap termasuk "Darren Brazeal"); video mentah 0; iframe mentah 0; img mentah 0; /pricing mentah H1 ×1 "This reel is missing.".
- Durasi & easing: co-ping 2.8s ease-out infinite; cue 2.2s ease-in-out infinite; m-flick .43s linear both; m-flick-in .52s linear both; menu-in .16s ease-out; twc-in .18s ease-out; wf-a 23s linear infinite; wf-b 15s linear infinite; transisi tersering opacity .6s ease (2×); ease 8×, ease-out 3×, ease-in-out 1×, cubic-bezier(.3,.7,.25,1) 2×; keyframes: co-ping, cue, m-flick, m-flick-in, menu-in, tw-dark, tw-flash, tw-glow, twc-in, wf-a, wf-b.
- Layout & mobile: breakpoint 480px, 560px, 700px, 760px, max-height 520px, pointer: coarse, hover: hover, orientation: landscape; prefers-reduced-motion ADA (4 penyebutan di CSS).
- Yang BELUM TERAMATI: durasi keyframes tw-dark / tw-flash / tw-glow (animasi dimatikan: animation: none !important); interval perubahan label klip saat scroll tidak tercatat; isi menu tidak tercatat (menu tidak pernah dibuka).
