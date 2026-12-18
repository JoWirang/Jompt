# Replika — Oakhaven Studio Lab — Spesifikasi

- URL: https://oakhavenstudiolab.example
- JENIS SITUS: Portofolio studio konten AI (AI content studio) — homepage carousel video full-screen + halaman proyek + Lab + About + Contact
- Tanggal observasi: 26 Nov 2026
- hex adalah perkiraan visual

Sumber kebenaran satu-satunya: laporan inspeksi visual di `~/workspace/replika-website-270/inspeksi-visual-batch7-2026-11-26.md`, bagian "## 4. Oakhaven Studio Lab". Text fetch hanya pelengkap; kalau bertentangan, laporan inspeksi menang. Yang tidak terverifikasi ditulis jujur sebagai tidak terverifikasi / tidak tercatat.

## 1. IDENTITAS

- Nama situs: Oakhaven Studio Lab
- URL: https://oakhavenstudiolab.example
- JENIS SITUS: Portofolio studio konten AI — "THE NEXT-GEN AI CONTENT STUDIO FOR HUMAN EMOTION"
- Tanggal observasi: 26 Nov 2026
- Bahasa: Inggris (teks utama); nama tim ada yang berbahasa Prancis/Italia ("Chut! on vous entend", "REGISTA")
- Tidak ada harga atau mata uang di halaman mana pun yang dikunjungi; tidak ada toko, tidak ada currency selector.

## 2. PETA SITUS

- Situs ini BANYAK HALAMAN (multi-page), dengan homepage sebagai carousel video full-screen.
- Halaman utama untuk ditiru: homepage (carousel 10 proyek) + halaman proyek Alpenrose + Lab + About + Contact.
- Halaman / URL:
  - `/` — homepage / Work (carousel video full-screen 10 item; "Work" di navigasi mengarah ke "/" — href "/")
  - `/alpenrose-resistance-the-dc` — halaman proyek "ALPENROSE RESISTANCE THE DC"
  - `/lab` — Lab (grid tersebar gambar hitam-putih di atas hitam, 14 item)
  - `/about` — About (latar putih; Mission, Services, Talent; footer situs)
  - `/contact` — Contact (latar putih; kontak, lowongan, lokasi; footer situs)
  - 9 halaman proyek lain (Varzetti Orsa SE, Rossani R80 Unlocked, Varzetti Temerio Senza Freni, Steinhaus CLX Electric Intelligence, Rivaux 5 E-Volt electric, Northline 4, Alpenrose A290, Corsa Tavira, Hasdrubal) — tercantum sebagai item carousel dan tautan "Go to [judul]", tapi TIDAK dibuka selama observasi, jadi isinya tidak terverifikasi.
- TIDAK ada halaman Services terpisah — layanan adalah section di halaman About ("N°002 Services / SERVICES").
- Tidak ada halaman di balik login / paywall; tidak ada link sign-in di navigasi yang teramati.

## 3. PALET WARNA

hex adalah perkiraan visual.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam | #000000 | Layar intro/loader, latar homepage, latar Lab, latar halaman proyek |
| Putih | #FFFFFF | Teks di atas latar hitam, panel Info proyek, latar About dan Contact |
| Putih pucat / abu-abu muda | #F5F5F5 | Latar About/Contact (putih, perkiraan) |
| Abu-abu (toggle mati) | #9A9A9A | Toggle "Measurement" dan "Marketing" yang mati/abu-abu di notice cookie |
| Oranye | #FF6A00 | Logo "Oakhaven Studio Lab" oranye (gambar diam) di halaman About |
| Hitam-putih (gambar) | — | Tile Lab: gambar hitam-putih di atas latar hitam |

- Warna pasti dari stylesheet tidak terverifikasi; semua hex di atas perkiraan visual.
- Tidak ada warna aksen cerah lain yang terverifikasi sebagai aksen dominan; visual utama adalah video full-screen.

## 4. TIPOGRAFI

