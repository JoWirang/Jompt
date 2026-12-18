# SPESIFIKASI REPLIKA — Mateo Cruz One

- URL: https://mateocruzone.example
- Jenis situs: Agensi komunikasi kreatif independen, Valrive — portofolio / studi kasus (SELURUH SITUS BAHASA PRANCIS)
- Tanggal observasi: 27 Nov 2026 (04:49–05:09 +03), viewport desktop 1919×998; homepage dibuka, di-reload sekali, lalu di-scroll dari atas ke bawah; kelima path dibuka di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual. Replika TETAP bahasa Prancis.

## §1. IDENTITAS

- Nama situs: Mateo Cruz One
- URL: https://mateocruzone.example
- Jenis situs: Agensi kreatif independen (Valrive), portofolio studi kasus
- Tanggal observasi: 27 Nov 2026 (04:49–05:09 +03), viewport desktop 1919×998
- Bahasa: seluruh situs dalam bahasa Prancis.

## §2. PETA SITUS

Homepage scrolling panjang. Kelima path Inggris semuanya 404 template yang sama. TIDAK ADA halaman about/blog/contact/careers yang dibangun — padanan sebenarnya situs menggunakan label Prancis di navigasi (projets, agence, insights, contact sebagai tombol).

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (judul “Agence de communication créative à Valrive | Mateo Cruz One”) |
| Pricing | /pricing | 404 (“404 Not Found | Mateo Cruz One”) |
| About | /about | 404 (identik) |
| Blog | /blog | 404 (identik) |
| Contact | /contact | 404 (identik) |
| Careers | /careers | 404 (identik) |

- Header (sticky): “Mateo Cruz One” di kiri; “projets”, “agence”, “services”, “insights” berkelompok di tengah-kiri; tagline “agence créative suisse” di tengah-kanan; tombol “contact” di kanan. Item navigasi “branding”, “campagne” dan “digital” muncul di struktur halaman di bawah “services”. Navigasi TIDAK diklik.
- Dialog cookie: “Nous utilisons des cookies” — tetap terbuka di kanan bawah sepanjang waktu, tidak disentuh, menutupi sebagian baris publikasi dan footer.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam | #000000 | Hero, footer, loader, latar 404 |
| Putih | #FFFFFF | Section intro, teks di atas hitam |
| Ungu | #7B4BA8 | Gambar sampul buku Corail Atelier |
| Kuning | #E8C832 | Kartu Académie de l'Orfèvre |
| Merah | #C8322B | Kereta merah (publikasi) |
| Teal | #2E7D7B | Aksen dalam gambar studi kasus/artikel |

## §4. TIPOGRAFI

- Sans-serif tebal, besar, bersih untuk heading dan navigasi; white space lapang; kartu gambar full-bleed.

## §5. LAYOUT UMUM

- Dasar hitam-putih tegas; hero hitam full-screen; intro putih; grid studi kasus dua kolom; baris publikasi empat kolom; footer hitam tiga kolom.

## §6. URUTAN SECTION PER HALAMAN

Homepage: Loader → Header (sticky) → Hero (hitam, tanpa headline) → Intro → “Études de cas” (4 kartu) → “Dernières publications” (4 kolom) → Footer → Dialog cookie.
404: Header/nav yang sama → “404 Not Found ☹” + “Back to homepage” → latar ASCII-art beranimasi (tanpa footer).

## §7. PER SECTION

### Loader
- Loader full-screen hitam menampilkan “Mateo Cruz One” dan “agence créative suisse” berpusat berwarna putih.
- Setelah reload loader tetap terlihat LAMA; aksi reload sendiri melaporkan deadline tanpa mengembalikan tampilan, dan dua pembacaan berikutnya gagal dengan browser error, setelah itu penantian 10 detik masih menampilkan loader dan penantian 30 detik lagi menampilkan header. Durasi tidak tercatat — replika pakai loader hitam + transisi praktis + catatan di §12.

### Header (sticky)
- Kiri “Mateo Cruz One”; tengah-kiri “projets” / “agence” / “services” / “insights”; tengah-kanan tagline “agence créative suisse”; kanan tombol “contact”.
- Header berupa teks putih di atas hitam di atas hero dan berbalik menjadi teks hitam di atas putih begitu di-scroll ke section putih.

