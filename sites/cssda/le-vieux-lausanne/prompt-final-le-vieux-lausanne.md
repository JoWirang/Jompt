# Prompt Final — Clearway House (batch 232, #1159)

Situs: https://clearwayhouse.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 — TERMINAL DIBLOKIR (halaman tantangan/splash).

## Ringkasan
- Homepage: splash putih se-viewport "Le Clearway House - Clearway House" (outline) menutupi konten >5 detik, hilang setelah penantian 5 detik saat reload; modal hitam "BIENVENUE" menetap di tengah di semua posisi scroll (RÉSERVER / DÉCOUVRIR + ×); banner cookie bawah; bar pengumuman Chalet Hydda; header "MENU" + logo + "RÉSERVER".
- Hero foto meja restoran + H1 SEEN SEBAGIAN (fragmen terlihat; teks lengkap dari listing: "Le Clearway House: 4 ambiances dans une bâtisse historique construite en 1795") + 5 tautan kartu menu.
- H2 seri video listing-only + 5 H3 episode listing-only + 5 panel iframe; H2 "Bienvenue au Restaurant du Clearway House, Chalet Hydda, Bar Giraf, Les Jardins et La Salle H!" listing-only; H2 "Le restaurant du Clearway House" listing-only; H2 "Chalet Hydda" + H2 "Hydda, signifie chalet en suédois" + H3 "Uniquement disponible en période hivernale" listing-only; H2 "giraf bar logo" listing-only; H2 "Crowded Bar Since 1987" SEEN sebagian; H2 "Les Jardins" SEEN; H2 "L'afterwork de l'été à la cité" SEEN; H2 "Salle de banquet et conférence Une salle de conférence ou de fêtes pour toutes vos occasions" SEEN; H2 "L'Actualité" SEEN + 3 H3 kartu berita SEEN sebagian (terpotong di listing — teks listing apa adanya); H2 "Plongez dans l'univers du Clearway House" SEEN sebagian.
- TANPA harga; TANPA nama testimoni (agregat 4.5 / 1624 Reviews / Google, Facebook, Trip Advisor). Footer: hello@clearwayhouse.example + 021 323 53 90 + Rue Pierre-Viret 6, 1003 Clearway House + © 2026 + ruler digital agency. 0 video HTML, 5 iframe. Pita abu-abu kosong besar.
- /pricing /about /blog /careers 404 Joomla yang sama; /contact REAL.

## Struktur halaman
- `index.html` — homepage (splash + modal + bar pengumuman + header + hero + H1 lengkap + 5 episode + H2 suasana + 3 kartu berita + statistik agregat + area kosong + footer).
- `pricing.html` — 404 Joomla (H1 "La page recherchée ne peut être affichée." + pencarian + "Page d'accueil" + "404 Article introuvable").
- `about.html` — 404 Joomla yang sama.
- `blog.html` — 404 Joomla yang sama.
- `contact.html` — REAL (H1 "Contact" + formulir + jam buka).
- `careers.html` — 404 Joomla yang sama.
- `style.css` — gaya (putih, aksen hijau, modal hitam).
- `script.js` — catatan (tanpa interaksi).

## Homepage
- Splash putih + panel catatan (>5 detik); modal hitam "BIENVENUE" + panel catatan (menetap); bar pengumuman; header.
- Hero foto (panel) + H1 lengkap + panel catatan (SEEN sebagian); 5 tautan kartu menu.
- H2 seri video listing-only + 5 H3 episode listing-only + 5 panel iframe (JoomlaWorks AllVideos Player).
- H2 "Bienvenue au Restaurant du Clearway House, Chalet Hydda, Bar Giraf, Les Jardins et La Salle H!" + ringkasan; H2 "Le restaurant du Clearway House" + ringkasan; H2 "Chalet Hydda" + H2 "Hydda, signifie chalet en suédois" + H3 "Uniquement disponible en période hivernale" + ringkasan; H2 "giraf bar logo".
- H2 "Crowded Bar Since 1987" + ringkasan; H2 "Les Jardins" + ringkasan; H2 "L'afterwork de l'été à la cité" + ringkasan; H2 "Salle de banquet et conférence Une salle de conférence ou de fêtes pour toutes vos occasions" + ringkasan.
- H2 "L'Actualité" + 3 H3 kartu berita SEEN sebagian (terpotong di listing — teks listing apa adanya + panel catatan); H2 "Plongez dans l'univers du Clearway House" + ringkasan.
- Statistik agregat (BUKAN testimoni); panel area kosong; footer.

## Sub-halaman
- /pricing, /about, /blog, /careers: 404 Joomla — H1 "La page recherchée ne peut être affichée." + "Rechercher" / "Recherche…" + "Page d'accueil" + "404 Article introuvable" + "TPL_PROTOSTAR_BACKTOTOP". Tab title "Erreur: 404 Article introuvable".
- /contact: REAL — H1 "Contact" + formulir "Prénom et Nom*" / "Email*" / "Téléphone*" / "Message*" + checkbox privasi + "Envoyer" + alamat/telepon/email + jam buka (Selasa–Jumat 11:30–14:00 dan 18:00–22:00, Sabtu 11:30–22:00, Minggu 11:30–15:00); reservasi <8 orang hanya lewat telepon. Tab title "Clearway House".

## Media dan animasi — ringkasan
- Video: 0 di listing; mentah BELUM TERAMATI. Iframe: 5 di listing ("JoomlaWorks AllVideos Player"); mentah BELUM TERAMATI.
- Animasi teramati browser: splash >5 detik; modal menetap. Loader, transisi, keyframes BELUM TERAMATI (terminal diblokir).

## Warna dan tipografi (terukur dari terminal)
- TERMINAL DIBLOKIR — font dan warna token BELUM TERAMATI.
- `prefers-reduced-motion`: BELUM TERAMATI.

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

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearwayhouse.example — dicek terminal 29 Nov 2026.
- **TERMINAL DIBLOKIR — halaman tantangan/splash.** Homepage mentah yang terunduh (12.156 byte) adalah halaman splash self-contained (inline style saja, JS obfuscated + `setTimeout(... window.location.reload(), 5000)`), BUKAN konten situs. Tidak ada href CSS, tidak ada H1 di HTML mentah. Nilai CSS TIDAK bisa diambil; BELUM TERAMATI. Tidak ada bypass.
- Font: BELUM TERAMATI. Warna token: BELUM TERAMATI (teks splash hijau `rgba(38,122,72,0.86)` adalah milik halaman tantangan, bukan CSS situs).
- Durasi & easing: hanya splash >5 detik dan modal menetap (teramati browser, dipertahankan per aturan Moy).
- Keyframes: BELUM TERAMATI. Layout: BELUM TERAMATI. Loader: BELUM TERAMATI. `prefers-reduced-motion`: BELUM TERAMATI.
- Yang BELUM TERAMATI: semua nilai CSS (terminal diblokir); H1 mentah, video/iframe mentah, jumlah gambar mentah (halaman tantangan bukan data situs).