- Font display: sans-serif grotesque untuk kata raksasa "Oakhaven Studio Lab" di intro dan wordmark "Oakhaven Studio Lab" — berat medium (teramati), bukan extra-bold.
- Font isi: sans-serif, regular, untuk deskripsi panel Info dan paragraf About/Contact.
- Font label/mono: huruf kapital kecil dengan tracking lebar untuk tagline "THE NEXT-GEN AI CONTENT STUDIO FOR HUMAN EMOTION" dan label "SCROLL".
- Kata intro "Oakhaven Studio Lab" sangat besar, memenuhi sebagian besar layar; tagline di atasnya huruf kapital kecil.
- Judul proyek di panel Info: huruf kapital semua ("ALPENROSE RESISTANCE THE DC").
- Penomoran navigasi memakai format "012 Work", "014 Lab", "002 About", "003 Contact" — persis seperti aslinya, jangan "diperbaiki" urutannya.
- Alignment: wordmark kiri atas; counter tengah atas; tombol kanan atas; navigasi kiri bawah; kredit kanan bawah.
- Ukuran piksel dan line-height pasti tidak tercatat.

## 5. LAYOUT UMUM

- Homepage, Lab, dan halaman proyek: full-bleed full-screen (100vw × 100vh), tanpa scroll halaman panjang; satu halaman scrolling tidak menampilkan apa pun di bawah atau memajukan slide.
- About dan Contact: latar putih, halaman yang di-scroll (blok teks muncul saat di-scroll).
- Header overlay: kiri atas wordmark "Oakhaven Studio Lab" (dengan mark logo bergaris kecil); tengah atas counter; kanan atas tombol "Grid"/"List" (homepage) atau "Info" (halaman proyek).
- Navigasi tetap di kiri bawah: "012 Work, 014 Lab, 002 About, 003 Contact." dengan titik di akhir.
- Kredit tetap di kanan bawah homepage/halaman proyek.
- Radius sudut: 0 (teramati, tampilan datar tanpa sudut membulat); bayangan: tidak terverifikasi.

## 6. URUTAN SECTION PER HALAMAN

### Homepage (`/`)
1. Intro/loader (layar hitam + kata raksasa "Oakhaven Studio Lab" + tagline) — hilang setelah load.
2. Carousel video full-screen (slide 001/010) — satu-satunya konten halaman; tidak ada section di bawahnya, tidak ada footer.
3. Overlay tetap: wordmark kiri atas, counter "001 / 010" tengah atas, tombol "Grid" kanan atas, navigasi kiri bawah, kredit + tagline kanan bawah.
4. Grid view (setelah klik "Grid"): band horizontal thumbnail di tengah layar hitam + tombol "Menu" kiri bawah.
5. Notice cookie (muncul TERLAMBAT, kanan bawah).

### Halaman proyek Alpenrose (`/alpenrose-resistance-the-dc`)
1. Video player full-screen + tombol "Play" + seek slider di "0".
2. Header: "Oakhaven Studio Lab" kiri atas, "All" tengah atas, tombol "Info" kanan atas.
3. Navigasi kiri bawah; kredit "NILS FJELDBERG / ALPENROSE RESISTANCE THE DC" kanan bawah.
4. Panel Info putih kanan (setelah klik "Info") + tombol "Close".

### Lab (`/lab`)
1. Grid tersebar gambar hitam-putih di atas hitam (14 item, tanpa heading halaman dan tanpa teks pengantar yang terlihat).
2. Logo "Oakhaven Studio Lab" kiri atas; navigasi kiri bawah (Lab digarisbawahi).
3. Tidak ada footer.

### About (`/about`)
1. "N°001 Mission / ABOUT"
2. "N°002 Services / SERVICES" (lima layanan)
3. "N°003 Talent / OUR TALENT"
4. Footer situs (COPYRIGHT & CREDITS + tautan VAT / COOKIE & PRIVACY / CREDITS).

### Contact (`/contact`)
1. Heading "HELLO / The Next-Gen AI Content Studio for Human Emotion"
2. "Contact us" (Phone / Mail / Ig / In)
3. "JOB" (lima lowongan)
4. "WHERE" (lima kota)
5. "New Projects" dan "Work Portfolio and CV" (email)
6. Footer situs yang sama seperti About.

## 7. PER SECTION

### 7.1 Intro / loader (semua load)
- Layar hitam polos. Di atasnya, dalam huruf kapital kecil: "THE NEXT-GEN AI CONTENT STUDIO FOR HUMAN EMOTION". Di bawahnya, dalam huruf putih besar memenuhi sebagian besar layar: "Oakhaven Studio Lab".
- Tidak ada persentase, spinner, progress bar, atau teks lain.
- Capture pertama tepat setelah membuka situs adalah layar hitam total, diikuti layar kata raksasa ini.
- Durasi: TIDAK TERCATAT sebagai angka tetap dan TIDAK KONSISTEN (lihat §8A baris 3–4 dan §12).

