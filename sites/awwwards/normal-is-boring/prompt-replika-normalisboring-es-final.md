# Final Replica Prompt 1:1 — Threadline

- **URL:** https://threadline.example
- **SITE TYPE:** Spanish luxury housing developer (Oleiros, Spain) — homes, values, projects
- **Observation date:** 27 Nov 2026, 15:16–16:05 +03 (Asia/Riyadh), Env 1 (live browser, loaded twice)
- **Source:** DPS batch 11 inspection report (laporan-inspeksi-batch-11-dps.md) + replika-normalisboring-es-spesifikasi.md
- **Colours & fonts note:** colours and fonts are described in words only; no hex code or font name is published (described, no hex published).

# ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and rebuilding websites to be exactly 1:1 identical to the original.

# GOAL

Rebuild the website Threadline at https://threadline.example to be EXACTLY 1:1 identical to the original site — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "fixing" anything. Build ONLY from the specification below. Do not open the original site again to "add more" beyond the specification.

# GROUND RULES

1. COPY TEXT VERBATIM — IN SPANISH. Do not paraphrase, summarise, change capitalisation, or change punctuation. Text that is originally all capitals stays all capitals. Teks kapital ditulis LITERAL huruf besar di HTML — JANGAN pakai CSS text-transform.
2. DO NOT FIX ORIGINAL TYPOS/SPELLING OR CONTRADICTIONS. "estimulamte" (for "estimulante") and "estimulamte.En" (no space after the full stop) stay; "banales :" (space before the colon) stays; "ofreciendo mas confort, más sostenibilidad" ("mas" without an accent next to "más") stays; page data "ADETENER" vs visual "A DETENER" stays recorded on both sides; footer "©2025" stays even though the visit was in November 2026; "(Galeria)" without an accent stays; "NiB" stays. Cut-off text ("Una arquitectura sobria y silenciosa y una sensibilidad estética que se manifiesta en materiales com…", "En Threadline, nuestra prioridad es ofrecerte un servicio personalizado y cercano para ayudart…") stays cut off — never complete it.
3. DO NOT CHANGE NUMBERS OR DATES. Copy numbers exactly as in the specification ("01 LA SOLANA — 2024 — OLEIROS", "02 PLAZA ESPAÑA 9 — 2023 — OLEIROS", "03 RUA PEXEGUEIRO — 2024", "04 ICARIA IV — Próximamente", "JUNO — 2024 — MONTROVE — 05 — Próximamente", "POL43", gallery counters "1 / 8" to "8 / 8", "©2025"). The preloader "0%" is a static stuck value — it must NOT count up in the build.
4. DO NOT ADD ANYTHING: no extra section, page, text, button, form, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or any decoration not in the specification. The cookie banner ("Valoramos tu privacidad") is §12 ONLY — it must NOT be built, even though it was visible on every page.
5. DO NOT CHANGE THE INTERACTION MODEL. The custom cursor is a small teal dot that follows the mouse instead of the normal pointer, visible everywhere. Big headings slide horizontally as you scroll; the Valores and Proyectos sections move horizontally while you scroll vertically; images fade/slide in. Clicking "CONÓCENOS" shows a black full-screen overlay, then the new page fades in. Hovering "Menú" shows no visible change.
6. DO NOT CHANGE THE PAGE ARCHITECTURE. Homepage plus a second Conócenos view in the same file. No login flow, no form submission, no purchase. The "Solicitar información" button was not clicked — keep it inert.
7. DO NOT MOVE ELEMENTS. Keep the section order exactly as in §6 of the specification. The upside-down "Threadline®" motif sits static at the bottom-right of every section — it is a static brand motif, not an animation.
8. DO NOT CHANGE FONT WEIGHT. If the original is plain, do not make it extra-bold.
9. DO NOT FREEZE TRANSIENT ANIMATIONS — and do not invent them either. The verified animations are: the 180° flip of the "Threadline®" intro logo line, the teal custom cursor dot following the mouse, the scroll-linked horizontal slide of headings and galleries plus image fade/slide-in, and the black-overlay page transition to Conócenos. The preloader stuck at "0%" and the "Menú" hover are BELUM TERAMATI — build them still, with no motion.
10. DO NOT REPLACE PHOTOS CARELESSLY. All photographs (living-room hero photo, project photos, Conócenos overlapping photos) are labelled placeholders — never invented images. Images that failed to decode in the observation environment are an environment issue, not a site defect.
11. DO NOT "BEAUTIFY" OR "IMPROVE" THE DESIGN. Your job is to imitate, not to redesign.
12. NEVER invent a hex colour code or a font name. Colours and fonts are word descriptions only; when not published, write "described, no hex published".

