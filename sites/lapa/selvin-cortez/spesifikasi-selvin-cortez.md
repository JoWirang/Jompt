# SPESIFIKASI REPLIKA — Harbor Craft 18 (#713, Lapa, batch 143)

## 1. IDENTITAS
- Situs: Harbor Craft 18 (cortezdesignvisuals) — https://harborcraft18.example
- Nomor: #713 (fase 2 Lapa)
- Folder: `lapa/selvin-cortez/`
- Judul tab homepage: "cortezdesignvisuals – My goal with photography is to capture that feeling of exploring a new place for the very first time — freezing it to be shared and re-lived over and over again."
- Meta description (terminal): tidak ada — homepage mengembalikan halaman WordPress critical error via curl (terminal diblokir, lihat §12).

## 2. RINGKASAN
Harbor Craft 18 adalah fotografer (portrait, arsitektur, aerial/drone, konser, corporate event) yang mengajar fotografi dan desain grafis di Concordia University, Montreal. Homepage: hero dengan efek glitch, H1 "Let's create something together", marquee arsitektur, kolase foto diagonal, kutipan Henri Cartier-Bresson, footer "SAY HELLO…". Kelima sub-halaman (/pricing, /about, /blog, /contact, /careers) semuanya WordPress critical error — bukan halaman yang diminta. Catatan penting: homepage masih tampil normal di browser saat observasi (04:49–04:58), tetapi saat inspeksi terminal (build) homepage juga mengembalikan halaman error WordPress via curl (2× percobaan) — situs tampaknya rusak berselang (intermittent).

## 3. STRUKTUR NAVIGASI
- Header: logo "Harbor Craft 18 DESIGN VISUALS" kiri atas tetap terlihat selama scroll (sticky/fixed secara visual). Pil "GET IN TOUCH" di kanan bawah tampak di atas halaman dan di footer.
- Link navigasi yang tercantum di page content (TIDAK terlihat di screenshot — hanya logo yang tampak): "Home", "Work", "About", "Contact", "Photography", "Videography", "Drone", "Let's Connect".

## 4. WARNA & TIPOGRAFI
- Warna (terminal): BELUM TERAMATI — homepage mengembalikan WordPress critical error via curl (2.701 byte, tanpa CSS, tanpa H1, tanpa video, tanpa loader). Build memakai warna netral dari observasi browser: hitam, putih, krem.
- Font (terminal): BELUM TERAMATI (alasan sama).
- Ukuran teks / radius / breakpoint (terminal): BELUM TERAMATI (alasan sama).

## 5. URUTAN SECTION HOMEPAGE
1. Hero (H1 "Let's create something together"; efek glitch; cacat jam "undefined, undefined, 4:57:05 AM")
2. Portrait ("CAPTURE THE BEST VERSION OF YOURSELF."; kolase dengan 4 persegi hitam — video tidak bisa diputar)
3. "By land and by air" + "ARCHITECTURE" (marquee; kolase diagonal yang bergeser saat scroll)
4. "CAPTURING MOMENTS THAT MATTER" ("CONCERT", "CORPORATE EVENTS")
5. "I'M Harbor Craft 18" ("ABOUT ME")
6. Footer ("SAY HELLO. LET'S WORK TOGETHER.…")

## 6. HARGA & STATISTIK
- TIDAK ADA harga di halaman mana pun yang diamati.
- TIDAK ADA statistik yang terlihat. Nama: "Harbor Craft 18"; "Henri Cartier-Bresson".

