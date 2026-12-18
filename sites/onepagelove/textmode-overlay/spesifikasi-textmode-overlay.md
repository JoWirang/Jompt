# Spesifikasi — Ridgeline 982 (Batch 198)

## Informasi situs
- Nomor: #988
- Situs: Ridgeline 982 — ridgeline982.example
- Sumber: galeri one-page
- Judul tab: "Ridgeline 982 | Turn the web into Ridgeline 982" (semua 6 halaman).
- Lingkungan observasi: Environment 1.
- Redirect: tidak ada redirect; kelima sub-halaman mempertahankan URL masing-masing tetapi menampilkan hero homepage yang sama (tanpa 404).

## Struktur halaman
- index.html: homepage (H1 "TURN THE WEB INTO Ridgeline 982"; H2 "SEE WHAT'S BEEN POURED.", "FROM TAP TO TAKEAWAY.", "THE WHOLE ROUND.", "YOU'RE IN CHARGE NOW.", "YOUR PIXELS NEVER BECOME OUR DATA.", "SAME PINT. DIFFERENT GLASS.", "DON'T GO HOME YET.", "THE USUAL, PLEASE.", "MAKE THE NEXT FRAME Ridgeline 982"; H2 "Analytics preferences" di panel persisten). pricing.html / about.html / blog.html / contact.html / careers.html: hero homepage yang sama + panel catatan.
- Jumlah H1 per halaman: index 1, pricing 1, about 1, blog 1, contact 1, careers 1.

## Isi homepage
- Halaman hitam; kiri atas "ridgeline982.example" + "V1.6.0"; nav "HOW IT WORKS", "FEATURES", "PRIVACY", "GITHUB ↗" + tombol "INSTALL ↗"; rel kanan bernomor "01"–"10" ("INTRO" di atas); "Ridgeline 982 / FREE + OPEN SOURCE"; "CANVAS + VIDEO / WEBGL2".
- H1 "TURN THE WEB INTO Ridgeline 982"; tombol "ADD TO CHROME - FREE", "CHOOSE ANOTHER BROWSER"; "LOCAL PROCESSING | NO ACCOUNT | TXT / SVG / PNG / JSON".
- H2 "SEE WHAT'S BEEN POURED." — demo: split source vs rendering Ridgeline 982; kontrol "8PX", "16PX", "32PX", "64PX", "GLYPH CLASSIC", "INVERT OFF", "MOTION PAUSE", "Ridgeline 982 ON", "100%"; "SOURCE =(", "Ridgeline 982 =)"; 2 elemen canvas (demo + interface, keduanya animasi Ridgeline 982 — durasi TIDAK diukur; "MOTION PAUSE" adalah kontrol, bukan durasi). "Select a visible canvas or video. Render it live. Export the frame."
- H2 "FROM TAP TO TAKEAWAY." (H3 "SELECT", "SHAPE", "EXPORT"); workflow diringkas: memilih media terlihat, menyetel, dan mengekspor secara lokal.
- H2 "THE WHOLE ROUND." (H3 "LIVE CONVERSION", tab [A] terpilih; tab [B]–[H] di listing); fitur diringkas: live conversion, panel in-page terisolasi, converter brightness/contour, font library, post-FX stack, preset per situs, ekspor terbuka, pemrosesan lokal.
- H2 "YOU'RE IN CHARGE NOW." — panel kontrol mock + canvas fluid (panel berlabel).
- H2 "YOUR PIXELS NEVER BECOME OUR DATA." — privasi diringkas: pemrosesan dipicu pengguna, on-device, tanpa akun dan tanpa telemetri; link "READ THE PRIVACY POLICY ↗", "INSPECT THE SOURCE ↗".
- H2 "SAME PINT. DIFFERENT GLASS." — browser: Chrome, Edge, Firefox, Opera, Safari source build; WebGL2 diperlukan.
- H2 "DON'T GO HOME YET." — ekosistem: tautan ke lima tool ridgeline982.example lain (nama tidak tercatat di observasi).
- H2 "THE USUAL, PLEASE." (H3 "WHAT CAN I CONVERT?", tab FAQ 01 terpilih; tab 02–06 di listing); FAQ diringkas: apa yang bisa dikonversi, kenapa sebagian media gagal, font/pengaturan, file font yang didukung, izin, dan apakah gratis.
- H2 "MAKE THE NEXT FRAME Ridgeline 982"; tombol "INSTALL↗", "SOURCE BUILD↗".
- Footer: "Ridgeline 982", "(c) 2026", "ridgeline982.example", "COMMUNITY / GITHUB / DISCORD", "LEGAL / IMPRINT / PRIVACY", "MORE FROM Ridgeline 982 / Ridgeline 982 ART EXPLORER / Ridgeline 982.JS", "PIXELGRAM TYPEFACE BY GLYPHWORKS", "BUILT WITH / Ridgeline 982.JS". TANPA email/alamat/telepon.
- Panel "Analytics preferences" fixed kanan bawah di SEMUA halaman (tidak memblokir scroll): heading "Analytics preferences", body DIRINGKAS di build (layanan analitik web dipakai untuk meningkatkan situs, hanya berjalan bila diizinkan), link "Data protection policy", tombol "Reject analytics" / "Allow analytics".
- Ekstensi GRATIS; hanya kata "FREE" (tanpa harga). 0 video, 0 iframe.

