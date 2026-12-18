# SPESIFIKASI REPLIKA — Harbor Clinic East

- URL: https://harborcliniceast.example
- JENIS SITUS: Situs perusahaan / studio breathwork & retreat kesejahteraan (wellness)
- Tanggal observasi: 27 Nov 2026 (11:06–11:08 +03)
- Catatan: hex adalah perkiraan visual.

### §8A — ANIMASI & GERAKAN

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header sticky di semua posisi scroll | Scroll | Header ("Menu" kiri, wordmark "on · œ · ra" tengah, pill "Join" kanan) tetap terlihat di atas viewport di setiap langkah scroll | Tidak ditiming | Terverifikasi |
| 2 | Header berubah warna mengikuti latar | Scroll | Teks header putih di atas hero hitam, berubah menjadi hitam di atas section terang di bawahnya | Tidak ditiming | Terverifikasi |
| 3 | Gambar besar tampil hitam/placeholder lalu termuat | Load / Scroll | Area gambar besar sempat tampil sebagai kotak hitam solid atau placeholder garis diagonal, lalu termuat belakangan (mis. foto couples di "Couples work" dan "About us", gambar retreat) | Tidak ditiming | Terverifikasi |
| 4 | Fade-in kolom teks "About us" | Scroll | Kolom teks di kanan foto bangku pada section "About us" TIDAK terbaca di screenshot (area tampak hitam, hanya pill "Learn more" yang terlihat), padahal copy-nya ada di page text — mekanisme fade-in tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 5 | Menu navigasi "Menu" dibuka | Klik | Menu header TIDAK diklik saat observasi — isi navigasi di balik menu TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 6 | Durasi layar hitam pertama saat load | Load | Tangkapan pertama setelah buka homepage adalah layar hitam; tidak bisa dipastikan apakah itu loader atau hero hitam itu sendiri, dan durasinya tidak terukur | Tidak ditiming | BELUM terverifikasi |
| 7 | Animasi fade-in / parallax lain saat scroll | Scroll | Tidak ada gerakan fade-in atau parallax lain yang terukur jelas di screenshot; tidak bisa dikesampingkan dari foto diam | Tidak ditiming | BELUM terverifikasi |
| 8 | Loader / splash screen | Load | Tidak ada spinner, progress bar, teks loader, atau layar loading yang terbaca saat load pertama maupun reload | Tidak ada | TIDAK ada |
| 9 | Cookie dialog / banner | Load | Tidak ada banner cookie, dialog persetujuan, atau pop-up apa pun yang muncul di homepage maupun kelima path | Tidak ada | TIDAK ada |
| 10 | Pop-up / modal | Load / Scroll | Tidak ada pop-up newsletter, modal, atau dialog lain yang muncul selama observasi | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 4 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §1. IDENTITAS

- Nama situs: Harbor Clinic East (wordmark terbelah "on · œ · ra")
- URL: https://harborcliniceast.example (tanpa redirect; trailing slash)
- Judul tab homepage: "Harbor Clinic East · Return to yourself · Live from your truth"
- Bahasa: Inggris.
- Jenis: situs perusahaan/studio — breathwork, coaching 1:1, mentoring, group circles, couples work, dan retreat (Berlin & Ibiza).

## §2. PETA SITUS

- / (homepage).
- /pricing — 404 Framer polos (satu 404 bersama dengan /blog dan /contact).
- /about — LOADS (H1 "About us" + H1 kedua "The Harbor Clinic East Team").
- /blog — 404 Framer polos (satu 404 bersama dengan /pricing dan /contact).
- /contact — 404 Framer polos (satu 404 bersama dengan /pricing dan /blog).
- /careers — LOADS (H1 "Careers", 1 lowongan: Founders Associate).
- Navigasi header: hanya "Menu" (kiri, TIDAK diklik — isinya tidak terverifikasi), wordmark "on · œ · ra" (tengah), pill "Join" (kanan). Tidak ada tautan header lain yang terlihat tanpa membuka menu.

