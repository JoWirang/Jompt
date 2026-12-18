# Spesifikasi — Northbound East (batch 247, #1232)

Situs: https://northboundeast.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://northboundeast.example — judul "Northbound East | Montres Fabriquées en France". Redirect ke www saja untuk keenam halaman.
- Panel pemblokir: TIDAK ada banner cookie, modal, pop-up, sign-in wall, atau bot check yang SEEN. Satu pengecualian adalah prompt kecil kiri bawah yang hanya terlihat saat footer tercapai sebelum reload — teks "Passer en US dollar" (dibangun deskriptif per aturan mata uang; literal situs dicatat di §12) dan "Rester en EUR", dengan copy yang diringkas: situs mendeteksi lokasi AS dan menawarkan beralih mata uang. Ia tidak memblokir scrolling, tidak menutupi konten utama, dan tidak ditutup; ia tidak ada di listing halaman setelah Home dan setelah reload.
- Yang tetap menempel saat scrolling: header atas (logo "Northbound East", navigasi "Accueil", "Signature", "Collection", "Savoir-Faire", "Journal", "Newsletter", ikon search/akun/tas dan "EUR") tetap terlihat di setiap tampilan scroll. Navigasi seksi vertikal sempit di tepi kanan ("Accueil", "Signature", "Collection", "Savoir-Faire", "Journal", "Newsletter", dengan indikator titik) juga tetap fixed, dengan seksi yang disorot berubah mengikuti pergerakan halaman.
- Scrolling dalam langkah ~0,7 layar bekerja mulus dari atas ke footer, tanpa seksi kosong atau macet. Home bekerja: satu tekanan kembali ke atas, menampilkan hero, header dan H1 yang sama seperti saat pertama dimuat. Reload bekerja: halaman dimuat ulang di atas dengan URL akhir, judul tab, header, hero dan H1 yang sama; satu-satunya varian setelah reload adalah prompt mata uang di atas tidak lagi ada.
- H1: "DÉCOUVREZ L'EXCELLENCE HORLOGÈRE FRANÇAISE" — SEEN.
- Sub-copy, DIRINGKAS: copy hero menampilkan Northbound East sebagai pembuat jam Prancis, dengan baris singkat tentang boîtier berpater dan gerakan otomatis Swiss, dan baris tentang dibuat di Prancis. Seksi signature memperkenalkan jam signature. Seksi koleksi memperkenalkan koleksi buatan Prancis dan mengajak pengunjung menjelajahinya. Seksi identitas merangkum savoir-faire Prancis dan kerja dengan mitra lokal, dan menyebut komitmennya. Seksi journal memperkenalkan artikel tentang perawatan dan pembuatan jam. Seksi newsletter mengajak pengunjung tetap terinformasi.
- Heading dalam urutan halaman (SEEN vs listing-only): H1 "DÉCOUVREZ L'EXCELLENCE HORLOGÈRE FRANÇAISE" — SEEN; H2 "NOS MONTRES SIGNATURE" — SEEN; H2 "NOTRE COLLECTION FRANÇAISE" — SEEN; H2 "NOTRE IDENTITÉ" — SEEN; H3 "NOS SAVOIR-FAIRE" — SEEN (label kecil di atas "NOTRE IDENTITÉ"); H2 "DÉCOUVRIR NOS ENGAGEMENTS" — listing-only (kata yang sama terlihat sebagai label tombol di seksi identitas, tidak terkonfirmasi visual sebagai heading); H2 "LE JOURNAL" — SEEN; H3 "ENTRETENIR SA MONTRE Northbound East" — SEEN; H3 "LE BOÎTIER DES MONTRES Northbound East : UNE INNOVATION BREVETÉE" — listing-only; H3 "À LA DÉCOUVERTE DE L’USINE VALCOURT" — listing-only; H3 "TOUT SAVOIR SUR L'ÉTANCHÉITÉ D'UNE MONTRE" — listing-only; H2 "RESTEZ INFORMÉ" — SEEN; H2 "SUIVEZ-NOUS" — SEEN (footer, kecil); H2 "Contact" — SEEN (kolom footer, kecil).
- Produk/layanan unggulan, nama dan harga persis. Hanya produk yang terlihat tanpa mengklik yang dicantumkan; carousel signature memiliki lima posisi, jadi item lain mungkin ada yang tidak terlihat.
  Hero: "Montre N°3 - 37mm" — "2800,00 €".
  Signature, terlihat: "Montre N°3 Vauz - Noir Poli" — "2800,00 €"; "Montre N°3 Vauz - Radial - Noir Intégral" — "2800,00 €"; "Montre N°3 Vauz - Noir Mat" — "2800,00 €". Masing-masing ditampilkan dengan tombol "Acquérir".
  Koleksi Prancis, terlihat: "Montre N°3 Vauz - Or Rose & Noir" — "2700,00 €" (angka "2" di depan sebagian terpotong di satu screenshot, tetapi "2700,00 €" lengkap ada di listing halaman); "Montre n°3-100 Or Rose & Champagne" — "2700,00 €"; "Montre N°3 - 37mm" — "2800,00 €".
