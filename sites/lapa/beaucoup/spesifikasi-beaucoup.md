# SPESIFIKASI REPLIKA — Velora West (#836, Lapa, batch 168)

## 1. IDENTITAS
- Situs: Velora West (Studio Velora West) — https://velorawest.example
- Nomor: #836 (fase 2 Lapa)
- Folder: `lapa/Velora West/`
- Judul tab homepage: "Studio Velora West | Création de site internet sur mesure"

## 2. RINGKASAN
Studio Velora West adalah studio desain web Lyon (Prancis) — pengalaman web interaktif dan kreatif. Homepage: hero dengan bentuk 3D abstrak metalik, marquee "Rendre chaque projet mémorable", intro studio, statistik, 4 proyek (Anima 2024; Caeli Energie, Oakame, Orage 2025), 6 layanan, testimoni (nama saja), CTA "PARLONS-EN". /pricing, /about dan /careers adalah 404 Prancis; /blog dan /contact hidup (redirect trailing slash). Cookie banner biru terang di semua halaman, tombol hanya "J'ACCEPTE". Satu iframe berlabel "video" (embed streamable.com) — dibangun sebagai panel berlabel. TIDAK ADA harga di mana pun.

## 3. STRUKTUR NAVIGASI
- Header/nav (label Prancis situs sendiri): "PROJETS", "STUDIO", "SERVICES", "CONTACT", "Recrutement", "Journal", "CONTACT US".
- Footer: wordmark raksasa "Velora West", "Les belles histoires commencent toujours par un premier échange.", link "Projets", "Services", "Studio", "Recrutement", "Journal", "Contact", "Mentions légales", "INSTAGRAM", "TWITTER", "LINKEDIN", "CONTACT US".

## 4. WARNA & TIPOGRAFI
- Warna (terminal): latar off-white #fffaf5 (30×); aksen biru terang #0000ff (57× — cookie banner + aksen); biru gelap #001887; teks hampir-hitam #000012; abu #D8DCDE.
- Font (terminal): "Cirka" (display) + "PP Neue Montreal" (teks).
- Ukuran teks (terminal, variabel vw): extra-big 15.267vw (mobile) / 10vw (desktop); big 9.4vw / 5vw; medium 6.4vw / 2.5vw; small 4.8vw / 1.389vw; content 16px / 1.111vw; mini 12px / 0.833vw. Padding container 20px / 2.778vw.
- Breakpoint (terminal): min-width 1200px (200×), 768px (44×); max-width 1199.98px.
- Radius (terminal): 15px (91×), 100%, 50px, 100px. prefers-reduced-motion: 0 aturan.
- Easing tersering (terminal): cubic-bezier(0.23,1,0.32,1) (221×).

## 5. URUTAN SECTION HOMEPAGE
1. Hero: H1 "Studio d’expériences interactives et créatives"; panel bentuk 3D abstrak metalik dalam bingkai grid persegi membulat; "Nous créons des expériences web uniques, qui captivent les visiteurs et transforment les marques."; link "VOIR NOS RÉALISATIONS". Panel catatan: load pertama hampir seluruhnya kosong off-white, hanya bar vertikal biru tipis di kanan atas; hero muncul setelah scroll pertama.
2. Marquee: teks outline besar "Rendre chaque projet mémorable".
3. "Le studio": intro ringkasan — tim Lyon yang terdiri dari desainer dan developer yang membuat website bespoke berperforma tinggi. Statistik: "30+ Projets réalisés", "10+ Années d'expérience", "15+ Experts passionnés", "98% Clients satisfaits".
4. "Nos réalisations": 4 proyek — "Anima" 2024, "Caeli Energie" 2025, "Oakame" 2025, "Orage" 2025. Link "TOUS NOS PROJETS". Kartu proyek berperilaku embed video/iframe; kartu "Orage" menampilkan still video gelap dengan teks "PARSING DATA" dan "LOADING PROJECTS [04/20]".
5. "Ce que nous faisons": 6 layanan — "01 Création de site internet", "02 Refonte de site internet", "03 Design d'interface", "04 Développement Web", "05 Optimisation SEO", "06 Maintenance & Support" (paragraf penjelasan diringkas).
6. "Ils nous font confiance": testimoni — nama saja: Maxime Leconte, Julien Carlier, Guillaume, Thibault Dupont, Nicolas Martin, Marie Dubois, Pierre Laurent, Sophie Bernard. Teks testimoni TIDAK dikutip (panel catatan "quote text not verified").
7. CTA: "PARLONS-EN" / "Démarrons votre projet".
8. Footer (lihat §3). Cookie banner biru terang kanan bawah (lihat §7).

