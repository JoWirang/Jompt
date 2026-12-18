# Spesifikasi — Vespera East - Virtual Tour (batch 250, #1247)

Situs: https://vesperaeast.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://vesperaeast.example → https://vesperaeast.example (redirect ke host www). Judul tab: "École de dessin Émile Vespera East Lyon: cours de dessin et d'animation 2D / 3D".
- Panel pemblokir: tidak ada sign-in wall, modal, pop-up, bot check, atau CAPTCHA. Ada dialog cookie yang muncul TERLAMBAT (tidak ada di screenshot pertama setelah loading maupun setelah reload, muncul setelah jeda singkat / setelah scroll). Ada widget chat "J'aide à trouver l'info ?" fixed kanan bawah, juga terlambat. Ada tombol bundar biru kecil dengan X/tick di kiri bawah yang terlihat bahkan saat dialog cookie belum terbuka.
- Header TIDAK fixed (teramati langsung hilang saat scroll; tidak ada aturan position untuk header di CSS mentah).
- Home bekerja; reload bekerja (satu-satunya varian adalah timing — dialog cookie dan widget chat kembali tidak ada segera setelah reload, lalu muncul lagi pada observasi berikutnya). Scrolling ~0,7 langkah (10 langkah) mencapai footer tanpa blok.
- H1 halaman: "La grande école du dessin" — level 1, SEEN. Heading level 1 kedua di dialog cookie, "Salut c'est nous... les Cookies !", adalah heading DIALOG, bukan H1 halaman — tidak dihitung sebagai H1 halaman (index.html punya 1 H1).
- Semua heading dalam urutan halaman (SEEN = terbaca jelas di screenshot; listing-only = ada di listing halaman tetapi tidak terbaca jelas di screenshot): H1 "Salut c'est nous... les Cookies !" — SEEN (dialog); H2 "Showreel des projets de diplômes." — sebagian SEEN; H1 "La grande école du dessin" — SEEN; H2 "Découvrir nos formations" — SEEN; H2 "Découvrir l'école" — SEEN; H2 "Voir les actus" — SEEN; H2 "Nos formations" — SEEN; H3 "Dessinateur praticien", "Concepteur artistique - réalisateur en cinéma d'animation", "Concepteur artistique - réalisateur de jeu vidéo", "Illustrateur - dessinateur", "Dessinateur 3D", "Infographiste", "Formation professionnelle" — semua SEEN; H2 "Visite virtuelle" — SEEN; H2 "Les projets étudiants" — SEEN; H3 "Le dernier refuge des pigeons" — SEEN; H3 "La vie en rose", "La maison du roi", "Le chemin de la sagesse", "Le ciel est à toi", "L'arbre à vœux" — listing-only; H2 "Toutes les actus" — SEEN; H2 "Les élèves de 2e année plongent dans l'univers de l'intelligence artificielle générative" — SEEN; H2 "Marée Haute : l'exposition des 2e année en Illustration" — sebagian SEEN; H2 "École Émile Vespera East : la classe préparatoire fait peau neuve pour la rentrée 2026", "Le saviez-vous ? Vespera East a été le premier à créer un vrai film d'animation !", "Tout le monde aime l'école Émile Vespera East !", "Un mois à l'école Émile Vespera East", "Émile Vespera East s'engage pour la journée mondiale de sensibilisation à l'autisme", "Émile Vespera East : nos anciens élèves se distinguent aux BAFTA et Annie Awards 2026 !", "Festival du Cinéma Méditerranéen de Montpellier (Cinemed) 2026 : 7 courts-métrages des diplômés de l'École Émile Vespera East sélectionnés", "Bande démo dessinateur 3D 2026 : les films des diplômés" — listing-only; H2 "Le talent, ça s'apprend" — SEEN; footer H3 "Nos formations", "Suivez-nous", "Nos partenaires" — SEEN.
- Sub-copy, DIRINGKAS: sekolah gambar yang didirikan 1984, 40 tahun, menggambar dan animasi 2D/3D di Lyon dan Angoulême, diploma yang diakui negara (level 6/7), virtual tour, proyek mahasiswa, berita.
- Tujuh formasi (lihat H3 di atas), TANPA harga di mana pun. TANPA nama testimoni.
- Detail kontak footer beranda, string persis: "Ecole Vespera East Lyon", "1, rue de la Martinière - 69001 Lyon", "04 78 29 83 01"; "Ecole Vespera East Angoulême", "9 rue du Nil - 16000 Angoulême", "05 45 91 72 72"; "Copyright © Ecole Vespera East 2026", logo partner. TANPA email di footer.
- KETIDAKSESUAIAN: footer halaman 404/contact memberi alamat/telepon BERBEDA — "1 rue Félix Rollet", "69003 Lyon", "+33 (0)4 72 12 01 01" dan "50 rue du Gond", "16000 Angoulême", "+33 (0)5 54 72 00 01". Footer tiap halaman dibangun dari listing halaman itu sendiri.
- Jumlah video dan iframe dari listing halaman: 0 `<video>` beranda; 1 iframe awal, 2 iframe YouTube kemudian (slide 1–2 carousel hero) — bervariasi dengan carousel/lazy loading.
- Gerakan/animasi: carousel hero mengubah konten antar observasi (area showreel hitam, lalu foto pelukis dengan kutipan AI, lalu ilustrasi crane oranye bertajuk "Marée Haute Clara Jordan", slide lain); listing menunjukkan "[Music]" untuk slide YouTube; carousel proyek mahasiswa dan berita punya panah kiri/kanan; tidak ada durasi yang dinyatakan/diestimasi.
- Kegagalan pemuatan: area kanan hero blank hitam besar di screenshot pertama dan beberapa screenshot kemudian; area proyek mahasiswa blank hitam besar di satu screenshot meski gambar terdaftar; 1 gambar tidak tersedia 619×20 px di area berita; 1 gambar pending (300×139 px) di footer; 1 gambar pending (1269×150 px) di kanan atas pada tampilan kemudian.

