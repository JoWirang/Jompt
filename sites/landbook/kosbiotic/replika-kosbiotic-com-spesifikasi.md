# Spesifikasi Replika 1:1 — Bramble Labs 17

- **URL:** https://bramblelabs17.example
- **JENIS SITUS:** Situs merek probiotik (bahasa Prancis, Prancis / EUR) — halaman utama pendek tanpa grid produk
- **Tanggal observasi:** 27 Nov 2026, 12:42–12:56 UTC (15:42–15:56 Asia/Riyadh), Env 1 (live browser, load 2×)
- **Sumber:** laporan inspeksi DPS batch 20 (laporan-inspeksi-batch-20-dps.md) — bagian Site 5 (No. 300)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Bramble Labs 17
- URL: https://bramblelabs17.example
- Jenis situs: Situs merek probiotik berbahasa Prancis (Prancis / EUR); homepage pendek — tidak ada grid produk atau harga di homepage; produk dicapai lewat "Les formules"
- Tanggal observasi: 27 Nov 2026
- Bramble Labs 17 tab: "Bramble Labs 17"
- Kedua load berhasil; reload mempertahankan posisi scroll (kembali ke footer dengan wordmark raksasa "Bramble Labs 17"). Pada load kedua, area hero menampilkan gambar microbial pink/oranye dan kontrol video "Lire/Pause".
- Tidak ada login gate dan tidak ada age gate. DUA overlay ADA dan dibiarkan utuh: (1) banner cookie di bawah pada kedua load; (2) dialog lokasi, sebagian tersembunyi di balik banner cookie. Keduanya tidak diklik. Teks lengkap keduanya hanya di §12, TIDAK direplika di build.

## 2. PETA SITUS

- Homepage: https://bramblelabs17.example
- Halaman kedua yang dibuka: Philosophie — https://bramblelabs17.example (teks kunci dicatat di §7.9)
- Navigasi header: kiri — tombol "Ouvrir le menu Les formules" dan "Ouvrir le menu Univers", plus tautan "Aller à Études cliniques". Tengah — wordmark "Bramble Labs 17". Kanan — "FAQ", "Compte", "Panier (0)".

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar putih; teks hitam.
- Heading tebal hitam bergaya sans polos.
- Kemasan produk oranye; gambar microbial pink/oranye.
- Band footer abu-abu pucat; wordmark raksasa "Bramble Labs 17" hitam huruf kecil di akhir footer.
- Tidak ada warna lain yang tercatat di laporan.

## 4. TIPOGRAFI

(described, no font names published)

- Teks sans polos dengan heading tebal hitam.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Header di atas: tombol menu "Les formules" + "Univers" dan tautan "Aller à Études cliniques" di kiri, wordmark "Bramble Labs 17" di tengah, "FAQ" / "Compte" / "Panier (0)" di kanan.
- Homepage tersusun vertikal dan pendek: navigasi → hero (video/gambar microbial, heading besar, "DÉCOUVRIR SLIM MY BODY") → pernyataan filosofi → seksi Science (dengan video) → pernyataan ingredients → wordmark raksasa "Bramble Labs 17" → newsletter ("Provided by nature, backed by science.") → kolom tautan footer → "©Bramble Labs 17 2026".
- Cookie banner dan dialog lokasi menutupi bagian bawah sepanjang halaman (dibiarkan utuh; tidak direplika di build).
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://bramblelabs17.example)
1. Navigasi — "Ouvrir le menu Les formules" / "Ouvrir le menu Univers" / "Aller à Études cliniques" | "Bramble Labs 17" | "FAQ" / "Compte" / "Panier (0)"
2. Hero — video/gambar microbial pink-oranye, "Votre silhouette commence dans votre microbiote.", "DÉCOUVRIR SLIM MY BODY"
3. Philosophy — "Bramble Labs 17 est né d'une vision simple : Fabriquer des formules naturelles, aux bienfaits scientifiquement prouvés." + "DÉCOUVRIR NOTRE PHILOSOPHIE" / "Découvrir notre philosophie"
4. Science — "Science", "Chaque formule Bramble Labs 17 repose sur des souches probiotiques brevetées, testées cliniquement in vivo.", tombol "Lire/Pause", "LA SCIENCE CHEZ Bramble Labs 17" / "La science chez Bramble Labs 17"
5. Ingredients — "Seuls les meilleurs ingrédients intègrent nos formules.", "DÉCOUVRIR NOS INGRÉDIENTS" / "Découvrir nos ingrédients"
6. Wordmark raksasa "Bramble Labs 17"
7. Newsletter — "Provided by nature, backed by science."
8. Footer — kolom "Nos formules" / "La marque" / "Support & Aide" / "Suivez-nous" + "FR · EUR €" + "Légal" / "Confidentialité" + "©Bramble Labs 17 2026"

