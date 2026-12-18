# Laporan Beda — MetricFlow Lab (speifikasi vs build)

- **URL:** https://metricflowlab.example → https://metricflowlab.example
- **Tanggal:** 26 Nov 2026
- **Sumber:** spesifikasi replika (ditulis ulang dari laporan inspeksi batch-19) vs index.html (build 1:1, satu file mandiri)
- **Catatan:** spek dan prompt versi pertama untuk situs ini mengandung karangan (nama langkah "The Process" diganti, bio founder dikarang, tabel Difference diganti) dan sudah ditulis ulang total dari laporan inspeksi. Build sudah dibuat dari laporan sejak awal, jadi perbandingan di bawah ini memakai spek yang sudah diperbaiki.

## 1. Yang sama persis (verbatim di spek dan di build)

- Header sticky: logo mark heliks DNA + "MetricFlow Lab"; tengah "The Process" / "The Difference"; kanan "Login", tombol pill biru "Start Today", "Menu +"; tanda "+" kecil di bawah tengah nav.
- Hero: "Clarity today" / "Longevity tomorrow", sub-teks "MetricFlow Lab decodes your body's data into clear daily actions. Powered by physician-developed, evidence-based intelligence.", tombol logo melingkar kecil di tengah bawah.
- "Responsive AI that turns your data into clear, personalized daily guidance." + bubble chat "Flow Coach 2:13 PM / Your 7-day deep sleep average is down 18%. Try 3g glycine before bed shown to improve sleep onset and slow-wave sleep quality."
- 3 baris fitur pinned: "Your always-on advisor decodes your data in real-time." / "Creates a custom, daily action plan." + mockup chat lengkap ("Based on your recovery, a 27 Minute Run fits today. Shall I add it to your schedule?" / pill "Yes, let's do it" / "Done! Keep it easy for the first 10 Minutes. I'll monitor it and guide you based on your body response." / kartu jadwal "+ Midday 11AM – 11:28AM / 27 Minute Run TO DO" dan "Daily Meditation TO DO") / "Shows how daily actions shape your long-term health."
- Kartu onboarding "To personalize your plan": semua opsi ("Nature Practices", "Heat Exposure", "Cold Exposure", "Meditation Practices", "Breathwork Practice"), semua baris teks, baris terpotong "Your autonomic system isn't fully..." (tidak dilengkapi), grid kalender hari 1–15 dan 26–31, metrik "63" dengan "%".
- Paragraf intro abu-abu: "Longevity is measurable, trainable, and optimizable. MetricFlow Lab's proprietary, physician-developed AI engine integrates your data in real time. It delivers clear, personalized daily guidance and access to world renowned performance optimization experts - allowing you to live better for longer."
- "The Process": 5 langkah ESTABLISH / PRESCRIBE / EXECUTE / MEASURE / REFINE dengan judul, sub-judul, dan teks lengkap masing-masing; kartu coaching "Schedule monthly coaching sessions with world-renowned performance optimization experts." di tiap langkah; bubble REFINE "Done. Your recalibrated routine is set for today. Ready to go deeper? Work with a coach to sharpen your approach."
- "The MetricFlow Lab Difference": judul, opsi radio "Concierge Medicine" (terpilih) / "Wearable Devices" / "Lab Testing Platforms" / "AI Health Assistants", 6 baris dengan deskriptornya, kolom MetricFlow Lab berlabel "A NEW STANDARD", semua nilai kolom dalam urutan baris (termasuk "A habit is not just what you do. It's how much, when & how often" dan "Daily check-in with Flow"); nilai keenam kolom Lab Testing Platforms ditandai "Nilai keenam belum teramati" — tidak dilengkapi.
- CTA: "Build your roadmap to your best future." + "Click to book a Personalized Consultation" + field email newsletter + tombol "Sign up for our newsletter" (tidak diisi).
- Footer: logo mark, nav "Home", "About Us", "Insights", "FAQs", "Contact", "Press", teks besar "Live better for longer", bar bawah "Terms of Use", "Privacy Policy", "Cookie Policy", "X", "Instagram", "LinkedIn", "© 2026 MetricFlow Lab LLC. All rights reserved."
- Halaman About (view terpisah): H1 "Built by physicians connecting science, performance, and technology"; ketiga founder dengan peran dan bio lengkap verbatim (Pell Warrick, M.D. — Stridewell Labs diakuisisi Ringform, "He is an avid surfer."; Corwin Calder, M.D., Ph.D. — Eastbrook-trained, AI for clinical prognostication; Reid Callister — Basalt Telecommunications $1.8 billion, "He has not missed a workout in 31 years."); Story 2 paragraf; Values "Time" 01/03, "Agency" 02/03, "Clarity" 03/03 lengkap; deskripsi bar chart dan foto rock climber; "Discover our insights designed to help you take action." + tombol "Discover Insights"; CTA + footer yang sama.
- Cookie banner: teks "We use cookies and similar technologies to enhance your experience..." + link "Cookie Policy" + hanya tombol Close X (tanpa tombol Accept); ikon cookie melingkar kecil "Cookie Preferences" di kanan bawah.
- Tidak ada harga di mana pun; tidak ada popup; tidak ada age gate.

