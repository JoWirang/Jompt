# Spesifikasi Replika — Northstack Lab

- URL situs: https://northstacklab.example
- JENIS SITUS: Company profile / landing page browser (SaaS — browser dengan AI), banyak halaman
- Tanggal observasi: Kamis 26 Nov 2026, 09:04–09:13 +03 (Asia/Riyadh), observasi visual langsung desktop (1919×998) oleh Agot
- Sumber: `~/workspace/replika-website-270/inspeksi-visual-batch15-2026-11-26.md` (bagian Northstack Lab)
- Catatan: semua nilai hex adalah perkiraan visual, bukan nilai dari stylesheet.

## 1. IDENTITAS

- Nama situs: Northstack Lab
- URL: https://northstacklab.example
- Jenis situs: Company profile / landing page browser dengan AI — homepage + halaman produk (Plans, For Work, Apps) + Careers (domain terpisah) + halaman 404.
- Judul homepage: "Northstack Lab | The browser for better days at work."
- Tagline: "More than a browser. A better workday."

## 2. PETA SITUS

- Situs BANYAK HALAMAN. Halaman utama yang direplika:
  - Homepage — https://northstacklab.example → `index.html`
  - Plans — /pricing dialihkan ke https://northstacklab.example → `plans.html`
  - For Work — https://northstacklab.example → `forwork.html`
  - Apps — https://northstacklab.example → `apps.html`
  - Careers — https://northstacklab.example (domain terpisah northstacklab.example; direplika sebagai halaman sederhana `careers.html` dengan catatan jujur) — dicapai dari footer "CAREERS"
  - 404 — /about, /blog, /contact semuanya 404 → `not-found.html`
- "ABOUT US" di footer mengarah ke https://northstacklab.example (domain terpisah — JANGAN direplika penuh; di build cukup tautan eksternal berlabel).
- Tidak ada halaman sign-in; tidak ada isi di balik login.
- Konten statis. Video hanya di homepage (4 elemen `<video>` di DOM, semuanya "Unable to play media." — tidak dapat diputar di browser observasi). Tidak ada audio, peta, 3D, atau embed. Tidak ada multi-bahasa atau mode gelap/terang yang teramati.

## 3. PALET WARNA

Semua hex adalah perkiraan visual dari observasi, bukan nilai dari stylesheet.

- Latar utama: krem / off-white `#F5F1E8` (perkiraan visual) — latar krem halaman dan adegan hero kedua.
- Latar adegan hero pertama: kuning `#F5D90A` (perkiraan visual) dengan huruf besar "Northstack Lab".
- Teks utama: hitam pekat `#111111` (perkiraan visual).
- Teks sekunder: abu-abu gelap `#555555` (perkiraan visual).
- Header pil / kartu: putih `#FFFFFF` (perkiraan visual).
- Tombol utama: hitam `#111111` dengan teks putih (perkiraan visual).
- Garis pemisah: abu-abu muda `#E5E0D5` (perkiraan visual).
- Logo "Northstack Lab": ikon hitam setengah lingkaran + teks "Northstack Lab".

## 4. TIPOGRAFI

- Font display / heading: grotesque sans-serif, medium–bold (teramati); berat persis tidak diukur.
- Font isi: sans-serif, regular (teramati).
- H1 besar dan dominan, rata tengah di hero; heading section besar, rata tengah atau kiri mengikuti section.
- Huruf besar semua dipakai untuk label footer dan beberapa label section (mis. "PRODUCT", "MOST POPULAR", "USAGE LIMITS APPLY") — salin persis seperti aslinya.
- Line-height: longgar dan lapang (teramati); nilai persis tidak diukur.

## 5. LAYOUT UMUM

- Full-width dengan container konten di tengah; padding sisi lebar di desktop.
- Header berupa pil putih mengambang di tengah atas (floating pill), bukan bar penuh.
- Section berjarak lapang satu sama lain; latar berganti antara krem dan putih antar section.
- Radius sudut: besar pada pil header dan tombol (pill), sedang pada kartu.
- Bayangan: lembut di bawah pil header dan kartu (teramati).
- Garis pemisah tipis antar beberapa section/footer.

