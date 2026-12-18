# SPESIFIKASI REPLIKA — Halcyon Co 94 (#702, Lapa, batch 141)

## 1. IDENTITAS
- Situs: Halcyon Co 94 — https://halcyonco94.example
- Nomor: #702 (fase 2 Lapa)
- Folder: `lapa/Halcyon Co 94/`
- Bahasa: Prancis (banner menawarkan versi Inggris).
- Judul tab homepage: "Halcyon Co 94 - Studio de design et développement web sur-mesure"
- Meta description (terminal): "Studio de design et développement web depuis 2012. Nous concevons des expériences numériques sur-mesure, exigeantes et durables."

## 2. RINGKASAN
Halcyon Co 94 adalah studio desain dan pengembangan web sur-mesure di Paris, didirikan 2012 oleh seorang developer dan seorang desainer. Homepage: hero H1 raksasa "Halcyon Co 94", showcase proyek (berganti: Excurio → Atout Capital), Le studio, Réalisations (6 proyek), Services (3 kartu), Distinctions (penghargaan + counter), À propos (2 pendiri), CTA kontak. Header pil terang yang sticky. Banner bahasa Inggris di kanan bawah. Kelima sub-halaman (/pricing, /about, /blog, /contact, /careers) semuanya 404 hitam identik — bukan halaman yang diminta. TIDAK ada harga.

## 3. STRUKTUR NAVIGASI
- Header (pil terang, sticky): logo/tautan "Halcyon Co 94" kiri; kanan: tautan "Vision" dan "Contact", plus tombol menu bundar (hamburger, tidak dibuka).
- 404: TIDAK ada header/nav sama sekali.
- Banner bahasa (homepage): kanan bawah, teks persis "This page is also available in English.", tombol "Switch to English", tombol tutup "✕". Tidak diklik/ditutup. Setelah reload tidak terlihat di dua tampilan atas yang dicek.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #F6F6F6 (latar terang), #cfcfcf, #616161, #323232, #9e9e9e, #d2d2d2, #E0E0E0. Halaman 404: hitam polos, teks putih.
- Font (terminal): --font-humane (display), --font-sans, --font-mono; file woff2 di /_astro/fonts/ (nama font tidak tercantum di nama file).
- Ukuran teks tersering (terminal): 2rem, 8rem, 6.75rem, 5rem, 2.875rem, 2.5rem, 1.5rem. Radius: tidak ada border-radius di CSS. Breakpoint: width>=64rem, 40rem, 48rem, 80rem, 96rem. prefers-reduced-motion: 1 aturan.

## 5. URUTAN SECTION HOMEPAGE
1. Hero (H1 "Halcyon Co 94"; H2 "Design et développement d'objets numériques sur-mesure"; showcase media)
2. Le studio (H2 "Le studio"; angka)
3. Réalisations (H2 "Réalisations"; label "NOS PROJETS"; 6 proyek)
4. Services (H2 "Services"; 3 kartu)
5. Distinctions (H2 "Distinctions"; penghargaan + counter)
6. À propos (H2 "À propos"; 2 pendiri)
7. Contact / footer CTA (label "NOUS CONTACTER"; "Un projet en tête ?"; hello@halcyonco94.example)
8. Footer (dari page text: "LinkedIn — Halcyon Co 94", "Halcyon Co 94 ©2026 - Paris")

## 6. HARGA & STATISTIK
- TIDAK ada harga, mata uang, paket, atau biaya di mana pun. /pricing adalah 404.
- Angka studio (tertangkap saat scroll — lihat §12, counter mid-animation): "0 ans d'expérience", "20 + projets réalisés", "10 + clients accompagnés".
- Distinctions (tertangkap mid-animation): "5 Site of Day", "12 Honorable Mention"; "FWA of the Day" dan "Awwwards - Developer Awards" masih "0" di capture itu.

