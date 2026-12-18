# SPESIFIKASI REPLIKA — Northbound 33 (#813, Lapa, batch 163)

## 1. IDENTITAS
- Situs: Northbound 33 — https://northbound33.example
- Nomor: #813 (fase 2 Lapa)
- Folder: `lapa/michael-bernard/`
- Judul tab homepage: "Northbound 33"

## 2. RINGKASAN
Situs portofolio Northbound 33, designer freelance à Nantes. Hero dengan display type besar "Creative Designer" di atas potret greyscale dengan huruf alfabet biru. H1 kalimat Prancis panjang; H1 kedua di footer "Let's Talk.". 7 proyek dengan tahun (AROD 2025 s.d. MESSIKA 2023). Stats "10+ ANNEES D’EXPÉRIENCE / 50+ PROJETS REALISES / 20+ CLIENTS SATISFAITS / 10 RECOMPENSES & DISTINCTIONS". 6 layanan bernomor. Testimoni nama saja (6 nama Prancis). Bagian awards (Awwwards, CSSDA, The FWA, Behance). 4 &lt;video&gt; (bunny-bg__video 1920×1080, playsinline, muted) ada di HTML mentah tetapi tidak teramati di browser. /pricing, /blog, /careers 404 minimal "PAGE NOT FOUND" tanpa navigasi/footer; /contact redirect ke homepage; /about live TANPA H1 berlabel (headline dalam tanda kutip) dengan arsip 2022–2025 / 2021–2022 / 2018–2020. Potret hero pending/unavailable — samar terlihat di balik huruf biru, dibangun sebagai panel berlabel.

## 3. STRUKTUR NAVIGASI
- Header: logo "Northbound 33"; tombol "MENU"; link "Accueil", "À propos", "Contact"; sosial "LinkedIn", "Instagram", "Behance", "X", "Dribbble"; "EN", "FR"; tombol "Let's Talk.".
- Footer: H1 "Let's Talk."; undangan kerja sama (ringkasan); link "Email", "Behance", "Instagram", "Linkedin"; "© 2025 Northbound 33. Tous droits réservés."; "Fait avec ♥ à Nantes, France"; "Retour en haut".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS Webflow — daftar teratas): hitam #000; putih #fff; abu #ddd, #222, #f2f2f2, #aaa, #ccc, #999, #fafafa, #eee, #f3f3f3; biru Webflow #3898ec, #0082f3; kuning #ff0; merah muda #ffdede, #ea384c.
- Font (terminal): "Ppeditorialold", "Ppneuemontreal", "Ppneuemontreal Book", "Geistmono".
- Ukuran teks: tidak tercatat di CSS (daftar font-size kosong — ukuran diatur via variabel CSS Webflow). Container Webflow 940px. Breakpoint: 991/767/479 (max-width), 1024 (min-width). Radius: tidak tercatat di CSS. prefers-reduced-motion: 0 aturan.
- Easing tersering (terminal): ease (14×), cubic-bezier(.445, .05, .55, .95) (2×), ease-in-out (2×), cubic-bezier(.215, .61, .355, 1) (1×).

## 5. URUTAN SECTION HOMEPAGE
1. Hero: H1 kalimat Prancis panjang; display type besar "Creative Designer" di atas potret greyscale tengah dengan huruf alfabet biru; label "SCROLL DOWN", "FREELANCE DESIGNER", "PARIS, FRANCE", "PORTFOLIO ©2025". Intro: designer freelance di Nantes yang berfokus pada pengalaman digital bespoke yang dipimpin emosi.
2. H2 "PROJETS SÉLECTIONNÉS".
3. H2 "DISPONIBLE POUR FREELANCE" (banner ketersediaan).
4. H2 "SÉLECTION DE PROJETS": 7 proyek dengan tahun — "AROD" (2025), "TONY BET" (2024), "Les Raptors" (2024), "B2L" (2024), "NOYEE" (2023), "COTE BLEUE" (2023), "MESSIKA" (2023). Tombol/label "VOIR LE PROJET", "VOIR TOUS LES PROJETS". Pita pucat kosong besar antara bagian "Les Raptors" dan area "EMOTION FIRST" / awards.
5. H2 "MA VISION" + stats: "10+ ANNEES D’EXPÉRIENCE", "50+ PROJETS REALISES", "20+ CLIENTS SATISFAITS", "10 RECOMPENSES & DISTINCTIONS". Visi: satu dekade kerja lintas luxury, fashion, dan teknologi, mengarah ke pengalaman yang khas dan berkesan.
6. H2 "MES SERVICES": 6 layanan bernomor — 1. IDENTITÉ VISUELLE / 2. DESIGN D’INTERFACE / 3. INTERACTION & ANIMATION / 4. ART DIRECTION / 5. MOTION & 3D / 6. CREATIVE DEVELOPER — mencakup identitas, desain interface dan interaksi, art direction, motion/3D, dan creative development.
7. H2 "TEMOIGNAGES": 6 nama saja (lihat §7).
8. H2 "RÉCOMPENSES": "Awwwards", "CSSDA", "The FWA", "Behance"; entri "SOTD", "Honorable Mention", "FWA of the Day", "Site of the Month", "Developer Award", "Featured in Design Gallery" / "Featured in Graphic Design".
9. Footer (lihat §3).

