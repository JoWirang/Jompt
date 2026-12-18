# SPESIFIKASI REPLIKA — Halftone Studio Systems (#783, Lapa, batch 157)

## 1. IDENTITAS
- Situs: Halftone Studio Systems — https://halftonestudiosystems.example
- Nomor: #783 (fase 2 Lapa)
- Folder: `lapa/generous-branding/`
- Judul tab homepage: "Halftone Studio Systems - Agence de Halftone Studio Systems - La Marque au Coeur ©"
- Bahasa situs: Prancis.

## 2. RINGKASAN
Halftone Studio Systems adalah agensi Halftone Studio Systems independen Paris. Homepage: hero hitam full-screen "La Marque au cœur .", section visi 3 ekspertise, grid proyek, marquee klien, footer hitam. Semua video hero/visi "Unable to play media." — hero tetap hitam. /pricing, /about, /blog, /careers semuanya 404 "ERREUR 404" yang identik; hanya /contact yang live. Cookie dialog Prancis di semua halaman. TIDAK ADA harga.

## 3. STRUKTUR NAVIGASI
- Header: wordmark "Halftone Studio Systems" kiri atas; link "WORK", "VISION", "L'AGENCE", "CONTACT" + kontrol "Menu". Teks header putih di hero hitam, hitam di body putih. Header sticky (TERVERIFIK).

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #141414, #ececec, #767676, #EA5B0C (oranye), #f0f0f0, #8b8b8b, #484848; desain hitam-putih dominan.
- Font (terminal): Telegraf.
- Ukuran teks tersering (terminal): .625rem, .6666666667rem, .75em, .5rem, 11px, 14px, 4.4444444444rem, 3.3333333333rem, 1rem. Radius tersering: 50% (3x). Breakpoint: max-width 987px (43x), 767px landscape, 1280px, min-width 1920px.
- Transisi umum (terminal): --transition-duration: 0.6s; --transition-easing: cubic-bezier(0.19, 1, 0.22, 1).

## 5. URUTAN SECTION HOMEPAGE
1. Hero hitam full-screen: H1 "La Marque au cœur ."; "L'Agence de Halftone Studio Systems pour les marques qui veulent inspirer."; paragraf panjang diawali "Ici, le cœur n'est pas un symbole, c'est une méthode." (teks lengkap TIDAK tercatat).
2. Visi: H2 "Une vision, trois expertises" — "01 / Stratégie", "02 / Identité", "03 / Communication"; deret angka "20+", "30+", "2020", "10", "4", "150", "50" (label kecil TIDAK terbaca — dibangun sebagai angka tanpa label).
3. Work: marquee/heading "WORK" outline sangat besar; grid proyek 2 kolom staggered.
4. Marquee klien hitam (nama + "+").
5. Footer hitam.

## 6. HARGA & STATISTIK
- TIDAK ADA harga di mana pun di homepage. Angka visi tanpa label: "20+", "30+", "2020", "10", "4", "150", "50".
- TIDAK ADA kode mata uang.

