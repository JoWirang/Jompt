# Spesifikasi — Halcyon Co 42 (batch 212, #1060)

Situs: https://halcyonco42.example — landing penulis romance (OnePageLove).
Sumber: laporan inspeksi visual batch 212 (`inspeksi-visual-batch212-2026-11-29.md`, bagian #1060).

## §1 Ringkasan
Landing penulis Halcyon Co 42: latar pink bergaris (kertas bergaris), header STICKY, H1 "Halcyon Co 42" (skrip merah besar) + tagline "Fall in love laughing", hero tiga sampul buku + stiker, seksi THE BOOKS (5 buku, $19.99 listing-only), strip press/testimoni berputar (nama saja), ABOUT Halcyon Co 42, UPCOMING EVENTS, CONTACT Halcyon Co 42 (form), newsletter, footer "Thanks for stopping by!". Kelima sub-halaman adalah halaman 404 yang sama (H1 "404" + H2 "This page could not be found.") dengan nav atas yang sama.

## §2 Struktur halaman
- `index.html` — homepage lengkap.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama: nav atas yang sama, H1 "404", H2 "This page could not be found.", kertas bergaris pink, footer listing-only.
- Judul tab: homepage "Halcyon Co 42 | Internationally Bestselling Romance Author" (SEEN); sub-halaman "404 – Page not found" (SEEN).

## §3 Homepage — top dan hero
- Nav atas STICKY (tetap terlihat saat scroll): BOOKS, ABOUT, NEWSLETTER, logo "VL" tengah, EVENTS, BOOK CLUBS, CONTACT — SEEN.
- H1 "Halcyon Co 42" — SEEN (skrip merah besar; mentah: `<h1 class="sr-only">Halcyon Co 42</h1>`).
- Tagline "Fall in love laughing" — SEEN.
- Hero tiga sampul buku: "This Little Piggy Stayed Home" (kiri), "Screw the Roses Send Me the Thorns" (tengah, besar), "There's No Business Like Snow Business" (kanan) — SEEN.
- Stiker SEEN: "GRUMPY SUNSHINE", "Ye Olde PANTIES of Lies", "One Bed", "ENEMIES TO LOVERS", "Read More Romance", moose "BULLWINKLE", motif hati.
- Latar kertas bergaris pink pucat.

## §4 Homepage — bawah hero dan footer
- H2 "THE BOOKS" — SEEN; tautan "Browse all books" dan "All Romance" — SEEN.
- 5 buku SEEN, harga listing-only $19.99 masing-masing: "Screw the Roses Send Me the Thorns", "This Little Piggy Stayed Home", "The Little Red Writing Hood", "The Cow Says Oink", "There's No Business Like Snow Business". Deskripsi singkat per buku adalah ringkasan (romance comedy steamy bernuansa fairy-tale), bukan kutipan.
- H2 "What readers are saying" — listing-only — dibangun sebagai teks biasa + panel catatan, BUKAN heading.
- Nama testimoni/press SEEN (nama saja, teks kutipan tidak dikutip): Amazon, Best Romance Books of 2025; Harper's Bazaar; LibraryReads Top Ten Books for April 2025; Laura Piper Lee. Strip press/testimoni menunjukkan atribusi berbeda di screenshot berurutan (berputar/scrolling, tanpa durasi).
- H2 "ABOUT Halcyon Co 42" — SEEN; ringkasan: penulis steamy romantic comedies; latar belakang dan kehidupan rumah membentuk cerita; buku sukses secara komersial. Tautan "Learn More About Halcyon Co 42" — SEEN.
- H2 "UPCOMING EVENTS" — SEEN. H3 "Steamy Lit Con 2026" — SEEN (konvensi, ada tanggal, venue, dan deskripsi singkat — ringkasan). H3 "ApollyCon 2026" dan "Where The Wild Moms Are" — listing-only — dibangun sebagai teks biasa, BUKAN heading. Tautan "Browse all events" — SEEN.
- H2 "CONTACT Halcyon Co 42" — SEEN. H3 "Let's Keep in Touch!" — SEEN. Form kontak: field First Name, Last Name, Email, Message + tombol "Send it" — SEEN. Tidak ada alamat email, alamat pos, atau nomor telepon (hanya formulir).
- H2 "SUBSCRIBE TO Halcyon Co 42'S NEWSLETTER" — SEEN. H3 "Halcyon Co 42's Newsletter" dan "Halcyon Co 42's Newsletter" — listing-only — dibangun sebagai teks biasa, BUKAN heading. Ringkasan newsletter: cover reveal awal, bonus scene, sale, dan ekstra pembaca; gabung dengan nama dan alamat email. Tombol "Join the Club" — SEEN.
- Footer: H2 "Halcyon Co 42" (wordmark footer) — SEEN; "Thanks for stopping by!" — SEEN; "©2026 Halcyon Co 42 · Made with by James Halcyon Co 42" — SEEN; sosial Instagram, Facebook, TikTok, Goodreads — nama tautan listing-only. Tidak ada email/alamat/telepon.

## §5 Sub-halaman
- Kelima sub-halaman halaman 404 yang sama: nav atas yang sama, H1 "404" + H2 "This page could not be found." di tengah kertas bergaris pink, teks footer listing-only. Tanpa produk, harga, atau alamat.

## §6 Media dan animasi — ringkasan
- Video: 0 di listing; 0 SEEN; 0 di HTML mentah.
- Iframe: 0 di listing; 0 SEEN; 0 di HTML mentah.
- Gambar: 7 pending + 5 ter-decode saat load pertama, semua ter-decode setelah scroll berikutnya, 0 unavailable; 1 gambar footer pending setelah reload — tidak dibangun (0 elemen img di build).
- Animasi teramati di browser: strip press/testimoni menunjukkan atribusi berbeda di screenshot berurutan (berputar/scrolling, tanpa durasi); tidak ada video, autoplay, atau animasi berwaktu lain.

## §7 Warna dan tipografi (terukur dari terminal)
- Font: newKansas (heading), newKansasLightItalic, Courier Prime (mono), moontime (skrip).
- Warna: kertas #ffebf1, krem #f4e2d2, merah #f73a5a, plum #723158, pink #f280a3, pink muda #ffb6c1, biru muda #cce5ff, ungu #a423b2, peach #f1ac8d.
- Breakpoint: min-width 40/48/64/80/96rem; max-width 768px.
- H1 mentah: `<h1 class="sr-only">Halcyon Co 42</h1>`.

## §8 Animasi — ringkasan
Marquee press strip 60s linear infinite, fade-up 0,6s ease-out, sticker-rotate 0,6s ease-out, sparkle 2s ease-in-out infinite, float 6s ease-in-out infinite, blob-morph 8s ease-in-out infinite, transisi 0,2s/0,3s. Spin memakai var(--animate-spin) — nilai var tidak dinyatakan di CSS ini.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Marquee strip press (marquee 60s linear infinite) | 60 detik | linear infinite | Terverifikasi |
| 2 | Fade-up (fade-up .6s ease-out forwards) | 0,6 detik | ease-out | Terverifikasi |
| 3 | Sticker rotate (sticker-rotate .6s ease-out forwards) | 0,6 detik | ease-out | Terverifikasi |
| 4 | Sparkle (sparkle 2s ease-in-out infinite) | 2 detik | ease-in-out infinite | Terverifikasi |
| 5 | Float (float 6s ease-in-out infinite) | 6 detik | ease-in-out infinite | Terverifikasi |
| 6 | Blob morph (blob-morph 8s ease-in-out infinite) | 8 detik | ease-in-out infinite | Terverifikasi |
| 7 | Spin (var(--animate-spin), nilai var tidak dinyatakan) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 8 | Transisi all (all .3s, tanpa easing) | 0,3 detik | tidak dinyatakan | Terverifikasi |
| 9 | Transisi tombol (all .3s cubic-bezier(.34,1.56,.64,1)) | 0,3 detik | cubic-bezier(.34,1.56,.64,1) | Terverifikasi |
| 10 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | 0 <video> di HTML mentah | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 17/20.

## §9 Media
- Video: 0 di listing; 0 SEEN; 0 di HTML mentah.
- Iframe: 0 di listing; 0 SEEN; 0 di HTML mentah.
- Gambar: 19 `<img>` di HTML mentah — tidak dibangun (0 elemen img di build).

## §10 Responsif
Breakpoint CSS: min-width 40/48/64/80/96rem; max-width 768px. Replica memakai 64rem dan 768px.

## §11 Catatan teknis
- Terminal OK: homepage 179.108 byte; 1 file CSS (ca34999c25b4402e.css 47.846 byte, 47.846 karakter); 0 blok inline `<style>`.
- Raw: 0 `<video>`; 0 `<iframe>`; 19 `<img>`; 0 literal "USD". H1 mentah sr-only "Halcyon Co 42".
- Keyframes mentah: blob-morph, fade-up, float, marquee, sparkle, spin, sticker-rotate.
- `prefers-reduced-motion` tidak ditemukan di CSS.

## §12 Perbedaan dan yang menunggu Moy
- H2 mentah "GET IN TOUCH" vs H2 browser "CONTACT Halcyon Co 42" — build mengikuti browser.
- H2 mentah "Halcyon Co 42's Plotting Shed" tidak ada di laporan browser — tidak dibangun.
- H3 mentah ("ANY TROPE BUT YOU", "NOT THAT KIND OF PROPOSAL", "LOVE LIT CON 2025", "PORTLAND LITERARY CLUB", "LAUNCH EVENT: NOT THAT KIND OF PROPOSAL", "LITERARY REPRESENTATION", "CONNECT WITH Halcyon Co 42") berbeda dengan H3 laporan browser — build mengikuti laporan browser; kemungkinan situs berubah antara observasi dan terminal.
- Harga $19.99 listing-only dan tidak ada di HTML mentah.
- Harga "£" tidak ada; tidak ada literal "USD" mentah.
- 1 gambar footer pending setelah reload — tidak dibangun.