## 6. HARGA & STATISTIK
- TIDAK ADA harga di halaman mana pun.
- Statistik: "10+ ANNEES D’EXPÉRIENCE", "50+ PROJETS REALISES", "20+ CLIENTS SATISFAITS", "10 RECOMPENSES & DISTINCTIONS".

## 7. DETAIL HOMEPAGE
- H1 (browser): "Designer freelance à Nantes, passionné par la création d'expériences sur-mesure, j'adopte une approche centrée sur l'émotion pour concevoir des projets authentiques."
- H1 kedua di footer: "Let's Talk."
- H2 (berurutan saat scroll): "PROJETS SÉLECTIONNÉS", "DISPONIBLE POUR FREELANCE", "SÉLECTION DE PROJETS", "MA VISION", "MES SERVICES", "TEMOIGNAGES", "RÉCOMPENSES".
- Display text: "Creative Designer", "SCROLL DOWN", "FREELANCE DESIGNER", "PARIS, FRANCE", "PORTFOLIO ©2025".
- Proyek (7, dengan tahun): "AROD" (2025), "TONY BET" (2024), "Les Raptors" (2024), "B2L" (2024), "NOYEE" (2023), "COTE BLEUE" (2023), "MESSIKA" (2023).
- Testimoni (nama saja): Antoine Rivière, Julie Martin, Marc Dupont, Sophie Laurent, Maxime Girard, Léa Fontaine — teks testimoni tidak dikutip.
- Loading: area potret hero dilaporkan 1 pending dan 1 unavailable pada load pertama; pada cek kedua 2 unavailable di area hero yang sama; di screenshot potret tetap samar terlihat di balik huruf biru (tampil redup, bukan kotak kosong yang jelas). Saat scroll proyek, 6 gambar sempat dilaporkan pending di koordinat sama dengan tinggi nol; tampilan kemudian melaporkan 7–15 gambar decoded dan 0 pending/unavailable — placeholder lazy-load saat sampling.
- Animasi/gerakan: tidak ada gerakan, autoplay, atau animasi yang terkonfirmasi dari screenshot statis; halaman tampak statis di tiap capture, konten terungkap saat scroll. Tidak ada video yang bermain.
- Reload: setelah satu reload URL dan judul sama, posisi scroll dipertahankan di footer, tanpa perubahan atau kegagalan yang terlihat di viewport footer.
- Cookie banner: TIDAK ADA banner atau teks terkait cookie.
- Video/iframe: TIDAK ADA video yang terlihat; TIDAK ADA iframe. 4 &lt;video&gt; bunny-bg__video di HTML mentah — tidak teramati di browser, tidak dibangun.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Portret hero | 1 pending + 1 unavailable (load pertama); 2 unavailable (cek kedua); potret samar terlihat di balik huruf biru (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | Menu | animation menuOpen/menuClose: var(--nav--menu-open-duration)/var(--nav--menu-close-duration) ease-in-out forwards — nilai literal tidak ditemukan di CSS/HTML | tidak tercatat (var(--nav--menu-open-duration), nilai tidak tercatat) | terverifikasi |
| 3 | Spin | animation spin .8s linear infinite ada di CSS | linear | terverifikasi |
| 4 | Transitions | transitions all .2s/.25s/.3s/.35s; all .25s cubic-bezier(.445, .05, .55, .95); all .35s cubic-bezier(.215, .61, .355, 1); opacity 0.3s linear ada di CSS | cubic-bezier(.445, .05, .55, .95) / cubic-bezier(.215, .61, .355, 1) / linear | terverifikasi |
| 5 | Gambar proyek | 6 gambar sempat pending di koordinat sama dengan tinggi nol (placeholder lazy-load); kemudian 7–15 decoded, 0 pending/unavailable (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 6 | Gerakan halaman | tidak ada gerakan/autoplay/animasi yang terkonfirmasi dari screenshot statis; konten terungkap saat scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 7 | Video background | 4 &lt;video&gt; bunny-bg__video (1920×1080, playsinline, muted) di HTML mentah; tidak teramati di browser (terverifikasi terminal) | tidak tercatat | terverifikasi |
| 8 | Lenis smooth scroll | Lenis smooth scroll (lenis.css 191 byte; Lenis 10× di HTML); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 9 | Halaman 404 | halaman 404 minimal dengan area kosong pucat besar di sekitar "PAGE NOT FOUND" (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | /contact redirect | /contact redirect ke homepage (terverifikasi observasi) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Tombol "MENU", "Let's Talk.", "VOIR LE PROJET", "VOIR TOUS LES PROJETS", "HOME" (di 404), "Retour en haut" (statis).
- Lenis smooth scroll (build memakai scroll-behavior smooth).
- TIDAK ADA cookie banner di build.

## 9. SUBPAGE
- /pricing — 404 minimal. Judul tab "Not Found". H1 "PAGE NOT FOUND"; H2s: none. Teks "The page you are looking for doesn't exist or has been moved"; tombol "HOME". TANPA navigasi, footer, harga, atau konten lain. Area kosong pucat besar di sekitar heading.
- /about — live, TANPA H1 berlabel. Judul tab "About". Headline dalam tanda kutip (bukan heading): "« Indépendant installé à Nantes et passionné par la création d'expériences digitales, j’adopte une approche centrée sur l’émotion pour concevoir des projets authentiques. »" H2s di atas: none. Potret di kiri, headline di kanan (1 gambar decoded di atas; tidak ada kegagalan load). Paragraf: sepuluh tahun pengalaman, klien luxury/fashion/teknologi, fokus emosi, detail, dan pengalaman digital yang khas. Lebih jauh di bawah: H2 "ARCHIVE (2022 - 2025)", "ARCHIVE (2021 - 2022)", "ARCHIVE (2018 - 2020)", dengan H3 "1. APPROCHE", "2. PHILOSOPHIE", "3. PARCOURS".
- /blog — 404 minimal, sama persis dengan /pricing (H1 "PAGE NOT FOUND", teks dan tombol "HOME" yang sama).
- /contact — redirect ke homepage (H1 homepage dan konten atas yang sama). Ditampilkan sebagai halaman homepage.
- /careers — 404 minimal, sama persis dengan /pricing.

## 10. FOOTER
- Lihat §3.

## 11. ALUR PENGGUNA
- Hero → proyek → visi/stats → layanan → testimoni → awards → footer "Let's Talk.". /pricing, /blog, /careers 404 minimal; /contact redirect ke homepage; /about live tanpa H1.

## 12. YANG BELUM PASTI
- H1 HTML mentah berbeda dari H1 browser: mentah menambahkan kata "sincères et" ("...concevoir des projets sincères et authentiques." — terverifikasi lewat curl 28 Nov 2026). Build mengikuti H1 BROWSER (per preseden Paperclip batch 152). Varian mentah dicatat di sini.
- H1 kedua footer "Let's Talk." ada di browser view tetapi TIDAK ADA di HTML mentah (hanya 1 H1 di HTML mentah) — dibangun sebagai H1 per observasi browser.
- 4 &lt;video&gt; bunny-bg__video (1920×1080, playsinline, muted) di HTML mentah — tidak teramati di browser; tidak dibangun.
- 0 iframe; 0 "cookie"; 0 "loader"; 0 "USD".
- H1 counts: 2/1/0/1/2/1 (index/pricing/about/blog/contact/careers — homepage 2 incl. footer "Let's Talk."; /contact 2 karena redirect ke homepage).
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 12.
