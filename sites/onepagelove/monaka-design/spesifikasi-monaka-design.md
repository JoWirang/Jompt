# Spesifikasi — monaka-design (#1014, batch 203)

## §1 Identitas
- Nama: monaka-design (鳥獣戯間 — MA / The Space Between)
- URL: https://halftonestudiotwo.example
- Sumber: OnePageLove
- Nomor: #1014
- Batch: 203
- Tanggal observasi visual: 29 Nov 2026
- Tanggal inspeksi terminal: 29 Nov 2026

## §2 Ringkasan
monaka-design adalah halaman eksperimental Jepang "MA / The Space Between" — situs satu halaman tentang "Ma" (ruang/jeda di antara). Latar hampir putih dengan ink wash abu-abu; header "鳥獣戯間" + "間— The space between" + jam Saitama JST live + kontrol tema; kaligrafi besar "鳥獣戯間", subtitle italic "In between", seksi "Pause" coklat gelap full-screen, video interlude, lukisan scroll Chōjū-giga, penutup "When two meet, a blank space becomes colour." + "The Halftone Studio Two". Tidak ada produk, harga, statistik, testimoni, atau kontak footer. /pricing, /about, /blog, /careers adalah 404 Netlify yang sama; /contact adalah halaman distinct tapi atasnya hitam kosong saat capture.

## §3 Struktur halaman
- index.html — header + hero ink wash + H2 "Designing the space where colour and craft meet." + seksi "Pause" + H2 "A story unfolds in the blank space." + panel video + lukisan scroll + penutup + footer.
- pricing.html / about.html / blog.html / careers.html — 404 Netlify yang sama: H1 "Page not found" + "This page doesn't exist or has been moved." + "Go to homepage" + logo "Netlify".
- contact.html — halaman note: header "間— Contact" + "Saitama" + jam JST + kontrol tema + link "BACK" saja, TANPA H1 + panel catatan (atas halaman hitam kosong saat capture).

## §4 Warna & tipografi
- Latar: hampir putih #f7f5f0; teks #1a1a18; teks redup #55524c; seksi "Pause" coklat gelap #2b1d12; halaman 404 coklat gelap #241a12; halaman contact hitam #000.
- Font (terukur di CSS mentah): "Hina Mincho", serif (kanji/display/body).
- H1 96px, H2 32px, H3 24px (ukuran di build; ukuran live tidak diukur dari browser).
- Variabel easing: --ease-out cubic-bezier(.16, 1, .3, 1); --ease-inout cubic-bezier(.65, .05, .36, 1); --ease-pause cubic-bezier(.83, 0, .17, 1).

## §5 Komponen
- Header: kiri "鳥獣戯間", tengah "間— The space between", kanan jam "Saitama" JST live + 2 lingkaran kecil kontrol tema (light/dark).
- Hero ink wash abu-abu (dibangun dengan radial-gradient CSS) + H1 kaligrafi + H2 italic "In between" + "A story unfolds in the blank space." + "物語は、余白で進む。" + link "Scroll".
- Seksi "Pause" coklat gelap full-screen.
- Panel video berlabel "An abstract motion study — the space between".
- Lukisan scroll Chōjū-giga (panel placeholder berlabel — image check 0 decoded walau lukisan terlihat di layar).
- Penutup: deret bentuk kecil berwarna (merah, biru, oranye, hijau) + lingkaran hitam besar + H3 "The Halftone Studio Two" + baris Jepang penutup + "Let's talk".
- Footer: Index/Home/Principles/About/Connect/X/Site, "Saitama, Japan", "Back to top", "Copied", "© 2026 Halftone Studio Two.", "Ryota Shito", "Independent since 2026".

## §6 Konten & copy
- H1: "鳥獣戯間".
- H2: "In between" (terdaftar H2 walau tampil sebagai subtitle italic besar di bawah H1 — dibangun sebagai H2 + panel catatan di spesifikasi), "Designing the space where colour and craft meet.", "A story unfolds in the blank space.", "Pause", "When two meet, a blank space becomes colour.".
- H3: "Colour, shape, and the space in between.", "The Halftone Studio Two".
- Teks Jepang dikutip tepat (tidak diterjemahkan dalam string kutipan): "物語は、余白で進む。" (a story advances in the blank space); "ふたつが出会えば、余白が、色が生まれる。その余白と色を、一緒に。" (when two things meet, blank space and colour are born; together, that blank space and colour).
- Paragraf panjang DIRINGKAS: "Ma" bukan kekosongan melainkan jeda/jarak yang memberi makna; Halftone Studio Two adalah "the middle of things", mendesain ruang di sekitar noise; identitas dari dua kekuatan yang bertemu; "The Halftone Studio Two" = cangkang Halftone Studio Two renyah dari beras ketan, dihangatkan lalu diisi.
- TANPA produk/harga/statistik/testimoni. Footer TANPA email/alamat/telepon ("Copied" muncul tanpa alamat email terlihat). TANPA cookie banner.