## 7. DETAIL HOMEPAGE
- H1: "La Marque au cœur ." (level 1).
- H2: "Une vision, trois expertises"; "Work"; footer "Menu", "Nous suivre", "Adresse", "Téléphone", "Direction Artistique", "Design", "Développement". Heading "L'Agence" juga muncul di struktur halaman dekat footer.
- Copy visi: "Vous cherchez à (re)donner du sens à votre marque ?" dan "Nous sommes une agence de Halftone Studio Systems indépendante et parisienne."
- Proyek (masing-masing gambar besar + label kategori): "Hippy Market" (Brand / Stratégie), "Mitwit" (Stratégie), "Newton Offices" (Stratégie), "Centrakor" (Brand / Stratégie), "Advini" (Brand / Stratégie), "Extia" (Brand / Stratégie). Tombol/link "VOIR TOUS LES PROJETS ↗".
- Klien (marquee): "Advini", "Caliceo", "Comet", "Durance", "Extia", "Kilo Shop", "L'Oreal", "Newton Offices", "Les Fermes De Gally", "Tailor Corner", "Revol", "Vignobles De La Vallée Du Rhône", "Wellpharma".
- Celah: antara proyek terakhir ("Extia") dan marquee klien ada hamparan putih kosong besar tanpa teks/gambar — dicatat sebagai panel catatan.
- Footer (hitam): email besar "hello@halftonestudiosystems.example"; "Menu" (Work, Vision, L'Agence, Contact); "Nous suivre" (Instagram, LinkedIn); "Adresse" ("50 Rue Sainte-Anne 75002 Paris"); "Téléphone" ("+33 1 42 57 53 47"); "Mentions légales"; "Gestion des Cookies"; "Crédits". Kredit: "Direction Artistique — Halftone Studio Systems", "Design — Waaark", "Développement — incredibles", "©Halftone Studio Systems". Kontrol scroll-up melingkar di kanan bawah.
- Video: 5 video hero + 4 video visi di struktur halaman — SEMUANYA "Unable to play media."; TIDAK ADA video yang visibly play; hero tetap hitam. Dibangun sebagai panel berlabel (bukan video).
- Cookie dialog: bar abu-abu transparan di tengah-bawah: "Notre site utilise des cookies pour améliorer votre expérience utilisateur et analyser le trafic grâ…" (terpotong), link "notre utilisation des cookies", tombol "REFUSER", "ACCEPTER", "Personnaliser mon choix". Tidak di-dismiss; menutupi sebagian footer. Setelah reload tidak terlihat di satu frame footer, tapi tetap ada di struktur halaman.
- Animasi: tipe besar masuk dengan slide (hero dan teks 404 tiba terfragmentasi lalu menetap); marquee klien bergerak horizontal; scroll halus; halaman panjang (~13 scroll 0,7 layar ke footer).
- Loading: TIDAK ADA spinner (selain state animasi masuk singkat). Gambar proyek termuat saat scroll.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 (entry) | teks hero tiba terfragmentasi lalu menetap (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Header (sticky) | header sticky (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Scroll arrow | animation a-scroll-arrow 1.5s infinite (+ reverse) ada di CSS | tidak tercatat | terverifikasi |
| 4 | Scroll rotate | animation a-scroll-rotate 10s/20s linear infinite ada di CSS | linear | terverifikasi |
| 5 | Vision baseline | animation s-hero-vision-baseline 25s linear infinite ada di CSS | linear | terverifikasi |
| 6 | Vision title | animation s-hero-vision-title 15s linear infinite ada di CSS | linear | terverifikasi |
| 7 | Transisi umum | --transition-duration: 0.6s; --transition-easing: cubic-bezier(0.19, 1, 0.22, 1) ada di CSS | cubic-bezier(0.19, 1, 0.22, 1) | terverifikasi |
| 8 | Video | 4 <video> di HTML mentah (autoplay, muted, loop, playsinline); semua "Unable to play media." di browser | tidak tercatat | terverifikasi |
| 9 | Loader | loader ada di HTML mentah (div.site-loader) | tidak tercatat | terverifikasi |
| 10 | Marquee klien | marquee klien bergerak horizontal (terverifikasi observasi); durasi tidak tercatat di CSS | tidak tercatat | BELUM terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Video hero/visi sebagai panel berlabel "Unable to play media.".
- Marquee klien (teks berulang).
- Cookie dialog Prancis dengan 3 tombol.
- Kontrol scroll-up melingkar.
- Panel catatan celah putih kosong.

## 9. SUBPAGE
- /pricing — 404. H1 "ERREUR 404" (raksasa, meluber viewport, "4" terpotong di tepi kanan). Link "RETOUR À L'ACCUEIL ↗". Judul tab "Page non trouvée - Halftone Studio Systems". Cookie dialog terlihat lagi. Footer + struktur marquee klien sama seperti homepage. TIDAK ADA H2, TIDAK ADA harga.
- /about — 404 identik dengan /pricing. H1 "ERREUR 404". TIDAK ADA konten agensi di URL ini; navigasi situs memakai label Prancis "L'AGENCE".
- /blog — 404 identik dengan /pricing dan /about. H1 "ERREUR 404". TIDAK ADA daftar/artikel blog.
- /contact — REDIRECT ke /contact/ (trailing slash). H1 "Mettons votre marque au cœur :". Halaman hitam full-screen: email besar "hello@halftonestudiosystems.example", "Adresse — 50 Rue Sainte-Anne 75002 Paris", "Téléphone — +33 1 42 57 53 47", "Instagram", "LinkedIn". Cookie dialog terlihat. TIDAK ADA H2, TIDAK ADA form, peta, atau jam buka — kontak hanya via email/telepon/sosial.
- /careers — 404 identik dengan /pricing, /about, /blog. H1 "ERREUR 404". TIDAK ADA konten lowongan.

## 10. FOOTER
- Lihat §7.

## 11. ALUR PENGGUNA
- Hero → visi → work → marquee klien → footer. /pricing, /about, /blog, /careers → 404; /contact → halaman kontak hitam.

## 12. YANG BELUM PASTI
- H1 di HTML mentah berisi teks judul situs ("Halftone Studio Systems - Agence de Halftone Studio Systems - La Marque au Coeur ©"), bukan "La Marque au cœur ." — build memakai H1 observasi browser.
- 4 &lt;video&gt; di HTML mentah (autoplay, muted, loop, playsinline); 1 &lt;iframe&gt; = GTM noscript tersembunyi (bukan konten).
- 13 hit "loader" (div.site-loader ada di HTML mentah); 73 hit "cookie".
- Label angka visi TIDAK terbaca — dibangun sebagai angka tanpa label + catatan.
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (8V/2B/0X); sel Durasi/Easing terisi: 12.