- Testimoni: tidak ada yang terlihat. Tidak ada nama testimoni yang diamati di beranda, dan tidak ada teks testimoni yang dikutip.
- Detail kontak footer, string persis: "12 rue des Tilleuls, 25000 Valfort, France"; "+33 0.00.00.00.00"; "hello@northboundeast.example"; "Lun - Ven : 9h - 18h". Footer juga menampilkan "© 2026 Northbound East". Kolom footer di listing berjudul "Contact", "Suivez-Nous", "Liens Utiles", "Nos Collections", "Boutique" dan "Légal", dengan field newsletter berlabel "Votre e-mail" dan tombol "S'inscrire".
- Jumlah video dan iframe dari listing halaman: 0 video dan 0 iframe di beranda. Tidak ada video atau iframe yang terdaftar di atas sub-halaman juga.
- Gerakan/animasi yang diamati, TANPA menebak durasi: tidak ada video autoplay dan tidak ada animasi bergerak yang jelas tertangkap di screenshot diam. Satu-satunya observasi terkait gerakan adalah scrolling yang mulus, indikator seksi tepi kanan yang bergerak saat halaman di-scroll, dan gambar produk yang dimuat. Tidak ada autoplay carousel yang diamati.
- Kegagalan pemuatan / area kosong: tidak ada yang terkonfirmasi di beranda. Setiap tampilan beranda melaporkan gambar HTML yang diperiksa sebagai decoded, dengan 0 pending dan 0 tidak tersedia saat sampling. Tidak ada seksi kosong yang terlihat.

## §2 Struktur halaman
- `index.html` — beranda (header putih sticky + nav seksi vertikal fixed + hero + NOS MONTRES SIGNATURE + NOTRE COLLECTION FRANÇAISE + NOTRE IDENTITÉ + LE JOURNAL + RESTEZ INFORMÉ + footer + prompt mata uang).
- `pricing.html` — halaman 404 (H2 "ERROR: PAGE NOT FOUND", H1 "404", "This page isn’t available.", "Go to Homepage").
- `about.html` — halaman 404 yang sama (H2 "ERROR: PAGE NOT FOUND", H1 "404").
- `blog.html` — H1 "Plongez dans l'univers Northbound East" + filter "All Posts" + 4 kartu journal.
- `contact.html` — DUA H1 ("NOUS CONTACTER" + "Formulaire de contact") + formulir kontak + tautan "WhatsApp" + area peta.
- `careers.html` — halaman 404 yang sama (H2 "ERROR: PAGE NOT FOUND", H1 "404").
- `style.css` — gaya (header putih sticky; nav seksi vertikal fixed; kartu produk).
- `script.js` — catatan.

## §3 Homepage
- Atas seperti SEEN: header putih fixed dengan wordmark "Northbound East" di kiri, enam item navigasi di atas, dan ikon search, akun dan tas plus "EUR" di kanan. Di bawahnya gambar hero besar jam hitam di pergelangan tangan dengan latar terang, H1 di kiri dan, di kiri bawah, kartu produk "Montre N°3 - 37mm" seharga "2800,00 €" dengan tombol "Acquérir".
- H1: "DÉCOUVREZ L'EXCELLENCE HORLOGÈRE FRANÇAISE" — SEEN.
- Ringkasan: pembuat jam Prancis (lihat §1).
- Heading dalam urutan halaman: lihat daftar lengkap di §1.
- Produk/layanan: lihat daftar lengkap di §1.
- Footer: "12 rue des Tilleuls, 25000 Valfort, France"; "+33 0.00.00.00.00"; "hello@northboundeast.example"; "Lun - Ven : 9h - 18h"; "© 2026 Northbound East"; kolom "Contact", "Suivez-Nous", "Liens Utiles", "Nos Collections", "Boutique", "Légal"; newsletter "Votre e-mail" + "S'inscrire".
- Varian setelah reload: prompt mata uang tidak lagi ada di listing atau terlihat; tidak ada perubahan konten, heading, harga, atau layout lain yang diamati.

