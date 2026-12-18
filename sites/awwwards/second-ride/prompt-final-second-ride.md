Bangun ulang website Chronicle Nine Works agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Chronicle Nine Works

- URL: https://chroniclenineworks.example
- Jenis situs: Company profile / startup retrofit listrik moped vintage (Berlin) — homepage split screen dua panel + /about, /blog (Jerman), /contact termuat
- Tanggal observasi: 27 Nov 2026 (02:56–02:59 +03); homepage dibuka, di-reload sekali, di-scroll, dan kelima path dibuka langsung di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Chronicle Nine Works ("Chronicle Nine Works")
- URL: https://chroniclenineworks.example (redirect ke https://chroniclenineworks.example)
- Jenis situs: Company profile / startup retrofit listrik moped vintage, Berlin
- Tanggal observasi: 27 Nov 2026 (02:56–02:59 +03), viewport desktop 1919×998
- Judul halaman: homepage (judul tidak tercatat di laporan); /about "About — Chronicle Nine Works"; /blog "Blog — Chronicle Nine Works"; /contact "Contact | Chronicle Nine Works"; /pricing dan /careers "404 - Chronicle Nine Works"

## §2. PETA SITUS

Homepage redirect ke /en; /about dan /blog termuat (blog redirect ke /de/blog, berbahasa Jerman); /contact termuat tanpa redirect; /pricing dan /careers 404 dengan template yang sama.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / → /en | Termuat (redirect ke /en) |
| Pricing | /pricing → /en/pricing | 404 |
| About | /about → /en/about | Termuat (redirect ke /en/about) |
| Blog | /blog → /de/blog | Termuat, BERBAHASA JERMAN (redirect ke /de/blog) |
| Contact | /contact | Termuat (TIDAK redirect) |
| Careers | /careers → /en/careers | 404 (identik dengan /pricing) |

- Tidak ada form yang terlihat sama sekali di Contact; tidak ada form yang diisi atau dikirim di halaman mana pun.
- Dialog cookie muncul di hampir semua halaman, dibiarkan tidak disentuh.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar halaman, header pill mengambang |
| Hitam | #000000 | Footer, teks heading |
| Kuning pucat | #F2E6A0 | Panel misi About, angka "404" |
| Kuning mustard | #D9A821 | Tombol pill ("SUBSCRIBE TO NEWSLETTER", "Accept all", panah blog) |
| Abu-abu gelap | #555555 | Body copy |
| Abu-abu terang | #AAAAAA | Ikon sosial, heading kolom footer |

## §4. TIPOGRAFI

- Heading besar, tebal, hitam, gaya sans-serif condensed; body copy sans-serif reguler yang lebih kecil dalam abu-abu gelap/hitam.
- Heading kolom footer kapital kecil abu-abu dan tautan footer abu-abu terang di atas hitam.
- Nama font dan nilai hex tidak terlihat di mana pun di halaman, jadi tidak ada yang dilaporkan.

## §5. LAYOUT UMUM

- Layout lebar dan lapang, dengan ruang putih besar; homepage split 50/50; About memakai band foto lebar penuh dan carousel horizontal; Blog memakai grid kartu dua kolom (kartu ketiga membungkus ke baris kedua); Contact adalah kolom teks tunggal sempit terpusat.
- Header adalah bar putih membulat mengambang yang tetap terlihat saat scrolling.

## §6. URUTAN SECTION PER HALAMAN

- Homepage: header pill mengambang → hero split dua panel setinggi penuh (E-Mopeds / Conversion Kits) → footer hitam.
- /about/: hero foto → logo partner (8, nama tidak terbaca) → panel misi kuning pucat → carousel impressions "In 3 hours you electrify your classic" → "THE TEAM" / "Made in Berlin" + carousel tim → "ORIGIN" / "Why SIMSON?" + carousel produk → footer.
- /blog/ (Jerman): header Jerman → eyebrow + H1 "Blog" → 3 kartu artikel → footer Jerman.
- /contact/: H1 "Contact" → tiga kelompok kontak (telepon/email) → H2 "Postal address" → footer Inggris standar.
- Halaman 404 (×2): header standar + foto moped full-screen + "404" raksasa + "Es scheint du hast dich verlaufen." + footer.

