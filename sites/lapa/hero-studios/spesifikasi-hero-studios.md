# SPESIFIKASI REPLIKA — SynthDrive (#716, Lapa, batch 144)

## 1. IDENTITAS
- Situs: SynthDrive — https://synthdrive.example
- Nomor: #716 (fase 2 Lapa)
- Folder: `lapa/hero-studios/`
- Judul tab homepage (terminal, HTML mentah): "SynthDrive - Los Angeles based Web Development"
- Meta description (terminal): "SynthDrive is a Los Angeles based web development agency. We analyze your needs and provide creative and technical solutions to help your business succeed."

## 2. RINGKASAN
Situs SynthDrive TIDAK ADA sebagai website yang bisa diobservasi. Homepage synthdrive.example redirect instan ke profil ProNet (https://synthdrive.example), dan kelima sub-halaman (/pricing, /about, /blog, /contact, /careers) semuanya 404 polos (Apache). Build ini adalah HALAMAN CATATAN verified-facts (preseden batch sebelumnya): TIDAK ada homepage SynthDrive yang dikarang, TIDAK ada konten ProNet yang dibangun sebagai konten SynthDrive.

## 3. STRUKTUR NAVIGASI
- Tidak ada header/navigasi SynthDrive yang teramati di mana pun.
- Homepage (browser): redirect ke ProNet; yang terlihat hanya navigasi ProNet ("Top Content", "People", "Learning", "Jobs", "Games", "Sign in", "Join now") + dialog sign-in ProNet — BUKAN konten SynthDrive, TIDAK dibangun.
- Sub-halaman: 404 polos tanpa header, navigasi, atau footer.

## 4. WARNA & TIPOGRAFI
- Warna (terminal): TIDAK ADA file CSS yang bisa diambil — kedua file CSS yang dirujuk HTML mentah (css/reset.css, css/style2.css) mengembalikan 404 di apex maupun www. Warna situs tidak terverifikasi.
- Font (terminal): TIDAK terverifikasi — HTML mentah memuat a hosted font kit (fontkit.example/kit.js) tapi nama font tidak tercatat di HTML mentah; CSS 404.
- Build memakai font sistem (sans-serif) dan latar putih polos, mengikuti tampilan halaman 404 yang teramati.

## 5. URUTAN SECTION HOMEPAGE
Tidak ada section homepage SynthDrive yang teramati. Halaman catatan (index.html) berisi:
1. Wordmark "SynthDrive" (teks, bukan H1 — tidak ada H1 live)
2. Pernyataan redirect (synthdrive.example → pronet.example/in/hollisvance)
3. Fakta terverifikasi dari HTML mentah (lihat §7)
4. Tautan ke 5 sub-halaman 404

## 6. HARGA & STATISTIK
- Tidak ada harga SynthDrive. Satu-satunya teks mirip harga yang terlihat adalah penawaran ProNet "Try Premium for $0" di load awal — BUKAN harga SynthDrive, TIDAK dibangun.
- Tidak ada statistik SynthDrive yang terverifikasi.

## 7. DETAIL HOMEPAGE
- Redirect (browser + terminal): meta refresh 0 detik di HTML mentah: `0;URL='https://synthdrive.example'`. Terkonfirmasi di load berulang, tiga tab, dan setelah reload. Navigasi browser normal (example.com termuat), jadi redirect spesifik ke synthdrive.example, bukan kegagalan browser.
- HTML mentah homepage (3.237 byte, via curl): halaman stub redirect. Isi yang TIDAK PERNAH ter-render di browser karena refresh instan — dicatat di sini sebagai fakta terminal, dibangun sebagai teks kutipan di halaman catatan (bukan sebagai H1/layout homepage):
  - H1 #fittext1: "SynthDrive"
  - H1 #fittext2: "is a Los Angeles based web development agency founded in 2001 by Hollis Tamura-Vance"
  - Paragraf (ringkasan, bukan verbatim penuh): penulis dipekerjakan agensi untuk technical direction dan web development untuk proyek di otomotif (Kestrel Motors, Arvo Auto, Norland, Vexa, Lumen Cars, Sorata, Halden) dan entertainment (Brightwell Pictures, Summit Reel, Meridian Film Co., Atlas Studios) serta beberapa merek non-profit dan lifestyle.
  - Meta keywords: "SynthDrive, synth, drive, studio, hollis tamura, hollis tamura-vance, interactive, flash, web, cms, content management, creative, marketing, concepts, jquery, front-end, back-end, programming, actionscript, web development, database, php, mysql, los angeles, CA".
  - FitText: fittext1 0.8 (min 38px, max 80px); fittext2 1.3 (max 35px). jQuery 1 + jquery.fittext.js.
  - Alamat email kontak TIDAK terverifikasi: paragraf diakhiri skrip email yang di-obfuscate ("for more details."); alamat tidak di-decode dan tidak dibangun.
- Variasi ProNet yang TIDAK bisa direkonsiliasi (laporan): load awal (navigasi ProNet masuk) menunjukkan headline "Senior Manager, Partnerships at Cartwell", lokasi "Toronto, Ontario, Canada", tombol "Follow", "Message", "More"; load akhir (signed-out) menunjukkan "Los Angeles, California, United States", "1K followers", "500+ connections", "Cartwell" dan "Westvale University", About sebagai senior frontend developer dan tech lead. Keduanya untuk URL dan nama yang sama; mana yang current TIDAK terverifikasi — TIDAK ADA satu pun yang dibangun.
- Loaders, animasi, video: tidak ada loader, animasi bergerak, atau video player yang terlihat. Halaman statis di screenshot. Pada load redirect pertama browser melaporkan 3 gambar HTML tidak tersedia/gagal load; pada load berikutnya ketiganya ter-decode.
- Cookie dialog: tidak ada yang teramati di homepage maupun sub-halaman. Satu-satunya dialog adalah dialog sign-in/Premium ProNet (tidak di-dismiss).
- Footer: tidak ada footer SynthDrive yang terlihat. Scroll ke footer tidak bisa dilakukan karena redirect ke ProNet dan dialog sign-in fixed memblokir scroll.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Redirect homepage → ProNet | meta refresh 0 detik (instant; terverifikasi terminal + browser) | tidak tercatat | terverifikasi |
| 2 | Loader | 0 "loader" di HTML mentah; tidak ada loader terlihat di browser | tidak tercatat | BELUM terverifikasi |
| 3 | Header (sticky) | tidak tercatat (header SynthDrive tidak teramati; yang terlihat header ProNet) | tidak tercatat | BELUM terverifikasi |
| 4 | Video | 0 <video> di HTML mentah | tidak tercatat | tidak terverifikasi |
| 5 | Animasi/intro | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 6 | Footer | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 7 | Cookie dialog | tidak tercatat (tidak ada dialog cookie teramati) | tidak tercatat | BELUM terverifikasi |
| 8 | H1 FitText (HTML mentah, tidak ter-render) | fitText 0.8 min 38px max 80px (fittext1); 1.3 max 35px (fittext2) di HTML mentah | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Tidak ada komponen SynthDrive yang teramati. Halaman catatan memakai tautan statis ke 5 sub-halaman; tidak ada interaksi yang dikarang.

## 9. SUBPAGE
- /pricing, /about, /blog, /contact, /careers — SEMUANYA 404 identik, tanpa redirect dari situs. Judul tab: "404 Not Found". H1: "Not Found". Teks persis: "Not Found"; "The requested URL was not found on this server."; "Additionally, a 404 Not Found error was encountered while trying to use an ErrorDocument to handle the request." Halaman putih polos dengan teks hitam saja. TIDAK ada H2, tombol, link, harga, cookie dialog, loader, animasi, video, header, atau footer.

## 10. FOOTER
- Tidak ada footer SynthDrive yang teramati di halaman mana pun.

## 11. ALUR PENGGUNA
- Homepage → redirect ke ProNet (di luar replika). Sub-halaman → 404 polos. Di replika, index.html (halaman catatan) → tautan ke 5 halaman 404.

## 12. YANG BELUM PASTI
- Apakah situs SynthDrive pernah punya homepage lengkap di URL ini — hanya stub redirect 3.237 byte yang tersisa di HTML mentah; CSS-nya 404.
- Apakah konten ProNet yang tampil (dua varian berbeda antar load) yang current — tidak terverifikasi; keduanya BUKAN konten SynthDrive.
- Alamat email kontak — ada di HTML mentah sebagai skrip obfuscate; tidak di-decode, tidak dibangun.
- Apakah /pricing, /about, /blog, /contact, /careers ada di URL lain — hanya 5 URL langsung yang diuji, semuanya 404.
- Font dan warna situs asli — tidak terverifikasi (CSS 404, nama font tidak tercatat).
- H1 counts: 0/1/1/1/1/1 (index tanpa H1; kelima sub-halaman H1 "Not Found").
- §8A counts: 8 baris (2V/5B/1X); sel Durasi/Easing terisi: 4.