## §3. DESAIN GLOBAL

- Latar: hero hitam pekat dengan cahaya teal/biru di pojok kanan atas dan kiri bawah; section terang (putih/krem) di bawah hero; band gradient teal/biru untuk "Y · E · T".
- Teks: putih di atas hitam; hitam di atas terang; huruf kecil untuk wordmark dan label.
- Font: sans-serif modern, ringan untuk paragraf, tebal sedang untuk judul section.
- Layout: konten tengah lebar; hero full-screen dengan wordmark terbelah selebar viewport.
- Radius sudut: besar untuk pill ("Learn more", "Join", "View all dates").

## §4. HEADER / NAVIGASI

- Header STICKY — tetap di atas viewport di setiap posisi scroll.
- Isi: "Menu" kiri, wordmark kecil "on · œ · ra" tengah, pill putih "Join" kanan.
- Warna header BERUBAH mengikuti latar: teks putih di atas hero hitam, teks hitam di atas section terang.
- TIDAK ADA cookie dialog, TIDAK ADA loader yang terverifikasi, TIDAK ADA pop-up.

## §5. URUTAN SECTION HOMEPAGE

1. Hero / introduction — latar hitam grainy dengan cahaya teal/biru di pojok kanan atas dan kiri bawah. Wordmark terbelah "on · œ · ra" selebar viewport ("on" paling kiri, "œ" tengah, "ra" paling kanan). Paragraf intro: Harbor Clinic East membantu orang hidup selaras dengan jati diri mereka, mengupas lapisan conditioning, expectation, dan performance; di ruang kejujuran orang menemukan kebenaran mereka sendiri, "not the one the world has written for them, but the one that already lives within"; hidup autentik adalah mengingat siapa diri mereka selama ini. Tombol pill "Learn more". TIDAK ADA H1 di homepage — tagline "Return to yourself · Live from your truth" hanya ada di judul tab, BUKAN di badan halaman.
2. "1:1 work" — copy: setting 1:1 menawarkan kehadiran yang penuh kasih dan non-judgemental untuk membantu orang terhubung kembali dengan diri mereka dan mengalami hidup dengan lebih mudah dan gembira. Sub-heading: "Choose how you want to work with us". 3 penawaran (durasi saja, TANPA harga): "1:1 Coaching" — "w/ Sophie" — "50–60 mins"; "Private FBR Breathwork Session" — "w/ Sophie & Bjoern" — "90 min"; "1:1 Mentoring" — "w/ Bjoern" — "60–90 min".
3. "Group circles" — copy: ruang bersama untuk melambat, melepaskan stres, dan terhubung kembali, dengan Conscious Connected Breathwork terpandu untuk kejelasan emosional, regulasi sistem saraf, dan energi baru, dalam grup kecil yang disengaja. "Find the session that feels right for you." Satu sesi terdaftar: "Breathwork Circle in Moabit, Berlin" — "October 1, 2026" — "6:30-8:30pm". Tautan: "View all dates".
4. "Couples work" — copy: kembali ke kebenaran, kehadiran, dan bahasa halus dari koneksi — bukan untuk memperbaiki yang rusak, tapi mengingat apa yang nyata. "Learn more".
5. "Retreats" — copy: dikelilingi alam, dipandu niat, dan dipegang komunitas yang suportif, dengan ruang untuk melepaskan, membuka diri, dan bertumbuh. Sub-heading: "Upcoming retreats". 3 retreat: "Buchenberg Retreat (past)" — "Aug 21–25, 2026" — "A journey into Zen Meditation with Breathwork"; "Ibiza Weekend Retreat" — "Jan 20-24, 2027" — "Four days in Ibiza to pause, gain clarity, and consciously choose what comes next."; "Ibiza Couples Retreat (Valentine's Day)" — "Feb 12-15, 2027" — "Intimacy & Connection: A 4-Day Retreat for Couples". Tautan: "View all retreats".
6. "Y · E · T" — band gradient teal/biru selebar penuh dengan huruf sangat besar dan berjarak lebar "Y · E · T". Heading di page text: "A six-month journey for young entrepreneurs." "Learn more". Huruf "YET" TIDAK dijelaskan di teks yang terlihat.
7. "About us" — foto pasangan duduk di bangku di luar ruangan (foto yang sama dengan hero /about). Copy: Harbor Clinic East adalah perjalanan bersama kembali ke apa yang benar, didirikan Sophie dan Bjoern, tumbuh dari pengalaman hidup dan keyakinan pada presence, authenticity, dan inner alignment. "Learn more". CATATAN: kolom teks di kanan foto TIDAK terbaca di screenshot (area tampak hitam, hanya pill "Learn more" yang terlihat) — copy di atas berasal dari page text.