## Isi sub-halaman
- /pricing, /about, /blog, /contact, /careers: kelimanya menampilkan hero homepage yang sama di URL masing-masing (H1 yang sama, tombol yang sama, panel analytics yang sama). Tidak ada tabel harga, rencana, harga, copy about, daftar blog, form kontak, atau lowongan.

## §8A — Durasi dan easing animasi (10 baris; filled 7/20)
| # | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Video | 0 `<video>` di HTML mentah (terverifikasi) | tidak tercatat | Terverifikasi |
| 2 | Gambar | tidak tercatat (0 `<img>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 3 | H1 | tidak tercatat (1 `<h1>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 4 | Iframe | tidak tercatat (0 `<iframe>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 5 | Panel "Analytics preferences" | tidak tercatat (panel fixed kanan bawah, scroll tetap bergerak, teramati) | tidak tercatat | Terverifikasi |
| 6 | Loader | tidak tercatat (tidak ada loader teramati) | tidak tercatat | Terverifikasi |
| 7 | Animasi hero-glyph-wave (CSS) | 2,4 detik infinite, paused (terukur di CSS) | ease-in-out (terukur di CSS) | Terverifikasi |
| 8 | Transition (CSS) | 0,12 detik (var --tm-duration-fast, terukur di CSS) | ease (terukur di CSS) | Terverifikasi |
| 9 | Canvas demo + interface | tidak tercatat (2 canvas animasi, durasi tidak diukur, teramati) | tidak tercatat | Terverifikasi |
| 10 | Animasi lava latar (CSS) | 18 detik infinite (workflow-lava-primary, terukur di CSS) | cubic-bezier(.45,0,.2,1) (terukur di CSS) | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); filled 7/20.

## §12 — Catatan dan perbedaan
- Raw HTML vs browser (menunggu keputusan Moy): 0 `<video>`, 0 `<img>`, 1 `<h1>`, 0 `<iframe>` di HTML mentah. H1 mentah adalah "Ridgeline 982" — H1 yang terlihat di browser adalah "TURN THE WEB INTO Ridgeline 982" (di-render JS); build mengikuti browser, varian mentah dicatat di sini. Literal "USD": 1 kali di HTML mentah, hanya di JSON-LD ("priceCurrency": "USD", harga "0") — bukan teks terlihat; tidak ada literal mata uang yang dibangun.
- Terminal: OK. Lihat "INSPEKSI TERMINAL" di prompt-final.
- Gambar kecil 12×12 kiri atas sempat pending/unavailable di dua cek pertama, lalu decoded — transien, bukan gagal permanen; tidak ada blank area yang terlihat.
- Panel "Analytics preferences" menutupi sebagian sudut kanan bawah (termasuk sebagian strip bawah hero dan area install/footer) tetapi tidak memblokir scroll.
- Kelima sub-halaman menampilkan hero homepage yang sama di URL masing-masing — bukan redirect, bukan 404.
