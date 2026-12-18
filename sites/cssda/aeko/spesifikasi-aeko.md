# Spesifikasi — Bramble Labs Press (batch 237, #1182)

Situs: https://bramblelabspress.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK, sebagian: 1 file CSS gagal).

## §1 Ringkasan
- Homepage: https://bramblelabspress.example — tanpa redirect — judul tab "bramblelabspress.example".
- TIDAK ADA banner cookie, modal, pop-up, sign-in wall, atau bot check di homepage maupun sub-halaman mana pun. Tidak ada panel yang ditutup.
- Scrolling MACET: langkah pertama menggerakkan hero ke atas hingga menampilkan H1 dan awal formulir kontak; langkah kedua menampilkan formulir dan strip kategori di bawahnya; langkah berikutnya memperlebar/mencerahkan panel kategori tengah "HABITATIONS". Setelah itu, empat scroll 0,7 layar berturut-turut di tab kedua menghasilkan tampilan yang identik — halaman tampak terpaku/macet di strip kategori horizontal, dengan formulir kontak di atas dan panel aerial "HABITATIONS" di tengah. Footer TIDAK pernah tercapai. Kemacetan yang sama terjadi di tab pertama sebelum tab itu tertutup tak terduga. Menekan Home satu kali mengembalikan halaman ke atas. Reload homepage satu kali memuat ulang di URL yang sama tanpa redirect.
- Header (pemuatan pertama): logo Bramble Labs Press, navigasi (Accueil, Immobilier, Services, Qui sommes-nous ?, Contact), "fr", nomor telepon 06 00 00 00 15, dan tombol "Estimer mon bien", di atas foto hero sebuah rumah. Setelah Home dan setelah reload, bagian atas malah menampilkan foto aerial lebar penuh dengan logo "Bramble Labs Press IMMOBILIER" terpusat dan tanpa header/navigasi yang terlihat di frame yang ditangkap, dengan H1 di bawahnya.
- H1 teks persis: "Plus qu'une maison, votre foyer !" — SEEN. Listing halaman juga memuat satu heading level-1 kosong tanpa teks — listing-only.
- H3 "Une question ?" — SEEN, di atas formulir kontak (field Nom, Email, Téléphone, Message, semuanya wajib, tombol "Envoyer", plus tautan sosial socialbook, chirp, pinboard, worknet, photofeed, videohub; tidak ada yang dimasukkan atau dikirim).
- Tujuh label kategori di strip horizontal, TANPA harga: "IMMEUBLES DE RAPPORT", "DEMEURES D'EXCEPTION", "HÔTELS", "HABITATIONS", "PROGRAMMES NEUFS", "TERRAINS À DÉVELOPPER", "ZONES D'ACTIVITÉS".
- TANPA listing properti, kartu layanan, atau harga. TANPA testimoni. Detail kontak footer TIDAK teramati (footer tidak pernah tercapai); satu-satunya detail kontak yang terlihat adalah nomor telepon header 06 00 00 00 15.
- 0 video dan 0 iframe terdaftar. Satu gambar dilaporkan pending pada pemuatan awal.
- Kelima sub-halaman adalah halaman error server putih polos yang identik (H1 "Not Found", "The requested URL was not found on this server."), judul tab "404 Not Found".

