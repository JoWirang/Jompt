# PROMPT FINAL — Harbor Craft 18 (#713, Lapa, batch 143)

Replika 1:1 situs Harbor Craft 18 / cortezdesignvisuals (https://harborcraft18.example) — homepage (seperti teramati di browser) + 5 sub-halaman (semuanya WordPress critical error identik). Tulis SEMUA copy dari spesifikasi `spesifikasi-selvin-cortez.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Header: logo "Harbor Craft 18 DESIGN VISUALS" kiri atas (sticky); nav "Home", "Work", "About", "Contact", "Photography", "Videography", "Drone", "Let's Connect" (tercantum di page content, TIDAK terlihat di screenshot — bangun dengan panel catatan). Pil "GET IN TOUCH" tetap di kanan bawah.
- Hero: H1 "Let's create something together" (tampil kapital). Subtitle verbatim: "My goal with photography is to capture that feeling of exploring a new place for the very first time — freezing it to be shared and re-lived over and over again." Efek glitch: bentuk hitam besar + huruf terdistorsi pelangi menutupi headline (berubah posisi antar load — animasi glitch generik tanpa klaim durasi). Cacat jam di kiri bawah hero, snapshot observasi: "undefined, undefined, 4:57:05 AM" + panel catatan.
- Portrait: H2 "CAPTURE THE BEST VERSION OF YOURSELF."; H3 "PORTRAIT"; kolase dengan 4 persegi hitam — panel berlabel "video unable to play" (BUKAN video); "See My Works", "See my portfolio", "See My Photography".
- "By land and by air" (H2); "ARCHITECTURE" (H2); marquee berulang "ARCHITECTURE ✦ COMMERCIAL ✦ REAL ESTATE ✦"; kolase diagonal yang bergeser saat scroll (panel berlabel); "Check out my work", "Discover more".
- "CAPTURING MOMENTS THAT MATTER" (H2); H3 "CONCERT"; H3 "CORPORATE EVENTS".
- "I'M Harbor Craft 18" (H2); H3 "ABOUT ME"; teks ringkasan (bukan verbatim): Harbor Craft 18 mengajar fotografi dan desain grafis di Concordia University di Montreal dan travelling. Kutipan verbatim: "Your first 10,000 photographs are your worst." — Henri Cartier-Bresson.
- Footer: H2 "SAY HELLO. LET'S WORK TOGETHER. DROP ME A LINE. I'D LOVE TO HEAR FROM YOU AND SEE WHERE WE CAN CREATE SOME AMAZING VISUALS, TOGETHER!"; "All content ©2026, Harbor Craft 18"; "hello@harborcraft18.example"; "Designed by a human. Shot on EOS Canon + dji ."; "Start the Journey"; "CONTACT ME"; "@harborcraft18"; "Follow me on Instagram"; "Visit my Flickr profile".

## SUB-HALAMAN
- pricing.html, about.html, blog.html, contact.html, careers.html: SEMUA halaman WordPress critical error identik, halaman putih polos. Judul tab "WordPress › Error". Teks persis: "There has been a critical error on this website." Link: "Learn more about troubleshooting WordPress." TIDAK ADA H1, H2, tombol, harga, footer, cookie dialog, video, atau animasi.

## ATURAN
- 0 video, 0 gambar, 0 inline script. Video kolase portrait diganti panel berlabel "video unable to play".
- TIDAK ADA harga di situs ini — jangan membangun harga apa pun.
- JANGAN membangun H1 di halaman error (tidak punya H1 live).
- JANGAN mengarang paragraf panjang — teks deskriptif mengikuti ringkasan spesifikasi, bukan kutipan.
- Cacat "undefined, undefined" dibangun apa adanya (snapshot) + panel catatan.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero headline glitch | tidak tercatat (glitch teramati bergerak di browser; terminal diblokir) | tidak tercatat | BELUM terverifikasi |
| 2 | Loader | 0 "loader" di HTML mentah; durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Marquee "ARCHITECTURE ✦ COMMERCIAL ✦ REAL ESTATE ✦" | tidak tercatat (marquee teramati berulang di browser; terminal diblokir) | tidak tercatat | BELUM terverifikasi |
| 4 | Header (logo sticky) | logo sticky (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 5 | Tombol/hover | tidak tercatat (terminal diblokir — homepage error WordPress via curl) | tidak tercatat | BELUM terverifikasi |
| 6 | Video kolase portrait (tidak bisa diputar) | video tidak bisa diputar (4 persegi hitam di kolase portrait); durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 7 | Scroll-reveal (heading footer; kolase bergeser) | tidak tercatat (reveal teramati di browser; terminal diblokir) | tidak tercatat | BELUM terverifikasi |
| 8 | Cookie/modal | tidak tercatat (tidak ada cookie dialog) | tidak tercatat | BELUM terverifikasi |
| 9 | Footer | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 10 | Cacat jam "undefined, undefined" | tidak tercatat (cacat jam "undefined, undefined" teramati di hero) | tidak tercatat | BELUM terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://harborcraft18.example — dicek terminal 28 Nov 2026, homepage mengembalikan WordPress critical error (2.701 byte) pada 2 percobaan (1 retry); TIDAK ADA file CSS yang bisa diambil.
- BELUM TERAMATI — terminal diblokir: homepage mengembalikan halaman WordPress critical error ("There has been a critical error on this website.", judul tab "WordPress › Error"), bukan homepage normal. 0 href CSS, 0 <video>, 0 "loader", tidak ada meta description, tidak ada H1 di HTML mentah.
- Font / warna token / durasi & easing / layout & mobile: tidak tercatat (tidak ada CSS yang bisa dibedah).
- Catatan penting: homepage TAMPIL NORMAL di browser saat observasi visual (28 Nov 2026, 04:49–04:58 +03), tetapi via curl saat build homepage juga error — situs tampaknya rusak berselang (intermittent). Build homepage mengikuti observasi browser; kelima sub-page dibangun sebagai halaman WordPress critical error (yang juga error di browser saat observasi).
- §8A diisi dari observasi browser yang terverifikasi; semua sel durasi tanpa temuan terminal ditulis "tidak tercatat" / "BELUM terverifikasi".
- Folder /tmp/selvin-cortez-cek sudah dihapus; HTML mentah tidak di-commit.
