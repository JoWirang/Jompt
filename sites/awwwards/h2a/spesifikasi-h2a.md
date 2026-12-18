# SPESIFIKASI REPLIKA — Type & Grid Plus

- URL: https://typegridplus.example
- Jenis situs: Agensi komunikasi & marketing, Valmarin (bahasa Prancis — replika tetap bahasa Prancis)
- Tanggal observasi: 27 Nov 2026 (06:21–06:33 +03), viewport desktop 1919×998; homepage dibuka, di-reload sekali, di-scroll section demi section; kelima path dibuka di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Type & Grid Plus
- URL: https://typegridplus.example
- Jenis situs: Agensi komunikasi & marketing di Valmarin
- Bahasa: Prancis
- Tanggal observasi: 27 Nov 2026 (06:21–06:33 +03), viewport desktop 1919×998

## §2. PETA SITUS

Homepage scrolling panjang. /pricing, /about, /blog, /careers 404 dengan template yang sama (latar burgundy + blob merah). /contact termuat dengan redirect trailing-slash ke /contact/.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (tanpa redirect) |
| Pricing | /pricing | 404 (template blob merah) |
| About | /about | 404 (template sama) |
| Blog | /blog | 404 (template sama) |
| Contact | /contact | Redirect trailing-slash ke /contact/, termuat penuh |
| Careers | /careers | 404 (template sama) |