## 6. URUTAN SECTION PER HALAMAN

### Homepage (`index.html`)

1. Header (pil putih mengambang): logo "Northstack Lab", "What's New", "Apps", "Security"; pil "Join the Waitlist" di kanan atas (muncul setelah scroll); di hero tombol "Join the Waitlist" berupa tombol hitam.
2. Hero/video: H1 "More than a browser. A better workday." + tombol "Join the Waitlist" + "Available for macOS and Windows" + panel video hero (dua adegan teramati).
3. "Northstack Lab reads. Northstack Lab writes. Northstack Lab does. Northstack Lab finds. Northstack Lab builds." + "Every tab, every app, every file — Northstack Lab sees the whole picture." + tombol "Learn more".
4. "Built for" + "the way you work" + "Every app in one place" + 5 kartu bernomor 01–05.
5. "Privacy first with you in control" + "Northstack Lab keeps your data yours. Everywhere, all the time." + tiga item "Your data stays yours" / "Your work stays yours" / "Your conversations stay yours" + tombol "Learn more".
6. Penutup: "Ready for better days at work?" + "Download Northstack Lab to start your better days at work." + "Join the Waitlist" + "Available for macOS and Windows".
7. Footer (4 kolom + logo melingkar + copyright).

### Plans (`plans.html`)

1. Header (sama seperti homepage).
2. H1 "A better workday is waiting".
3. Tiga kartu plan: "Better Browser" (Free), "Better Answers" (MOST POPULAR, $10/month), "Better Days" ($100/month) — masing-masing bertombol "Join the Waitlist".
4. "Want Northstack Lab to do more? Add credits to any plan, any time." / "USAGE LIMITS APPLY" / tautan "GET IN TOUCH" / "TO LEARN ABOUT OUR ENTERPRISE AI SECURITY AND PRIVACY FEATURES."
5. FAQ: "Frequently asked questions", kategori "PLANS & PRICING", "FREE TRIAL", "BILLING & USAGE", "AVAILABILITY OF PAID PLANS", 6 pertanyaan (collapsed).
6. Footer (sama seperti homepage).

### For Work (`forwork.html`)

1. Header (sama seperti homepage).
2. H1 "Northstack Lab is built for work" + subteks "We're getting Northstack Lab ready for companies of all sizes."
3. Gambar jendela Northstack Lab dengan tab "Work" dan prompt "Is Northstack Lab Website - Figma updated to match the feedback from Jane in Slack?"
4. FAQ (9 pertanyaan, collapsed).
5. Footer (sama seperti homepage).

### Apps (`apps.html`)

1. Header (sama seperti homepage).
2. H1 "All your apps, working together." + subteks "Northstack Lab pulls in the right context across your apps, so you can move through your day without missing a detail." + tombol "Join the Waitlist".
3. "Featured apps" — carousel dengan 6 aplikasi + tombol "Previous featured apps" [disabled] dan "More featured apps".
4. Daftar "Apps" (18 nama aplikasi).
5. Footer (sama seperti homepage).

### Careers (`careers.html` — halaman asli di northstacklab.example)

1. H1 "Build the future of the Internet." + dua paragraf pengantar.
2. Seksi "Open Roles" + teks Talent Pools + daftar peran menampilkan "Loading...".
3. FAQ "Frequently Asked Questions" (Question 1–6).
4. Email "hello@northstacklab.example".
5. Footer "Copyright2026The Browser Company" + catatan jujur bahwa halaman asli berada di northstacklab.example.

### 404 (`not-found.html` — untuk /about, /blog, /contact)

1. H1 "404" + teks "This page could not be found." + tombol "Go back home".

## 7. PER SECTION

### 7.1 Homepage — Header