## §4 Sub-halaman
- /pricing: tidak ada halaman pricing di alamat ini. Bagian atas menampilkan halaman 404 situs: H2 "ERROR: PAGE NOT FOUND", H1 "404", baris "This page isn’t available." dan tombol "Go to Homepage" (tidak diklik). Tidak ada harga, paket, atau fakta pricing yang terlihat.
- /about: tidak ada halaman about di alamat ini. Bagian atas adalah halaman 404 yang sama: H2 "ERROR: PAGE NOT FOUND", H1 "404", "This page isn’t available." dan "Go to Homepage" (tidak diklik).
- /blog: ada. H1 "Plongez dans l'univers Northbound East". Bagian atas menampilkan filter "All Posts" dan grid kartu journal. Kartu baris pertama yang terlihat termasuk "ENTRETENIR SA MONTRE Northbound East" ("Nov 13, 2025", "3 min read"), "LE BOÎTIER DES MONTRES Northbound East : UNE INNOVATION BREVETÉE" ("Oct 31, 2025", "3 min read"), "À LA DÉCOUVERTE DE L’USINE VALCOURT" ("Oct 24, 2025", "4 min read") dan "TOUT SAVOIR SUR L'ÉTANCHÉITÉ D'UNE MONTRE" ("Oct 15, 2025", "4 min read"). Saat capture, 8 gambar blog dilaporkan masih loading/pending, dan gambar kartu keempat tampak buram; ini tidak terkonfirmasi sebagai kegagalan.
- /contact: ada. H1 "NOUS CONTACTER" (H1 kedua, "Formulaire de contact", juga muncul di listing halaman). Bagian atas menampilkan formulir kontak dengan field "Prénom", "Nom", "Email", "Téléphone", pemilih alasan dan field pesan, dan tombol "Envoyer" (tidak digunakan). Tautan "WhatsApp" dan area peta juga terdaftar. Detail kontak footer ada di listing halaman tetapi di bawah tampilan atas.
- /careers: tidak ada halaman careers di alamat ini. Bagian atas adalah halaman 404 yang sama: H2 "ERROR: PAGE NOT FOUND", H1 "404", "This page isn’t available." dan "Go to Homepage" (tidak diklik).

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar: 44 `<img>` di HTML mentah.
- Gerakan: tidak ada video autoplay dan tidak ada animasi bergerak yang jelas tertangkap di screenshot diam; scrolling mulus, indikator seksi tepi kanan bergerak saat scroll, gambar produk dimuat. Tidak ada durasi yang dinyatakan.
- Loading: tidak ada yang terkonfirmasi di beranda; gambar decoded, 0 pending dan 0 tidak tersedia saat sampling. Di /blog, 8 gambar masih pending saat capture dan gambar kartu keempat buram — tidak terkonfirmasi sebagai kegagalan.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "Geometric Sans" (sans) + "Book Serif" (serif) + "Humanist Sans" (sans) + "Neo Grotesk Light" + "Neutral Sans".
- Warna token: putih #fff (header); hitam #000; latar terang hero.
- Elemen utama: `#SITE_HEADER { position:sticky !important; top:var(--ads-height) }` (CSS inline); header putih fixed teramati di browser.

