# PROMPT FINAL REPLIKA — Clearway 965

- URL: https://clearway965.example
- Jenis situs: landing aplikasi to-do (iPhone, iPad, Mac; satu halaman + halaman Siri)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

Bangun ulang website Clearway 965 (https://clearway965.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Salin teks verbatim. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil, jangan ubah tanda baca, jangan perbaiki typo, jangan ubah angka atau harga. Jangan tambah section, halaman, tombol, form, popup, atau banner cookie yang tidak ada di spesifikasi di bawah. Jangan ubah model interaksi. Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli, JANGAN MENGARANG, dan catat di laporan perbedaan.

## §1. IDENTITAS

- Nama situs: Clearway 965
- URL: https://clearway965.example
- Jenis situs: landing aplikasi to-do — aplikasi to-do gratis untuk iPhone, iPad, dan Mac yang dibangun di sekitar tiga daftar ("Today", "Next", "Someday"), dengan sinkronisasi iCloud, Siri/Shortcuts, pengingat, dan upgrade Pro berbayar
- Tanggal observasi: 26 Nov 2026
- Judul halaman: "Clearway 965 — Grind. Check. Repeat."

## §2. PETA SITUS

Situs BANYAK HALAMAN: homepage + halaman Siri. Empat sub-path standar (/pricing, /about, /blog, /contact, /careers) menampilkan halaman 404 custom yang sama.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | — |
| Pricing | /pricing | Diketik langsung — 404 custom ("404 — Not on the list · Clearway 965"); tidak ada halaman pricing live; padanan live terdekat: section pricing di homepage + link anchor "Pricing" di header |
| About | /about | Diketik langsung — 404 custom yang sama ("Page not found /about") |
| Blog | /blog | Diketik langsung — 404 custom yang sama ("Page not found /blog") |
| Contact | /contact | Diketik langsung — 404 custom yang sama ("Page not found /contact"); tidak ada contact form di URL itu; padanan live terdekat: link footer "Support / Contact" (tujuan tidak dibuka) |
| Careers | /careers | Diketik langsung — 404 custom yang sama ("Page not found /careers") |
| Siri | /siri | Link footer "Apple Intelligence & Siri" — live, H1 "Talk to Clearway 965 with Siri" |

Catatan peta situs:

- Load homepage pertama timeout (ERR_TIMED_OUT) dan ter-load saat reload; /about dan /blog juga timeout di percobaan pertama dan menampilkan 404 saat reload.
- Tidak ada sign-in, akun, checkout, atau alur pembelian App Store yang diuji.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar halaman |
| Hitam / abu-abu sangat gelap | #111111 | Teks utama, heading |
| Abu-abu | #6B7280 | Teks sekunder |
| Abu-abu muda | #F5F5F4 | Latar kartu / section |
| Kuning / oranye (aksen) | #F5C518 | Aksen banner / tombol (perkiraan visual) |
| Hitam | #000000 | Tombol "Download on the App Store" (perkiraan visual) |

## §4. TIPOGRAFI

- Font display: grotesque besar (teramati) untuk H1 "Stop drowning in endless to-do lists."
- Font isi: sans-serif (teramati), berat regular.
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Satu halaman panjang; banner atas Black Friday; header satu baris: logo "Clearway 965" kiri, "Features", "Pricing", "FAQ", "Download" (ikon Apple) kanan.
- Hero: H1, subtext, tombol "Download on the App Store", catatan trial.
- Section berurutan: masalah to-do app, demo tiga daftar, fitur (6 item), testimoni (3 nama), pricing, FAQ (11 pertanyaan), CTA akhir.
- Footer: "Clearway 965", "Grind. Check. Repeat.", link, "© 2026 Milos Milikic PR", "Studio 257".
- Cookie banner pill tengah bawah di setiap halaman.

## §6. URUTAN SECTION PER HALAMAN

### Homepage (/)

1. Banner atas — "BLACK FRIDAY" / "Clearway 965 Pro Lifetime is 50% off · $19.99, pay once · Ends Dec 3" / "Get the deal →"
2. Header — logo "Clearway 965", "Features", "Pricing", "FAQ", "Download" (ikon Apple)
3. Hero — H1 "Stop drowning in endless to-do lists."; subtext; tombol "Download on the App Store"; catatan "Free to use. Pro unlocks everything, with a 7-day free trial."
4. "THE PROBLEM WITH TO-DO APPS" — "Most to-do apps bury you in features you'll never use." / "Clearway 965 does the opposite. Three lists. That's the whole system."
5. "Three lists. That's it." — "Today. Next. Someday." / "The whole app, right here — go on, tick something off." (demo tiga daftar interaktif)
6. "Built for people who actually get things done." — 6 fitur: "Always within reach", "Swipe, sort, done", "Nudges, not noise", "Details, attached", "In sync, everywhere", "Made yours"
7. "Loved by people who get things done." — "— mnmalt", "— bruce.mon", "— Petar Acanski"
8. Pricing — "Start free. Upgrade when you're ready."
9. "Questions, answered." — FAQ 11 pertanyaan
10. CTA akhir — "Stop planning. Start doing." / "Download on the App Store" / "Free to use · 7-day Pro trial · Cancel anytime"
11. Footer — "Clearway 965", "Grind. Check. Repeat.", "Changelog", "Apple Intelligence & Siri", "Support / Contact", "Terms of Use", "Privacy Policy", "© 2026 Milos Milikic PR", "Studio 257"
12. Cookie banner (pill tengah bawah, di setiap halaman)

### Siri (/siri)

1. H1 "Talk to Clearway 965 with Siri"
2. Subtext: "iOS 18, iPadOS 18, and macOS 15 or later · What works where"
3. Intro: "Clearway 965 works with Siri on iPhone and iPad."
4. Baris kunci: "Say “to-do”, and end with “in Clearway 965”." / "The first time, Siri asks to register Clearway 965's shortcuts."
5. Section: "Devices", "Add", "Check", "Update", "Find", "Naming a to-do", "iOS 27", "Shortcuts", "If something doesn't work"
6. Contoh frasa: "“Add a to-do to Next in Clearway 965”", "“What's next in Clearway 965”", "“Complete Dentist in Clearway 965”"

### Halaman 404 custom (/pricing, /about, /blog, /contact, /careers)

1. H1 "404 — the zero is a checkbox. Mark this 404 as done."
2. Teks: "This page isn't on any of your lists. Not Today, not Next — not even Someday." / "P.S. The big checkbox works. This is a to-do app, after all." / "Page not found /pricing" (path berubah per URL)
3. Tombol/link: "Take me home", "Report a broken link", "You didn't do anything wrong. The link did."
4. Checklist yang bisa dicentang: "Check the Today list", "Check the Next list", "Check the Someday list", "Look behind the hero section", "Take you back home"

## §7. PER SECTION

### Homepage — Banner atas

- "BLACK FRIDAY" / "Clearway 965 Pro Lifetime is 50% off · $19.99, pay once · Ends Dec 3" / "Get the deal →" (tujuan link tidak dibuka).

### Homepage — Header

- Logo "Clearway 965" (kiri).
- Link anchor: "Features", "Pricing", "FAQ" (target scroll tidak diklik).
- Tombol "Download" (ikon Apple; tujuan App Store tidak dibuka).

### Homepage — Hero

- H1: "Stop drowning in endless to-do lists."
- Subtext: "Clearway 965 is a free, focused to-do app built on one idea — you don't need a project manager, you need to know what to do today."
- Tombol: "Download on the App Store".
- Catatan: "Free to use. Pro unlocks everything, with a 7-day free trial."
- Hero menampilkan gambar perangkat statis (1 gambar HTML yang ter-decode di homepage).

### Homepage — "THE PROBLEM WITH TO-DO APPS"

- "Most to-do apps bury you in features you'll never use."
- "Clearway 965 does the opposite. Three lists. That's the whole system."

### Homepage — "Three lists. That's it."

- "Today. Next. Someday."
- "The whole app, right here — go on, tick something off."
- Daftar demo "Today": "Review Q2 proposal", "Call dentist", "Send invoice to Acme Co.", "Pick up groceries", "Standup at 9", "Morning run".
- Daftar demo "Next": "Finalize pitch deck", "Plan Barcelona trip", "Annual checkup", "Reply to Sarah".
- Daftar demo "Someday": "Run a half marathon", "Read Atomic Habits", "Visit Japan in spring", "Start a podcast".
- Tombol centang demo interaktif — TIDAK diklik (perilaku tidak terverifikasi).

### Homepage — "Built for people who actually get things done."

- Enam fitur: "Always within reach", "Swipe, sort, done", "Nudges, not noise", "Details, attached", "In sync, everywhere", "Made yours" (deskripsi tiap fitur tidak tercatat).

### Homepage — "Loved by people who get things done."

- Tiga nama: "— mnmalt", "— bruce.mon", "— Petar Acanski" (isi kutipan testimoni TIDAK tercatat).

### Homepage — Pricing

- Heading: "Start free. Upgrade when you're ready."
- "FREE" / "$0" / "No account, no catch."
- Pro "Monthly": "$2.99" / "Billed monthly."
- Pro "Yearly": "$14.99" / "Just $1.24/mo · Save 58%".
- Pro "Lifetime": "$39.99" / "Pay once. Family Sharing included."
- "7-day free trial".
- Catatan: "Prices shown are for the U.S. App Store and may vary by country or region."
- Semua harga dalam USD, U.S. App Store; tidak ada mata uang lain yang terlihat.

### Homepage — "Questions, answered."

- 11 pertanyaan FAQ (jawaban TIDAK dibuka):
  1. "How is Clearway 965 different from other to-do apps?"
  2. "Is Clearway 965 free?"
  3. "Do my tasks sync across devices?"
  4. "Does Clearway 965 work with Siri?"
  5. "Do I need Apple Intelligence?"
  6. "What is Smart Quick-Add?"
  7. "Is there a one-time purchase?"
  8. "Can I share Pro with my family?"
  9. "What happens when my free trial ends?"
  10. "Which devices are supported?"
  11. "How do I cancel?"

### Homepage — CTA akhir

- "Stop planning. Start doing."
- "Download on the App Store"
- "Free to use · 7-day Pro trial · Cancel anytime"

### Homepage — Footer

- "Clearway 965", "Grind. Check. Repeat.", "Changelog", "Apple Intelligence & Siri", "Support / Contact", "Terms of Use", "Privacy Policy", "© 2026 Milos Milikic PR", "Studio 257".
- Tidak ada alamat email atau nomor telepon yang terlihat di footer.
- Link footer "Changelog", "Support / Contact", "Terms of Use", "Privacy Policy", "Studio 257" — tujuan tidak dibuka.

### Homepage — Cookie banner

- Pill tengah bawah, ada di setiap halaman (tidak diklik):
- "We use analytics to see how the site is used — nothing else, no ads." / "Privacy Policy" / tombol "Accept" dan "Decline".

### Siri (/siri)

- Judul: "Talk to Clearway 965 with Siri".
- H1: "Talk to Clearway 965 with Siri".
- Subtext: "iOS 18, iPadOS 18, and macOS 15 or later · What works where".
- Intro: "Clearway 965 works with Siri on iPhone and iPad."
- Baris kunci: "Say “to-do”, and end with “in Clearway 965”." / "The first time, Siri asks to register Clearway 965's shortcuts."
- Section: "Devices", "Add", "Check", "Update", "Find", "Naming a to-do", "iOS 27", "Shortcuts", "If something doesn't work" (isi tiap section tidak tercatat penuh).
- Contoh frasa: "“Add a to-do to Next in Clearway 965”", "“What's next in Clearway 965”", "“Complete Dentist in Clearway 965”".

### Halaman 404 custom

- Judul: "404 — Not on the list · Clearway 965".
- H1: "404 — the zero is a checkbox. Mark this 404 as done."
- Teks: "This page isn't on any of your lists. Not Today, not Next — not even Someday." / "P.S. The big checkbox works. This is a to-do app, after all." / "Page not found /pricing" (path berubah per URL: /about, /blog, /contact, /careers).
- Tombol/link: "Take me home", "Report a broken link", "You didn't do anything wrong. The link did."
- Checklist yang bisa dicentang: "Check the Today list", "Check the Next list", "Check the Someday list", "Look behind the hero section", "Take you back home".

## §8. KOMPONEN & INTERAKSI

- Demo tiga daftar (Today/Next/Someday): tombol centang interaktif; TIDAK diklik — perilaku centang tidak terverifikasi.
- Accordion FAQ (11 pertanyaan): tombol accordion; TIDAK diklik — jawaban tidak dibuka, perilaku ekspansi tidak terverifikasi.
- Cookie banner: pill tengah bawah dengan tombol "Accept" dan "Decline"; TIDAK diklik — hasil Accept/Decline tidak terverifikasi.
- Header anchor ("Features", "Pricing", "FAQ"): target scroll tidak diklik.
- Tombol "Download on the App Store" / "Download": tujuan App Store tidak dibuka.
- Checklist halaman 404: 5 item yang bisa dicentang; TIDAK diklik.
- Tidak ada form email/newsletter atau kontak di homepage atau di /contact (404).
- Tidak ada loader, tidak ada video, tidak ada carousel, tidak ada marquee, tidak ada counter, tidak ada efek typing.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Fade-in saat load halaman | Page load | Halaman 404 pertama ter-render kosong/blur lalu menajam menjadi konten penuh di screenshot | tidak tercatat | V |
| 2 | Scroll-reveal / fade teks section | Scroll masuk viewport | Teks section homepage tampak abu-abu/memudar saat di-scroll masuk ke tampilan (contoh "That's the whole system.") | tidak tercatat | V |
| 3 | Centang demo to-do (Today / Next / Someday) | Klik tombol centang | Tombol centang ada; interaksi tidak diuji — perilaku centang tidak terverifikasi | tidak tercatat | B |
| 4 | Accordion FAQ terbuka | Klik pertanyaan FAQ | Tombol accordion ada; jawaban tidak dibuka — animasi ekspansi tidak terverifikasi | tidak tercatat | B |
| 5 | Cookie banner Accept / Decline | Klik "Accept" / "Decline" | Banner ada di setiap halaman; tombol tidak diklik — hasil Accept/Decline tidak terverifikasi | tidak tercatat | B |
| 6 | Header anchor scroll (Features / Pricing / FAQ) | Klik anchor header | Target scroll tidak diklik — perilaku scroll tidak terverifikasi | tidak tercatat | B |
| 7 | Tombol "Download on the App Store" | Klik tombol | Tujuan App Store tidak dibuka — perilaku tidak terverifikasi | tidak tercatat | B |
| 8 | Loader / preloader muncul | Page load | TIDAK ADA loader, spinner, atau splash screen di kedua reload; halaman langsung ke hero | tidak tercatat | X |
| 9 | Video diputar | Otomatis / klik | TIDAK ADA elemen video atau video player embedded di homepage atau halaman /siri; hero menampilkan gambar perangkat statis | tidak tercatat | X |
| 10 | Marquee bergerak | Otomatis saat halaman terlihat | TIDAK ADA marquee di situs ini | tidak tercatat | X |
| 11 | Counter berdetak | Scroll masuk viewport | TIDAK ADA counter di situs ini | tidak tercatat | X |
| 12 | Carousel bergerak | Otomatis / klik | TIDAK ADA carousel di situs ini | tidak tercatat | X |
| 13 | Efek typing | Page load | TIDAK ADA efek typing di situs ini | tidak tercatat | X |

Documented: 2 movement(s). Not observed: 11 movement(s).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearway965.example — dicek terminal 27 Nov 2026.
- **BELUM TERAMATI — terminal diblokir (curl empty reply, exit 52, 2× percobaan termasuk 1 retry), nilai CSS tidak bisa diambil.** Sesuai panduan: STOP, tanpa retry lebih lanjut, tanpa bypass.
- Catatan: observasi browser 26 Nov juga mencatat load homepage pertama timeout (ERR_TIMED_OUT) dan baru ter-load saat reload — server memang lambat/tidak stabil dari terminal.
- Font: tidak tercatat (homepage tidak bisa di-download).
- Warna token: tidak tercatat.
- Prompt box / elemen utama: tidak tercatat.
- Durasi & easing: tidak tercatat — tidak ada file CSS yang bisa diambil.
- Layout & mobile: tidak tercatat.
- Yang BELUM TERAMATI: semua nilai CSS (font, warna token, durasi, easing, breakpoint, radius, ukuran teks, class H1/container/grid).

## §9. ALUR

### Membuka halaman 404 custom

1. Ketik /pricing, /about, /blog, /contact, atau /careers → halaman 404 custom "404 — the zero is a checkbox. Mark this 404 as done." + checklist yang bisa dicentang.

### Membuka halaman Siri

1. Klik "Apple Intelligence & Siri" di footer → /siri → H1 "Talk to Clearway 965 with Siri".

## §10. RESPONSIF

- Observasi hanya desktop. Layout mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada loader / preloader.
- Tidak ada video (elemen video maupun embedded) di homepage atau halaman /siri.
- Tidak ada halaman pricing live (hanya 404 custom); tidak ada halaman About, Blog, Contact, atau Careers live.
- Tidak ada form email/newsletter atau kontak di homepage atau di /contact (404).
- Tidak ada carousel, marquee, counter, atau efek typing.
- Tidak ada alamat email atau nomor telepon di footer.

## §12. YANG BELUM PASTI

- Isi kutipan testimoni (mnmalt, bruce.mon, Petar Acanski) tidak tercatat.
- Deskripsi enam fitur ("Always within reach", "Swipe, sort, done", "Nudges, not noise", "Details, attached", "In sync, everywhere", "Made yours") tidak tercatat.
- Jawaban 11 pertanyaan FAQ tidak dibuka.
- Isi tiap section halaman /siri ("Devices", "Add", "Check", "Update", "Find", "Naming a to-do", "iOS 27", "Shortcuts", "If something doesn't work") tidak tercatat penuh.
- Perilaku centang demo to-do, ekspansi accordion FAQ, hasil cookie Accept/Decline, dan checklist 404 tidak diuji.
- Tujuan link "Get the deal" Black Friday tidak dibuka.
- Tujuan tombol "Download on the App Store" tidak dibuka.
- Link footer "Changelog", "Support / Contact", "Terms of Use", "Privacy Policy", "Studio 257" tidak dibuka.
- Load homepage pertama timeout (ERR_TIMED_OUT) lalu ter-load saat reload — penyebab timeout tidak diketahui.
- Layout mobile/tablet tidak terverifikasi.
- Nilai hex dan berat font persis tidak terverifikasi (perkiraan visual).