### Hero
- Area hitam full-screen TANPA headline, gambar atau teks hero yang terlihat di browser ini.
- Struktur halaman berisi video, dan browser melaporkan 6 video sebagai “Unable to play media” / disabled, jadi video hero tidak diputar secara visible dan hero tetap hitam.
- Di atas halaman baris nav berada sekitar tengah vertikal area hero — replika apa adanya.
- Replika: panel hitam + catatan, BUKAN tag video.

### Intro (latar putih, teks hitam)
- Heading sans-serif tebal besar: “Agence créative ☺ indépendante à Valrive depuis 2011. Nous accompagnons les marques et institutions locales et internationales pour construire leur identité, leur présence digitale et leurs campagnes.”
- Di bawah, di kanan, “Notre vision” dengan paragraf diringkas: ketika semua brand mengikuti kode yang sama mereka akhirnya tampak sama; yang terkuat berani menonjol; visi agensi adalah metode, bukan manifesto — membuat brand yang punya sesuatu untuk dikatakan dan sarana untuk mengatakannya, sebagaimana dilakukan sejak 2011.
- Tautan: “Agence →” dan “Carrière →” (TIDAK diklik).

### “Études de cas” (heading, dengan tautan “Tous les projets →” — TIDAK diklik)
- Grid dua kolom berisi empat kartu gambar besar (semua panel berlabel):
  - Corail Atelier — Branding — “Un livre qui renverse la marée” (gambar sampul buku ungu).
  - Fondation Terres Sûres — Campagne — “Transformer une impasse en chemin” (tampilan udara labirin).
  - Canton de Valrive — Campagne, digital — “Transformer une notice en réflexe de survie” (poster bertuliskan “TEMPÊTE LA NOTICE D'URGENCE”).
  - Académie de l'Orfèvre — Branding, digital — “L’espace entre les gestes” (kartu kuning bertekstur di atas hitam).
- Label kecil “Voir le projet” muncul di dekat kursor saat hover kartu — replika pakai hover label sederhana.

### “Dernières publications” (heading, dengan tautan “Tous les articles →” — TIDAK diklik)
- Baris empat kolom (semua panel berlabel):
  - “Mateo Cruz One a 15 ans” (kartu video, gambar salib inflatable perak — video TIDAK diputar).
  - “Critiquée, donc vivante” (ilustrasi peri bunga).
  - “Branding Food & Beverage, The secret sauce” (kaos putih bertuliskan “We keep it Spicy”).
  - “Le graphisme suisse: un style vieux de 70 ans qui n’a jamais été aussi moderne” (kereta merah).

### Footer (latar hitam, teks putih, tiga kolom)
- “Nous contacter” dengan tombol “Parlez-nous de votre projet” (TIDAK diklik).
- “Réseaux sociaux” dengan Photogram dan Prolink.
- “Adresse” — “Rue du Lac 00 0000 Valrive, Suisse”, “+41 (0) 00 000 00 00”, “hello@mateocruzone.example”, “hello@mateocruzone.example”.
- Pengalih bahasa “Français” / “English” (TIDAK digunakan); tombol “S’inscrire à la newsletter” (TIDAK digunakan).
- Bar bawah “© 2026”, “Politique de confidentialité”, “Gérer les cookies”.

### Dialog cookie (kanan bawah, tetap terbuka, tidak disentuh)
- “Nous utilisons des cookies” + teks “Avec votre accord, nous les utilisons pour comprendre comment vous naviguez sur notre site et le rendre encore meilleur. Promis, rien de plus.” + “Accepter” / “Refuser” / “Politique de confidentialité” — replika tampilkan dengan tombol non-fungsional; menutupi sebagian baris publikasi dan footer.

### 404 (404.html — template yang sama untuk kelima path)
- Header/nav yang sama, latar hitam, “404 Not Found ☹” di tengah-kiri dan tautan “Back to homepage” di tengah-kanan (TIDAK diklik), tanpa footer yang terlihat.
- Setelah jeda singkat latar ASCII-art beranimasi fade-in: siluet besar mirip hewan yang dibangun dari karakter putih/abu-abu “T”, “W”, “S”, “+” dan “$”, yang bergeser/berubah posisi antar capture — replika pakai animasi CSS sederhana karakter T/W/S/+/$ + catatan.
- Screenshot pertama /pricing, /about dan /blog diambil sebelum seni ini muncul (hitam polos), dan tab /careers pertama kali ter-render putih kosong sebelum 404 yang sama muncul saat pengamatan ulang — kelimanya adalah template 404 yang sama.

## §8. KOMPONEN & INTERAKSI

- Loader hitam (lihat §7; durasi tidak tercatat).
- Inversi warna header saat scroll (JS sederhana: kelas berubah saat melewati hero).
- Gambar studi kasus muncul saat di-scroll ke tampilan (reveal CSS).
- Label hover “Voir le projet” mengikuti kursor (JS sederhana pada kartu studi kasus).
- ASCII-art 404: animasi CSS sederhana (fade-in + pergeseran posisi karakter).
- Video hero/anniversary TIDAK diputar di browser ini (dilaporkan unable to play) — replika BUKAN tag video.
- Tidak ada carousel.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Loader hitam | Page load | Loader full-screen hitam “Mateo Cruz One” + “agence créative suisse” berpusat putih; setelah reload loader tetap terlihat lama (penantian 10 detik masih loader, 30 detik lagi baru header muncul) | tidak tercatat | Terverifikasi |
| 2 | Inversi warna header saat scroll | Scroll | Header teks putih di atas hitam di atas hero, berbalik jadi teks hitam di atas putih begitu di-scroll ke section putih | tidak tercatat | Terverifikasi |
| 3 | Gambar studi kasus muncul saat scroll | Scroll ke tampilan | Gambar studi kasus muncul saat di-scroll ke tampilan | tidak tercatat | Terverifikasi |
| 4 | Label hover “Voir le projet” | Hover kartu | Label kecil “Voir le projet” muncul di dekat kursor saat hover kartu studi kasus | tidak tercatat | Terverifikasi |
| 5 | ASCII-art 404 fade-in | Page load (404) | Setelah jeda singkat latar ASCII-art (karakter “T”, “W”, “S”, “+”, “$”) beranimasi fade-in dan bergeser/berubah posisi antar capture | tidak tercatat | Terverifikasi |
| 6 | Video hero autoplay | Page load | Video hero TIDAK diputar — browser melaporkan 6 video “Unable to play media” / disabled; hero tetap hitam | 4 video slider hero di HTML mentah (muted + playsinline, tanpa atribut autoplay, berurutan via JS/Alpine); video anniversary autoplay + loop + muted + playsInline terverifikasi; durasi klip tidak tercatat | TIDAK ada |
| 7 | Carousel | Page load | TIDAK ADA carousel yang terlihat | tidak tercatat | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 0 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.
## §9. ALUR

- Tidak ada alur form/keranjang/checkout. Newsletter tidak digunakan; pengalih bahasa Inggris tidak digunakan.

## §10. RESPONSIF

- Hanya viewport desktop 1919×998 yang teramati. Perilaku tablet/mobile BELUM terverifikasi — jangan ditebak.

## §11. YANG TIDAK ADA

- Tidak ada headline/gambar/teks hero yang terlihat; tidak ada carousel; tidak ada harga; tidak ada konten pricing/about/blog/contact/careers di path Inggris ini; tidak ada footer di halaman 404.

## §12. YANG BELUM PASTI

- Konten video hero yang dimaksud TIDAK dapat dilihat karena pemutaran video disabled/unable to play di browser ini.
- Loader setelah reload tetap terlihat lama (aksi reload melaporkan deadline; dua pembacaan berikutnya gagal dengan browser error; penantian 10 detik masih loader; penantian 30 detik lagi baru header muncul) — durasi tidak tercatat.
- Screenshot pertama /pricing, /about dan /blog diambil sebelum ASCII-art muncul (hitam polos); tab /careers pertama kali ter-render putih kosong sebelum 404 yang sama muncul saat pengamatan ulang.
- Tujuan tautan navigasi, “Tous les projets”, “Tous les articles”, tombol contact/newsletter dan pengalih bahasa TIDAK diverifikasi (tidak diklik/digunakan).
