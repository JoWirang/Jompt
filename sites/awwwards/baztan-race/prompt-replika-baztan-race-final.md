# PROMPT FINAL — REPLIKA Velora House

Bangun ulang website Velora House (https://velorahouse.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Marquee, timer, dan carousel diganti animasi CSS/JS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Velora House

- URL: https://velorahouse.example
- Jenis situs: company profile / landing page — event balap sepeda (cyclosportive)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Velora House
- URL: https://velorahouse.example
- Jenis situs: company profile / landing page — event balap sepeda (cyclosportive)
- Tanggal observasi: 26 Nov 2026 ~21:29–21:40 +03; homepage di-reload sekali, di-scroll dari atas ke bawah section demi section; banner cookie dibiarkan utuh dan menutupi sudut kiri bawah di setiap tampilan — observasi visual live desktop oleh Agot sendiri via browser
- Judul halaman: "Velora House"

## §2. PETA SITUS

Homepage satu halaman panjang; /contact termuat (redirect ke /contact/ dengan trailing slash); /pricing, /about, /blog, /careers 404 dengan template yang sama.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat — satu halaman panjang |
| Pricing | /pricing | 404 (judul "Page non trouvée - Velora House", "404" lime besar, "cette page n'existe pas, ou a été déplacée !", tombol "Retour à l'accueil") |
| About | /about | 404 (template 404 yang sama) |
| Blog | /blog | 404 (template 404 yang sama) |
| Contact | /contact | Termuat (redirect ke /contact/ dengan trailing slash, judul "Velora House - Contact") |
| Careers | /careers | 404 (template 404 yang sama) |

- Tidak ada redirect yang terlihat di keempat path 404; /contact redirect ke /contact/ dengan trailing slash.
- Banner cookie dibiarkan utuh sepanjang observasi dan menutupi sudut kiri bawah di setiap tampilan.
- Bahasa situs Prancis di seluruhnya; pemilih bahasa tidak dibuka.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam | #111111 | Latar section intro/pengalaman, footer, teks |
| Off-white / krem | #F4EFE6 | Latar section "PRÉPAREZ VOTRE Velora House" dan kartu |
| Abu-abu beige | #D8D2C4 | Kartu engagement |
| Putih | #FFFFFF | Teks isi di atas hitam |
| Lime / chartreuse | #C6F135 | Heading, aksen, tombol, pita diagonal, garis rute, progress bar |

## §4. TIPOGRAFI

- Sans-serif condensed tebal, sebagian besar uppercase, ukuran display besar untuk heading, sans regular lebih kecil untuk teks isi.
- Heading display uppercase sangat besar dengan pengulangan watermark pucat dari heading yang sama di belakangnya.
- Nama font dan kode hex warna persis tidak terverifikasi — hex adalah perkiraan visual.

## §5. LAYOUT UMUM

- Hero lebar penuh, section hitam/krem bergantian, kartu balapan dua kolom, baris pengalaman bernomor dengan foto, carousel persiapan horizontal, kartu engagement tiga kolom, dan footer hitam.
- Header fixed di atas foto hero.
- Tidak ada video autoplay yang terkonfirmasi.

## §6. URUTAN SECTION PER HALAMAN

Homepage (dari atas ke bawah):
1. Header fixed di atas foto hero: logo tengah "Velora House" dengan figur Basajaun di atasnya; kiri tombol "Menu" (tiga titik, tidak dibuka); kanan ikon Strava, Instagram dan Facebook, pemilih bahasa "Français" dan tombol lime "Je m'inscris"; ada skip link "Passer au contenu" di teks halaman
2. Hero: foto full-bleed pesepeda di jalan; heading "Sur les traces du Basajaun"; banner "MERCI POUR CETTE 1ÈRE ÉDITION !"; tautan "Résultats 2026" dan "Photos"; kartu beige kiri bawah "Revivez la 1ère édition" / "Voir l'aftermovie" dengan tombol play lime (tidak diputar); motif rute vertikal "BAYONNE — PAMPELUNE" di sisi kanan; pita diagonal lime tebal memisahkan hero dari section berikutnya
3. Intro (latar hitam, heading lime, pola topografi/kontur samar, garis rute lime di kanan): "Une cyclosportive unique, exigeante et inoubliable, au cœur des cols et vallées légendaires du Pays basque."; paragraf diawali "Ligne de vie basque et chemin de pèlerinage vers Compostelle depuis des siècles, le chemin de Velora House relie Bayonne à Pampelune à travers cols, vallées et paysages grandioses. Terre du Basajaun, figure légendaire de la mythologie basque…" (ekor terpotong banner cookie / posisi scroll, tidak terbaca penuh); tautan "En Savoir Plus"
4. "CHOISIS TA COURSE" (heading diulang sebagai watermark besar): intro "Entre Bayonne et Pampelune, la Velora House relie deux territoires, deux cultures, une même passion du vélo. Un parcours exigeant au cœur du Pays basque, entre vallées verdoyantes, cols mythiques et villages authentiques."; dua kartu, keduanya bertanggal "13 septembre 2026": "Velora House real #1" — DISTANCE "190 km", DÉNIVELÉ + "3 125 d+", tautan "découvrir la course"; "Velora House ona #2" — DISTANCE "136 km", DÉNIVELÉ + "1 798 d+", tautan "découvrir la course"; kartu menampilkan foto pesepeda; "Velora House REAL #1" / "Velora House ONA #2" juga label gambar
5. "L'EXPÉRIENCE Velora House" (heading diulang sebagai marquee/watermark bergerak): intro "Une aventure où performance, liberté et convivialité s'entrelacent sur un territoire sauvage et authentique."; tiga item bernomor, masing-masing dengan foto dan grafik garis lime bertitik: "01 départ libre", "02 segments chronométrés", "03 convivialité"; timer besar (terlihat "0:00:00", lalu "0:04:12", lalu "0:15:13")
6. "PRÉPAREZ VOTRE Velora House" (latar krem/beige, watermark raksasa pucat "PREPAREZ"): carousel horizontal 5 item, "1 / 5" sampai "5 / 5" — "Transport", "Matériel", "Sécurité", "Hébergements", "FAQ" — dengan foto (pesepeda, close-up sepeda, pesepeda malam, seekor babi untuk Hébergements, sepeda bersandar di papan untuk FAQ), progress bar lime, tombol "Previous slide" (disabled di awal) dan "Next slide"; paragraf intro tidak terbaca penuh
7. "NOS ENGAGEMENTS" (heading sebagai watermark besar): subheading "S'engager pour le territoire, au-delà du sport."; intro "Une course respectueuse du territoire qui l'accueille et des personnes qui la font vivre. La Velora House s'engage pour un cyclisme durable, local et solidaire."; tiga kartu abu-abu-beige, masing-masing dengan ikon lingkaran lime dan teks "Plus d'informations à venir.": "Eau & Environnement", "Mobilités Douces", "Circuit Court & Solidarité"; tautan/tombol "En savoir plus"
8. Footer (hitam, watermark raksasa pucat "UN ÉVÈNEMENT AVIRON BAYONNAIS"): "RESTEZ INFORMÉ" dengan field email "Entrez votre email" (wajib) dan tombol "Je m'inscris"; kolom "Plan du site" dan "Liens utiles" (tautan sebagian besar tertutup banner cookie); "SUIVEZ-NOUS" dengan ikon Instagram, Strava dan Facebook; "NOS PARTENAIRES" — "Mak2com", "ONA Cosmehtik", tombol "Devenir partenaire", "Presse", "Télécharger Le Kit Presse"; lencana websitecarbon "Un site noté A", "Plus propre que 91% des autres sites", "Hébergé sur un serveur vert", "Respectueux du RGAA (accessibilité)"; "Un site fait pour durer, par mak2com"; lencana vertikal "w. Honors" di tepi kanan
9. Banner cookie kiri bawah (semua halaman): "Gestion des cookies", "Nous utilisons des cookies pour mesurer l'audience du site et améliorer votre expérience…", tombol "Continuer sans accepter", "Personnaliser", "Tout refuser", "Tout accepter" — tidak satu pun diklik
Halaman Contact (/contact/): hero "CONTACTEZ-NOUS" lime di atas foto pesepeda; form (hanya diamati, tidak diisi): "Besoin de plus d'infos ?", "Cochez la case correspondante ci-dessous", opsi radio "Contact" (terpilih), "Devenez partenaire", "Presse"; field "Nom *", "Prénom *", "E-mail *", "Message *" (placeholder "Nous vous écoutons..."), checkbox opt-in newsletter, widget "Cap" "Je suis un humain" / "Secured by Cap", tombol "Envoyer votre demande"; sisi kanan foto jalan/lembah dengan domba dan lencana lingkaran "Aviron Bayonnais"; footer sama seperti homepage.
Halaman 404 (keempat path): header/footer sama di atas foto pesepeda, "404" lime besar, teks "cette page n'existe pas, ou a été déplacée !" dan tombol "Retour à l'accueil".

## §7. PER SECTION

- Header: fixed, di atas foto hero; logo tengah "Velora House" dengan figur Basajaun di atasnya; kiri tombol "Menu" (tiga titik, tidak dibuka); kanan ikon Strava, Instagram dan Facebook, pemilih bahasa "Français" dan tombol lime "Je m'inscris". Ada skip link "Passer au contenu" di teks halaman.
- Hero: foto full-bleed pesepeda di jalan. Heading "Sur les traces du Basajaun", banner "MERCI POUR CETTE 1ÈRE ÉDITION !" dan tautan "Résultats 2026" dan "Photos". Kartu beige di kiri bawah bertuliskan "Revivez la 1ère édition" / "Voir l'aftermovie" dengan tombol play lime (tidak diputar). Motif rute vertikal "BAYONNE — PAMPELUNE" di sisi kanan. Pita diagonal lime tebal memisahkan hero dari section berikutnya.
- Intro (latar hitam, heading lime, pola topografi/kontur samar, garis rute lime di kanan): "Une cyclosportive unique, exigeante et inoubliable, au cœur des cols et vallées légendaires du Pays basque." Paragraf diawali "Ligne de vie basque et chemin de pèlerinage vers Compostelle depuis des siècles, le chemin de Velora House relie Bayonne à Pampelune à travers cols, vallées et paysages grandioses. Terre du Basajaun, figure légendaire de la mythologie basque…" (ekor terpotong banner cookie / posisi scroll, tidak terbaca penuh). Tautan "En Savoir Plus".
- "CHOISIS TA COURSE" (heading diulang sebagai watermark besar): intro "Entre Bayonne et Pampelune, la Velora House relie deux territoires, deux cultures, une même passion du vélo. Un parcours exigeant au cœur du Pays basque, entre vallées verdoyantes, cols mythiques et villages authentiques." Dua kartu, keduanya bertanggal "13 septembre 2026": "Velora House real #1" — DISTANCE "190 km", DÉNIVELÉ + "3 125 d+", tautan "découvrir la course"; "Velora House ona #2" — DISTANCE "136 km", DÉNIVELÉ + "1 798 d+", tautan "découvrir la course". Kartu menampilkan foto pesepeda; "Velora House REAL #1" / "Velora House ONA #2" juga label gambar.
- "L'EXPÉRIENCE Velora House" (heading diulang sebagai marquee/watermark bergerak): intro "Une aventure où performance, liberté et convivialité s'entrelacent sur un territoire sauvage et authentique." Tiga item bernomor, masing-masing dengan foto dan grafik garis lime bertitik: "01 départ libre" — "Un format pensé pour rouler à votre rythme. Vous disposez d'un créneau d'une heure pour vous élancer depuis Bayonne, sans bousculade, sans stress…"; "02 segments chronométrés" — "Ici, tout se joue dans les ascensions… seuls les cols sont chronométrés (4 sur le parcours Real, 2 sur le parcours Ona). Le reste du tracé est neutralisé…"; "03 convivialité" — "Plus qu'une course, une aventure collective… Ravitos, descentes neutralisées, ambiance de club et esprit Aviron Bayonnais…". Timer besar di section ini: "0:00:00" di teks halaman, "0:04:12" di satu screenshot dan "0:15:13" di screenshot berikutnya.
- "PRÉPAREZ VOTRE Velora House" (latar krem/beige, watermark raksasa pucat "PREPAREZ"): carousel horizontal 5 item, "1 / 5" sampai "5 / 5" — "Transport", "Matériel", "Sécurité", "Hébergements", "FAQ" — dengan foto (pesepeda, close-up sepeda, pesepeda malam, seekor babi untuk Hébergements, sepeda bersandar di papan untuk FAQ), progress bar lime, tombol "Previous slide" (disabled di awal) dan "Next slide". Paragraf intro tidak terbaca penuh.
- "NOS ENGAGEMENTS" (heading sebagai watermark besar): subheading "S'engager pour le territoire, au-delà du sport." Intro "Une course respectueuse du territoire qui l'accueille et des personnes qui la font vivre. La Velora House s'engage pour un cyclisme durable, local et solidaire." Tiga kartu abu-abu-beige, masing-masing dengan ikon lingkaran lime dan teks "Plus d'informations à venir.": "Eau & Environnement", "Mobilités Douces", "Circuit Court & Solidarité". Tautan/tombol "En savoir plus".
- Footer (hitam, watermark raksasa pucat "UN ÉVÈNEMENT AVIRON BAYONNAIS"): "RESTEZ INFORMÉ" dengan field email "Entrez votre email" (wajib) dan tombol "Je m'inscris"; kolom "Plan du site" dan "Liens utiles" (tautan sebagian besar tertutup banner cookie); "SUIVEZ-NOUS" dengan ikon Instagram, Strava dan Facebook; "NOS PARTENAIRES" — "Mak2com", "ONA Cosmehtik", tombol "Devenir partenaire", "Presse", "Télécharger Le Kit Presse"; lencana websitecarbon "Un site noté A", "Plus propre que 91% des autres sites", "Hébergé sur un serveur vert", "Respectueux du RGAA (accessibilité)"; "Un site fait pour durer, par mak2com". Lencana vertikal "w. Honors" di tepi kanan.
- Banner cookie (kiri bawah, semua halaman): "Gestion des cookies", "Nous utilisons des cookies pour mesurer l'audience du site et améliorer votre expérience…", tombol "Continuer sans accepter", "Personnaliser", "Tout refuser", "Tout accepter" — tidak satu pun diklik.
- Halaman Contact (/contact/): hero "CONTACTEZ-NOUS" lime di atas foto pesepeda. Form (hanya diamati, tidak diisi): "Besoin de plus d'infos ?", "Cochez la case correspondante ci-dessous", opsi radio "Contact" (terpilih), "Devenez partenaire", "Presse"; field "Nom *", "Prénom *", "E-mail *", "Message *" (placeholder "Nous vous écoutons..."), checkbox opt-in newsletter, widget "Cap" "Je suis un humain" / "Secured by Cap", dan tombol "Envoyer votre demande". Sisi kanan: foto jalan/lembah dengan domba dan lencana lingkaran "Aviron Bayonnais". Footer sama seperti homepage.
- Halaman 404: header/footer sama di atas foto pesepeda, "404" lime besar, teks "cette page n'existe pas, ou a été déplacée !" dan tombol "Retour à l'accueil".
- Harga/uang: TIDAK ada yang teramati di mana pun. Tidak ada "€", harga, tarif atau angka pembayaran yang muncul di teks homepage, halaman kontak, atau halaman 404. Tombol "Je m'inscris" di header/footer tidak diklik, jadi tidak ada alur pendaftaran atau harga yang terlihat.

## §8. KOMPONEN & INTERAKSI

- Timer di section pengalaman yang berubah antar tampilan ("0:00:00", lalu "0:04:12", lalu "0:15:13") — durasi tidak ditiming.
- Heading "L'EXPÉRIENCE Velora House" berulang sebagai marquee/watermark bergerak.
- Carousel persiapan dengan kontrol Previous/Next yang berfungsi dan progress bar lime (tidak dimajukan, jadi gerakan slide tidak terverifikasi).
- Gambar termuat progresif — foto carousel dan area gambar pengalaman mula-mula menampilkan placeholder loading kosong/bertitik (cincin titik-titik) lalu muncul.
- Reveal section saat scroll masuk viewport.
- Banner cookie dengan empat tombol ("Continuer sans accepter", "Personnaliser", "Tout refuser", "Tout accepter") — tidak satu pun diklik saat observasi.
- Tidak ada loader yang terlihat saat load awal maupun reload — homepage langsung muncul.
- Tidak ada video autoplay yang terkonfirmasi: hero adalah foto pesepeda statis dan thumbnail aftermovie tidak diputar.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Timer section pengalaman berubah antar tampilan | Page load | Timer besar terlihat "0:00:00", lalu "0:04:12", lalu "0:15:13" antar tampilan — di replika diganti timer JS yang berjalan | tidak tercatat | V |
| 2 | Heading "L'EXPÉRIENCE Velora House" marquee/watermark bergerak | Page load | Heading "L'EXPÉRIENCE Velora House" berulang sebagai marquee/watermark bergerak — di replika diganti marquee CSS | tidak tercatat | V |
| 3 | Kontrol Previous/Next carousel persiapan berfungsi + progress bar lime | Klik | Carousel persiapan punya kontrol Previous/Next yang berfungsi dan progress bar lime — di replika diganti tombol Previous/Next + progress bar | tidak tercatat | V |
| 4 | Gambar termuat progresif (placeholder bertitik lalu muncul) | Page load | Foto carousel dan area gambar pengalaman mula-mula menampilkan placeholder loading kosong/bertitik (cincin titik-titik) lalu muncul — di replika diganti panel berlabel | 1s linear infinite (swiper-preloader-spin, .swiper-lazy-preloader) | V |
| 5 | Reveal section saat scroll masuk viewport | Scroll | Section muncul (reveal) saat scroll masuk viewport | tidak tercatat | V |
| 6 | Isi menu | Klik | Isi menu tidak dibuka/diuji | 0.95s cubic-bezier(0.16,1,0.3,1) (clip-path panel menu) + opacity 0.7s cubic-bezier(.16,1,.3,1) (overlay) | B |
| 7 | Pemilih bahasa dan bahasa lain | Klik | Pemilih bahasa "Français" tidak dibuka; bahasa lain tidak terverifikasi | tidak tercatat | B |
| 8 | Tautan media sosial | Klik | Tautan media sosial (Strava, Instagram, Facebook) tidak diklik/diuji | tidak tercatat | B |
| 9 | "Résultats 2026", "Photos", "Voir l'aftermovie" | Klik | "Résultats 2026", "Photos", "Voir l'aftermovie" tidak diklik; aftermovie tidak diputar | 2.4s cubic-bezier(.16,1,.3,1) infinite (hero-play-pulse, .hero-play::before) | B |
| 10 | Alur "Je m'inscris" / pendaftaran dan harga di baliknya | Klik | Tombol "Je m'inscris" tidak diklik, jadi tidak ada alur pendaftaran atau harga yang terlihat | tidak tercatat | B |
| 11 | Tautan "découvrir la course" | Klik | Tautan "découvrir la course" tidak diklik/diuji | tidak tercatat | B |
| 12 | "En Savoir Plus" | Klik | Tautan "En Savoir Plus" tidak diklik/diuji | tidak tercatat | B |
| 13 | Paragraf intro "PRÉPAREZ VOTRE Velora House" secara penuh | Scroll | Paragraf intro "PRÉPAREZ VOTRE Velora House" tidak terbaca penuh | tidak tercatat | B |
| 14 | Ekor paragraf intro dan tautan footer "Plan du site" | Scroll | Ekor paragraf intro ("…En 2026,") dan tautan footer "Plan du site" tertutup banner cookie yang tidak ditutup — fragmen seperti "…FILS GPX" terlihat tapi tidak terbaca | tidak tercatat | B |
| 15 | Catatan privasi form kontak dan perilaku pengiriman | Klik | Catatan privasi form kontak secara penuh dan perilaku pengirimannya tidak terverifikasi; form tidak diisi/dikirim | 0.7s linear infinite (newsletter-loader-spin, spinner form) | B |
| 16 | Tautan "En savoir plus", "Devenir partenaire", "Presse", "Télécharger Le Kit Presse", "Politique de confidentialité", "Mentions Légales" | Klik | Tautan-tautan tersebut tidak diklik/diuji | tidak tercatat | B |
| 17 | Nama font dan kode hex warna persis | Page load | Nama font dan kode hex warna persis tidak terverifikasi | tidak tercatat | B |
| 18 | Tombol "Retour à l'accueil" di halaman 404 | Klik | Tombol "Retour à l'accueil" di halaman 404 tidak diklik | tidak tercatat | B |
| 19 | Efek hover | Hover | Efek hover tidak diuji | 0.3s ease (color/all, tautan & tombol) | B |
| 20 | Durasi animasi | Page load | Durasi animasi tidak ditiming | tidak tercatat | B |
| 21 | Loader | Page load | TIDAK ADA loader yang terlihat saat load awal maupun reload | tidak tercatat | X |
| 22 | Video autoplay | Page load | TIDAK ADA video autoplay yang terkonfirmasi; hero adalah foto statis dan thumbnail aftermovie tidak diputar | tidak tercatat | X |
| 23 | Carousel maju otomatis | Page load | TIDAK ADA carousel yang maju otomatis yang terverifikasi (carousel persiapan tidak dimajukan) | tidak tercatat | X |

Documented: 5 movement(s). Not observed: 18 movement(s).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Diukur 27 Nov 2026 dari file mentah situs (curl, tanpa bypass).

- **Sumber:** https://velorahouse.example — homepage 229.334 byte (HTTP 200) — CSS 7 file, total 123.217 karakter: `tailwindcss/output.css` (63.796), `custom.css` (24.430), `swiper-bundle.min.css` (18.209), `m2ccb.min.css` (10.685), `m2c-labels.css` (3.673), WPML `style.min.css` (2.130), theme `style.css` (294) — 12 blok `<style>` inline (16.626 karakter) — 0 tag `<video>` di HTML mentah.
- **Font:** Lexend Deca, Preon, Outfit Bold/Light, Poppins Bold, Montserrat; woff2: LexendDeca-VariableFont_wght.woff2, Preon.woff2.
- **Warna token:** lime #DDF240 (16×) / #dcf241 / #c7ff00, #1d1d1b, #fff, #000, #f4f2e9.
- **Elemen utama:** intro hero `bz-hero-*`; `.bz-loader` (loader); `#menu-overlay` + panel menu; `.hero-play::before` (tombol play aftermovie); spinner form newsletter; `.swiper-lazy-preloader` (gambar lazy-load).

### Durasi & easing

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Intro hero — zoom (`[data-hero-zoom]`, `bz-hero-zoom`) | 2.2s | cubic-bezier(0.16,1,0.3,1) | custom.css |
| Intro hero — naik judul (`[data-hero-title] .split-item`, `bz-hero-rise`) | 1.3s | cubic-bezier(0.16,1,0.3,1) | custom.css |
| Intro hero — fade (`bz-hero-fade-up` / `bz-hero-fade-down`) | 1.2s | cubic-bezier(0.16,1,0.3,1) | custom.css |
| Intro hero — tampil/hapus (`bz-hero-show` / `bz-hero-wipe`) | 1s | linear | custom.css |
| Intro hero — jatuh (`bz-hero-drop`) | 1.4s | cubic-bezier(0.16,1,0.3,1) | custom.css |
| Logo loader (`.bz-loader__logo`, `bz-logo-in`) | 0.7s | cubic-bezier(0.16,1,0.3,1) | custom.css |
| Garis tanggal hero (`.hero-date__line`, `bz-line-in`/`bz-line-out`) | 0.5s, stagger 0.14s/baris | cubic-bezier(0.65,0,0.35,1) | custom.css |
| Panel menu (clip-path) | 0.95s | cubic-bezier(0.16,1,0.3,1) (`--menu-ease-out`) | custom.css |
| Overlay menu (`#menu-overlay.is-visible`) | 0.7s (opacity) | cubic-bezier(.16,1,.3,1) | custom.css |
| Item menu (transform) | 1.1–1.4s, stagger 0.06s/item | cubic-bezier(0.16,1,0.3,1) | custom.css |
| Tombol play aftermovie (`.hero-play::before`, `hero-play-pulse`) | 2.4s infinite | cubic-bezier(.16,1,.3,1) | custom.css |
| Spinner pengiriman form (`newsletter-loader-spin`) | 0.7s infinite | linear | custom.css |
| Spinner gambar lazy-load (`.swiper-lazy-preloader`) | 1s infinite | linear | swiper-bundle.min.css |
| Tautan/tombol (umum) | 0.3s (color/all) | ease | custom.css / output.css |

- **Layout & mobile:** breakpoint Tailwind v4: width>=64rem (190×), >=48rem, >=80rem, >=40rem, >=96rem; max-width 1024/1280px; H1 `<h1 class="w-fit mx-auto mb-6" data-hero-title>` (font-lexend-deca, text-2xl lg:text-4xl xl:text-5xl = 24px/36px/48px); grid 1/2 kolom, lg 2/3/12 kolom; radius 50% (7×), 20px (4×); `prefers-reduced-motion: reduce` 6 aturan.
- **Yang BELUM TERAMATI:** teks "L'EXPÉRIENCE Velora House" tidak ada di HTML mentah dan tidak ada animasi marquee di CSS — marquee digerakkan JS; timer digerakkan JS (tidak ada nilai ms di CSS); durasi slide carousel (swiper) diatur JS (`speed`), CSS hanya mengatur transition-property; reveal section saat scroll digerakkan JS (hanya reveal hero-footer yang punya nilai CSS: clip-path 1.6s, transform 1.3s, opacity 0.8s).
- **TEMUAN (dicatat, tidak diubah sepihak):** CSS berisi sistem loader lengkap (`.bz-loader`: logo-in 0.7s, `bz-draw` 0.75s, `bz-fill` 0.45s + delay 0.45s, `bz-breathe` 1.1s saat menunggu, `bz-loader-failsafe` 0.4s ease delay 1.8s, veil fade 0.5s ease) — tetapi observasi browser batch 61 mencatat "TIDAK ADA loader yang terlihat" (loader kemungkinan disembunyikan/display:none saat load cepat); baris §8A 21 dibiarkan "tidak tercatat", perlu verifikasi ulang.

## §9. ALUR

- Alur tersirat: header → hero (foto pesepeda) → intro → "CHOISIS TA COURSE" (dua kartu balapan) → "L'EXPÉRIENCE Velora House" (tiga item + timer) → "PRÉPAREZ VOTRE Velora House" (carousel 5 item) → "NOS ENGAGEMENTS" → footer (newsletter, partner, websitecarbon).
- Alur lain: menu, pemilih bahasa, tautan sosial, "Résultats 2026", "Photos", "Voir l'aftermovie", "Je m'inscris", "découvrir la course", "En Savoir Plus", form kontak, tautan engagement/partner/presse/legal — tidak diklik/diuji.
- Tidak ada form yang diisi atau dikirim saat observasi.

## §10. RESPONSIF

- Hanya desktop yang diamati. Layout mobile/tablet BELUM TERVERIFIKASI.

## §11. YANG TIDAK ADA

- TIDAK ada harga, tarif, atau angka pembayaran di mana pun (tombol "Je m'inscris" tidak diklik).
- TIDAK ada halaman pricing, about, blog, atau careers (semua 404).
- TIDAK ada loader, video autoplay, carousel maju otomatis, atau pop-up yang terverifikasi.
- TIDAK ada isi di ketiga kartu "NOS ENGAGEMENTS" selain "Plus d'informations à venir.".

## §12. YANG BELUM PASTI

- Isi menu; pemilih bahasa dan bahasa lain; tautan media sosial; "Résultats 2026", "Photos", "Voir l'aftermovie" (tidak diputar); alur "Je m'inscris" / pendaftaran dan harga apa pun di baliknya; tautan "découvrir la course"; "En Savoir Plus" tidak diklik/diuji.
- Paragraf intro "PRÉPAREZ VOTRE Velora House" secara penuh; ekor paragraf intro ("…En 2026,") dan tautan footer "Plan du site" tertutup banner cookie yang tidak ditutup — fragmen seperti "…FILS GPX" terlihat tapi tidak terbaca.
- Catatan privasi form kontak secara penuh dan perilaku pengirimannya tidak terverifikasi; form tidak diisi/dikirim.
- Tautan "En savoir plus" (engagements), "Devenir partenaire", "Presse", "Télécharger Le Kit Presse", "Politique de confidentialité" dan "Mentions Légales" tidak diklik/diuji.
- Nama font dan kode hex warna yang persis tidak terverifikasi.
- Tombol "Retour à l'accueil" di halaman 404 tidak diklik.
- Kelima path hanya dicek di URL persis yang diberikan; tidak ada route lain yang diuji.

- Tidak ada DevTools — keyframes/durasi/easing persis dari stylesheet tetap tidak bisa diambil; semua durasi di §8A ditulis "tidak tercatat", bukan angka karangan.
