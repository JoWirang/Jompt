# Prompt Final — Beacon Labs 691 Francéclat (#1020, batch 204)

Replika website Beacon Labs 691 Francéclat (https://beaconlabs691.example) — event 02–05 Oktober 2026 di Jardin des Tuileries, Paris: panggung baru kreatif bijouterie-joaillerie Prancis (Francéclat, patronase Emmanuel Macron), khusus profesional. Homepage panjang dengan scroll-driven reveal: hero blob gradien, 5 espaces, La Scène Centrale (24 merek), peta interaktif, Monographie du Bijou, Conversations, Photographies, Librairie, À propos, partenaires, footer newsletter. SEMUA 5 sub-halaman adalah 404 yang sama (tanpa H1).

## Struktur
- index.html: nav ("LA SCÈNE CENTRALE" / "LA CARTOGRAPHIE" / "LA MONOGRAPHIE DU BIJOU" / "LES CONVERSATIONS" / "LES PHOTOGRAPHIES" / "LA LIBRAIRIE" / "À PROPOS" / "LES PARTENAIRES" / "FR" / "Obtenir mon pass") + hero (panel blob gradien + H1 "La nouvelle scène créative de la bijouterie – joaillerie française" + "02-05 OCTOBRE 2026" / "JARDIN DES TUILERIES" / "ACCÈS AU NIVEAU DU 208, RUE DE RIVOLI 75001 PARIS" / "DU VENDREDI 02 OCTOBRE AU LUNDI 05 OCTOBRE" + intro diringkas + panel catatan hero) + H2 "5 espaces scénographiés pour une expérience immersive" + kutipan 5 espaces + H2 "La Scène Centrale" (H3 "Bijouterie de mode" 8 H4 + H3 "Bijouterie joaillerie" 16 H4 + panel catatan tile kosong) + H5 "CARTE INTERACTIVE DE LA BIJOUTERIE – JOAILLERIE" + 2 paragraf peta + "THE JEWELRY MAP" + panel peta (legenda TYPE/SECTOR/ACCESS + "© OpenStreetMap contributors © CARTO" + panel catatan watermark) + H2 "La Monographie du Bijou" + kutipan + "(c) Baptiste Desjardin" + H2 "Les Conversations" + kutipan + tab "VEN. 02.10" / "SAM. 03.10" / "DIM. 04.10" / "LUN. 05.10" + 5 H4 Jumat + panel catatan + H2 "Les Photographies" / "Effets Personnels" / "Style" + kredit foto ("Photographie : Ojoz" / "L'objet de Jeanne Friot / Photographie par Philippe Lacombe" / "Photographie par Olivia Haudry") + H2 "La Librairie" + 2 kutipan KD Presse + 13 judul majalah + panel catatan + H2 "À propos" + H3 "Le Beacon Labs 691 est un événement du programme Émergence de Francéclat" + stat ("15 000 entreprises" / "80 marques adhérentes" / "70 000 emplois, 15 milliards d'euros de chiffre d'affaires et 1,6 milliard d'excédent commercial") + "DÉCOUVRIR FRANCÉCLAT" + H2 "Les partenaires" (H3 "Partenaires institutionnels" / "Partenaires media" / "Partenaires techniques") + footer (H2 "Beacon Labs 691 en octobre." + "Le Beacon Labs 691 est un événement réservé aux professionnels." + H3 "Abonnez-vous à la newsletter" + form "Mon adresse e-mail" / "JE M'ABONNE" / checkbox persetujuan + nav footer + "© 2026 FRANCÉCLAT" + "PARIS - JARDIN DES TUILERIES" + "MADE BY ikko") + tombol melayang "OBTENIR MON PASS".
- pricing.html / about.html / blog.html / contact.html / careers.html: 404 yang sama — blob gradien + digit "4","0","4" (teks biasa, bukan heading) + "RETOUR À L'ACCUEIL" + nav + footer + panel catatan.

## Aturan copy
- Tulis semua copy dari laporan inspeksi visual batch 204. Copy Prancis dikutip persis; glos Inggris hanya di laporan, bukan di build.
- JANGAN membangun H1 di halaman 404 — listing tidak mencatat H1 di sana; digit "4","0","4" sebagai teks biasa.
- Copy panjang diringkas, bukan dikutip penuh. Kutipan verbatim hanya string pendek (headline, tombol, label, stat).
- TANPA harga / jumlah € / produk berharga. TANPA testimoni. Footer tanpa email/telepon/alamat jalan.
- Gambar = panel berlabel; 0 `<video>`, 0 `<img>`, 0 inline `<script>`.
- Tidak ada token `USD` berdiri sendiri di build.

## §8A
| # | Elemen | Durasi | Easing | Status |
| 1 | Hero gradient reveal | 10 detik | cubic-bezier(.22, 1, .36, 1) | Terverifikasi |
| 2 | Hero mobile reveal | 0,9 detik | cubic-bezier(.215, .61, .355, 1) | Terverifikasi |
| 3 | Scroll reveal (opacity/transform) | 1,2 detik | cubic-bezier(.215, .61, .355, 1) | Terverifikasi |
| 4 | Spinner / swiper preloader | 1 detik | linear | Terverifikasi |
| 5 | Swiper pagination bullet | 0,2 detik | tidak tercatat | Terverifikasi |
| 6 | Transisi opacity | 0,2–0,3 detik | ease | Terverifikasi |
| 7 | Kelas durasi Tailwind | 300/500/700/1000ms | ease-in-out / ease-out | Terverifikasi |
| 8 | Lenis smooth scroll | tidak tercatat di CSS (Lenis JS-driven) | tidak tercatat | Terverifikasi |
| 9 | Magazine carousel (scroll-driven) | terikat posisi scroll (durasi tidak tercatat) | tidak tercatat | Terverifikasi |
| 10 | Peta (tile tidak termuat normal) | tidak tercatat (tile peta tidak termuat normal) | tidak tercatat | BELUM TERAMATI |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Homepage: 431.441 byte, HTTP 200. CSS eksternal 1 file: wp-content/themes/studiometa/dist/css/app.0b422c6213d37ff3d713.css, 78.539 karakter (href kutip tunggal — tertangkap di pass kedua) + inline `<style>` 3 blok, 9.671 karakter (CSS generik WordPress).
- Keyframes (4): hero-gradient-reveal (10s cubic-bezier(.22,1,.36,1) both; @beaconlabs691 --hero-reveal 0%→180%), hero-mobile-reveal (0.9s cubic-bezier(.215,.61,.355,1) both, <48rem, blur 8px→0, opacity 0→1, translateY 2rem→0; tombol mobile [animation-delay:3s]), spin (1s linear infinite), swiper-preloader-spin (1s infinite linear).
- Transisi terukur: reveal 1.2s opacity/transform cubic-bezier(.215,.61,.355,1); opacity var(--duration,.4s) ease, transform var(--duration,.4s) ease; transform 1s cubic-bezier(.215,.61,.355,1); .3s opacity; .2s swiper pagination; .3s background-color/color ease-out.
- Kelas durasi di HTML: 300 (70×), 500 (28×), 1000 (6×), 700 (2×); ease-in-out / ease-out; transition-opacity 44×, transition-colors 14×, transition-all 8×.
- Easing tersering: ease (22×), ease-out (15×), linear (10×), cubic-bezier(.215,.61,.355,1) (6×).
- Font: ABC Diatype (sans), var(--font-mono). Lenis smooth scroll hadir (data-lenis-prevent).
- Breakpoint: width >= 64rem (1024px), >= 48rem (768px), >= 40rem (640px), >= 30rem (480px); prefers-reduced-motion: 4 aturan.
- Raw HTML: 1 `<h1>` (teks sama dengan browser), 0 `<video>`, 175 `<img>`, 2 `<iframe>` (GTM noscript + iframe newsletter Brevo tersembunyi), literal "USD" 0×.
