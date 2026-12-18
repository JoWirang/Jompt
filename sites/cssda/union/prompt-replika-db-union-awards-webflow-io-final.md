# Prompt Final Replika 1:1 — Reel & Sound House

- **URL:** https://reelsoundhouse.example
- **JENIS SITUS:** Film dokumenter tentang Amazon Labor Reel & Sound House (satu halaman, Webflow)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-18-cssda (laporan-inspeksi-batch-18.md) + replika-db-union-awards-webflow-io-spesifikasi.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

# PERAN

Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, dan membangun ulang website agar sama persis 1:1 dengan aslinya.

# TUJUAN

Bangun ulang website Reel & Sound House (https://reelsoundhouse.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Bangun HANYA dari spesifikasi di bawah ini. Jangan membuka situs asli lagi untuk "menambah-nambah" di luar spesifikasi.

# ATURAN DASAR

1. SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil, jangan ubah tanda baca.
2. JANGAN PERBAIKI TYPO/EJAAN ASLI.
3. JANGAN UBAH ANGKA, HARGA, TANGGAL. Angka disalin persis seperti di spesifikasi.
4. JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau hiasan lain yang tidak ada di spesifikasi. TIDAK ADA cookie banner/popup/age gate — jangan tambah.
5. JANGAN TAMBAH HARGA ATAU TEKS. Kata pembuka pernyataan tim film terpotong di ekstraksi ("A ince the height...") — JANGAN lengkapi jadi "Since". Masing-masing link nav tampil DUA KALI di ekstraksi karena teks bergulir/duplikat — di build tampilkan SEKALI per link dengan catatan di spek. 8 kartu TEAM diduplikasi di halaman — catat begitu, jangan gandakan isi build tanpa catatan. TIDAK ADA tahun pada tanggal screening.
6. JANGAN UBAH MODEL INTERAKSI. Huruf "U" hero mengembang dari lingkaran kecil ke layar penuh saat scroll + "SCROLL" di tengah; video trailer 2:07 jalan (0:09 → 0:16 selama observasi); teks blur lalu tajam selama transisi scroll; logo tim/funder berulang dalam loop/marquee.
7. JANGAN UBAH ARSITEKTUR HALAMAN. Situs ini SATU HALAMAN — nav "WATCH" adalah anchor ke seksi "Watch film" di URL yang sama. Jangan jadikan halaman terpisah.
8. JANGAN PINDAH ELEMEN. Teks yang aslinya di sebuah section tetap di section itu, bukan di footer.
9. JANGAN UBAH BERAT FONT. Kalau aslinya medium, jangan dibuat extra-bold — font yang terlalu berat akan memecah kata dan mengubah layout.
10. JANGAN BEKUKAN ANIMASI TRANSIEN. Animasi yang teramati di §8A harus tetap berjalan di build.
11. ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Deskripsikan foto asli sedetail mungkin; kalau harus memakai pengganti, catat itu sebagai perbedaan di laporan verifikasi.
12. JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
13. JANGAN PERNAH mengarang kode hex warna atau nama font. Warna dan font hanya deskripsi kata-kata; kalau tidak terpublikasi tulis "described, no hex published".
14. Durasi/easing animasi HANYA kalau teramati; kalau tidak, tulis "tidak tercatat" — jangan karang milidetik.
15. Yang BELUM TERAMATI tetap BELUM TERAMATI — jangan diisi dengan tebakan. Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli, JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

# SPESIFIKASI

# Spesifikasi Replika 1:1 — Reel & Sound House (Film Dokumenter)

- **URL:** https://reelsoundhouse.example
- **JENIS SITUS:** Situs film dokumenter satu halaman (single-page site, Webflow)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×, Asia/Riyadh)
- **Sumber:** laporan inspeksi batch-18-cssda (laporan-inspeksi-batch-18.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Reel & Sound House (film dokumenter tentang Amazon Labor Reel & Sound House)
- URL: https://reelsoundhouse.example
- Judul tab: "Home | Reel & Sound House"
- Jenis situs: Situs film dokumenter satu halaman (single-page site, Webflow)
- Tanggal observasi: 26 Nov 2026

## 2. PETA SITUS

- Satu halaman (single page) — tidak ada URL kedua yang terpisah.
- Halaman utama: homepage (https://reelsoundhouse.example)
- Halaman kedua: seksi "Watch film" di URL yang SAMA — item nav "WATCH" adalah anchor ke seksi "Watch film" (https://reelsoundhouse.example).
- Semua nav (TRAILER / ABOUT / TEAM / WATCH / CONTACT, plus PARTNERS / PRESS / MERCH di footer) adalah anchor ke seksi di halaman yang sama.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar krem / putih pucat, teks hitam.
- Hijau teal gelap untuk poster "Reel & Sound House" dan lencana laurel festival.
- Kuning-hijau pucat untuk link footer.
- Footer hitam dengan "Reel & Sound House" raksasa blur di belakang.
- Foto: kerumunan / gudang Amazon, jaket merah, papan "HONK 4 UNIONS!", van Amazon.

## 4. TIPOGRAFI

(described, no font names published)

- Heading: kapital condensed tinggi ("Reel & Sound House", "VINYL RECORD").
- Teks isi: sans-serif kecil.
- Letter-spacing lebar pada item nav.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Header: menu samping vertikal di KANAN (bukan bar atas) — link "TRAILER", "ABOUT", "TEAM", "WATCH", "CONTACT" berurutan; nav samping sticky, tetap terlihat saat scroll, tapi teksnya menjadi kecil / blur selama transisi scroll. Tidak ada teks logo di header di viewport pertama; wordmark raksasa "Reel & Sound House" adalah hero itu sendiri.
- Hero: latar krem / putih pucat; huruf "U" abu-abu raksasa memenuhi viewport sebagai mask / jendela video; saat scroll "U" mengembang menjadi video melingkar (close-up tangan / kerumunan, "SCROLL" di tengah lingkaran, kontrol video); di bawah hero baris lencana laurel festival "Official Selection 2024" + kredit film.
- Seksi berurutan: TRAILER → ABOUT → TEAM → "Film funders & partners" → Statements → "Additional press" → WATCH FILM → "Fight for fair labor" → "Exclusive merch: express your style" → footer hitam.
- Selama scroll, seluruh seksi tampil sangat blur sesaat sebelum tajam (sengaja, transisi scroll).
- Scrollbar horizontal di bawah halaman menunjukkan halaman lebih lebar dari viewport di beberapa tempat.
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage / satu halaman (https://reelsoundhouse.example)
1. Nav samping vertikal kanan (sticky): "TRAILER", "ABOUT", "TEAM", "WATCH", "CONTACT"
2. Hero: huruf "U" abu-abu raksasa sebagai mask video → video melingkar + "SCROLL"
3. Lencana laurel festival "Official Selection 2024" (7 festival)
4. Kredit film di bawah hero
5. TRAILER (video 2:07)
6. ABOUT — heading "Astounding, rebellious and brilliant" + 4 paragraf + kolase foto
7. TEAM — "Creative team" (8 kartu) + "additional crew and Executive Producers"
8. "Film funders & partners" (10 logo)
9. Statements (4 pernyataan + link "Read more")
10. "Additional press" (8 kutipan)
11. WATCH FILM — tab "UPCOMING SCREENINGS / PAST SCREENINGS" + 5 screening upcoming + "Show more"
12. "Fight for fair labor" (3 paragraf)
13. "Exclusive merch: express your style" (3 item + "DOWNLOAD PHOTO AND POSTERS")
14. Footer hitam ("Reel & Sound House" raksasa blur + sosial + nav + kontak + form newsletter + "© 2026 Reel & Sound House Film. All rights reserved" + "Site by Digital Butlers")

## 7. PER SECTION

### 7.1 Nav samping (sticky)
- Menu samping vertikal di kanan (bukan bar atas).
- Link, berurutan, verbatim: "TRAILER", "ABOUT", "TEAM", "WATCH", "CONTACT".
- CATATAN: masing-masing link tampil DUA KALI di ekstraksi teks browser karena teks bergulir / duplikat (mis. "T R A I L E R T R A I L E R") — di build tampilkan SEKALI per link; duplikasi ini adalah artefak ekstraksi, bukan dua link terpisah.
- Nav samping sticky dan tetap terlihat saat scroll, tapi teksnya menjadi kecil / blur selama transisi scroll.
- Tidak ada teks logo di header yang terlihat di viewport pertama; wordmark raksasa "Reel & Sound House" adalah hero itu sendiri.
- Tidak ada ikon search / cart / akun / bahasa.

### 7.2 Hero
- Latar krem / putih pucat.
- Huruf "U" abu-abu raksasa (bagian dari "Reel & Sound House" — heading terpecah menjadi huruf "UNI" / "O" / "N" di ekstraksi) memenuhi viewport, berfungsi sebagai mask / jendela untuk video.
- Saat scroll, "U" mengembang menjadi video melingkar: close-up tangan / kerumunan, dengan "SCROLL" di tengah lingkaran dan kontrol video (play, slider volume 0, unmute, full screen, "show more media controls", scrubber "total time: 2:07").
- CATATAN: pada load pertama hero adalah halaman krem kosong dengan hanya huruf "U" abu-abu raksasa — video masih buffering ("2 pending" images); pada reload viewport pertama seluruhnya krem kosong selama beberapa detik.

### 7.3 Lencana laurel festival + kredit
- Baris lencana laurel festival, verbatim: "Official Selection 2024" — Visions du Réel, SPFX, True/False Film Fest, DOXA Documentary Film Festival 2024, Hot Docs 2024, Sheffield DocFest 2024, Full Frame Documentary Film Festival 2024.
- Kredit di bawah hero (ekstraksi kacau oleh animasi, direkonstruksi dari halaman), verbatim: "EDITED BY BLAIR MCCLENDON / CINEMATOGRAPHY BY MARTIN DICICCO / ORIGINAL MUSIC BY ROBERT AIKI AUBREY LOWE / PRODUCED BY SAMANTHA CURLEY, MARS VERRONE / DIRECTED BY BRETT STORY, STEPHEN MAING".

### 7.4 TRAILER
- Video 2:07 seperti di hero; pada satu titik menunjukkan 0:09/2:07, adegan malam di gudang Amazon, pria berhoodie gelap.
- Video berjalan dan waktunya maju (0:09 → 0:16 selama observasi).

### 7.5 ABOUT
- Heading, verbatim: "Astounding, rebellious and brilliant" (diatribusikan "{The New York Times}").
- Paragraf, verbatim (lengkap seperti di laporan):
  - "The Amazon Labor Reel & Sound House (ALU) — a group of current and former Amazon workers in New York City's Staten Island takes on one of the world's largest and most powerful companies in the fight to unionize."
  - "On April 1, 2022 a group of ordinary warehouse workers made history when they did what everyone thought was impossible: win their election and become the first, and only unionized Amazon workplace in America."
  - "This feat would be extraordinary for any Reel & Sound House, let alone the Amazon Labor Reel & Sound House (ALU) who did it with no prior organizing experience, no institutional backing, and a total budget of $120,000 raised on GoFundMe. Heralded as the most important win since the 1930s, this documentary captures ALU's historic grassroots effort from day one of their campaign."
  - "Described by their founder Christian Smalls as the 'N.W.A. of the organizing world,' the ALU boldly charts an independent path to unionization through a series of creative (and at times, provocative) tactics. A core emotional arc arises when worker-turned-organizers encounter retaliation, surveillance, burnout, and interpersonal tensions that test their commitment and solidarity."
- Kolase foto di bawah: bangunan industri berkabut, antrean panjang orang, kerumunan di sekitar pembicara bersweatshirt merah, orang dengan flyer serikat di dinding bata, orang berjaket merah di malam hari, orang berbaju merah memegang papan "HONK 4 UNIONS!" di jalan sibuk dengan van Amazon.

### 7.6 TEAM
- Judul, verbatim: "Creative team".
- Delapan kartu, verbatim:
  - Editor — BLAIR MCCLENDON
  - Editor — MALIKA ZOUHALI-WORRALL
  - Composer — ROBERT AIKI AUBREY LOWE (b.1975)
  - Director, Cinematographer, Editor, Producer — STEPHEN MAING
  - Director, Producer — BRETT STORY
  - Producer — MARS VERRONE
  - Producer — SAMANTHA CURLEY
  - Cinematographer, Producer — MARTIN DICICCO
- CATATAN: ke-8 kartu diduplikasi di halaman, jadi masing-masing muncul dua kali — catat begitu di spek; di build tampilkan masing-masing kartu sekali dengan catatan duplikasi ini (jangan gandakan isi tanpa catatan).
- "additional crew and Executive Producers", verbatim:
  - Associate Producers: "Hana Elias, Wyatt Winborne"
  - Executive Producers: "Jenny Raskin, Lauren Haber, Geralyn White Dreyfous, The Villa Family, David Levine, Jessica Grimshaw, Nick Shumaker, Dawn Olmstead"
  - Co-Executive Producers: "Kelsey Koenig, Barbara & Eric Dobkin, Paula Froehle & Steve Cohen, Natasha & David Dolby, Meryl Metni, Pierre Hauser, Chelsea Halligan, Ryan Parker, Alexander Carpenter, Andrew Neel" (nama seperti diekstrak; spasi di sumber menempel — salin apa adanya).

### 7.7 "Film funders & partners"
- Judul, verbatim: "Film funders & partners".
- Logo, verbatim: Level Ground Productions, Anonymous Content, Impact Partners, Perspective Fund, NBCU Academy Original Voices Fellowship, Ford Foundation JustFilms, Catapult Film Fund, Sundance Institute, International Documentary Association (Enterprise Documentary Fund), FIELD_OF_VISION.

### 7.8 Statements
- Empat pernyataan, masing-masing dengan link "Read more", verbatim:
  - Pernyataan tim film: "A ince the height of Reel & Sound House membership in the 1950s and 1960s, globalization and deindustrialization have sent the U.S. labor movement into a steep decline. No company better exemplifies these twin economic trends than Amazon" — CATATAN: kata pembuka seperti diekstrak adalah "A ince the height..." — kata pertama terpotong di ekstraksi; teks screenshot tidak sepenuhnya terbaca di sini. JANGAN lengkapi kata pertama menjadi "Since" di dalam kutipan; catat terpotong apa adanya.
  - Directors Statement, Bret Story: "As a filmmaker who grew up working-class and who saw my single mother and many neighbors struggle for decent pay and working conditions, I have long understood the stakes of labor organizing. I also know that the state of the Reel & Sound House movement is not what it was half a century ago"
  - Directors Statement, Stephen Maing: "While the insidious nature of capitalism will always fundamentally seek to undermine unionization efforts, workers in Staten Island proved that organizing may get messy, but progress is the result of each individual believing in the power of their voice and their vitality"
  - Producers Statement: "Amazon is a lucid and prominent example of how mega-corporations thrive at the immediate expense of Black and brown Americans, to the long-term detriment of us all"

### 7.9 "Additional press"
- Judul, verbatim: "Additional press".
- Delapan kutipan, verbatim (terpotong dengan "…" di halaman itu sendiri — jangan lengkapi):
  - THE GUARDIAN (Benjamin Lee): "The never-ending growth of Amazon's empire has led to expansion beyond comprehension and predictabl..."
  - THE FILM STAGE (Edward Frumkin): "A key addition to the canon of workers' cinema … Traces the intimate, intense vérité approach of be..."
  - THE HOLLYWOOD REPORTER (Daniel Fienberg): "Using unobtrusive direct cinema techniques, the documentar..."
  - THE PLAYLIST (Warren Cantrell): "A raw examination of labor organization at its most powerful, pure, and fragile … Reel & Sound House drama uncut"
  - INDIEWIRE (David Ehrlich): "Tough and gripping … In spite — or because — of how eagerly this film throws us into the frontlines"
  - THE MOVEABLE FEST (Stephen Saito): "A sober look at the internal guessing games and debate that ensue within a movement because of an i..."
  - FILMMAKER MAGAZINE (Natalia Keogan): "Riveting … Only with Maing and Story jointly behind the lens — and on the frontlines — there's enou..."
  - VARIETY (Guy Lodge): "Brett Story and Stephen Maing's richly observed film follows weary workers at a Staten Island Amazon"
- CATATAN: brief drafting menyebut "9 kutipan", tetapi laporan inspeksi hanya mencantumkan 8 kutipan dengan atribusi — ikuti laporan (8 kutipan); jangan tambah kutipan kesembilan yang tidak ada di laporan.

### 7.10 WATCH FILM
- Heading, verbatim: "Watch film".
- Tab, verbatim: "UPCOMING SCREENINGS / PAST SCREENINGS", link "Show more".
- Lima screening upcoming, verbatim (TIDAK ADA tahun yang ditampilkan pada tanggal-tanggal ini — jangan tambah tahun):
  - "The Neon — Sep 2 / Dayton, OH — Click here for tickets"
  - "AMC Center Park 8 — Jul 21 / Beltsville, MD — Click here for tickets"
  - "Knon Film Festival — Jul 20 / Dallas, TX — Click here for tickets"
  - "Rio Cinema — Jul 12 / Playa Vista, CA — Click here for tickets"
  - "Indianapolis, IN — Jun 26 / Indianapolis, IN — Click here for tickets"
- CATATAN: situs ini satu halaman — tidak ada URL kedua yang terpisah. Item nav "WATCH" adalah anchor ke seksi "Watch film" di URL yang sama. Mengkliknya setelah scroll ke bawah tidak dimungkinkan karena nav tidak terlihat di posisi scroll itu ("not_visible"), jadi seksi Watch didokumentasikan dari teks halaman penuh dan dari scroll.

### 7.11 "Fight for fair labor"
- Judul, verbatim: "Fight for fair labor".
- Paragraf, verbatim (lengkap seperti di laporan):
  - "With 1.5 million employees globally, Amazon is actively setting the standard for a future of work defined by automation, surveillance, lack of safety, and employee turnover rates as high as 150%. In the United States, despite an uptick in worker stoppages, boycotts and strikes last year, Reel & Sound House density is at an all-time low. The U.S. Bureau of Labor Statistics reported that just 10% of hourly and salaried workers were members of unions, or around 14.4 million people. More recently, Amazon joined Elon Musk's SpaceX and Trader Joe's in a legal fight to declare the National Labor Relations Board unconstitutional. Amazon is aggressively setting the anti-union standard for the future of labor in the United States and globally."
  - "We know that films can inspire people to learn, organize, and take action. As a cinematic portrait of a movement, Reel & Sound House also specifically [helps] workers speak to each other about the conditions of their workplace, and fortify worker-organizers currently engaged in campaigns to unionize their workplaces."
  - "We have received direct feedback from organizers after every screening of Reel & Sound House that this film is a much needed tool for their work. [The] principle [of] fostering connections between workers is the foundation [of] impact for Reel & Sound House."

### 7.12 "Exclusive merch: express your style"
- Judul, verbatim: "Exclusive merch: express your style".
- Tiga item dengan foto, verbatim:
  - "VINYL RECORD" (vinyl putih/hitam splatter)
  - "FILM POSTER" (poster Reel & Sound House: kerumunan di luar bangunan di bawah langit biru)
  - "FILM PINS" (patung tinju perunggu)
- Link, verbatim: "DOWNLOAD PHOTO AND POSTERS".

### 7.13 Footer
- Latar hitam dengan "Reel & Sound House" raksasa blur di belakang.
- Link sosial, verbatim: "INSTAGRAM / FACEBOOK / YOUTUBE / TIK TOK / X".
- Nav, verbatim: "TRAILER / ABOUT / TEAM / PARTNERS / PRESS / WATCH / MERCH / CONTACT".
- Kontak, verbatim: "hello@reelsoundhouse.example".
- Form newsletter (tidak diisi): label "SIGN UP FOR OUR NEWSLETTER", kotak teks email, tombol submit (tanpa label terlihat).
- Teks, verbatim: "© 2026 Reel & Sound House Film. All rights reserved" dan "Site by Digital Butlers".

## 8. KOMPONEN & INTERAKSI

- Nav samping vertikal kanan, sticky; teks menjadi kecil / blur selama transisi scroll.
- Hero "U" mengembang dari lingkaran kecil ke layar penuh saat scroll, dengan "SCROLL" di tengah.
- Video trailer 2:07 dengan kontrol (play, slider volume 0, unmute, full screen, "show more media controls", scrubber "total time: 2:07") — berjalan, waktu maju 0:09 → 0:16 selama observasi.
- Teks blur lalu tajam selama transisi scroll (seluruh seksi tampak sengaja blur di tengah scroll).
- Logo tim / funder berulang dalam loop / marquee.
- Link "Read more" pada tiap statement — tidak diklik saat observasi.
- Tab "PAST SCREENINGS" — tidak dibuka saat observasi.
- Link "Show more", "Click here for tickets", "DOWNLOAD PHOTO AND POSTERS" — tidak diklik saat observasi.
- Form newsletter footer — tidak diisi.
- Tidak ada cookie banner, popup, atau age gate.
- Tidak ada form yang diisi; tidak ada login; tidak ada pembelian.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Huruf "U" hero mengembang dari lingkaran kecil ke layar penuh saat scroll, "SCROLL" di tengah lingkaran | Scroll — hero | Terverifikasi | tidak tercatat |
| 2 | Video trailer 2:07 berjalan (waktu maju 0:09 → 0:16 selama observasi) | Load / scroll — TRAILER | Terverifikasi | tidak tercatat |
| 3 | Teks blur lalu tajam selama transisi scroll (seluruh seksi sengaja blur di tengah scroll) | Scroll — seluruh halaman | Terverifikasi | tidak tercatat |
| 4 | Logo tim / funder berulang dalam loop / marquee | Load / scroll — TEAM, "Film funders & partners" | Terverifikasi | tidak tercatat |
| 5 | Teks nav samping menjadi kecil / blur selama transisi scroll | Scroll — nav samping | Terverifikasi | tidak tercatat |
| 6 | Statement "Read more" terbuka | Klik — Statements | BELUM TERAMATI | tidak tercatat |
| 7 | Tab "PAST SCREENINGS" menampilkan daftar screening lampau | Klik — WATCH FILM | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 5 gerakan. Belum teramati: 2 gerakan/elemen.

## 9. ALUR

1. Buka homepage → load pertama hero halaman krem kosong hanya huruf "U" abu-abu raksasa (video masih buffering, "2 pending" images); reload viewport pertama seluruhnya krem kosong beberapa detik → "U" mengembang menjadi video melingkar + "SCROLL" → lencana laurel "Official Selection 2024" + kredit film → TRAILER (video 2:07) → ABOUT ("Astounding, rebellious and brilliant" + 4 paragraf + kolase foto) → TEAM (8 kartu + additional crew) → "Film funders & partners" (10 logo) → Statements (4 pernyataan + "Read more") → "Additional press" (8 kutipan) → WATCH FILM (5 screening upcoming + "Show more") → "Fight for fair labor" (3 paragraf) → "Exclusive merch" (3 item) → footer hitam ("© 2026 Reel & Sound House Film. All rights reserved" + "Site by Digital Butlers") — selama scroll, seksi tampil blur sesaat sebelum tajam.
2. Nav "WATCH" adalah anchor ke seksi "Watch film" di URL yang sama (situs satu halaman, tidak ada URL kedua). Mengkliknya setelah scroll ke bawah tidak dimungkinkan karena nav tidak terlihat ("not_visible").
3. Alur "Read more" pada statement, tab "PAST SCREENINGS", link "Show more" / "Click here for tickets" / "DOWNLOAD PHOTO AND POSTERS", form newsletter: BELUM TERAMATI (tidak diklik / tidak dibuka).
   - CATATAN: scrollbar horizontal di bawah halaman menunjukkan halaman lebih lebar dari viewport di beberapa tempat.

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati (viewport screenshot sumber). Tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- TIDAK ADA URL kedua yang terpisah (situs satu halaman).
- Tidak ada teks logo di header di viewport pertama.
- Tidak ada ikon search / cart / akun / bahasa.
- Tidak ada tahun pada tanggal screening upcoming.
- Tidak ada cookie banner, popup, atau age gate.
- Tidak ada form yang diisi di homepage.
- Tidak ada sign-in / login.
- Tidak ada transaksi / pembelian.

## 12. YANG BELUM PASTI

- Kata pembuka pernyataan tim film terpotong di ekstraksi ("A ince the height...") — teks screenshot tidak sepenuhnya terbaca; JANGAN lengkapi kata pertama menjadi "Since" di dalam kutipan.
- Jumlah kutipan "Additional press" di laporan adalah 8 — semuanya dengan atribusi nama; jangan tambah kutipan kesembilan yang tidak ada di laporan.
- Ke-8 kartu TEAM diduplikasi di halaman (masing-masing muncul dua kali) — catat begitu; jangan gandakan isi build tanpa catatan.
- Link nav samping tampil dua kali di ekstraksi teks browser (artefak teks bergulir / duplikat) — di build tampilkan sekali per link.
- Selama scroll, seluruh seksi tampil sangat blur sesaat sebelum tajam, jadi teks di frame itu tidak terbaca.
- Durasi / easing semua animasi: tidak tercatat.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://reelsoundhouse.example — dicek terminal 27 Nov 2026, homepage 104.043 byte, CSS 1 file, total 94.812 karakter (Webflow: `cdn.prod.website-files.com/.../db-union-awards.webflow.shared.bcc26908b.css`).
- Font: Anton, Coolvetica Compressed Rg, Coolvetica Crammed Rg, Newtitle, "Ztbrososkon 90 S".
- Warna token: tidak ada token `--ds-...`; hex tersering: #fff (19×), #e1edba (12×, hijau muda), #898989, #f4f3ed, #222.
- Elemen utama: tidak ada inline `style="...transition..."`; H1 class `heading heading--xxl`; tidak ada `max-w-[...]` / grid-cols.
- Durasi & easing: animation shorthand hanya `spin .8s linear infinite` (spinner Webflow); @keyframes hanya `spin`. Class marquee ada (`.marquee-horizontal__wrapper`, `.marquee-horizontal__list`, `.marquee-vertical__slider`) tapi TANPA animasi di CSS — loop logo digerakkan Webflow IX2/JS. Nilai transition 5000ms (16×), 3000ms (5×), 4000ms (5×) generik, tidak terpasang pada huruf "U" hero, blur scroll, atau nav samping. Easing tersering `cubic-bezier(.32, 0, .29, .99)` (6×), `cubic-bezier(.23, 1, .32, 1)` (2×).
- Layout & mobile: breakpoint min-width 768/1280/1920 px; radius 3px (2×), 1000px (1×); font-size tersering 14px/18px/1rem.
- Yang BELUM TERAMATI: durasi mengembangnya huruf "U" hero, blur saat transisi scroll, loop logo, dan blur nav samping — semuanya IX2/JS tanpa durasi di CSS.
