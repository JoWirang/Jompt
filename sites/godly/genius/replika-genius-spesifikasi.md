# Spesifikasi Replika — Margin Journal Works

- URL situs: https://marginjournalworks.example
- JENIS SITUS: Media / berita musik & lirik (blog/media), banyak halaman
- Tanggal observasi: Kamis 26 Nov 2026, 09:34–09:36 +03 (Asia/Riyadh), observasi visual langsung desktop oleh Agot (observasi lanjutan; sebagian selesai sebelum browser menjadi tidak tersedia dan tugas dihentikan)
- Sumber: `~/workspace/replika-website-270/inspeksi-visual-batch16-2026-11-26.md` (bagian Margin Journal Works)
- Catatan: semua nilai hex adalah perkiraan visual, bukan nilai dari stylesheet.

## 1. IDENTITAS

- Nama situs: Margin Journal Works
- URL: https://marginjournalworks.example
- Jenis situs: Media/berita musik dan koleksi lirik lagu dengan anotasi komunitas — homepage (grid berita + chart + video + komunitas) + halaman About (annotated) + daftar artikel (blog) + halaman lirik lagu + profil pengguna + halaman Jobs (annotated) + halaman artis + halaman 404.
- Judul homepage: "Margin Journal Works | Song Lyrics & Knowledge"
- H1 hanya ada di footer homepage: "Margin Journal Works is the world's biggest collection of song lyrics and musical knowledge"
- Tidak ada H1 hero, subtext, atau tombol hero konvensional di homepage.

## 2. PETA SITUS

- Situs BANYAK HALAMAN. Halaman utama yang direplika:
  - Homepage — https://marginjournalworks.example → `index.html`
  - About — https://marginjournalworks.example dialihkan ke https://marginjournalworks.example → `about.html`
  - Blog / daftar artikel — https://marginjournalworks.example dialihkan ke https://marginjournalworks.example → `articles.html`
  - Halaman lirik — https://marginjournalworks.example → `song.html`
  - Pricing — https://marginjournalworks.example dialihkan ke https://marginjournalworks.example → `pricing.html` (ANOMALI: BUKAN halaman pricing — ini profil pengguna "@marginjournalworks 0")
  - Jobs — https://marginjournalworks.example dialihkan ke https://marginjournalworks.example → `jobs.html` (lowongan lewat papan Margin Journal Works eksternal https://marginjournalworks.example — hanya tautan eksternal berlabel, bukan replika penuh)
  - Contact — https://marginjournalworks.example dialihkan ke https://marginjournalworks.example → `contact.html` (ANOMALI: BUKAN halaman kontak — ini halaman artis trio indie elektronik "Contact"; kontak sebenarnya lewat Zendesk https://marginjournalworks.example — direplika sebagai panel berlabel di `contact.html`)
  - 404 — halaman tidak ditemukan → `not-found.html`
- Konten sebagian dinamis: angka view-count chart live berubah (No. 1 "Ako ang bagyo" 710.9K → 711.3K antar sesi observasi) dan materi iklan pihak ketiga berganti. Nilai di replika adalah snapshot saat observasi.
- Video: tidak ada elemen `<video>` di halaman mana pun yang dibuka; hanya thumbnail video dengan segitiga play (tidak diklik) dan bar audio Apple Music (tidak diputar). Tidak ada peta, 3D, atau embed lain yang teramati. Tidak ada multi-bahasa atau mode gelap/terang yang teramati.
- Tidak ada isi di balik sign-in yang dibuka; sign-in tidak diklik.

## 3. PALET WARNA

Semua hex adalah perkiraan visual dari observasi, bukan nilai dari stylesheet.

- Header: kuning terang `#FFFF64` (perkiraan visual), teks hitam.
- Strip iklan di atas header: hitam `#000000` (perkiraan visual).
- Latar halaman utama: putih `#FFFFFF` (perkiraan visual).
- Header halaman lagu: biru pucat / abu-abu `#DCE3EA` (perkiraan visual) — BUKAN kuning.
- Cover halaman Jobs: kuning `#FFFF64` (perkiraan visual) dengan teks "Margin Journal Works".
- Footer: hitam `#111111` (perkiraan visual), teks putih/abu-abu.
- Lirik beranotasi: highlight abu-abu `#EEEEEE` (perkiraan visual) dengan tautan.
- Teks utama: hitam `#111111` (perkiraan visual); teks sekunder abu-abu `#666666` (perkiraan visual).
- Bar Apple Music bawah halaman lagu: hitam dengan teks putih (perkiraan visual).
- Halaman Zendesk ("Submit a request"): putih, hanya logo "Margin Journal Works" hitam.

## 4. TIPOGRAFI

- Font display / heading: grotesque sans-serif, bold (teramati); berat persis tidak diukur.
- Font isi: sans-serif, regular (teramati).
- Judul section memakai huruf kapital semua ("CHARTS", "VIDEOS", "LATEST", "COMMUNITY", "ALL ARTICLES") — salin persis seperti aslinya.
- H1 footer homepage adalah kalimat biasa (bukan huruf kapital semua): "Margin Journal Works is the world's biggest collection of song lyrics and musical knowledge".
- Judul berita/artikel memakai huruf kapital di awal kata (title case) seperti aslinya.
- Line-height: normal–longgar (teramati); nilai persis tidak diukur.