### 7.2 Homepage — header / overlay
- Kiri atas: wordmark "Oakhaven Studio Lab" (dengan mark logo bergaris kecil).
- Tengah atas: "001 / 010".
- Kanan atas: tombol "Grid" (berubah menjadi "List" di tampilan grid).
- Kiri bawah, navigasi: "012 Work, 014 Lab, 002 About, 003 Contact." — di tampilan auto itemnya "012 Work", "014 Lab", "002 About", "003 Contact", dengan titik di akhir.
- Kanan bawah: "NILS FJELDBERG" dan "ALPENROSE RESISTANCE THE DC".
- Tagline "THE NEXT-GEN AI CONTENT STUDIO FOR HUMAN EMOTION" muncul di atas layar intro dan, di homepage yang sudah termuat, di kanan bawah dalam teks halaman.
- Footer di homepage: TIDAK ADA — tidak ada teks footer, kolom, atau link di teks halaman homepage atau screenshot.

### 7.3 Homepage — carousel (10 item)
- Hero BUKAN headline/subtext/tombol konvensional. Hero adalah video full-screen itu sendiri.
- Slide 001/010 adalah "ALPENROSE RESISTANCE THE DC" — pertama terlihat sebagai close-up depan mobil gelap, lalu sebagai tampilan udara hitam-putih jalan tol dengan mobil.
- Tidak ada headline, subtext, atau tombol CTA yang terlihat di hero.
- 10 item carousel, sesuai urutan di teks halaman (masing-masing tautan "Go to [judul]"):
  1. ALPENROSE RESISTANCE THE DC
  2. Varzetti Orsa SE
  3. Rossani R80 Unlocked
  4. Varzetti Temerio Senza Freni
  5. Steinhaus CLX Electric Intelligence
  6. Rivaux 5 E-Volt electric
  7. Northline 4
  8. Alpenrose A290
  9. Corsa Tavira
  10. Hasdrubal
- Carousel TIDAK auto-advance (lihat §8A baris 11).

### 7.4 Homepage — grid view
- Setelah mengklik "Grid": tombol kanan atas menjadi "List", tombol "Menu" muncul kiri bawah, dan thumbnail video muncul dalam band horizontal di tengah layar hitam.
- Di screenshot hanya 2–3 thumbnail yang terlihat sekaligus (mis. adegan bersalju dengan tentara berkuda, close-up mobil Alpenrose, Varzetti putih) dengan sisa layar hitam.
- Mengklik "Menu" menampilkan navigasi "Work, Lab, About, Contact." yang sama di kiri bawah.
- Mengklik "Work" TIDAK berpindah halaman — "Work" mengarah ke "/", yaitu homepage itu sendiri.

### 7.5 Halaman proyek Alpenrose (`/alpenrose-resistance-the-dc`)
- Judul: "ALPENROSE RESISTANCE THE DC".
- Header: "Oakhaven Studio Lab" kiri atas, "All" tengah atas, tombol "Info" kanan atas.
- Kiri bawah: "Work, Lab, About, Contact."; kanan bawah: "NILS FJELDBERG / ALPENROSE RESISTANCE THE DC"; tombol "Play".
- Video player memenuhi layar, dengan tombol "Play" / "PLAY" dan seek slider di "0" terlihat di teks halaman. Tidak ada durasi atau timestamp.
- Video diputar (mobil futuristik di jalan tol, mobil Alpenrose biru) setelah sekitar 10 detik loading; awalnya layar hitam.
- Mengklik "Info" membuka panel putih di kanan berjudul "ALPENROSE RESISTANCE THE DC" dengan deskripsi panjang, termasuk:
  - "THROUGH RESISTANCE, WE FOUND A WAY FORWARD."
  - "THIS FILM STANDS AS A HIGH-OCTANE REMINDER THAT IN A WORLD GOVERNED BY SYSTEMS, SOUL MATTERS MORE THAN SOFTWARE."
- Tim tercantum di bawah "TOOLS" / "TEAM":
  - "MaisonAlto CREATIVE"
  - "Wendra PRODUCER"
  - "KLQ PRODUCER"
  - "PARTITION.FILM PRODUCER"
  - "The Foundry Lyon VFX, CGI"
  - "Oakhaven Studio Lab AI"
  - "Chut! on vous entend SOUND"
  - "Nils Fjeldberg REGISTA"