## §7. PER SECTION

### Header (semua halaman)

- Bar pill putih mengambang di atas, dengan logo "Chronicle Nine Works" ("2" dengan petir) di kiri; tautan tengah "E-Mopeds", "Conversion Kits" dan "Book test Chronicle Nine Works", masing-masing dengan ikon kecil; di kanan tombol globe "Switch language", ikon akun dan tombol "Cart, empty".

### Homepage — hero split screen

- Layar split dua panel setinggi penuh, tanpa section lain antara hero dan footer.
- Panel kiri — foto seseorang mengendarai Schwalbe kuning pucat melewati bangunan bata (moped membawa tulisan "KULTURGUT TRIFFT ZUKUNFT"); heading "E-Mopeds", sub-line "Classics with electric drive".
- Panel kanan — foto seseorang berhelm putih di atas moped krem-dan-hitam di luar ruangan; heading "Conversion Kits", sub-line "Electrify your moped".
- Kedua panel adalah tautan. Scroll ke bawah langsung ke footer.
- Teks halaman memberikan H1 sebagai "Choose your path", tapi wording itu tidak terbaca di screenshot mana pun — tengah hero ditempati wordmark putih besar "Chronicle Nine Works" di atas sambungan antara dua panel. Replika menampilkan H1 "Choose your path" sebagai teks di bawah wordmark dengan catatan belum terverifikasi visual.

### Footer (hitam, semua halaman)

- Logo kuning besar "Chronicle Nine Works" di kiri, tombol pill kuning "SUBSCRIBE TO NEWSLETTER", dan ikon sosial abu-abu untuk YouTube, Facebook, LinkedIn, Instagram, TikTok dan Discord.
- Tiga kolom tautan: "PRODUCTS" (Shop, E-Mopeds, Conversion Kits, Coming soon), "HELP" (Book a test Chronicle Nine Works, Contact, Community), "COMPANY" (About, Jobs, Blog, Press kit, Invest).
- Baris legal bawah: "Imprint | Privacy | Cookies | Cookie settings | Terms | Cancellation policy | Withdraw from contract", plus, di kanan bawah, "* incl. VAT, plus shipping" dan "34cfd70" (teks halaman: "Git revision 34cfd70").
- Di homepage dialog cookie di kiri bawah sebagian menutupi logo footer, tombol newsletter, ikon sosial dan awal baris legal. Dialog berbunyi "Your data, your choice", dengan tombol "Necessary only", "Accept all" dan "Customize settings"; tidak diterima atau ditolak.

### /about/ — hero

- Foto kerumunan dengan moped di luar bangunan workshop bata; H1 "Icons deserve a Chronicle Nine Works", sub-line "We electrify legends.", tombol "More about us".
- Di bawah, baris delapan logo partner kecil (nama tidak terbaca di screenshot).

### /about/ — misi (panel kuning pucat)

- Eyebrow "RETROFIT, NOT REPLACE" dan H2 "Our mission: Transport transition through retrofit", dengan paragraf yang dimulai "The climate crisis demands concrete solutions. At Chronicle Nine Works we convert combustion vehicles to electric drive…" (sisanya kecil/terpotong di tampilan yang terlihat) dan tombol "Invest now".

### /about/ — carousel impressions

- Carousel foto lebar, "In 3 hours you electrify your classic", dengan tiga dot dan panel termasuk "Original look stays intact", "Conversion in under 3 hours", "Up to 110 km range", "Road-legal at 60 km/h" dan "Charge at any socket".

### /about/ — "THE TEAM" / "Made in Berlin"

- Teks yang dimulai "Behind Chronicle Nine Works is a 15-person team based in Berlin. We develop hardware, software and electronic…" (terpotong di tampilan).
- Logo "Backed and supported by" untuk EIT Urban Mobility (co-funded by the European Union), MZA dan Federal Ministry for Economic Affairs and Energy.
- Carousel tim dari kartu potret gelap (halaman pertama, kiri ke kanan): Carlo Schmid — Management; Marlon Urbanek — Head of Development; Kai Marten — Head of Production; Felix Bundschuh — Head of Marketing; Felipe Conde Carvalhal — Head of Procurement; Fabian Dieterich — After Sales; Max Perschen — Customer Service; Stefan Kraus — Electronics Engineer, dengan tombol "Previous team page" / "Next team page".