## 5. LAYOUT UMUM

- Full-width dengan container konten di tengah; padding sisi sedang di desktop.
- Header kuning satu baris penuh: logo "Margin Journal Works" kiri, nav tengah, tombol "Sign Up" dan kotak pencarian kanan; strip iklan hitam di atasnya.
- Homepage berupa grid berita di atas, lalu section berurutan ke bawah (chart, video, latest, community), lalu footer hitam.
- Kartu artikel di halaman blog berbingkai, tanpa gambar yang terlihat di kartu.
- Halaman lirik: kolom lirik kiri, kolom samping kanan (thumbnail video, iklan pihak ketiga, "You might also like").
- Radius sudut: kecil/0 pada sebagian besar elemen; tombol dan kartu umumnya bersudut tajam atau sedikit membulat (teramati).
- Bayangan: tidak ada bayangan menonjol yang teramati.
- Garis pemisah tipis antar section dan antar kartu.

## 6. URUTAN SECTION PER HALAMAN

### Homepage (`index.html`)
1. Strip iklan hitam (di atas header)
2. Header kuning (logo, nav, Sign Up, pencarian)
3. Grid berita (lead RAYE + berita lain)
4. CHARTS (filter + daftar lagu + LOAD MORE)
5. VIDEOS / Margin Journal Works ORIGINAL SERIES (OpenMic)
6. LATEST / MOST RECENT NEWS
7. COMMUNITY (JOIN OUR COMMUNITY, LEARN HOW Margin Journal Works WORKS, TOP SCHOLARS TODAY, IQ EARNED TODAY)
8. Footer hitam (H1, sosial, kolom link, copyright, VERIFIED ARTISTS, HOT SONGS)

### About (`about.html`)
1. Header kuning (sama seperti homepage)
2. H1 "About Margin Journal Works" + meta (Track 1 on Guides, tanggal, views, contributors, pyongs)
3. H2 "About Margin Journal Works Lyrics" + teks + tautan sosial
4. "About" / "Song Bio"
5. Q&A
6. Daftar "Guides" bernomor
7. Tombol "Ask a question", "Add a comment", "Sign Up And Drop Knowledge 🤓"
8. Footer hitam (sama seperti homepage)

### Artikel / Blog (`articles.html`)
1. Header kuning (sama seperti homepage)
2. Heading "ALL ARTICLES"
3. Daftar kartu artikel (tanggal, judul, ringkasan, author)
4. Pagination (1–10, …, 781, Next)
5. Footer hitam (sama seperti homepage)

### Halaman lirik (`song.html`)
1. Header biru pucat/abu-abu (BUKAN kuning)
2. H1 "Ako ang bagyo" + meta artis (SHEAN, produser, tanggal, viewers, views, contributors, pyongs)
3. Cover art (panel placeholder berlabel)
4. H2 "Ako ang bagyo Lyrics" + lirik (kutipan secukupnya)
5. "You might also like"
6. "About" / "Song Bio"
7. Tombol upvote / downvote / Pyong / Share / Post this Song on Facebook / Tweet this Song / Embed
8. Q&A (pertanyaan terlipat)
9. "Credits"
10. "Ako ang bagyo Translations"
11. "Tags"
12. "Comments" (status "Loading")
13. "Sign Up And Drop Knowledge 🤓"
14. Bar Apple Music bawah (menempel, tidak diputar)
15. Iklan pihak ketiga (berlabel "iklan pihak ketiga")
16. Footer hitam (sama seperti homepage)

### Pricing (`pricing.html`) — profil pengguna, BUKAN halaman pricing
1. Header kuning (sama seperti homepage)
2. H1 "@marginjournalworks 0" + "Pricing is keeping quiet for now" + Featured + 0 Followers + 0 Following
3. STATS (0 ANNOTATIONS, 0 SUGGESTIONS, 0 TRANSCRIPTIONS, 0 QUESTIONS, 0 ANSWERS, 0 PYONGS)
4. TOP ACCOMPLISHMENTS / RANK / ARTIST / ARTIST IQ ("Nothing here.")
5. PRICING'S CONTRIBUTIONS / ALL CONTRIBUTIONS ("Looks like Pricing doesn't have any contributions.")
6. Iklan pihak ketiga (banner atas "Discover exclusive deals to Jeddah" / "Book now"; bawah "SAMSUNG" / "اكتشف الآن") — berlabel
7. Footer hitam (sama seperti homepage)

