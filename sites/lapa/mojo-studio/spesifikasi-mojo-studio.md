# SPESIFIKASI REPLIKA — Forma Lab Group (#732, Lapa, batch 147)

## 1. IDENTITAS
- Situs: Forma Lab Group — https://formalabgroup.example
- Nomor: #732 (fase 2 Lapa)
- Folder: `lapa/mojo-studio/`
- Judul tab homepage: "Forma Lab Group - Agence de création de contenus à Paris"
- Meta description (terminal): "L’agence imagine, réalise et post-produit des contenus originaux et pertinents, toujours avec une pointe d’audace (c’est plus sympa)."

## 2. RINGKASAN
Forma Lab Group adalah agensi pembuatan konten di Paris. Homepage: hero teks display besar "WE ARE / Forma Lab Group / ORIGINAL / NICE / CONTENT" + H1 "AGENCE DE CRÉATION DE CONTENUS"; showreel video (tidak dapat diputar); latest projects (3); "NOS PROJETS" (5 proyek); kata-kata agensi "ÉCLAIRÉE / CRÉATIVE / INDÉPENDANTE"; CTA penutup; footer. Header sticky (blok kiri atas). Loader "ON Y EST (PRESQUE)" di tiap load/navigasi. Cookie dialog muncul setelah reload. TIDAK ADA harga. /pricing, /about, /blog, /careers semuanya 404 ("ERREUR 404"); /contact halaman nyata (redirect ke /contact/).

## 3. STRUKTUR NAVIGASI
- Header (fixed/sticky dalam efek — blok kiri atas yang sama tetap terlihat saat scroll): logo rainbow arcs + "Forma Lab Group". Nav bertumpuk vertikal kiri atas: "NOS PROJETS", "P’TIT COUP DE Forma Lab Group", "L’AGENCE", "NOS CLIENTS", "CONTACT". TIDAK ADA header button terpisah; "CONTACT" adalah nav link.
- TIDAK ADA section logo klien terpisah; "NOS CLIENTS" hanya muncul sebagai nav link.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #ffffff, #4199FD (biru), #1D2939 (teks gelap), #3680D3, #F04438 (merah), #667085 (abu), #EAECF0 (garis).
- Font (terminal): "Unbounded" (display), "Work Sans" (body).
- H1 (terminal): class home-cover__subtitle — body-14 (1.4rem, line-height 117%) / md:body-16 (1.6rem, letter-spacing -1px, line-height 125%, uppercase).
- Breakpoint (terminal): min-width 1024px (13×), 1200px (7×), 768px (6×), 1600px, 2560px. Radius tersering: 8px, 9999px, 4px, 50%. Ukuran teks tersering: 1.6rem, 14px, 3rem, 2rem, 5rem.

## 5. URUTAN SECTION HOMEPAGE
1. Hero: teks display besar "WE ARE" / "Forma Lab Group" / "ORIGINAL" / "NICE" / "CONTENT" (BUKAN heading di accessible view), diikuti H1 "AGENCE DE CRÉATION DE CONTENUS". Area gambar/placeholder abu persegi di kiri "NICE" di view akhir; panah bawah di bawah hero. TIDAK ADA hero button.
2. Showreel/video: area hitam besar, "Unable to play media." Teks di page: "PAUSE", "PLAY", "00:00", "SOUND OFF", "ON", "CLOSE".
3. Latest projects: "DERNIER PROJET" berulang; "NOUVELLES TENUES" (Courir), "ET PUIS, IL Y A 10 ANS." (Les Maisons des Femmes Restart), "L’IDÉE, C’EST VOUS." (LEGAL PLACE); masing-masing "DÉCOUVRIR".
4. "NOS PROJETS" (H2): 01 "CHRONODRIVUS TRANQUILLUS", "PUBLICITÉ / ALIMENTATION", "CHRONODRIVE"; 02 "HYDRA", "PUBLICITÉ / SOCIAL MEDIA / BEAUTÉ", "PATYKA"; 03 "35 MIN CHRONO", "PUBLICITÉ / MAISON", "WASH ME"; 04 "TRANSASWING - LAISSEZ VOUS PORTER", "PUBLICITÉ / SOCIAL MEDIA / MAISON", "LAFUMA"; 05 "TITANESQUE !", "PUBLICITÉ / SOCIAL MEDIA / MAISON", "BRICO DÉPÔT". Link: "TOUS NOS PROJETS".
5. Agency words: "ÉCLAIRÉE", "CRÉATIVE", "INDÉPENDANTE" (masing-masing berulang di page text).
6. Closing CTA: "BESOIN DE CONTENUS ? ON EST LÀ POUR ÇA." dan "BESOIN D’UN P’TIT COUP DE Forma Lab Group ?", link/tombol "Contactez-nous" dan "CONTACTEZ-NOUS".
7. Footer: baris "Forma Lab Group", "AGENCE DE CRÉATION DE CONTENUS", "PARIS"; link "MENTIONS LÉGALES", "CGV 2026", "CONTACT", "COOKIES", "BEAUCOUP CREDITS", "INSTAGRAM", "LINKEDIN" + nav footer berulang.

