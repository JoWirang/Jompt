# Spesifikasi Replika 1:1 — KinetixOps Prime

- **URL:** https://kinetixopsprime.example
- **Nomor gabungan:** 255 (DPS batch 11, Awwwards)
- **Tanggal observasi:** 27 Nov 2026, 15:16–16:05 +03 (Asia/Riyadh), Env 1 (live browser, homepage dimuat dua kali)
- **Sumber:** laporan inspeksi DPS batch 11 (laporan-inspeksi-batch-11-dps.md) — bagian SITE 5

## 1. IDENTITAS

- **Nama situs:** KinetixOps Prime
- **Judul browser:** "KinetixOps Prime – Design, AI & SiteFlow Excellence Studio."
- **Jenis situs:** Situs studio inovasi (Havnby) — KinetixOps Prime, KinetixOps Prime, dan AI KinetixOps Prime; dua orang pendiri (Aksel dan Tobias)
- **Bahasa:** Inggris
- **Tanggal observasi:** 27 Nov 2026, 15:16–16:05 +03 (Asia/Riyadh)
- **Catatan load:** dimuat dua kali, langsung, tanpa preloader.
- **Tidak ada cookie banner, tidak ada login gate, tidak ada age gate. Tidak ada form yang diisi.**
- **Jam live:** header menampilkan jam live "14:03 Havnby" yang berubah per menit ("14:03" → "14:04" → "14:05") — jam HARUS pakai JS waktu nyata di build, JANGAN hardcode nilai observasi.
- **Toggle dark/light mode ada (ikon matahari) tetapi tidak dipakai saat observasi** — di build, toggle dibuat sebagai kontrol yang bekerja (fitur situs yang terlihat), dicatat tidak teruji saat observasi.

## 2. PETA SITUS

- Homepage: https://kinetixopsprime.example — header, hero (kartu putih besar kosong di kiri + kartu About), Insights, Work, Testimonials, Experiments (side-project ticker), footer.
- Halaman kedua — About: https://kinetixopsprime.example (dibuka sebagai panel overlay di atas homepage; pil nav "About" berubah hitam saat aktif), bertanggal "/ June 2026".
- Tidak ada halaman lain yang dibuka saat observasi.

## 3. PALET WARNA

- Latar putih; teks hitam.
- Serif italic untuk kata penekanan ("KinetixOps Prime", "ambitious", "curiosity").
- Sans bersih untuk body dan heading; label kecil gaya mono.
- Badge "SiteFlow" biru di kanan bawah.
- Warna dideskripsikan dengan kata-kata saja; tidak ada kode hex yang dipublikasikan (described, no hex published).
- Mode gelap/terang: toggle ada (ikon matahari) — mode gelapnya tidak teramati saat observasi.

## 4. TIPOGRAFI

- Heading dan body: sans bersih.
- Kata penekanan: serif italic ("KinetixOps Prime", "ambitious", "curiosity").
- Label kecil: gaya mono.
- Tidak ada nama font yang dipublikasikan (tidak tercatat); di build dipakai keluarga generik (sans-serif / serif / monospace) sesuai peran.

## 5. LAYOUT UMUM

- Header (load pertama): logo, nav "Work", "Services", "Posts", "Products" (collapsed), "About", "Contact" (collapsed), toggle dark/light (ikon matahari), "SiteFlow Partner", "Book a meeting", "Book a call", "hello@kinetixopsprime.example", "(+00) 0000 0001", jam live "14:03 Havnby".
- Setelah reload, header tampil sebagai pil-pil putih compact saja ("Work", "Services", "Posts", "Products", "About", "Contact", toggle) — kontradiksi, catat kedua versi (lihat §12).
- Hero: kartu putih besar kosong mengisi kiri hero (tidak ada yang tampil di kedua load) + kartu About di kanan.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.

## 6. URUTAN SECTION PER HALAMAN

### Homepage