### /about/ — "ORIGIN" / "Why SIMSON?"

- Teks yang dimulai "A SIMSON was the first vehicle both founders ever owned. These GDR-era mopeds still hold their appea…" (terpotong di tampilan).
- Carousel produk: "SR 24 Retrofit Kit — 2021", "MID50 Retrofit Kit — 2026", "Schwalbe electrified by Chronicle Nine Works — 2026", "Simson S51 electrified by Chronicle Nine Works — 2026", dengan tombol Previous/Next dan tiga dot.

### /blog/ — BERBAHASA JERMAN (redirect ke /de/blog)

- Eyebrow "Chronicle Nine Works JOURNAL", H1 "Blog", sub-line "Neuigkeiten aus Werkstatt, Entwicklung und Community."
- Seluruh halaman, termasuk header ("E-Mopeds", "Umbaukits", "Probefahrt buchen") dan footer ("PRODUKTE", "HILFE", "UNTERNEHMEN", "NEWSLETTER ABONNIEREN"; kolom HELP di sini juga punya "FAQ"), dalam bahasa Jerman.
- Tiga kartu artikel, masing-masing foto dengan tanggal, judul, excerpt singkat dan tombol panah kuning:
  - "Unsere Website ist für einen Webdesign-Preis nominiert" — 20. OKTOBER 2026 (excerpt dimulai "Gemeinsam mit 65 Creative Studio haben wir an unserer neuen Seite getüftelt. Jetzt ist sie bei Awwwa…" — terpotong di tampilan).
  - "Wo steht dein erstes Moped heute?" — 15. OKTOBER 2026 (excerpt dimulai "Der erste Schlüssel, der erste Sommer in Freiheit. Und dann irgendwann die Plane hinter dem Haus. Wi…" — terpotong).
  - "Einladung zum Community Day" — 20. FEBRUAR 2026 (excerpt: "Liebe Community, der Frühling kommt. Und mit ihm unser Community Day 2026. Am 25. April laden wir euch zu uns in die Firma ein.").
- Tidak ada pagination atau postingan lebih lanjut yang terlihat.
- Baris legal footer dalam bahasa Jerman: "Impressum | Datenschutz | Cookies | Cookie-Einstellungen | AGB | Widerrufsrecht | Vertrag elektronisch widerrufen" dan "* inkl. MwSt., zzgl. Versand".
- Dialog cookie muncul dalam bahasa Jerman ("Deine Daten, deine Wahl", "Nur notwendige", "Alle akzeptieren").

### /contact/ — TANPA FORM

- Halaman putih polos, H1 "Contact", tanpa form yang terlihat di mana pun (tidak di atas maupun di bawah lipatan).
- Tiga kelompok kontak:
  - Bantuan dukungan produk — telepon "030 4435 6129" dan email "support[at]chroniclenineworks.example".
  - Pertanyaan produk/pesanan (kalimat terpotong di tampilan: "Do you have questions about our products or about your order, for example the delivery status of you…") — email "verkauf[at]chroniclenineworks.example".
  - Semua pertanyaan lain, seperti pers, kemitraan atau lamaran kerja — telepon "030 4435 6233" dan email "info[at]chroniclenineworks.example".
- Lalu H2 "Postal address": "Chronicle Nine Works GmbH", "Im Marienpark 3", "12107 Berlin".
- Lalu footer Inggris standar; dialog cookie muncul di sini juga.

### Halaman 404 (×2: /pricing, /careers)

- Seluruh area utama adalah satu foto full-screen (roda moped dan sepatu boot coklat pengendara di aspal) dengan angka raksasa kuning pucat "404" dan, dalam bahasa Jerman, "Es scheint du hast dich verlaufen." ("Sepertinya kamu tersesat" — terjemahan pengamat). Tidak ada konten pricing, tidak ada harga. Header standar dan footer hitam hadir.