- Tombol "Close" menutup panel. Tanpa harga.
- Paruh kedua panel Info (daftar "TOOLS") kosong di tampilan teks — tidak terverifikasi (lihat §12).

### 7.6 Services (bukan halaman terpisah)
- TIDAK ada halaman Services terpisah di navigasi. Layanan adalah section di halaman About, di bawah "N°002 Services / SERVICES":
  - "AI-Driven content production — Commercials, Documentaries, Films, FOOH, Social & Digital"
  - "Experiential Activations — In-store Installations, DOOH, AR-VR, Emerging Technologies"
  - "Lab — A creative lab where brands explore and experiment with AI-powered content."
  - "Synthetic Studio — AI-generated casting, voices, and environments, crafted for your brand storytelling."
  - "AI Campaign Flow — We automate creative workflows, from concept to content, at scale."

### 7.7 About (`/about`)
- Judul: "Oakhaven Studio Lab | AI-Driven Creative Agency Redefining Content".
- Latar putih (berbeda dengan homepage hitam).
- Atas: "Oakhaven Studio Lab" kiri atas, tombol "Menu" kiri bawah (di teks halaman, "Menu" adalah tombol).
- "N°001 Mission / ABOUT" — "We hack the creative industry by blending raw human talent with the next-level AI. We believe in the power of innovation to inspire, simplify, and elevate every interaction. Bringing the world's best creative minds together to fuel brands, agencies, and production teams with cutting-edge ideas to create memorable and impactful content, at scale."
- "N°002 Services / SERVICES" — "We believe in the power of innovation to inspire, simplify, and elevate every interaction.", dengan lima layanan seperti di §7.6.
- "N°003 Talent / OUR TALENT" — "We represent the next wave of creators. Oakhaven Studio Lab collaborates with exceptional AI talent: video artists, directors, and technologists who are redefining storytelling through generative tools. They are not just users of AI, they are its co-authors. Want to join the future of creation? If you're experimenting with AI and pushing creative boundaries, we want to hear from you. Apply to become a Oakhaven Studio Lab Talent".
- Elemen video di kanan atas pertama terbaca "Unable to play media." [disabled] di teks halaman, di atas persegi hitam; di tampilan berikutnya area yang sama menampilkan gambar diam logo "Oakhaven Studio Lab" oranye seperti keju dengan mouse. Apakah itu video yang gagal diputar tidak bisa dikonfirmasi.

### 7.8 Lab (`/lab`)
- Tidak ada heading halaman atau teks pengantar yang terlihat di screenshot.
- Halaman adalah grid tersebar gambar hitam-putih di atas hitam, dengan logo "Oakhaven Studio Lab" yang sama kiri atas dan navigasi "Work, Lab, About, Contact." kiri bawah (Lab digarisbawahi).
- 14 item di teks halaman (masing-masing terduplikasi di teks halaman):
  - "OV Run Beyond", "Dorsi & Galli The One", "Crossing river", "Future Blooms", "Holy Pines", "Bench", "Chantal 5", "CCTV Shots", "Pompei", "Party animals", "Corvane Paradoxe", "Soldiers", "Webwalker", "Trafalgar and Dragons"
- Judul tile TIDAK terlihat di tile itu sendiri di screenshot.
- Tidak ada footer atau harga yang terlihat.

### 7.9 Contact (`/contact`)
- Judul: "Oakhaven Studio Lab | AI-Driven Creative Agency Redefining Content".
- Latar putih.
- Heading: "HELLO / The Next-Gen AI Content Studio for Human Emotion".
- "Contact us":
  - "Phone. +39 000 000 00 00"
  - "Mail. hello@oakhavenstudiolab.example"
  - "Ig. @ oakhaven_lab"
  - "In. Oakhaven Studio Lab"
- "JOB — We believe in people and we're always open to meeting new talent":
  - "AI Creative Director (REMOTE / IN HOUSE)"
  - "AI Creative Technologist (REMOTE / IN HOUSE)"
  - "AI Creative Artist (REMOTE / IN HOUSE)"
  - "Producer (REMOTE / IN HOUSE)"
  - "AI Creative Artist (REMOTE / IN HOUSE) - STAGE"
- "WHERE — We are located in Lumera . Castelvio . Rovanna . Belmonte . Sauvel ."
- "New Projects hello@oakhavenstudiolab.example"
- "Work Portfolio and CV hello@oakhavenstudiolab.example"
- Footer copyright/VAT/Cookie & Privacy/Credits yang sama seperti About.
- TIDAK ada form yang terlihat.

