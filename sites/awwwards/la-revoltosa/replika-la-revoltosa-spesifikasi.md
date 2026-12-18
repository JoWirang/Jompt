# SPESIFIKASI REPLIKA 1:1 — Beacon Labs Studio

- **URL situs:** https://beaconlabsstudio.example
- **JENIS SITUS:** Company profile / landing page scrollytelling — brand soda Spanyol, banyak halaman (homepage + Productos, Historia, Revoltosos, Prensa, Folclórica S.XXI)
- **Tanggal observasi:** 26 Nov 2026 (observasi visual langsung oleh pengamat, 05:48–06:07 +03, batch 4 proyek 2145 template)
- **Sumber kebenaran:** `~/workspace/replika-website-270/inspeksi-visual-batch4-2026-11-26.md`, bagian "16. Beacon Labs Studio" dan "Catatan penutup"
- **Catatan:** hex adalah perkiraan visual. Tidak ada preview image yang digenerate untuk replika ini.

---

## 1. IDENTITAS

- **Nama situs:** Beacon Labs Studio
- **URL:** https://beaconlabsstudio.example
- **Jenis situs:** Company profile / landing page brand soda Spanyol dengan scrollytelling berat; banyak halaman.
- **Tanggal observasi:** 26 Nov 2026
- **Title halaman:** "Beacon Labs Studio | La burbuja Ibérica"
- **Deskripsi singkat:** Brand soda Spanyol ("FORMIDABLE GASEOSA", "DESDE 1953"). Tidak ada harga di homepage. Tidak ada video di mana pun.

## 2. PETA SITUS

Situs BANYAK HALAMAN. Halaman utama yang ditiru dulu: homepage + Productos + Historia + Revoltosos + Prensa + Folclórica S.XXI.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | Logo "Beacon Labs Studio" / URL langsung |
| Productos ("Mis Bebidas \| Beacon Labs Studio") | /productos | Menu hamburger "MIS BEBIDAS"; footer "NAVEGACIÓN: PRODUCTOS" |
| Historia ("Mi Vida \| Beacon Labs Studio") | /historia | Menu hamburger "MI VIDA"; footer "NAVEGACIÓN: HISTORIA" |
| Revoltosos ("Mi Gente \| Beacon Labs Studio") | /revoltosos | Menu hamburger "NOVEDADES"; footer "NAVEGACIÓN: REVOLTOSOS" |
| Prensa | /prensa | Footer "NAVEGACIÓN: PRENSA" |
| Folclórica S.XXI ("La folclórica del siglo XXI \| Certamen · Villaclara \| Beacon Labs Studio") | /folclorica-s-xxi | Footer "NAVEGACIÓN: FOLCLÓRICA S.XXI" |
| Form kontak | #form (di homepage) | Menu hamburger "CONTACTO" |
| Halaman legal (AVISO LEGAL, PRIVACIDAD, COOKIES) | tidak tercatat | Footer "LEGALES" — TIDAK DIBUKA selama observasi, tidak terverifikasi |

Tidak ada halaman di balik login/paywall yang teramati.

## 3. PALET WARNA

Semua hex di bawah ini adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet (tidak ada nilai warna yang tercatat di laporan inspeksi).

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Merah utama | #D81E1E | Latar hero, latar footer, layar kosong saat load, teks tautan menu |
| Merah gelap | #A81212 | Bayangan/aksen merah (perkiraan) |
| Krem | #F5EEDC | Latar halaman Productos, menu overlay full-screen, pill hamburger |
| Putih | #FFFFFF | Teks di atas merah, pill cookie banner |
| Hitam | #111111 | Teks isi di atas krem (perkiraan) |

## 4. TIPOGRAFI

- Display: headline besar huruf kapital semua, serif pada kata "IBÉRICA" dalam "LA BURBUJA IBÉRICA"; wordmark raksasa "Beacon Labs Studio" di footer.
- Isi: pernyataan panjang huruf kapital semua ("SETENTA AÑOS EN LOS MISMOS VASOS…"); teks body campuran huruf besar/kecil pada halaman dalam (contoh "Burbujeo del Bueno", "TE CUENTO, MI VIDA").
- Berat font, ukuran relatif, dan line-height: tidak tercatat di laporan inspeksi — tidak ditebak.
- Alignment: headline hero rata kiri (teramati); pernyataan besar rata kiri; footer wordmark memenuhi lebar.

