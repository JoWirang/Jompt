# Spesifikasi — Beacon Labs 691 Francéclat (#1020, batch 204)

## §1 Identitas
- Nama: Beacon Labs 691 Francéclat
- URL: https://beaconlabs691.example
- Sumber: OnePageLove
- Nomor: #1020
- Batch: 204
- Tanggal observasi visual: 29 Nov 2026
- Tanggal inspeksi terminal: 29 Nov 2026

## §2 Ringkasan
Beacon Labs 691 Francéclat adalah event 02–05 Oktober 2026 di Jardin des Tuileries, Paris — panggung baru kreatif bijouterie-joaillerie Prancis (Francéclat, di bawah patronase Emmanuel Macron), khusus profesional. Homepage panjang dengan scroll-driven reveal: hero blob gradien (teks baru muncul setelah scroll), 5 espaces, La Scène Centrale (24 merek), peta interaktif, Monographie du Bijou, Conversations, Photographies, Librairie, À propos, partenaires, footer newsletter. SEMUA 5 sub-halaman adalah 404 yang sama (tanpa H1; digit "4","0","4" + "RETOUR À L'ACCUEIL").

## §3 Struktur halaman
- index.html — nav (LA SCÈNE CENTRALE / LA CARTOGRAPHIE / LA MONOGRAPHIE DU BIJOU / LES CONVERSATIONS / LES PHOTOGRAPHIES / LA LIBRAIRIE / À PROPOS / LES PARTENAIRES / FR / Obtenir mon pass) + hero (blob gradien + H1 "La nouvelle scène créative de la bijouterie – joaillerie française" + "02-05 OCTOBRE 2026" / "JARDIN DES TUILERIES" / "ACCÈS AU NIVEAU DU 208, RUE DE RIVOLI 75001 PARIS" / "DU VENDREDI 02 OCTOBRE AU LUNDI 05 OCTOBRE" + intro diringkas) + H2 "5 espaces scénographiés pour une expérience immersive" + H2 "La Scène Centrale" (H3 "Bijouterie de mode" 8 H4 + H3 "Bijouterie joaillerie" 16 H4) + H5 "CARTE INTERACTIVE DE LA BIJOUTERIE – JOAILLERIE" + peta + H2 "La Monographie du Bijou" + H2 "Les Conversations" (5 H4 Jumat + tab VEN. 02.10 / SAM. 03.10 / DIM. 04.10 / LUN. 05.10) + H2 "Les Photographies" / "Effets Personnels" / "Style" + H2 "La Librairie" (13 judul majalah) + H2 "À propos" (H3 + stat) + H2 "Les partenaires" (3 H3) + footer (H2 "Beacon Labs 691 en octobre." + H3 "Abonnez-vous à la newsletter" + form + "© 2026 FRANCÉCLAT" + "PARIS - JARDIN DES TUILERIES" + "MADE BY ikko") + tombol melayang "OBTENIR MON PASS".
- pricing.html / about.html / blog.html / contact.html / careers.html — 404 yang sama: blob gradien + digit "4","0","4" (teks biasa) + "RETOUR À L'ACCUEIL" + nav + footer + panel catatan.

## §4 Warna & tipografi
- Latar: putih; teks hitam; blob gradien oranye/merah muda/merah lembut; tombol hitam.
- Font (terukur di CSS mentah): ABC Diatype (sans); mono var(--font-mono).
- H1 44px (56px @beaconlabs691 >= 48rem); H2 32px.

## §5 Komponen
- Hero: blob gradien + teks muncul setelah scroll (reveal); tombol melayang hitam "OBTENIR MON PASS" di kanan bawah sepanjang scroll.
- 24 merek La Scène Centrale: mode (Anicet, Anna Shelley, Gas Bijoux, Hugo Kreit, Lucas Bauer, Mara Paris, Mezzaluna, Mineralosophie) + joaillerie (5 Octobre, Atelier Molinari, Bot, Copin, D1928, Lydia Courteille, Maison Marcelle, Marie Mas, Marie-Alexandrine Yvernault, Matteo Mascheroni Joaillerie, Mazarin, Meteor, Rouvenat, Sylvia Toledano, The Black Alchemy, Vever).
- Peta: legenda TYPE (Trade show / Showroom / Boutique / Special event / Le Beacon Labs 691), SECTOR (Fashion jewelry / Fine jewelry / Both), ACCESS, "© OpenStreetMap contributors © CARTO"; tombol "THE JEWELRY MAP".
- Conversations: 5 H4 panel Jumat + 4 tab hari.
- Librairie: 13 judul majalah (A Magazine Curated By Nº14, Acne Paper Nº20, BEAU Nº15, Cabana Nº25, CR Fashion Book Nº28, Garde Nº1, Magazine Emergence N°3, System Nº25, The Gentlewoman Nº34, The Plant Nº25, Vogue Gioiello (Vintage), Visionaire Nº21 (Vintage), YSL Beauty (Vintage), …).
- Stat À propos: "15 000 entreprises", "80 marques adhérentes", "70 000 emplois, 15 milliards d'euros de chiffre d'affaires et 1,6 milliard d'excédent commercial".
- Newsletter: "Mon adresse e-mail" + "JE M'ABONNE" + checkbox "J'accepte de recevoir la newsletter et que mes données soient traitées conformément à la politique de confidentialité."