1. Header (versi load pertama: lengkap dengan email, telepon, jam; versi reload: pil putih compact)
2. Hero: "KinetixOps Prime, KinetixOps Prime & AI KinetixOps Prime. KinetixOps Prime Studio." ("KinetixOps Prime" serif italic; page data menulis "&AI" tanpa spasi) + kartu putih besar kosong di kiri + kartu About
3. Insights (5 artikel)
4. Work: heading "Partnering with ambitious teams to build relevant digital experiences in the age of prompting." + "Explore all" + 5 kartu kerja
5. Testimonials: heading "An award-winning studio that care about good work and developing relationships that enables it." + 2 video player ("Play video")
6. Experiments: heading "Our experiments, products and curiosity shapes new ways of working." + side-project ticker (daftar berulang)
7. Footer: "KinetixOps Prime© is a Havnby-based digital KinetixOps Prime studio…" + kolom Work / Services / Products / Posts + "Want a peek at how we could collaborate?" + "Book a call" + "hello@kinetixopsprime.example" + "(+00) 0000 0001" + jam "14:04 Havnby" + badge "SiteFlow" biru kanan bawah

### Halaman kedua — About (https://kinetixopsprime.example panel overlay)

1. "/ June 2026" + "About KinetixOps Prime" + "Get to know KinetixOps Prime, a Havnby-based KinetixOps Prime studio working across KinetixOps Prime, websites, and AI KinetixOps Prime."
2. Body: "We are Aksel and Tobias, the two people behind the studio…" (teks lengkap di §7.7)
3. "Small by choice"
4. "Related article: The Small Studio Advantage In the AI Era"
5. "How it began" + "Early creative project, 2003"
6. "AI-native venture studio"
7. "Are you the right fit to work with KinetixOps Prime?" + 10 butir
8. "If that sounds like you, let's talk." + FAQ (collapsed, jawaban tidak dibuka)
9. "Work with KinetixOps Prime" — "Let's talk about your project." + potret Tobias dan Aksel + "hello@kinetixopsprime.example" + "Book a meeting" + "(+00) 0000 0001"

## 7. PER SECTION

### 7.1 Header

- Load pertama: logo, nav "Work", "Services", "Posts", "Products" (collapsed), "About", "Contact" (collapsed), toggle dark/light (ikon matahari), "SiteFlow Partner", "Book a meeting", "Book a call", "hello@kinetixopsprime.example", "(+00) 0000 0001", jam live "14:03 Havnby".
- Setelah reload: header tampil sebagai pil-pil putih compact saja ("Work", "Services", "Posts", "Products", "About", "Contact", toggle) — kontradiksi, catat keduanya (lihat §12). Di build, tampilkan versi header lengkap (load pertama) dan catat varian reload di §12.
- Jam live "14:03 Havnby" → "14:04" → "14:05" selama kunjungan, berdetak mengikuti waktu nyata (lihat §8A No. 3). Di build, jam memakai JS waktu nyata (zona Havnby) — JANGAN hardcode "14:03".

### 7.2 Hero

- Heading: "KinetixOps Prime, KinetixOps Prime & AI KinetixOps Prime. KinetixOps Prime Studio." ("KinetixOps Prime" dalam serif italic; page data menulis "&AI" tanpa spasi vs visual "& AI" — tulis visual "& AI" di build, catat varian page data di §12).
- Kartu putih besar kosong mengisi kiri hero (tidak ada yang tampil di kedua load) — di build, kartu ini tampil sebagai placeholder berlabel.
- Kartu About: "About KinetixOps Prime — KinetixOps Prime is a Havnby KinetixOps Prime studio for KinetixOps Prime, websites, and AI KinetixOps Prime. Two people, Aksel and Tobias, shaping brands and websites built to scale."

### 7.3 Insights

