# SPESIFIKASI REPLIKA — Clearway 34 (#821, Lapa, batch 165)

## 1. IDENTITAS
- Situs: Clearway 34 — https://clearway34.example
- Nomor: #821 (fase 2 Lapa)
- Folder: `lapa/Clearway 34/`
- Judul tab homepage: "Clearway 34 | Custom home builder"

## 2. RINGKASAN
Clearway 34 adalah custom home builder residensial (Quebec, Kanada) — rumah custom berkelanjutan, renovasi lengkap, dan ekstensi. Homepage (redirect / → /en): H1 "Clearway 34 Construction"; hero foto aerial rumah modern dengan kolam + tombol "PLAY" (elemen video "Unable to play media." — TIDAK dibangun sebagai video); proyek MaisonArt 02 (2024), Wilson 01 (2026), Rock Island 07 (2020); galeri; 3 layanan; sejarah (didirikan 2017 oleh tiga bersaudara Alexandre, Nicolas, Louis Clearway 34; warisan ayah Paul Clearway 34); stats 200+ / 98% / 25 years / 4.9/5. Kelima sub-path redirect ke /fr/... dan 404 ("Oops." / "Erreur 404") dengan template Prancis yang sama. Cookie dialog EN di homepage, FR di halaman 404. TIDAK ADA harga di mana pun. 0 &lt;video&gt; di HTML mentah.

## 3. STRUKTUR NAVIGASI
- Header (EN): logo "Clearway 34"; link "Gallery", "Projects", "Services", "About", "Contact", "Français".
- Header (FR, halaman 404): "Galerie", "Projets", "Services", "À propos", "Contact", "English".
- Footer: "438 837-5531", "hello@clearway34.example", "75, rue Pacifique est Bromont (Québec) J2L 1J4", "Clearway 34 Construction © 2026", "Site web par Locomotive", "Mentions légales", plus "Facebook", "LinkedIn", "Instagram". Giant wordmark "Clearway 34" di atas footer.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS Astro): putih; teks gelap; aksen tidak tercatat spesifik di CSS yang diambil (token warna tidak diekstrak — CSS 78.438 byte, nilai warna tersebar di utility).
- Font (terminal): "GT America", GT America, sans-serif (fallback sistem: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial).
- Ukuran teks (terminal): 16px, 10px, 12px, 15px, 18px, 14px, 11px, 40px (jarang di CSS). Breakpoint: max-width 1023 / min-width 1024; 640. Radius: 6px, 8px, 50%, 100%. prefers-reduced-motion: 1 aturan.
- Easing tersering (terminal): ease-out (66×), ease (13×), ease-in (5×); var --ease-out-quad cubic-bezier(.25,.46,.45,.94), --ease-out-expo cubic-bezier(.19,1,.22,1), --ease-out-cubic cubic-bezier(.33,1,.68,1).

## 5. URUTAN SECTION HOMEPAGE
1. Hero: foto aerial rumah modern dengan kolam di antara pepohonan musim gugur (panel berlabel); tombol "PLAY" di tengah; elemen video "Unable to play media." (panel catatan — bukan video). H1 "Clearway 34 Construction".
2. Intro (H2, kalimat panjang): "Specializing in residential construction, Clearway 34 creates sustainable homes that combine quality, innovation, and expertise. With an approach focused on excellence and attention to detail, we build living spaces designed to stand the test of time."
3. Proyek (H2 "Nos réalisations"; H2 "Explore our projects"): "MaisonArt 02" (2024), "Wilson 01" (2026) — masing-masing "New House"; "Rock Island 07" (2020) di dekat footer, juga "New House". Tombol "Discover our projects", "Explore our projects".
4. Galeri (tombol "EXPLORE THE GALLERY"): foto interior dan eksterior tersusun di sekitar logo Clearway 34.
5. Layanan (H2 "The art of building Unique homes"): "New construction", "Complete renovation", "Extension" — ringkasan: turnkey custom-home building; renovasi lengkap rumah, kondominium, dan properti komersial; ekstensi untuk memperluas rumah.
6. Sejarah (H2 "Your vision, our mission"; H2 "A history of trust and knowledge"): bisnis keluarga didirikan 2017 oleh tiga bersaudara Alexandre, Nicolas dan Louis Clearway 34, meneruskan warisan ayah mereka, Paul Clearway 34.
7. Stats: "200+" / "Houses built"; "98%" / "Customer satisfaction"; "25 years" / "experience in construction"; "4.9 /5" / "Client average score (Google review)".
8. CTA: "START A PROJECT", "CONTACT US", "LET'S TALK".
9. Footer (lihat §3) + giant wordmark "Clearway 34".

## 6. HARGA & STATISTIK
- TIDAK ADA harga di halaman mana pun.
- Stats: 200+ Houses built; 98% Customer satisfaction; 25 years experience in construction; 4.9 /5 Client average score (Google review).