- Pil putih mengambang di tengah atas.
- Logo: "Northstack Lab" (ikon hitam setengah lingkaran + teks "Northstack Lab").
- Menu: "What's New", "Apps", "Security" (urutan persis ini).
- Tombol "Join the Waitlist" muncul sebagai pil putih di kanan atas setelah scroll; di hero berupa tombol hitam.
- Tujuan "What's New" (/release-notes/latest) dan "Security" TIDAK dibuka/diverifikasi — tautan non-navigasi di replika. "Apps" mengarah ke `apps.html`.

### 7.2 Homepage — Hero

- H1: "More than a browser. A better workday."
- Subteks: tidak tercatat — tidak ada paragraf subteks di bawah H1 yang terbaca; langsung video/gambar jendela browser Northstack Lab. JANGAN karang subteks.
- Tombol hero: "Join the Waitlist" (tombol hitam).
- Keterangan: "Available for macOS and Windows".
- Panel video hero: 4 elemen `<video>` terdaftar di DOM, semuanya berlabel "Unable to play media." [disabled] pada tampilan browser observasi; tidak ada tombol play, kontrol, atau durasi yang terlihat. Secara visual tampilan hero BERUBAH antar pemuatan: sekali latar kuning dengan huruf besar "Northstack Lab", sekali latar krem dengan jendela browser Northstack Lab — menunjukkan video/animasi hero berganti adegan. Autoplay dan durasi: tidak tercatat.
- Replika: hero sebagai panel berlabel yang berganti di antara dua adegan teramati (kuning "Northstack Lab" ↔ krem/jendela browser Northstack Lab) + catatan jujur "video tidak dapat diputar di browser observasi ('Unable to play media.')". TIDAK ADA tag `<video>` di build.

### 7.3 Homepage — "Northstack Lab reads..."

- Teks: "Northstack Lab reads. Northstack Lab writes. Northstack Lab does. Northstack Lab finds. Northstack Lab builds."
- Teks: "Every tab, every app, every file — Northstack Lab sees the whole picture."
- Tombol: "Learn more" (tujuan tidak diklik/diverifikasi — tautan non-navigasi di replika).

### 7.4 Homepage — "Built for the way you work"

- Teks ganda: "Built for" + "the way you work" (salah satunya terbaca sebagai "Built for the way you work").
- Teks: "Every app in one place".
- 5 kartu bernomor:
  - "01 Start your day with the Morning Brief" — deskripsi: "A Morning Brief isn't just a summary — it's the start of your day."
  - "02 One prompt, every answer" — deskripsi: tidak tercatat dalam laporan inspeksi.
  - "03 Your work, in context" — deskripsi: tidak tercatat dalam laporan inspeksi.
  - "04 Tasks, handled" — deskripsi: tidak tercatat dalam laporan inspeksi.
  - "05 Decisions, made" — deskripsi: tidak tercatat dalam laporan inspeksi.
- Deskripsi kartu 02–05 TIDAK dikarang; di replika ditulis "tidak tercatat" secara jujur.

### 7.5 Homepage — Privacy

- Judul: "Privacy first with you in control".
- Teks: "Northstack Lab keeps your data yours. Everywhere, all the time."
- Tiga item: "Your data stays yours", "Your work stays yours", "Your conversations stay yours".
- Tombol: "Learn more" (tujuan tidak diklik/diverifikasi — tautan non-navigasi di replika).

### 7.6 Homepage — Penutup

- Teks: "Ready for better days at work?"
- Teks: "Download Northstack Lab to start your better days at work."
- Tombol: "Join the Waitlist".
- Keterangan: "Available for macOS and Windows".

### 7.7 Footer (semua halaman northstacklab.example)