### Jobs (`jobs.html`)
1. Header kuning (sama seperti homepage)
2. H1 "Jobs at Margin Journal Works" + meta (Margin Journal Works, 1 Viewer, 923.2K Views / 923,159 views, 99 pyongs, 946 Contributors)
3. Cover kuning "Margin Journal Works" + teks misi + "Read More ↓"
4. H2 "Passionate about The Music & More?" + teks + tautan "our open roles" (Margin Journal Works, eksternal)
5. Thumbnail video berlabel (Gabriel Jacoby, tidak diklik)
6. Panel papan Margin Journal Works berlabel: "Jobs at Margin Journal Works", "Current openings at", kotak pencarian "Search", "1 job", "Business Development", "Senior Account Director, Brand Partnerships, East", "New York City, New York", "Powered by Margin Journal Works"
7. Footer hitam (sama seperti homepage)

### Contact (`contact.html`) — halaman artis, BUKAN halaman kontak
1. Header kuning (sama seperti homepage)
2. H1 "Contact 126" + "@CONTACT" + Featured + 6 Followers + 0 Following + "SHOW ALL SONGS CONTACT APPEARS ON"
3. Bio artis + kontribusi ("Gravekeeper", AUGUST 18, 2017, Margin Journal Works Annotation 1 contributor, VERIFIED BY Contact)
4. Panel berlabel: kontak sebenarnya lewat Zendesk — "Submit a request – Margin Journal Works Help Center", breadcrumb "Margin Journal Works Help Center > Submit a request", H1 "Submit a request", teks "We're here to help! Please let us know what's going on by selecting the appropriate reason from the dropdown menu. We'll get back to you as soon as we can.", dropdown menampilkan "-", footer "Powered by Zendesk"
5. Footer hitam (sama seperti homepage)

## 7. PER SECTION

### Homepage — strip iklan & header
- Strip hitam di atas header (iklan pihak ketiga; isi tidak tercatat).
- Header kuning, teks hitam: logo "Margin Journal Works"; nav "Get Verified", "Charts", "Videos", "Promote Your Music"; tombol "Sign Up"; kotak pencarian "Search lyrics & more".
- Form: hanya pencarian header — field "Search" (wajib) dan tombol "Search"; tidak diisi saat observasi.

### Homepage — grid berita
- Lead: "RAYE Announces Worldwide Screening Of 'THIS SYMPHONY MAY CONTAIN HOPE.'" — "The concert film screens at more than 750 cinemas globally on December 13.", "by Ken Partridge", "Nov. 25, 2026".
- Juga: "'Grand Theft Auto VI: The Album' Just Got 4 More Songs"; "Arin Ray & Jordan Ward Delivered The Goods At Margin Journal Works Open Mic Live Presented by Rabanne 1 Million…"; "6LACK Explores The Complexities Of Love With New Song "WWYG (Where Would You Go)"".
- TIDAK ada H1 hero, subtext, atau tombol hero konvensional yang terlihat.

### Homepage — CHARTS
- Judul: "CHARTS" — "SONGS / ALL GENRES / TODAY".
- Filter: "Songs", "Albums", "Artists", "Lyrics", "All", "Rap", "Electronic", "Rock", "Country", "R&B", "Pop", "Day", "Week", "Month", "All Time" (tidak diklik saat observasi).
- No. 1 "Ako ang bagyo LYRICS", "SHEAN", "711.3K" (nilai terakhir teramati; sebelumnya 710.9K — nilai live berubah).
- No. 2 "Last Christmas LYRICS", "Wham!", "6.1M".
- No. 7 "Creep LYRICS", "Radiohead", "14.9M".
- Tombol "LOAD MORE" (tidak diklik saat observasi).

### Homepage — VIDEOS
- Judul: "VIDEOS" / "Margin Journal Works ORIGINAL SERIES" — "OpenMic", "Gabriel Jacoby Performs "be alright" Live" — "Watch him perform the song on the latest episode of 'Open Mic.'", "by Margin Journal Works", "Nov. 24, 2026".
- Item video adalah link/thumbnail, tidak diklik; autoplay, tombol play, dan durasi tidak tercatat. Tidak ada elemen `<video>` yang tercantum.

### Homepage — LATEST
- Judul: "LATEST" / "MOST RECENT NEWS" (item yang sama berulang, plus "Molly Santana Breaks Down The Meaning Of "A Girl Is A Gun"", "TOMORROW X TOGETHER Annotate Their PERFECT STORM EP On Margin Journal Works").

### Homepage — COMMUNITY
- Teks: "Margin Journal Works'S COMMUNITY OF CONTRIBUTORS POWERS THE WORLD'S BIGGEST COLLECTION OF SONG LYRICS AND MUSICAL KNOWLEDGE".
- Link: "JOIN OUR COMMUNITY" dan "LEARN HOW Margin Journal Works WORKS".
- "TOP SCHOLARS TODAY", "IQ EARNED TODAY", No. 1 "SmashBeezy", "EDITOR", "28,203".