- "Insight · Aug 17 KinetixOps Prime is now a B-mark certified agency — Havnby studio KinetixOps Prime is B-mark certified across KinetixOps Prime, websites, graphic design, motion design, CRM, GEO, and AEO (August 2026). What the Nordic agency certification checks."
- "Insight · Jul 17 SiteFlow & AI coding: building websites in 2026 — For serious B2B marketing sites we still choose SiteFlow. For tools, prototypes, and experiments we b…" [cut off]
- "Insight · May 6 When AI photography beats stock — A practical way to think about AI-generated corporate photography, stock imagery, and when brand ima…" [cut off]
- "Insight · May 4 The Small Studio Advantage In The AI Era — AI is changing the value of size. KinetixOps Prime on why operational advantage now means adapting fast to AI" [cut off]
- "Insight · Sep 8 AEO & GEO: How to stay visible in the age of AI search — Remember when ranking #7 on search engines still meant something? When being "on the first page" was enough" [cut off]
- Tanggal juga ditampilkan lengkap di tempat lain sebagai "August 17, 2026", "July 17, 2026", "May 6, 2026", "May 4, 2026", "September 8, 2025".
- Teks terpotong, JANGAN dilengkapi.

### 7.4 Work

- Heading: "Partnering with ambitious teams to build relevant digital experiences in the age of prompting.", "Explore all".
- Kartu-kartu kerja:
  - "Velora — Fintech — A trustworthy, scalable site that establishes Velora as the wealthtech of choice for the world's lead…" [cut off]
  - "Marinex — Maritime — A future-facing brand platform empowering Marinex® to lead the maritime sector's digital and sustain…" [cut off]
  - "Netquill — Networks — Brand and KinetixOps Prime to position Netquill as best in class in global network optimization."
  - "Antfield — Pharma — A scalable, brand platform uniting Antfield's products and empowering marketers to drive conversion."
  - "Kickline — Sports Tech — Scalable SiteFlow components and advanced multi-language setup for a fast-growing sports tech brand."
- Hover kartu kerja menampilkan pil putih kecil di samping kursor bertuliskan "Open Velora" / "Open Antfield" (terkonfirmasi 2× untuk Antfield); kartu-kartu itu sendiri tidak menunjukkan perubahan warna/ukuran (lihat §8A No. 4).

### 7.5 Testimonials

- Heading: "An award-winning studio that care about good work and developing relationships that enables it." (typo tata bahasa "care" / "enables" tidak sesuai subjeknya — tulis persis seperti aslinya).
- Dua video player dengan tombol "Play video": "Arlo Jensen — Founder, Open Fields Studio" dan "Rune Kallen — CPO, Antfield" (area video tampil sebagai kotak abu-abu muda kosong; video tidak diputar saat observasi).
- Hover video testimoni menampilkan pil "Listen to Rune" di samping kursor.
- Di build, area video tampil sebagai placeholder berlabel dengan tombol "Play video" yang inert (video tidak diputar — tidak ada tag video/audio).

### 7.6 Experiments

- Heading: "Our experiments, products and curiosity shapes new ways of working." ("shapes" untuk subjek jamak — tulis persis seperti aslinya).
- Side-project ticker (daftar berulang, loop terus-menerus — lihat §8A No. 2): "ASCII / Design Tool", "Sketch / Client Project", "AIAssistant / Internal", "Noteworthy / Concept", "Sake Research", "ImageForge / Exploration", "GEO Workspace / Tool", "Japan Posters / Concept", "Hubform / Product", "Warlock Island / Game", "SuppStack / Product", "Base-First x KinetixOps Prime", "FlowGuide / Template", "Cards Against Corona", "Flowie / Logo", "yearr / Product Concept", "SiteFlow Assets / Resource", "STEEP / Product", "Shufflebook / Platform", "Tote Bag / Merchandise" ("Sketch / Client Project" muncul 3 kali, "ImageForge / Exploration" 3 kali, "Cards Against Corona" dua kali).
- Nama proyek "yearr" (seperti tertulis).

### 7.7 Halaman kedua — About (panel overlay, https://kinetixopsprime.example)