### Halaman kedua — Philosophie (https://bramblelabs17.example)
- Label "PHILOSOPHIE" — pernyataan visi + paragraf-paragraf (beberapa terpotong di ekstraksi) — "Bramble Labs 17®" — newsletter dan footer yang sama dengan homepage.

## 7. PER SECTION

### 7.1 Navigasi
- Teks, verbatim: kiri — tombol "Ouvrir le menu Les formules" dan "Ouvrir le menu Univers", plus tautan "Aller à Études cliniques". Tengah — wordmark "Bramble Labs 17". Kanan — "FAQ", "Compte", "Panier (0)".
- Hover "Univers" 2× membuka mega-menu "Menu Univers" (lihat §7.7). Hover "Les formules" 2× tidak menghasilkan menu yang terlihat di screenshot. Semua tautan/tombol tampil tetapi inert di build, kecuali "Univers" yang membuka menu saat hover (sesuai yang teramati) dan "Philosophie" di dalam menu yang membuka view halaman kedua.

### 7.2 Hero
- Video/gambar microbial pink-oranye yang bergerak (video diganti placeholder berlabel di build — video asli tidak direplika sebagai video).
- Teks, verbatim: "Votre silhouette commence dans votre microbiote." [di hasil ekstraksi tampil tersambung tanpa spasi sebagai "Votresilhouettecommencedansvotremicrobiote." — screenshot menampilkan spasi normal; build memakai versi spasi normal seperti di layar, varian ekstraksi dicatat di sini] — Link: "DÉCOUVRIR SLIM MY BODY".
- Kontrol video "Lire/Pause" tampil sebagai "Pause" (berarti sedang diputar) pada load kedua — tombol tampil tetapi inert di build (perilaku pause tidak diuji).

### 7.3 Philosophy
- Teks, verbatim: "Bramble Labs 17 est né d'une vision simple : Fabriquer des formules naturelles, aux bienfaits scientifiquement prouvés." [di hasil ekstraksi tampil tersambung tanpa spasi sebagai "Kosbioticestnéd'unevisionsimple:Fabriquerdesformulesnaturelles,auxbienfaitsscientifiquementprouvés." — screenshot menampilkan spasi normal; build memakai versi spasi normal] — Link: "DÉCOUVRIR NOTRE PHILOSOPHIE" dan "Découvrir notre philosophie" (keduanya tercatat seperti yang ditampilkan).

### 7.4 Science
- Teks, verbatim: "Science" — "Chaque formule Bramble Labs 17 repose sur des souches probiotiques brevetées, testées cliniquement in vivo." [di hasil ekstraksi tampil tersambung tanpa spasi — screenshot menampilkan spasi normal; build memakai versi spasi normal] — Tombol: "Lire/Pause" / "Pause" [kontrol video, tampil sebagai ditekan] — Link: "LA SCIENCE CHEZ Bramble Labs 17" dan "La science chez Bramble Labs 17" (keduanya tercatat seperti yang ditampilkan).

### 7.5 Ingredients
- Teks, verbatim: "Seuls les meilleurs ingrédients intègrent nos formules." [di hasil ekstraksi tampil tersambung tanpa spasi — screenshot menampilkan spasi normal; build memakai versi spasi normal] — Link: "DÉCOUVRIR NOS INGRÉDIENTS" dan "Découvrir nos ingrédients" (keduanya tercatat seperti yang ditampilkan).

### 7.6 Wordmark raksasa + newsletter + footer
- Wordmark raksasa hitam huruf kecil: "Bramble Labs 17" di akhir footer.
- Newsletter: "Bramble Labs 17." "Provided by nature," "backed by science." — "Des conseils pour votre microbiome. Sans le jargon. Rejoignez la newsletter." Field: "Email" Tombol: "S'inscrire" [disabled sampai checkbox privasi dicentang] Checkbox: "J'accepte la politique de confidentialité".
- Footer, verbatim: "Nos formules": "Slim My Body" "Calm My Mind" "Digest Delight" "Packs" — "La marque": "Études cliniques" "Philosophie" "Ingrédients" "Devenir testeur" — "Support & Aide": "Journal" "FAQ" "Livraison et Retour" "Contact" — "Suivez-nous": "Lien vers le réseau social Instagram" "Lien vers le réseau social Facebook" "Lien vers le réseau social TikTok" — Tombol: "Langue" "FR · EUR €" — Tautan: "Légal" "Confidentialité" — "©Bramble Labs 17 2026" [tanpa spasi seperti yang ditampilkan].
- Tombol "S'inscrire" tampil disabled sampai checkbox dicentang (sesuai yang teramati); form tidak disubmit saat observasi — inert di build.

