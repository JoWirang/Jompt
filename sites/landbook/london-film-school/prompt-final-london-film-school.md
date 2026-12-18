Bangun ulang website Framehouse North agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.
# SPESIFIKASI REPLIKA — Framehouse North

- URL: https://framehousenorth.example (termbuat sebagai https://framehousenorth.example)
- JENIS SITUS: Company profile / sekolah film (pendidikan)
- Tanggal observasi: 27 Nov 2026 (09:44–09:46 +03)
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Framehouse North (Framehouse North)
- URL: https://framehousenorth.example — termuat sebagai https://framehousenorth.example (tidak ada redirect)
- Judul tab homepage: "Framehouse North"
- Bahasa: Inggris seluruhnya. Tidak ada pemilih bahasa.
- Jenis: company profile sekolah film — "the UK's oldest dedicated film Framehouse North", berbasis di pusat Framehouse North.

## §2. PETA SITUS

- Banyak halaman.
- / (homepage) — termuat.
- /pricing — 404 (H1 "404", "Sorry we can’t find the page you are looking for.").
- /about — termuat (redirect ke https://framehousenorth.example — trailing slash ditambahkan).
- /blog — redirect ke https://framehousenorth.example (halaman "News & Events", H1 "News & Events").
- /contact — termuat (redirect ke https://framehousenorth.example).
- /careers — termuat (redirect ke https://framehousenorth.example).
- Header menautkan "+ Full time courses", "Short courses", "+ Study at Framehouse North", "+ About", ikon pencarian, dan "Menu ☰" — overlay Menu TIDAK dibuka saat observasi.

## §3. DESAIN GLOBAL

- Latar: putih (#FFFFFF) untuk isi; hitam (#000000) untuk header dan footer; merah (#CC0000 perkiraan) untuk aksen dan pita "Framehouse North mailer".
- Teks: hitam di atas putih; merah untuk teks footer; putih di atas hitam.
- Font: sans-serif grotesque, berat regular–medium; H1 besar; heading section huruf kapital sebagian.
- Layout: full-bleed untuk hero video; konten tengah dengan padding sisi.
- Radius sudut: 0 (tajam). Garis pemisah: tidak ada yang menonjol.

## §4. HEADER / NAVIGASI

- Bar hitam di seluruh lebar atas, dengan blok merah dan "Framehouse North" merah di kiri.
- Kanan: "+ Full time courses", "Short courses", "+ Study at Framehouse North", "+ About", ikon pencarian, dan "Menu ☰".
- Perilaku saat scroll: sticky / fixed — bar header hitam yang sama tetap terlihat di atas di setiap screenshot saat scroll homepage dari atas ke bawah. Tidak ada perubahan warna, ukuran, atau wording saat scroll.
- Di bawah header ada banner pengumuman: "Late applications for MA Filmmaking January intake currently being accepted" dengan tautan "Apply now".

## §5. HOMEPAGE — HERO

- Visual: area film / video full-width. Saat load pertama area hero hitam, dengan gambar / video besar dilaporkan masih loading, lalu muncul film stills — misalnya close-up dua orang berhadapan, lalu adegan lain. Kontrol video ada di page text ("Hide video overlay", "Scrub through video", "0:00"), tetapi video TIDAK diputar.
- H1 persis: "Find your voice in film".
- TIDAK ADA subheading hero terpisah.
- TIDAK ADA tombol CTA hero, selain banner pengumuman di bawah header ("Late applications for MA Filmmaking January intake currently being accepted" / "Apply now").
- Hero direplikasi sebagai panel berlabel + animasi CSS pergantian stills (bukan tag video); durasi TIDAK diklaim.

## §6. HOMEPAGE — URUTAN SECTION

1. Hero — "Find your voice in film"; banner pengumuman (lihat §5).
2. "Courses" — subheading "Training the world’s next great filmmakers and storytellers". Carousel dengan tombol "Previous" dan "Next". Slide yang terlihat tanpa klik: "MA Filmmaking".
3. Film spotlight — heading "Scorched Earth", "[0:56]". Sinopsis tampil terpotong: "Stela visits her summer home in coastal Attica in an effort to escape the Athenian heat and finish h…" (terpotong di tampilan — TIDAK dilanjutkan).
4. News / latest items — tiga item (lihat §7).
5. Artikel — "Missed our Open Day? Explore Framehouse North from anywhere" — "By Holly Blake".
6. Alumni — nama-nama alumni (lihat §7).
7. "Who we are" — copy dimulai "Framehouse North is the UK's oldest dedicated film Framehouse North. Based in the centre of Framehouse North. Two newly equipped buil…" (terpotong di page text). Tautan: "About".
8. "Stay in touch" — "Stay in touch" / "News, insights, screenings and industry conversations", diikuti pita merah besar bertuliskan "Framehouse North mailer". TIDAK ADA field form yang terlihat.
9. Footer (lihat §9).

## §7. HOMEPAGE — DETAIL SECTION

- Courses: heading "Courses"; subheading "Training the world’s next great filmmakers and storytellers". Carousel "Previous" / "Next" — slide yang terlihat tanpa klik hanya "MA Filmmaking"; slide lain TIDAK terverifikasi.
- Film spotlight: heading "Scorched Earth", "[0:56]". Sinopsis terpotong (lihat §6 butir 3).
- News / latest items:
  - "25 Nov, 2026 — Framehouse North Graduate Showcase 2027 programme"
  - "24 Nov, 2026 — Framehouse North secures nearly £400,000 investment in industry-leading cameras"
  - "16 Nov, 2026 — Student and Alumni Spotlight"
- Artikel: "Missed our Open Day? Explore Framehouse North from anywhere" — "By Holly Blake".
- Alumni: copy diringkas — industri film hampir setiap negara "liberally sprinkled with Framehouse North graduates". Nama yang terlihat: "Koby Adom", "Elísabet Ronaldsdóttir", "Ann Hui", "Mike Leigh", "Tak Fujimoto", "Kefi Chadwick". Tautan: "Framehouse North Alumni", "Framehouse North Films".
- "Who we are": copy terpotong (lihat §6 butir 7).
- "Stay in touch": pita merah "Framehouse North mailer" tanpa field form yang terlihat.
- Harga: TIDAK ADA harga kursus atau biaya kuliah di homepage. Satu-satunya angka £ di homepage adalah headline berita, BUKAN harga: "Framehouse North secures nearly £400,000 investment in industry-leading cameras". /pricing adalah 404, jadi TIDAK ADA halaman pricing.
- Statistik: TIDAK ADA blok statistik di homepage. TIDAK ADA jumlah mahasiswa, negara, tahun, film, atau penghargaan sebagai statistik di homepage itu sendiri. Statistik hanya ada di halaman lain: /about "five MA degree courses", "over 300 full-time students", "over 50 countries", "over ten films during the MA Filmmaking programme"; /blog "Seven Decades of Filmmaking", "Marking our 70th year", "Framehouse North turns 70"; /careers "now in its 70th anniversary year".

## §8. SUBPAGE

### /pricing — 404

- URL: https://framehousenorth.example TIDAK ADA redirect, alamat tetap https://framehousenorth.example judul tab "404 | Framehouse North".
- Heading: "404". Pesan persis: "Sorry we can’t find the page you are looking for."
- Tautan berguna yang tampil: "Our History", "Framehouse North Films", "Homepage". TIDAK ADA harga.

### /about — termuat

- URL: https://framehousenorth.example redirect ke https://framehousenorth.example (trailing slash). Judul tab: "About | Framehouse North".
- TIDAK ADA H1 distinct yang tercantum di struktur halaman; pernyataan pembuka besar, sebagian terpotong di kanan oleh dialog cookie di screenshot: "Framehouse North is the UK’s oldest film Framehouse North. We train the world’s next great filmmakers and storytellers in a collaborative and intensive film environment. We create global networks for life."
- Isi kunci: "five MA degree courses", "over 300 full-time students from over 50 countries", status "World-Leading Specialist Provider" dari Office for Students, pengakuan The Hollywood Reporter sebagai salah satu sekolah film terbaik dunia.
- Seksi: "Our History", "Our DNA" (1–4: "Conservatoire model", "Artistic freedom", "International community", "Industry connection"), "Our Values", "Life in Framehouse North — Based in the heart of the city", "Useful Links — Our History", "How to apply", "Contact".

### /blog — redirect ke /news/, termuat

- URL: https://framehousenorth.example redirect ke https://framehousenorth.example Judul tab: "News & Events | Framehouse North". H1: "News & Events".
- Isi kunci, berurutan: "25 Nov, 2026 — Framehouse North Graduate Showcase 2027 programme"; "24 Nov, 2026 — Framehouse North secures nearly £400,000 investment in industry-leading cameras"; "16 Nov, 2026 — Student and Alumni Spotlight"; "Seven Decades of Filmmaking The Digital Archive — Marking our 70th year with a monthly release of restored films, from 1956 to the present day."; "10 Nov, 2026 — Framehouse North turns 70"; "02 Nov, 2026 — MA Filmmaking students featured in Channel 4 News report on the new golden age of horror cinema"; "02 Nov, 2026 — Framehouse North named one of the best film schools" (headline TheWrap's Top International Film — terpotong); "28 Oct, 2026 — Framehouse North celebrates success at Tbilisi International Student Film Festival"; "27 Oct, 2026 — Framehouse North graduate wins best cinematography honour at BSC Short Film Awards"; "19 Oct, 2026 — Framehouse North celebrates 70 years at Dinard Film Festival". Pagination "1", "2", "3", "…" tampil.

### /contact — termuat

- URL: https://framehousenorth.example redirect ke https://framehousenorth.example Judul tab: "Contact | Framehouse North". H1: "Contact".
- Subheading: "The entrance to the Framehouse North is located on the corner of Parker Street and Newton Street, next to The Garden Cinema".
- Email: "hello@framehousenorth.example". Alamat: "Parker St. — 39-41 Parker Street, Framehouse North WC2B 5PQ, +44(0)20 7836 9642" dan "Shelton St. — 24 Shelton Street, Framehouse North, WC2H 9UB", masing-masing dengan "Get directions".
- Form "Get in touch": "First name", "Last name", "Your email", "What is your query about?" (opsi: "MA Filmmaking", "MA Screenwriting", "MA Film Marketing", "MA Film Producing", "Short Courses or Workshops", "Anything else"), "Have you submitted an application?" ("Yes" / "No"), "Your message", "Submit".
- "Useful Links — Change of Contact Details".

### /careers — termuat

- URL: https://framehousenorth.example redirect ke https://framehousenorth.example Judul tab: "Careers | Framehouse North". H1: "Careers".
- Heading: "Current Vacancies", dengan catatan "we reserve the right to close our vacancies at any time and therefore encourage early applications."
- Lowongan yang terlihat:
  - "Head of Production" — "£50,000-£54,000 per annum (dependent on experience)", permanent full time (35 hours per week), Framehouse North WC2B 5PH, apply by "9am on Thursday 10th December 2026".
  - "Senior Lecturer - Film and Television Business" — "Competitive and commensurate with experience", permanent full time (35 hours per week, hybrid working 60-80% onsite), apply by "9am on Tuesday 8th December 2026".
  - "Accounts Receivable & Credit Control Officer" — "£32,500-£35,000 per annum (dependent on experience)", permanent full time, apply by "9am on Friday 11th December 2026".
  - "Alumni Coordinator" — "£30-32,500 per annum, pro-rata (dependent on experience)", permanent, 3 days per week, apply by "9am on Thursday 3rd December" (tahun TIDAK tercantum di entri itu).
  - "Visiting Lecturer – MA Filmmaking, MA Screenwriting, MA Film Marketing, MA Film Producing, MA International Film Business (Open Call)" — TIDAK ADA gaji; rolling applications.
  - "ACTORS" — aktor sebaiknya terdaftar di "Casting Call Pro", "Spotlight", "Talent Circle", "Castings – The Stage"; "Please do not contact the Framehouse North directly."
- Enam nilai: "Innovation & Excellence", "Inclusivity & Respect", "Feedback & Collaboration", "Empathy, Accountability & Integrity", "Safe & Inclusive Spaces", "Kindness".
- Kontak rekrutmen: "hello@framehousenorth.example".

## §9. FOOTER

- Strip footer terlihat (hitam, teks merah):
- Tautan: "Contact", "Policies & Governance", "Cookies".
- "Connect" — "Facebook", "Instagram", "Youtube" (ikon / tautan).
- "© Copyright Framehouse North 2026".
- "Website design by Rabbithole®".
- "Director and CEO: CHRIS AUTY".
- "Registered Charity No: 270302".
- Page text juga mencantumkan "The University of Warwick" dan "University of Exeter" di area footer; logonya sebagian tertutup dialog cookie di screenshot.
- TIDAK ADA alamat email, nomor telepon, atau alamat pos di footer homepage itu sendiri. Detail itu ada di /contact (lihat §8).

## §10. KOMPONEN & INTERAKSI

- Header: sticky / fixed hitam, tidak berubah saat scroll.
- Hero video / montage: film stills berganti antar screenshot — direplikasi sebagai panel berlabel + animasi CSS pergantian stills, BUKAN tag video; durasi TIDAK diklaim.
- Dialog cookie: panel gelap pojok kanan bawah, tetap di tempatnya saat scroll; TIDAK diklik.
- Carousel Courses: kontrol Previous / Next ada, TIDAK diklik — slide selain "MA Filmmaking" TIDAK terverifikasi.
- Video "Scorched Earth" [0:56]: TIDAK diputar.
- Menu overlay / pencarian: TIDAK dibuka.
- Form "Get in touch": field + Submit tampil; submit TIDAK diuji.
- Loader: TIDAK ADA.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header hitam sticky | Scroll | Bar header hitam yang sama tetap terlihat di atas di setiap screenshot saat scroll homepage dari atas ke bawah; tidak ada perubahan warna, ukuran, atau wording | transform/opacity .3s ease (--timing-reg, CSS situs) | Terverifikasi |
| 2 | Hero video / montage film stills berganti | Otomatis | Area hero hitam saat load pertama, lalu menampilkan film stills yang berbeda antar screenshot — konsisten dengan video / montage yang diputar; tidak diputar, dijeda, atau ditiming | video autoplay+muted+loop+playsinline terverifikasi (Ember.mp4, 1920×788); teks hero revealContent .4s cubic-bezier(0,.658,.203,1.005) delay .5s | Terverifikasi |
| 3 | Dialog cookie pojok kanan bawah (tetap saat scroll) | Load | Panel gelap "We use cookies" di pojok kanan bawah muncul di setiap halaman dan tetap di tempatnya saat scroll; menutupi sebagian logo universitas di footer; TIDAK diklik | Tidak ditiming | Terverifikasi |
| 4 | Carousel Courses (Previous / Next) | Klik | Tombol Previous / Next ada; TIDAK diklik — slide kursus selain "MA Filmmaking" TIDAK terlihat | Tidak ditiming | BELUM terverifikasi |
| 5 | Kontrol video hero ("Hide video overlay", "Scrub through video") | Klik | Kontrol ada di page text; video TIDAK diputar, jadi isi, suara, dan durasi TIDAK terverifikasi | video autoplay+muted+loop+playsinline terverifikasi; tombol mute visualize .8s ease-in-out infinite (bar equalizer) | BELUM terverifikasi |
| 6 | Video spotlight "Scorched Earth" [0:56] | Klik | Video TIDAK diputar; sinopsis terpotong di tampilan; isi dan panjang selain "[0:56]" TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 7 | Menu overlay / pencarian | Klik | Tombol "Menu" dan ikon pencarian TIDAK diklik — isi overlay TIDAK terverifikasi | nav background-color/opacity .3s ease (--timing-reg) | BELUM terverifikasi |
| 8 | Form "Get in touch" Submit | Isi | Field dan tombol Submit tampil; TIDAK ADA yang diisi / dikirim, hasil submit TIDAK terverifikasi | spinner submit: spin 1000ms linear infinite + blink 2000ms (.wpcf7-spinner::before) | BELUM terverifikasi |
| 9 | Pendaftaran "Framehouse North mailer" | Klik | Pita merah "Framehouse North mailer" tampil; TIDAK ADA field form yang terlihat; TIDAK diklik | Tidak ditiming | BELUM terverifikasi |
| 10 | Loader / splash screen | Load | Tidak ada loader atau pesan "loading" yang terlihat di load pertama maupun reload homepage dan kelima path | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 6 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §11. ALUR

- Homepage: banner "Apply now" — TIDAK diklik. Pendaftaran "Framehouse North mailer" — TIDAK diklik.
- /contact: form "Get in touch" — First name / Last name / Email / Query / Have you submitted an application? / Message / Submit; TIDAK diisi / dikirim.
- TIDAK ADA sign-in atau transaksi.

## §12. YANG BELUM PASTI

- Harga kursus / biaya kuliah: TIDAK terverifikasi — /pricing adalah 404 dan homepage TIDAK menampilkan harga.
- Slide carousel Courses selain "MA Filmmaking" — TIDAK terlihat (kontrol TIDAK diklik).
- Teks terpotong: paragraf "Who we are", sinopsis "Scorched Earth", beberapa headline berita, dan ujung kanan pernyataan pembuka /about (sebagian tertutup dialog cookie) — TIDAK dilengkapi.
- Video / audio: video hero dan "Scorched Earth" TIDAK diputar, jadi isi, suara, dan durasi (selain "[0:56]" untuk "Scorched Earth") TIDAK terverifikasi.
- Logo universitas footer ("The University of Warwick" dan "University of Exeter") sebagian tertutup dialog cookie di screenshot homepage.
- Isi overlay Menu dan hasil pencarian — TIDAK dibuka.
- Tampilan mobile / tablet TIDAK terverifikasi.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://framehousenorth.example — dicek terminal 27 Nov 2026, homepage 209.300 byte, CSS 2 file, total 250.624 karakter (style.84e79e63.css 247.645 + contact-form-7 styles.css 2.979).
- Font: Waldenburg Condensed Black / SemiCondensed / SemiCondensed Heavy (woff2 KMRWaldenburg-*); fallback -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif.
- Warna token: --color-black / --color-white / --color-red (nav, aksen); cookie consent (#cc-main) memakai var --cc-* (mis. #f0f4f7).
- Prompt box / elemen utama: header `.header js-header`, transition transform/opacity .3s ease; H1 `.homepage-hero__text` 4.375rem (70px) base, 7.5rem (120px) @ ≥56.25em (900px) — ada deklarasi 3.125rem (50px) lain di blok media yang sama, jadi ukuran desktop tidak sepenuhnya pasti.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Transisi umum (nav, header, list) | .3s | ease | --timing-reg, style CSS |
  | Transisi lambat | .8s | ease | --timing-slow, style CSS |
  | Teks hero revealContent | .4s, delay .5s | cubic-bezier(0,.658,.203,1.005) | style CSS |
  | Video hero | autoplay+muted+loop+playsinline | — | `<video class="homepage-hero__media" src="Ember.mp4" width="1920" height="788">`, HTML mentah |
  | Tombol mute (bar equalizer) visualize | .8s | ease-in-out infinite | style CSS |
  | Spinner submit form | spin 1000ms linear infinite + blink 2000ms | — | .wpcf7-spinner::before, contact-form-7 CSS |
  | Easing tersering | — | ease 145×, cubic-bezier(0,.658,.203,1.005) 2× | style CSS |
- Layout & mobile: breakpoint 37.5em (600px), 56.25em (900px), 75em (1200px), 93.75em (1500px), 112.5em (1800px); radius tersering 50%; font-size tersering .75rem (12px), 1rem, 2.1875rem (35px), 4.375rem (70px); `prefers-reduced-motion` ada (1 aturan).
- Yang BELUM TERAMATI: durasi transisi dialog cookie (#cc-main vanilla-cookieconsent, diinjeksikan JS, tidak ada di HTML mentah); durasi carousel Courses; video spotlight "Scorched Earth" (hanya 1 `<video>` di HTML mentah — video hero); durasi "Framehouse North mailer".
- Catatan: video hero autoplay TERVERIFIKASI di HTML mentah — konsisten dengan observasi (film stills berganti antar screenshot); status §8A baris 2 tidak diubah. Keyframe blink/spin hanya milik spinner form contact-form-7, bukan loader halaman.
