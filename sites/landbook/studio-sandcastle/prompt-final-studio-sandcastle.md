Bangun ulang website Papertrail Group agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Papertrail Group

- URL: https://papertrailgroup.example (redirect ke https://papertrailgroup.example)
- Jenis situs: Studio desain & teknologi
- Tanggal observasi: 27 Nov 2026 (06:48–06:54 +03), viewport desktop 1919×998; homepage direload sekali; kelima subpage dibuka di tab sendiri — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Papertrail Group
- URL: https://papertrailgroup.example (redirect dari papertrailgroup.example — replika pakai papertrailgroup.example + catatan redirect di §12)
- Jenis situs: Studio desain & teknologi
- Bahasa: Inggris
- Tanggal observasi: 27 Nov 2026 (06:48–06:54 +03), viewport desktop 1919×998

## §2. PETA SITUS

Homepage scrolling. /pricing, /blog dan /careers 404 dengan template yang sama; /about dan /contact termuat.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (redirect papertrailgroup.example → papertrailgroup.example) |
| Pricing | /pricing | 404 |
| About | /about | Termuat |
| Blog | /blog | 404 (situs menyebut section ini "Journal", bukan "Blog") |
| Contact | /contact | Termuat |
| Careers | /careers | 404 |

- Header fixed/sticky: navigasi tetap terlihat di atas saat scrolling.
- TIDAK ADA loader (halaman sudah ter-render di screenshot — JANGAN bangun loader).
- TIDAK ADA dialog cookie di homepage atau kelima subpage — JANGAN bangun dialog cookie.
- TIDAK ADA harga, statistik, alamat, nomor telepon, atau form di halaman mana pun; satu-satunya detail kontak adalah hello@papertrailgroup.example di /contact.

## §3. DESAIN GLOBAL

- Palet putih + hitam; headline serif besar rata kiri; teks sans-serif kecil.
- Header pill kecil terpusat; footer hitam dengan latar karakter alfanumerik samar.
- Foto besar (panel berlabel) sebagai elemen utama hero dan about.

## §4. HEADER (SEMUA HALAMAN)

- Header fixed/sticky: pill kecil terpusat berisi "Home", "Work", "About", "Contact" (TIDAK diklik) + tombol "Ask" terpisah kanan atas (TIDAK diklik).
- TIDAK ADA teks wordmark/logo yang terlihat di kiri atas pada 1919×998 — JANGAN karang logo.
- Di section hitam pill tampak abu-abu gelap translusen; di section putih ia abu-abu muda — replika pakai pill adaptif + catatan.
- TIDAK ADA label header lain, pencarian, atau tombol.

## §5. HOMEPAGE

### Hero
- Putih. Headline serif besar rata kiri "Building the experiences that move brands forward." + paragraf sans-serif lebih kecil kanan atas "We're a design & technology studio for the products, places, and experiences people fall in love with."
- Foto sangat besar (panel berlabel): monitor desktop di atas meja kayu muda dengan dinding beige pucat, layarnya menampilkan website Orlō dengan interior studio gym/fitness yang disinari matahari di Tribeca, New York.
- Di bawah gambar, kiri: "We blend design-led thinking with frontier technologies to create experiences that feel clear, useful, human, and impossible to ignore." + tombol pill abu-abu kecil "About Us" (TIDAK diklik).
- Saat scrolling, gambar monitor di-pin/scroll-driven: konten layar bagian dalamnya bergerak ke atas dan teks berbeda dari halaman Orlō menjadi terlihat (mis. "The space is part of the practice. Located in Tribeca, New York, it was built with the same intention as everything else. Nothing…" — replika pakai gambar monitor pinned + konten layar bergulir + catatan).
- TIDAK ADA tombol call-to-action hero lain selain "About Us".