### 7.10 Footer situs (About + Contact)
- Teks: "COPYRIGHT & CREDITS ALL CONTENT ON THIS SITE — INCLUDING TEXT, IMAGES, VIDEOS, AND AI-GENERATED MATERIALS — IS THE PROPERTY OF Oakhaven Studio Lab (OAKDOT S.R.L.) OR THEIR RESPECTIVE AUTHORS AND LICENSORS. SOME MATERIALS ARE PUBLISHED FOR DEMONSTRATION AND COMMERCIAL PURPOSES WITH PERMISSION FROM THEIR CREATORS. TRADEMARKS AND NAMES MENTIONED BELONG TO THEIR RESPECTIVE OWNERS. ANY REPRODUCTION WITHOUT WRITTEN AUTHORIZATION IS STRICTLY PROHIBITED."
- Tautan: "( Oakhaven Studio Lab ® | VAT IT 00000000000 [OAKDOT SRL] )", "( COOKIE & PRIVACY )", "( CREDITS )".

### 7.11 Notice cookie
- Tidak ada banner, pop-up, atau form yang terlihat di load pertama atau di halaman Lab, About, atau Contact saat pertama dibuka.
- Pemberitahuan cookie muncul TERLAMBAT, hanya setelah kembali ke tab homepage (pertama terlihat pukul 07:08, di sudut kanan bawah, di tab intro yang macet t1 dan tab tampilan grid t2). Tidak ada yang diklik, sesuai penugasan.
- Wording persis (alertdialog "Notice"): "We (Oakhaven Studio Lab) and selected third parties (2) use cookies or similar technologies for technical purposes and, with your consent, for measurement and "marketing (personalized ads)" as specified in the cookie policy. You can freely give, deny, or withdraw your consent at any time by accessing the preferences panel. Denying consent may make related features unavailable. Use the "Accept all" button to consent. Use the "Reject all" button to continue without accepting."
- Kontrol terlihat: dua toggle, "Measurement" dan "Marketing", keduanya mati/abu-abu; tombol "Reject all", "Accept all", dan "Learn more"; dan link "cookie policy".
- Tidak ada pop-up atau modal lain yang terlihat. Tidak ada form newsletter atau signup di halaman mana pun, dan tidak ada field form sama sekali.

### 7.12 Video
- Homepage: video memenuhi layar dan diputar otomatis — frame berubah antar observasi (close-up mobil, lalu jalan tol udara, lalu mobil bergerak). Tidak ada kontrol play/pause, timeline, atau durasi yang terlihat di video homepage.
- Lab / grid homepage: thumbnail adalah gambar video/still; tidak ada kontrol atau durasi yang terlihat.
- Halaman proyek (Alpenrose): video player memenuhi layar, dengan tombol "Play" / "PLAY" dan seek slider di "0" terlihat di teks halaman. Tidak ada durasi atau timestamp. Video diputar (mobil futuristik di jalan tol, mobil Alpenrose biru) setelah sekitar 10 detik loading; awalnya layar hitam.
- Halaman About: elemen video di kanan atas pertama terbaca "Unable to play media." [disabled] di teks halaman, di atas persegi hitam; di tampilan berikutnya area yang sama menampilkan gambar diam logo "Oakhaven Studio Lab" oranye seperti keju dengan mouse. Apakah itu video yang gagal diputar tidak bisa dikonfirmasi.

### 7.13 Harga / mata uang
- Tidak ada harga di halaman mana pun yang dikunjungi (homepage, Lab, About, Contact, halaman proyek Alpenrose). Tidak ada simbol atau kode mata uang ($, €, £, atau lainnya) dan tidak ada currency selector di mana pun. Ini situs studio/portofolio, jadi dilaporkan jujur: tidak ada harga yang ditampilkan.

## 8. KOMPONEN & INTERAKSI