## 6. HARGA & STATISTIK
- Harga: TIDAK ADA. Tidak ada harga di homepage, blog, atau contact; /pricing sendiri 404.
- Statistik: 30+ proyek, 10+ tahun, 15+ ahli, 98% klien puas.

## 7. DETAIL HOMEPAGE
- H1 (browser): "Studio d’expériences interactives et créatives". KONFLIK: H1 di HTML mentah adalah "Création de site internet sur mesure" (span.ridiculous-title); build mengikuti browser — lihat §12.
- H2: "Rendre chaque projet mémorable", "Le studio", "Nos réalisations", "Ce que nous faisons", "Rendre chaque projet mémorable.", "Ils nous font confiance", "PARLONS-EN".
- Cookie banner: ada di semua halaman, persisten kanan bawah, biru terang, tidak ditutup. Teks: "Nous utilisons des cookies pour vous garantir la meilleure expérience sur notre site web. Si vous continuez à utiliser ce site, nous supposerons que vous en êtes satisfait." Tombol HANYA "J'ACCEPTE"; tidak ada tombol tolak. Menutupi sebagian konten di beberapa posisi scroll (hero, layanan, testimoni, footer).
- Video/iframe: satu iframe berlabel "video" di struktur halaman (embed streamable.com, autoplay, tanpa kontrol) — dibangun sebagai panel berlabel, bukan video. Kartu proyek berperilaku embed video/iframe. TIDAK ADA video/iframe di /blog, /contact, atau halaman 404.
- Loading/blank: load pertama hampir seluruhnya kosong off-white (hanya bar vertikal biru tipis kanan atas); hero muncul setelah scroll pertama. Panel 3D layanan: sempat persegi gradien biru gelap kosong, lalu bentuk 3D metalik muncul (tiba terlambat/saat scroll, bukan gagal persisten). Transisi halaman: kartu logo besar "Velora West." menutupi viewport; /contact dan /careers pulih ke konten penuh saat dibaca ulang. 0 pending, 0 unavailable di semua cek gambar (decoded naik 0→4 saat scroll).
- Animasi/gerakan: scroll-reveal; marquee outline besar; badge melingkar "Velora West ★ 3D"; bentuk 3D metalik di hero dan layanan yang muncul/berubah saat scroll; bar vertikal biru tipis di tepi kanan atas; kartu transisi "Velora West." layar penuh antar halaman. Tidak ada gerakan video autoplay yang terverifikasi dari screenshot diam.
- Reload: satu reload; halaman tetap di URL yang sama, posisi scroll kembali ke tengah (sekitar proyek "Orage"), bukan ke atas.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Marquee "Rendre chaque projet mémorable" | marquee outline besar, scrolling (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Scroll-reveal sections | section muncul saat scroll (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Bentuk 3D metalik hero/layanan | muncul/berubah saat scroll (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 4 | Badge melingkar "Velora West ★ 3D" | badge melingkar (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 5 | Kartu transisi "Velora West." antar halaman | kartu logo layar penuh menutupi viewport saat pindah halaman (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 6 | Bar vertikal biru tepi kanan atas | bar vertikal biru tipis (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 7 | Still video kartu "Orage" | still video gelap "PARSING DATA" / "LOADING PROJECTS [04/20]" (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 8 | Transitions transform/opacity (CSS) | transition transform 0.2s/0.3s/0.5s; opacity 0.4s/0.7s; background-color 0.4s; border-color 0.4s; color 0.3s; fill 0.3s/0.4s ada di CSS | cubic-bezier(0.23,1,0.32,1) | terverifikasi |
| 9 | Opacity .25s linear (CSS) | transition opacity .25s linear ada di CSS | linear | terverifikasi |
| 10 | Blank saat load + panel 3D terlambat | screenshot pertama hampir seluruhnya kosong off-white, hero muncul setelah scroll pertama; panel 3D layanan sempat gradien biru gelap kosong lalu bentuk metalik muncul (terverifikasi observasi) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Tombol/link: "VOIR NOS RÉALISATIONS", "TOUS NOS PROJETS", "CONTACT US", "J'ACCEPTE" (cookie), "RETOUR À L'ACCUEIL" (404), "ENVOYER" (form kontak).
- Form kontak: field Nom*, Prénom*, Entreprise, Téléphone, Mail*, URL Site web, Votre message* (statis, tanpa submit).
- Marquee + badge + panel 3D: teks/panel statis + panel catatan (tanpa animasi berdurasi — durasi tidak tercatat).
- Semua gambar sebagai panel berlabel kosong (bukan &lt;img&gt;); iframe video sebagai panel berlabel (bukan player).

## 9. SUBPAGE
- /pricing — 404, tanpa redirect. Title "Page non trouvée | Velora West.". Teks besar "404", "La page que vous recherchez n'existe pas", link "RETOUR À L'ACCUEIL". Tanpa H1/H2, tanpa harga.
- /about — 404, identik dengan /pricing. Tanpa H1/H2, tanpa harga.
- /blog → /blog/ (trailing slash). Title "Studio Velora West | Tous nos articles rédigés avec Velora West d'amour". H1 "BLOG"; headline visual besar "JOURNAL"; intro "Un recueil de nos réflexions, nos apprentissages et nos coulisses du studio." Filter: "Tous", "Stratégie", "Design", "Développement", "SEO", "Studio". Artikel: "LES 5 CRITÈRES POUR BIEN CHOISIR VOTRE AGENCE WEB À LYON" — 23.03.26; "POURQUOI FAIRE APPEL À UNE AGENCE DIGITALE À LYON POUR VOTRE SITE INTERNET ?" — 16.03.26; "REFONTE DE SITE WEB : NE PAS PERDRE SON SEO" — 27.02.23.
- /contact → /contact/ (trailing slash). Title "Studio Velora West | Contactez notre agence web". H1 "CONTACT". "Ecrivons ensemble une histoire mémorable". "hello@velorawest.example"; "8 QUAI JULES COURMONT, LYON 69002". Form (lihat §8). Rekrutmen: "hello@velorawest.example", "RETROUVEZ NOS OFFRES".
- /careers — 404, identik dengan /pricing. Tanpa H1/H2, tanpa harga, tanpa lowongan.

## 10. FOOTER
- Lihat §3.

## 11. ALUR PENGGUNA
- Homepage live; /blog dan /contact hidup (redirect trailing slash); /pricing, /about, /careers 404 (route Inggris tidak ada — navigasi situs memakai label Prancis "PROJETS", "STUDIO", "SERVICES", "CONTACT", "Recrutement", "Journal").

## 12. YANG BELUM PASTI
- KONFLIK H1: H1 di HTML mentah "Création de site internet sur mesure" (span.ridiculous-title di dalam tag &lt;h1&gt;) vs H1 yang dibaca browser "Studio d’expériences interactives et créatives" (span.big-title di dalam &lt;p&gt;). Build mengikuti browser; varian mentah TIDAK dibangun.
- 1 iframe di HTML mentah: embed streamable.com (autoplay, tanpa kontrol, title "video") — dibangun sebagai panel berlabel, bukan player.
- 0 "USD" di HTML mentah; 0 &lt;video&gt; di HTML mentah.