## §8. KOMPONEN & INTERAKSI

- Efek hover panel homepage (DITES): hover panel "E-Mopeds" mencerahkannya dan sedikit melebarkannya sementara panel "Conversion Kits" meredup/menggelap, dan wordmark tengah "Chronicle Nine Works" bergeser mengikuti sambungan; hover sisi lain menghasilkan efek cermin.
- Carousel About (impressions, team, origin) menampilkan dot dan tombol Previous/Next, tapi tidak diklik dan tidak teramati bergerak — autoplay TIDAK teramati.
- Header tetap fixed saat scroll.
- Tidak ada loader, spinner atau indikator progres yang terlihat; saat reload dan di halaman 404 beberapa gambar besar masih loading saat pertama disampel ("loading was incomplete"), tapi tidak ada grafis loading yang terlihat.
- Tidak ada video autoplay yang terlihat di halaman mana pun.
- Tidak ada animasi scroll yang terlihat jelas — section sekadar muncul saat scrolling, dengan header tetap fixed.
- Language switcher, akun, cart dan item navigasi "E-Mopeds"/"Conversion Kits" yang ter-collapse tidak dibuka.
- Dialog cookie dibiarkan tidak disentuh di setiap halaman tempatnya muncul.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loader / spinner | Page load | TIDAK ADA loader, spinner atau indikator progres yang terlihat; beberapa gambar besar masih loading saat pertama disampel, tapi tidak ada grafis loading yang terlihat | tidak tercatat | TIDAK ada |
| 2 | Hover panel E-Mopeds / Conversion Kits | Hover | Hover panel E-Mopeds mencerahkannya dan sedikit melebarkannya sementara panel Conversion Kits meredup/menggelap, dan wordmark tengah Chronicle Nine Works bergeser mengikuti sambungan; hover sisi lain menghasilkan efek cermin — DITES saat observasi | 500ms ease-out (grid-template-columns, lg:motion-safe:duration-500) | Terverifikasi |
| 3 | Carousel impressions (About) | Klik dot / tombol | Carousel 3 dot + tombol Previous/Next; tidak diklik dan tidak teramati bergerak — autoplay TIDAK teramati | tidak tercatat | BELUM terverifikasi |
| 4 | Carousel tim (About) | Klik tombol | Carousel kartu potret gelap dengan tombol Previous team page / Next team page; tidak diklik, tidak teramati bergerak | tidak tercatat | BELUM terverifikasi |
| 5 | Carousel produk Origin (About) | Klik dot / tombol | Carousel 4 produk dengan tombol Previous/Next dan tiga dot; tidak diklik, tidak teramati bergerak | tidak tercatat | BELUM terverifikasi |
| 6 | Video autoplay | Page load | TIDAK ADA video autoplay yang terlihat di halaman mana pun | 0 `<video>` di HTML mentah (terverifikasi) | TIDAK ada |
| 7 | Animasi scroll | Scroll | Tidak ada animasi scroll yang terlihat jelas — section sekadar muncul saat scrolling, dengan header tetap fixed | tidak tercatat | BELUM terverifikasi |
| 8 | Header fixed saat scroll | Scroll | Header bar pill putih mengambang tetap terlihat saat scrolling | 500ms ease-in-out (background-color/backdrop-filter/border-color/box-shadow header) | Terverifikasi |