## 2. Yang disederhanakan / diwakili di build

- **Foto dan video diganti placeholder teks.** Semua foto (frame video hero pelari bersiluet, foto split-screen langkah proses, foto pria tersenyum di video call, 3 potret founder hitam-putih, bar chart, foto rock climber) tampil sebagai kotak berlabel deskripsi, bukan gambar asli. Video hero tidak berjalan: build menampilkan satu frame statis + catatan "load pertama ... 'Unable to play media.'; load kedua satu frame terlihat" — sesuai observasi (video tidak jalan di load 1, hanya satu frame di load 2).
- **Animasi scroll-pinned diwakili fade-in.** Bubble chat dan langkah proses di aslinya slide masuk dalam urutan scroll-pinned dengan foto berganti per langkah; di build, seksi-seksi memakai fade-in saat masuk viewport (IntersectionObserver). Efeknya setara secara kasar, bukan replika gerak 1:1.
- **Header solid.** Di aslinya header berubah jadi bar hitam solid membulat saat scroll; di build, header mendapat kelas solid setelah scroll > 40px.
- **Highlight tabel Difference.** Di aslinya memilih radio menyorot kolom kompetitor yang dipilih; di build, kolom yang tidak dipilih diredupkan (dim) dan label radio terpilih ditandai — perilaku yang setara.
- **Link yang tujuannya belum teramati diberi `data-dead`.** 29 link/tombol (logo, "Login", "Start Today", "Menu +", "Read more" tiap founder, "Discover Insights", link footer, tombol panah CTA, tombol logo hero, field newsletter tetap tampil tapi submit tidak mengarah ke mana-mana) tidak mengarah ke mana-mana saat diklik — sesuai observasi (tidak ada yang diklik/dibuka).
- **Cookie banner: penyusutan disimulasikan lewat klik X.** Di aslinya banner menyusut sendiri menjadi ikon cookie setelah reload tanpa diklik; di build, mengklik X menutup banner dan memunculkan ikon, dan mengklik ikon membuka kembali banner. Membuka kembali lewat ikon adalah perilaku tambahan build yang tidak teramati di aslinya (ikon aslinya tidak pernah diklik).
- **Nav "The Process" / "The Difference" menggulir ke seksi.** Di build kedua link menggulir halus ke seksi yang bersangkutan; di aslinya perilaku kliknya tidak teramati (link tidak diklik saat observasi).

## 3. Asumsi build yang tidak tercatat di laporan (dicatat, bukan diklaim sebagai fakta asli)

- **Pemetaan foto split-screen per langkah "The Process".** Laporan mendaftar kelima foto (lari indoor, ski, profil pria dengan tangan terangkat, peselancar mendayung, lari di pantai saat sunset) tanpa memetakan foto mana untuk langkah mana. Build menetapkan urutan itu ke STEP 01–05 sesuai urutan daftar di laporan. Pemetaan ini adalah asumsi build.
- **Penandaan Open / Blocked kalender onboarding.** Laporan menyebut hari 1–15 dan 26–31 ditandai "Open" atau "Blocked" tanpa pemetaan per hari. Build menampilkan hari 1–15 "Open" dan 26–31 "Blocked". Build sendiri sudah mencatat "Penandaan Open / Blocked per hari tidak terbaca seluruhnya."
- **Isi mockup baris fitur 1 dan 3.** Laporan hanya mencatat isi mockup chat pada baris 2. Build menampilkan catatan "Mockup baris ini ada di halaman; isi teks mockup tidak tercatat terpisah di laporan." — tidak dikarang.

## 4. Yang BELUM TERAMATI (tidak ada di spek maupun di build)

- Baris terpotong onboarding ("Your autonomic system isn't fully...") — tidak dilengkapi di mana pun.
- Nilai keenam kolom Lab Testing Platforms di tabel Difference — tidak dilengkapi.
- Video hero jalan — tidak direplika sebagai video berjalan (hanya frame statis + catatan).
- Isi di balik link "The Process", "The Difference", "Login", "Start Today", "Menu +", "Home", "Insights", "FAQs", "Contact", "Press", "Read more" tiap founder, "Discover Insights" — tidak dibuka, tidak ada di build selain sebagai link mati.
- Baris bawah tabel Difference yang berada di bawah lipatan di screenshot — tidak ada konten tambahan yang dikarang.
- Durasi / easing semua animasi: "tidak tercatat" di spek dan prompt.

## 5. Ringkasan

- Spek baru dan build cocok pada semua teks verbatim, struktur seksi, tabel Difference, halaman About, footer, dan cookie banner.
- Perbedaan yang ada adalah penyederhanaan teknis yang wajar (foto/video jadi placeholder teks, animasi scroll-pinned jadi fade-in, highlight tabel jadi peredupan kolom) dan dua asumsi build yang dicatat jujur di atas (pemetaan foto per langkah, penandaan Open/Blocked kalender).
- Tidak ada konten karangan di spek maupun di build setelah perbaikan total dari laporan inspeksi.