## 7. DETAIL HOMEPAGE
- Hero: H1 persis "Halcyon Co 94" (display type sangat besar, lebar penuh); H2 persis "Design et développement d'objets numériques sur-mesure"; label "DEPUIS 2012"; "Halcyon Co 94 - LE STUDIO"; paragraf panjang (ringkasan): pada 2012 seorang developer dan seorang desainer berbagi visi dan mendirikan studio, mengerjakan objek digital sur-mesure.
- Tombol/tautan di/around hero: "Voir le projet" (di bawah showcase media); header "Vision" dan "Contact" juga di viewport hero.
- Hero showcase media: kartu media besar di kanan atas yang menampilkan proyek unggulan. Saat load pertama: "Excurio" — "Expéditions Immersives" / "Expérience immersive, design de site web & identité visuelle". Setelah reload: proyek berbeda, "Atout Capital", dengan kata-kata situs itu sendiri "Expertises", "Opérations", "International", "Insights", "Équipe", "Nous contacter" terlihat di dalam preview. TIDAK ada kontrol video player yang terlihat.
- Le studio: H2 "Le studio"; copy (ringkasan): didirikan 2012 oleh developer dan desainer; studio berukuran manusia yang membuat objek digital sur-mesure. Angka di §6.
- Réalisations: H2 "Réalisations", label "NOS PROJETS", tautan "Voir tous les projets". Proyek (nama + deskripsi persis):
  - "Excurio" — "Expérience immersive, design de site web & identité visuelle"
  - "Atout Capital" — "Branding, site web & plateforme"
  - "Gascogne Bois" — "Plateforme e-commerce"
  - "L'Héritage" — "Site vitrine"
  - "Mélanie" — "Site e-commerce"
  - "Les Deux Alpes" — "Refonte de site web"
  - Masing-masing bertautan "Voir le projet".
- Services: H2 "Services", tautan "Découvrir nos services". Tiga kartu:
  - "Design" — "Nous créons des interfaces esthétiques, fonctionnelles et centrées sur l'utilisateur." Item: "UX/UI Design", "Identité visuelle", "Design d'interface", "Design system".
  - "Développement" — "Nous concevons des applications web performantes, évolutives et sur mesure." Item: "Site vitrine", "E-commerce", "Application web", "CMS sur mesure".
  - "Digital" — "Nous déployons des solutions digitales…" Item: "SEO", "Contenu & rédaction", "Analytics", "Réseaux sociaux".