### 7.7 Mega-menu "Univers" (terbuka saat hover "Univers")
- Hover "Univers" 2× membuka mega-menu "Menu Univers" dengan empat kartu gambar besar, dan "Univers" bergaris bawah. Teks kartu, verbatim: "Ingrédients" ("Rien n'est laissé au hasard."), "Philosophie" ("La nature et la science au service de votre bien-être."), "Engagements" ("Ce qui compte vraiment, c'est vous."), "Journal" ("Comprendre votre bien-être de l'intérieur.").
- Kartu gambar diganti placeholder berlabel di build; kartu "Philosophie" membuka view halaman kedua di build yang sama; kartu lain tampil tetapi inert (halamannya tidak dibuka saat observasi).

### 7.8 Cookie banner + dialog lokasi (hanya di §12 — TIDAK direplika di build)
- Banner cookie ADA di bawah pada kedua load dan dibiarkan utuh; dialog lokasi sebagian tersembunyi di balik banner cookie. Keduanya tidak diklik. Teks lengkap keduanya hanya di §12.

### 7.9 Halaman kedua — Philosophie (https://bramblelabs17.example)
- Bramble Labs 17: "La philosophie du laboratoire Bramble Labs 17, expert des probiotiques".
- Teks kunci, verbatim: Label "PHILOSOPHIE" — "Bramble Labs 17 est né d'une vision simple : Fabriquer des formules naturelles, aux bienfaits scientifiquement prouvés. Le bien-être du corps est lié à un écosystème complexe de micro-organismes : le microbiome. La résolution des déséquilibres du microbiome a le pouvoir d'améliorer la vie des gens de l'intérieur." [ditampilkan tersambung tanpa spasi di ekstraksi] — Paragraf lanjutan, seperti yang diekstrak: "Bramble Labs 17 réunit une équipe d'experts des probiotiques, possédant un savoir-faire unique. Il a fallu 3 années de rech" [terpotong di ekstraksi] / "Les solutions Bramble Labs 17 s'adressent à des personnes exigeantes, qui veulent plus que des promesses sans fondement." / "Vous avez le droit d'exiger une transparence totale sur nos formules, voilà pourquoi l'ensemble des études cliniques" [terpotong di ekstraksi] / "Notre intransigeance sur la qualité et la sécurité nous oblige à incorporer des actifs d'exception, alliés à nos souch" [terpotong di ekstraksi] / "Nos souches sont sublimées par le pouvoir d'algues, de minéraux et de plantes, aux vertus connues depuis des siècles." / "Nos formules révèlent toute la puissance de ces actifs naturels. Elles sont plus efficaces que la somme des éléments sé" [terpotong di ekstraksi] / "Toutes nos solutions sont conçues et fabriquées en France." / "Bramble Labs 17®". Newsletter, footer, dan banner cookie yang sama dengan homepage.
- Halaman Philosophie ditampilkan sebagai view kedua di file build yang sama; isinya hanya teks kunci yang tercatat di atas — bagian yang terpotong di ekstraksi tidak dilengkapi.

## 8. KOMPONEN & INTERAKSI

- Tombol "Ouvrir le menu Univers": hover membuka mega-menu dengan 4 kartu (teramati 2×); "Univers" bergaris bawah saat menu terbuka.
- Tombol "Ouvrir le menu Les formules": hover 2× tidak menghasilkan menu yang terlihat di screenshot — tampil tetapi inert di build.
- Tautan "Aller à Études cliniques", "FAQ", "Compte", "Panier (0)": tampil tetapi inert (halamannya tidak dibuka saat observasi).
- Kontrol video "Lire/Pause": tampil sebagai "Pause" (sedang diputar); perilaku pause tidak diuji — inert di build.
- Form newsletter ("Email" + checkbox "J'accepte la politique de confidentialité" + tombol "S'inscrire"): tombol tampil disabled sampai checkbox dicentang; form inert di build.
- Kontrol bahasa/mata uang footer "FR · EUR €": tampil statis; tidak diubah saat observasi.
- Cookie banner dan dialog lokasi: TIDAK ada di build (hanya di §12).
- Tidak ada form yang diisi, tidak ada login yang dicoba.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Video microbial hero yang berputar (gambar pink/oranye bergerak, kontrol "Lire/Pause" menunjukkan "Pause") | Otomatis, hero, saat load | Terverifikasi | tidak tercatat |
| 2 | Mega-menu "Univers" terbuka (4 kartu gambar) | Hover pada Univers, navigasi atas (2×) | BELUM TERAMATI | tidak tercatat |
| 3 | Link underline saat hover | Hover pada Univers | BELUM TERAMATI | tidak tercatat |
| 4 | Menu "Les formules" terbuka | Hover pada Les formules, 2× | BELUM TERAMATI | tidak tercatat |
| 5 | Reveal heading besar kata-per-kata | Load / scroll, heading hero dan philosophy | BELUM TERAMATI | tidak tercatat |
| 6 | Marquee | Di mana pun di homepage | BELUM TERAMATI | tidak tercatat |
| 7 | Counter | Di mana pun di homepage | BELUM TERAMATI | tidak tercatat |
| 8 | Loading screen | Page load | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 1 gerakan. Belum teramati: 7 gerakan/elemen.

