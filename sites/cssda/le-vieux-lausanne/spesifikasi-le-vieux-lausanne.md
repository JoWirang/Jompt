# Spesifikasi — Clearway House (batch 232, #1159)

Situs: https://clearwayhouse.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 — TERMINAL DIBLOKIR (halaman tantangan/splash).

## §1 Ringkasan
- Splash putih se-viewport "Le Clearway House - Clearway House" (outline) menutupi semua konten >5 detik pada pemuatan pertama, hilang setelah penantian 5 detik saat reload.
- Modal hitam "BIENVENUE" di tengah MENUTUPI pusat setiap bagian di semua posisi scroll, tidak pernah ditutup (tombol "RÉSERVER" / "DÉCOUVRIR" + "×").
- Banner cookie bawah "We use cookies to improve your experience." + "Mentions légales" / "I Accept" (sebelum reload; tidak terlihat di tampilan atas setelah reload).
- Bar pengumuman (Chalet Hydda buka 1 Desember sampai akhir Februari + ruang privat — diringkas); header "MENU" kiri + logo tengah + "RÉSERVER" kanan.
- Hero foto meja restoran + H1 SEEN SEBAGIAN (tertutup modal — fragmen "Le Vie…", "bât…", "…ns une", "795"; teks lengkap dari listing: "Le Clearway House: 4 ambiances dans une bâtisse historique construite en 1795" — build teks lengkap + panel catatan) + tautan "Carte Clearway House" / "Carte Chalet Hydda" / "Carte Bar Giraf" / "Carte Les Jardins" / "Carte Salle H".
- Nav/footer: Le Clearway House / Chalet Hydda / Bar Giraf / Les Jardins / Salle H / L'Actualité / Contact.
- H2 seri video "L'héritage du Goût - Une série sur l'histoire du Clearway House" listing-only + 5 H3 episode listing-only (Episode 05 - La Giraf / 04 - In Vino Veritas / 03 - L'art de recevoir / 02 - La Famille / 01 - La Cuisine); H2 "Bienvenue au Restaurant du Clearway House, Chalet Hydda, Bar Giraf, Les Jardins et La Salle H!" listing-only; H2 "Le restaurant du Clearway House" listing-only; H2 "Chalet Hydda" + H2 "Hydda, signifie chalet en suédois" + H3 "Uniquement disponible en période hivernale" listing-only; H2 "giraf bar logo" listing-only; H2 "Crowded Bar Since 1987" SEEN sebagian; H2 "Les Jardins" SEEN; H2 "L'afterwork de l'été à la cité" SEEN; H2 "Salle de banquet et conférence Une salle de conférence ou de fêtes pour toutes vos occasions" SEEN; H2 "L'Actualité" SEEN; H2 "Plongez dans l'univers du Clearway House" SEEN sebagian; 3 H3 kartu berita SEEN sebagian (listing memotong heading — teks listing apa adanya: "Le Chalet Hydda ouvrira ses portes dès le 1er décembre – disponible jusqu'à fin février. Contactez-n…", "À la recherche d'une salle privatisée pour vos événements? Conférence suivi d'un apéritif? Repas d'a…", "Pour plus d'infos sur nos prochaines soirées au bar et au restaurant, suivez-nous").
- TANPA harga di mana pun; TANPA nama testimoni (hanya agregat "4.5", "1624 Reviews", "(Google, Facebook, Trip Advisor)" — dibangun sebagai statistik agregat, BUKAN testimoni).
- Footer: email hello@clearwayhouse.example + telepon 021 323 53 90 + alamat "Rue Pierre-Viret 6", "1003 Clearway House" + "© 2026 Clearway House" + "Mentions légales" / "CGV" / "Politique de confidentialité" + "ruler digital agency".
- 0 video HTML, 5 iframe "JoomlaWorks AllVideos Player" (embed YouTube, satu per episode); pita abu-abu kosong besar di beberapa posisi scroll (area kosong, bukan kegagalan terkonfirmasi).
- /pricing /about /blog /careers 404 template Joomla yang sama; /contact REAL (H1 "Contact" + formulir + alamat/telepon/email + jam buka; reservasi <8 orang hanya lewat telepon).

## §2 Struktur halaman
- `index.html` — homepage (splash + modal "BIENVENUE" + bar pengumuman + header + hero foto + H1 lengkap + kartu menu + 5 episode video + H2 suasana + 3 kartu berita + statistik agregat + area kosong + footer).
- `pricing.html` — 404 Joomla (H1 "La page recherchée ne peut être affichée." + pencarian + "Page d'accueil" + "404 Article introuvable").
- `about.html` — 404 Joomla yang sama.
- `blog.html` — 404 Joomla yang sama.
- `contact.html` — REAL (H1 "Contact" + formulir + alamat/telepon/email + jam buka).
- `careers.html` — 404 Joomla yang sama.
- `style.css` — gaya (putih, aksen hijau, modal hitam).
- `script.js` — catatan (tanpa interaksi).

## §3 Homepage
- Splash putih se-viewport: "Le Clearway House - Clearway House" (outline) + panel catatan (>5 detik).
- Modal hitam "BIENVENUE" + tombol RÉSERVER / DÉCOUVRIR + × + panel catatan (menetap, tidak ditutup).
- Bar pengumuman: Chalet Hydda 1 Desember–akhir Februari + ruang privat (diringkas).
- Header: "MENU" kiri + logo tengah + "RÉSERVER" kanan.
- Hero: panel foto meja restoran; H1 lengkap + panel catatan (SEEN sebagian, tertutup modal); tautan 5 kartu menu.
- H2 "L'héritage du Goût - Une série sur l'histoire du Clearway House" listing-only + 5 H3 episode listing-only + 5 panel iframe (satu per episode).
- H2 "Bienvenue au Restaurant du Clearway House, Chalet Hydda, Bar Giraf, Les Jardins et La Salle H!" listing-only + ringkasan.
- H2 "Le restaurant du Clearway House" listing-only + ringkasan.
- H2 "Chalet Hydda" + H2 "Hydda, signifie chalet en suédois" + H3 "Uniquement disponible en période hivernale" listing-only + ringkasan.
- H2 "giraf bar logo" listing-only.
- H2 "Crowded Bar Since 1987" SEEN sebagian + ringkasan; H2 "Les Jardins" SEEN + ringkasan; H2 "L'afterwork de l'été à la cité" SEEN + ringkasan; H2 "Salle de banquet et conférence Une salle de conférence ou de fêtes pour toutes vos occasions" SEEN + ringkasan.
- H2 "L'Actualité" SEEN + 3 H3 kartu berita SEEN sebagian (terpotong di listing — teks listing apa adanya: "Le Chalet Hydda ouvrira ses portes dès le 1er décembre – disponible jusqu'à fin février. Contactez-n…", "À la recherche d'une salle privatisée pour vos événements? Conférence suivi d'un apéritif? Repas d'a…", "Pour plus d'infos sur nos prochaines soirées au bar et au restaurant, suivez-nous").
- H2 "Plongez dans l'univers du Clearway House" SEEN sebagian + ringkasan.
- Statistik agregat: 4.5 · 1624 Reviews · (Google, Facebook, Trip Advisor) — BUKAN testimoni.
- Panel area kosong (pita abu-abu besar).
- Footer: nav + email + telepon + alamat + © 2026 + kebijakan + ruler digital agency.

## §4 Sub-halaman
- /pricing, /about, /blog, /careers: 404 template Joomla yang sama — H1 "La page recherchée ne peut être affichée." + kotak pencarian "Rechercher" / "Recherche…" + tombol "Page d'accueil" + "404 Article introuvable" + string "TPL_PROTOSTAR_BACKTOTOP" di footer. Tab title "Erreur: 404 Article introuvable".
- /contact: REAL — H1 "Contact" + formulir "Prénom et Nom*" / "Email*" / "Téléphone*" / "Message*" + checkbox privasi + "Envoyer" + alamat/telepon/email + jam buka Le Clearway House Selasa–Jumat 11:30–14:00 dan 18:00–22:00, Sabtu 11:30–22:00, Minggu 11:30–15:00; catatan: reservasi <8 orang hanya lewat telepon. Tab title "Clearway House".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing (0 video HTML); mentah BELUM TERAMATI. Iframe: 5 di listing ("JoomlaWorks AllVideos Player", embed YouTube, satu per episode); mentah BELUM TERAMATI.
- Animasi teramati browser: splash putih menutupi konten >5 detik pada pemuatan pertama, hilang setelah penantian 5 detik saat reload. Tidak ada gerakan lain yang jelas.
- Loader: BELUM TERAMATI (terminal diblokir).
- PageDown tidak menggerakkan viewport saat splash tampil.

## §6 Warna dan tipografi (terukur dari terminal)
- TERMINAL DIBLOKIR — font dan warna token BELUM TERAMATI (halaman tantangan bukan data situs).
- Warna yang terlihat di halaman tantangan: teks splash hijau `rgba(38,122,72,0.86)` — dicatat di sini, BUKAN nilai CSS situs.

## §7 Animasi — ringkasan
- Keyframes: BELUM TERAMATI (terminal diblokir).
- Durasi terukur: splash >5 detik (teramati browser); modal "BIENVENUE" menetap (teramati browser).
- Transisi: BELUM TERAMATI (terminal diblokir).
- Loader: BELUM TERAMATI (terminal diblokir).
- Header: posisi BELUM TERAMATI (terminal diblokir).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Splash putih | >5 detik (teramati browser) | tidak tercatat | Terverifikasi |
| 2 | Modal "BIENVENUE" menetap di tengah | Modal "BIENVENUE" menetap di tengah (tidak pernah ditutup) | Modal "BIENVENUE" menetap di tengah (tidak pernah ditutup) | Terverifikasi |
| 3 | 0 `<video>` di listing browser | 0 `<video>` di listing browser | 0 `<video>` di listing browser | Terverifikasi |
| 4 | 5 `<iframe>` di listing browser (JoomlaWorks AllVideos Player) | 5 `<iframe>` di listing browser (JoomlaWorks AllVideos Player) | 5 `<iframe>` di listing browser (JoomlaWorks AllVideos Player) | Terverifikasi |
| 5 | H1 SEEN sebagian (tertutup modal) | H1 SEEN sebagian (tertutup modal) | H1 SEEN sebagian (tertutup modal) | Terverifikasi |
| 6 | PageDown tidak menggerakkan viewport saat splash tampil | tidak tercatat (anomali scroll, tanpa durasi) | tidak tercatat (anomali scroll, tanpa durasi) | Terverifikasi |
| 7 | Elemen loader | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |
| 8 | `prefers-reduced-motion` di CSS | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |
| 9 | Posisi header di CSS | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |
| 10 | Transisi di CSS | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |

§8A counts: V=6, B=4, X=0. Filled: 5/20.

## §9 Media
- Video: 0 di listing; mentah BELUM TERAMATI. Iframe: 5 di listing ("JoomlaWorks AllVideos Player"); mentah BELUM TERAMATI. Gambar mentah: BELUM TERAMATI.

## §10 Testimoni
- Tidak ada bagian testimoni di homepage; tidak ada nama testimoni. Agregat "4.5", "1624 Reviews", "(Google, Facebook, Trip Advisor)" dibangun sebagai statistik agregat, BUKAN testimoni.

## §11 Harga
- TANPA harga di mana pun di homepage.

## §12 Catatan dan perbedaan
- **Raw HTML (terminal):** TERMINAL DIBLOKIR — homepage mentah adalah halaman tantangan/splash (12.156 byte, self-contained, inline style saja, JS obfuscated + `setTimeout(... window.location.reload(), 5000)`), TANPA href CSS, TANPA H1 di HTML mentah. CSS situs utama TIDAK dapat dijangkau dari HTML ini → nilai CSS BELUM TERAMATI; jangan dipakai.
- **Raw vs browser — video/iframe:** tidak dapat dibandingkan (terminal diblokir).
- **Splash vs situs:** inline style halaman tantangan memuat `.spinner{animation: spin 1s ease-out}` — itu milik halaman tantangan, BUKAN animasi situs; tidak dipakai sebagai nilai §8A situs.
- **Tab title:** homepage "Clearway House - 4 ambiances dans une bâtisse historique construite en 1795"; /pricing, /about, /blog, /careers "Erreur: 404 Article introuvable"; /contact "Clearway House".
- **§8A counts:** V=6, B=4, X=0. Filled: 5/20.
