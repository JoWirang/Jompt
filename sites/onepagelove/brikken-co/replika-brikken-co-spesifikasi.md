# SPESIFIKASI REPLIKA — Lina Bergstrom Systems

- URL: https://linabergstromsystems.example
- Jenis situs: studio portfolio (portfolio satu halaman untuk studio desain strategis yang dipimpin founder)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Lina Bergstrom Systems
- URL: https://linabergstromsystems.example
- Jenis situs: studio portfolio — portfolio satu halaman untuk "Lina Bergstrom Systems", studio desain strategis yang dipimpin founder (Glasgow)
- Tanggal observasi: 26 Nov 2026
- Judul halaman: "Lina Bergstrom Systems — Strategic Design Studio"

## §2. PETA SITUS

Situs SATU HALAMAN live: hanya homepage. Semua sub-path 404.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | — |
| Pricing | /pricing | Diketik langsung — 404, tidak redirect; halaman terang polos, H1 "404", H2 "This page could not be found.", tanpa tombol/link |
| About | /about | Diketik langsung — 404 yang sama |
| Blog | /blog | Diketik langsung — 404 yang sama |
| Contact | /contact | Diketik langsung — 404 yang sama; tidak ada form |
| Careers | /careers | Diketik langsung — 404 yang sama |
| Work | /work | Diketik langsung — 404 yang sama |

Catatan peta situs:

- Tidak ada sign-in di situs dan tidak ada yang dicoba.
- Tujuan "BUILD WITH US", "GET IN TOUCH", nav "CONTACT"/"ABOUT"/"WORK"/"SERVICES", link sosial (LinkedIn, Instagram, X), dan link "Cookie Policy" tidak diklik/dibuka.
- Apakah artikel karya link ke halaman studi kasus tidak terverifikasi (tidak ada link di DOM).

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Biru terang | #2563EB | Overlay loader, footer (wordmark raksasa di atas biru) |
| Putih | #FFFFFF | Teks di atas biru, badge logomark loader, latar halaman 404 |
| Hitam | #111111 | Teks utama di latar terang |
| Abu-abu terang | #F5F5F4 | Latar section terang |

## §4. TIPOGRAFI

- Font display: sans-serif tebal (teramati) untuk wordmark raksasa "Lina Bergstrom Systems™".
- Font isi: sans-serif (teramati), berat regular.
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Homepage satu halaman panjang.
- Tidak ada bar header yang terlihat di bagian paling atas hero; saat scroll, nav pill tengah muncul: "ABOUT" | "WORK" | logo Lina Bergstrom Systems | "SERVICES" | "CONTACT".
- Tidak ada H1 teks; headline visual adalah gambar wordmark raksasa "Lina Bergstrom Systems™" di atas logomark beton 3D.
- Footer: wordmark raksasa "Lina Bergstrom Systems™" di atas biru.

## §6. URUTAN SECTION PER HALAMAN