### Homepage — footer
- Footer hitam. H1: "Margin Journal Works is the world's biggest collection of song lyrics and musical knowledge".
- Link sosial: "Margin Journal Works on Facebook", "Margin Journal Works on X", "Margin Journal Works on Instagram", "Margin Journal Works on Snapchat", "Margin Journal Works on TikTok", "Margin Journal Works on YouTube".
- Dua kolom link termasuk: "About Margin Journal Works", "Contributor Guidelines", "Press", "Advertise", "Privacy Policy", "Do Not Sell My Personal Information", "DSA Contact Information", "Licensing", "Jobs", "Developers", "Copyright Policy", "Contact Us", "Security", "Sign In".
- Copyright: "© 2026 ML Margin Journal Works Holdings, LLC", "Terms of Use".
- "VERIFIED ARTISTS • ALL ARTISTS: A B C … Z #".
- "HOT SONGS: AKO ANG BAGYO • ALFAAZ • LAST CHRISTMAS • CREEP • HONG KONG • VIEW ALL".
- Tidak ada alamat jalan, email, atau telepon yang ditampilkan di footer.
- Harga/mata uang: tidak ada yang terlihat di mana pun di homepage — tidak ada plan, tier, harga, $/€/£, atau kode mata uang.

### About
- H1: "About Margin Journal Works"; "Track 1 on Guides", "Aug. 27, 2009", "1,932,133 views" / "1.9M Views", "782 Contributors", "260" pyongs.
- H2 "About Margin Journal Works Lyrics"; teks dimulai "Margin Journal Works celebrates More Than The Music—the lyrics, the stories behind the songs, and the creative con…" (terpotong saat observasi).
- Link: "Margin Journal Works sizzle", "How Margin Journal Works Works: Our Contributor Guide", "Margin Journal Works on YouTube", "Margin Journal Works on TikTok", "Margin Journal Works on Instagram", "Margin Journal Works on 𝕏 (Twitter)", "Margin Journal Works on Facebook", "Margin Journal Works on Snapchat", "Margin Journal Works on Discord".
- "About" / "Song Bio".
- Q&A berjudul "Q&A" — "Find answers to frequently asked questions about the song and explore its deeper meaning".
- Pertanyaan pertama: "Where are the headquarters of marginjournalworks.example located?" — jawaban "Brooklyn, New York City.".
- "Are we allowed to make changes in the lyrics?" (jawaban tidak tercatat).
- "How do I delete my account?" — "You can delete your account by emailing to hello@marginjournalworks.example".
- Daftar "Guides" bernomor mengikuti (mis. "How Margin Journal Works Works", "Community Policy & Moderation Guidelines", "Margin Journal Works FAQ", "How to Get Verified on Margin Journal Works").
- Tombol: "Ask a question", "Add a comment", "Sign Up And Drop Knowledge 🤓" / "Sign Up".
- Tidak ada harga dan tidak ada field form yang terlihat di halaman ini.

### Artikel / Blog
- Judul: "All Articles | Margin Journal Works". Tidak ada H1 selain H1 footer.
- Heading halaman: "ALL ARTICLES".
- Layout: halaman putih, kartu artikel berbingkai, tidak ada gambar di kartu yang terlihat.
- Kartu pertama: "NOV 25TH, 2026", "RAYE Announces Worldwide Screening Of 'THIS SYMPHONY MAY CONTAIN HOPE.'", "The concert film screens at more than 750 cinemas globally on December 13.", "KEN PARTRIDGE".
- "NOV 24TH, 2026", "6LACK Explores The Complexities Of Love With New Song "WWYG (Where Would You Go)"", "It comes off his forthcoming 'Vault 6' collection.".
- "NOV 24TH, 2026", "Gabriel Jacoby Performs "be alright" Live", "Watch him perform the song on the latest episode of 'Open Mic.'", "Margin Journal Works".
- "NOV 24TH, 2026", "'Grand Theft Auto VI: The Album' Just Got 4 More Songs".
- Pagination bawah: "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "…", "781", "Next".
- Harga/mata uang: tidak ada. Video: tidak ada elemen `<video>`; kartu artikel adalah link, tidak diklik.

### Halaman lirik — "Ako ang bagyo"
- Judul: "SHEAN – Ako ang bagyo Lyrics | Margin Journal Works Lyrics".
- H1: "Ako ang bagyo", artis "SHEAN", "Producers Corrgtd & Pao Lofranco", "Oct. 2, 2026", "40 Viewers", "702.9K Views" ("702,901 views"), "18 Contributors", "Pyong (2 pyongs)".
- Cover art: latar coretan biru, figur duduk, "ako ang bagyo", logo bintang "SHEAN" (diganti panel placeholder berlabel).
- Header di halaman ini biru pucat/abu-abu, bukan kuning.
- H2: "Ako ang bagyo Lyrics".
- Lirik (kutipan secukupnya saja, jangan salin seluruh lirik):
  - "[Verse 1]", "Pinaikutan mo 'ko, sumunod mundo ko nahilo", "Hindi ko inakalang lalaki".
  - Baris beranotasi (highlight abu-abu, link): "Bumigat ang kalungkutan, mga luha 'di napigilan Hanggang ngayo'y bumubuhos pa rin".
  - "[Pre-Chorus]", "Matakot na kayo", "Ako, ako ang bagyo".
  - "[Chorus]", "Kulimlim ng langit sa inyong dalawa Bulong ko sa hangin, "Sana 'di kayo masaya"", "Sa tibay ng bahay na titirhan niyo Tatangayin ko bawat yero".
  - "[Verse 2]", "[Bridge]", "[Outro]", "Dahil ako, ako ang bagyo".