## §6. HARGA & STATISTIK

- TIDAK ADA harga di mana pun di homepage — tidak untuk coaching, breathwork, mentoring, circles, maupun retreat. Hanya durasi dan tanggal (§5).
- TIDAK ADA statistik, angka hitung, persentase, atau testimoni bernomor di homepage.
- Satu-satunya angka uang di seluruh observasi ada di /careers: "30-50k gross" TANPA simbol mata uang — tulis apa adanya, jangan tambah mata uang.

## §7. DETAIL HOMEPAGE

- Hero: wordmark terbelah "on · œ · ra"; paragraf intro (§5 butir 1); tombol pill "Learn more". Tidak ada CTA "Join" di hero selain pill "Join" di header.
- Gambar besar sempat tampil sebagai kotak hitam solid atau placeholder garis diagonal saat pertama terlihat, lalu termuat belakangan (foto couples, foto "About us", gambar retreat).
- Footer homepage minimal: "© 2026 Harbor Clinic East GmbH. All right reserved." [sic — "right", bukan "rights"] + tautan "Legal info", "Privacy policy", "Terms of service". TANPA email, telepon, atau alamat di mana pun di homepage.

## §8. SUBPAGE

- /pricing + /blog + /contact — SATU 404 Framer polos bersama (tanpa redirect; judul tab "Page Not Found | Framer"):
  - Halaman putih polos, di tengah, dengan mark Framer kecil.
  - H1: "Page not found".
  - Teks: "This page doesn’t exist or has moved."
  - Pill abu-abu: "Back to home" (tidak diklik).
  - TANPA header, footer, harga, atau navigasi situs.
- /about — LOADS (judul tab "About ⸺ on · œ · ra"):
  - Hero foto full-bleed Sophie dan Bjoern tertawa di luar ruangan; H1 "About us" + sub-heading "A return to truth, presence, and inner alignment" di kiri bawah.
  - Copy: Harbor Clinic East adalah perjalanan bersama kembali ke apa yang benar, didirikan Sophie dan Bjoern, tumbuh dari pengalaman hidup soal high performance, responsibility, success, dan burnout, serta pencarian cara hidup yang lebih jujur; perubahan nyata dimulai dari stillness; presence, authenticity, dan inner alignment adalah fondasi praktis, bukan ideal abstrak.
  - Section "Our Philosophy": praktik harian hidup selaras, mengupas conditioning, expectation, dan performance; undangan untuk menciptakan ruang kejujuran mentah; hidup autentik adalah mengingat siapa diri mereka selama ini; kedamaian tidak bisa dicapai lewat pencapaian eksternal semata, dan "Freedom begins when success becomes an expression of authenticity, not a substitute for it."; bimbingan lewat breathwork, meditation, coaching, dan embodiment.
  - Heading "About FBR" muncul TANPA paragraf isi di bawahnya di page text — JANGAN karang definisi FBR.
  - H1 kedua: "The Harbor Clinic East Team" — "The amazing people behind Harbor Clinic East." — Luca Wernicke, "Software & Engineering"; Bjoern Keune, "Co-Founder"; Sophie Pineker, "Co-Founder"; Lena-May Khazami, "Founders Associate".
  - Footer sama seperti homepage. TANPA email, telepon, atau alamat.