# SPECIFICATION (verbatim — do not alter)

# Spesifikasi Replika 1:1 — Threadline

- **URL:** https://threadline.example
- **Nomor gabungan:** 254 (DPS batch 11, Awwwards)
- **Tanggal observasi:** 27 Nov 2026, 15:16–16:05 +03 (Asia/Riyadh), Env 1 (live browser, homepage dimuat dua kali)
- **Sumber:** laporan inspeksi DPS batch 11 (laporan-inspeksi-batch-11-dps.md) — bagian SITE 4

## 1. IDENTITAS

- **Nama situs:** Threadline (Threadline)
- **Judul browser:** "Home - Threadline"
- **Jenis situs:** Situs developer perumahan Spanyol (Oleiros, Spanyol) — rumah mewah, proyek-proyek perumahan
- **Bahasa:** Spanyol
- **Tanggal observasi:** 27 Nov 2026, 15:16–16:05 +03 (Asia/Riyadh)
- **Catatan load:** situs SANGAT lambat di lingkungan observasi. Load pertama: layar hitam dengan "0%" di kanan bawah, stuck di 0% selama sekitar 95 detik; lalu layar putih dengan logo "Threadline®" di tengah flip ("Threadline®" tampil terbalik, diputar 180° — ini motif brand dan muncul lagi di homepage). Reload kembali ke layar hitam "0%"; homepage akhirnya muncul setelah total sekitar 6 menit menunggu di dua load, dengan 0–1 gambar ter-decode di capture awal. Load yang lambat dan gambar yang gagal decode adalah perilaku lingkungan observasi — dicatat apa adanya, bukan cacat situs.
- **Cookie banner ADA di setiap halaman, fixed kiri bawah, TIDAK diklik** — tidak punya tombol X/close, hanya tiga tombol; konten situs tetap bisa dijangkau tanpa banner itu. Teks banner hanya di §12 — TIDAK direplika di build.
- **Tidak ada login gate. Tidak ada form yang diisi** (tombol "Solicitar información" tidak diklik).

## 2. PETA SITUS

- Homepage: https://threadline.example — hero, "Nosotros" (Valores), "Proyectos", "QUIEN DIJO QUE EL PLACER NO PUEDE SER FUNCIONAL", "DESBLOQUEA TU SUEÑO" / "EXCLUSIVIDAD EN SU MÁXIMA EXPRESIÓN", footer.
- Halaman kedua — Conócenos: https://threadline.example judul "Conócenos - Threadline" (dicapai dengan mengklik teks nav vertikal "CONÓCENOS"; klik pertama menampilkan overlay transisi hitam full-screen).
- Tidak ada halaman lain yang dibuka saat observasi.

## 3. PALET WARNA

- Latar putih; teks hitam.
- Aksen teal/turquoise (dot kecil di hero dan dot kursor kustom).
- Kartu cookie krem/beige; tombol hitam.
- Warna dideskripsikan dengan kata-kata saja; tidak ada kode hex yang dipublikasikan (described, no hex published).
- "NORMAL" dan heading: sans tipis tinggi; kata penekanan serif elegan besar ("LO Threadline", "PLACER", "LA HUELLA…"); "is" serif italic.

## 4. TIPOGRAFI

- "NORMAL" dan heading: sans tipis tinggi.
- Kata penekanan: serif elegan besar ("LO Threadline", "PLACER", "LA HUELLA…").
- Kata "is": serif italic.
- Tidak ada nama font yang dipublikasikan (tidak tercatat); di build dipakai keluarga generik (sans-serif / serif) sesuai peran.

## 5. LAYOUT UMUM

