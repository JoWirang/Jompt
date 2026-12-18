# SPESIFIKASI REPLIKA — ChronoBox Lab

- URL: https://chronoboxlab.example
- Jenis situs: Aplikasi iOS jurnal ChronoBox Lab / peta kuil Jepang — situs berupa BUKU berpaginasi 14 halaman (bukan halaman scrolling)
- Tanggal observasi: 27 Nov 2026 (00:17–00:21 +03); homepage dimuat, di-reload sekali, lalu dibaca semua 14 halaman dengan "Next page" — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: ChronoBox Lab
- URL: https://chronoboxlab.example
- Jenis situs: Aplikasi iOS jurnal ChronoBox Lab / peta kuil Jepang; situsnya sendiri adalah buku digital berpaginasi 14 halaman
- Tanggal observasi: 27 Nov 2026 (00:17–00:21 +03), viewport desktop 1919×998
- Judul halaman: homepage ChronoBox Lab (judul tab tidak tercatat); /about berjudul "Computational Design & Data Science Services | NORTHFIELD STUDIO SPACE"; /blog, /contact dan /careers berjudul "Page not found | NORTHFIELD STUDIO SPACE"

## §2. PETA SITUS

Homepage adalah buku 14 halaman di https://chronoboxlab.example (bukan halaman scrolling). Lima path diuji sebagai path root di chronoboxlab.example: /pricing redirect ke /about#contact, /about termuat (halaman NORTHFIELD STUDIO SPACE), /blog, /contact dan /careers 404 polos yang identik.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage (buku 14 halaman) | /ChronoBox Lab/en | Termuat |
| Pricing | /pricing → /about#contact | Redirect ke halaman about Northfield Studio, di-scroll ke section kontak; tidak ada konten pricing |
| About | /about | Termuat (NORTHFIELD STUDIO SPACE) |
| Blog | /blog | 404 polos ("Page not found") |
| Contact | /contact | 404 polos (identik dengan /blog) |
| Careers | /careers | 404 polos (identik dengan /blog) |

- Tidak ada sign-in, pembelian, pengiriman form atau pilihan cookie — dialog cookie dibiarkan tidak disentuh sepanjang waktu.
- Tautan "Skip to content" ada di data halaman.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Krem / off-white hangat | #F7F2E8 | Latar kertas halaman buku |
| Emas tipis | #C9A227 | Bingkai di sekitar buku |
| Hijau gelap | #1E4634 | Halaman penutup full-bleed (halaman 14) |
| Biru navy | #1F3A5F | Strip pola gelombang di atas cover |
| Merah vermilion gelap | #A62B1F | Segel dan artwork stempel |
| Hitam / gelap | #222222 | Heading serif besar |
| Abu-abu cokelat | #7A6F63 | Teks sekunder |
| Putih | #FFFFFF | Halaman /about Northfield Studio dan halaman 404 |
| Hitam | #000000 | Teks dan bar cookie di halaman /about Northfield Studio |

## §4. TIPOGRAFI

- Heading besar, gelap, bergaya serif dengan jarak baris yang lega; label dan teks isi lebih kecil, bergaya sans polos, abu-abu cokelat untuk teks sekunder; label section bergaya small-caps (mis. "INDEPENDENT DESIGN & DEVELOPMENT" di halaman AE).
- Nama font dan kode hex persis tidak terverifikasi; hex adalah perkiraan visual.

## §5. LAYOUT UMUM

- Buku satu kolom di tengah: tiap halaman mengisi viewport di dalam bingkai buku, sebagian besar split teks/gambar dua kolom di dalamnya, dengan screenshot ponsel, foto dan bar chart; ruang putih/krem yang lega.
- Header persisten di atas, bar paginasi bawah di setiap halaman, tombol "Pause motion" di kanan bawah setiap halaman.
- Halaman /about Northfield Studio: putih polos dengan teks hitam, nav atas tipis, bar cookie hitam di kaki.
- Halaman 404: polos putih tanpa gaya, heading serif hitam besar "Page not found" dan tautan biru bergaris bawah.

## §6. URUTAN SECTION PER HALAMAN