## 9. ALUR

- Load → navigasi → hero (video microbial berputar + "Votre silhouette commence dans votre microbiote." + "DÉCOUVRIR SLIM MY BODY") → pernyataan filosofi → seksi Science (dengan video) → pernyataan ingredients → wordmark raksasa "Bramble Labs 17" → newsletter → kolom footer → "©Bramble Labs 17 2026".
- Hover "Univers" membuka mega-menu 4 kartu; hover "Les formules" tidak membuka apa pun yang terlihat.
- Cookie banner dan dialog lokasi menutupi bagian bawah sepanjang halaman (dibiarkan utuh).
- Semua tombol dan tautan di build inert kecuali "Univers" (membuka menu saat hover) dan "Philosophie" di dalam menu (membuka view halaman kedua).

## 10. RESPONSIF

- Hanya satu ukuran desktop yang diobservasi; tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- Tidak ada grid produk atau harga di homepage (produk hanya dicapai lewat "Les formules").
- Tidak ada loading screen, marquee, atau counter yang teramati.
- Tidak ada form yang diisi, login, atau pembelian yang diselesaikan saat observasi.
- Tidak ada cookie banner yang diterima/ditolak/ditutup dan tidak ada dialog lokasi yang dijawab (keduanya dibiarkan utuh).
- Tidak ada halaman kedua lain yang dibuka selain Philosophie.

## 12. YANG BELUM PASTI

- Cookie banner (teks lengkap, HANYA di sini — TIDAK direplika di build): "Ce site web utilise des cookies pour vous garantir une expérience optimale. Lire plus" — Tombol: "Preferences" dan "Accepter", plus tombol "✕" untuk menutup.
- Dialog lokasi (teks lengkap, HANYA di sini — TIDAK direplika di build): "Souhaitez-vous changer de localisation ?" — "Vous consultez actuellement le site France de Bramble Labs 17. Souhaitez-vous mettre à jour vos paramètres de localisation ?" — Tombol: "RESTER ICI" dan "METTRE À JOUR".
- Varian kata tersambung di hasil ekstraksi ("Votresilhouettecommencedansvotremicrobiote.", "Kosbioticestnéd'unevisionsimple:Fabriquerdesformulesnaturelles,auxbienfaitsscientifiquementprouvés.", dan paragraf Philosophie yang tersambung) — screenshot menampilkan spasi normal; build memakai versi spasi normal seperti di layar, varian ekstraksi dicatat di §7. Konsisten dengan kemungkinan animasi reveal kata-per-kata, TETAPI tidak ada pergerakan kata-per-kata yang teramati langsung dan terukur — jadi reveal tersebut BELUM TERAMATI (lihat §8A No. 5).
- Semua teks yang terpotong di ekstraksi (ditandai "[terpotong di ekstraksi]" di §7) — lanjutannya tidak tercatat di laporan; JANGAN dilengkapi.
- Durasi / easing semua animasi: tidak tercatat (termasuk durasi loop/klip video hero — video di build diganti placeholder berlabel, bukan video asli).
- Kontradiksi (dicatat apa adanya di kedua sisi, tidak didamaikan):
  - Tautan "DÉCOUVRIR NOTRE PHILOSOPHIE" (huruf besar) vs "Découvrir notre philosophie" (huruf kecil) — keduanya tercatat seperti yang ditampilkan.
  - Tautan "LA SCIENCE CHEZ Bramble Labs 17" vs "La science chez Bramble Labs 17" — keduanya tercatat seperti yang ditampilkan.
  - Tautan "DÉCOUVRIR NOS INGRÉDIENTS" vs "Découvrir nos ingrédients" — keduanya tercatat seperti yang ditampilkan.
  - "©Bramble Labs 17 2026" (tanpa spasi) seperti yang ditampilkan.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