- Distinctions: H2 "Distinctions"; copy "Nous faisons les choses bien, et ça se remarque."; tautan "Voir nos distinctions". Nama penghargaan: "Awwwards", "FWA", "The Webby Awards", "CSS Design Awards", "Behance". Jumlah di §6 (mid-animation).
- À propos: H2 "À propos"; copy (ringkasan): Halcyon Co 94 bukan agency melainkan studio berukuran manusia. Tim: "Yannick Pignot" — "Co-fondateur / Designer"; "Benjamin Coudrin" — "Co-fondateur / Développeur". Tautan "Découvrir notre vision".
- Contact / footer CTA: label "NOUS CONTACTER", headline "Un projet en tête ?", email "hello@halcyonco94.example", tautan/tombol "Nous contacter".
- Footer (dari page text; TIDAK tercapai secara visual di screenshot): "LinkedIn — Halcyon Co 94" dan "Halcyon Co 94 ©2026 - Paris". Tidak ada kolom footer, tautan, alamat, atau tautan legal lain yang terlihat.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 (huruf naik) | tidak tercatat (tidak ada @halcyonco94 di CSS; animasi via JS, durasi tidak terukur) | tidak tercatat | BELUM terverifikasi |
| 2 | Hero showcase (video/showreel) | 21 <video> di HTML mentah (loop, muted, playsInline); durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 3 | Loader/spinner | 0 elemen loader/spinner di HTML mentah; tidak ada loader terlihat di browser | tidak tercatat | terverifikasi |
| 4 | Header (sticky pill) | header sticky (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 5 | Reveal saat scroll (fade/slide) | tidak tercatat (tidak ada @halcyonco94 di CSS) | tidak tercatat | BELUM terverifikasi |
| 6 | Counter (Le studio, Distinctions) | tidak tercatat (nilai akhir tidak terverifikasi; tertangkap mid-animation) | tidak tercatat | BELUM terverifikasi |
| 7 | Tombol/hover | transition-duration .3s (3× di CSS); .15s; .5s; .6s | ease (12× di CSS); ease-out (7×) | terverifikasi |
| 8 | Banner bahasa / cookie | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 9 | Footer | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 10 | Halaman 404 | 404 statis (terverifikasi observasi) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Hero H1: huruf naik/slide masuk saat load pertama dan setelah reload (tertangkap sebagian, mis. "DEA…").
- Hero showcase: berganti proyek (Excurio → frame hitam setelah reload → Atout Capital).
- Section fade/slide masuk saat memasuki viewport (Le studio, kartu Réalisations, kartu Services, Distinctions, À propos, kontak).
- Counter count-up di Distinctions ("0" → "5" Site of Day; "0" → "12" Honorable Mention) dan di Le studio (mulai "0 ans d'expérience").
- Header pil sticky tetap di atas saat scroll.
- Banner bahasa muncul di kanan bawah (tidak diklik).
- Halaman 404 sepenuhnya statis.

## 9. SUBPAGE
- /pricing, /about, /blog, /contact, /careers — SEMUANYA 404 identik (trailing slash ditambahkan; tanpa redirect ke homepage). H1 persis "404". TIDAK ada H2. H3/copy persis: "Aucune page n'est disponible à cette adresse." Satu-satunya tautan: "Retour à la page d'accueil". Layout: halaman hitam polos, teks putih di tengah, tanpa header/nav, announcement bar, cookie dialog, pop-up, gambar, video, harga, atau footer di atas. Tidak ada konten pricing/about/blog/contact/careers di URL Inggris ini.

## 10. FOOTER
- Lihat §7. Hanya "LinkedIn — Halcyon Co 94" dan "Halcyon Co 94 ©2026 - Paris" dari page text; layout visual, spasi, dan posisi TIDAK terlihat (scroll berulang tidak membawa baris itu ke viewport screenshot).

## 11. ALUR PENGGUNA
- Hero → Le studio → Réalisations → Services → Distinctions → À propos → Contact CTA → Footer.
- Tautan sub-halaman menuju 404 yang sama; "Retour à la page d'accueil" kembali ke homepage.

## 12. YANG BELUM PASTI
- Apakah hero showcase adalah video atau gambar diam; autoplay/muted/loop/suara — tidak ada kontrol/player yang terlihat. 21 elemen <video> di HTML mentah (loop, muted, playsInline; showreel dengan poster) TIDAK dibangun sebagai video; hanya dicatat di sini.
- Nilai AKHIR counter TIDAK terverifikasi: "0 ans d'expérience" dan "0" untuk "FWA of the Day" / "Awwwards - Developer Awards" tertangkap mid-animation dan mungkin nilai awal, bukan total akhir. Di build, angka ditampilkan apa adanya seperti tertangkap, plus panel catatan.
- Footer secara visual: "LinkedIn — Halcyon Co 94" dan "Halcyon Co 94 ©2026 - Paris" ada di page text, tetapi scroll berulang tidak membawanya ke viewport screenshot; layout/spasi/posisi tidak terlihat.
- Heading level "NOUS CONTACTER" — diekstrak sebagai teks umum, bukan heading.
- Apakah loader/spinner muncul saat load pertama — halaman sudah termuat saat pertama diamati; tidak terlihat setelah reload.
- Apakah banner bahasa Inggris muncul lagi setelah reload — tidak terlihat di tampilan atas pasca-reload yang dicek.
- Apakah ada cookie consent di rute lain atau setelah interaksi — tidak terlihat; interaksi tidak diizinkan.
- Apakah halaman setara ada di slug Prancis (mis. /tarifs, /a-propos) — hanya 5 URL Inggris yang dibuka.
- Perilaku sticky-header di sub-halaman — halaman 404 tidak punya header.
- H1 di HTML mentah adalah sr-only "Halcyon Co 94 - Studio de design et développement web sur-mesure" — BERBEDA dari H1 visual browser "Halcyon Co 94"; build mengikuti browser.
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers — 404 punya H1 "404").
- §8A counts: 10 baris (4V/5B/1X); sel Durasi/Easing terisi: 8.