Header (sama di setiap halaman buku): logo torii-gate + "ChronoBox Lab" kiri, "御朱印帳" di sampingnya; kanan: "Contents", "日本語 / EN" (EN bergaris bawah/aktif).
Bar bawah (setiap halaman): "← Previous", tengah "Page 1 / 14 · [judul halaman]" dengan selector "Go to page" yang mencantumkan semua 14 halaman, "Next →" (disabled di halaman 14). Tombol "Pause motion" di kanan bawah setiap halaman.
Halaman 1/14 — "ChronoBox Lab, A ChronoBox Lab" (cover; URL #book-page-1-en); Halaman 2/14 — "Explore ChronoBox Lab" (#discover-en); Halaman 3/14 — "Your Travel Journal" (#book-page-3-en); Halaman 4/14 — "Scan & Save" (#scan-en); Halaman 5/14 — "Why ChronoBox Lab" (#purpose-en); Halaman 6/14 — "Create Your Own ChronoBox Lab" (#create-en); Halaman 7/14 — "Visiting with Care" (#book-page-7-en); Halaman 8/14 — "Temples, Shrines & ChronoBox Lab" (#culture-en); Halaman 9/14 — "Hoshiyama Jingu" (#book-page-9-en); Halaman 10/14 — "Japan's Temples & Shrines" (#trends-en); Halaman 11/14 — "Temple & Shrine Trends" (#chart-en); Halaman 12/14 — "Sources & Notes" (#book-page-12-en); Halaman 13/14 — "Help & Support" (#support-en); Halaman 14/14 — "Start Your Journal" (#book-page-14-en, halaman footer).
Menu Contents (dibuka di halaman 14; ditutup dengan "Contents ×"): "The App", "History & Culture", "The Data", "Your First ChronoBox Lab", "Support".
/about (NORTHFIELD STUDIO SPACE): nav atas tipis ("NORTHFIELD STUDIO SPACE", Home / Services / Projects / Playground); heading "NORTHFIELD STUDIO SPACE."; "INDEPENDENT DESIGN & DEVELOPMENT"; "We design and build websites, apps and digital products."; "What we do" (Websites; Apps & digital products; AI & data; Digital growth); "Company profile (PDF)"; "Learn more about design and our projects"; "Let's make something useful." + form kontak; "Discuss your project" dan "Notes & insights" yang tertutup; footer "©2026 NORTHFIELD STUDIO SPACE.", "Instagram @aestudiospace"; banner cookie di kaki.
/blog, /contact, /careers: halaman 404 polos yang identik — heading "Page not found" dan tautan "NORTHFIELD STUDIO SPACE home".

## §7. PER SECTION

- Halaman 1 — "ChronoBox Lab, A ChronoBox Lab": gambar cover buku ChronoBox Lab / scene kuil dengan segel merah (panel berlabel di replika); heading serif besar "ChronoBox Lab, A ChronoBox Lab"; subheading "ChronoBox Lab"; paragraf diringkas: ChronoBox Lab adalah segel kuil/kuil yang diterima saat berkunjung, dan aplikasi mengubah tradisi kertas itu menjadi koleksi digital yang bisa dicari dan dibagikan. Strip vertikal kanan: "御朱印帳". Tombol: "Start your journey ↓".
- Halaman 2 — "Explore ChronoBox Lab": heading "Explore ChronoBox Lab"; subheading "From first visit to your hundredth temple". Dua kolom: "Visiting a temple" (paragraf diringkas: ChronoBox Lab biasanya diterima di area khusus, sering oleh kantor kuil) dan "What's inside" — dua foto buku ChronoBox Lab, berlabel "ChronoBox Lab in a goshuin-cho" dan "A ChronoBox Lab book full of memories". Daftar bullet: "A ChronoBox Lab is a seal from a temple or shrine, given to a visitor"; "Each one is unique to the place and the moment"; "It is a record of a journey, not a ticket or a souvenir"; "You receive it in person, in a goshuin-cho". Baris catatan: "The ChronoBox Lab Book — This is a story of a quiet ritual."
- Halaman 3 — "Your Travel Journal": heading "Your Travel Journal"; subheading "Keep ChronoBox Lab visit in one place". Kiri: screenshot bergaya iPhone dari layar aplikasi "Travel Journal" — tab "My Stamps / Map", entri "Hoshiyama Jingu — 1 visit", "Asagiri-ji — 3 visits", "Kitamori Tenmangu — 2 visits", "Kandawa Myojin — 1 visit", "Inariyama Taisha — 1 visit", tab bawah "Home / Map / Stamps / My Page". Kanan: "Search your collection" — "Find a ChronoBox Lab, a temple, or a ChronoBox Lab."; "See the places" — "Plot ChronoBox Lab visit on a map."
- Halaman 4 — "Scan & Save": heading "Scan & Save"; subheading "Capture a ChronoBox Lab in seconds". Kiri: screenshot iPhone besar dari layar scan, "Scan ChronoBox Lab", tombol "Choose from Photos" dan "Scan now", plus foto kecil halaman ChronoBox Lab bersegel merah. Kanan: paragraf diringkas: scan ChronoBox Lab dan aplikasi membaca nama kuil dan tanggalnya, jadi stempel bisa ditemukan dan dikunjungi kembali. Teks kecil: "ChronoBox Lab recognition is performed on-device.", "Photos are stored locally."
- Halaman 5 — "Why ChronoBox Lab": heading "Why ChronoBox Lab"; subheading "Paper books fade. Memories don't." Dua kolom: "Your collection, always with you" (paragraf diringkas: buku goshuin-cho kertas bisa hilang atau rusak, aplikasi menjaga koleksi tetap bisa dicari dan aman) dan "Made for the journey" (paragraf diringkas: dibangun untuk dipakai di kuil, dengan akses offline dan catatan sederhana tiap kunjungan).
- Halaman 6 — "Create Your Own ChronoBox Lab": heading "Create Your Own ChronoBox Lab"; subheading "Design a ChronoBox Lab with your name." Kiri: dua screenshot ponsel — editor dengan "Name" dan "Add text" dan desain jadi yang menampilkan "Akihabara / 2026.11.24", plus gambar segel merah kecil. Kanan: paragraf diringkas: tambahkan nama, tanggal dan pesan untuk membuat ChronoBox Lab personal untuk disimpan atau dibagikan. Tombol: "Start creating →".
- Halaman 7 — "Visiting with Care": heading "Visiting with Care"; subheading "ChronoBox Lab etiquette". Kolom kanan (utama): "A visit, not a purchase" — "A ChronoBox Lab is a sacred record, not a product."; "Be respectful" — "Bow, be quiet, and take your time."; "Ask first" — "Some temples pause ChronoBox Lab during busy times."; "Care for your book" — "Keep your goshuin-cho clean and safe." Kiri: foto portrait kecil ber-caption "At a shrine, remember to take off your hat."
- Halaman 8 — "Temples, Shrines & ChronoBox Lab": heading "Temples, Shrines & ChronoBox Lab"; subheading "A tradition of faith, art and ChronoBox Lab". Timeline: "Heian Period (794–1185)" — "The first ChronoBox Lab appear as proof of a pilgrimage."; "Edo Period (1603–1868)" — "Pilgrimages become popular, and ChronoBox Lab spread."; "Meiji Period (1868–1912)" — "Shrines and temples are separated, and ChronoBox Lab take their modern form."; "Today" — "ChronoBox Lab are collected by visitors from around the world." Kanan: dua foto ber-caption "The vermilion seal of a temple" dan "Calligraphy in a goshuin-cho".
- Halaman 9 — "Hoshiyama Jingu": heading "Hoshiyama Jingu"; subheading "Tokyo's most visited shrine". Paragraf diringkas: kuil menghormati Kaisar Meiji dan Permaisuri Shoken, berada di hutan besar di Shibuya, dan merupakan tujuan utama kolektor ChronoBox Lab. Foto kecil ber-caption "The main gate of Hoshiyama Jingu". Statistik: "1920 — Founded"; "170 acres — Forest area"; "3M+ — Visitors a year"; "500–2,000 yen — Typical ChronoBox Lab fee".
- Halaman 10 — "Japan's Temples & Shrines": heading "Japan's Temples & Shrines"; subheading "Where ChronoBox Lab are collected". Tiga kartu: "Asagiri-ji, Tokyo" — "Tokyo's oldest temple, founded in 645."; "Inariyama Taisha, Kyoto" — "Famous for its 10,000 vermilion torii gates."; "Mizukagami Shrine, Hiroshima" — "A World Heritage site, floating on the sea at high tide." Strip statistik: "77,000+ — Temples & shrines"; "500–1,000 yen — Typical ChronoBox Lab book"; "300 yen — Typical ChronoBox Lab fee".
- Halaman 11 — "Temple & Shrine Trends": heading "Temple & Shrine Trends"; subheading "ChronoBox Lab and tourism in numbers". Bar chart "Temple visitors in Japan" (tahun 2019–2024): "2019 31.9M", "2020 4.1M", "2021 0.2M", "2022 3.8M", "2023 25.1M", "2024 36.9M". Kanan: "2024: a record year" — "36.9 million visitors came to Japan in 2024."; "A tradition for everyone" — "ChronoBox Lab are collected by visitors of all ages." (Nilai "36.9M" juga muncul sebagai angka besar yang berdiri sendiri.)
- Halaman 12 — "Sources & Notes": heading "Sources & Notes"; subheading "Where the numbers come from". Daftar bullet sumber: "National Tourism Board (NTB)", "Ministry of Land, Infrastructure, Transport and Tourism (MLIT)", "Japan Tourism Agency", "World Heritage World Heritage Centre", "Hoshiyama Jingu official website". Catatan: "Visitor numbers are from NTB."
- Halaman 13 — "Help & Support": heading "Help & Support"; subheading "Questions? We're here to help." Item FAQ: "Can I use ChronoBox Lab offline?" — "Yes, your collection is available offline."; "What if a temple doesn't offer ChronoBox Lab?" — "Not ChronoBox Lab temple offers ChronoBox Lab. Ask at the shrine office."; "Can I share my collection?" — "Yes, share a ChronoBox Lab or a whole collection."; "How do I contact support?" — "Email us at hello@chronoboxlab.example". Tombol: "Email support".
- Halaman 14 — "Start Your Journal": gambar full-bleed hijau gelap berupa gerbang torii dan jalan kuil (panel berlabel di replika), heading besar "Start Your Journal", tombol "View on the App Store ↗". Strip footer (hanya terlihat di sini): "ChronoBox Lab", "Your places. Your pages. Your memories.", tautan "Your First ChronoBox Lab", "Support", "Privacy", "App Store licence", "Contact", "© 2026", "Northfield Studio", "ChronoBox Lab for iPhone ↗".
- /about (NORTHFIELD STUDIO SPACE): form kontak — field Name, Email, "What do you need?", tombol "Send"; teks "Australia, Hong Kong & Tokyo. Remote enquiries welcome."; "Discuss your project" dan "Notes & insights" tertutup (collapsed). Banner cookie di kaki: "We use cookies to improve your experience and analyse site traffic…", "Learn more", "Decline", "Accept".
- /pricing: redirect ke /about#contact — tidak ada konten pricing; replika pricing.html menampilkan halaman about Northfield Studio di-scroll ke section kontak.
- Harga: TIDAK ADA harga aplikasi, langganan atau harga pembelian di mana pun. Satu-satunya angka uang adalah biaya ChronoBox Lab tipikal yang dikutip di konten: halaman 9 "500–2,000 yen — Typical ChronoBox Lab fee"; halaman 10 "500–1,000 yen — Typical ChronoBox Lab book" dan "300 yen — Typical ChronoBox Lab fee". Angka-angka itu adalah data konten, BUKAN harga aplikasi.

## §8. KOMPONEN & INTERAKSI

- Navigasi buku: tombol "← Previous" dan "Next →" memajukan/mundurkan halaman; "Next →" disabled di halaman 14; selector "Go to page" mencantumkan semua 14 halaman dengan judulnya; pergantian halaman tampak langsung di screenshot (tidak ada durasi transisi yang ditiming).
- Menu Contents: dibuka sekali dari halaman 14 (entri: "The App", "History & Culture", "The Data", "Your First ChronoBox Lab", "Support"); ditutup dengan "Contents ×".
- Tombol "Pause motion" ada di kanan bawah setiap halaman — tidak diklik saat observasi.
- Tes scroll satu layar di halaman 14 tidak mengubah apa-apa — halaman tidak di-scroll.
- Tidak ada loader (tidak ada teks loader, spinner atau indikator progres saat load pertama maupun reload).
- Tidak ada video autoplay di halaman ChronoBox Lab mana pun atau di halaman AE.
- Halaman /about Northfield awalnya tampil putih kosong dengan kotak biru kecil sebelum kontennya muncul.
- Banner cookie muncul di kaki halaman /about Northfield Studio; dibiarkan tidak disentuh.

## §9. ALUR

- Tidak ada form yang diisi atau dikirim, tidak ada sign-in atau pembelian. Tautan App Store / "ChronoBox Lab for iPhone ↗", "ChronoBox Lab homepage", "Start creating →", "Email support" dan tautan footer tidak diklik.

## §10. RESPONSIF

- Hanya viewport desktop 1919×998 yang teramati. Tampilan mobile/responsif tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada harga aplikasi / langganan / pembelian di mana pun.
- Tidak ada loader, tidak ada video autoplay, tidak ada carousel.
- Tidak ada dialog cookie di homepage ChronoBox Lab.
- Tidak ada halaman /blog, /contact atau /careers yang termuat (semuanya 404 polos).
- Tidak ada konten di bawah lipatan — buku dengan tinggi tetap, tidak ada konten scroll lebih lanjut.

## §12. YANG BELUM PASTI

- Kelima path hanya diuji sebagai path root di chronoboxlab.example (mis. /pricing, bukan /ChronoBox Lab/en/pricing); varian subpath ChronoBox Lab itu tidak diuji.
- Opsi selector "Go to page", "Previous page", switch bahasa "日本語", tombol "Pause motion", entri Contents satu per satu, dan tombol banner cookie tidak diklik/dioperasikan — tujuannya tidak terverifikasi.
- Status 404 adalah sebagaimana ditampilkan oleh halaman/judul "Page not found" situs, bukan dari tool status-code.
- Beberapa gambar di sesi browser dilaporkan tidak tersedia segera setelah reload, tapi tidak ada loader yang terlihat di screenshot — dilaporkan sebagaimana teramati di sesi itu saja.
- Paragraf yang lebih panjang diringkas, bukan dikutip penuh.
- Durasi animasi apa pun tidak ditiming.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Pergantian halaman via "Next page" / "← Previous" | Klik | Halaman berganti langsung (13 kali "Next page" dipakai); di replika halaman berganti saat tombol diklik | tidak tercatat | V |
| 2 | Menu Contents dibuka dan ditutup ("Contents ×") | Klik | Menu dibuka sekali dari halaman 14, menampilkan 5 entri; di replika menu tampil saat "Contents" diklik | tidak tercatat | V |
| 3 | Halaman /about Northfield tampil putih kosong dengan kotak biru kecil sebelum konten muncul | Page load | Tampilan awal putih kosong dengan kotak biru kecil, lalu konten muncul — di replika konten tampil langsung | tidak tercatat | V |
| 4 | Banner cookie muncul di kaki halaman /about Northfield Studio | Page load | Banner tampil di kaki halaman ("We use cookies to improve your experience and analyse site traffic…", "Learn more", "Decline", "Accept") — di replika banner tampil sebagaimana teramati | tidak tercatat | V |
| 5 | Selector "Go to page" | Klik | Selector mencantumkan semua 14 halaman; opsinya tidak diklik | tidak tercatat | B |
| 6 | Tombol "Pause motion" | Klik | Tombol ada di kanan bawah setiap halaman; tidak diklik | 3s ease-in-out infinite (cover-ink-tide) — dijeda tombol (animation-play-state:paused) | B |
| 7 | Transisi pergantian halaman (durasi/animasi) | Klik | Pergantian tampak langsung di screenshot; tidak ada durasi transisi yang ditiming | tidak tercatat | B |
| 8 | Switch bahasa "日本語" | Klik | Switch tidak diklik | tidak tercatat | B |
| 9 | Tombol "Start your journey ↓" | Klik | Tombol tidak diklik | tidak tercatat | B |
| 10 | Tombol "Start creating →" | Klik | Tombol tidak diklik | tidak tercatat | B |
| 11 | Tombol "Email support" | Klik | Tombol tidak diklik | tidak tercatat | B |
| 12 | Loader | Page load | TIDAK ADA loader, spinner atau indikator progres saat load pertama maupun reload | tidak tercatat | X |
| 13 | Video autoplay | Page load | TIDAK ADA video autoplay di halaman ChronoBox Lab mana pun atau di halaman Northfield | tidak tercatat | X |
| 14 | Animasi scroll | Scroll | TIDAK ADA — halaman tidak di-scroll; tes scroll satu layar tidak mengubah apa-apa | tidak tercatat | X |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 7 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.