## §2 Struktur halaman
- `index.html` — homepage (header + hero aerial + H1 kosong + H1 "Plus qu'une maison, votre foyer !" + formulir "Une question ?" + strip 7 kategori; tanpa footer — tidak pernah tercapai).
- `pricing.html` — 404 server polos (H1 "Not Found" + "The requested URL was not found on this server."; judul tab "404 Not Found").
- `about.html` — 404 yang sama.
- `blog.html` — 404 yang sama.
- `contact.html` — 404 yang sama.
- `careers.html` — 404 yang sama.
- `style.css` — gaya (putih, hijau gelap #254; token terukur dari terminal).
- `script.js` — catatan (tanpa interaksi).

## §3 Homepage
- Header (pemuatan pertama): logo Bramble Labs Press; nav Accueil, Immobilier, Services, Qui sommes-nous ?, Contact; "fr"; tel 06 00 00 00 15; tombol "Estimer mon bien". Setelah Home/reload: foto aerial lebar penuh dengan logo "Bramble Labs Press IMMOBILIER" terpusat, tanpa header/navigasi yang terlihat di frame yang ditangkap.
- Hero: foto aerial; setelah reload frame atas awalnya foto aerial yang sangat gelap tanpa logo atau header, dan pada observasi berikutnya logo "Bramble Labs Press IMMOBILIER" telah muncul di atasnya (fade-in).
- H1 kosong (listing-only) + H1 "Plus qu'une maison, votre foyer !" SEEN.
- Ringkasan: salinan mengundang pengunjung dengan proyek properti — pindah rumah, berinvestasi, menilai aset, atau menjadi pemilik atau penyewa — untuk meninggalkan pesan kepada Bramble Labs Press, mengatakan jawaban menanti dan mereka akan dihubungi kembali.
- H3 "Une question ?" SEEN di atas formulir kontak: Nom, Email, Téléphone, Message (semuanya wajib), tombol "Envoyer", tautan sosial socialbook, chirp, pinboard, worknet, photofeed, videohub.
- Strip kategori horizontal (7 label, tanpa harga); panel tengah "HABITATIONS" melebar dan mencerah saat scrolling (transisi horizontal/pinned yang digerakkan scroll).
- TANPA footer (tidak pernah tercapai karena scrolling macet).

## §4 Sub-halaman
- /pricing, /about, /blog, /contact, /careers: halaman error server putih polos yang identik, tanpa header situs, navigasi, footer, atau konten lain — H1 "Not Found"; salinan "The requested URL was not found on this server." (TANPA path di salinan). Masing-masing dicoba ulang satu kali via URL langsung dengan hasil yang sama. Judul tab "404 Not Found".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar: 3 `<img>` di HTML mentah; browser 1–3 terdekod pada pemuatan pertama/tampilan atas, 1 gambar pending pada satu pemuatan awal; 0 terdekod di tampilan scroll berikutnya.
- Animasi teramati browser: logo "Bramble Labs Press IMMOBILIER" fade-in setelah reload; panel kategori tengah (HABITATIONS) melebar dan mencerah sementara panel tetangga tetap redup (transisi horizontal/pinned yang digerakkan scroll). Tidak ada durasi yang diukur dari browser.
- Varian setelah reload: pemuatan pertama menampilkan header/navigasi dan foto hero rumah; setelah Home bagian atas menampilkan foto aerial dengan logo terpusat tanpa header/navigasi; segera setelah reload bagian atas menampilkan foto aerial gelap tanpa logo atau header, dan pada pengamatan ulang logo telah muncul. H1, formulir kontak, dan strip kategori sama setelah reload.

## §6 Warna dan tipografi (terukur dari terminal)
- Warna situs (styles.css): panel kategori rgb(55, 61, 55), tombol hover #376, #254 (hijau gelap); warna lain sebagian besar dari CSS framework (#fff, #6c757d, #007bff, #212529).
- Font: "geometric sans", "plain sans", "display sans", sans-serif.
- TIDAK ADA aturan position fixed/sticky di CSS situs (styles.css); hanya utility CSS framework (.fixed-top/.fixed-bottom/.modal/.position-fixed/.position-sticky).

## §7 Animasi — ringkasan
- Keyframes (5 di CSS yang terdownload): clip-hero-anim, fade-in, scaling-hero-anim (situs) + fa-spin, progress-bar-stripes (library).
- Animasi terukur: .hero clip-hero-anim 1.25s cubic-bezier(0.29,0.8,0.8,0.98); .hero__bg fade-in 1.75s linear; .hero__bg img scaling-hero-anim 4s 0.25s cubic-bezier(0,0.71,0.4,0.97) forwards; .hero__cnt fade-in 2.75s 1.5s linear forwards; .hero__cnt img transition all ease 1.2s; .button:hover transition 400ms all ease; .carousel > div transition all .8s cubic-bezier(.25,.4,.45,1.4) (hover flex:5, filter grayscale(0%) opacity(100%)).
- Easing tersering (semua CSS): linear (18×), ease (10×), ease-in-out (6×), ease-out (4×).
- prefers-reduced-motion: ADA (7 aturan) di CSS.
- Strip kategori: pinned/scroll-driven — TIDAK ADA aturan position atau scroll di CSS situs; perilaku macet/pinned digerakkan JS (durasi tidak tercatat di CSS).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Hero clip (clip-hero-anim) | 1.25s (terukur di CSS) | cubic-bezier(0.29,0.8,0.8,0.98) | Terverifikasi |
| 2 | Hero background fade-in | 1.75s (terukur di CSS) | linear | Terverifikasi |
| 3 | Hero image scaling (scaling-hero-anim) | 4s, delay 0.25s (terukur di CSS) | cubic-bezier(0,0.71,0.4,0.97) | Terverifikasi |
| 4 | Hero content/logo fade-in | 2.75s, delay 1.5s (terukur di CSS) | linear | Terverifikasi |
| 5 | Strip kategori melebar/mencerah (pinned, digerakkan scroll) | scroll-driven (teramati browser) | tidak berlaku (terikat posisi scroll) | Terverifikasi |
| 6 | Transisi kartu kategori (.carousel > div) | .8s (terukur di CSS) | cubic-bezier(.25,.4,.45,1.4) | Terverifikasi |
| 7 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 8 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 9 | prefers-reduced-motion di CSS | ADA (7 aturan) di CSS | ADA (7 aturan) di CSS | Terverifikasi |
| 10 | Tidak ada gerakan lain teramati | tidak ada gerakan teramati (teramati browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 18/20.

## §9 Media
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar: 3 `<img>` di HTML mentah.
- Satu gambar dilaporkan pending pada pemuatan awal; panel kategori luar tampak sangat gelap/redup bukan kosong. Tidak ada area putih kosong yang terlihat di homepage itu sendiri. Sub-halaman adalah halaman 404 server putih polos.

## §10 Testimoni
- Tidak ada bagian testimoni di homepage; tidak ada nama testimoni dan tidak ada teks testimoni.

## §11 Harga
- Tidak ada listing properti, kartu layanan, atau harga yang terlihat di mana pun. Tujuh label kategori tanpa harga (lihat §3).

## §12 Catatan dan perbedaan
- **Terminal OK (sebagian):** homepage 3.530 byte (JS shell); CSS 4 href, 3 terdownload total 204.385 karakter (framework.min.css 140.421, all.css Font Awesome 54.456, styles.css 9.505); gridlib.css (flexboxgrid.com) GAGAL HTTP 000 setelah 1 retry — dicatat, tidak dicoba lagi. H1 mentah ×2 (satu kosong + "Plus qu'une maison, <br/>votre foyer !"); video mentah 0; iframe mentah 0; img mentah 3; TIDAK ADA `<title>` di HTML mentah (judul tab "bramblelabspress.example" dirender JS).
- **Raw vs browser — konten JS-rendered:** label 7 kategori, nomor telepon header 06 00 00 00 15, dan tombol "Estimer mon bien" TIDAK ada di HTML mentah — dibangun dari observasi browser, dicatat di sini. "Une question" dan "Envoyer" ADA di HTML mentah.
- **Footer:** tidak pernah tercapai karena scrolling macet — build tanpa footer, dengan panel catatan.
- **Judul tab:** homepage "bramblelabspress.example"; kelima sub-halaman "404 Not Found".
- **Redirect:** tidak ada redirect di keenam halaman.
- **§8A counts:** V=10, B=0, X=0. Filled: 18/20.