## §7 Animasi — ringkasan
- Animasi terukur (CSS): fadeIn .1s ease-in-out; bounce-in .5s ease (StatesButton); spinner rotate 2s linear infinite / dash 1.5s ease-in-out infinite; ThreeDotsLoader pulse 2s ease-in-out infinite; swiper-preloader-spin 1s linear infinite; xDDB8S 1s ease-in-out infinite; xxdw6w 2s infinite; motion-fadeIn 1200ms cubic-bezier(0.445, 0.05, 0.55, 0.95) (CSS inline, di balik @northboundeast prefers-reduced-motion: no-preference). Keyframes: 22 (AgCb8e, DotNavigation change-dot-opacity/move-back/move-forward, EN90Pa, JVoWJX, JqqXMV, M5aq50, SkeletonLine slide, Spinner dash/rotate, StatesButton bounce-in, ThreeDotsLoader pulse, V58EsK, X_2DtA, bJjipN, wNW36F, xDDB8S, xxdw6w).
- Transisi: all .2s/.3s/.4s ease; opacity .25s ease; color .2s ease-in-out; filter .4s ease; box-shadow .1s linear.
- Easing tersering: ease ×121; ease-in-out ×24; linear ×21; ease-in ×19; cubic-bezier(.3,.13,.12,1) ×16.
- prefers-reduced-motion: ADA (2 penyebutan di CSS inline — @northboundeast (prefers-reduced-motion:reduce) menonaktifkan animasi view-transition; @northboundeast (prefers-reduced-motion: no-preference) mengaktifkan motion-fadeIn 1200ms).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header sticky (#SITE_HEADER) | tidak berlaku (position:sticky !important, terverifikasi di CSS inline; header fixed teramati di browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Navigasi seksi vertikal fixed tepi kanan | tidak tercatat (fixed teramati di browser, tidak ada aturan position di CSS yang diambil) | tidak tercatat | Belum terverifikasi |
| 3 | Transisi umum all .2s/.3s/.4s ease | 0,2–0,4 detik (transition:all .2s/.3s/.4s ease, terverifikasi di CSS) | ease | Terverifikasi |
| 4 | Animasi fadeIn .1s ease-in-out | 0,1 detik (animation:fadeIn .1s ease-in-out, terverifikasi di CSS) | ease-in-out | Terverifikasi |
| 5 | Animasi bounce-in .5s ease | 0,5 detik (animation:bounce-in .5s ease, terverifikasi di CSS) | ease | Terverifikasi |
| 6 | Spinner rotate 2s / dash 1,5s infinite | 2 detik (rotate) / 1,5 detik (dash) (animation:Spinner rotate 2s linear infinite, dash 1.5s ease-in-out infinite, terverifikasi di CSS) | linear / ease-in-out | Terverifikasi |
| 7 | Animasi motion-fadeIn 1200ms | 1,2 detik (animation:motion-fadeIn 1200ms, terverifikasi di CSS inline) | cubic-bezier(0.445, 0.05, 0.55, 0.95) | Terverifikasi |
| 8 | 0 `<video>` di listing dan di HTML mentah | tidak berlaku (0 video di listing dan 0 di HTML mentah, terverifikasi) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | 0 `<iframe>` di listing | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion di CSS | ADA (2 penyebutan di CSS inline — reduce menonaktifkan animasi view-transition) | tidak berlaku (aturan motion terkurangi, bukan easing) | Terverifikasi |

§8A counts: V=8, B=2, X=0. Filled: 16/20.

## §9 Media
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar: 44 `<img>` di HTML mentah.
- Area kosong: tidak ada yang terkonfirmasi di beranda; di /blog 8 gambar pending saat capture.

## §10 Testimoni
- Tidak ada — tidak ada seksi testimoni atau nama testimoni yang SEEN di beranda.

## §11 Harga
- Harga produk (EUR, seperti ditampilkan): hero "Montre N°3 - 37mm" — "2800,00 €"; signature "Montre N°3 Vauz - Noir Poli" / "Radial - Noir Intégral" / "Noir Mat" — masing-masing "2800,00 €"; koleksi "Montre N°3 Vauz - Or Rose & Noir" — "2700,00 €", "Montre n°3-100 Or Rose & Champagne" — "2700,00 €", "Montre N°3 - 37mm" — "2800,00 €".
- Prompt mata uang: teks situs "Passer en USD" dibangun deskriptif sebagai "Passer en US dollar" (literal "USD" tidak pernah dibangun); literal dicatat di §12.
- Tidak ada literal "USD" di HTML mentah (0 penyebutan).

## §12 Perbedaan dan catatan
- Raw vs browser — H1: mentah ×1 "DÉCOUVREZ L'ÉLÉGANCE SIMPLE D'UNE MONTRE FRANÇAISE", listing ×1 "DÉCOUVREZ L'EXCELLENCE HORLOGÈRE FRANÇAISE" — TEKS BERBEDA; build mengikuti H1 yang SEEN di browser.
- Raw vs browser — video: mentah 0, listing 0 — sama.
- Raw vs browser — iframe: mentah 0, listing 0 — sama.
- Prompt mata uang: literal situs adalah "Passer en USD" / "Rester en EUR" — "USD" dibangun deskriptif sebagai "US dollar" per aturan mata uang; prompt hanya terlihat sebelum reload.
- Carousel signature memiliki lima posisi; hanya tiga produk yang terlihat selama observasi.
- /pricing, /about dan /careers adalah halaman 404 situs (bukan konten pricing/about/careers).
- Semua halaman redirect ke versi www (https://northboundeast.example).
