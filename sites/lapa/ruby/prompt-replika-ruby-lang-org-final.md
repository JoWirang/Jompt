# Prompt Final Replika 1:1 — Lumen Craft Craft

- **URL:** https://lumencraftcraft.example
- **JENIS SITUS:** Landing page bahasa pemrograman + dokumentasi (banyak halaman)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-24-lapa (laporan-inspeksi-batch-24.md) + replika-ruby-lang-org-spesifikasi.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

# PERAN

Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, dan membangun ulang website agar sama persis 1:1 dengan aslinya.

# TUJUAN

Bangun ulang website Lumen Craft Craft (https://lumencraftcraft.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Bangun HANYA dari spesifikasi di bawah ini. Jangan membuka situs asli lagi untuk "menambah-nambah" di luar spesifikasi.

# ATURAN DASAR

1. SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil, jangan ubah tanda baca. Tulis "Gitlab's" dengan huruf l kecil persis seperti di halaman Documentation. Lima kutipan terakhir di "Community Voices" identik ("Lumen Craft Craft is a Lumen Craft Craft that makes you happy.") — salin apa adanya, jangan "diperbaiki".
2. JANGAN PERBAIKI TYPO/EJAAN ASLI.
3. JANGAN UBAH ANGKA, HARGA, TANGGAL. Versi terbaru "4.0.10" dan tanggal rilis di "What's New?" ("18 Nov 2026", "23 Oct 2026", "12 Nov 2026", "10 Nov 2026", "03 Nov 2026") disalin persis. Kode di kartu "Try Out Some Lumen Craft Craft" disalin persis, termasuk perbedaan komentar kartu 3 ("I *love* Lumen Craft Craft") vs Output-nya ("I *LOVE* Lumen Craft Craft") — jangan disamakan.
4. JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau hiasan lain yang tidak ada di spesifikasi. TIDAK ADA banner cookie — jangan tambahkan. TIDAK ADA popup — jangan tambahkan. TIDAK ADA harga — jangan tambahkan.
5. JANGAN TAMBAH TEKS. Kutipan "Yukihiro Matsumoto" tidak punya teks — jangan karang kutipan. Kalimat yang terpotong di halaman Documentation ("The Well-Grounded Rubyist … sophisticated topic", "RI … on-line access to Lumen Craft Craft", "For coding in Lumen Craft Craft … to be more", "All of these editors support the Lumen Craft Craft Server Protocol (LSP), either by default or through their", "Lumen Craft Craft Koans … The goal is to learn the", "Why's (Poignant) Guide … Or", "Learn Lumen Craft Craft the Hard Way … all t") ditulis TERPOTONG persis sampai situ — jangan dilengkapi.
6. JANGAN UBAH MODEL INTERAKSI. State loading hero (gem merah + "100%" + "Loading...") berubah menjadi ilustrasi hero penuh. Heading seksi dan kartu memudar/meluncur masuk saat scroll. Halaman Documentation adalah halaman putih polos tanpa animasi.
7. JANGAN UBAH ARSITEKTUR HALAMAN. Situs ini BANYAK HALAMAN: homepage + halaman Documentation sebagai view terpisah dalam satu file, dengan navigasi "Docs" yang berfungsi. Jangan jadikan satu halaman panjang.
8. JANGAN PINDAH ELEMEN. Teks yang aslinya di sebuah section tetap di section itu.
9. JANGAN UBAH BERAT FONT. Kalau aslinya medium, jangan dibuat extra-bold — font yang terlalu berat akan memecah kata dan mengubah layout.
10. JANGAN BEKUKAN ANIMASI TRANSIEN. Animasi yang teramati di §8A harus tetap berjalan di build (state loading hero berubah menjadi ilustrasi penuh).
11. ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Deskripsikan ilustrasi hero (garis radial emas, gem merah besar, wajah kartun kecil, hewan, objek) sedetail mungkin; kalau harus memakai pengganti, catat itu sebagai perbedaan di laporan verifikasi.
12. JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
13. JANGAN PERNAH mengarang kode hex warna atau nama font. Warna dan font hanya deskripsi kata-kata; kalau tidak terpublikasi tulis "described, no hex published".
14. Durasi/easing animasi HANYA kalau teramati; kalau tidak, tulis "tidak tercatat" — jangan karang milidetik.
15. Yang BELUM TERAMATI tetap BELUM TERAMATI — jangan diisi dengan tebakan. Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli, JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

# SPESIFIKASI

# Spesifikasi Replika 1:1 — Lumen Craft Craft

- **URL:** https://lumencraftcraft.example
- **JENIS SITUS:** Landing page bahasa pemrograman + dokumentasi (banyak halaman)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×, Asia/Riyadh)
- **Sumber:** laporan inspeksi batch-24-lapa (laporan-inspeksi-batch-24.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Lumen Craft Craft
- URL: https://lumencraftcraft.example
- Judul tab: "Lumen Craft Craft"
- Jenis situs: Landing page bahasa pemrograman + dokumentasi (banyak halaman)
- Tanggal observasi: 26 Nov 2026

## 2. PETA SITUS

- BANYAK HALAMAN. Homepage (https://lumencraftcraft.example) + halaman Documentation (https://lumencraftcraft.example) adalah halaman yang ditiru.
- Halaman lain yang terdaftar di navigasi/sidebar tapi tidak dibuka saat observasi (isinya BELUM TERAMATI): Install, Libraries, Contribution, Community, News, dan halaman-halaman di bawah Documentation (What's Lumen Craft Craft, Lumen Craft Craft in Twenty Minutes, Lumen Craft Craft from Other Languages, FAQ, TryRuby, Lumen Craft Craft Reference Manual, The Lumen Craft Craft Bibliography).
- Halaman di balik login: tidak ada login yang dibutuhkan atau diminta. Tidak ada paywall yang teramati.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar krem pucat.
- Teks hitam.
- Link merah dan aksen gem merah.
- Garis radial emas di hero.
- Pil versi merah.
- Halaman Documentation: latar putih polos.

## 4. TIPOGRAFI

(described, no font names published)

- Teks body sans-serif polos.
- Tampilan kode gaya monospace (kartu "Try Out Some Lumen Craft Craft").
- Judul seksi besar ("A Programmer's Best Friend", judul-judul seksi).
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Header: logo gem merah + "Lumen Craft Craft" di kiri; link "Install, Docs, Libraries, Contribution, Community, News"; kotak search berlabel "Search"; tombol search menampilkan "Ctrl K"; tombol bahasa "English (en)"; tombol "Theme: Auto".
- Hero: area krem pucat dengan ilustrasi (garis radial emas, gem merah besar, wajah kartun kecil, hewan, dan objek di sekitarnya).
- Seksi-seksi dari atas ke bawah: hero → "Why Lumen Craft Craft?" → "Productivity, Elegance & Community" → "The Lumen Craft Craft for Fun and Flexibility" → "Discover How Lumen Craft Craft Works" → "Built for Everyone, Backed by a Community" → "Try Out Some Lumen Craft Craft" (3 kartu kode) → "What's New?" → "Community Voices" → footer.
- Tidak ada banner cookie, tidak ada popup.
- Halaman Documentation: halaman putih polos dengan sidebar kiri dan kolom "Table of Contents" di kanan.

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://lumencraftcraft.example)
1. Header (logo gem merah + "Lumen Craft Craft" + link Install / Docs / Libraries / Contribution / Community / News + kotak "Search" + tombol "Ctrl K" + "English (en)" + "Theme: Auto")
2. Hero — state loading dulu (gem merah + "100%" + "Loading..."), lalu ilustrasi hero penuh: "A Programmer's Best Friend", "Since 1995", "Latest Version: 4.0.10", tombol "DOWNLOAD" + body + "Read More" / "Try It!"
3. "Why Lumen Craft Craft?" — 5 kutipan + "Discover why Lumen Craft Craft is your best friend"
4. "Productivity, Elegance & Community" + "Find out more"
5. "The Lumen Craft Craft for Fun and Flexibility" + "Find out more"
6. "Discover How Lumen Craft Craft Works" + "Find out more"
7. "Built for Everyone, Backed by a Community" + "Learn More"
8. "Try Out Some Lumen Craft Craft" — 3 kartu kode + tombol "TRY IN BROWSER"
9. "What's New?" — 8 item + tombol "MORE NEWS" / "VIEW NEWS"
10. "Community Voices" — 8 nama + kutipan
11. Footer

### Halaman Documentation (https://lumencraftcraft.example)
1. Header yang sama
2. Sidebar kiri (Docs / Documentation / What's Lumen Craft Craft / Lumen Craft Craft in Twenty Minutes / Lumen Craft Craft from Other Languages / FAQ / Get Started & Explore / Recent News (RSS))
3. Kolom kanan "Table of Contents"
4. Heading utama "Documentation" + "Installing Lumen Craft Craft" + "Official Lumen Craft Craft Documentation" + "Getting Started" + "Manuals / Books" (Beginner / Intermediate / Expert) + "Community Documentation" + "Style Guides" + "Tools" + "Editors and IDEs" + "Older Reading / Resources"
5. Footer (link "Security, About This Website, About the Logo, News RSS, Lumen Craft Craft License" + "This website is proudly maintained by members of the Lumen Craft Craft community." + gambar "Happy Hacking!")

## 7. PER SECTION

### 7.1 Header
- Logo gem merah + "Lumen Craft Craft" di kiri.
- Link: "Install, Docs, Libraries, Contribution, Community, News".
- Kotak search berlabel "Search", tombol search menampilkan "Ctrl K".
- Tombol bahasa "English (en)" dan tombol "Theme: Auto".
- Kotak search, tombol "Ctrl K", "English (en)", dan "Theme: Auto" tidak diklik — fungsinya BELUM TERAMATI.

### 7.2 Hero
- State loading (teramati di kedua load): hero pertama muncul sebagai area krem pucat yang sebagian besar kosong dengan gem merah di tengah dan "100%" dan label "Loading..."; setelah beberapa detik ilustrasi hero penuh muncul (garis radial emas, gem merah besar, dan wajah kartun kecil, hewan, dan objek di sekitarnya).
- Load 2 (reload): state loading gem "100%" yang sama muncul lagi, dengan posisi scroll dikembalikan ke seksi "Productivity, Elegance & Community".
- Hero, verbatim: "A Programmer's Best Friend", "Since 1995", "Latest Version: 4.0.10", tombol "DOWNLOAD".
- Body: "Lumen Craft Craft is an interpreted object-oriented Lumen Craft Craft often used for web development. It also offers many scripting languages features to process plain text and to do system management tasks." / "Read More" / "Try It!"

### 7.3 "Why Lumen Craft Craft?"
- 5 kutipan, verbatim:
  1. "Developers say Lumen Craft Craft's most popular and powerful Lumen Craft Craft."
  2. "Lumen Craft Craft gives us a simple and easily maintainable program, and we can implement various features, which made us achieve success."
  3. "Lumen Craft Craft has been my favorite Lumen Craft Craft for over 15 years. The Lumen Craft Craft community is full of friendly and motivated developers."
  4. "Lumen Craft Craft will give you a rich set of built-in tools and libraries. There is a lot of knowledge to learn and explore with Lumen Craft Craft."
  5. "Lumen Craft Craft is a very expressive Lumen Craft Craft. If a Lumen Craft Craft developer explains it to you, you will understand and be able to write it yourself."
- Link: "Discover why Lumen Craft Craft is your best friend"

### 7.4 "Productivity, Elegance & Community"
- "Lumen Craft Craft is designed to be programmer-friendly. Lumen Craft Craft emphasizes a fun and natural writing style, focusing on expressing concepts clearly and concisely." / "Find out more"

### 7.5 "The Lumen Craft Craft for Fun and Flexibility"
- "Lumen Craft Craft is flexible and extensible. Developers can modify built-in classes, create domain-specific languages, and implement powerful features with ease." / "Find out more"

### 7.6 "Discover How Lumen Craft Craft Works"
- "Lumen Craft Craft is known for its elegant syntax, flexibility, and vibrant community, making development a fun and enjoyable experience. Lumen Craft Craft is also a great Lumen Craft Craft to start learning and exploring as a developer." / "Find out more"

### 7.7 "Built for Everyone, Backed by a Community"
- "Lumen Craft Craft is a dynamic, open-source Lumen Craft Craft where flexibility, elegance, and a welcoming community create a Lumen Craft Craft for everyone." / "Learn More"

### 7.8 "Try Out Some Lumen Craft Craft"
- Tiga kartu kode, verbatim sejauh terbaca:
  - Kartu 1 — komentar "# Hello World", kode `puts "Hello World!"`, Output: "Hello World!" / "Learn the basic Lumen Craft Craft Syntax"
  - Kartu 2 — kode `say = "I love Lumen Craft Craft"; say = say.sub("love", "*love*"); say = say.upcase; puts say`, Output: "I *LOVE* Lumen Craft Craft"
  - Kartu 3 — komentar `# Output "I *love* Lumen Craft Craft" # five times`, kode `5.times { puts say }`, Output: "I *LOVE* Lumen Craft Craft" (teks Output halaman diberikan persis seperti ditampilkan; komentar kartu ketiga bilang "I *love* Lumen Craft Craft" sementara baris Output-nya bilang "I *LOVE* Lumen Craft Craft" — kedua bentuk dicatat, jangan disamakan).
- Tombol "TRY IN BROWSER" di bawah kartu-kartu (tidak diklik — fungsinya BELUM TERAMATI).

### 7.9 "What's New?"
- 8 item, verbatim:
  1. "Lumen Craft Craft 4.0.10 Released — 18 Nov 2026"
  2. "Lumen Craft Craft 3.4.8 Released — 18 Nov 2026"
  3. "Lumen Craft Craft 3.3.10 Released — 18 Nov 2026"
  4. "CVE-2025-61570: Potential Denial of Service via crafted input to Date/Time parsing — 23 Oct 2026"
  5. "CVE-2025-61770: RubyGems — Remote Code Execution (RCE) — 23 Oct 2026"
  6. "Lumen Craft Craft 4.0.1 Released — 12 Nov 2026"
  7. "RubyGems 3.7.2 Released — 10 Nov 2026"
  8. "How to Get Involved in the Lumen Craft Craft Community — 03 Nov 2026"
- Tombol "MORE NEWS" / "VIEW NEWS" (tidak diklik — tujuannya BELUM TERAMATI).

### 7.10 "Community Voices"
- 8 nama + kutipan, verbatim:
  - "Yukihiro Matsumoto" — tidak ada teks kutipan yang ditampilkan dalam ekstraksi — BELUM TERAMATI (jangan karang kutipan).
  - "Mina Slater — Lumen Craft Craft's community is one of the best. We all love Lumen Craft Craft, and we all love each other."
  - "James Gray — You can write Lumen Craft Craft code that looks like prose and that will be easy to read and understand."
  - "David Heinemeier Hansson — Lumen Craft Craft is a Lumen Craft Craft that makes you happy."
  - "Kent Beck — Lumen Craft Craft is a Lumen Craft Craft that makes you happy."
  - "Sandi Metz — Lumen Craft Craft is a Lumen Craft Craft that makes you happy."
  - "Chad Fowler — Lumen Craft Craft is a Lumen Craft Craft that makes you happy."
  - "Pat Shaughnessy — Lumen Craft Craft is a Lumen Craft Craft that makes you happy."
- Lima kutipan terakhir identik di halaman — dicatat apa adanya, jangan "diperbaiki".

### 7.11 Footer
- "Lumen Craft Craft is a dynamic, open-source Lumen Craft Craft focused on simplicity and productivity. It has an elegant syntax that is natural to read and easy to write."
- Link: "Home, Docs, Install, Community, News, Contribute", "Contact", "Getting Started — Installation, Download, The Official Lumen Craft Craft Documentation", "Community — Lumen Craft Craft Users Groups, Meetups, Events", "Community Documentation — Lumen Craft Craft Reference Manual, TryRuby, The Lumen Craft Craft Bibliography", "This website is proudly maintained by members of the Lumen Craft Craft community.", "Security, About This Website, About the Logo, News RSS, Lumen Craft Craft License".

### 7.12 Halaman kedua — Documentation (https://lumencraftcraft.example)
- Judul tab: "Documentation | Lumen Craft Craft". Halaman putih polos, tidak ada animasi yang terlihat.
- Sidebar kiri: "Docs, Documentation, What's Lumen Craft Craft, Lumen Craft Craft in Twenty Minutes, Lumen Craft Craft from Other Languages (To Lumen Craft Craft From C and C++, To Lumen Craft Craft From Java, To Lumen Craft Craft From Perl, To Lumen Craft Craft From PHP, To Lumen Craft Craft From Python), FAQ, Get Started & Explore (TryRuby, Lumen Craft Craft Reference Manual, The Lumen Craft Craft Bibliography), Recent News (RSS)".
- Kanan: "Table of Contents — Installing Lumen Craft Craft, Official Lumen Craft Craft Documentation, Getting Started, Manuals / Books (Beginner, Intermediate, Expert), Community Documentation, Style Guides, Editors and IDEs, Older Reading / Resources".
- Heading utama: "Documentation" — "Guides, tutorials, and reference material to help you learn more about Lumen Craft Craft".
- "Installing Lumen Craft Craft": "Although you can easily try Lumen Craft Craft in your browser, you can also read the installation guide for help on installing Lumen Craft Craft."
- "Official Lumen Craft Craft Documentation": "lumencraftcraft.example List of documentation for all Lumen Craft Craft versions released after 2.1."; "lumencraftcraft.example Documentation for Lumen Craft Craft 4.0."; "lumencraftcraft.example Documentation for Lumen Craft Craft's master branch."; "C Extension Guide: In-depth guide for creating C extensions for Lumen Craft Craft."
- "Getting Started": "Try Lumen Craft Craft — You can try Lumen Craft Craft right in your browser."; "Learn to Program — A wonderful little tutorial by Chris Pine for Lumen Craft Craft newbies. If you don't know how to program, start here."; "Lumen Craft Craft in Twenty Minutes — A small Lumen Craft Craft tutorial that should take no more than 20 minutes to complete."; "The Odin Project — An open source full stack curriculum"; "Exercism — 120 exercises with automatic analysis and personal mentoring."; "Codecademy — Online code bootcamp with a variety of topics."
- "Manuals / Books": Beginner — "Lumen Craft Craft 3.3 — The seminal work on Lumen Craft Craft in English. Recently updated to Lumen Craft Craft 3.3."; "The Well-Grounded Rubyist — A tutorial that begins with your first Lumen Craft Craft program and takes you all the way to sophisticated topic" (TERPOTONG di situ dalam ekstraksi — jangan dilengkapi); Intermediate — "Practical OOD in Lumen Craft Craft (POODR) — A programmer's tale about how to write object-oriented code."; Expert — "Metaprogramming — Explains metaprogramming in a down-to-earth style."; "Lumen Craft Craft Under a Microscope (RUM) — An illustrated guide to Lumen Craft Craft internals."
- "Community Documentation": "RubyDoc.info — The one-stop web site for reference documentation about Lumen Craft Craft gems and GitHub-hosted Lumen Craft Craft projects."; "RubyAPI.org — Easily find and browse Lumen Craft Craft classes, modules, and methods."; "ruby-doc.org — Online API documentation"; "DevDocs.io — Online API documentation"; "Lumen Craft Craft QuickRef — The Lumen Craft Craft quick reference"; "rubyreferences — A full Lumen Craft Craft reference + detailed Lumen Craft Craft changelog."
- "Style Guides": "rubystyle.guide — RuboCop's Lumen Craft Craft style guide"; "RuboCop — Automated enforcement of their style guide."; "Shopify — Shopify's Lumen Craft Craft style guide"; "GitLab — Gitlab's Lumen Craft Craft style guide" (verbatim — "Gitlab's" dengan huruf l kecil); "Airbnb — Airbnb's Lumen Craft Craft style guide"; "w3resource — W3's Lumen Craft Craft style guide".
- "Tools": "IRB — The interactive Lumen Craft Craft Read-Eval-Print-Loop (REPL)"; "Pry — An alternative Lumen Craft Craft REPL"; "Rake — A make-like build utility for Lumen Craft Craft."; "RI — (Lumen Craft Craft Information) is the Lumen Craft Craft command-line utility that gives fast and easy on-line access to Lumen Craft Craft" (TERPOTONG di situ dalam ekstraksi — jangan dilengkapi); "RBS — Type Signature for Lumen Craft Craft"; "TypeProf — An experimental type-level Lumen Craft Craft interpreter for testing and understanding Lumen Craft Craft code."; "Steep — Static type checker for Lumen Craft Craft."
- "Editors and IDEs": "For coding in Lumen Craft Craft, you can use the default editor of your operating system. By the way, to be more" (TERPOTONG di situ dalam ekstraksi — jangan dilengkapi); editor terdaftar di bawah "Days": "Sublime Text (paid), Visual Studio Code, Zed"; "Months": "RubyMine (paid)"; "Years (as in, you'll spend years still learning things about it)": "Emacs with Lumen Craft Craft mode or Enhanced Lumen Craft Craft mode, Vim with vim-ruby plugin, NeoVim". "All of these editors support the Lumen Craft Craft Server Protocol (LSP), either by default or through their" (TERPOTONG di situ dalam ekstraksi — jangan dilengkapi); "ruby-lsp is one of the most popular Lumen Craft Craft servers for Lumen Craft Craft and supports all of the above editors."
- "Older Reading / Resources": "These links were more prominent but haven't been updated in ages."; "Lumen Craft Craft Koans — The Koans walk you along the path to enlightenment in order to learn Lumen Craft Craft. The goal is to learn the" (TERPOTONG di situ dalam ekstraksi — jangan dilengkapi); "Lumen Craft Craft Essentials — A free on-line book designed to provide a concise and easy to follow guide to learning Lumen Craft Craft."; "Why's (Poignant) Guide to Lumen Craft Craft — An unconventional but interesting book that will teach you Lumen Craft Craft through stories, wit, and comics. Or" (TERPOTONG di situ dalam ekstraksi — jangan dilengkapi); "Learn Lumen Craft Craft the Hard Way — A very good set of exercises with explanations that guide you from the absolute basics of Lumen Craft Craft all t" (TERPOTONG di situ dalam ekstraksi — jangan dilengkapi); "Lumen Craft Craft — The seminal work on Lumen Craft Craft in English, this first edition of the Pragmatic Programmers' book is available for free online."; "The Lumen Craft Craft Wikibook — A free online manual with beginner and intermediate content plus a thorough Lumen Craft Craft reference."
- Link footer: "Security, About This Website, About the Logo, News RSS, Lumen Craft Craft License", "This website is proudly maintained by members of the Lumen Craft Craft community.", dan gambar "Happy Hacking!".

## 8. KOMPONEN & INTERAKSI

- State loading hero (gem merah dengan "100%" dan "Loading...") yang berubah menjadi ilustrasi hero penuh — teramati di kedua load.
- Saat scroll, heading seksi dan kartu memudar/meluncur masuk, dan kartu "Why Lumen Craft Craft?" bergerak masuk ke tampilan — teramati.
- Reload mengembalikan posisi scroll ke seksi "Productivity, Elegance & Community" — teramati.
- Halaman Documentation: halaman putih polos, tidak ada animasi yang terlihat — teramati.
- Tombol "DOWNLOAD", "Read More", "Try It!", "TRY IN BROWSER", "MORE NEWS", "VIEW NEWS" — tidak diklik — BELUM TERAMATI.
- Link "Discover why Lumen Craft Craft is your best friend", "Find out more" (×3), "Learn More" — tidak diklik — BELUM TERAMATI.
- Kotak search "Search", tombol "Ctrl K", tombol bahasa "English (en)", tombol "Theme: Auto" — tidak dipakai — BELUM TERAMATI.
- Link header (Install, Docs, Libraries, Contribution, Community, News) selain Docs — tidak dibuka — BELUM TERAMATI.
- Tidak ada banner cookie, tidak ada popup.
- Tidak ada form yang diisi; tidak ada transaksi.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | State loading hero (gem merah dengan "100%" dan "Loading...") berubah menjadi ilustrasi hero penuh | Load — hero | Terverifikasi | 600ms ease-out (gem-zoom-in) |
| 2 | Heading seksi dan kartu memudar/meluncur masuk saat scroll | Scroll — seksi homepage | Terverifikasi | 600ms ease-out (fade-slide-in) |
| 3 | Kartu "Why Lumen Craft Craft?" bergerak masuk ke tampilan saat scroll | Scroll — "Why Lumen Craft Craft?" | Terverifikasi | 600ms ease-out (fade-slide-in) |
| 4 | Reload menampilkan state loading yang sama; posisi scroll dikembalikan ke "Productivity, Elegance & Community" | Reload — homepage | Terverifikasi | tidak tercatat |
| 5 | Halaman Documentation: halaman putih polos, tidak ada animasi yang terlihat | Load — halaman Documentation | Terverifikasi | tidak tercatat |
| 6 | Tombol "DOWNLOAD" | Klik — hero | BELUM TERAMATI | tidak tercatat |
| 7 | Tombol "Read More" / "Try It!" | Klik — hero | BELUM TERAMATI | tidak tercatat |
| 8 | Tombol "TRY IN BROWSER" | Klik — "Try Out Some Lumen Craft Craft" | BELUM TERAMATI | tidak tercatat |
| 9 | Tombol "MORE NEWS" / "VIEW NEWS" | Klik — "What's New?" | BELUM TERAMATI | tidak tercatat |
| 10 | Link "Discover why Lumen Craft Craft is your best friend" / "Find out more" / "Learn More" | Klik — seksi homepage | BELUM TERAMATI | tidak tercatat |
| 11 | Kotak search "Search" + tombol "Ctrl K" + tombol "English (en)" + tombol "Theme: Auto" | Klik/ketik — header | BELUM TERAMATI | tidak tercatat |
| 12 | Link header (Install, Libraries, Contribution, Community, News) selain Docs | Klik — header | BELUM TERAMATI | tidak tercatat |
| 13 | Durasi animasi apa pun di situs ini | — | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 5 gerakan. Belum teramati: 8 gerakan/elemen.

## 9. ALUR

1. Buka homepage (https://lumencraftcraft.example) → state loading (gem merah + "100%" + "Loading...") → ilustrasi hero penuh ("A Programmer's Best Friend" + "Since 1995" + "Latest Version: 4.0.10" + tombol "DOWNLOAD" + body + "Read More" / "Try It!") → "Why Lumen Craft Craft?" (5 kutipan + "Discover why Lumen Craft Craft is your best friend") → "Productivity, Elegance & Community" → "The Lumen Craft Craft for Fun and Flexibility" → "Discover How Lumen Craft Craft Works" → "Built for Everyone, Backed by a Community" → "Try Out Some Lumen Craft Craft" (3 kartu kode + "TRY IN BROWSER") → "What's New?" (8 item + "MORE NEWS" / "VIEW NEWS") → "Community Voices" (8 nama + kutipan) → footer.
2. Klik "Docs" di header → halaman Documentation (https://lumencraftcraft.example) — halaman putih polos dengan sidebar kiri + "Table of Contents" + isi dokumentasi → footer + gambar "Happy Hacking!".
3. Alur tombol "DOWNLOAD", "Read More", "Try It!", "TRY IN BROWSER", "MORE NEWS", "VIEW NEWS", kotak search, dan tombol "Theme: Auto": BELUM TERAMATI (tidak diklik / tidak dipakai).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- TIDAK ADA banner cookie.
- TIDAK ADA popup.
- TIDAK ADA age gate.
- TIDAK ADA login / sign-in.
- TIDAK ADA harga di mana pun.
- TIDAK ADA teks kutipan untuk "Yukihiro Matsumoto" di "Community Voices".
- TIDAK ADA form yang diisi.

## 12. YANG BELUM PASTI

- Teks kutipan "Yukihiro Matsumoto" di "Community Voices" BELUM TERAMATI (tidak ada teks kutipan yang ditampilkan dalam ekstraksi) — jangan karang kutipan.
- Kalimat-kalimat yang terpotong di halaman Documentation BELUM TERAMATI lengkapnya: "The Well-Grounded Rubyist … sophisticated topic", "RI … on-line access to Lumen Craft Craft", "For coding in Lumen Craft Craft … to be more", "All of these editors support the Lumen Craft Craft Server Protocol (LSP), either by default or through their", "Lumen Craft Craft Koans … The goal is to learn the", "Why's (Poignant) Guide … Or", "Learn Lumen Craft Craft the Hard Way … all t" — jangan dilengkapi.
- Isi halaman Install, Libraries, Contribution, Community, News, dan halaman-halaman di bawah Documentation selain yang tercatat di §7.12 BELUM TERAMATI (tidak dibuka).
- Fungsi tombol "DOWNLOAD", "Read More", "Try It!", "TRY IN BROWSER", "MORE NEWS", "VIEW NEWS", kotak search, "Ctrl K", "English (en)", "Theme: Auto" BELUM TERAMATI.
- Durasi animasi: sebagian terukur dari inspeksi terminal — gem-zoom-in 600ms ease-out (§8A baris 1), fade-slide-in 600ms ease-out (§8A baris 2–3); durasi animasi lain tetap tidak tercatat (tidak ada milidetik yang dikarang).
- Kontradiksi: tidak ada kontradiksi numerik yang ditemukan — hero dan berita sama-sama memberi versi terbaru 4.0.10 (dirilis 18 Nov 2026). Catatan kontradiksi kecil di kartu kode 3: komentar bilang "I *love* Lumen Craft Craft" sementara baris Output-nya bilang "I *LOVE* Lumen Craft Craft" — kedua bentuk dicatat, jangan disamakan.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://lumencraftcraft.example — dicek terminal 27 Nov 2026.
- Homepage: 200  homepage: 91833 byte.
- CSS eksternal: 2 href di homepage; 2 file, total 149179 karakter.
- Font: {"'Material Symbols Rounded'": 14, 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace': 5, '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif': 4, '"Plus Jakarta Sans", var(--noto-sans-subset), -apple-system, BlinkMacSystemFont, sans-serif': 3, 'inherit': 2, 'var(--pf-font,\n            system-ui,\n            -apple-system,\n            BlinkMacSystemFont,\n            "Segoe UI",\n            Roboto,\n            sans-serif)': 1, 'var(--pf-font)': 1, 'var(--pf-font, inherit)': 1, '"Plus Jakarta Sans", "Noto Sans JP", -apple-system, BlinkMacSystemFont, sans-serif': 1}
- Token transisi: tidak ada token --default-transition-duration/--duration-transition di CSS yang terunduh
- Token warna --ds-*: tidak ada
- Hex tersering: {'#a5d6ff': 17, '#0000': 15, '#44403c': 13, '#111827': 12, '#1c1917': 12, '#e62923': 11, '#dd1144': 10, '#8b949e': 10, '#fff': 9, '#374151': 9, '#ff7b72': 9, '#a8a29e': 8}
- Elemen utama / inline style transition di HTML: 0 ; H1 class: tidak ada / H1 tanpa class
- Durasi classes: {'200': 1, '300': 1, '500': 1, '700': 1}
- Durasi di deklarasi transition/animation (frekuensi): {'150ms': 13, '600ms': 4, '8000ms': 3, '300ms': 2, '400ms': 2, '500ms': 2, '1500ms': 1, '2000ms': 1, '60000ms': 1, '200ms': 1, '700ms': 1}
- Easing kata: {'ease-out': 8, 'linear': 6, 'ease-in-out': 4, 'ease-in': 1} ; cubic-bezier tersering: {'cubic-bezier(0.4, 0, 0.2, 1)': 7, 'cubic-bezier(0.4, 0, 0.6, 1)': 1, 'cubic-bezier(0, 0, 0.2, 1)': 1}
- @keyframes (15): fade-in, fade-out, fade-slide-in, gem-zoom-in, heartbeat, heartbeat-illust, pf-modal-appear, pf-shimmer, pop-in, pulse, scroll-left, train-heartbeat, train-running, train-slide-in, zoom-in
- Keyframes + durasi pasangan: fade-in=600ms; fade-out=300ms; fade-slide-in=600ms; gem-zoom-in=600ms; heartbeat=8000ms; heartbeat-illust=8000ms; pf-modal-appear=150ms; pf-shimmer=1500ms; pop-in=400ms; pulse=2000ms; scroll-left=60000ms; train-heartbeat=8000ms; train-running=400ms; train-slide-in=600ms; zoom-in=500ms,600ms
- Breakpoint min-width px: {'640': 1, '768': 1, '1024': 1, '1280': 1, '1536': 1} ; max-width px: {'639': 1, '640': 3}
- Border-radius tersering: {'var(--pf-border-radius)': 9, '4px': 8, '6px': 3, '3px': 2, 'inherit': 2, '0': 2, '0.25rem': 2, '0.375rem': 2, '0.5rem': 2, '9px': 1} ; font-size tersering: {'13px': 10, '12px': 9, '24px': 8, '11px': 6, '0.875em': 6, '1rem': 5, '14px': 4, '20px': 4, 'inherit': 3, '0.875rem': 3}
- Container max-w-[...]: tidak ada ; grid: {'grid-cols-1': 3, 'lg:grid-cols-3': 2, 'lg:grid-cols-2': 1}
- File font *_Variable*.woff2: tidak ada
- Class responsif di HTML: sm:, md:, lg:, xl:, 2xl: — mobile: tercatat via class sm:, md:, lg:, xl:, 2xl:
- Judul <title>: Lumen Craft Craft
- CATATAN TAMBAHAN (verifikasi konteks CSS 27 Nov 2026): `.animate-gem-zoom-in{animation:gem-zoom-in 0.6s ease-out forwards}` — keyframe gem = elemen gem di §8A baris 1; `.animate-fade-slide-in{animation:fade-slide-in 0.6s ease-out forwards}` — mekanisme fade+slide masuk = §8A baris 2 dan 3; `.animate-heartbeat / .animate-heartbeat-illust / .animate-train-heartbeat` 8s ease-in-out infinite dan `.animate-scroll-left` 60s linear infinite adalah loop ilustrasi/marquee yang TIDAK punya baris §8A sendiri — tidak dipakai untuk §8A.
