# SPESIFIKASI REPLIKA — Baseline Studio

- URL: https://baselinestudio.example
- Jenis situs: company profile / landing page — product engineering micro-studio (Paris)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Baseline Studio
- URL: https://baselinestudio.example
- Jenis situs: company profile / landing page — product engineering micro-studio (Paris)
- Tanggal observasi: 26 Nov 2026 ~21:59–22:16 +03; homepage termuat dan di-redirect ke /en, di-reload sekali, di-scroll dari atas ke bawah — observasi visual live desktop oleh the observer via browser
- Judul halaman: "Custom Ecommerce, SaaS, AI Agents and Websites · Baseline Studio"

## §2. PETA SITUS

Homepage (EN, di /en setelah redirect); /blog dan /contact termuat (dalam bahasa Prancis); /pricing, /about, /careers 404 dengan template Prancis yang identik (termasuk game blok).

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / → /en | Termuat (redirect ke https://baselinestudio.example) |
| Pricing | /pricing | 404 (judul "Page introuvable") |
| About | /about | 404 (template 404 Prancis yang identik) |
| Blog | /blog | Termuat, dalam bahasa Prancis (judul "Blog développement web, e-commerce et IA · Baseline Studio") |
| Contact | /contact | Termuat, dalam bahasa Prancis (judul "Contact pour votre projet web, SaaS ou IA · Baseline Studio") |
| Careers | /careers | 404 (template 404 Prancis yang identik) |

- Tidak ada redirect selain homepage / → /en. Kelima path standar dimasukkan persis seperti diberikan, tanpa prefix locale.
- Dialog cookie dibiarkan utuh di setiap halaman; tidak diterima, ditolak atau dikustomisasi.
- Tidak ada sign-in, pembelian, atau pengisian/pengiriman form.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Krem / off-white pucat | #F7F2E9 | Latar utama |
| Biru royal terang | #2244EE | Heading, field, tombol, panel besar, "404" |
| Putih | #FFFFFF | Teks di atas biru, blok pixel |
| Hitam / gelap | #111111 | Teks di area footer |

## §4. TIPOGRAFI

- Sans-serif bersih dengan heading sangat besar; "404" dan logo "nu{alt}" memakai gaya pixel/blok; panah/kotak pixel berulang sebagai motif.
- Nama font tidak terverifikasi dari halaman; tidak ada kode hex warna yang ditampilkan — hex adalah perkiraan visual.

## §5. LAYOUT UMUM

- Layout lebar, full-bleed, dua kolom untuk hero, services, client stories dan contact, dengan header atas sticky/fixed dan tab Laurel Awards vertikal di tepi kanan; garis grid/border biru tipis membagi header, section dan kartu.
- Tidak ada video autoplay yang terlihat.

## §6. URUTAN SECTION PER HALAMAN

Homepage (/en, dari atas ke bawah): header krem (logo "nu{alt}" biru, menu "Services", "Clients", "Resources" — semua tertutup dengan panah dropdown — "Studio", bahasa "FR", "CodeHub", tombol biru solid "Get in touch"; tab vertikal "W. Honors" Laurel Awards di tepi kanan, teks tautan "Laurel Awards Honorable Mention"); hero (heading biru besar "What you build, you own.", intro kanan "A product engineering micro-studio based in Paris, working worldwide. Ecommerce platforms, SaaS, AI systems and websites for companies that have outgrown their tools.", bidang biru terang besar berisi blok pixel/Tetris krem, panel kanan berisi logo/nama "Maison des Makers Northmere", "Les Rives Dorées", "CCI Grand Northmere", panah pixel ke kanan atas; "Go to services" dan "Get in touch" di DOM di bawah lipatan); Services (latar biru solid, teks putih; heading "Your product, your code, your call.", intro "For founders who have hit the limits of off-the-shelf solutions. Every product is custom-built. The code, documentation and access are handed over to you at delivery.", empat item: "Agentic AI", "Ecommerce", "SaaS and platforms", "Design" — hanya "Design" yang terbuka: "Marketing sites, product interfaces, screens. Designed by the people who build them, delivered as components.", tombol "Get in touch" / "Learn more"; ilustrasi kubus bertumpuk isometrik krem dengan kurva Bézier biru di kanan); How we work (heading "How we work.", intro "The studio stays small on purpose. You work with the people who design and build the product, not with an account manager.", empat langkah bernomor hanya heading: "01 Discovery", "02 Design", "03 Build", "04 Handover"; tautan "See how the studio works"; gambar "A group of toy-brick minifigures standing in front of two tall toy-brick towers on a blue background"); Client stories (heading "Client stories.", intro "Two products, two very different starting points. Same approach: understand the business, then build the tool around it.", dua kartu: "L'Essence du Soir" — "A new ecommerce experience for a Valmont perfume house."; "Maison Kestrel" — "A custom ecommerce platform that replaces Storefront." ("66% cheaper than Storefront", "12 custom integrations", "100% proprietary code"); kartu "Join our clients" / "Get in touch"); Open source (heading "Open source.", intro "The studio builds in public. Some of the tools and components developed for clients are shared freely, so other teams can use and improve them.", dua repository: "meridian-auth" — "Authentication for Meridian v2, built for custom ecommerce."; "motion-easing" — "Easing curves and motion presets for web animation."; masing-masing "View on CodeHub", plus "View all projects on CodeHub"); Latest articles (heading "Latest articles.", tiga kartu semua oleh "Tomas Sorel": "Docs as code: documenter un projet à l'heure des agents IA" (IA & Agentic Workflow, 18 November 2026); "L'A/B test: conçu pour les géants, vendu à tous les sites" (Business & SEO, 6 November 2026); "Cookies et bandeau de consentement, notre guide pour les dirigeants" (Projets & actus, 28 October 2026); tautan "See all articles"); FAQ (heading "Frequently asked questions.", lima pertanyaan, jawaban tertutup); Contact/footer (heading "Tell us what you want to build.", teks "Drop us a few lines and we will get back to you with an honest answer: what we can build, how long it would take, and what it would cost.", tombol/tautan "Get in touch", "Write us an email", "CodeHub de Baseline Studio", "Linknet de Tomas Sorel", "Instagram de Baseline Studio"; footer: heading "Contact", email "hello@baselinestudio.example", "Paris / Valmont", kolom "Services", "Clients", "Resources", "Studio", wordmark "Baseline Studio" besar, "Legal notice & Privacy policy", "Manage cookies", "©2026 Baseline Studio. All rights reserved.").
/blog (Prancis): heading "Les derniers articles du studio."; artikel unggulan "Docs as code: documenter un projet à l'heure des agents IA" (Tomas Sorel, 18 novembre 2026, ilustrasi kubus isometrik hijau); filter kategori ("Tout", "Business & SEO", "Design & identité", "Développement web & hébergement", "E-commerce", "IA & Agentic Workflow", "Projets & actus", "SaaS & produit"); dua belas artikel lain di halaman 1, semua oleh Tomas Sorel (A/B test 6 Nov 2026; panduan Cookies 28 Oct 2026; MCP/Assistant A/Assistant B 20 Oct 2026; "Mémoire des agents IA: nous avons confié le tri à Jay" 15 Oct 2026; artikel brand-platform 9 Oct 2026; mobile native vs multiplatform 8 Oct 2026; "Comment créer son SaaS quand on n'est pas développeur" 23 Sep 2026; Cogito 16 Sep 2026; situs animasi di mobile 7 Sep 2026; kekurangan un framework React 30 Aug 2026; autentikasi Meridian v2 4 Aug 2026; "Pourquoi votre site ne convertit pas, même après une refonte" 16 July 2026); pagination "1", "Page 2", "Page suivante →"; blok kontak "Racontez-nous ce que vous voulez construire."
/contact (Prancis): heading "Nous contacter."; intro "Que le projet soit une idée ou un outil déjà en place, le premier échange part de là où vous en êtes."; field form "Nom", "Prénom", "Email", "Téléphone (optionnel)", "Quelques mots sur le projet", widget anti-bot "Vérifiez que vous êtes humain.", tombol "Envoyer votre demande", tautan "Nous écrire un mail"; sisi kanan panel mosaik pixel biru.
Halaman 404 (Prancis, identik untuk /pricing, /about, /careers): "404" pixel biru raksasa, "Page introuvable.", tautan "Retour à l'accueil" / "Nous contacter", region game blok "Jeu de blocs" / "Partie de blocs" ("Prêt à jouer.", "Espace pour démarrer", "M pour activer le son"; kontrol: panah kiri/kanan bergerak, atas memutar, bawah menjatuhkan, Space menempatkan, P atau Échap jeda, M suara; papan "10 colonnes et 20 lignes").

## §7. PER SECTION

- Lihat §6 untuk seluruh teks section yang teramati.
- Satu gambar di area hero dilaporkan tidak tersedia di (1579, 361), 229 × 48 px, dalam satu pemeriksaan; satu pemeriksaan gambar di /blog melaporkan gambar tidak tersedia di (97, 356), 1026 × 513 px, meskipun ilustrasi hijau unggulan terlihat di screenshot.

## §8. KOMPONEN & INTERAKSI

- Loader biru solid dengan logo pixel putih di tengah dan "nu{alt}" kanan bawah (saat load pertama dan reload tunggal).
- Accordion Services (hanya "Design" terbuka saat observasi).
- Dialog cookie (Inggris di homepage, Prancis di halaman Prancis) — tidak diterima/ditolak/dikustomisasi.
- Game blok 404 statis sampai dimulai dan tidak dimulai.
- Header sticky/fixed; tab Laurel Awards vertikal di tepi kanan.

## §9. ALUR

- Homepage /en → /blog (Prancis) → /contact (Prancis, form tidak dikirim) → /pricing, /about, /careers → 404 Prancis dengan game blok.
- Menu dropdown, switch bahasa FR/EN, tautan CodeHub/Linknet/Instagram, FAQ, game blok — tidak diklik/diuji.

## §10. RESPONSIF

- Layout mobile/tablet tidak terverifikasi (desktop saja).
- Replika memakai layout responsif dasar.

## §11. YANG TIDAK ADA

- Tidak ada harga, tarif, paket atau angka mata uang di mana pun. /pricing sendiri adalah 404, jadi tidak ada halaman pricing yang ditemukan di path itu. Satu-satunya angka terkait uang adalah persentase komparatif di kartu Maison Kestrel: "66% cheaper than Storefront" — bukan harga. Angka lain bukan uang: "12 custom integrations", "100% proprietary code", panduan cookie "37 pages", papan game blok 10 × 20.
- Tidak ada video autoplay, carousel berputar, atau pop-up (selain dialog cookie).

## §12. YANG BELUM PASTI

- Nama font, nilai hex warna, dan warna latar footer yang persis tidak terverifikasi (perkiraan visual); layout visual footer selengkapnya tidak terbaca jelas.
- Harga apa pun di bawah /en/pricing atau padanan bernama Prancis tidak dicek (hanya kelima path polos yang diberikan yang dicek).
- Durasi gerakan apa pun tidak ditiming.
- Satu gambar hero dan satu gambar blog dilaporkan tidak tersedia dalam pemeriksaan gambar, meskipun konten terlihat di screenshot.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Loader layar biru solid + logo pixel putih + "nu{alt}" kanan bawah | Page load | Loader muncul saat load pertama dan reload tunggal — di replika diganti loader JS yang memudar | logo-rise 0.7s cubic-bezier(.32,0,.12,1) delay 0.15s; failsafe 6s (loader hilang maks. 6 detik, CSS) | V |
| 2 | Huruf heading hero tersebar lalu menetap (animasi entrance) | Page load | Huruf heading hero terlihat tersebar/berpencar di satu screenshot awal, lalu menetap — di replika diganti animasi letter-spacing CSS | tidak tercatat | V |
| 3 | Bidang pixel hero menganimasi (keping Tetris bergerak) | Page load | Bidang pixel berubah antar screenshot: keping mirip Tetris empat kotak muncul/bergerak di bidang biru — di replika diganti animasi translateY CSS pada keping | jatuh 0.9s linear; muncul 0s linear delay 4s (tetris-animation-module, CSS) | V |
| 4 | Scrolling lambat dan halus (smooth-scroll) | Scroll | Scrolling lambat dan halus; beberapa aksi scroll mengembalikan "outcome unknown (deadline)", konsisten dengan animasi smooth-scroll — di replika scroll-behavior halus via CSS | tidak tercatat | V |
| 5 | Jawaban FAQ (5 pertanyaan) | Klik | Jawaban FAQ tertutup dan tidak ditampilkan | tidak tercatat | B |
| 6 | Deskripsi accordion "Agentic AI", "Ecommerce", "SaaS and platforms" | Klik | Deskripsi ketiganya tidak terlihat dalam keadaan tertutup | tidak tercatat | B |
| 7 | Teks isi keempat langkah "How we work" | Scroll | Hanya heading yang ditampilkan ("01 Discovery", "02 Design", "03 Build", "04 Handover"); tidak ada teks isi | tidak tercatat | B |
| 8 | Halaman case-study klien selengkapnya | Klik | Halaman case-study klien tidak dibuka | tidak tercatat | B |
| 9 | Teks artikel blog selengkapnya / halaman 2 blog | Klik | Teks artikel selengkapnya dan halaman 2 blog tidak dibuka/dibaca | tidak tercatat | B |
| 10 | Menu dropdown Services/Clients/Resources | Klik | Menu dropdown tidak dibuka | buka 0.25s ease-out (viewport slide-down); chevron 0.3s ease-out; tutup 0.15s ease-out (fade-out, CSS) | B |
| 11 | Switch bahasa FR/EN | Klik | Switch bahasa tidak diklik/diuji | tidak tercatat | B |
| 12 | Tautan CodeHub, Linknet, Instagram | Klik | Tautan tidak diklik/diuji | tidak tercatat | B |
| 13 | Pengiriman form kontak / pemeriksaan anti-bot | Klik | Form tidak diisi/dikirim; pemeriksaan anti-bot tidak diuji | tidak tercatat | B |
| 14 | Memainkan game blok 404 / suaranya | Klik | Game blok statis sampai dimulai dan tidak dimulai; suaranya tidak diuji | tidak tercatat | B |
| 15 | Efek hover | Hover | Efek hover tidak diverifikasi | 0.15s (default-transition-duration, CSS) | B |
| 16 | Durasi gerakan | Page load | Durasi gerakan apa pun tidak ditiming | tidak tercatat | B |
| 17 | Video autoplay | Page load | TIDAK ADA video autoplay yang terlihat | tidak tercatat | X |
| 18 | Carousel berputar | Page load | TIDAK ADA carousel berputar yang teramati — client stories dan artikel adalah kartu/tautan statis | tidak tercatat | X |
| 19 | Pop-up (selain dialog cookie) | Page load | TIDAK ADA pop-up yang terlihat | tidak tercatat | X |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 12 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.