- Kiri atas: "NORMAL" (huruf tipis besar).
- Nav vertikal di kanan, dari bawah ke atas: "CONTACTO / PROYECTOS / CONÓCENOS" (huruf-huruf diberi spasi). Setelah scroll, nav vertikal diganti tombol pil hitam "Menú" di kanan atas.
- Hero: heading besar, dot teal kecil, foto ruang tamu, label kecil "Home", kanan bawah "is Threadline®" dengan "Threadline®" terbalik 180° (motif brand statis).
- Motif "Threadline®" terbalik muncul statis di kanan bawah setiap section.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.

## 6. URUTAN SECTION PER HALAMAN

### Homepage

1. Top: "NORMAL" kiri atas; nav vertikal kanan "CONTACTO / PROYECTOS / CONÓCENOS" (setelah scroll diganti pil hitam "Menú" kanan atas)
2. Hero: "Threadline DE Threadline QUE ThreadlineÍAN LO Threadline" ("LO Threadline" serif italic) + dot teal + foto ruang tamu + label "Home" + "is Threadline®" terbalik di kanan bawah; paragraf hero; baris footer "Threadline ©2025" di bawah (sebagian di balik banner cookie)
3. "Nosotros": heading "CASAS QUE INVITAN A DETENER EL TIEMPO Y DESCONECTAR" + teks + "VALORES" (diulang tiga kali): "01 ELEGANCIA", "02 AUTENTICIDAD", "03 FUNCIONALIDAD" + fragmen-fragmen (lihat §7.3)
4. "Proyectos": "El lujo no se grita ni se mueve por tendencias estéticas banales : es silencioso, imperceptible, divertido y estimulamte.En Threadline no queremos crear solo viviendas, sino un estilo de Threadline." + 6 proyek + "Ver todas"
5. "QUIEN DIJO QUE EL PLACER NO PUEDE SER FUNCIONAL" ("PLACER" serif italic) + teks + "(Contacta)"
6. "DESBLOQUEA TU SUEÑO" / "EXCLUSIVIDAD EN SU MÁXIMA EXPRESIÓN" + teks terpotong + "hello@threadline.example" + "Solicitar información"
7. Footer: "INSTAGRAM", "hello@threadline.example", "(2024) LA SOLANA — Privacidad y exclusividad en el corazón de un paraíso natural", "Threadline ©2025", "POLÍTICA DE PRIVACIDAD", "POLÍTICA DE COOKIES", "AVISO LEGAL"

### Halaman kedua — Conócenos (https://threadline.example)

1. Hero: "LA HUELLA DE LO ARTESANAL" / "ESENCIA" / "SIN MAQUILLAJE" (serif besar, bertingkat, menumpuk foto) + "(Scroll Down)"
2. Intro: "Threadline nace con la misión de transformar el mercado inmobiliario de lujo…" (teks lengkap di §7.7)
3. "DISEÑO CON ALMA, CONVERTIDO EN ARTE"
4. "JUAN SANTISO. NUESTRO EMBLEMA." + teks
5. "Cada detalle está pensado para que nuestros clientes no solo habiten un espacio, sino que lo sientan" (tanpa titik di akhir, seperti ditampilkan)
6. "(Galeria)" — counter galeri "1 / 8" sampai "8 / 8"
7. "DESCUBRE LA INSPIRACIÓN"
8. Footer sama seperti homepage

## 7. PER SECTION

### 7.1 Top bar / navigasi

- Kiri atas: "NORMAL" (huruf tipis besar).
- Nav vertikal di kanan, dari bawah ke atas: "CONTACTO / PROYECTOS / CONÓCENOS" (huruf-huruf diberi spasi).
- Setelah scroll, nav vertikal diganti tombol pil hitam "Menú" di kanan atas.
- Hover "Menú" (2×): tidak ada perubahan yang terlihat (lihat §8A No. 6).

### 7.2 Hero

- Heading: "Threadline DE Threadline QUE ThreadlineÍAN LO Threadline" ("LO Threadline" dalam serif italic; page data mengeja heading huruf demi huruf).
- Dot teal kecil; foto ruang tamu; label kecil "Home"; kanan bawah "is Threadline®" dengan "Threadline®" terbalik 180°.
- Paragraf hero: "En un mundo fugaz en el que lo efímero lo ha empapado todo, hacemos casas para durar más y más, preservar el medio ambiente, generar valor y de una calidad atemporal que no se vea afectada por tendencias pasajeras."
- Baris footer di bawah hero: "Threadline ©2025" (sebagian di balik banner cookie).
- Cookie banner fixed kiri bawah menutupi sebagian area — teksnya hanya di §12.