- /careers — LOADS (judul tab "Careers ⸺ on · œ · ra"):
  - Hero foto full-bleed ruangan terang dengan matras yoga/meditasi dan bantal berbaris; H1 "Careers" + intro: "Harbor Clinic East is constantly evolving, and so is our team. We’re looking for people who are excited by change, motivated by impact, and interested in growing alongside the work they create."
  - Sub-heading: "Open positions". Satu lowongan: "Founders Associate", "Part-time or Full-time".
  - Copy lowongan: orang yang entrepreneurial dan curious untuk bekerja langsung dengan Sophie dan Bjoern; digambarkan sebagai hire pertama, kolaborasi dekat dan perjalanan bersama, bukan pekerjaan tradisional; jalur pengembangan pribadi sekaligus profesional dengan alat yang sama seperti yang Harbor Clinic East ajarkan — "Breathwork", "Meditation", "Coaching principles", "Self-reflection and nervous system awareness", "Authentic communication and inner alignment".
  - "What this actually looks like" sengaja terbuka ("We can’t tell you and you need to be okay with that"), dengan contoh minggu: komunikasi klien, membentuk penawaran/acara baru, podcast outreach, social media, riset lokasi retreat, travel/logistics/admin, hadir di retreat.
  - "Travel is part of the journey" — kemauan kuat untuk travel; base di Berlin diutamakan tapi tidak wajib.
  - "Practical bits": "Part-time or full-time, depending on fit and preference"; "Start: Yesterday"; "Compensation: Aligned with scope and experience (30-50k gross)" — TANPA simbol mata uang.
  - Tombol: "Apply now" (tidak diklik). Footer sama seperti homepage. Tidak ada lowongan lain.

## §9. KOMPONEN & INTERAKSI

- Header sticky dengan perubahan warna teks (putih → hitam) mengikuti latar section.
- Wordmark hero terbelah selebar viewport ("on" kiri, "œ" tengah, "ra" kanan).
- Band "Y · E · T" huruf sangat besar berjarak lebar di atas gradient teal/biru.
- Gambar besar: tampil hitam/placeholder dulu, termuat belakangan (durasi tidak terukur).
- TIDAK ADA accordion, carousel, tab, atau form yang terverifikasi di homepage.

## §10. ALUR

- Tidak ada form, keranjang, checkout, atau alur yang terverifikasi di homepage maupun subpage yang diobservasi. Tombol "Apply now" di /careers tidak diklik.

## §11. YANG TIDAK ADA

- TIDAK ADA H1 di homepage.
- TIDAK ADA harga di mana pun (hanya durasi dan tanggal).
- TIDAK ADA statistik di homepage.
- TIDAK ADA cookie dialog, loader yang terverifikasi, atau pop-up.
- TIDAK ADA email, telepon, atau alamat di mana pun yang diobservasi.
- /pricing, /blog, /contact TIDAK ADA sebagai halaman konten — ketiganya 404 Framer polos.

## §12. YANG BELUM PASTI

- Isi menu "Menu" (tidak diklik) dan tujuan tombol "Join" (tidak diklik).
- Definisi "FBR" — heading "About FBR" di /about tidak punya isi; jangan karang.
- Apakah layar hitam pertama saat load adalah loader atau hero hitam itu sendiri (durasi tidak terukur).
- Mekanisme fade-in kolom teks "About us" di homepage (tidak terbaca di screenshot).
- Apakah /pricing, /blog, /contact ada di URL lain (mis. lewat menu) — hanya lima path persis yang diuji.
- Teks hero dan section yang terpotong di tepi bawah viewport di screenshot; wording lengkap di spec ini berasal dari text view browser atas halaman yang sama.