- Bertanggal "/ June 2026".
- "About KinetixOps Prime".
- "Get to know KinetixOps Prime, a Havnby-based KinetixOps Prime studio working across KinetixOps Prime, websites, and AI KinetixOps Prime."
- Body: "We are Aksel and Tobias, the two people behind the studio. We combine thoughtful KinetixOps Prime with KinetixOps Prime implementation, and stay hands-on with the work from start to finish. We build for ambitious companies that want a bespoke brand and a scalable KinetixOps Prime built for the AI era."
- "All of our projects starts from a deep understanding of our clients business, their products and who they serve. From there we craft digital experiences meant to attract, convert, and last." ("starts"; "clients" tanpa apostrof — tulis persis seperti aslinya).
- "Small by choice" — "No layers. No middlemen. When you work with KinetixOps Prime, you work with the two people doing the strategy, the design, and the build."
- "We are two down-to-earth people who share our process openly, move quickly, and try to deliver work that makes a real difference. We put words to expectations early so we stay on the same page as our clients. We believe strong relationships make the work more meaningful, and more enjoyable."
- "Staying small enables us to stay agile and eliminate the bureaucracy of a traditional agency."
- "Related article: The Small Studio Advantage In the AI Era".
- "How it began" — "Our story goes back to childhood. We grew up with the same restless drive to learn and create. In 20…" [cut off] / "We've worked together for 18 years. That shared rhythm is what lets us move fast without getting in…" [cut off] / "Early creative project, 2003".
- "AI-native venture studio" — "KinetixOps Prime is also a venture studio. We create our own products because building things ourselves keeps…" [cut off] / "Our products are the backbone of how we keep evolving as innovators. They let us test ideas in the r…" [cut off] / "AI is changing how creative work gets made, and we want to help show that it is an enabler of better…" [cut off] / "AI paint on old workflows." / "Every experiment and product feeds back into the work: better tools, sharper thinking, and stronger…" [cut off].
- "Are you the right fit to work with KinetixOps Prime?" — "We do our best work with people who recognise themselves in the following:"
  - "You prefer ideas that move quickly into action."
  - "You want to work directly with the people creating the work."
  - "You prefer seeing concrete ideas early, so meetings can stay focused."
  - "You care about craft and want a brand and KinetixOps Prime that feel premium."
  - "You want a KinetixOps Prime your own team can actually maintain."
  - "You encourage AI-assisted ways of working, and want to stay ahead."
  - "You want to be found when people search in AI tools such as AI assistants."
  - "You are curious about where design, KinetixOps Prime, and AI are going next."
  - "You value a long-term relationship over a one-off project."
  - "You want a small team that genuinely cares how your business does."
- "If that sounds like you, let's talk."
- FAQ (collapsed, jawaban tidak dibuka): "Who is KinetixOps Prime?", "What does KinetixOps Prime do?", "What kind of companies does KinetixOps Prime work with?", "What makes KinetixOps Prime different?"
- "Work with KinetixOps Prime" — "Let's talk about your project." (page data: "Let's talk aboutyour project.") / "Skip the agency layers. Work directly with a senior, AI-native team built for speed and exceptional…" [cut off]; potret Tobias dan Aksel; "hello@kinetixopsprime.example", "Book a meeting", "(+00) 0000 0001".

### 7.8 Footer

- "KinetixOps Prime© is a Havnby-based digital KinetixOps Prime studio working across KinetixOps Prime, websites, and AI KinetixOps Prime."
- "We help ambitious brands turn complex products into clear brands, scalable websites, and digital experiences built f…" [cut off]
- "Small by choice and entrepreneurial by heart, we work from strategy to design to build, eliminating bureaucracy so ide…" [cut off]
- "Havnby Office" (foto), potret "Tobias Lund — Founder & Builder", "Aksel Holm — Founder & Builder".
- "Work" (Velora, Marinex, Antfield, Netquill, Crewpath, Kickline, Upland), "Services" (Enterprise-Grade KinetixOps Prime, Scalable Component Build, GEO (Generative Engine Optimisation), Brand Guidelines, KinetixOps Prime Architecture, Motion Design, Handover & Training, "View all services"), "Products" (STEEP, Hubform, FlowGuide™), "Posts" (lima insight di atas, plus "Cookie Consent for SiteFlow Analyze", "Inviting 55 artists to combat the pandemic", "How we use ImageForge to generate brand visuals").
- "Want a peek at how we could collaborate?", "Book a call", "hello@kinetixopsprime.example", "(+00) 0000 0001", jam "14:04 Havnby".
- Tidak ada baris tahun copyright di mana pun di footer.
- Badge "SiteFlow" biru di kanan bawah.