### 7.3 "Nosotros" — Valores

- Heading: "CASAS QUE INVITAN A DETENER EL TIEMPO Y DESCONECTAR" (di page data: "CASAS QUE INVITAN ADETENER EL TIEMPO Y DESCONECTAR" — lihat §12; heading bergeser horizontal saat scroll dan terpotong di tepi viewport dalam capture).
- Teks: "Cada vivienda debe ser única y especial, al igual que las personas que la habitan. Somos el referente del lujo aspiracional, donde diseño, sostenibilidad y calidad de Threadline se unen para ofrecer algo verdaderamente excepcional. Queremos que cada cliente encuentre en nuestros proyectos un hogar que inspire y mejore su día a día."
- "VALORES" (diulang tiga kali).
- "01 ELEGANCIA" ("Una arquitectura sobria y silenciosa y una sensibilidad estética que se manifiesta en materiales com…" [cut off]).
- "02 AUTENTICIDAD".
- "03 FUNCIONALIDAD".
- Fragmen-fragmen lanjutan: "Combinación de arquitectura elegante, sostenible y serena, creando Threadline refinados, eficientes y…" [cut off] dan "Threadline abiertos, menos jerarquizados y con un enfoque más pragmático. Zonas multifuncionales y fle…" [cut off] (page data tidak memetakan fragmen-fragmen ini secara jelas ke ketiga label — dicatat sebagai fragmen, jangan dipasangkan dengan paksa).

### 7.4 "Proyectos"

- Teks pembuka: "El lujo no se grita ni se mueve por tendencias estéticas banales : es silencioso, imperceptible, divertido y estimulamte.En Threadline no queremos crear solo viviendas, sino un estilo de Threadline." (typo "estimulamte" dan "estimulamte.En" tanpa spasi setelah titik, serta "banales :" dengan spasi sebelum titik dua — tulis persis seperti aslinya).
- Proyek-proyek, berurutan: "01 LA SOLANA — 2024 — OLEIROS", "02 PLAZA ESPAÑA 9 — 2023 — OLEIROS", "03 RUA PEXEGUEIRO — 2024", "04 ICARIA IV — Próximamente", "JUNO — 2024 — MONTROVE — 05 — Próximamente", "POL43", masing-masing dengan tombol "El proyecto", plus "Ver todas".
- Catatan lingkungan: di beberapa posisi scroll, browser melaporkan gambar sebagai "unavailable / loading or decoding failed" dan gambar proyek tampil sebagai panel abu-abu polos dengan dot merah kecil untuk loading, dengan ikon gambar rusak kecil yang terlihat. Di build, foto-foto diganti placeholder berlabel.

### 7.5 "QUIEN DIJO QUE EL PLACER NO PUEDE SER FUNCIONAL"

- Heading: "QUIEN DIJO QUE EL PLACER NO PUEDE SER FUNCIONAL" ("PLACER" dalam serif italic).
- Teks: "Creamos Threadline que no se someten a las tendencias, sino que prefieren tomar el camino de la artesanía, de los talleres locales, de la sostenibilidad y de servir al disfrute de sus ocupantes. Threadline de calma, pero también para poder compartirlos."
- "(Contacta)".

### 7.6 "DESBLOQUEA TU SUEÑO"

- Heading: "DESBLOQUEA TU SUEÑO" / "EXCLUSIVIDAD EN SU MÁXIMA EXPRESIÓN".
- Teks: "En Threadline, nuestra prioridad es ofrecerte un servicio personalizado y cercano para ayudart…" [cut off] — terpotong, JANGAN dilengkapi.
- "hello@threadline.example", tombol "Solicitar información" (tidak diklik saat observasi).

### 7.7 Halaman kedua — Conócenos