- Intro/loader: layar hitam + kata raksasa; hilang otomatis (cepat di load pertama/tab baru, macet di reload tab asli — anomali, lihat §12).
- Carousel homepage: video full-screen; TIDAK auto-advance; satu scroll tidak memajukan slide; tetap 001/010 sepanjang sesi ~10 menit.
- Toggle "Grid"/"List": beralih antara tampilan carousel dan grid thumbnail (band horizontal).
- Tombol "Menu" (grid view / About): menampilkan navigasi "Work, Lab, About, Contact." di kiri bawah.
- Navigasi kiri bawah: tautan Work (/), Lab, About, Contact; "Work" tidak berpindah halaman.
- Halaman proyek: tombol "Play" + seek slider di "0"; tombol "Info" membuka panel putih kanan; tombol "Close" menutup panel.
- Lab: tile gambar bergeser posisi saat scrolling (gerakan seperti parallax).
- About dan Contact: blok teks bergerak/muncul saat di-scroll.
- Label putih kecil "SCROLL" mengikuti kursor di dekat tengah layar di homepage, Lab, dan halaman proyek.
- Notice cookie: muncul terlambat di kanan bawah; toggle "Measurement" dan "Marketing" mati/abu-abu; tombol "Reject all" / "Accept all" / "Learn more"; link "cookie policy".
- Tidak ada form, tidak ada tombol CTA di hero, tidak ada kontrol play/pause/timeline di video homepage.