Ringkasan §8A: Terdokumentasi: 2 gerakan. Belum teramati: 4 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://chroniclenineworks.example — dicek terminal 27 Nov 2026, homepage 143.705 byte, CSS 2 file, total 211,725 karakter (5d3fa41cf8c1d48c.css 199.198, 4daf7219ceb7af91.css 12.527; Tailwind v4 / Next.js).
- Font: Nunito Sans (body, woff2 di /_next/static/media/, mis. 3100a8542a3f85a9-s.woff2) + Nunito Sans Fallback (Arial); mono ui-monospace.
- Warna token: kuning #fdcd73 / #ffd269 / #ffd78d (aksen), #383838, #9c9c9c, #ebebeb / #f5f5f5, merah #c51212, emas #c48510; latar gelap var(--color-v1-dark).
- Prompt box / elemen utama: tidak ada form prompt; elemen utama hero adalah split 2 panel (data-half lifestyle/bastler) + H1 sr-only "Choose your path" (tidak terlihat visual) + header pill putih fixed.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Hover panel hero (grid-template-columns 50/50 → 55/45) | 500ms | ease-out (lg:motion-safe:duration-500) | class HTML + CSS |
  | Header fixed (background-color/backdrop-filter/border-color/box-shadow) | 500ms | ease-in-out | class HTML |
  | Transisi umum (default Tailwind) | 150ms | cubic-bezier(0.4, 0, 0.2, 1) (--default-transition-duration:.15s) | CSS |
  | Kelas durasi Tailwind | 200ms / 300ms / 500ms | ease / ease-out / ease-in-out | CSS |
  | Durasi 420ms / 440ms / 700ms / 900ms | ada di bundle | (tidak dipetakan — pemakai tidak teridentifikasi di homepage) | CSS |
  | Spinner / pulse (Tailwind) | 1s (spin) / 2s (pulse) | linear / cubic-bezier(0, 0, 0.2, 1) | CSS (@keyframes spin/pulse) |
- Layout & mobile: container max-w-[1512px]; breakpoint min-width 40rem/48rem/64rem/80rem/96rem; grid hero 1 kolom HP (snap-y) / 2 kolom lg (50fr/50fr); radius tersering 0.5rem (8px), 16px, 18px, 999px; `prefers-reduced-motion: reduce` ada (4 aturan, termasuk motion-reduce:transition-none).
- Yang BELUM TERAMATI: 0 elemen `<video>` di HTML mentah; tidak ada loader; durasi carousel About (impressions/tim/origin) tidak ada di CSS (JS-driven, tidak ada embla/swiper di HTML); durasi animasi scroll tidak ada di CSS.

## §9. ALUR

- Tidak ada form yang diisi atau dikirim di halaman mana pun. Tidak ada form sama sekali di Contact.
- Tombol newsletter ("SUBSCRIBE TO NEWSLETTER") tidak dipakai saat observasi.

## §10. RESPONSIF

- Hanya viewport desktop 1919×998 yang teramati. Tampilan mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada harga, jumlah mata uang atau angka biaya di homepage atau di kelima path. Satu-satunya wording terkait uang adalah catatan footer "* incl. VAT, plus shipping" (halaman Jerman: "* inkl. MwSt., zzgl. Versand"), tanpa jumlah yang melekat.
- Tidak ada form di halaman Contact.
- Tidak ada loader, video autoplay, atau carousel yang auto-advance.
- Angka non-uang yang terlihat: "Up to 110 km range", "Road-legal at 60 km/h", "Conversion in under 3 hours" / "In 3 hours you electrify your classic", tim "15-person", dan tahun "2021" dan "2026" di carousel Origin.

## §12. YANG BELUM PASTI

- H1 homepage "Choose your path" ada di teks halaman tapi tidak terbaca di screenshot, jadi presentasi visualnya tidak bisa diverifikasi.
- Nama delapan logo partner di /about/ tidak terbaca di screenshot — jangan karang nama.
- Teks lengkap beberapa paragraf dan excerpt blog tidak terbaca karena kecil atau terpotong di screenshot, dan kalimat-kalimat itu tidak dilengkapi.
- Tujuan tautan tidak diklik: tidak ada tautan header, footer, postingan blog, logo partner, media sosial, newsletter, "Book test Chronicle Nine Works", "Invest now", "More about us", "Jobs" atau shop yang diikuti, jadi tujuannya tidak diperiksa. Footer sendiri masih menautkan "Jobs" di bawah COMPANY, tapi tautan itu tidak diklik.
- Tidak ada yang diperiksa di mobile, di versi bahasa lain (kecuali blog Jerman), atau dengan membuka DevTools.
- Nama font, nilai warna persis, dan perilaku mobile tidak terverifikasi.
