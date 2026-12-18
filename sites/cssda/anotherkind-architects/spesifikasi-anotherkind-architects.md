# Spesifikasi — Julian Weber Plus (batch 238, #1186)

Situs: https://julianweberplus.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://julianweberplus.example redirect ke https://julianweberplus.example — judul "Home | Julian Weber Plus".
- TIDAK ADA banner cookie, modal, pop-up, sign-in wall, atau bot check di keenam halaman mana pun; tidak ada teks panel pemblokir. Satu-satunya overlay layar penuh adalah animasi loading/intro homepage: layar hijau dengan teks melengkung yang berputar, yang hilang sendiri setelah beberapa detik pada pemuatan pertama dan lagi setelah reload.
- Bar navigasi kuning tetap di atas sepanjang scrolling (position:fixed, terverifikasi di CSS/HTML mentah).
- H1: "Julian Weber Plus of Architect." — SEEN, kuning di atas oranye-merah. Satu-satunya heading di listing halaman — TIDAK ADA H2 atau H3. Teks display besar yang BUKAN heading: "Space needs life.", "Progress-powered", "GREAT PLACES DESIGNED FOR Life".
- Bagian bernomor: "01 Our Mission", "02 Our Team", "03 Our Work", tanpa harga. TIDAK ADA produk dan TIDAK ADA harga di homepage. TIDAK ADA testimoni.
- Footer: "© 2023 Julian Weber Plus Ltd", "C/N: 00000000", "Privacy", "Journal", "Instagram", "Site By Fieldwork Example". TIDAK ADA email, nomor telepon, atau alamat pos di footer.
- 0 video, 0 iframe di listing homepage; 0 video, 0 iframe di HTML mentah.
- /pricing, /about, /blog, /careers: halaman 404 situs, H1 "There’s been a mistake." SEEN + "WHOOPS!" di atas H1 + watermark matahari besar. /contact: H1 "Say hello." SEEN.