- Halaman agensi/blog/berita situs yang sebenarnya memakai slug Prancis (l'agence, portfolio, actus) bukan path Inggris /pricing, /about, /blog, /careers yang diuji — itulah sebabnya empat dari lima mengembalikan 404; hanya /contact yang ada sebagaimana diuji.
- Dialog cookie hadir di setiap halaman (kanan bawah, burgundy gelap, "Gérer le consentement") — DIBIARKAN tidak disentuh; di homepage menutupi sebagian kartu berita keenam dan tautan footer kanan.
- TIDAK ADA loader, spinner atau teks loading yang teramati. Saat reload, capture pertama menunjukkan area hero putih kosong (header, dialog cookie, badge Honors dan panah merah terlihat); video hero terlihat pada observasi berikutnya. Durasi TIDAK dapat ditiming.
- TIDAK ADA harga, statistik atau section pricing di mana pun di homepage.
- TIDAK ADA baris copyright yang ditemukan (pencarian teks halaman untuk © tidak mengembalikan apa pun) — JANGAN karang baris copyright.

## §3. PALET WARNA

- Merah terang (#E63329 perkiraan) untuk intro, expertises, tombol, bentuk organik
- Burgundy gelap (#4A0E1E perkiraan) untuk portfolio, CTA, halaman 404
- Hitam (#000000) untuk footer
- Putih (#FFFFFF) untuk teks di atas warna gelap dan section news
- Badge "Honors" mint vertikal

## §4. TIPOGRAFI

- Heading: sans-serif tebal besar ("Type & Grid Plus, la source créative", "plongez dans le grand bain", "gouttagoutte, les actus fraîches", "et si on commençait par la fin ?")
- Nav/header: sans-serif kecil ("l'agence", "portfolio", "actus", "contact", "fr" / "en")
- Body: sans-serif

## §5. LAYOUT UMUM

- Header fixed/sticky di atas di setiap tampilan yang di-scroll.
- Hero video full-bleed tanpa headline.
- Section intro + expertises latar merah terang; portfolio latar burgundy gelap (carousel horizontal pinned); news latar putih 3×2; closing CTA burgundy gelap dengan bentuk organik merah terang; footer hitam.
- Badge mint vertikal "Honors" jury design fixed di tepi kiri sepanjang waktu.

## §6. URUTAN SECTION PER HALAMAN

- Homepage (index.html): Header fixed (l'agence / portfolio | logo Type & Grid Plus + droplet | actus / contact | pill bahasa fr/en | tombol bundar merah terpotong) → hero video full-bleed (3 pill outline "humain" / droplet / "stratégie" / "design" + tombol bundar merah "Défiler vers le contenu") → Intro merah terang (H1 "Type & Grid Plus, la source créative" + H2 "Agence de communication au Valmarin") → Expertises merah terang pinned ("Nos expertises", 4 panel + indikator 4 dot) → Portfolio burgundy gelap (H2 "plongez dans le grand bain" + carousel horizontal 8 kartu + "plus de projets par ici") → News putih (H2 "gouttagoutte, les actus fraîches" + "Voir tous les articles" + 6 kartu 3×2) → Closing CTA burgundy (H2 "et si on commençait par la fin ?" + "intégrez-nous à votre prochain brief →" + daftar layanan + ikon sosial) → footer hitam → dialog cookie kanan bawah.
- Contact (contact.html): Header merah terang solid ("contact" italic tebal = halaman saat ini) → H1 "Jetez-vous à l'eau!" (merah terang, gambar garis papan loncat) → intro → form "Formulaire de contact" (burgundy gelap) → daftar layanan + ikon sosial + footer sama seperti homepage → dialog cookie.
- 404 (404.html): Latar burgundy gelap + blob merah terang beranimasi + "404 — Page introuvable" + "Notre source créative bouillonne, mais cette page s'est évaporée!" + "plonger dans nos vraies sources" — TIDAK ADA nav header atau footer; badge Honors, tombol bundar merah kanan atas dan dialog cookie masih hadir.

## §7. KONTEN TEKS (ringkasan per section — salin verbatim string pendek di bawah)

- Header: "l'agence", "portfolio", "Type & Grid Plus", "actus", "contact", "fr", "en".
- Hero pills: "humain", "stratégie", "design"; tombol: "Défiler vers le contenu".
- Intro: H1 "Type & Grid Plus, la source créative"; H2 "Agence de communication au Valmarin"; teks diringkas: dibuat di Valmarin lebih dari 20 tahun lalu, menggabungkan strategi dan desain untuk mengungkap identitas; masuk ke inti proyek, menyoroti yang esensial dan memberi makna sebelum bentuk; "the best ideas do not impose themselves, they flow from the source."
- Expertises ("Nos expertises"): 1) stratégie — audit kompetitif mendalam, brand territory, positioning, nilai, tone, brand naming, pembuatan/rebranding brand. 2) digital — website bespoke, UX/UI, mobile-first, aksesibilitas, SEO, SEA/Social Ads. 3) design — gambar dan konten grafis yang memikat, branding, print dan digital, ilustrasi, fotografi, motion design. 4) advertising — memberi skala kampanye di print, display, sosial dan TV. Masing-masing dengan tautan "Découvrir …".
- Portfolio (H2 "plongez dans le grand bain"): 8 kartu — "Corpus Alpha" (digital, print), "Packaging" (print — foto toples madu dalam karton, lalu lampu kertas menyala), "Hostels Valmarin" (digital, print), "Ville de Valmarin" (digital, print), "Œuvre Régionale" (digital, print), "B17 Valmarin" (digital, print), "Foyer Lumière" (digital, print), "Rapports annuels" (digital, print — buku hitam, punggung 2022, 2023, 2024). Tautan pill merah "plus de projets par ici". Tautan skip "Passer les projets".
- News (H2 "gouttagoutte, les actus fraîches", tautan "Voir tous les articles"): 16.11.2026, Décryptages en profondeur, "Data visualisation : pourquoi confier vos données à des experts ?"; 13.11.2026, Nos derniers projets, "Data visualisation : quand l'infographie donne du sens aux données"; 09.11.2026, La vie de l'agence, "Dump d'octobre"; 02.11.2026, La vie de l'agence, "typegridplus.example reçoit une mention honorable d'un jury design"; 22.10.2026, Décryptages en profondeur, "Faille PHP2Shell : des milliers de sites potentiellement exposés au Valmarin"; 20.10.2026, Nos derniers projets, "Au-delà du portfolio : les coulisses humaines de l'espace Lumen".
- Closing CTA: H2 "et si on commençait par la fin ?" (baris pertama dan ketiga tampak terbalik 180°, baris tengah tegak — apakah tipografi disengaja atau state mid-animasi TIDAK dapat diverifikasi); tautan "intégrez-nous à votre prochain brief →"; layanan "stratégie design digital advertising"; ikon LinkedIn, Instagram, Facebook.
- Footer: logo droplet Type & Grid Plus putih; "12, rue des Tilleuls L-0000 Valmarin"; "hello@typegridplus.example"; "+000 00 00 00-1"; sisi kanan "Membre de Réseau Aval", "Pack PME Valmarin", "Label Fabriqué à Valmarin", "Partenaire Cloud" (dalam satu capture keempat logo tampak kosong/belum termuat; dalam capture berikutnya ter-decode — artefak loading, BUKAN hilang); tautan bawah "Plan du site", "On parle d'Type & Grid Plus", "Flot de questions", "Politique de confidentialité", "Politique de cookies", "Gérer le consentement", "Accessibilité".
- Dialog cookie: judul "Gérer le consentement"; teks dimulai "Pour offrir les meilleures expériences, nous utilisons des technologies telles que les cookies pour stocker et/ou accéder aux informations des appareils…" dan berlanjut tentang consent, perilaku browsing dan ID unik, dan bahwa menolak dapat memengaruhi beberapa fitur; area teks memiliki scrollbar sendiri. Tombol "Accepter" (terisi putih), "Refuser" (outline), "Voir les préférences"; tautan "Politique de cookies" dan "Politique de confidentialité"; close "×" kanan atas.
- Contact: judul "Contactez Type & Grid Plus, agence de communication à Valmarin"; H1 "Jetez-vous à l'eau!"; intro diringkas: tulis dalam bahasa yang paling cocok untuk Anda — Prancis, Inggris, Jerman, Valmarin, Portugis "and in Morse…".
- 404: judul "Page non trouvée - Type & Grid Plus"; H1 "404 — Page introuvable"; teks "Notre source créative bouillonne, mais cette page s'est évaporée!"; tautan "plonger dans nos vraies sources".

## §8. FORMULIR

- Contact — "Formulaire de contact" di atas burgundy gelap (TIDAK diisi atau dikirim): field required "Prénom *", "Nom *", "Entreprise *", "E-mail *", "Message *" (textarea besar), opsional "Téléphone"; checkbox consent "J'accepte que mes données personnelles soient utilisées à des fins de communication entre Type & Grid Plus s.a. et moi-même *."; widget bot-check "Verify you are human" (dibiarkan tidak disentuh — tidak ada challenge yang dicoba); tombol submit "J'envoie !" ditampilkan disabled dalam data halaman. Replika: tampilkan form terlihat saja; tombol submit disabled dan non-fungsional.

## §9. POPUP / OVERLAY

- Dialog cookie "Gérer le consentement" (kanan bawah, burgundy gelap) hadir di setiap halaman — DIBIARKAN tidak disentuh; di homepage menutupi sebagian kartu berita keenam dan tautan footer kanan. Replika: tampilkan dialog terlihat saja; tombol non-fungsional.
- Badge mint vertikal "Honors" jury design fixed di tepi kiri sepanjang waktu (termasuk halaman 404).
- TIDAK ADA loader, spinner atau teks loading.

## §10. PERILAKU / INTERAKSI

- Header fixed/sticky tetap di atas di setiap tampilan yang di-scroll.
- Hero video autoplaying full-bleed berganti frame tanpa interaksi (meja dari atas; eksterior agensi) — replika: panel berlabel + animasi CSS berganti frame, BUKAN tag video.
- Panel expertises maju dengan scrolling (bukan klik) + indikator 4 dot di tepi kanan bergerak.
- Kartu portfolio bergerak horizontal saat halaman di-scroll vertikal (carousel horizontal pinned).
- Blob merah halaman 404 berada di posisi berbeda pada setiap load.
- Tombol bundar merah di tepi kanan atas dengan mark putih seperti asterisk/X, sebagian terpotong oleh tepi viewport — fungsinya TIDAK terverifikasi (tidak ada klik). Replika: tampilkan tombol terpotong + catatan.
- H2 closing CTA baris pertama dan ketiga tampak terbalik 180° dengan baris tengah tegak — apakah tipografi disengaja atau state mid-animasi TIDAK dapat diverifikasi; durasi TIDAK dapat ditiming. Replika: tampilkan baris pertama/ketiga terbalik + catatan.
- TIDAK ADA animasi hover yang diuji (tidak ada hovering/klik yang diizinkan).

## §11. RESPONSIVE / CATATAN TEKNIS

- Desktop 1919×998. Header fixed; badge "Honors" fixed kiri; dialog cookie fixed kanan bawah.
- Satu observasi menengah hero menunjukkan frame hitam dengan lingkaran/droplet abu-abu dan huruf abu-abu besar "FF"; apa yang dikatakan frame itu TIDAK dapat diverifikasi.
- Keempat logo footer (Réseau Aval, Pack PME Valmarin, Label Fabriqué à Valmarin, Partenaire Cloud) sempat tampak kosong/belum termuat di satu capture lalu ter-decode — artefak loading.

## §12. ANOTASI / PERBEDAAN YANG DICATAT

- Replika tetap bahasa Prancis; TIDAK ADA baris copyright (jangan karang); TIDAK ADA harga.
- Video hero diganti panel berlabel + animasi CSS berganti frame (bukan tag video); frame "FF" hitam tidak dapat diverifikasi — dicatat, tidak dibangun sebagai konten.
- Tombol bundar merah kanan atas (mark asterisk/X, terpotong) fungsinya TIDAK terverifikasi — tampilkan + catatan.
- H2 CTA baris terbalik 180° — tampilkan apa adanya + catatan (tipografi disengaja atau mid-animasi tidak dapat diverifikasi).
- /contact redirect trailing-slash ke /contact/ — file contact.html berisi konten tujuan redirect.
- /pricing, /about, /blog, /careers 404 karena path Inggris yang diuji; halaman asli memakai slug Prancis (l'agence, portfolio, actus) — dicatat, tidak dibangun halaman Prancis.
- Dialog cookie DIBIARKAN (tidak di-accept/refuse) — tampilkan terlihat saja.
- Loader TIDAK ADA — state hero putih kosong saat reload dicatat; replika pakai state hero kosong lalu video muncul.


### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---

| 1 | Video hero auto-play berganti frame | Load halaman | Panel hero berganti frame (meja dari atas, eksterior agensi) | autoplay + muted + loop + playsInline terverifikasi (video hero, HTML mentah; durasi klip tidak tercatat) | Terverifikasi |
| 2 | Panel expertise berganti saat scroll + dot bergerak | Scroll | 4 panel expertise maju dengan scrolling; indikator 4 dot bergerak | dot indikator 1,65s / 0,85s cubic-bezier(0.33,1,0.68,1) (metaball-list, services-morph.css) | Terverifikasi |
| 3 | Kartu portfolio bergerak horizontal saat scroll vertikal | Scroll | Carousel horizontal pinned: kartu bergerak ke samping saat scroll vertikal | Tidak ditiming | Terverifikasi |
| 4 | Blob merah 404 berpindah posisi tiap load | Load halaman 404 | Blob merah di posisi berbeda pada setiap load; sebagian menutupi 404 | Tidak ditiming | Terverifikasi |
| 5 | Header tetap fixed/sticky saat scroll | Scroll | Header tetap di atas di setiap tampilan yang di-scroll | Tidak ada | Terverifikasi |
| 6 | H2 CTA baris 1 & 3 terbalik 180° | Load halaman | Baris pertama/ketiga tampak terbalik, baris tengah tegak — tipografi disengaja atau mid-animasi tidak dapat diverifikasi | Tidak ditiming | BELUM terverifikasi |
| 7 | Efek hover (tautan/tombol/kartu) | Hover | Tidak diuji — hovering/klik dilarang saat observasi | media kartu proyek .55s cubic-bezier(.33,1,.68,1); panel kartu .35s ease; underline kartu berita .4s cubic-bezier(0.22,1,0.36,1) | BELUM terverifikasi |
| 8 | Loader/spinner | Load halaman | Tidak ada loader, spinner atau teks loading yang teramati | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 2 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.