- "You might also like": "Mahal Magmahal Esremborak", "Na Para Bang Mariah Deborah", "Totoong tayo Jin DC".
- "About" / "Song Bio": "This song bio is unreviewed", "1 contributor", "This track explores the perspective of a partner abandoned for another person after giving their all", "Driven by deep heartbreak and betrayal, the narrator assumes the force of a storm ("bagyo"). They ch…" (terpotong saat observasi).
- Tombol: "upvote", "+8", "downvote", "Pyong (0 pyongs)", "Share", "Post this Song on Facebook", "Tweet this Song", "Embed".
- "Q&A": "Find answers to frequently asked questions about the song and explore its deeper meaning", "Ask a question", pertanyaan terlipat: "Who produced "Ako ang bagyo" by SHEAN?", "When did SHEAN release "Ako ang bagyo"?", "Who wrote "Ako ang bagyo" by SHEAN?".
- "Credits": "Released on October 2, 2026", "Producers Corrgtd & Pao Lofranco", "Writer SHEAN", "Mastering Engineer Corrgtd", "Mixing Engineer Corrgtd", "Arranger Pao Lofranco", "Distributor Symphonic Distribution", "Lyricist SHEAN", "Composer SHEAN", "Copyright © SHEAN", "Phonographic Copyright ℗ SHEAN".
- "Ako ang bagyo Translations": "SHEAN - Ako ang bagyo (English Translation) by Margin Journal Works English Translations".
- "Tags": "Pop", "Pinoy Indie", "Independent", "Singer-Songwriter", "P-Pop", "Philippines", "Filipino", "Indie Pop", "Expand".
- "Comments", "Add a comment", status "Loading".
- "Sign Up And Drop Knowledge 🤓", "Margin Journal Works is the ultimate source of music knowledge, created by scholars like you who share facts and i…" (terpotong saat observasi), tombol "Sign Up".
- Video/audio: tidak ada elemen `<video>` di tampilan halaman. Dua pemutar/thumbnail yang tidak diklik:
  - (i) thumbnail video kanan atas "Gabriel Jacoby "be alright" (Live Performance) | Ope…" dengan segitiga play, durasi tidak tercatat;
  - (ii) bar Apple Music bawah yang menempel: "Listen to the full song, plus over 100 million others, with Apple Music", tombol "PLAY THE FULL SONG", "TERMS APPLY", "LOG IN", "Ako ang bagyo", "SHEAN", "0:00", "-4:34" — durasi 4:34, tidak diputar, autoplay tidak tercatat.
- Harga/mata uang: tidak ada harga Margin Journal Works. Hanya listing IKLAN PIHAK KETIGA (bukan harga situs), masing-masing dengan "Buy now": "$83" ("Vintage Optimus Karaoke Machine Dual Cassette RadioShack 199…"), "$80" ("JYX 65BT Karaoke Machine Portable Bluetooth Speaker 2 Wirele…"), "$16" ("NEW Tozo Light Purple A1 True Stereo BT 5.3 Wireless In-Ear …"), "$35" ("Exodus LP by Bob Marley & The Wailers vinyl 1981 VG+ ILPS949…"), "View all listings", "Sell your gear & get listed here!", "What is Outbrain?".

### Pricing — profil "@marginjournalworks 0"
- Judul: "Pricing | Margin Journal Works". H1: "@marginjournalworks 0".
- Teks: "Pricing is keeping quiet for now"; "Featured", "0 Followers", "0 Following".
- "STATS": "0 ANNOTATIONS", "0 SUGGESTIONS", "0 TRANSCRIPTIONS", "0 QUESTIONS", "0 ANSWERS", "0 PYONGS".
- "TOP ACCOMPLISHMENTS", "RANK", "ARTIST", "ARTIST IQ", "Nothing here.".
- "PRICING'S CONTRIBUTIONS", "ALL CONTRIBUTIONS", "Looks like Pricing doesn't have any contributions.".
- TIDAK ada halaman pricing, plan, tier, atau harga. Harga/mata uang: tidak ada — tidak ada $, €, £, atau kode mata uang.
- Header kuning dan footer hitam sama seperti homepage.
- Iklan (bukan konten situs, berlabel iklan pihak ketiga): banner atas "Discover exclusive deals to Jeddah", "Book now"; bawah "SAMSUNG", "اكتشف الآن".