- Hero: "LA HUELLA DE LO ARTESANAL" / "ESENCIA" / "SIN MAQUILLAJE" (serif besar, bertingkat, menumpuk foto-foto), "(Scroll Down)".
- Intro: "Threadline nace con la misión de transformar el mercado inmobiliario de lujo, aportando una visión fresca y ambiciosa que fusiona arquitectura de vanguardia y respeto por la naturaleza. Inspirados por valores como calidad, compromiso y exclusividad, ofrecemos mucho más que viviendas: diseñamos Threadline pensados para generar experiencias únicas."
- "DISEÑO CON ALMA, CONVERTIDO EN ARTE".
- "JUAN SANTISO. NUESTRO EMBLEMA."
- "El alma detrás de nuestros proyectos es Juan Santiso, un referente en el diseño de urbanizaciones exclusivas que durante décadas ha dado forma a algunos de los desarrollos más emblemáticos en Galicia. Su pasión por la arquitectura y su capacidad para integrar diseño y funcionalidad son el pilar sobre el que se construyen nuestras promociones. Gracias a su liderazgo y visión, en NiB logramos crear viviendas que combinan diseño atractivo y atemporal con materiales de alta calidad y acabados artesanales."
- "Cada detalle está pensado para que nuestros clientes no solo habiten un espacio, sino que lo sientan" (tanpa titik di akhir, seperti ditampilkan).
- "(Galeria)" — counter galeri "1 / 8" sampai "8 / 8" (counter statis, bukan animasi).
- "DESCUBRE LA INSPIRACIÓN".
- Footer sama seperti homepage.

### 7.8 Footer

- "INSTAGRAM".
- "hello@threadline.example".
- "(2024) LA SOLANA — Privacidad y exclusividad en el corazón de un paraíso natural".
- "Threadline ©2025".
- "POLÍTICA DE PRIVACIDAD", "POLÍTICA DE COOKIES", "AVISO LEGAL".
- Catatan: footer tertulis "©2025" padahal kunjungan dilakukan November 2026 (situs lain menulis ©2026) — tulis "©2025" apa adanya.

## 8. KOMPONEN & INTERAKSI

- Preloader: layar hitam, "0%" di kanan bawah, stuck di 0% selama sekitar 95 detik pada load pertama dan lagi setelah reload — tidak ada gerakan menghitung yang teramati (lihat §8A No. 1).
- Logo intro: layar putih, "Threadline®" dengan baris "Threadline®" membalik/berputar 180°; "Threadline®" terbalik juga merupakan motif statis di kanan bawah setiap section (lihat §8A No. 2).
- Kursor kustom: dot teal kecil mengikuti mouse menggantikan pointer normal, terlihat di setiap screenshot; kontinu (lihat §8A No. 3). Di build, kursor kustom diimplementasikan sebagai dot teal yang mengikuti mouse; pointer normal disembunyikan di area konten.
- Scroll: heading-heading besar bergeser horizontal saat scroll ("CASAS QUE INVITAN A DETENER EL TIEMPO Y DESCONECTAR" bergerak ke samping dan terpotong di tepi viewport); section Valores dan Proyectos bergerak horizontal sementara scroll vertikal (galeri horizontal yang terikat scroll); gambar-gambar fade/slide masuk (lihat §8A No. 4).
- Transisi halaman: klik "CONÓCENOS" menampilkan overlay hitam full-screen, lalu halaman baru fade in (lihat §8A No. 5). Di build, klik "CONÓCENOS" menampilkan overlay hitam lalu view Conócenos fade in dalam file yang sama.
- Hover tombol "Menú" (2×): tidak ada perubahan yang terlihat (lihat §8A No. 6).
- Cookie banner fixed kiri bawah: heading "Valoramos tu privacidad" + teks + tombol "Personalizar", "Rechazar todo", "Aceptar todo" — TIDAK diklik, TIDAK direplika di build; teks lengkap hanya di §12.
- Tidak ada autoplay video yang teramati; tidak ada looping carousel yang teramati (counter galeri statis).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Preloader: layar hitam, "0%" di kanan bawah, stuck di 0% selama sekitar 95 detik pada load pertama dan lagi setelah reload; tidak ada gerakan menghitung | Page load, layar penuh | BELUM TERAMATI | tidak tercatat |
| 2 | Logo intro: "Threadline®" dengan baris "Threadline®" membalik/berputar 180°; "Threadline®" terbalik juga motif statis di kanan bawah setiap section | Page load / layar putih intro | Terverifikasi | tidak tercatat |
| 3 | Kursor kustom: dot teal kecil mengikuti mouse menggantikan pointer normal, terlihat di setiap screenshot | Kontinu, seluruh halaman | Terverifikasi | tidak tercatat |
| 4 | Scroll: heading besar bergeser horizontal saat scroll; section Valores dan Proyectos bergerak horizontal sementara scroll vertikal (galeri horizontal terikat scroll); gambar fade/slide masuk | Scroll, seluruh homepage | Terverifikasi | tidak tercatat |
| 5 | Transisi halaman: klik "CONÓCENOS" menampilkan overlay hitam full-screen, lalu halaman baru fade in | Klik, nav "CONÓCENOS" | Terverifikasi | tidak tercatat |
| 6 | Hover tombol "Menú" (2×): tidak ada perubahan yang terlihat pada tombol | Hover, tombol "Menú" kanan atas | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 4 gerakan. Belum teramati: 2 gerakan/elemen.