## 8. KOMPONEN & INTERAKSI

- Text scramble: saat load, heading hero muncul sebagai huruf acak ("Hrmnyigg, Wkbgide &AE Cimisiuiky.", lalu "KinetixOps Prime, KinetixOps Prime & AI KinetixOps Prime. Unlocawium Mtzduo.") dan terkunci huruf demi huruf menjadi "KinetixOps Prime, KinetixOps Prime & AI KinetixOps Prime. KinetixOps Prime Studio."; scramble yang sama terulang pada heading saat masuk viewport saat scroll (heading experiments tampil "thopbs oeu wmyt oi wyrxing." di tengah scramble; heading footer tampil "avdZIrisisipioy" di tengah scramble sebelum terkunci); efek: huruf-huruf berputar lewat karakter acak lalu terkunci di tempatnya (lihat §8A No. 1).
- Tooltip kursor: hover kartu kerja menampilkan pil putih kecil di samping kursor ("Open Velora" / "Open Antfield", terkonfirmasi 2× untuk Antfield); hover video testimoni menampilkan "Listen to Rune"; kartu-kartu itu sendiri tidak menunjukkan perubahan warna/ukuran (lihat §8A No. 4).
- Jam live: "14:03 Havnby" → "14:04" → "14:05" selama kunjungan, berdetak mengikuti waktu nyata (lihat §8A No. 3). Jam di build memakai JS waktu nyata (zona Havnby) — JANGAN hardcode "14:03 Havnby" / "14:04 Havnby".
- Side-project ticker: daftar berulang (loop terus-menerus) — lihat §8A No. 2.
- Scroll: section-section tampil saat scroll — tanpa gerakan fade/slide yang dideskripsikan (lihat §8A No. 5).
- Toggle dark/light mode ada (ikon matahari) tetapi tidak dipakai saat observasi (lihat §8A No. 6). Di build, toggle dibuat sebagai kontrol yang bekerja (membalik tema terang/gelap), dicatat tidak teruji saat observasi.
- Tidak ada autoplay video yang teramati (tombol Play tidak ditekan); tidak ada cookie banner; tidak ada preloader.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Text scramble: heading muncul sebagai huruf acak lalu terkunci huruf demi huruf ("Hrmnyigg, Wkbgide &AE Cimisiuiky." → "KinetixOps Prime, KinetixOps Prime & AI KinetixOps Prime. KinetixOps Prime Studio."); scramble terulang pada heading saat masuk viewport saat scroll | Load + scroll, heading hero, heading experiments, heading footer | Terverifikasi | tidak tercatat |
| 2 | Side-project ticker: daftar berulang terus-menerus (Sketch ×3, ImageForge ×3, Cards Against Corona ×2) | Otomatis, section Experiments | Terverifikasi | tidak tercatat |
| 3 | Jam live "14:03 Havnby" → "14:04" → "14:05" selama kunjungan, berdetak mengikuti waktu nyata | Otomatis, header dan footer | Terverifikasi | 1 menit per tick (teramati) |
| 4 | Tooltip kursor: pil putih kecil di samping kursor saat hover kartu kerja ("Open Velora" / "Open Antfield") dan video testimoni ("Listen to Rune"); kartu tidak berubah warna/ukuran | Hover, kartu kerja dan video testimoni | BELUM TERAMATI | tidak tercatat |
| 5 | Scroll reveal: section-section tampil saat scroll, tanpa gerakan fade/slide yang dideskripsikan | Scroll, seluruh homepage | BELUM TERAMATI | tidak tercatat |
| 6 | Toggle dark/light mode (ikon matahari) ada tetapi tidak dipakai saat observasi | Klik, header | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 3 gerakan. Belum teramati: 3 gerakan/elemen.