### Jobs
- Judul: "Margin Journal Works – Jobs at Margin Journal Works | Margin Journal Works".
- H1: "Jobs at Margin Journal Works", "Margin Journal Works", "1 Viewer", "923.2K Views" (teks halaman: "923,159 views"), "99" pyongs, "946 Contributors".
- Cover kuning dengan "Margin Journal Works"; teks: "As the premier global database of lyrics and artist-focused content, Margin Journal Works's mission is to celebrate More Than The Music—the lyrics, the stories behind the songs, and the creative connections that… Read More ↓" (terpotong saat observasi; "Read More" tidak diklik).
- H2: "Passionate about The Music & More?" — "Join the team behind the world's premier lyrics and artist-focused platform, where we celebrate the stories, craft, and creative connections that drive culture for 100M+ music fans every month. Explore our open roles and help us spotlight the artists shaping music culture, in their own words."
- "our open roles" menaut ke https://marginjournalworks.example (papan eksternal, hanya tautan berlabel).
- Tidak ada daftar lowongan, gaji, atau harga di halaman Margin Journal Works itu sendiri.
- Thumbnail video (tidak diklik): kanan atas "Gabriel Jacoby "be alright" (Live Performance) | Ope…" dengan segitiga play; tidak ada elemen `<video>` di tampilan halaman, durasi tidak tercatat.
- Papan Margin Journal Works (eksternal): judul "Jobs at Margin Journal Works", H1 "Current openings at", kotak pencarian "Search", "1 job", "Business Development", "Senior Account Director, Brand Partnerships, East", "New York City, New York", "Powered by Margin Journal Works". Tidak ada gaji/harga yang ditampilkan. Tidak ada lamaran yang dimulai.