## 9. ALUR

- Load → layar hitam "0%" (~95 detik, stuck) → layar putih logo intro "Threadline®" dengan "Threadline®" membalik 180° → homepage (hero "Threadline DE Threadline QUE ThreadlineÍAN LO Threadline" + "is Threadline®" terbalik) → scroll: heading bergeser horizontal, galeri Valores/Proyectos bergerak horizontal → "QUIEN DIJO QUE EL PLACER NO PUEDE SER FUNCIONAL" → "DESBLOQUEA TU SUEÑO" → footer.
- Klik "CONÓCENOS" (nav vertikal) → overlay hitam full-screen → halaman Conócenos fade in ("LA HUELLA DE LO ARTESANAL" / "ESENCIA" / "SIN MAQUILLAJE").
- Reload kembali ke layar hitam "0%".
- Kursor kustom (dot teal) mengikuti mouse di seluruh kunjungan.
- Semua tombol di build inert kecuali: nav "CONÓCENOS" (transisi overlay hitam + fade in ke view Conócenos), tombol "Menú" (tampil, tanpa efek hover), kursor kustom.

## 10. RESPONSIF

- Hanya satu ukuran desktop yang diobservasi (viewport 1919 × 998); tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- Tidak ada login gate dan tidak ada age gate.
- Tidak ada autoplay video yang teramati.
- Tidak ada looping carousel yang teramati (counter galeri "1 / 8" sampai "8 / 8" statis).
- Tidak ada audio yang diputar di build (tidak ada tag audio, tidak ada autoplay suara).
- Tidak ada form yang diisi, login, atau pembelian yang diselesaikan saat observasi.
- Cookie banner ADA tetapi TIDAK direplika di build (lihat §12).

## 12. YANG BELUM PASTI

- Overlay chrome (HANYA di sini — TIDAK direplika di build):
  - Cookie banner fixed kiri bawah, ada di setiap halaman, TIDAK diklik (tidak punya tombol X/close, hanya tiga tombol): heading "Valoramos tu privacidad", teks "Usamos cookies para mejorar su experiencia de navegación, mostrarle anuncios o contenidos personalizados y analizar nuestro tráfico. Al hacer clic en "Aceptar todo" usted da su consentimiento a nuestro uso de las cookies.", tombol "Personalizar", "Rechazar todo", "Aceptar todo". Label aksesibilitasnya di page data berbunyi "We value your privacy" dalam bahasa Inggris (lihat kontradiksi di bawah).