## 5. LAYOUT UMUM

- Layout full-bleed: hero merah memenuhi viewport; ilustrasi garis merah full-screen di-pin saat scroll.
- Header tetap di atas: ikon redes sociales kiri atas, logo "Beacon Labs Studio" di tengah, hamburger dalam pill krem kanan atas; "SCROLL" kanan bawah.
- Lebar maksimum, padding sisi, dan jarak antar-section: tidak tercatat di laporan inspeksi — tidak ditebak.
- Radius sudut: pill (sangat bulat) pada hamburger, cookie banner, dan tombol "LO QUIERO" saat hover.

## 6. URUTAN SECTION PER HALAMAN

### Homepage (/), atas ke bawah
1. Header (ikon redes sociales kiri atas, logo "Beacon Labs Studio" tengah, hamburger pill krem kanan atas, "SCROLL" kanan bawah)
2. Hero merah: botol kaca diagonal + headline "LA BURBUJA IBÉRICA" + gelembung mengambang
3. Pernyataan "SETENTA AÑOS EN LOS MISMOS VASOS, EN LAS MISMAS BARRAS. HAY COSAS QUE NO PASAN DE MODA PORQUE NUNCA FUERON UNA MODA." + CTA "DESCUBRE MIS BEBIDAS"
4. Ilustrasi garis merah full-screen di-pin: wanita berkacamata hitam dengan buaya, zoom saat scroll
5. Blok "Mi vida" / "Novedades" — penampilan statis TIDAK BISA DITANGKAP (animasi scroll mount/unmount; lihat §12)
6. "COMO VERÁS NO SOY MUY CASERA. YO SOY MÁS DE SOBREMESAS EN TERRAZAS, PICOTEO, BUENA COMPAÑÍA Y ALGO PARA BRINDAR." + CTA "MI GENTE" + mock-up ponsel ber-caption "BUENA COMPAÑÍA"
7. "Mis bebidas" — "Unos días más ácida, otros más dulce. Pero la esencia siempre es la misma." — kartu "SIFÓN", "LIMÓN", "COLA" + CTA "VER TODAS"
8. Marquee "A todo, gas" diulang 4x
9. Form kontak multi-step (#form)
10. Footer merah: wordmark raksasa "Beacon Labs Studio" ® + kolom NAVEGACIÓN / LEGALES / CONTACTO + baris copyright
11. Cookie banner (tengah bawah, di setiap halaman)

### Productos (/productos), atas ke bawah
1. Header (sama seperti homepage)
2. Halaman krem, headline "Burbujeo del Bueno"
3. 9 minuman, masing-masing dengan tagline + tautan "MÁS INFO."
4. Footer (tidak tercatat rinci di laporan untuk halaman ini — lihat §12)
5. Cookie banner

### Historia (/historia), atas ke bawah
1. Header (sama seperti homepage)
2. Hero "TE CUENTO, MI VIDA"
3. Timeline: 1953 → 1960-an → 1970-an → 2000-an
4. Tombol "Pausar" (apa yang dikontrol tidak terverifikasi — lihat §12)
5. Footer (tidak tercatat rinci di laporan untuk halaman ini — lihat §12)
6. Cookie banner

### Revoltosos (/revoltosos), atas ke bawah
1. Header (sama seperti homepage)
2. Headline "Estate Al Loro"
3. 5 item berita/event
4. Merch "Yo también tengo mis cositas" (6 item, harga / "AGOTADO", tautan "LO QUIERO" per item in-stock)
5. redes sociales "Sígueme, que no muerdo"
6. Footer (tidak tercatat rinci di laporan untuk halaman ini — lihat §12)
7. Cookie banner

### Prensa (/prensa), atas ke bawah
1. Header (sama seperti homepage)
2. Headline "Todo lo que necesitas para hablar de mí"
3. Tiga baris download: "Nota de Prensa", "Recursos Audiovisuales", "Recursos Gráficos" — di samping ilustrasi garis merah besar wanita dan naga
4. Footer (tidak tercatat rinci di laporan untuk halaman ini — lihat §12)
5. Cookie banner

### Folclórica S.XXI (/folclorica-s-xxi), atas ke bawah
1. Nav atas sendiri "INFO / JURADO / FOTOS" (tanpa hamburger)
2. Hero: foto performer di panggung + logo melingkar "LA FOLCLÓRICA DEL S.XXI" + baris "El arte de la folclórica lleva décadas esperando que alguien le dé la vuelta. ¿Eres tú? Cuatro galas, seis finalistas, un jurado y muchas ganas de ver qué tienes dentro."
3. "¿ESTO QUÉ ES?" (kontes seni musim panas) + "CONSULTA LAS BASES"
4. Host "CARMELA SOLANO" ("MAESTRA DE CEREMONIAS")
5. Juri 12 orang
6. "MECENAS"
7. Galeri 14 foto ber-heading "Lo que pasó en la verbena, se queda aquí."
8. Footer lebih pendek: "2026 ® Beacon Labs Studio. Un producto de Refrescos del Poniente. Design by tinta."
9. Cookie banner

## 7. PER SECTION

### 7.1 Header (semua halaman kecuali Folclórica S.XXI)
- Ikon redes sociales kiri atas.
- Logo "Beacon Labs Studio" di tengah.
- Hamburger dalam pill krem kanan atas.
- "SCROLL" kanan bawah.
- Hamburger membuka menu cream full-screen dengan X merah untuk menutup dan tautan merah raksasa (ini halaman, bukan anchor):
  - "MIS BEBIDAS" → /productos
  - "NOVEDADES" → /revoltosos
  - "MI VIDA" → /historia
  - "CONTACTO" → form homepage (#form)

### 7.2 Homepage — Hero (merah)
- Botol kaca diagonal berlabel "Beacon Labs Studio" / "FORMIDABLE GASEOSA" / "DESDE 1953".
- Headline: "LA BURBUJA IBÉRICA" (serif pada "IBÉRICA").
- Gelembung mengambang.
- TIDAK ada loader berteks: setiap halaman mula-mula menampilkan layar merah polos (homepage) atau layar krem/merah polos (subpage), hanya dengan ikon header dan cookie banner yang terlihat; konten hero lalu fade/scale masuk setelah beberapa detik. Di reload kedua, capture mid-load menunjukkan headline dan logo sudah terlihat sementara botol masih menganimasikan masuk. Layar merah kosong yang sama muncul di setiap load subpage, hero muncul setelah tunggu sekitar 5 detik. Durasi pasti tidak tercatat.

### 7.3 Homepage — Pernyataan + CTA
- "SETENTA AÑOS EN LOS MISMOS VASOS, EN LAS MISMAS BARRAS. HAY COSAS QUE NO PASAN DE MODA PORQUE NUNCA FUERON UNA MODA."
- CTA: "DESCUBRE MIS BEBIDAS".

### 7.4 Homepage — Ilustrasi wanita dan buaya (di-pin, zoom saat scroll)
- Ilustrasi garis merah full-screen, wanita berkacamata hitam dengan buaya, yang zoom saat scroll (scrollytelling, di-pin selama beberapa langkah scroll).

### 7.5 Homepage — Blok "Mi vida" / "Novedades" (tidak bisa ditangkap statis)
- Blok ini muncul di data halaman — contoh item Novedades "VALDEMORA DEL RÍO LA LÍA A TODO GAS CON LA FIESTA DE LA GASEOSA" — tapi animasi scroll yang di-pin mount/unmount section itu saat scroll, jadi heading-nya tidak bisa ditangkap dalam view statis yang bersih; ilustrasi buaya yang zoom menempati zona scroll itu.
- Di build, tampilkan sebagai section dengan catatan jujur (lihat §12 dan laporan beda).

### 7.6 Homepage — "COMO VERÁS NO SOY MUY CASERA…"
- "COMO VERÁS NO SOY MUY CASERA. YO SOY MÁS DE SOBREMESAS EN TERRAZAS, PICOTEO, BUENA COMPAÑÍA Y ALGO PARA BRINDAR."
- CTA: "MI GENTE".
- Mock-up ponsel ber-caption "BUENA COMPAÑÍA" menampilkan tiga orang di bar.

### 7.7 Homepage — "Mis bebidas"
- Judul: "Mis bebidas".
- Sub-teks: "Unos días más ácida, otros más dulce. Pero la esencia siempre es la misma."
- Tiga kartu: "SIFÓN", "LIMÓN", "COLA".
- CTA: "VER TODAS".

### 7.8 Homepage — Marquee
- "A todo, gas" diulang empat kali, berulang (marquee).

### 7.9 Homepage — Form kontak multi-step (#form)
- Langkah 1: "¿QUÉ TE TRAE POR AQUÍ?" — "Dime qué necesitas y vemos cómo te puedo ayudar, cariño." — dropdown "Quiero contactar" (opsi "Quiero contactar" / "Quiero colaborar") + tombol panah bundar.
- Langkah 2: "¿CÓMO TE LLAMAS?" — "Que no soy muy de formalidades, pero me gusta saber con quién hablo." — field "Tu nombre" (ditandai wajib) + tautan "ATRÁS".
- Maju satu langkah (tanpa data yang dimasukkan) menampilkan langkah 2; kembali dengan "ATRÁS"; tidak ada yang diketik atau dikirim selama observasi.
- Tiga opsi kontak "¿DÓNDE ESTOY?", "QUIERO DISTRIBUIR", "¿ME PATROCINAS?" terlihat di pembacaan teks halaman penuh pertama tapi tidak di langkah form yang dibuka — tidak terverifikasi (lihat §12).

### 7.10 Footer (merah, homepage)
- Wordmark raksasa "Beacon Labs Studio" dengan ®.
- "NAVEGACIÓN: PRODUCTOS, HISTORIA, REVOLTOSOS, PRENSA, FOLCLÓRICA S.XXI".
- "LEGALES: AVISO LEGAL, PRIVACIDAD, COOKIES, GESTIONAR COOKIES".
- "CONTACTO: hello@beaconlabsstudio.example".
- "2026 © Beacon Labs Studio. Todos los derechos reservados. Un producto de Refrescos del Poniente. Design by tinta."
- Tidak ada harga di homepage.

### 7.11 Cookie banner (semua halaman)
- Muncul di setiap halaman, tengah bawah, pill putih: "Cookies, que le vamos a hacer. Las uso para mejorar tu experiencia y entender cómo navegas por aquí. Elige con cuáles te quedas." + tautan "Cookie Policy" + tombol "Aceptar", "Rechazar", "Personalizar" + close "×".
- Tidak ada tombol yang diklik selama observasi. Di replika, banner ditampilkan saja; klik tombol boleh menutup banner (perilaku wajar).

### 7.12 Productos — /productos ("Mis Bebidas | Beacon Labs Studio")
- Halaman krem, headline "Burbujeo del Bueno".
- 9 minuman, masing-masing dengan tagline dan tautan "MÁS INFO.":
  - "FORMIDABLE GASEOSA" — "Mejor sola que mal acompañada."
  - "SIFÓN" — "Apunta y dispara"
  - "LIMÓN" — "Una agujita en la lengua"
  - "NARANJA" — "Contagio de buen rollo"
  - "LIMA LIMÓN" — "Ni una sin la otra"
  - "COLA" — "Donde voy, la cosa se pone buena."
  - "COLA ZERO" — "Zero azúcar. Zero drama."
  - "COLA ZERO ZERO" — "Dulces sueños, pequeña Beacon Labs Studio."
  - "TÓNICA" — "Amarga y con gracia"
- Tidak ada harga, tidak ada toko.

### 7.13 Historia — /historia ("Mi Vida | Beacon Labs Studio")
- Hero: "TE CUENTO, MI VIDA".
- Timeline:
  - 1953, "TODO EMPEZÓ EN VILLACLARA. AÑO 53" (tiga "gaseoseros" Mateo, Fermín dan Baltasar; dinamai dari karakter zarzuela Mari-Lola)
  - 1960-an, "DE BAR EN BAR, DE PLAZA EN PLAZA" (kooperatif UNIGAS 1955, BEBICASA 1964)
  - 1970-an, "YA NO PARABA EN CASA" (radio, TV, bar)
  - 2000-an, "EL TIEMPO ME DIO LA RAZÓN" (1998, Refrescos del Poniente)
- Tombol "Pausar" — apa yang dikontrol tidak terverifikasi (lihat §12).

### 7.14 Revoltosos — /revoltosos ("Mi Gente | Beacon Labs Studio")
- Headline: "Estate Al Loro".
- 5 item berita/event, yang pertama bertanggal "26 noviembre 2026" — "Valdemora del Río la lía A TODO GAS con la Fiesta de la Gaseosa"; juga item Luma "Site of the Day". Isi 3 item lainnya tidak tercatat rinci di laporan.
- Merch, "Yo también tengo mis cositas":
  - "BOTELLA VIDRIO - AGOTADO"
  - "TOTEBAG - 10,00 €€"
  - "CAMISETA - 15,00 €€"
  - "PÓSTER - 10,00 €€"
  - "CAMIÓN "A TODO GAS" - AGOTADO"
  - "POSAVASOS (X4) - 7,00 €€"
  - Tanda "€€" ganda tampil begitu di situs itu sendiri, terlihat di screenshot — ditulis PERSIS seperti di situs asli.
  - Setiap item in-stock dengan tautan "LO QUIERO"; tujuan tautan tidak diklik — tidak terverifikasi (lihat §12).
- redes sociales: "Sígueme, que no muerdo".

### 7.15 Prensa — /prensa
- Headline: "Todo lo que necesitas para hablar de mí".
- Tiga baris download: "Nota de Prensa", "Recursos Audiovisuales", "Recursos Gráficos" — di samping ilustrasi garis merah besar wanita dan naga.
- Isi download tidak dibuka; apakah berfungsi tidak terverifikasi (lihat §12).

### 7.16 Folclórica S.XXI — /folclorica-s-xxi
- Layout berbeda dengan nav atas sendiri "INFO / JURADO / FOTOS" (tanpa hamburger).
- Hero: foto performer di panggung dengan logo melingkar "LA FOLCLÓRICA DEL S.XXI" dan baris "El arte de la folclórica lleva décadas esperando que alguien le dé la vuelta. ¿Eres tú? Cuatro galas, seis finalistas, un jurado y muchas ganas de ver qué tienes dentro."
- "¿ESTO QUÉ ES?" (kontes seni musim panas), "CONSULTA LAS BASES".
- Host "CARMELA SOLANO" ("MAESTRA DE CEREMONIAS").
- Juri 12 orang: Vera Lagos, Nieves Paloma, Axel de la Cruz, Brisa Honda, Clara Gómez, Julián Soler, Carolina Bernat, Gaspar Gil, Antón Rivas, Raquel Marín, Laura S. Prado, Lidia Ferrer.
- "MECENAS".
- Galeri 14 foto ber-heading "Lo que pasó en la verbena, se queda aquí."
- Footer lebih pendek: "2026 ® Beacon Labs Studio. Un producto de Refrescos del Poniente. Design by tinta."

## 8. KOMPONEN & INTERAKSI

- Menu hamburger: overlay cream full-screen, X merah untuk menutup, tautan merah raksasa ke halaman (bukan anchor).
- Scrollytelling berat: botol hero scale dan bergerak mengikuti scroll, headline bergeser; ilustrasi wanita-dan-buaya di-pin dan zoom selama beberapa langkah scroll; gelembung melayang naik di hero; marquee "A todo, gas" berulang.
- Hover foto merch memunculkan tombol pill "LO QUIERO".
- Form kontak multi-step (langkah 1 → langkah 2 via tombol panah bundar; "ATRÁS" kembali).
- Cookie banner pill putih di tengah bawah setiap halaman.
- Tombol "Pausar" di Historia (yang dikontrol tidak terverifikasi).
- TIDAK ADA video di mana pun: tidak ada elemen `<video>`, player, kontrol, autoplay, atau durasi di homepage maupun halaman mana pun yang dikunjungi, dan kata "video" tidak muncul di teks homepage. Prensa memang menawarkan tautan download "Recursos Audiovisuales", yang isinya tidak dibuka.

### §8A Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Hero fade/scale masuk setelah layar merah kosong | Load homepage | Layar merah polos dulu (hanya ikon header + cookie banner terlihat), lalu konten hero fade/scale masuk; di reload kedua headline dan logo terlihat sementara botol masih menganimasikan masuk | tidak tercatat | V |
| 2 | Layar kosong di load subpage, hero muncul setelah tunggu | Load subpage (/productos, /historia, dst.) | Layar krem/merah polos dulu, hero muncul setelah tunggu sekitar 5 detik | tidak tercatat | V |
| 3 | Botol hero scale dan bergerak mengikuti scroll; headline bergeser | Scroll di hero | Botol scale dan bergerak mengikuti scroll, headline bergeser saat scroll | tidak tercatat | V |
| 4 | Gelembung melayang naik di hero | Otomatis / load | Gelembung mengambang naik di hero merah | tidak tercatat | V |
| 5 | Ilustrasi wanita-dan-buaya di-pin dan zoom saat scroll | Scroll | Ilustrasi garis merah full-screen di-pin dan zoom selama beberapa langkah scroll | tidak tercatat | V |
| 6 | Marquee "A todo, gas" berulang | Otomatis | Teks "A todo, gas" diulang empat kali dan bergerak berulang (marquee) | tidak tercatat | V |
| 7 | Menu hamburger membuka overlay full-screen | Klik hamburger | Menu cream full-screen terbuka dengan X merah dan tautan merah raksasa "MIS BEBIDAS", "NOVEDADES", "MI VIDA", "CONTACTO" | tidak tercatat | V |
| 8 | Hover foto merch memunculkan tombol pill "LO QUIERO" | Hover pada foto merch | Tombol pill "LO QUIERO" muncul di atas foto merch saat hover | tidak tercatat | V |
| 9 | Form kontak maju langkah 1 → langkah 2 | Klik tombol panah bundar di langkah 1 | Langkah 1 "¿QUÉ TE TRAE POR AQUÍ?" berganti ke langkah 2 "¿CÓMO TE LLAMAS?"; tautan "ATRÁS" kembali ke langkah 1 | tidak tercatat | V |
| 10 | Cookie banner tampil di setiap halaman | Load halaman | Pill putih muncul di tengah bawah di setiap halaman dengan teks cookie + tombol "Aceptar", "Rechazar", "Personalizar" dan "×" | tidak tercatat | V |
| 11 | Animasi mount/unmount blok "Mi vida" / "Novedades" saat scroll | Scroll | Section di-pin mount/unmount saat scroll; penampilan statis blok tidak bisa ditangkap dalam view statis yang bersih | tidak tercatat | B |
| 12 | Tombol "Pausar" di Historia | Klik "Pausar" | Tombol "Pausar" terlihat di Historia; apa yang dikontrolnya tidak jelas (tidak ada player yang terlihat) | tidak tercatat | B |
| 13 | Tujuan tautan merch "LO QUIERO" | Klik "LO QUIERO" | Tautan tidak diklik selama observasi; ke mana mengarah tidak terverifikasi | tidak tercatat | B |
| 14 | Opsi kontak "¿DÓNDE ESTOY?", "QUIERO DISTRIBUIR", "¿ME PATROCINAS?" | Membuka form kontak | Opsi-opsi ini terlihat di pembacaan teks halaman penuh pertama tapi tidak di langkah form yang dibuka | tidak tercatat | B |
| 15 | Hover state umum (elemen lain) | Hover | Tidak dites selama observasi | tidak tercatat | B |
| 16 | Loader berteks / logo / persen / spinner | Load halaman | Tidak ada loader yang teramati dengan teks, logo, persen, atau spinner di load pertama maupun kedua reload | tidak tercatat | X |
| 17 | Video di mana pun | — | Tidak ada elemen video, player, kontrol, autoplay, atau durasi di homepage maupun halaman mana pun yang dikunjungi | tidak tercatat | X |
| 18 | Pop-up / modal lain | — | Tidak ada pop-up atau modal lain yang terlihat selain menu overlay full-screen | tidak tercatat | X |
| 19 | Autoplay | — | Tidak ada autoplay yang teramati | tidak tercatat | X |

Terdokumentasi: 10 gerakan. Belum teramati: 9 gerakan/elemen.

## 9. ALUR

- Navigasi antar halaman: klik hamburger → tautan menu ("MIS BEBIDAS" → /productos, "NOVEDADES" → /revoltosos, "MI VIDA" → /historia, "CONTACTO" → form homepage #form); tautan footer NAVEGACIÓN ke PRODUCTOS / HISTORIA / REVOLTOSOS / PRENSA / FOLCLÓRICA S.XXI; logo "Beacon Labs Studio" kembali ke homepage.
- Form kontak: langkah 1 pilih dropdown "Quiero contactar" (opsi "Quiero contactar" / "Quiero colaborar") → klik tombol panah bundar → langkah 2 isi field "Tu nombre" (wajib) → (langkah selanjutnya tidak dibuka; tidak ada yang diketik atau dikirim selama observasi).
- Merch: hover foto merch → tombol pill "LO QUIERO" muncul → klik (tujuan tidak diklik, tidak terverifikasi).
- Prensa: klik baris download "Nota de Prensa" / "Recursos Audiovisuales" / "Recursos Gráficos" (isi dan fungsi tidak dibuka, tidak terverifikasi).
- Tidak ada alur pembelian, keranjang, atau checkout di homepage (tidak ada harga di homepage; tidak ada toko di /productos).

## 10. RESPONSIF

- Perilaku mobile/tablet: tidak terverifikasi selama observasi — tidak ditebak.
- Observasi dilakukan di desktop (browser cloud).

## 11. YANG TIDAK ADA

- Loader berteks, logo, persen, atau spinner (hanya layar merah/krem kosong beberapa detik).
- Video di mana pun (tidak ada elemen video, player, kontrol, autoplay, atau durasi).
- Pop-up atau modal lain selain menu overlay full-screen.
- Harga di homepage; harga dan toko di /productos.
- Form selain form kontak multi-step homepage.
- Harga/toko di halaman mana pun kecuali harga merch di /revoltosos (lihat §7.14).

## 12. YANG BELUM PASTI

- Penampilan statis blok homepage "Mi vida" / "Novedades": muncul di data halaman (contoh item Novedades "VALDEMORA DEL RÍO LA LÍA A TODO GAS CON LA FIESTA DE LA GASEOSA") tapi animasi scroll yang di-pin mount/unmount section itu saat scroll, jadi heading-nya tidak bisa ditangkap dalam view statis yang bersih; ilustrasi buaya yang zoom menempati zona scroll itu. Di build, blok ini ditampilkan sebagai section dengan catatan jujur.
- Apa yang dikontrol tombol "Pausar" di Historia (tidak ada player yang terlihat). Di build, tombolnya ditampilkan dan dicatat tidak terverifikasi.
- Ke mana tautan merch "LO QUIERO" mengarah (tidak diklik).
- Tiga opsi kontak "¿DÓNDE ESTOY?", "QUIERO DISTRIBUIR", "¿ME PATROCINAS?" yang terlihat di pembacaan teks halaman penuh pertama tapi tidak di langkah form yang dibuka.
- Halaman legal (Aviso Legal, Privacidad, Cookies) — tidak dibuka.
- Isi download Prensa ("Nota de Prensa", "Recursos Audiovisuales", "Recursos Gráficos") dan apakah berfungsi.
- Isi 3 dari 5 item berita/event di /revoltosos selain item pertama ("Valdemora del Río…") dan item Luma "Site of the Day".
- Footer halaman dalam (/productos, /historia, /revoltosos, /prensa) — tidak tercatat rinci di laporan; hanya footer homepage dan footer pendek Folclórica S.XXI yang tercatat.
- Durasi pasti loader/layar kosong dan semua durasi animasi (tidak tercatat).
- Warna hex pasti, berat font, ukuran font, lebar container, padding, jarak antar-section (tidak tercatat).
- Perilaku hover selain hover foto merch (tidak dites).
- Perilaku mobile/tablet.