### Contact — halaman artis "Contact"
- Judul: "Contact | Margin Journal Works". H1: "Contact 126", "@CONTACT", "Featured", "6 Followers", "0 Following", "SHOW ALL SONGS CONTACT APPEARS ON".
- Bio: "Indie electronic trio CONTACT make dark, melodic orchestral pop with an '80s post-punk influence."; "Based around the talents of vocalist producer Matt Rhoades, drummer Austin Bryant and bassist keyboardist John Maxwell Mellino…"; kontribusi "Gravekeeper", "AUGUST 18, 2017", "Margin Journal Works Annotation 1 contributor", "VERIFIED BY Contact".
- Harga: tidak ada. Video: tidak ada `<video>`. Tidak ada cookie banner atau form.
- Kontak sebenarnya (link "Contact Us" footer = /feedback/new, dialihkan ke https://marginjournalworks.example — "Submit a request – Margin Journal Works Help Center"): halaman Zendesk putih, hanya logo "Margin Journal Works" hitam; breadcrumb "Margin Journal Works Help Center > Submit a request". H1: "Submit a request". Teks: "We're here to help! Please let us know what's going on by selecting the appropriate reason from the dropdown menu. We'll get back to you as soon as we can." Form (tidak diisi): hanya satu dropdown, menampilkan "-"; tidak ada field nama, email, subjek, atau pesan yang terlihat sebelum alasan dipilih (dropdown tidak dibuka). Footer: "Powered by Zendesk". Harga: tidak ada. Video: tidak ada. Tidak ada alamat, email, atau telepon di halaman ini.

## 8. KOMPONEN & INTERAKSI

- Pencarian header: field "Search" (wajib) + tombol "Search"; tidak diisi, perilaku submit tidak tercatat.
- Filter chart (genre + periode) dan tombol "LOAD MORE": ada, tidak diklik — perilaku tidak tercatat.
- Thumbnail video (homepage VIDEOS, halaman lagu, Jobs): panel dengan segitiga play, tidak diklik — tidak ada elemen `<video>`, autoplay dan durasi tidak tercatat.
- Bar Apple Music (halaman lagu): menempel di bawah, menampilkan "0:00" / "-4:34", tombol "PLAY THE FULL SONG" — tidak diputar, autoplay tidak tercatat.
- Q&A halaman lagu: pertanyaan terlipat, tidak dibuka — perilaku expand tidak tercatat.
- "Read More ↓" halaman Jobs: tidak diklik — teks lengkap tidak tercatat.
- Pagination artikel (1–10, …, 781, Next): tidak diklik — perilaku tidak tercatat.
- Dropdown Zendesk "Submit a request": menampilkan "-", tidak dibuka — opsi dan field lanjutan tidak tercatat.
- "Expand" pada Tags halaman lagu: tidak diklik — perilaku tidak tercatat.
- TIDAK ada loader, marquee, carousel, animasi counter, kata berputar, atau scroll-reveal yang teramati.
- TIDAK ada cookie banner / pop-up / modal di halaman mana pun selama kunjungan; tidak ada yang diklik.

### §8A Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Angka view-count chart No. 1 berubah live ("Ako ang bagyo" SHEAN 710.9K → 711.3K antar sesi) | Otomatis / data live | Angka di baris chart No. 1 berubah dari 710.9K menjadi 711.3K antara observasi pertama dan observasi lanjutan | tidak tercatat | V |
| 2 | Materi iklan pihak ketiga berganti (mis. Saudi/Expedia "Jeddah" / "AlUla", Samsung) | Otomatis / rotasi iklan | Iklan yang tampil berubah antar pemuatan; beberapa iklan dihapus Chrome dengan pesan "This ad used too many resources for your device, so Chrome removed it." | tidak tercatat | V |
| 3 | Q&A halaman lagu tampil terlipat | Load halaman | Tiga pertanyaan ("Who produced…", "When did SHEAN release…", "Who wrote…") tampil terlipat, jawaban tidak terlihat | tidak tercatat | V |
| 4 | Bar Apple Music menempel di bawah halaman lagu | Load halaman lagu | Bar hitam menempel di bawah menampilkan "Ako ang bagyo", "SHEAN", "0:00", "-4:34", tombol "PLAY THE FULL SONG", "TERMS APPLY", "LOG IN"; tidak diputar | tidak tercatat | V |
| 5 | Thumbnail video dengan segitiga play tampil (homepage VIDEOS, halaman lagu, Jobs) | Load halaman | Panel thumbnail "Gabriel Jacoby "be alright" (Live Performance) \| Ope…" dengan segitiga play; tidak diklik, tidak ada elemen `<video>` | tidak tercatat | V |
| 6 | Perilaku klik tombol "LOAD MORE" chart | Klik "LOAD MORE" | Tombol tidak diklik; apakah daftar bertambah dan berapa baris tidak tercatat | tidak tercatat | B |
| 7 | Perilaku klik filter chart (Songs/Albums/Artists/Lyrics, genre, Day/Week/Month/All Time) | Klik filter | Filter tidak diklik; apakah isi chart berubah dan bagaimana tidak tercatat | tidak tercatat | B |
| 8 | Perilaku klik tombol play thumbnail video "Gabriel Jacoby" | Klik segitiga play | Thumbnail tidak diklik; apakah video diputar, autoplay, dan durasinya tidak tercatat | tidak tercatat | B |
| 9 | Pemutaran / autoplay bar Apple Music (4:34) | Klik "PLAY THE FULL SONG" | Bar tidak diputar; autoplay dan perilaku pemutaran tidak tercatat | tidak tercatat | B |
| 10 | Perilaku expand Q&A halaman lagu | Klik pertanyaan terlipat | Pertanyaan tidak dibuka; perilaku buka/tutup dan isi jawaban tidak tercatat | tidak tercatat | B |
| 11 | Perilaku klik "Read More ↓" halaman Jobs | Klik "Read More ↓" | Tidak diklik; teks lengkap misi dan perilaku expand tidak tercatat | tidak tercatat | B |
| 12 | Perilaku klik pagination artikel (1–10, …, 781, Next) | Klik nomor halaman / "Next" | Pagination tidak diklik; apakah halaman berganti tidak tercatat | tidak tercatat | B |
| 13 | Perilaku buka dropdown Zendesk "Submit a request" | Klik dropdown "-" | Dropdown tidak dibuka; opsi alasan dan field lanjutan (nama, email, subjek, pesan) tidak tercatat | tidak tercatat | B |
| 14 | Perilaku submit pencarian header ("Search") | Isi field + klik "Search" | Pencarian tidak diisi; hasil pencarian dan perilaku submit tidak tercatat | tidak tercatat | B |
| 15 | Perilaku klik "Expand" pada Tags halaman lagu | Klik "Expand" | Tidak diklik; tag tambahan dan perilaku expand tidak tercatat | tidak tercatat | B |
| 16 | Animasi scroll-reveal | Scroll, saat masuk viewport | Timing kemunculan elemen saat scroll: tidak diukur atau dikonfirmasi selama observasi | tidak tercatat | B |
| 17 | Animasi hover | Hover | Animasi hover yang terukur: tidak teramati | tidak tercatat | B |
| 18 | Perilaku klik tautan "JOIN OUR COMMUNITY" / "LEARN HOW Margin Journal Works WORKS" | Klik tautan | Tautan tidak diklik; halaman tujuan tidak tercatat | tidak tercatat | B |
| 19 | Loader / preloader | — | Tidak ada loader yang terlihat saat tiba; halaman langsung ke header kuning | tidak tercatat | X |
| 20 | Marquee | — | Tidak ada marquee yang teramati | tidak tercatat | X |
| 21 | Carousel | — | Tidak ada carousel yang teramati | tidak tercatat | X |
| 22 | Animasi counter | — | Tidak ada animasi counter yang teramati (perubahan angka view-count adalah data live, bukan animasi counter) | tidak tercatat | X |
| 23 | Kata berputar di headline | — | Tidak ada kata berputar yang teramati | tidak tercatat | X |
| 24 | Cookie banner / pop-up / modal | — | Tidak ada cookie banner, pop-up, atau modal yang terlihat di halaman mana pun | tidak tercatat | X |
| 25 | Elemen `<video>` | — | Tidak ada elemen `<video>` yang tercantum di halaman mana pun yang dibuka | tidak tercatat | X |

Terdokumentasi: 5 gerakan. Belum teramati: 20 gerakan/elemen.

## 9. ALUR

- Navigasi utama: header → "Charts" (chart homepage), "Videos" (section video homepage), "Get Verified" / "Promote Your Music" (tujuan tidak diverifikasi, tautan non-navigasi di replika); "Sign Up" (tujuan tidak diverifikasi).
- Footer: "About Margin Journal Works" → `about.html`; "Jobs" → `jobs.html`; "Contact Us" → panel Zendesk di `contact.html` (tautan eksternal berlabel ke marginjournalworks.example); tautan footer lain non-navigasi (tidak dibuka saat observasi).
- Homepage chart: klik No. 1 "Ako ang bagyo" → `song.html`.
- "LOAD MORE" dan filter chart: tidak diklik — alur tidak tercatat.
- Pencarian header: tidak diisi — alur tidak tercatat.
- Halaman lagu: "PLAY THE FULL SONG" tidak diklik; Q&A tidak dibuka; "Add a comment" / "Ask a question" tidak diklik.
- Jobs: "our open roles" → tautan eksternal https://marginjournalworks.example (berlabel, bukan replika penuh).
- Zendesk "Submit a request": dropdown "-" tidak dibuka — alur form tidak tercatat.
- Tidak ada alur keranjang, checkout, atau pembelian di situs ini.

## 10. RESPONSIF

- Observasi hanya desktop. Layout mobile dan tablet TIDAK dicek — belum terverifikasi, jangan ditebak.
- Replika memakai media query sederhana di bawah 900px (kolom menumpuk) sebagai pendekatan layout, bukan sebagai klaim layout mobile asli.

## 11. YANG TIDAK ADA

- TIDAK ada loader/preloader di halaman mana pun.
- TIDAK ada H1 hero, subtext, atau tombol hero di homepage.
- TIDAK ada halaman pricing (plan/tier/harga) — /pricing adalah profil pengguna "@marginjournalworks 0".
- TIDAK ada halaman kontak sungguhan — /contact adalah halaman artis trio "Contact".
- TIDAK ada harga, plan, tier, langganan, atau gaji Margin Journal Works di halaman mana pun yang dibuka.
- TIDAK ada elemen `<video>` di halaman mana pun yang dibuka.
- TIDAK ada cookie banner, pop-up, atau modal di halaman mana pun.
- TIDAK ada marquee, carousel, animasi counter, kata berputar, atau scroll-reveal yang teramati.
- TIDAK ada alamat jalan, email, atau telepon di footer homepage; tidak ada alamat/email/telepon di halaman Zendesk.
- TIDAK ada field form selain pencarian header, dropdown Zendesk "-", dan pencarian Greenhouse.
- TIDAK ada halaman About/Blog/Contact konvensional — About adalah halaman annotated, Blog dialihkan ke /articles, Contact adalah halaman artis.

## 12. YANG BELUM PASTI

- Durasi semua animasi/gerakan: tidak tercatat — tidak ada angka durasi yang dikarang.
- Layout mobile/tablet: tidak terverifikasi.
- Apa pun di balik sign-in: tidak tercatat (tidak dibuka).
- Halaman/link yang tidak dibuka: "Get Verified", "Promote Your Music", "Charts" (di luar homepage), "Videos" (di luar homepage), "Contributor Guidelines", "Press", "Advertise", "Privacy Policy", "Do Not Sell My Personal Information", "DSA Contact Information", "Licensing", "Developers", "Copyright Policy", "Security", "Sign In", tautan sosial, "VERIFIED ARTISTS" A–Z, "HOT SONGS" (ALFAAZ, HONG KONG), artikel individual, halaman artis lain, profil pengguna lain.
- Kontrol yang tidak diklik: "LOAD MORE", filter chart, tombol play thumbnail video, "PLAY THE FULL SONG", Q&A halaman lagu dan About, "Read More ↓", pagination artikel, dropdown Zendesk, "Expand" Tags, "Ask a question", "Add a comment", "JOIN OUR COMMUNITY", "LEARN HOW Margin Journal Works WORKS", "SHOW ALL SONGS CONTACT APPEARS ON", "Sign Up".
- Teks terpotong saat observasi: awal teks "About Margin Journal Works Lyrics" ("…creative con…"), bio lagu ("…They ch…"), teks misi Jobs ("…connections that…"), teks "Sign Up And Drop Knowledge" ("…share facts and i…"), judul berita "Arin Ray & Jordan Ward…" ("…1 Million…"), thumbnail video "Gabriel Jacoby…" ("…| Ope…"), judul iklan pihak ketiga.
- Isi URL /careers: tidak dibuka (tugas "atau" terpenuhi lewat link "Jobs" di footer).
- Nilai live yang berubah: view-count chart (710.9K → 711.3K), "40 Viewers", "702.9K Views" halaman lagu, "1 Viewer", "923.2K Views" halaman Jobs, "TOP SCHOLARS TODAY" — semua adalah snapshot saat observasi.
- Jawaban Q&A About "Are we allowed to make changes in the lyrics?" tidak tercatat.
- Warna hex dan berat font adalah perkiraan visual, bukan nilai stylesheet.