## §2 Struktur halaman
- `index.html` — beranda (header tidak fixed + carousel hero 7 slide + H1 "La grande école du dessin" + seksi formasi (7 H3) + virtual tour + proyek mahasiswa + berita + footer kampus Lyon/Angoulême + dialog cookie fixed + tombol bundar biru + widget chat fixed; 0 video, 2 panel iframe YouTube berlabel).
- `pricing.html` — 404 (H1 "4 0 4" + "Désolé, nous n'avons pas trouvé ce que vous cherchiez." + breadcrumb "ECOLE Vespera East > ERREURR 404: PAGE INTROUVABLE" (dieja dengan R ganda seperti terdaftar) + footer alamat Félix Rollet/Gond).
- `about.html` — 404, identik dengan /pricing (H1 "4 0 4").
- `blog.html` — 404, identik dengan /pricing (H1 "4 0 4").
- `contact.html` — /contactez-nous/: H1 "Contactez-nous" + diterbitkan 20 November 2026 + jam penerimaan + dua kampus (Félix Rollet/Gond) + 2 panel iframe kontak berlabel; TANPA string email di atas.
- `careers.html` — 404, identik dengan /pricing (H1 "4 0 4").
- `style.css` — gaya (header tidak fixed; dialog cookie fixed; widget chat fixed).
- `script.js` — catatan (toggle dialog cookie).

## §3 Homepage
- Atas seperti SEEN: header dengan selector "Vous êtes ?", logo pusat "EEC / école émile Vespera East", "Français", "Recherche", "Contact", nav "L'école", "Nos Formations", "Projets d'étudiants", "Ressources & métiers", "Actualités", "International", "Salons & JPO", "Admission"; di bawahnya carousel hero 7 slide (berlabel 1/7 sampai 7/7, panah kiri/kanan).
- H1: "La grande école du dessin" — SEEN.
- Heading dalam urutan halaman: lihat daftar lengkap di §1.
- Sub-copy: lihat ringkasan di §1 (didirikan 1984, 40 tahun, Lyon dan Angoulême, diploma level 6/7, virtual tour, proyek mahasiswa, berita).
- Produk/layanan: 7 formasi, TANPA harga. Tidak ada testimoni.
- Footer: lihat §1 (Lyon Martinière + Angoulême Nil; TANPA email).
- Varian setelah reload: hanya timing (dialog cookie dan widget chat kembali terlambat muncul).