- 4 kolom:
  - "PRODUCT": "FOR WORK" (→ `forwork.html`), "RELEASE NOTES", "CHANGELOG", "WINDOWS" (tujuan tidak dibuka — tautan non-navigasi).
  - "RESOURCES": "HELP", "STATUS", "PRIVACY", "TERMS OF USE", "SECURITY", "TRUST CENTER" (tujuan tidak dibuka — tautan non-navigasi).
  - "COMPANY": "ABOUT US" (tautan eksternal ke https://northstacklab.example), "CAREERS" (→ `careers.html`), "NEWSLETTER", "EARLY BIRDS PROGRAM" (tujuan tidak dibuka — tautan non-navigasi).
  - "CONNECT": "X", "LINKEDIN", "INSTAGRAM" (tujuan tidak dibuka — tautan non-navigasi).
- Logo melingkar: "THE BROWSER COMPANY OF NY".
- Alamat, email, telepon: tidak tercatat (tidak ada di footer).
- Copyright: "COPYRIGHT ©2026" dan "DESIGNED AND BUILT BY THE BROWSER COMPANY OF NEW YORK".

### 7.8 Plans (`plans.html`)

- Judul halaman: "Northstack Lab Browser | Plans". H1: "A better workday is waiting".
- Kartu 1 — "Better Browser": "A better browser, without the AI." — harga "Free". Fitur: "Profiles and tab groups", "Split-view and picture-in-picture video", "Built-in ad and tracking blocker", "Cross-device sync". Tombol: "Join the Waitlist".
- Kartu 2 — "Better Answers": label "MOST POPULAR". "Start every day briefed, with Northstack Lab ready to work for you." — harga "$10/month". Fitur: "Get the Morning Brief for a daily edition of everything you may missed" (sic — tulis persis seperti di halaman), "Ask Northstack Lab to find, summarize, draft, or build what you need", "Connect your tools in one place so Northstack Lab can work across all of them", "Keep your data yours with security at the core of how Northstack Lab works". Tombol: "Join the Waitlist".
- Kartu 3 — "Better Days": "Put Northstack Lab to work on every project, every day, all day long." — harga "$100/month". Fitur: "Everything in Better Answers", "20x more asks for enough chats, tasks, reports and decks for Northstack Lab to work alongside you all day". Tombol: "Join the Waitlist".
- Di bawah kartu: "Want Northstack Lab to do more? Add credits to any plan, any time." / "USAGE LIMITS APPLY" / tautan "GET IN TOUCH" / "TO LEARN ABOUT OUR ENTERPRISE AI SECURITY AND PRIVACY FEATURES."
- FAQ: "Frequently asked questions", kategori: "PLANS & PRICING", "FREE TRIAL", "BILLING & USAGE", "AVAILABILITY OF PAID PLANS". Pertanyaan (jawaban tidak dibuka): "What plans does Northstack Lab offer?", "Can I change or cancel my plan?", "How does the free trial work?", "How am I charged?", "When do paid plans start?", "I'm on Windows — does this apply to me?"
- Harga hanya simbol "$", tanpa kode mata uang (tidak ada "USD"/"EUR"/"GBP"). Tidak ada harga di homepage.

### 7.9 For Work (`forwork.html`)

- Judul halaman: "Northstack Lab Browser | Work". H1: "Northstack Lab is built for work".
- Subteks: "We're getting Northstack Lab ready for companies of all sizes."
- Gambar jendela Northstack Lab (panel placeholder berlabel di replika) dengan tab "Work" dan prompt: "Is Northstack Lab Website - Figma updated to match the feedback from Jane in Slack?"
- FAQ (collapsed, tanda "+" di kanan, jawaban tidak dibuka): "What is Northstack Lab?", "What makes Northstack Lab better than using my old browser with ChatGPT?", "Is Northstack Lab SOC 2 compliant?", "Does Northstack Lab support enterprise MDM controls?", "Does Northstack Lab or its AI systems train on corporate data?", "Does Northstack Lab offer AI security controls?", "How is my data kept private in Northstack Lab?", "Does Northstack Lab support Single Sign On (SSO)?", "Can I import my bookmarks, extensions, profiles, tabs, passwords, and history?"
- Harga/formulir: tidak ada.

### 7.10 Apps (`apps.html`)

- Judul halaman: "Apps | Northstack Lab Browser". H1: "All your apps, working together."
- Subteks: "Northstack Lab pulls in the right context across your apps, so you can move through your day without missing a detail."
- Tombol: "Join the Waitlist".
- "Featured apps" (carousel):
  - "Slack — Keep your team in sync"
  - "Figma — Your designs, connected"
  - "Notion — Your knowledge, connected"
  - "Granola — From meeting to momentum"
  - "Google — Less searching. More doing."
  - "LinkedIn — Start one step ahead"
  - Tombol: "Previous featured apps" [disabled] dan "More featured apps" (tidak diklik saat observasi).
- Daftar "Apps" (antara lain): "Slack", "Gmail", "Google Calendar", "Google Drive", "Notion", "Jira", "Confluence", "Amplitude", "Granola", "Loom", "GitHub", "LinkedIn", "Linear", "Figma", "Teams", "Outlook", "SharePoint", "Zoom".
- Harga: tidak ada.

### 7.11 Careers (`careers.html` — asli di northstacklab.example)

- Judul halaman: "Careers - The Browser Company". H1: "Build the future of the Internet."
- Teks: "The Browser Company of New York is a group of friendly humans working to make the internet feel more like home again. But how?"
- Teks: "The web browser is one of the most important tools we use — not just on our computers, but in our lives."
- Seksi "Open Roles": "Even if you don't fit the exact role that fits your qualifications, it's worth dropping your details to one of our Talent Pools. We always review folks in our Talent Pools when opening up new roles!"
- Daftar peran menampilkan "Loading..." (tidak ada nama peran yang terukur — replika sebagai "Loading..." berlabel jujur).
- FAQ: "Frequently Asked Questions", "Question 1: Why do web browsers still matter?" sampai "Question 6: What's your approach to pay, benefits, and everything in between?" (jawaban tidak dibuka).
- Email: "hello@northstacklab.example". Hanya tautan "Talent Pools." dan email tersebut; field formulir tidak tercatat.
- Footer: "Copyright2026The Browser Company" (juga ada grup "COPYRIGHT 2025").
- Catatan jujur di halaman replika: halaman asli berada di northstacklab.example (domain terpisah).

### 7.12 Halaman 404 (`not-found.html` — /about, /blog, /contact)

- Judul halaman: "Northstack Lab Browser | Page Not Found". H1: "404".
- Teks: "This page could not be found."
- Tombol: "Go back home" (→ `index.html`).
- Tidak ada tautan blog di header/footer. Tidak ada tautan kontak di header/footer.

### 7.13 The Browser Company (https://northstacklab.example — BUKAN bagian build)

- Judul: "The Browser Company". H1: "We're building better ways to use the internet with Northstack Lab and Arc ."
- Tautan: "Northstack Lab BROWSER", "ARC BROWSER", "COMPANY VALUES", "JOBS", "NEWSLETTER", "@BROWSERCOMPANY".
- Footer: "Copyright2026The Browser Company" (juga ada grup "COPYRIGHT 2025").
- Catatan: halaman ini secara visual hanya menampilkan logo melingkar "THE BROWSER COMPANY OF NY" di tengah layar krem, meskipun H1 ada di DOM; durasi/penyebabnya tidak tercatat.
- Domain terpisah — JANGAN replika penuh domain itu; di build Northstack Lab, "ABOUT US" cukup tautan eksternal berlabel ke https://northstacklab.example

## 8. KOMPONEN & INTERAKSI

- Header pil mengambang: sticky — pil "What's New / Apps / Security" dan pil "Join the Waitlist" tetap terlihat saat scroll.
- Hero video: panel berganti adegan (kuning "Northstack Lab" ↔ krem/jendela browser Northstack Lab); 4 elemen `<video>` di DOM berlabel "Unable to play media." [disabled]; tidak ada tombol play, kontrol, atau durasi.
- Carousel "Featured apps" (Apps): tombol "Previous featured apps" [disabled] dan "More featured apps"; tidak diklik saat observasi.
- Accordion FAQ (Plans dan For Work): tanda "+" di kanan, semua collapsed; jawaban tidak dibuka.
- "Join the Waitlist": hanya tautan/tombol, tanpa field nama/email — replika sebagai tombol/link, bukan form.
- TIDAK ada loader. TIDAK ada cookie banner, pop-up, atau modal. TIDAK ada marquee, counter angka, kata berputar, atau animasi hover yang terukur; scroll-reveal tidak tercatat.

### §8A Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Video hero berganti adegan (kuning "Northstack Lab" ↔ krem/jendela browser Northstack Lab) | Otomatis / pergantian adegan video | Latar hero berubah antar pemuatan: sekali latar kuning dengan huruf besar "Northstack Lab", sekali latar krem dengan jendela browser Northstack Lab | tidak tercatat | V |
| 2 | Header pil tetap terlihat saat scroll (sticky/mengambang) | Scroll | Pil putih "What's New / Apps / Security" di tengah atas dan pil "Join the Waitlist" di kanan atas tetap terlihat saat scroll | tidak tercatat | V |
| 3 | Carousel "Featured apps" (halaman Apps) | Klik "Previous featured apps" / "More featured apps" | Carousel menampilkan aplikasi unggulan: Slack, Figma, Notion, Granola, Google, LinkedIn; tombol "Previous featured apps" [disabled] saat observasi | tidak tercatat | V |
| 4 | Accordion FAQ halaman Plans | Klik pertanyaan (tanda "+" di kanan) | Semua pertanyaan collapsed; jawaban tidak dibuka | tidak tercatat | V |
| 5 | Accordion FAQ halaman For Work | Klik pertanyaan (tanda "+" di kanan) | Semua pertanyaan collapsed; jawaban tidak dibuka | tidak tercatat | V |
| 6 | Durasi / interval pergantian adegan video hero | Otomatis | Berapa lama tiap adegan tampil dan interval pergantiannya: tidak tercatat | tidak tercatat | B |
| 7 | Autoplay video hero | Load halaman | Apakah video hero autoplay dan dari adegan mana dimulai: tidak tercatat (video berlabel "Unable to play media.") | tidak tercatat | B |
| 8 | Perilaku buka/tutup accordion FAQ Plans + isi jawaban | Klik pertanyaan | Jawaban tidak dibuka; perilaku buka/tutup dan isi jawaban belum terverifikasi | tidak tercatat | B |
| 9 | Perilaku buka/tutup accordion FAQ For Work + isi jawaban | Klik pertanyaan | Jawaban tidak dibuka; perilaku buka/tutup dan isi jawaban belum terverifikasi | tidak tercatat | B |
| 10 | Perilaku klik carousel "Featured apps" | Klik "Previous featured apps" / "More featured apps" | Tombol tidak diklik; apakah daftar bergeser dan ke aplikasi mana belum terverifikasi | tidak tercatat | B |
| 11 | Animasi scroll-reveal | Scroll, saat masuk viewport | Timing kemunculan elemen saat scroll: tidak diukur atau dikonfirmasi selama observasi | tidak tercatat | B |
| 12 | Animasi hover | Hover | Animasi hover yang terukur: tidak teramati | tidak tercatat | B |
| 13 | Tujuan tautan "Join the Waitlist" | Klik "Join the Waitlist" | Tujuan tautan tidak diklik/diverifikasi | tidak tercatat | B |
| 14 | Tujuan tautan "Learn more" | Klik "Learn more" | Tujuan tautan tidak diklik/diverifikasi | tidak tercatat | B |
| 15 | Loader / preloader | — | Tidak ada loader di load awal maupun reload homepage | tidak tercatat | X |
| 16 | Elemen video yang dapat diputar (tombol play / kontrol / durasi) | — | 4 elemen video di DOM homepage semuanya berlabel "Unable to play media." [disabled]; tidak ada tombol play, kontrol, atau durasi yang terlihat | tidak tercatat | X |
| 17 | Elemen video di halaman Plans, For Work, Apps | — | Tidak ditemukan elemen video di halaman Plans, For Work, dan Apps | tidak tercatat | X |
| 18 | Cookie banner / pop-up / modal | — | Tidak ada cookie banner, pop-up, atau modal di homepage, Plans, For Work, Apps, Careers, maupun halaman 404 | tidak tercatat | X |
| 19 | Marquee | — | Tidak ada marquee yang teramati | tidak tercatat | X |
| 20 | Counter angka | — | Tidak ada counter angka yang teramati | tidak tercatat | X |
| 21 | Kata berputar di headline | — | Tidak ada kata berputar yang teramati | tidak tercatat | X |

Terdokumentasi: 5 gerakan. Belum teramati: 16 gerakan/elemen.

## 9. ALUR

- Navigasi utama: header → "Apps" ke `apps.html`; "What's New" dan "Security" tujuan tidak diverifikasi (tautan non-navigasi).
- Footer: "FOR WORK" → `forwork.html`; "CAREERS" → `careers.html`; "ABOUT US" → tautan eksternal https://northstacklab.example tautan footer lainnya non-navigasi.
- "Join the Waitlist": tombol/link saja, tanpa form — tujuan tidak diklik/diverifikasi.
- Plans: pilih kartu plan → tombol "Join the Waitlist" (tujuan tidak diverifikasi).
- 404: tombol "Go back home" → `index.html`.
- Tidak ada alur form, keranjang, atau checkout di situs ini.

## 10. RESPONSIF

- Observasi hanya desktop (1919×998). Layout mobile dan tablet TIDAK dicek — belum terverifikasi, jangan ditebak.
- Build memakai media query sederhana di bawah 900px (tumpukan kolom) sebagai pendekatan layout, bukan replika terverifikasi.

## 11. YANG TIDAK ADA

- TIDAK ada loader/preloader di halaman mana pun.
- TIDAK ada elemen video yang dapat diputar, tombol play, kontrol, atau durasi video di halaman mana pun.
- TIDAK ada cookie banner, pop-up, atau modal di halaman mana pun.
- TIDAK ada formulir dengan field di halaman northstacklab.example mana pun yang dibuka (hanya tautan/tombol "Join the Waitlist").
- TIDAK ada harga di homepage; harga hanya di halaman Plans, hanya simbol "$" tanpa kode mata uang.
- TIDAK ada halaman About, Blog, atau Contact (/about, /blog, /contact semuanya 404).
- TIDAK ada alamat, email, atau telepon di footer.
- TIDAK ada marquee, counter angka, kata berputar, atau animasi hover yang terukur.
- TIDAK ada tautan blog atau kontak di header/footer.
- TIDAK ada sign-in.

## 12. YANG BELUM PASTI

1. Subteks hero — tidak ada paragraf subteks di bawah H1 yang terbaca; jangan dikarang.
2. Deskripsi kartu 02–05 di section "Built for the way you work" — hanya deskripsi kartu 01 yang teramati lengkap.
3. Satu heading "Why use Northstack Lab?" sempat terbaca pada pembacaan elemen awal, tetapi TIDAK muncul pada pembacaan DOM penuh berikutnya — urutan/keberadaannya TIDAK terverifikasi; heading itu TIDAK dibangun.
4. Semua durasi (loader, video hero, animasi, scroll-reveal, hover) — tidak tercatat.
5. Layout mobile/tablet — hanya desktop yang dicek.
6. Jawaban FAQ Plans (6 pertanyaan) dan For Work (9 pertanyaan) — tidak dibuka.
7. Tujuan tautan "Join the Waitlist", "Learn more", "What's New" (/release-notes/latest), "Security", "Release Notes", "Changelog", "Windows", "Help", "Status", "Privacy", "Terms of Use", "Trust Center", "Newsletter", "Early Birds Program", X/LinkedIn/Instagram — tidak diklik/diverifikasi.
8. Perilaku klik carousel "Featured apps" — tombol tidak diklik.
9. Isi di balik "Talent Pools." di halaman Careers; nama peran (daftar menampilkan "Loading...").
10. Penyebab halaman northstacklab.example secara visual hanya menampilkan logo melingkar di tengah layar krem — tidak tercatat.
11. Warna hex dan berat font — perkiraan visual, bukan nilai stylesheet.
12. Teks yang terpotong di tampilan observasi (mis. deskripsi kartu Apps, "without missing a deta…") — dikutip hanya sejauh yang terlihat.