### Selected Projects
- Putih + heading "Selected Projects" + 3 kartu dalam satu baris (panel berlabel): "Holm" — "Shaping residential property marketing" (ponsel di atas meja samping tempat tidur menampilkan homepage Holm Tower); "Oido Acoustics" — "Shaping spaces through sound & aesthetics" (tablet di atas bantalan bench anyaman); "Kumori" — "A design-forward handroll bar" (ponsel berdiri di atas meja kayu; gambar itu sendiri berisi baris yang lebih panjang "A design-forward handroll bar shaped by food, music and culture.") + tombol pill abu-abu terpusat di bawah "All Projects" (TIDAK diklik).
- TIDAK ADA harga atau statistik di mana pun di halaman.

### Interstitial / kutipan hitam
- Sangat tinggi, pinned/scroll-driven — band hitam lebar penuh yang menempati beberapa langkah scroll + teks putih serif/sans "Every great product and experience begins with a problem worth solving." masuk di dekat bawah band dan kemudian terlihat terpusat di dalamnya — replika pakai band hitam pinned scroll-driven + catatan — durasi TIDAK dapat ditiming.

### Journal
- Putih + heading "Journal" + subheading "Things we've made, and things we've been thinking about." + 4 kartu, semua bertanggal "Oct 2026" (panel berlabel): "The Conversational Portfolio" — "Our new site is live and we made sure we've built an experience you can interact with." (gambar chat "Ask" dengan pertanyaan yang disarankan); "Ideas are the bottleneck" — "As AI renders execution instant, strategic ideation becomes the competitive advantage." (ponsel dengan enam tab browser Orlō terbuka); "Internal tools for the studio" — excerpt terpotong, dimulai "By splitting our proprietary tech into custom tools we are moving from a design studio to an integra…" (halaman library "Papertrail Group Hub", dengan file, brand kit, form dan MCP); "Hello World" — excerpt terpotong, dimulai "Our new site is live and with it comes new features, ideas and a completely new way of working with…" (homepage Papertrail Group di monitor desktop) + tautan/tombol "View All" mengikuti kartu (TIDAK diklik).

### Testimoni
- Putih — kutipan dirangkas — "Papertrail Group understood our business from the first call. They turned fifty acoustic panels into a website that feels like stepping into a room designed around sound." — "Timi Sailer", "CD at Oido Acoustics" + tombol panah slideshow "Previous" dan "Next" (TIDAK diklik — perubahan slide TIDAK terverifikasi — hanya satu testimoni ini yang terlihat — replika tampilkan 1 testimoni + panah non-fungsional + catatan).

## §6. FOOTER

- Footer hitam: kiri serif besar "Castles don't build themselves." + "Let's build yours." sebagai tautan di baris berikutnya (TIDAK diklik) + "© Papertrail Group" + 3 kolom kanan: "Pages" — About, Projects, Journal, Contact, First Serve; "Socials" — Instagram, LinkedIn, X (Twitter); "Legal" — Privacy, Imprint (TIDAK diklik).
- Seluruh footer di atas latar dekoratif karakter alfanumerik kecil yang samar membentuk huruf sangat besar yang nyaris tidak terbaca — kata/bentuk persisnya TIDAK dapat diverifikasi dari screenshot — replika pakai latar karakter alfanumerik samar + catatan.
- TIDAK ADA alamat pos, nomor telepon, atau detail kontak lain — JANGAN karang.

## §7. DIALOG COOKIE

- TIDAK ADA dialog cookie di situs mana pun — JANGAN bangun.

## §8. 404 (404.html — template yang sama untuk /pricing + /blog + /careers)

- Halaman hitam + heading besar "404" + pesan persis "Nothing but sand and sky out here. Time to head home." + tombol pill putih "Home" (TIDAK diklik) + header/footer yang sama seperti homepage.
- TIDAK ADA konten, TIDAK ADA harga, TIDAK ADA form.
- Catatan: situs itu sendiri menyebut section blog "Journal", bukan "Blog".

## §9. ABOUT (about.html — dari /about)