## 6. HARGA & STATISTIK
- TIDAK ADA harga di mana pun di homepage. TIDAK ADA statistik numerik.

## 7. DETAIL HOMEPAGE
- Loader: terlihat. Di load pertama dan tiap navigasi muncul teks "ON Y EST (PRESQUE)" di atas latar pucat dengan rainbow arcs besar; view pertama homepage sebagian besar blank putih di bawah header saat loader ada. Loader hilang setelah reload / setelah waktu singkat.
- Reload: reload diterapkan, tapi pembacaan berikutnya timeout/gagal ~4 menit (browser read error), lalu tab pulih saat navigasi berikutnya dicoba. Setelah reload homepage render penuh, termasuk cookie dialog.
- Video: terlihat tapi TIDAK diputar. Di bawah hero ada area video hitam besar; accessible view mencatat Video "Unable to play media." [disabled].
- Cookie dialog: tidak terlihat di screenshot load pertama; setelah reload terlihat kiri bawah di homepage dan di tiap sub-page, tidak ditutup. Teks persis: "Ce site utilise des cookies et vous permet de contrôler ceux que vous souhaitez activer." Tombol: "ACCEPTER" dan "PRÉFÉRENCES". Heading accessible: "Préférences concernant les cookies".
- Footer: TIDAK ADA copyright line terlihat.
- Gagal/slow load: video "Unable to play media."; beberapa thumbnail proyek mula-mula persegi abu/krem kosong dan baru load saat di-scroll; proyek 05 tampil sebagai persegi biru solid di satu view scroll; load pertama homepage sebagian besar blank; reload diikuti read timeout di atas, lalu pulih.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Loader "ON Y EST (PRESQUE)" | loader ada di HTML mentah (loader__title heading-50/md:heading-90); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Video showreel | 8 <video> di HTML mentah (loop, muted, playsinline); durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 3 | Hero display text | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 4 | Thumbnail proyek (blank → load saat scroll) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 5 | Header (sticky) | tidak tercatat (header sticky teramati; durasi tidak tercatat di CSS) | tidak tercatat | BELUM terverifikasi |
| 6 | Marquee / kata agensi | animation marquee var(--marquee-duration) linear infinite paused di CSS; nilai --marquee-duration tidak tercatat | linear | terverifikasi |
| 7 | Spin | animation spin 2s linear infinite ada di CSS | linear | terverifikasi |
| 8 | Hover tombol/link | transition all 0.3s ease-in ada di CSS | ease-in | terverifikasi |
| 9 | Cookie dialog | tidak tercatat | tidak tercatat | tidak terverifikasi |
| 10 | Kartu proyek (hover) | transition transform .5s var(--back-out) ada di CSS | cubic-bezier(0.34, 1.56, 0.64, 1) | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Loader: overlay "ON Y EST (PRESQUE)" + rainbow arcs; menghilang setelah load (JS, ~600ms setelah load).
- Video showreel: panel hitam berlabel (BUKAN <video>) dengan status "Unable to play media." dan kontrol teks "PAUSE", "PLAY", "00:00", "SOUND OFF", "ON", "CLOSE".
- Cookie dialog: kiri bawah, "ACCEPTER" / "PRÉFÉRENCES" menyembunyikan dialog di replika.
- Thumbnail proyek: dibangun sebagai panel berlabel (gambar asli tidak dipakai).