## §7 Media
- 1 video di listing homepage ("An abstract motion study — the space between", muted, loop, playsinline, /interlude.mp4), 0 iframe. Video dibangun sebagai panel berlabel unplayable.
- 2 gambar mentah (monakagiga.webp, monakagiga2.webp) — lukisan scroll terlihat memenuhi layar di tengah scroll walau image check 0 decoded.
- 0 elemen `<video>`, 0 `<img>`, 0 inline `<script>` di build.

## §8 Animasi & interaksi
- Animasi diisi dari inspeksi terminal (lihat §8A). Gerakan tidak dapat dipastikan dari screenshot diam; durasi tidak diukur dari browser.
- Ink wash berubah bentuk antar screenshot (termasuk di atas sebelum scroll); jam Saitama berjalan; scroll menggerakkan perubahan visual besar (ink membesar, view "Pause", view ink/video, view lukisan scroll, seksi penutup) — durasi tidak diukur.
- 3 keyframes di CSS mentah (lihat §8A + prompt-final).

## §8A
| # | Elemen | Durasi | Easing | Status |
| 1 | Footer pulse (footer-pulse) | 2,4 detik | ease-in-out | Terverifikasi |
| 2 | Hero scroll nudge (hero-scroll-nudge) | 2,4 detik | cubic-bezier(.65, .05, .36, 1) (var --ease-inout) | Terverifikasi |
| 3 | MA FOUC failsafe (ma-fouc-failsafe) | 0 detik (delay 2,5 detik) | linear | Terverifikasi |
| 4 | Colour transition | 0,3–0,4 detik | cubic-bezier(.16, 1, .3, 1) (var --ease-out) | Terverifikasi |
| 5 | Opacity transition | 1,1 detik | cubic-bezier(.16, 1, .3, 1) (var --ease-out) | Terverifikasi |
| 6 | Border-color transition | 0,35 detik | cubic-bezier(.16, 1, .3, 1) (var --ease-out) | Terverifikasi |
| 7 | Transform / box-shadow transition | 0,3 detik | cubic-bezier(.16, 1, .3, 1) (var --ease-out) | Terverifikasi |
| 8 | Ink wash berubah bentuk | tidak tercatat (berubah antar screenshot; durasi tidak diukur) | tidak tercatat | BELUM TERAMATI |
| 9 | Jam Saitama berjalan | tidak tercatat (jam berjalan 07:38:47 → 07:42:20 antar view; interval tidak dinyatakan) | tidak tercatat | BELUM TERAMATI |
| 10 | Scroll-driven ink expansion / Pause | terikat posisi scroll (durasi tidak tercatat) | tidak tercatat | Terverifikasi |

## §9 Responsif
- Breakpoint CSS mentah: max-width 640px, 720px, 768px, 940px; prefers-reduced-motion 2 aturan.
- Build memakai layout max-width 860px + breakpoint 720px untuk ukuran heading.

## §10 Aksesibilitas / SEO
- Judul tab: "鳥獣戯間 — MA / The Space Between" (homepage); "Page not found" (/pricing, /about, /blog, /careers); "Contact — 鳥獣戯間 / MA" (/contact).
- Panel video dan lukisan scroll diberi label teks (role="note").
- 0 video/iframe di build; tidak ada konten yang hanya mengandalkan gambar.

## §11 Catatan build
- Marker `b203-base` tepat 1× di style.css. `node --check` lolos untuk script.js.
- Jam Saitama JST diperbarui tiap 1 detik oleh script.js (meniru jam live situs).
- H1 per halaman: index 1, pricing 1, about 1, blog 1, contact 0, careers 1.
- Tidak ada token `USD` berdiri sendiri di HTML/CSS/JS build.

## §12 Perbedaan & hal yang belum terverifikasi
- §8A counts: V=8, B=2, X=0; filled 15/20.
- "In between" terdaftar H2 walau tampil sebagai subtitle italic besar di bawah H1 — dibangun sebagai H2.
- /contact: halaman distinct tapi atasnya hitam kosong saat capture (hanya kursor + scrollbar); listing hanya header + link "BACK", TANPA H1 — dibangun sebagai halaman note + panel catatan.
- Jam Saitama adalah data live per kunjungan (07:38:47 → 07:42:20) — tidak dibangun sebagai konten tetap.
- Raw vs browser (menunggu Moy): 1 `<h1>` mentah ("鳥獣戯間"); 1 `<video>` mentah (interlude.mp4, muted, loop, playsinline, aria-label "An abstract motion study — the space between"); 2 `<img>` mentah (monakagiga.webp, monakagiga2.webp); 0 `<iframe>`; literal "USD" 0×.
- Selama fase ink/video, headline sempat tertutup sebagian oleh ink yang bergerak — dicatat di panel catatan.
- Daftar heading lengkap adalah gabungan dari listing di posisi scroll berturut-turut (listing di atas hanya menampilkan H1 + H2 "Pause" sebelum scroll).