## §6 Konten & copy
- Copy Prancis dikutip persis seperti di laporan (dengan glos Inggris hanya di laporan, bukan di build).
- Copy panjang DIRINGKAS: intro hero (event 2–5 Okt 2026, Jardin des Tuileries, Francéclat di bawah patronase Emmanuel Macron, memamerkan kreasi dan savoir-faire bijouterie Prancis untuk kreator/merek/pembeli/profesional); Monographie (pameran imersif terang dengan karya vintage via Castafiore); Photographies (foto dari majalah Émergence).
- TANPA harga / jumlah € / produk berharga. TANPA testimoni. Footer TANPA email/telepon/alamat jalan (hanya "PARIS - JARDIN DES TUILERIES" sebagai venue).

## §7 Media
- 0 video, 0 iframe di listing homepage.
- Gambar brand kebanyakan tile putih kosong (15–39 pending saat capture; hanya tile "Hugo Kreit" dan satu gambar bunga yang terlihat termuat) — merek dibangun sebagai teks saja + panel catatan.
- Latar peta menampilkan watermark "API KEY REQUIRED" — dicatat di panel catatan.
- 0 elemen `<video>`, 0 `<img>`, 0 inline `<script>` di build.

## §8 Animasi & interaksi
- Animasi diisi dari inspeksi terminal (lihat §8A). Konten muncul/terungkap saat scroll (teks hero muncul, teks/gambar fade-in, carousel majalah scaling, gradien footer naik); durasi tidak diukur dari browser.
- Lenis smooth scroll hadir di situs live (data-lenis-prevent).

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

## §9 Responsif
- Breakpoint CSS mentah: width >= 64rem (1024px); >= 48rem (768px); >= 40rem (640px); >= 30rem (480px); width < 64rem / < 48rem; prefers-reduced-motion: 4 aturan.
- Hero mobile reveal hanya < 48rem (blur 8px → 0, translateY 2rem → 0, delay 3s pada tombol mobile).
- Build memakai breakpoint 48rem / 64rem.

## §10 Aksesibilitas / SEO
- Judul tab: "Beacon Labs 691 Francéclat - 02-05 octobre 2026" (homepage); "Page Not Found - Beacon Labs 691 Francéclat" (semua sub-halaman).
- Blob gradien, peta, dan tile merek diberi label teks (role="note").
- 0 video/iframe di build; tidak ada konten yang hanya mengandalkan gambar.

## §11 Catatan build
- Marker `b204-base` tepat 1× di style.css. `node --check` lolos untuk script.js.
- H1 per halaman: index 1, pricing 0, about 0, blog 0, contact 0, careers 0.
- Tidak ada token `USD` berdiri sendiri di HTML/CSS/JS build.

## §12 Perbedaan & hal yang belum terverifikasi
- §8A counts: V=9, B=1, X=0; filled 15/20.
- SEMUA 5 sub-halaman adalah 404 yang sama (tanpa H1; digit "4","0","4" sebagai elemen terpisah + "RETOUR À L'ACCUEIL"). Teks 404 tidak terbaca visual di screenshot (hanya blob gradien) — dicatat di panel catatan.
- Raw vs browser (menunggu Moy): 1 `<h1>` mentah (teks sama dengan browser); 0 `<video>` mentah vs 0 listing; 175 `<img>` mentah; 2 `<iframe>` mentah (GTM noscript + iframe newsletter Brevo tersembunyi) vs 0 di listing; literal "USD" 0×; "API KEY REQUIRED" TIDAK ADA di HTML mentah (berasal dari tile peta eksternal).
- Event disajikan sebagai masa lalu (02–05 Oktober 2026) dan khusus profesional.
- Tile gambar brand kebanyakan kosong saat observasi (pending 15–39) — merek dibangun sebagai teks saja.