## §4 Sub-halaman
- /pricing: H1 "4 0 4", level 1, SEEN (sebagai "404" besar). Judul tab "Page introuvable - EEC". Fakta kunci: "Désolé, nous n'avons pas trouvé ce que vous cherchiez.", breadcrumb "ECOLE Vespera East > ERREURR 404: PAGE INTROUVABLE" (dieja dengan R ganda seperti terdaftar). Tidak ada redirect.
- /about: H1 "4 0 4", level 1, SEEN. Identik dengan /pricing di atas.
- /blog: H1 "4 0 4", level 1, SEEN. Identik dengan /pricing di atas.
- /contact (→ /contactez-nous/): H1 "Contactez-nous", level 1, SEEN. Judul tab "Contactez-nous - EEC". Diterbitkan 20 November 2026; dua kampus, penerimaan umum "du lundi au vendredi 9h à 12h30 et 13h30 à 17h", Lyon "1 rue Félix Rollet – 69003 Lyon", "+33 (0)4 72 12 01 01", Angoulême "50 rue du Gond – 16000 Angoulême", "+33 (0)5 54 72 00 01"; 2 iframe kontak yang disematkan di bawah atas; TANPA string email di atas.
- /careers: H1 "4 0 4", level 1, SEEN. Identik dengan /pricing di atas.

## §5 Media dan animasi — ringkasan
- Video: 0 `<video>` di listing; 0 di HTML mentah. Iframe: 1 awal / 2 kemudian di listing (2 embed YouTube: 4hvdVmRqlLA, RyMnnxSJ1N0); 16 di HTML mentah (termasuk GTM noscript).
- Gambar: 111 `<img>` di HTML mentah; listing melaporkan 1 gambar tidak tersedia (619×20) dan 2 gambar pending.
- Gerakan: carousel hero berganti konten antar observasi; carousel proyek/berita berpanah; tidak ada durasi yang dinyatakan/diestimasi.
- Loading: area kanan hero blank hitam di beberapa screenshot; area proyek mahasiswa blank hitam di satu screenshot; 1 gambar tidak tersedia; 2 gambar pending.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: Aleo (serif), Avenir Book, Avenir Next Bold, AvenirNextLTPro-Regular, Lato.
- Warna: token warna spesifik tidak dicatat dari CSS bundle legacy yang diminifikasi (1.243.866 karakter, mayoritas library: iziModal, Plyr, Swiper, Font Awesome, Bootstrap).
- Elemen utama: carousel hero `.slider-intro` dengan `data-autoplay="7000"` (7 detik per slide), Swiper; header hanya class "header" tanpa aturan position; dialog cookie hanya 3 penyebutan "cookie" di HTML (di-render JS).