## 7. DETAIL HOMEPAGE
- H1: "Clearway 34 Construction" (class sr-only di HTML mentah — tersembunyi visual, tetap H1).
- H2: kalimat intro panjang; "Nos réalisations"; "Explore our projects"; "The art of building Unique homes"; "Your vision, our mission"; "A history of trust and knowledge".
- Loading: saat load pertama DAN segera setelah reload, viewport di bawah header blank putih (0 gambar HTML decoded saat itu); hero muncul kemudian. Ada pita putih kosong besar, terutama antara caption "MaisonArt 02" dan "Explore our projects", dan di atas giant wordmark footer "Clearway 34". Setelah reload, tampak giant wordmark "Clearway 34" di atas gambar aerial — konsisten dengan intro/loading treatment. Selain itu gambar ter-decode (0 pending, 0 unavailable di tampilan yang dicek).
- Animasi/gerakan: tidak ada autoplay atau video bergerak yang teramati. Layout berubah saat scroll: hero dan gambar proyek pinned/shifted saat halaman bergerak; foto galeri reposition di sekitar logo tengah; label "SEE" muncul di atas gambar "Rock Island 07" dekat footer.
- Reload: satu reload dilakukan; URL dan judul sama; posisi scroll kembali ke footer; cookie dialog muncul lagi.
- Cookie dialog: di kanan bawah saat load pertama dan setelah reload; TIDAK ditutup. Heading "Privacy respect"; isi diringkas (meminta persetujuan cookie tambahan untuk meningkatkan pengalaman situs dan konten/iklan personal); tombol "Accept", "Decline", "Preferences", "Legal page", close "×".
- Video/iframe: elemen video hero ada di halaman dengan kontrol disabled "Unable to play media." dan gambar diam aerial sebagai gantinya; tombol "PLAY" terlihat di tengah. Tidak ada video yang diputar; TIDAK ADA iframe. 0 &lt;video&gt; di HTML mentah (elemen video di-inject JS — dicatat di §12).
- TIDAK ADA section testimoni atau nama testimoni di homepage.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero/project images pinned/shifted on scroll | pinned/shifted saat scroll (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Gallery photos reposition around logo | reposition saat scroll (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Transform transitions (CSS) | transition transform 1.6s dan .5s cubic-bezier(.19,1,.22,1) ada di CSS | cubic-bezier(.19,1,.22,1) | terverifikasi |
| 4 | Opacity transition (CSS) | transition opacity .3s cubic-bezier(.25,.46,.45,.94) ada di CSS | cubic-bezier(.25,.46,.45,.94) | terverifikasi |
| 5 | Background-color transitions (CSS) | transition background-color .15s/.25s ada di CSS | tidak tercatat | terverifikasi |
| 6 | Cookie modal transition (CSS) | transition .25s/.35s (var --cc-modal-transition-duration) ada di CSS | tidak tercatat | terverifikasi |
| 7 | Intro/loading blank white | viewport blank putih saat load pertama dan setelah reload, hero muncul kemudian (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 8 | Hero video | 0 <video> di HTML mentah; elemen video browser "Unable to play media." — tidak dibangun sebagai video | tidak tercatat | terverifikasi |
| 9 | Label "SEE" over Rock Island 07 | muncul saat scroll (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 10 | Cookie di HTML mentah | 3 "cookie" di HTML mentah (terverifikasi); heading "Privacy respect" tidak ada di HTML mentah (JS-rendered) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Tombol "PLAY" hero (statis — video tidak diputar; panel catatan "Unable to play media.").
- Cookie dialog: tombol "Accept"/"Decline"/"Preferences" menutup dialog (interaksi replika); "Legal page" dan "×" statis.
- Semua gambar sebagai panel berlabel (bukan &lt;img&gt;).
- Tombol "EXPLORE THE GALLERY", "Discover our projects", "Explore our projects", "START A PROJECT", "CONTACT US", "LET'S TALK" (statis).

## 9. SUBPAGE
- /pricing — redirect ke /fr/pricing, 404. Title "Clearway 34 | Constructeur de maisons personnalisées". H1 "Oops."; tanpa H2; teks "Erreur 404". Body: ringkasan sejarah keluarga yang sama (didirikan 2017 oleh Alexandre, Nicolas dan Louis Clearway 34; warisan Paul Clearway 34); tombol "PAGE D'ACCUEIL"; teaser proyek "Parcours" ("20", "2021", "Maison Neuve") di kaki viewport. Nav Prancis; footer sama. Cookie dialog FR ("Respect de la vie privée"; "Accepter", "Refuser", "Préférences", "Page légale", "×"). Area putih kosong besar di atas dan di samping "Oops."; kolom kanan sebagian besar kosong, hanya mark Clearway 34 di kakinya. 1 gambar decoded, 0 pending, 0 unavailable.
- /about — sama persis dengan /pricing (redirect /fr/about, H1 "Oops.", "Erreur 404", template Prancis yang sama).
- /blog — sama persis (redirect /fr/blog).
- /contact — sama persis (redirect /fr/contact).
- /careers — sama persis (redirect /fr/careers).

## 10. FOOTER
- Lihat §3. Giant wordmark "Clearway 34" di atas footer.

## 11. ALUR PENGGUNA
- / → /en (homepage). /pricing, /about, /blog, /contact, /careers → /fr/... (404 Prancis yang sama).

## 12. YANG BELUM PASTI
- 0 &lt;video&gt; di HTML mentah, tetapi browser melihat elemen video hero dengan kontrol disabled "Unable to play media." — elemen video di-inject JS; tidak dibangun sebagai video; panel catatan di build.
- H1 "Clearway 34 Construction" memakai class sr-only di HTML mentah (tersembunyi visual) — build menampilkan H1 sebagai teks (sesuai observasi browser yang membacanya sebagai H1).
- Heading cookie "Privacy respect" tidak ada di HTML mentah (JS-rendered) — build memakai teks dari observasi browser.
- 14 &lt;img&gt; di HTML mentah; 0 iframe; 3 "cookie"; 0 "loader"; 0 "USD".
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (7V/3B/0X); sel Durasi/Easing terisi: 9.