## §2 Struktur halaman
- `index.html` — homepage (intro hijau + nav kuning tetap + nama besar "Julian Weber Plus" + foto tim + lencana melingkar + H1 + teks display + bagian bernomor + foto bendera + area kosong oranye-merah + footer).
- `pricing.html` — halaman 404 situs (H1 "There’s been a mistake."; tanpa pricing/harga/paket).
- `about.html` — halaman 404 situs (layout 404 yang sama seperti /pricing; tanpa konten about).
- `blog.html` — halaman 404 situs (layout 404 yang sama seperti /pricing; tanpa daftar/postingan blog).
- `contact.html` — H1 "Say hello." + email + telepon + alamat + sosial + "Want to join our team?" + "Let's Talk!".
- `careers.html` — halaman 404 situs (layout 404 yang sama seperti /pricing; tanpa lowongan).
- `style.css` — gaya (hijau #00664e, kuning #ffe549, oranye #ff5938, krem #fcf9eb; token terukur dari terminal).
- `script.js` — catatan + intro memudar setelah jeda 4 detik.

## §3 Homepage
- Bar navigasi kuning berbentuk pil: "Home", "Projects", "Mission", "Team" di kiri, "Julian Weber Plus" oranye di tengah, "Journal", "Instagram", "Contact" di kanan, dengan ikon matahari kecil di antara item; tetap menempel di atas saat scrolling.
- Di bawahnya, teks "Julian Weber Plus" oranye yang sangat besar di atas kuning, foto lebar tim, dan lencana melingkar bertuliskan "Julian Weber Plus | GREAT PLACES DESIGNED FOR LIFE |".
- H1 "Julian Weber Plus of Architect." — kuning di atas oranye-merah, terlihat setelah scrolling, dengan foto bangunan di kanan.
- Ringkasan: studio menyajikan dirinya sebagai arsitek yang berbeda, mengutamakan manusia dan kehidupan daripada arsitektur seperti biasa, dan memperkenalkan misi, tim, dan karyanya.
- Teks display besar yang BUKAN heading: "Space needs life.", "Progress-powered", "GREAT PLACES DESIGNED FOR Life".
- Bagian bernomor "01 Our Mission", "02 Our Team", "03 Our Work" — tanpa harga.
- Bagian gambar bendera besar bergerak lebih lambat melalui viewport (parallax).
- Satu langkah scroll menampilkan area kosong oranye-merah besar sebelum bagian berikutnya muncul.
- Footer: "© 2023 Julian Weber Plus Ltd", "C/N: 00000000", "Privacy", "Journal", "Instagram", "Site By Fieldwork Example" — tanpa email/tel/alamat.

## §4 Sub-halaman
- /pricing: H1 "There’s been a mistake." SEEN. Salinan atas diringkas: halaman tidak ada, dengan permintaan maaf dan tautan kembali ke homepage. Fakta kunci: halaman 404, dengan "WHOOPS!" di atas H1 dan watermark matahari besar. Judul "404: Page Not Found | Julian Weber Plus".
- /about: H1 "There’s been a mistake." SEEN. Salinan atas dan layout 404 yang sama seperti /pricing. Judul "404: Page Not Found | Julian Weber Plus".
- /blog: H1 "There’s been a mistake." SEEN. Salinan atas dan layout 404 yang sama seperti /pricing. Judul "404: Page Not Found | Julian Weber Plus".
- /contact: H1 "Say hello." SEEN. Salinan atas diringkas: undangan untuk menghubungi studio, dengan email, telepon, alamat, dan tautan sosial, serta catatan untuk orang yang ingin bergabung dengan tim. Fakta kunci: "Email hello@julianweberplus.example", "Call +44 0000 555 010", "Address 5 Fernhill Works, Copse Court, Eastbrook EX1 0AA", "Socials Instagram", "LinkedIn", "Get Directions", "Want to join our team?", "Let's Talk!". Judul "Contact | Julian Weber Plus".
- /careers: H1 "There’s been a mistake." SEEN. Salinan atas dan layout 404 yang sama seperti /pricing. Judul "404: Page Not Found | Julian Weber Plus".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar: 6 `<img>` di HTML mentah; browser: pada pemuatan pertama satu gambar sempat pending lalu terdekod; tidak ada gambar yang dilaporkan tidak tersedia.
- Animasi teramati browser: layar intro hijau dengan teks melengkung yang berputar, lencana melingkar, dan gambar/teks yang muncul saat halaman di-scroll; bagian gambar bendera besar bergerak lebih lambat melalui viewport (parallax). Tidak ada durasi yang diukur dari browser.
- Varian setelah reload: identik dengan pemuatan pertama — animasi intro hijau diputar lagi, lalu tampilan atas yang sama muncul.

## §6 Warna dan tipografi (terukur dari terminal)
- Warna token: hijau rgb(0 102 78) = #00664e; kuning rgb(255 229 73) = #ffe549; oranye rgb(255 89 56) = #ff5938; krem #fcf9eb.
- Font: Grotesk Sans, "Editorial Serif" (italic), "Condensed Garamond Serif".

## §7 Animasi — ringkasan
- Keyframes di CSS: marquee (20s/55s), marquee2 (20s/55s), spin (3s/9s). Class marquee TIDAK dipakai di HTML homepage — hanya spin yang dipakai.
- Animasi terukur: animate-spin-slower = spin 9s linear infinite (dipakai 2× di HTML: lencana melingkar + teks melengkung intro); animate-spin-slow = spin 3s linear infinite (tidak dipakai di homepage).
- Transisi terukur: .15s (5×, default Tailwind), .35s, .4s, .5s, .6s, .65s, 1s, 1.2s, 1.5s, 2s; easing tersering cubic-bezier(.4,0,.2,1) (6×).
- prefers-reduced-motion: ADA (1 aturan — varian motion-safe di CSS).
- Intro hijau: class "fixed inset-0 bg-green z-[2000]" dengan inline style transform translateY(-100%) setelah hilang (JS-driven; durasi tidak ada di CSS).
- Nav kuning: class "fixed top-3 lg:top-5 left-3 lg:right-5 z-[1000]" — position:fixed terverifikasi di HTML mentah + .fixed{position:fixed} di CSS.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Layar intro hijau (teks melengkung berputar, hilang sendiri) | beberapa detik (teramati browser; hilang sendiri setelah beberapa detik) | tidak tercatat | Belum terverifikasi |
| 2 | Bar navigasi kuning tetap di atas | position:fixed (terverifikasi di CSS: class fixed + .fixed{position:fixed}) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 3 | Lencana melingkar berputar ("Julian Weber Plus | GREAT PLACES DESIGNED FOR LIFE |") | 9 detik (animate-spin-slower: spin 9s linear infinite, terverifikasi di CSS) | linear | Terverifikasi |
| 4 | Teks melengkung intro berputar | 9 detik (animate-spin-slower: spin 9s linear infinite, terverifikasi di CSS) | linear | Terverifikasi |
| 5 | Gambar/teks muncul saat scroll | tidak tercatat (durasi kemunculan tidak terukur) | tidak tercatat | Belum terverifikasi |
| 6 | Gambar bendera besar (parallax, bergerak lebih lambat) | tidak tercatat (durasi parallax tidak diketahui) | tidak tercatat | Belum terverifikasi |
| 7 | Area kosong oranye-merah besar (satu langkah scroll) | tidak tercatat (area kosong tanpa konten timing) | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 9 | prefers-reduced-motion di CSS | ADA (1 aturan prefers-reduced-motion di CSS) | tidak berlaku (animasi hanya saat motion-safe) | Terverifikasi |
| 10 | Tidak ada gerakan lain teramati | tidak ada gerakan teramati (teramati browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=6, B=4, X=0. Filled: 13/20.

## §9 Media
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar: 6 `<img>` di HTML mentah; browser: 1 gambar sempat pending lalu terdekod pada pemuatan pertama.
- Area kosong oranye-merah besar muncul pada satu langkah scroll di tengah homepage.

## §10 Testimoni
- Tidak ada bagian testimoni di homepage; tidak ada nama testimoni dan tidak ada teks testimoni.

## §11 Harga
- Homepage: tidak ada produk dan tidak ada harga di mana pun.
- /pricing, /about, /blog, /careers: halaman 404 situs — tidak ada pricing, harga, atau paket yang dapat dicatat.

## §12 Catatan dan perbedaan
- **Terminal OK:** homepage 156.229 byte; CSS 1 file, 52.435 karakter (Next.js/Tailwind). H1 mentah ×1 ("Julian Weber Plus of Architect."); video mentah 0; iframe mentah 0; img mentah 6.
- **Marquee:** keyframes marquee/marquee2 (20s/55s) ada di CSS tetapi class-nya TIDAK dipakai di HTML homepage — tidak dibangun sebagai elemen marquee.
- **Intro:** durasi persis intro hijau tidak ada di CSS (JS-driven); build memudarkan intro setelah jeda 4 detik mengikuti observasi "beberapa detik".
- **Judul tab:** homepage "Home | Julian Weber Plus"; /pricing /about /blog /careers "404: Page Not Found | Julian Weber Plus"; /contact "Contact | Julian Weber Plus".
- **Redirect:** homepage redirect ke www (https://julianweberplus.example); tidak ada redirect lain di sub-halaman.
- **§8A counts:** V=6, B=4, X=0. Filled: 13/20.