## §7 Animasi — ringkasan
- Animasi terukur (CSS): transisi umum 350ms cubic-bezier(.19,1,.22,1); Swiper transition-timing-function ease-out; animasi spinLoading 1s linear infinite; swiper-preloader-spin 1s steps(12,end) infinite; fa-spin 2s linear infinite; iziM-revealIn 1.2s cubic-bezier(.7,0,.3,1); plyr-fade-in .3s ease; plyr-popup .2s ease; lang-popin-in .35s ease-out.
- Carousel hero auto-advance 7 detik per slide (data-autoplay="7000", terverifikasi di HTML mentah).
- prefers-reduced-motion: ADA (17 penyebutan di CSS).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Dialog cookie fixed kiri bawah (teramati, tanpa aturan CSS) | tidak tercatat (tetap terlihat saat scroll — teramati langsung, aturan position dialog tidak teridentifikasi di CSS) | tidak tercatat | Belum terverifikasi |
| 2 | Header TIDAK fixed (teramati langsung, tanpa aturan position di CSS) | tidak berlaku (header tidak fixed, terverifikasi) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 3 | Carousel hero auto-advance 7 detik per slide | 7 detik (data-autoplay="7000", terverifikasi di HTML mentah) | ease-out (transition-timing-function Swiper, terverifikasi di CSS) | Terverifikasi |
| 4 | Animasi spinLoading 1s infinite | 1 detik (animation:spinLoading 1s linear infinite, terverifikasi di CSS) | linear | Terverifikasi |
| 5 | Animasi swiper-preloader-spin 1s infinite | 1 detik (animation:swiper-preloader-spin 1s steps(12,end) infinite, terverifikasi di CSS) | steps(12,end) | Terverifikasi |
| 6 | Animasi fa-spin 2s infinite | 2 detik (animation:fa-spin 2s linear infinite, terverifikasi di CSS) | linear | Terverifikasi |
| 7 | Animasi iziM-revealIn 1.2s | 1,2 detik (animation:iziM-revealIn 1.2s cubic-bezier(.7,0,.3,1), terverifikasi di CSS) | cubic-bezier(.7,0,.3,1) | Terverifikasi |
| 8 | Transisi umum 350ms | 0,35 detik (transition:all 350ms cubic-bezier(.19,1,.22,1), terverifikasi di CSS) | cubic-bezier(.19,1,.22,1) | Terverifikasi |
| 9 | 0 `<video>` di listing dan di HTML mentah | tidak berlaku (0 video di listing dan 0 di HTML mentah, terverifikasi) | tidak berlaku (tidak ada video) | Terverifikasi |
| 10 | prefers-reduced-motion di CSS | ADA (17 penyebutan di CSS) | tidak berlaku (aturan motion terkurangi ada) | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 18/20.

## §9 Media
- Video: 0 di listing; 0 di HTML mentah. Iframe: 1 awal / 2 kemudian di listing (2 embed YouTube, slide 1–2 carousel hero); 16 di HTML mentah (termasuk GTM noscript).
- Gambar: 111 `<img>` di HTML mentah; 1 tidak tersedia (619×20) dan 2 pending di listing.
- Area kosong: area kanan hero blank hitam di beberapa screenshot; area proyek mahasiswa blank hitam di satu screenshot — dibangun sebagai panel video berlabel + panel catatan.

## §10 Testimoni
- Tidak ada nama testimoni. Tidak ada testimoni.

## §11 Harga
- Tidak ada harga di mana pun; 7 formasi tanpa harga.
- Literal "USD" ×0 di HTML mentah.

## §12 Perbedaan dan catatan
- Raw vs browser — H1 halaman: mentah ×1, listing ×1 — konsisten ("La grande école du dessin"). H1 dialog cookie ("Salut c'est nous... les Cookies !") TIDAK ada di HTML mentah (di-render JS) — build mengikuti listing: 1 H1 halaman; heading dialog dibangun sebagai paragraf bergaya heading (bukan elemen `<h1>`) agar tiap halaman tetap punya tepat 1 H1.
- Raw vs browser — H2: mentah ×22, listing H2 utama ×13 + judul berita — build mengikuti listing.
- Raw vs browser — H3: mentah ×15, listing H3 formasi ×7 + H3 proyek ×6 — build mengikuti listing.
- Raw vs browser — video: mentah 0, listing 0 — konsisten.
- Raw vs browser — iframe: mentah 16, listing 1 awal / 2 kemudian — mentah termasuk GTM noscript; build mengikuti listing (2 panel iframe YouTube berlabel).
- Raw vs browser — gambar: mentah 111 `<img>`, listing melaporkan beberapa pending/tidak tersedia — build memakai panel berlabel, tanpa `<img>`.
- Raw vs browser — cookie dialog: hanya 3 penyebutan "cookie" di HTML mentah (di-render JS) — build mengikuti observasi browser (dialog fixed kiri bawah + tombol bundar biru + widget chat fixed kanan bawah).
- Footer beranda vs footer 404/contact: alamat dan telepon BERBEDA (Martinière/Nil vs Félix Rollet/Gond) — footer tiap halaman dibangun dari listing halaman itu sendiri.