### §8A Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Layar hitam total saat load pertama | Load halaman | Frame pertama setelah membuka situs adalah layar hitam total, sebelum kata raksasa muncul | tidak tercatat | V |
| 2 | Kata raksasa "Oakhaven Studio Lab" + tagline muncul | Load halaman | Layar hitam menampilkan kata raksasa putih "Oakhaven Studio Lab" memenuhi sebagian besar layar, dengan tagline kapital kecil "THE NEXT-GEN AI CONTENT STUDIO FOR HUMAN EMOTION" di atasnya; tanpa persentase, spinner, atau progress bar | tidak tercatat | V |
| 3 | Intro hilang di load pertama / tab baru | Otomatis setelah menunggu | Intro hilang dan video homepage tampil | ~5 detik (teramati) | V |
| 4 | Intro macet di reload tab asli | Reload tab yang sama | Intro tetap tampil setelah 25+ detik (reload 1) dan 35+ detik hingga ~7 menit (reload 2); mengklik tengah kata raksasa tidak menutupnya | ~25–35+ detik hingga ~7 menit (teramati, anomali) | V |
| 5 | Video homepage diputar otomatis | Otomatis setelah intro hilang | Video full-screen diputar terus; frame berubah antar observasi (close-up mobil gelap, lalu tampilan udara hitam-putih jalan tol, lalu mobil bergerak) | tidak tercatat | V |
| 6 | Klik "Grid" membuka grid view | Klik tombol "Grid" | Tombol kanan atas berubah menjadi "List", tombol "Menu" muncul kiri bawah, thumbnail video muncul dalam band horizontal di tengah layar hitam | tidak tercatat | V |
| 7 | Klik "List" kembali ke tampilan carousel | Klik tombol "List" | Tampilan kembali ke carousel video full-screen; tombol kanan atas kembali menjadi "Grid" | tidak tercatat | V |
| 8 | Klik "Menu" di grid view menampilkan navigasi | Klik tombol "Menu" | Navigasi "Work, Lab, About, Contact." tampil di kiri bawah | tidak tercatat | V |
| 9 | Klik "Work" tidak berpindah halaman | Klik "Work" | Tidak ada perpindahan halaman — "Work" mengarah ke "/" (homepage itu sendiri) | tidak tercatat | V |
| 10 | Label "SCROLL" mengikuti kursor | Gerakan kursor | Label putih kecil "SCROLL" mengikuti kursor di dekat tengah layar di homepage, Lab, dan halaman proyek | 150ms cubic-bezier(.4, 0, .2, 1) (transisi kursor situs #site-cursor) | V |
| 11 | Carousel TIDAK auto-advance | — (tidak ada pemicu yang memajukan) | Homepage tetap di "001 / 010" sepanjang sesi sekitar 10 menit; satu halaman scrolling tidak memajukan slide | tidak tercatat | V |
| 12 | Klik item carousel "Go to [judul]" | Klik judul proyek | Membuka halaman proyek (terverifikasi untuk ALPENROSE RESISTANCE THE DC; 9 judul lain tidak diklik selama observasi) | tidak tercatat | V |
| 13 | Video halaman proyek Alpenrose mulai diputar | Load halaman proyek | Layar hitam dulu, lalu video diputar (mobil futuristik di jalan tol, mobil Alpenrose biru) | ~10 detik (teramati) | V |
| 14 | Tombol "Play" halaman proyek | Klik "Play" | Video diputar; tombol "Play" / "PLAY" dan seek slider di "0" terlihat di teks halaman | tidak tercatat | V |
| 15 | Klik "Info" membuka panel putih | Klik tombol "Info" | Panel putih di kanan terbuka berjudul "ALPENROSE RESISTANCE THE DC" dengan deskripsi dan daftar tim | tidak tercatat | V |
| 16 | Klik "Close" menutup panel Info | Klik tombol "Close" | Panel Info tertutup | tidak tercatat | V |
| 17 | Tile Lab bergeser saat scroll (parallax) | Scroll di halaman Lab | Tile gambar bergeser posisi saat scrolling (gerakan seperti parallax) | tidak tercatat | V |
| 18 | Blok teks About/Contact muncul saat scroll | Scroll, saat masuk viewport | Blok teks bergerak/muncul saat di-scroll | tidak tercatat | V |
| 19 | Notice cookie muncul terlambat | Setelah kembali ke tab homepage | Notice "Notice" muncul di sudut kanan bawah (pertama terlihat pukul 07:08), padahal tidak ada di load pertama | tidak tercatat | V |
| 20 | Toggle "Measurement" dan "Marketing" mati | — (state awal) | Dua toggle terlihat mati/abu-abu | tidak tercatat | V |
| 21 | Video About gagal diputar | Load halaman About | Elemen video terbaca "Unable to play media." [disabled] di atas persegi hitam; tampilan berikutnya area yang sama menampilkan gambar diam logo "Oakhaven Studio Lab" oranye | tidak tercatat | V |
| 22 | Hover effect (umum) | Hover | Efek hover tidak dites selama observasi | 500ms ease (underline link hover); 800ms ease (underline scale) | B |
| 23 | Fungsi tombol cookie "Reject all" / "Accept all" / "Learn more" | Klik tombol | Tombol tidak diklik selama observasi; fungsinya tidak terverifikasi | tidak tercatat | B |
| 24 | Isi panel preferensi cookie "Learn more" | Klik "Learn more" | Panel tidak dibuka; isinya tidak terverifikasi | tidak tercatat | B |
| 25 | Judul/label tile Lab tanpa hover | Hover tile Lab | Judul tile tidak terlihat di tile itu sendiri di screenshot; judul tanpa hover tidak terverifikasi | tidak tercatat | B |
| 26 | Grid Lab penuh di bawah fold | Scroll halaman Lab | Bagian bawah grid Lab di luar tampilan yang di-scroll tidak terverifikasi | tidak tercatat | B |
| 27 | Paruh kedua panel Info Alpenrose (daftar "TOOLS") | Scroll panel Info | Daftar "TOOLS" kosong di tampilan teks; isinya tidak terverifikasi | tidak tercatat | B |
| 28 | Durasi video apa pun | — | Tidak ada durasi video yang terlihat atau terukur di halaman mana pun | tidak tercatat | B |
| 29 | Audio video homepage | — | Ada/tidaknya audio tidak terverifikasi; tidak ada kontrol audio atau indikator mute yang terlihat | tidak tercatat | B |
| 30 | Layout mobile / tablet | Ukuran layar kecil | Layout mobile dan tablet tidak terverifikasi (hanya viewport desktop) | tidak tercatat | B |
| 31 | Carousel maju saat drag | Drag / geser | Apakah carousel maju saat drag tidak terverifikasi; satu scroll tidak memajukannya | tidak tercatat | B |
| 32 | Halaman proyek selain Alpenrose | Klik 9 judul proyek lain | 9 halaman proyek lain tidak dibuka selama observasi; isinya tidak terverifikasi | tidak tercatat | B |
| 33 | Footer di homepage | — | Tidak ada footer di homepage: tidak ada teks footer, kolom, atau link | tidak tercatat | X |
| 34 | Harga / mata uang / currency selector | — | Tidak ada harga di halaman mana pun; tidak ada simbol atau kode mata uang dan tidak ada currency selector | tidak tercatat | X |
| 35 | Form newsletter / signup / form apa pun | — | Tidak ada form newsletter atau signup di halaman mana pun; tidak ada field form sama sekali | tidak tercatat | X |
| 36 | Halaman Services terpisah | — | Tidak ada halaman Services terpisah; layanan adalah section di halaman About | tidak tercatat | X |
| 37 | Tombol CTA / headline di hero | — | Tidak ada hero headline, subtext, atau tombol CTA di homepage | tidak tercatat | X |
| 38 | Kontrol play/pause/timeline video homepage | — | Tidak ada kontrol play/pause, timeline, atau durasi di video homepage | tidak tercatat | X |
| 39 | Sign-in / akun | — | Tidak ada link sign-in atau akun di navigasi yang teramati | tidak tercatat | X |

Terdokumentasi: 21 gerakan. Belum teramati: 11 gerakan/elemen. Tidak ada di situs: 7 elemen.

## 9. ALUR

- Masuk: load → layar hitam total → kata raksasa "Oakhaven Studio Lab" + tagline → intro hilang (cepat di load pertama/tab baru; macet di reload tab asli) → video homepage 001/010.
- Navigasi homepage: klik "Grid" → grid view (band thumbnail) → klik "Menu" → navigasi kiri bawah → klik "Lab"/"About"/"Contact" → halaman tujuan; klik "Work" → tetap di homepage (/).
- Proyek: klik judul proyek ("Go to [judul]") → halaman proyek → tombol "Play" memutar video → klik "Info" → panel putih kanan → klik "Close" → panel tertutup.
- Lab: scroll → tile bergeser (parallax); Lab digarisbawahi di navigasi.
- About/Contact: scroll → blok teks muncul; footer situs di bawah.
- Cookie: notice muncul terlambat di kanan bawah (tidak ada tombol yang diklik selama observasi).
- Tidak ada alur pembelian, form, checkout, atau pendaftaran.

## 10. RESPONSIF

- Observasi dilakukan di desktop (browser 1919×998).
- Layout mobile/tablet: tidak terverifikasi selama observasi — tidak ditebak.
- Perilaku responsive apa pun tidak tercatat.

## 11. YANG TIDAK ADA

- Tidak ada harga atau mata uang di mana pun; tidak ada toko; tidak ada currency selector.
- Tidak ada footer di homepage.
- Tidak ada form newsletter/signup atau field form apa pun di halaman mana pun.
- Tidak ada halaman Services terpisah (layanan adalah section About).
- Tidak ada hero headline, subtext, atau tombol CTA di homepage.
- Tidak ada kontrol play/pause, timeline, atau durasi di video homepage.
- Tidak ada sign-in / akun.
- Tidak ada pop-up atau modal lain selain notice cookie dan panel Info Alpenrose.
- Tidak ada elemen video di replika (video disimulasikan sebagai gambar bergerak CSS/canvas tanpa file video asli — lihat laporan beda).
- Tidak ada preview image di replika (atas perintah Jo 25 Nov 2026, preview tidak lagi digenerate).

## 12. YANG BELUM PASTI

- Loader/intro: durasi persis (tidak tercatat); mengapa intro cepat hilang di load pertama dan di tab baru tapi bertahan 25–35+ detik, dan akhirnya sekitar 7 menit, di dua reload tab asli; apakah intro menunggu video selesai loading.
- Apakah carousel homepage pernah auto-advance melewati 001/010, atau maju saat scroll/drag — carousel tetap di 001 sepanjang sesi, dan satu scroll tidak memajukannya.
- Layout mobile, tablet, dan perilaku di balik sign-in — tidak ada sign-in yang terlihat atau dicoba; situs tidak menampilkan link sign-in di navigasi yang teramati.
- Judul/label tile Lab tanpa hover, dan grid Lab penuh (hanya sebagian yang terlihat; tile terduplikasi di teks halaman).
- Video halaman About: apakah video diputar sama sekali (pertama terbaca "Unable to play media." [disabled]).
- Durasi video apa pun, dan apakah audio video homepage ada (tidak ada kontrol audio atau indikator mute yang terlihat).
- Harga, tarif, atau currency selector di mana pun — tidak ada yang terlihat, jadi ketiadaannya di balik enquiry kontak tidak bisa dicek.
- Isi panel preferensi cookie "Learn more" dan link "COOKIE & PRIVACY" dan "CREDITS" — tidak dibuka, dan tidak ada tombol consent yang diklik.
- Hover effect secara umum, dan footer penuh di homepage (tidak ada yang terlihat di sana).
- Apa pun di bawah fold halaman Lab di luar tampilan yang di-scroll, dan paruh kedua panel Info Alpenrose (daftar "TOOLS" kosong di tampilan teks).
- Isi 9 halaman proyek selain Alpenrose — tidak dibuka selama observasi.
- Warna hex pasti dari stylesheet dan ukuran piksel/line-height pasti — tidak tercatat; semua hex di spesifikasi ini perkiraan visual.