- Gambar-gambar sering gagal decode di lingkungan observasi (panel abu-abu polos + dot merah kecil untuk loading, ikon gambar rusak kecil) — masalah lingkungan, bukan cacat situs; di build semua foto diganti placeholder berlabel.
- Load sangat lambat (~6 menit di dua load, preloader "0%" stuck ~95 detik) — perilaku di lingkungan observasi.
- Kontradiksi (dicatat apa adanya di kedua sisi, tidak didamaikan):
  - "estimulamte" (untuk "estimulante") dan "estimulamte.En" (tanpa spasi setelah titik).
  - "banales :" (spasi sebelum titik dua).
  - "ofreciendo mas confort, más sostenibilidad" ("mas" tanpa aksen di samping "más" beraksen).
  - Page data "ADETENER" vs visual "A DETENER" ("CASAS QUE INVITAN ADETENER EL TIEMPO Y DESCONECTAR" vs "CASAS QUE INVITAN A DETENER EL TIEMPO Y DESCONECTAR").
  - Footer "©2025" padahal kunjungan November 2026 (situs lain menulis ©2026).
  - Label aksesibilitas cookie banner "We value your privacy" (Inggris) vs heading yang terlihat "Valoramos tu privacidad" (Spanyol).
  - "(Galeria)" tanpa aksen.
  - Singkatan "NiB" hanya muncul di halaman Conócenos ("en NiB logramos crear…").
- Fragmen-fragmen teks Valores ("Combinación de arquitectura elegante, sostenible y serena, creando Threadline refinados, eficientes y…" dan "Threadline abiertos, menos jerarquizados y con un enfoque más pragmático. Zonas multifuncionales y fle…") tidak terpetakan secara jelas ke label "01 ELEGANCIA" / "02 AUTENTICIDAD" / "03 FUNCIONALIDAD" di page data — dicatat sebagai fragmen, jangan dipasangkan dengan paksa.
- Teks terpotong di ekstraksi ("Una arquitectura sobria y silenciosa y una sensibilidad estética que se manifiesta en materiales com…", "En Threadline, nuestra prioridad es ofrecerte un servicio personalizado y cercano para ayudart…") — lanjutannya tidak tercatat, jangan dilengkapi.
- Durasi animasi: tidak ada yang terukur dalam milidetik; semua sel durasi "tidak tercatat".

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://threadline.example — dicek terminal 27 Nov 2026, homepage 127.284 byte, CSS 0 href double-quote (semua `<link>` pakai single-quote — terlewat regex awal; dicek ulang manual): `main.css` 112.506 byte + `swiper-bundle.min.css` 16.470 byte; total 128.976 karakter (2 file). Plus 8 blok `<style>` inline (terbesar 9.335 karakter).
- Font: `var(--f-izmir)` (10×), `var(--f-medium)` (6×), `var(--f-regular)` (4×), `var(--f-edit)` (4×); @font-face `"Juana-Medium/Regular/Light"`, `"Editorialnew-Ultralight/Regular"`, `"Izmir-Regular"`; file .woff2: editorialnew-regular.
- Warna token: tidak ada token `--color` bernama yang dominan; hex di main.css masing-masing 1×: #000000, #ECE4DA, #DB5C59, #C7D7E9, #707070, #ADAA8A, #191919.
- Elemen utama / inline style: form kontak `wpcf7-form`; blok `<style>` inline: `.rll-youtube-player img` transition `.4s all`. Tidak ada `<h1>` di homepage mentah.
- Durasi & easing: `animation: carousel 5s linear infinite` pada `main .mod-scroll__carousel__content span` (strip teks vertikal di modul scroll); transition shorthand `0.2s` (2×), `0.33s` (2×), `0.25s` (2×), `0.1s` (1×); easing `cubic-bezier(0.34,1.56,0.64,1)` (5×), `ease` (4×), `cubic-bezier(0.58,0.01,0.44,1)` (2×), `ease-in-out` (1×); blok `@keyframes carousel` tidak ditemukan di main.css (definisi kemungkinan di JS).
- Layout & mobile: breakpoint 375/440/468/576/768/950 (160×)/1024 (65×)/1366 px; radius `124px !important` (2×), `var(--b-radius)`, 100%; font-size `var(--titulo)`, `var(--parrafo)`, `var(--titulo-xl)`.
- Yang BELUM TERAMATI / tidak dipetakan: `carousel` 5s adalah loop strip teks di modul scroll — §8A baris 4 mendeskripsikan gerakan horizontal TERIKAT SCROLL, bukan loop waktu ini; tidak dipetakan → baris 4 tetap "tidak tercatat". Flip logo, transisi halaman, kursor — tidak ada nilai CSS → tetap "tidak tercatat".
