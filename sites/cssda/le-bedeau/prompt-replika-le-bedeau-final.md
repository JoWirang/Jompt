# PROMPT FINAL — REPLIKA Meridian Studio Craft

Bangun ulang website Meridian Studio Craft (https://meridianstudiocraft.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan perbaiki typo asli. Jangan ubah angka/harga/tanggal. Angka "12." / "18." direplika persis tanpa simbol mata uang — JANGAN simpulkan mata uangnya. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Jangan ubah model interaksi. Foto/gambar berhak cipta diganti placeholder yang paling mirip dan dicatat di laporan beda. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Meridian Studio Craft

- URL: https://meridianstudiocraft.example
- Jenis situs: company profile / restoran & wine bar (restoran dan wine bar di Québec, Kanada)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Meridian Studio Craft
- URL: https://meridianstudiocraft.example
- Jenis situs: company profile / restoran & wine bar (restoran dan wine bar di Québec, Kanada)
- Tanggal observasi: 26 Nov 2026 — observasi visual live desktop oleh Agot sendiri via browser
- Judul halaman: "Meridian Studio Craft, restaurant et bar à vin envoûtant"

## §2. PETA SITUS

Situs BANYAK HALAMAN: homepage + /en/menu/ + /en/about/ + /contact/ + /groupes-et-evenements/ (tidak dibuka); halaman 404 untuk /pricing, /blog, /careers.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | / |
| Menu | /en/menu/ (via /menu/) | Tombol hero "VOIR LE MENU"; nav "MENU" |
| About | /en/about/ | /about redirect ke /en/about/; padanan Prancis terdekat: /a-propos/ (nav "À propos", tidak dibuka) |
| Contact | /contact/ | Nav "Nous visiter" |
| Groupes & événements | /groupes-et-evenements/ | Nav "Groupes & événements" (tidak dibuka) |
| Pricing | /pricing | 404 ("Page not found - Meridian Studio Craft", H1 "Ventredieu! Cette page semble introuvable.", "RETOURNER À L’ACCUEIL"); padanan live terdekat: /en/menu/ (hanya "ALCOOL-FREE. 12." dan "COCKTAILS. 18.") |
| Blog | /blog | 404 yang sama; tidak ada blog; padanan live terdekat: section feed homepage "INSTAGRAM" / "S’ABONNER" |
| Careers | /careers | 404 yang sama; tidak ada halaman careers; padanan live terdekat: link nav "Emploi" (mailto hello@meridianstudiocraft.example, subjek "Meridian Studio Craft - Emploi") |

Catatan peta situs:

- "RÉSERVER" mengarah ke widget reservasi Libro eksternal (https://meridianstudiocraft.example) — tidak dibuka.
- "Carte-cadeau" mengarah ke situs kartu hadiah eksternal — tidak dibuka.
- Bahasa: EN / FR (switch "EN" tidak diklik/diuji).

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Krem pucat | #F3EDE2 | Latar, overlay loader |
| Hitam | #1A1714 | Teks utama |
| Merah wine | #6B1F2A | Aksen |
| Putih | #FFFFFF | Teks di atas gelap |

## §4. TIPOGRAFI

- Font serif untuk heading dan teks "HABEMUS VINUM" (teramati).
- Font sans-serif untuk teks tubuh dan nav (teramati).
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Header/nav: "EN", "À propos", "Carte-cadeau", "Nous visiter", "Emploi", "Groupes & événements", "MENU", "RÉSERVER"; teks samping "Plaisirs et péchés du terroir" dan "Meridian Studio Craft."
- Hero: H1 "Goûtez voir si le vin est bon" + "Habemus vinum"; tombol "VOIR LE MENU", "RÉSERVER".
- Loader "HABEMUS VINUM" muncul di setiap navigasi halaman (bukan hanya load awal).
- Footer: logo "POUR LA FAMILLE", "LES BOTANISTES", "BOULAY"; "© Tous droits réservés Meridian Studio Craft 2026"; "Expérience conçue par Instynct"; "Politique de confidentialité".

## §6. URUTAN SECTION PER HALAMAN

Homepage (https://meridianstudiocraft.example):

1. Header/nav — "EN", "À propos", "Carte-cadeau", "Nous visiter", "Emploi", "Groupes & événements", "MENU", "RÉSERVER"; teks samping "Plaisirs et péchés du terroir" dan "Meridian Studio Craft."
2. Hero — H1 "Goûtez voir si le vin est bon"; "Habemus vinum"; tombol "VOIR LE MENU", "RÉSERVER".
3. "Vin et péchés du terroir" — "EN SAVOIR PLUS"; copy diawali "Entrez dans l’univers du Meridian Studio Craft et laissez-vous séduire par des vins d’exception, des plats à partager".
4. Pratinjau menu — "Le menu du soir"; tab "SOIR", "VINS", "COCKTAILS", "BOIRE"; "Belle à croquer"; "Meridian Studio Craft, c’est d’abord une histoire de vin. Ici, c’est le vin qui dicte le menu."; "LES SAINTS APÉROS"; "La carte des vins"; "LES BULLES"; "LA GRANDE TABLE".
5. "Un menu bon à s’en confesser, qui met le vin et le terroir à l’honneur".
6. Testimoni — "TÉMOIGNAGES"; "«Le vin est une sorte de poésie. Chaque bouteille est une œuvre, chaque gorgée, une expérience.»".
7. CTA reservasi — "Réserver une table"; "RESERVE".
8. "INSTAGRAM" — "S’ABONNER".
9. Kartu hadiah — "Faites cadeau d’une expérience gustative unique"; "ACHETER".
10. Footer — logo "POUR LA FAMILLE", "LES BOTANISTES", "BOULAY"; "© Tous droits réservés Meridian Studio Craft 2026"; "Expérience conçue par Instynct"; "Politique de confidentialité".

Menu (/en/menu/): H1 "May all eat and drink"; subtext "Meridian Studio Craft does things a little backwards: the wine comes first on the menu. We use its aromas to cra…"; accordion "Wine list" ("Cocktails", "Sparkling wines, Cider & Beers", "Sweet Wines", "Rosé Wines", "Orange Wines", "Red Wines", "White Wines", "Wines by the glass") dan "Evening" ("Cheese & Charcuterie", "Nibbles", "Desserts", "Our Daily Menu").

About (/en/about/): H1 "An almost wicked wine and local sins"; subtext "An amusing twist on “We have a pope,” habemus vinum sums up the idea behind Meridian Studio Craft. We have wine".

Contact (/contact/): H1 "Meridian Studio Craft vous reçoit"; "Ouvert tous les soirs"; "À partir de 17h30"; "1098, rue Saint-Jean"; "Québec"; "G1R 1S5"; "418.641.1236"; "hello@meridianstudiocraft.example"; "Obtenir l’itinéraire"; "Facebook"; "Instagram".

Halaman 404: "Ventredieu! Cette page semble introuvable."; tombol "RETOURNER À L’ACCUEIL".

## §7. PER SECTION

- Hero: H1 "Goûtez voir si le vin est bon"; "Habemus vinum"; tombol "VOIR LE MENU", "RÉSERVER"; fotografi diam; framing foto berubah perlahan antar capture (zoom/pan lambat).
- "Vin et péchés du terroir": "EN SAVOIR PLUS"; copy diawali "Entrez dans l’univers du Meridian Studio Craft et laissez-vous séduire par des vins d’exception, des plats à partager".
- Pratinjau menu: "Le menu du soir"; tab "SOIR", "VINS", "COCKTAILS", "BOIRE"; "Belle à croquer"; "Meridian Studio Craft, c’est d’abord une histoire de vin. Ici, c’est le vin qui dicte le menu."; "LES SAINTS APÉROS"; "La carte des vins"; "LES BULLES"; "LA GRANDE TABLE".
- "Un menu bon à s’en confesser, qui met le vin et le terroir à l’honneur".
- Testimoni: "TÉMOIGNAGES"; "«Le vin est une sorte de poésie. Chaque bouteille est une œuvre, chaque gorgée, une expérience.»".
- CTA reservasi: "Réserver une table"; "RESERVE".
- "INSTAGRAM": "S’ABONNER".
- Kartu hadiah: "Faites cadeau d’une expérience gustative unique"; "ACHETER".
- Menu — "Wines by the glass": "BULLES 5 oz"; "Cava, Vita Vitet, Celler Jan Vidal, Espagne"; "BLANC"; "Chablis 1er Cru Montmains, Louis Michel et Fils, France, 2023"; "DESSERT 2 oz".
- Harga: hanya dua angka mirip uang yang terlihat, keduanya di halaman menu dan tanpa simbol mata uang: "ALCOOL-FREE. 12." dan "COCKTAILS. 18." Daftar "Wines by the glass" tidak menampilkan harga (hanya nama, region, vintage, dan ukuran tuang "5 oz" / "2 oz"). Tidak ada harga, plan, atau simbol mata uang yang terlihat di homepage, /contact, /about, atau halaman 404. Tidak ada harga kartu hadiah yang ditampilkan di homepage (hanya "ACHETER").
- Loader: ya. Overlay full-screen krem pucat dengan teks serif tengah "HABEMUS VINUM" (dengan ikon garis gelas wine kecil), memudar untuk menampilkan halaman. Terlihat di load homepage pertama, di kedua reload homepage (reload kedua menangkapnya di tengah fade di atas hero), dan di navigasi ke /about, /contact, dan /menu. Durasi: tidak di-timing ("tidak tercatat"); loader masih menutupi halaman sekitar 5 detik setelah navigasi ke /contact dan /menu dan sudah hilang sekitar 10 detik setelahnya.
- Video: tidak ada elemen video dan tidak ada video/player embedded yang terlihat di homepage, /contact, /menu, /about, atau halaman 404. Tidak ada autoplay dan tidak ada durasi yang berlaku. Hero dan section lain memakai fotografi diam.
- Cookie banner / pop-up / modal / form: tidak ada yang terlihat. Tidak ada banner cookie/consent, pop-up, atau modal yang muncul di halaman mana pun yang dikunjungi (dan tidak ada yang diklik). Tidak ada form on-site yang terlihat di homepage, /contact, /menu, /about, atau halaman 404. "RÉSERVER" mengarah ke widget reservasi Libro eksternal dan "Carte-cadeau" ke situs kartu hadiah eksternal; keduanya tidak dibuka atau diisi.
- Badge melingkar "HABEMUS VINUM" adalah elemen dekoratif di halaman contact/menu.

## §8. KOMPONEN & INTERAKSI

- Loader "HABEMUS VINUM" memudar di setiap navigasi halaman.
- Konten halaman fade in setelah loader.
- Accordion menu "Wine list" / "Evening" membesar dan mengecil saat diklik.
- Framing foto hero berubah perlahan antar capture berturut-turut (zoom/pan lambat).
- Badge melingkar "HABEMUS VINUM" dekoratif di halaman contact/menu.
- Tidak ada carousel, marquee, counter, efek typing, atau video autoplay yang teramati.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loader "HABEMUS VINUM" memudar | Page load / navigasi | Overlay full-screen krem pucat dengan teks serif tengah "HABEMUS VINUM" (ikon garis gelas wine kecil) memudar untuk menampilkan halaman; terlihat di load pertama, kedua reload, dan navigasi ke /about, /contact, /menu | delay 1000ms sebelum hilang (data-preloader-delay=1000, HTML); durasi fade-out tidak ada di CSS | V |
| 2 | Konten fade in setelah loader | Page load | Konten halaman fade in setelah loader memudar | tidak tercatat | V |
| 3 | Accordion menu "Wine list" / "Evening" membesar dan mengecil | Klik | Accordion membesar dan mengecil saat diklik | tidak tercatat | V |
| 4 | Framing foto hero berubah perlahan | Page load | Framing foto hero berubah perlahan antar capture berturut-turut (zoom/pan lambat) | tidak tercatat | V |
| 5 | Widget "RÉSERVER" Libro | Klik | Widget eksternal tidak dibuka/diisi | tidak tercatat | B |
| 6 | Situs kartu hadiah eksternal "Carte-cadeau" | Klik | Situs eksternal tidak dibuka | tidak tercatat | B |
| 7 | "Groupes & événements" | Klik | Halaman tidak dibuka/diuji | tidak tercatat | B |
| 8 | Halaman Prancis /a-propos/ | Klik | Hanya link nav-nya yang dibaca; /en/about/ Inggris yang dibuka | tidak tercatat | B |
| 9 | "EN SAVOIR PLUS" | Klik | Tombol tidak diklik/diuji | tidak tercatat | B |
| 10 | "S’ABONNER" | Klik | Tombol tidak diklik/diuji | tidak tercatat | B |
| 11 | "ACHETER" | Klik | Tombol tidak diklik/diuji | tidak tercatat | B |
| 12 | "Obtenir l’itinéraire" | Klik | Tombol tidak diklik/diuji | tidak tercatat | B |
| 13 | Link sosial | Klik | Link tidak diklik/diuji | tidak tercatat | B |
| 14 | Footer "Politique de confidentialité" | Klik | Link tidak diklik/diuji | tidak tercatat | B |
| 15 | Kategori menu lain di luar "Wines by the glass" | Klik | Kategori tidak dibuka/diuji | tidak tercatat | B |
| 16 | Layout mobile | Resize | Layout tidak terverifikasi | tidak tercatat | B |
| 17 | Aliran form, checkout, atau reservasi | Klik | Aliran tidak diuji | tidak tercatat | B |
| 18 | Durasi loader persis | Page load | Durasi tidak di-timing (loader masih menutupi halaman sekitar 5 detik setelah navigasi, sudah hilang sekitar 10 detik setelahnya) | delay 1000ms sebelum hilang (data-preloader-delay=1000, HTML); durasi fade-out tidak ada di CSS | B |
| 19 | Pengganti bahasa "EN" | Klik | Switch tidak diklik/diuji | tidak tercatat | B |
| 20 | Pergantian tab menu ("SOIR", "VINS", "COCKTAILS", "BOIRE") | Klik | Tab tidak diklik/diuji | tidak tercatat | B |
| 21 | Hover state | Hover | State hover tidak terverifikasi | 500ms ease (contoh terukur: .menu-hero__icon-bedeau, scale 1.1 saat hover); transisi hover umum 300–500ms ease-in-out | B |
| 22 | "VOIR LE MENU" | Klik | Tombol tidak diklik/diuji | tidak tercatat | B |
| 23 | Cookie banner | Page load | TIDAK ADA banner cookie/consent yang muncul di halaman mana pun yang dikunjungi | tidak tercatat | X |
| 24 | Pop-up | Page load | TIDAK ADA pop-up yang terlihat | tidak tercatat | X |
| 25 | Modal | Page load | TIDAK ADA modal yang terlihat | tidak tercatat | X |
| 26 | Video | Page load | TIDAK ADA video/player embedded yang terlihat di homepage, /contact, /menu, /about, atau halaman 404 | tidak tercatat | X |
| 27 | Carousel | Page load | TIDAK ADA carousel yang teramati | tidak tercatat | X |
| 28 | Marquee | Page load | TIDAK ADA marquee yang teramati | tidak tercatat | X |
| 29 | Counter animasi | Scroll | TIDAK ADA animasi counter yang teramati | tidak tercatat | X |
| 30 | Efek typing | Page load | TIDAK ADA efek typing yang teramati | tidak tercatat | X |

Documented: 4 movement(s). Not observed: 26 movement(s).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://meridianstudiocraft.example — dicek terminal 27 Nov 2026, homepage 54.695 byte, CSS 4 file (main.css 129.381 + sbi-styles.min.css 42.223 + sb-tokens-local.css 2.739 + wpml style.min.css 906) + 5 blok <style> inline (14.434 karakter), total 189.684 karakter.
- Font: heldane (serif, judul; woff2 heldane-text-regular.woff2) + sohne (sans; woff2 Sohne-Buch.woff2) + moret (serif).
- Warna token: preloader #eae8d0 (krem pucat), hero bg #d1c5b6, garis harga menu #707070.
- Prompt box / elemen utama: tidak ada form prompt; H1 `<h1 class="home-hero__title" data-words data-tadam-animate="word--opacity">` — .home-hero__title max-width 300px (HP) / 500px (desktop); ukuran font H1 tidak ada di CSS yang terambil (diwarisi).
- Durasi & easing: | Elemen | Durasi | Easing | Sumber (CSS/HTML) |
  | Preloader "HABEMUS VINUM" | delay 1000ms sebelum hilang | — | data-preloader-delay="1000", HTML (durasi fade-out tidak ada di CSS) |
  | Hover ikon menu | 500ms | ease | .menu-hero__icon-bedeau (scale 1.1 saat hover), main.css |
  | Transisi hover umum | 300–500ms | ease / ease-in-out | main.css |
  | Reveal konten (tadam/wolfpack) | 300ms opacity / 600ms transform | ease | opacity .3s + transform .6s, main.css (pemetaan ke gerakan spesifik tidak tercatat) |
  | Marquee (tidak dipakai di homepage) | — | linear, infinite | [data-marquee-content], main.css — tidak ada elemen data-marquee di HTML homepage |
- Layout & mobile: breakpoint min-width 600px / 1200px (75rem) / 37.5rem / 1025px; radius tersering 4px; prefers-reduced-motion: reduce ada (2 aturan).
- Yang BELUM TERAMATI: durasi fade-out preloader (JS); durasi fade-in konten setelah loader (tadam/wolfpack, JS); durasi buka/tutup accordion menu (tidak ada transisi height/grid di CSS); durasi zoom/pan lambat foto hero (tidak ada di CSS).
- Catatan: tidak ada elemen <video> di HTML mentah (konsisten dengan observasi).

## §9. ALUR

- Melihat menu: homepage → "VOIR LE MENU" → /en/menu/ → accordion "Wine list" / "Evening".
- Reservasi: homepage → "RÉSERVER" → widget Libro eksternal (tidak dibuka).
- Kontak: nav "Nous visiter" → /contact/ → "Obtenir l’itinéraire" (tidak diklik).
- Careers: nav "Emploi" → mailto hello@meridianstudiocraft.example (subjek "Meridian Studio Craft - Emploi").

## §10. RESPONSIF

- Hanya diamati di desktop. Layout mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada blog; tidak ada halaman careers; tidak ada halaman pricing; tidak ada banner cookie/consent; tidak ada pop-up atau modal; tidak ada form on-site; tidak ada video; tidak ada carousel, marquee, counter, atau efek typing.

## §12. YANG BELUM PASTI

- Widget "RÉSERVER" Libro; situs kartu hadiah eksternal "Carte-cadeau"; "Groupes & événements" (/groupes-et-evenements/); halaman Prancis /a-propos/ (hanya link nav-nya yang dibaca; /en/about/ Inggris yang dibuka); "EN SAVOIR PLUS", "S’ABONNER", "ACHETER", "Obtenir l’itinéraire", link sosial dan footer "Politique de confidentialité"; kategori menu lainnya di luar "Wines by the glass"; layout mobile; dan aliran form, checkout, atau reservasi apa pun. Durasi loader persis tidak di-timing. Angka "12." / "18." dilaporkan persis seperti tertulis, tanpa mata uang yang disimpulkan.
- CATATAN REPLIKA: durasi fade loader di replika adalah pilihan replika — durasi asli tidak tercatat. Zoom/pan lambat foto hero di replika adalah pilihan replika — kecepatan asli tidak tercatat. "Groupes & événements" direplika sebagai halaman catatan karena tidak dibuka saat observasi.