- Judul tab "About | Papertrail Group". Label kecil "Papertrail Group" + heading besar "Every business has something worth building." + foto besar ponsel yang menunjukkan enam tab browser Orlō terbuka tergeletak di atas meja kayu (panel berlabel) + paragraf intro yang dimulai "Papertrail Group is a design and technology studio. Everything we make, from a brand's identity to…" (terpotong — diringkas).
- 2 sub-section: "The first thing we built" (istana pasir sebagai hal pertama yang kebanyakan orang desain dan bangun pada saat yang sama; industri kemudian memisahkan desain dan development) dan "Ordinary into remarkable" (pasir sebagai material paling biasa; kebanyakan bisnis duduk di atas material yang bagus) (diringkas).
- Grafik dua lingkaran yang tumpang tindih berlabel "Design" dan "Technology" (panel berlabel).
- Section hitam, heading "Taste is the new scarcity." + 4 paragraf (diringkas: desain dan teknologi dulu tim terpisah, tetapi pengalaman terbaik kini datang dari orang yang berpikir dalam keduanya; AI membuat pembuatan menjadi lebih mudah, jadi keunggulan jatuh ke siapa pun yang dapat membuatnya bagus dan tahu masalah mana yang harus dipecahkan dan apa yang ditinggalkan; teknologi memungkinkan produk merespons pengguna dan memungkinkan perusahaan kecil menjalankan sistem yang hanya mampu dijalankan perusahaan besar lima tahun lalu; bisnis yang berhasil akan menggabungkan penilaian tentang apa yang layak dibangun dengan teknologi untuk membangun lebih banyak, lebih cepat dan lebih baik, dan Papertrail Group dibangun di sekitar kombinasi itu).
- Strip horizontal gambar proyek, meluap di tepi viewport: Oido (hoarding "Acoustic Atmosphere"), Open Plane (laptop menunjukkan gedung bata di samping kanal), Orlo (ponsel dengan enam tab, dan billboard), The Ridge (billboard "Worth the trip"), Holm (ponsel di atas meja) (panel berlabel) + footer standar.
- TIDAK ADA form, TIDAK ADA harga, TIDAK ADA statistik, TIDAK ADA nama tim atau alamat.

## §10. CONTACT (contact.html — dari /contact)

- Judul tab "Contact | Papertrail Group". Halaman hitam, minimal: teks kecil terpusat "For business inquiries, collaborations or hellos" + alamat email serif sangat besar "hello@papertrailgroup.example" + kontrol copy yang dilabeli "Copy hello@papertrailgroup.example to clipboard" / "Click to copy" (TIDAK diklik — replika tampilkan email + tombol copy non-fungsional + catatan).
- TIDAK ADA field form sama sekali — TIDAK ADA nama, email, pesan, atau kontrol submit — dan TIDAK ADA alamat pos atau nomor telepon + footer standar.

## §11. BLOG / CAREERS / PRICING

- /pricing, /blog dan /careers semuanya 404 dengan template §8.

## §12. CATATAN & ANOMALI

- Redirect: papertrailgroup.example → papertrailgroup.example (berlaku untuk setiap sub-path); replika pakai papertrailgroup.example.
- Paragraf yang dimulai "Together, they turn complexity…" diikuti "Explore Thinking" muncul di pembacaan teks penuh awal homepage, tetapi TIDAK muncul di screenshot yang terlihat atau dalam daftar halaman yang dapat diakses di posisi scroll mana pun — TIDAK dicatat sebagai section terlihat yang terkonfirmasi — JANGAN replikasi sebagai satu tanpa pengecekan ulang.
- Dua excerpt jurnal panjang dan paragraf intro/sub-section About terpotong — hanya awal yang terlihat yang dikutip dan sisanya diringkas.
- Huruf latar alfanumerik raksasa footer TIDAK dapat dibaca sebagai kata yang terverifikasi.
- TIDAK ADA harga, statistik, alamat, nomor telepon, atau form di halaman mana pun; satu-satunya detail kontak adalah hello@papertrailgroup.example di /contact.
- TIDAK ADA animasi hover yang diuji, TIDAK ADA video autoplay atau elemen bergerak yang terlihat, TIDAK ADA animasi loader — TIDAK ADA durasi yang ditiming.


### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header fixed tetap di atas saat scrolling | Scroll | Pill navigasi tetap terlihat di atas | Tidak ada | Terverifikasi |
| 2 | Gambar monitor hero di-pin, konten layar bergulir saat scroll | Scroll | Konten layar Orlō bergerak ke atas saat halaman di-scroll | Tidak ditiming | Terverifikasi |
| 3 | Band kutipan hitam pinned / scroll-driven | Scroll | Band hitam menahan layar beberapa langkah scroll; teks masuk di dekat bawah lalu terpusat | Tidak ditiming | Terverifikasi |
| 4 | Strip proyek horizontal About meluap di tepi viewport | Scroll | Kartu strip bergeser / meluap di kedua tepi | Tidak terverifikasi | BELUM terverifikasi |
| 5 | Slideshow testimoni (Previous / Next) | Klik panah | Testimoni berganti slide | Tidak terverifikasi | BELUM terverifikasi |
| 6 | Animasi hover pada kartu/tombol | Hover | Tidak ada animasi hover yang diuji | Tidak ada | TIDAK ada |
| 7 | Video autoplay / elemen bergerak | Load | Tidak ada video autoplay atau elemen bergerak yang terlihat | 2 <video> (mp4 sama) loop + muted + playsInline terverifikasi di HTML mentah (tanpa autoplay) — kartu Journal 'The Conversational Portfolio' | TIDAK ada |
| 8 | Loader / animasi loader | Load | Tidak ada loader yang teramati | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 2 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://papertrailgroup.example (redirect dari https://papertrailgroup.example) — dicek terminal 27 Nov 2026, homepage 278.735 byte, CSS 0 file eksternal (seluruh CSS di 5 blok <style> inline, total 133.931 karakter, Framer).
- Font: Hedvig Letters Serif (serif headline) + Helvetica Neue LT Pro 55 Roman (H1) + Inter (sans) + Geist Mono (mono, file woff2 di fonts.gstatic.com).
- Warna token: teks #090705, putih #fff, abu-abu #6e6e6c, latar #f0f0f0, aksen biru #0398fa.
- Prompt box / elemen utama: tidak ada prompt box; TIDAK ADA @keyframes, animation shorthand, atau transition-duration di CSS — semua gerakan digerakkan JS Framer; satu-satunya transisi inline di HTML mentah: opacity 0.4s cubic-bezier(0.44,0,0.56,1) (fade appear generik, tidak dapat dipetakan ke satu baris §8A).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Video kartu Journal "The Conversational Portfolio" | 2 <video> (mp4 sama) loop + muted + playsInline (tanpa autoplay) | — | HTML mentah |
  | Fade appear (generik, Framer) | 0.4s | cubic-bezier(0.44,0,0.56,1) | HTML mentah (inline style) |
- Layout & mobile: H1 Helvetica Neue LT Pro 55 Roman 53px (preset framer-styles-preset-njmxjw), weight 400; breakpoint Framer 810/1200px; container max-width 1440px/1800px.
- Yang BELUM TERAMATI: durasi gambar monitor hero di-pin, band kutipan hitam pinned, dan strip proyek horizontal (semuanya scroll-driven, tanpa durasi waktu di CSS/HTML); durasi slideshow testimoni; durasi hover (tidak ada transisi hover di CSS); loader (tidak ada).
- Temuan: HTML mentah berisi 2 elemen <video> (mp4 yang sama, 6iQUIuFbWNh9WKT37VDGZUBuEA.mp4) di kartu Journal "The Conversational Portfolio" (gambar chat "Ask") — BERBEDA dari observasi browser yang mencatat tidak ada video autoplay atau elemen bergerak yang terlihat; video tanpa atribut autoplay (diputar via JS Framer). Status §8A baris 7 tidak diubah (tetap TIDAK ada); perlu verifikasi ulang apakah video harus direplikasi.