## 9. SUBPAGE
- /pricing — 404. Judul: "Page not found - Forma Lab Group". TIDAK ADA redirect; URL tetap /pricing. Teks terlihat: stiker "ERREUR 404" dan "OUPS", tombol/link "PAGE D’ACCUEIL". TIDAK ADA harga. Teks loader "ON Y EST (PRESQUE)" juga muncul di load ini.
- /about — 404. Judul: "Page not found - Forma Lab Group". TIDAK ADA redirect. H1: "ERREUR 404". Layout 404 sama dengan /pricing, dengan "PAGE D’ACCUEIL".
- /blog — 404. Judul: "Page not found - Forma Lab Group". TIDAK ADA redirect. H1: "ERREUR 404". Layout 404 sama, dengan "PAGE D’ACCUEIL".
- /contact — halaman nyata. URL redirect ke trailing-slash https://formalabgroup.example Judul: "Contact - Forma Lab Group - Agence de création de contenus à Paris". Teks atas terlihat: "UN PETIT MOT DOUX" dan "ON EST LÀ POUR VOUS ÉCOUTER…". TIDAK ADA H1 di accessible view halaman ini. Detail kontak: "hello@formalabgroup.example", "4, RUE DES ORMEAUX", "75011 PARIS", "01 83 64 76 16", plus "INSTAGRAM" dan "LINKEDIN". Form terlihat di atas (field tidak bernama di accessible view) dengan dropdown "VOUS ÊTES ?", "AGENCE DE COM", "JE SUIS…", "UNE MARQUE", "UN INDÉPENDANT", "UN AUTRE STUDIO", catatan "Ce site est protégé par reCAPTCHA et la politique de confidentialité et les conditions d’utilisation de Google s’appliquent.", tombol "ENVOYER". Cookie dialog juga ada di sini.
- /careers — 404. Judul: "Page not found - Forma Lab Group". TIDAK ADA redirect; URL tetap /careers. H1: "ERREUR 404". Layout 404 sama, dengan "PAGE D’ACCUEIL".

## 10. FOOTER
- Lihat §7. "Forma Lab Group", "AGENCE DE CRÉATION DE CONTENUS", "PARIS"; "MENTIONS LÉGALES", "CGV 2026", "CONTACT", "COOKIES", "BEAUCOUP CREDITS", "INSTAGRAM", "LINKEDIN"; nav footer berulang. TIDAK ADA copyright line.

## 11. ALUR PENGGUNA
- Hero → Showreel → Latest projects → NOS PROJETS → Agency words → CTA → Footer.
- /pricing, /about, /blog, /careers → 404 "ERREUR 404" dengan link "PAGE D’ACCUEIL" ke homepage; /contact → halaman kontak nyata.

## 12. YANG BELUM PASTI
- Apakah header benar-benar sticky secara teknis — blok kiri atas yang sama tetap terlihat saat scroll (sticky dalam efek).
- Apakah video showreel bisa diputar — dilaporkan "Unable to play media." [disabled] di browser observasi; 8 elemen <video> di HTML mentah (loop, muted, playsinline) TIDAK dibangun sebagai video.
- Nilai --marquee-duration tidak ada di CSS yang terdownload; animasi marquee tercatat sebagai "paused" di CSS.
- Reload diikuti read timeout ~4 menit di browser observasi — bukan bagian dari situs; tidak dibangun.
- TIDAK ADA harga di situs ini — tidak ada masalah mata uang.
- H1 counts: 1/1/1/1/0/1 (index/pricing/about/blog/contact/careers — contact tanpa H1).
- §8A counts: 10 baris (4V/4B/2X); sel Durasi/Easing terisi: 11.