Homepage (https://linabergstromsystems.example):

1. Hero (wordmark raksasa "Lina Bergstrom Systems™", subtext, tombol "BUILD WITH US", tile showreel "Watch the full showreel")
2. About/intro (eyebrow "ABOUT US", checklist)
3. "Our Work" (Flit, Kitty, Opus)
4. Capabilities ("STRATEGY", "BRAND", "PRODUCT")
5. Approach strip
6. "New studio Not new to this"
7. FAQ ("Questions worth asking before we work together.")
8. CTA ("Have something worth shaping? Let's build it properly.", tombol "GET IN TOUCH")
9. Footer

## §7. PER SECTION

### §7.1 Loader

- Overlay biru terang solid full-screen dengan badge logomark putih di tengah dan teks "STRATEGIC DESIGN CONSULTANCY", "ESTD. 2026", "FINNIESTON, GLASGOW".
- Menutupi seluruh viewport, lalu hilang tanpa interaksi apa pun.
- Terlihat di load awal dan di kedua reload. Durasi tidak tercatat (masih tampil di observasi beberapa detik setelah tiap load dan sudah hilang di pengecekan berikutnya setelah reload pertama).

### §7.2 Hero

- Tidak ada H1 teks; headline visual adalah gambar wordmark raksasa "Lina Bergstrom Systems™" di atas logomark beton 3D.
- Subtext: "We turn ambitious ideas into brands, products and digital experiences people believe in."
- Tombol hero: "BUILD WITH US" (tujuan tidak diklik) dan tile showreel "Watch the full showreel" (tombol play tidak diklik).
- Enam elemen `<video>` tercantum di DOM halaman (showreel hero plus video proyek Flit, Kitty, dan Opus). Frame showreel terlihat berubah saat scroll (iklan minuman bersoda, scene keluarga 3D, botol parfum, frame bersepeda/King's College London). Autoplay tidak terverifikasi — perubahan frame mengikuti scroll, mungkin scroll-driven; tidak ada durasi, progress bar, atau kontrol player yang terlihat. Pengecekan media browser menandai video "Unable to play media."

### §7.3 About/intro

- Eyebrow "ABOUT US"; "Lina Bergstrom Systems is a founder-led strategic design studio connecting strategy, brand and product."
- Checklist: "Led by three senior design partners", "No layers, no junior handoff", "Hands on team shaping stronger ideas", "No separation between thinking and making".

### §7.4 Our Work

- H2 "Our Work" — proyek "Flit", "Kitty", "Opus".
- Flit — "Flit reimagines property search around the decisions buyers actually need to make." ("Flit — AI real estate app")
- Kitty — "We created the proposition, identity and product direction for a familiar idea reimagined for a cashless world" ("Kitty — shared payments app UI")
- Opus — "Bringing everything that defines a brand into one intelligent platform." ("Opus — brand intelligence platform")

### §7.5 Capabilities

- "STRATEGY", "BRAND", "PRODUCT"; "Each essential. Each in sync."
- "Bring clarity to the decisions that matter.", "Build belief before people buy in.", "Design the experience that proves the idea."

### §7.6 Approach strip

- "Our approach means that every part of your project moves in the same direction."

### §7.7 New studio Not new to this

- "New studio Not new to this" ("A decade together", "100+ projects", "Award-winning work", "Senior team, always", "Built for momentum", "Fewer clients. More attention.")

### §7.8 FAQ

- "Questions worth asking before we work together."
- Item pertama ditampilkan terbuka secara default: "Are you a brand studio, a product studio or a strategy partner?"
- Jawaban FAQ lain tidak dibuka (item accordion tidak dibuka).

### §7.9 CTA

- "Have something worth shaping? Let's build it properly."; tombol "GET IN TOUCH" (tujuan tidak diklik).

### §7.10 Footer

- Wordmark raksasa "Lina Bergstrom Systems™" di atas biru; "©Lina Bergstrom Systems Ltd | Company Number SC861008"; link sosial "LinkedIn", "Instagram", "X (Twitter)".
- Tidak ada link footer lain, email, telepon, atau alamat pos yang terlihat.
- Penghargaan yang disebut: "Webby Awards, BIMA, Umbraco and The Drum".

### §7.11 Cookie banner

- Kartu putih kanan bawah (dialog "Cookie notice"): "We use cookies to improve your experience and analyse site usage." Link "Cookie Policy"; tombol "DECLINE" dan "ACCEPT". Tidak diklik.

### §7.12 Halaman 404 (/pricing, /about, /blog, /contact, /careers, /work)

- Halaman terang polos, H1 "404", H2 "This page could not be found." Tidak ada tombol atau link di halaman.
- /contact tidak punya form dan tidak ada field.
- Padanan live terdekat: About → section intro homepage; Blog → tidak ada; Contact → tombol CTA homepage "GET IN TOUCH"; Careers → tidak ada (studio menampilkan dirinya sebagai tim senior kecil: "Fewer clients. More attention.").

## §8. KOMPONEN & INTERAKSI

- Nav pill tengah muncul saat scroll (tidak ada bar header di atas hero).
- Tile showreel "Watch the full showreel" dengan tombol play (tidak diklik).
- Video showreel/proyek: frame berubah saat halaman di-scroll (scroll-driven, mungkin bukan autoplay).
- FAQ accordion: item pertama terbuka default; item lain tidak dibuka.
- Cookie banner: kartu putih kanan bawah dengan "DECLINE" dan "ACCEPT" (tidak diklik).
- Varian header load pertama yang tercantum di DOM awal ("Home", "Work", "Capabilities", "About", "FAQ", "CONTACT") tidak terlihat di tampilan berikutnya.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Overlay loader biru hilang | Page load | Overlay biru terang full-screen dengan badge logomark putih dan teks "STRATEGIC DESIGN CONSULTANCY", "ESTD. 2026", "FINNIESTON, GLASGOW" menutupi viewport lalu hilang tanpa interaksi | tidak tercatat | V |
| 2 | Nav pill muncul saat scroll | Scroll | Tidak ada bar header di atas hero; nav pill tengah ("ABOUT" \| "WORK" \| logo \| "SERVICES" \| "CONTACT") muncul saat scroll | tidak tercatat | V |
| 3 | Frame video showreel/proyek berubah saat scroll | Scroll | Frame showreel berubah saat scroll (iklan minuman bersoda, scene keluarga 3D, botol parfum, frame bersepeda/King's College London) | tidak tercatat | V |
| 4 | Section ter-reveal saat scroll | Scroll masuk viewport | Section muncul saat di-scroll masuk ke tampilan | tidak tercatat | V |
| 5 | Item pertama FAQ terbuka default | Page load | Item pertama "Are you a brand studio, a product studio or a strategy partner?" ditampilkan terbuka secara default | tidak tercatat | V |
| 6 | Cookie banner muncul | Page load | Kartu putih kanan bawah (dialog "Cookie notice") muncul | tidak tercatat | V |
| 7 | Tombol "BUILD WITH US" | Klik tombol | Tujuan tidak diklik — tidak terverifikasi | 150ms (transition-colors, durasi default Tailwind, CSS) | B |
| 8 | Tombol "GET IN TOUCH" | Klik tombol | Tujuan tidak diklik — tidak terverifikasi | 150ms (transition-colors, durasi default Tailwind, CSS) | B |
| 9 | Nav "CONTACT"/"ABOUT"/"WORK"/"SERVICES" | Klik nav | Tujuan tidak diklik — tidak terverifikasi | tidak tercatat | B |
| 10 | Link sosial (LinkedIn, Instagram, X) | Klik link | Tujuan tidak dibuka — tidak terverifikasi | tidak tercatat | B |
| 11 | Link "Cookie Policy" | Klik link | Tidak diklik — tujuan tidak terverifikasi | tidak tercatat | B |
| 12 | Tombol play showreel | Klik play | Tidak diklik — showreel tidak diputar | tidak tercatat | B |
| 13 | Jawaban FAQ selain yang pertama | Klik item accordion | Item accordion tidak dibuka — jawaban tidak terverifikasi | tidak tercatat | B |
| 14 | Artikel karya link ke studi kasus | Klik artikel karya | Tidak ada link di DOM — apakah artikel link ke halaman studi kasus tidak terverifikasi | tidak tercatat | B |
| 15 | Durasi loader yang persis | Page load | Masih tampil beberapa detik setelah tiap load; durasi persis tidak di-timing | tidak tercatat | B |
| 16 | Autoplay dan durasi video | Otomatis | Autoplay tidak terverifikasi (frame berubah mengikuti scroll, mungkin scroll-driven); durasi tidak ditampilkan; media browser menandai "Unable to play media." | tidak tercatat | B |
| 17 | Varian header load pertama | Page load | Varian header di DOM awal ("Home", "Work", "Capabilities", "About", "FAQ", "CONTACT") tidak terlihat di tampilan berikutnya | tidak tercatat | B |
| 18 | Tombol cookie "ACCEPT" / "DECLINE" | Klik tombol | Tidak diklik — hasil tidak terverifikasi | tidak tercatat | B |
| 19 | Marquee bergerak | Otomatis saat halaman terlihat | TIDAK ADA marquee di situs ini | tidak tercatat | X |
| 20 | Carousel bergerak | Otomatis / klik | TIDAK ADA carousel di situs ini | tidak tercatat | X |
| 21 | Counter berdetak | Scroll masuk viewport | TIDAK ADA counter yang menghitung di situs ini | tidak tercatat | X |
| 22 | Efek typing | Page load | TIDAK ADA efek typing di situs ini | tidak tercatat | X |
| 23 | Form tampil / dikirim | Page load / submit | TIDAK ADA form di mana pun (homepage hanya tombol; /contact adalah 404 tanpa form) | tidak tercatat | X |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 12 gerakan. Tidak ada: 5 gerakan.

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## §9. ALUR

- Tidak ada form, keranjang, atau checkout di situs ini.
- Alur kontak: tombol "BUILD WITH US" / "GET IN TOUCH" — tujuan tidak diklik saat observasi.

## §10. RESPONSIF

- Observasi hanya desktop (1919×998). Layout tablet/mobile tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada harga, plan, atau mata uang di mana pun (statistik: "100+ projects", "more than 10 years", nomor perusahaan "SC861008").
- Tidak ada H1 teks (headline visual adalah gambar wordmark).
- Tidak ada form di mana pun.
- Tidak ada halaman pricing live; tidak ada halaman /work live.
- Tidak ada marquee, carousel, counter, atau efek typing.

## §12. YANG BELUM PASTI

- Tujuan "BUILD WITH US", "GET IN TOUCH", nav "CONTACT"/"ABOUT"/"WORK"/"SERVICES", link sosial (LinkedIn, Instagram, X), dan link "Cookie Policy"; showreel (tombol play tidak diklik); jawaban FAQ selain yang pertama (item accordion tidak dibuka); apakah artikel karya link ke halaman studi kasus (tidak ada link di DOM); durasi loader yang persis; state autoplay video dan durasi; dan varian header load pertama yang tercantum di DOM awal ("Home", "Work", "Capabilities", "About", "FAQ", "CONTACT") yang tidak terlihat di tampilan berikutnya — tidak diklik/dibuka/diuji.
- Nilai hex dan berat font persis tidak terverifikasi (perkiraan visual).
- Layout tablet/mobile tidak terverifikasi.
