# Spesifikasi — Beacon Labs 18 (batch 226, #1129)

Situs: https://beaconlabs18.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: portofolio putih polos satu halaman, TANPA logo, header bar, atau navigasi di atas. H1 panjang di bawah area putih besar; dua kolom sub-copy.
- 5 studi kasus: Mochine, Wistia, SHAPE, Matchstic, Mailchimp (masing-masing carousel + kontrol "Previous"/"Pause"/"Next").
- 10 video di listing (7 Mochine + 3 Wistia — panel, tidak pernah diputar); 0 `<video>` mentah (JS-rendered). Iframe: 0 di listing; 0 mentah.
- 3 nama testimoni saja: Jocelyn Perron, Killer Mike, Mark DiCristina.
- Footer: H2 penutup + "Get in touch" + "Elsewhere" (LinkedIn, GitHub, Instagram, X). TIDAK ADA email/telepon/alamat.
- Loading lambat intermiten (placeholder abu-abu, "The video is loading...").
- /pricing, /about, /blog, /contact, /careers: semuanya halaman 404 lavender pucat yang sama (ilustrasi skateboard + H1 "This Page Does Not Exist"); tab title "This Page Does Not Exist".
- TIDAK ADA harga.

## §2 Struktur halaman
- `index.html` — homepage (intro + 5 studi kasus carousel + testimoni + penutup/footer).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 "This Page Does Not Exist" yang sama.
- `style.css`, `script.js` — gaya + catatan (carousel statis).

## §3 Homepage
- Atas: halaman putih polos tanpa logo, header bar, atau navigasi. Area putih besar, lalu H1 besar tebal hitam rendah di layar pertama. Tidak ada tombol atas yang terlihat.
- H1: "Beacon Labs 18 is a design-focused creative director working at the intersection of brand and technology."
- Sub-copy kolom kiri (persis): "He has worked at agencies for “Fortune Top Ten” clients and in-house at tech companies that have sold for twelve-billion-dollars."
- Sub-copy kolom kanan (persis): "Beacon Labs 18 cares more about ideas than typefaces. He is a strong strategic collaborator who delivers organizational impact."
- Celah putih besar antara intro dan "Mochine" — tampak sebagai spasi layout, bukan kegagalan load.
- H2 "Mochine" — label peran "HEAD OF THE ART DEPARTMENT"; ringkasan (start-up video-editing percakapan AI-native, tim skunkworks di dalam Wistia; tanggung jawab mencakup semua aktivitas operasional termasuk go-to-market, concepting, copywriting, desain, dan pengembangan situs); 7 video di listing ("mochine-home", "mochine-motion-kits01", "mochine-motionkit02", "mochine-pricing", "mochine-david", "mochine-remix", "mochine-animation-into") — panel; kontrol carousel "Previous", "Pause", "Next"; caption "Creative Direction and Development", "Art Direction", "Set Design and Art Direction", "Key Art, Art Direction", "Producer", "Logo for Killer Mike", "Logo and pitching for Killer Mike’s Trigger Warning show", "macOS App", "Philosophy", "Album cover", "Illustration", "Digital Archive", "Artist curation and design", "Design", "So nice, we did it twice", "Set Design", "Set Design and Human Prop", "Brand Refresh", "Co-directed with Troy Stains".
- H2 "Wistia" — label peran "ART DIRECTOR"; ringkasan (platform video lengkap untuk bisnis: hosting, webinar, rekaman, editing, otomasi; pekerjaan tingkat principal termasuk membesarkan dan mengelola tim desain marketing, membentuk identitas desain, mendefinisikan brand, memimpin situs marketing dan peluncuran/refresh identitas brand); 3 video di listing ("Wistia Website Launch", "Wistia Brand Identity Launch", "Webinar Wizard Music Video") — panel; tombol "Play video with sound: Webinar Wizard music video".
- H2 "SHAPE" — label peran "CREATIVE DIRECTOR"; ringkasan ("Self Help Art Publishing Empire", studio kreatif pro bono dan sumber distribusi seni untuk proyek non-komersial; tanggung jawab meliputi konsultasi kreatif, manajemen proyek dan kolaborator, art direction, desain dan produksi konten); tombol "Play video with sound: Do It Right Here", "Play video with sound: Gear Squad vs Dr. Boring trailer", "Play video with sound: Show Business series trailer".
- H2 "Matchstic" — label peran "DESIGN DIRECTOR"; ringkasan (firma branding yang membantu bisnis mewujudkan ideal ambisius dan mencerminkannya dengan jelas; tanggung jawab meliputi pengawasan aspek desain bisnis, presentasi dan manajemen klien, bekerja dengan kolaborator internal dan eksternal).
- H2 "Mailchimp" — label peran "ART DIRECTOR"; ringkasan (platform email dan marketing-automations untuk bisnis yang berkembang dan menghargai desain; tanggung jawab meliputi mengelola dan membesarkan tim desainer dan seniman serta volume besar pekerjaan brand, produk, dan kampanye termasuk laporan tahunan, desain homepage dan halaman produk, brand refresh, dan set design); tombol "Play video with sound: Mailchimp Snap video", "Play video with sound: Killer Mike Trigger Warning logo and pitch".
- Kontrol lain: "Play Video", "View More", "Play", "Visit", "Get in touch".
- H2 penutup: "Beacon Labs 18 is always interested in talking to thoughtful, curious people about their work."
- Testimoni — nama saja: Jocelyn Perron ("HEAD OF USER EXPERIENCE"), Killer Mike ("RAPPER, ACTOR, AND ACTIVIST"), Mark DiCristina ("VP BRAND MARKETING") + panel "quote text not verified".
- Footer: label "Elsewhere" + tautan "LinkedIn", "GitHub", "Instagram", "X". TIDAK ADA email, telepon, atau alamat di footer maupun di tempat lain di homepage.
- Loading: first load placeholder persegi abu-abu muda besar di carousel "Mochine" + "The video is loading..." di listing + beberapa gambar pending (2 di atas, 7 di layar berikutnya); setelah reload gambar "Mochine" terlihat (3 decoded / 0 pending), tetapi observasi berikutnya kembali melaporkan 3 gambar pending di atas.