## 7. DETAIL HOMEPAGE
- Hero: H1 "Let's create something together" — tampil di screenshot dalam huruf kapital "LET'S CREATE SOMETHING TOGETHER".
- Subtitle hero (verbatim): "My goal with photography is to capture that feeling of exploring a new place for the very first time — freezing it to be shared and re-lived over and over again."
- H2 persis: "CAPTURE THE BEST VERSION OF YOURSELF."; "By land and by air"; "ARCHITECTURE"; "CAPTURING MOMENTS THAT MATTER"; "I'M Harbor Craft 18"; "SAY HELLO. LET'S WORK TOGETHER. DROP ME A LINE. I'D LOVE TO HEAR FROM YOU AND SEE WHERE WE CAN CREATE SOME AMAZING VISUALS, TOGETHER!"
- H3 di page content: "PORTRAIT"; "CONCERT"; "CORPORATE EVENTS"; "ABOUT ME".
- Tombol/link persis: "GET IN TOUCH"; "See My Works"; "See my portfolio"; "See My Photography"; "Check out my work"; "Discover more"; "Start the Journey"; "Follow me on Instagram"; "Visit my Flickr profile"; "CONTACT ME"; "@harborcraft18"; "hello@harborcraft18.example".
- Kutipan (verbatim): "Your first 10,000 photographs are your worst." — Henri Cartier-Bresson.
- Paragraf panjang (ringkasan laporan, BUKAN verbatim): section portrait, arsitektur/komersial/real-estate, aerial/drone, konser, dan corporate-event; section "I'M Harbor Craft 18" tentang latar Harbor Craft 18 termasuk mengajar fotografi dan desain grafis di Concordia University di Montreal dan travelling.
- Animasi yang terlihat bergerak: headline hero berulang kali tertutup bentuk hitam besar seperti glitch dengan huruf terdistorsi warna pelangi, di posisi/bentuk berbeda saat load pertama, setelah reload, dan saat kembali ke homepage. Marquee berulang: "ARCHITECTURE ✦ COMMERCIAL ✦ REAL ESTATE ✦". Kolase foto arsitektur tampil miring/diagonal dan bergeser saat scroll. Heading footer "SAY HELLO…" kosong/tidak terlihat di satu pass scroll dan tampak penuh setelah reload (kemungkinan animasi scroll/reveal).
- Video: tidak ada video player atau kontrol play yang terlihat. Di kolase portrait, empat persegi hitam tinggi tampak di tempat konten diharapkan, dan page content melaporkan sebuah video tidak bisa diputar — dibangun sebagai panel berlabel, BUKAN video.
- Cacat yang terlihat: di kiri bawah hero, teks berbunyi "undefined, undefined, 4:57:05 AM" (waktu berubah di tampilan berikutnya, mis. "4:57:58 AM"), dengan "undefined" di tempat hari/tanggal seharusnya — dibangun apa adanya sebagai snapshot observasi.
- Loading: tidak ada loader. Pemeriksaan gambar browser kadang melaporkan gambar unavailable — termasuk 16 di satu langkah scroll — meski foto tampak di screenshot di section itu; tidak bisa dipastikan ada kegagalan gambar total dari screenshot saja.
- Footer (verbatim): "All content ©2026, Harbor Craft 18"; "hello@harborcraft18.example"; "Designed by a human. Shot on EOS Canon + dji ."; "Start the Journey".
- Reload: 1 reload dari homepage; tidak ada perubahan selain yang dicatat di atas.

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

## 8. KOMPONEN & INTERAKSI
- Efek glitch hero: bentuk hitam besar + huruf terdistorsi pelangi, berubah posisi/bentuk antar load.
- Marquee arsitektur berulang.
- Kolase arsitektur diagonal yang bergeser saat scroll.
- Scroll/reveal: heading footer sempat kosong lalu tampak penuh.
- Video kolase portrait tidak bisa diputar (4 persegi hitam) — panel berlabel, bukan video.
- Pil "GET IN TOUCH" tetap di kanan bawah.
- Tidak ada loader, cookie dialog, atau video player.

## 9. SUBPAGE
- /pricing, /about, /blog, /contact, /careers — SEMUANYA halaman WordPress critical error identik, tanpa redirect, bukan 404. Judul tab: "WordPress › Error". Teks persis: "There has been a critical error on this website." Link: "Learn more about troubleshooting WordPress." TIDAK ada H1, H2, tombol, harga, footer, cookie dialog, video, atau animasi. Hanya teks error dan link itu yang tampak, di halaman putih polos.

## 10. FOOTER
- Lihat §7. H2 "SAY HELLO. LET'S WORK TOGETHER. DROP ME A LINE. I'D LOVE TO HEAR FROM YOU AND SEE WHERE WE CAN CREATE SOME AMAZING VISUALS, TOGETHER!"; "All content ©2026, Harbor Craft 18"; "hello@harborcraft18.example"; "Designed by a human. Shot on EOS Canon + dji ."; "Start the Journey".

## 11. ALUR PENGGUNA
- Hero (glitch) → Portrait → "By land and by air" / ARCHITECTURE → "CAPTURING MOMENTS THAT MATTER" → "I'M Harbor Craft 18" → Footer "SAY HELLO…".
- Kelima sub-halaman menuju halaman WordPress critical error yang sama.

## 12. YANG BELUM PASTI
- Apakah keempat persegi hitam di kolase portrait adalah video yang gagal atau placeholder hitam yang disengaja — page content melaporkan video tidak bisa diputar; tidak bisa dipastikan lebih jauh.
- Apakah ada gambar yang gagal total — laporan unavailable kadang muncul tapi foto tampak di screenshot.
- Link navigasi atas tidak terverifikasi secara visual (hanya tercantum di page content).
- Homepage: tampil normal di browser saat observasi (04:49–04:58), tetapi mengembalikan WordPress critical error via curl saat inspeksi terminal (2× percobaan, 2.701 byte) — situs tampaknya rusak berselang; build mengikuti observasi browser untuk homepage, dan halaman error untuk kelima sub-page (yang juga error di browser).
- Apakah cookie dialog / announcement bar / pop-up muncul setelah menunggu lebih lama — tidak terlihat, tidak bisa dibuktikan dari observasi saja.
- H1 counts: 1/0/0/0/0/0 (index/pricing/about/blog/contact/careers — halaman error tidak punya H1).
- §8A counts: 10 baris (1V/8B/1X); sel Durasi/Easing terisi: 3.