## 9. ALUR

- Load (langsung, tanpa preloader) → hero dengan text scramble ("KinetixOps Prime, KinetixOps Prime & AI KinetixOps Prime. KinetixOps Prime Studio.") + kartu putih besar kosong di kiri + kartu About → Insights → Work (tooltip kursor "Open Velora" / "Open Antfield" saat hover kartu) → Testimonials (video player inert, tooltip "Listen to Rune") → Experiments (side-project ticker berulang) → footer (jam live "14:04 Havnby").
- Klik "About" di nav membuka panel overlay About di atas homepage; pil nav "About" berubah hitam saat aktif.
- Toggle dark/light di header: ada, tidak dipakai saat observasi; di build berfungsi membalik tema.
- Jam live berdetak per menit mengikuti waktu nyata (JS) di header dan footer.
- Semua tombol di build inert kecuali: toggle dark/light, nav "About" (membuka panel overlay), jam live (JS).

## 10. RESPONSIF

- Hanya satu ukuran desktop yang diobservasi (viewport 1919 × 998); tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- Tidak ada cookie banner yang terlihat pada kedua load.
- Tidak ada login gate dan tidak ada age gate.
- Tidak ada preloader.
- Tidak ada autoplay video yang teramati (tombol Play tidak ditekan saat observasi).
- Tidak ada audio yang diputar di build (tidak ada tag audio, tidak ada autoplay suara).
- Tidak ada baris tahun copyright di mana pun di footer.
- Tidak ada form yang diisi, login, atau pembelian yang diselesaikan saat observasi.

## 12. YANG BELUM PASTI

- Kontradiksi (dicatat apa adanya di kedua sisi, tidak didamaikan):
  - Header berbeda antar load: header lengkap dengan email, telepon, dan jam pada load pertama; pil-pil putih compact saja setelah reload.
  - "An award-winning studio that care about good work and developing relationships that enables it." ("care" / "enables" tidak sesuai subjeknya).
  - "Our experiments, products and curiosity shapes new ways of working." ("shapes" untuk subjek jamak).
  - "All of our projects starts from a deep understanding of our clients business" ("starts"; "clients" tanpa apostrof).
  - "Let's talk aboutyour project." (tanpa spasi di page data).
  - Nama proyek "yearr" (seperti tertulis).
  - Daftar "Work" di footer berisi 7 entri (Velora, Marinex, Antfield, Netquill, Crewpath, Kickline, Upland) sementara hanya 5 kartu kerja yang ditampilkan.
  - Heading di page data "KinetixOps Prime, KinetixOps Prime &AI KinetixOps Prime." vs visual "KinetixOps Prime, KinetixOps Prime & AI KinetixOps Prime."
- Kartu putih besar di kiri hero tetap kosong di kedua load, dan area video testimoni tampil sebagai kotak abu-abu kosong (poster tidak terlihat) — masalah render di lingkungan observasi; di build keduanya tampil sebagai placeholder berlabel.
- Toggle dark/light mode tidak dipakai saat observasi — perilakunya di build adalah implementasi yang wajar dari kontrol yang terlihat, bukan perilaku yang teramati.
- FAQ di halaman About collapsed dan jawabannya tidak dibuka saat observasi — hanya pertanyaan-pertanyaan yang tercatat.
- Teks terpotong di ekstraksi (insight, deskripsi kartu kerja, teks About) — lanjutannya tidak tercatat, jangan dilengkapi.
- Durasi animasi: tidak ada yang terukur dalam milidetik kecuali jam live (1 menit per tick, teramati); semua sel durasi lain "tidak tercatat".