## §4 Sub-halaman
- /pricing, /about, /blog, /contact, /careers: halaman 404 yang sama, latar lavender pucat, ilustrasi "Page Not Found" (orang di atas skateboard di depan wireframe bertanda "404", panel berlabel), lalu H1 "This Page Does Not Exist" + copy "Sorry, the page you are looking for could not be found. It's just an accident that was not intentional." Tab title "This Page Does Not Exist" di kelima halaman. (/pricing: ilustrasi 404 awalnya dilaporkan pending 0 × 0 dan tidak terlihat di screenshot pertama.) Tidak ada konten pricing/about/blog/contact/careers di bagian atas halaman mana pun.

## §5 Media dan animasi — ringkasan
- Video: 10 di listing (7 Mochine + 3 Wistia); 0 mentah. Iframe: 0 di listing; 0 mentah. Gambar mentah: 98 `<img>`.
- Animasi terukur (terminal): 1 @beaconlabs18 (fade); fade .3 detik cubic-bezier(.65,0,.35,1); transisi transform .8 detik var(--ease) (.track carousel), background-color/color .6 detik var(--ease), padding-right .3 detik var(--ease), opacity .15 detik; `prefers-reduced-motion: reduce` ADA (2 aturan).
- Gerakan teramati (browser): tile carousel bergeser horizontal antar screenshot PageDown; indikator loading melingkar gelap terlihat di thumbnail video. Durasi tidak diukur.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "neue-haas-grotesk-display", "neue-haas-grotesk-text" (Typekit).
- Warna: latar putih; teks hitam; 404 latar lavender pucat.
- `prefers-reduced-motion: reduce` ADA (2 aturan — carousel-toggle disembunyikan; html/.track/.cursor/.caption transition none).

## §7 Animasi — ringkasan
- Keyframes: fade (1) — `@beaconlabs18 fade { from { opacity: 0 } }`.
- Deklarasi animation: fade .3 detik var(--ease); --ease: cubic-bezier(.65, 0, .35, 1).
- Transisi: background-color .6 detik var(--ease), color .6 detik var(--ease); transform .8 detik var(--ease); padding-right .3 detik var(--ease); opacity .15 detik.
- Loader: TIDAK ADA elemen loader di HTML mentah.
- Carousel: .track (display flex, transition transform .8s var(--ease)).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi fade (.3s var(--ease)) | 0,3 detik | cubic-bezier(.65, 0, .35, 1) | Terverifikasi |
| 2 | Transisi transform .8s var(--ease) (.track carousel) | 0,8 detik | cubic-bezier(.65, 0, .35, 1) | Terverifikasi |
| 3 | Transisi background-color / color .6s var(--ease) | 0,6 detik | cubic-bezier(.65, 0, .35, 1) | Terverifikasi |
| 4 | Transisi padding-right .3s / opacity .15s | 0,15–0,3 detik | ease (default CSS) | Terverifikasi |
| 5 | 1 @beaconlabs18 di CSS (fade) | 1 @beaconlabs18 di CSS | 1 @beaconlabs18 di CSS | Terverifikasi |
| 6 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 7 | 0 `<video>` di HTML mentah vs 10 di listing | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 8 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 9 | 98 `<img>` di HTML mentah | 98 `<img>` di HTML mentah | 98 `<img>` di HTML mentah | Terverifikasi |
| 10 | prefers-reduced-motion ADA di CSS (2 aturan) | ADA (2 aturan) | ADA (2 aturan) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 16/20.

## §9 Media
- Video: 10 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah. Gambar mentah: 98 `<img>`.

## §10 Testimoni
- Nama saja: Jocelyn Perron ("HEAD OF USER EXPERIENCE"), Killer Mike ("RAPPER, ACTOR, AND ACTIVIST"), Mark DiCristina ("VP BRAND MARKETING") + panel "quote text not verified". Teks testimoni TIDAK dikutip.

## §11 Harga
- TIDAK ADA harga yang teramati di homepage — portofolio studi kasus, bukan toko; tidak ada produk, harga, tombol "buy", atau tabel harga.

## §12 Catatan dan perbedaan
- **Raw vs browser — video:** 0 `<video>` mentah vs 10 di listing browser (7 Mochine + 3 Wistia) — elemen video JS-rendered; build memakai 10 panel video sesuai listing browser; menunggu verifikasi Moy.
- **Raw HTML (terminal):** homepage 83.282 byte; H1 ×1; H2 ×6; H3 ×0; 0 `<video>`; 0 `<iframe>`; 98 `<img>`; CSS: 2 file (Typekit 5.655 + styles.css 12.404 karakter); TIDAK ADA elemen loader.
- **Tab title:** homepage "Beacon Labs 18 — Creative Director"; /pricing, /about, /blog, /contact, /careers "This Page Does Not Exist".
- **§8A counts:** V=10, B=0, X=0. Filled: 16/20.
