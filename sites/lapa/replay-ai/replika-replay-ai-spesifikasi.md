# Spesifikasi Replika — Threadline 10

- URL: https://threadline10.example (BUKAN threadline10.example — jangan campuradukkan isinya)
- Jenis situs: Company profile / landing page multi-halaman — platform lisensi data (data licensing)
- Tanggal observasi: Kamis, 26 November 2026, desktop, observasi visual live di browser (tanpa sign-in, tanpa pembelian, tanpa mengisi/mengirim form, tanpa mengklik tombol cookie/consent)
- Sumber: `~/workspace/replika-website-270/inspeksi-visual-batch23-2026-11-26.md`, section "## Threadline 10" (satu-satunya sumber kebenaran visual)
- Panduan: `~/workspace/replika-website/prompt-umum-replika-1-1.md` (panduan replika v2)
- Catatan: nilai hex adalah perkiraan visual, bukan nilai dari stylesheet. Semua angka uang hanya memakai "$" persis seperti tertulis di situs; situs tidak menulis kode mata uang apa pun, dan tidak ada kode mata uang yang ditambahkan di replika. Yang tidak terverifikasi live ditulis "tidak tercatat".

## 1. IDENTITAS

- Nama situs: Threadline 10 (Threadline 10)
- URL: https://threadline10.example (dialihkan ke https://threadline10.example)
- Judul homepage: "Threadline 10 | Threadline 10"
- Jenis situs: Company profile / landing page multi-halaman untuk platform yang melisensikan data operasi perusahaan ke lab AI.
- Tanggal observasi: 26 November 2026.

## 2. PETA SITUS

Situs BANYAK HALAMAN. Halaman utama yang ditiru: homepage + /about, /careers, /ai-buyers, /data-privacy, /referrals, /value-my-data, /request-catalog-access, /privacy, /terms, dan halaman 404.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | https://threadline10.example | Logo / halaman utama |
| AI buyers | https://threadline10.example | Header ("AI buyers"), footer Partners ("AI BUYERS") |
| Data privacy | https://threadline10.example | Header ("Data privacy"), footer Partners ("DATA PRIVACY") |
| Referrals | https://threadline10.example | Header ("Referrals"), footer Partners ("REFERRALS") |
| Careers | https://threadline10.example | Header ("Careers"), footer Company ("CAREERS") |
| About | https://threadline10.example | Footer Company ("ABOUT") |
| Value my data | https://threadline10.example | Tombol header "Value my data", tombol hero "Value my data", CTA akhir |
| Request catalog access | https://threadline10.example | CTA "Request catalog access" di /ai-buyers |
| Privacy Policy | https://threadline10.example | Footer Legal ("PRIVACY POLICY") |
| Terms of Use | https://threadline10.example | Footer Legal ("TERMS OF USE") |
| Pricing | https://threadline10.example | — (tidak ada tautan; URL langsung = 404 polos) |
| Blog | https://threadline10.example | — (tidak ada tautan; URL langsung = 404 polos) |
| Contact | https://threadline10.example | — (tidak ada tautan; URL langsung = 404 polos) |
| /privacy-policy | https://threadline10.example | — (URL langsung = 404; yang benar /privacy) |
| /terms-of-use | https://threadline10.example | — (URL langsung = 404; yang benar /terms) |
| Halaman 404 | (URL apa pun yang tidak ada, mis. /pricing, /blog, /contact) | — |

Halaman di balik sign-in: tidak ditemukan tautan sign-in di header/footer halaman mana pun yang dibuka.

## 3. PALET WARNA

Perkiraan visual dari screenshot (bukan nilai stylesheet):

- Latar utama: putih — dipakai di homepage dan sebagian besar halaman.
- Teks utama: hitam / hampir hitam.
- Teks sekunder: abu-abu gelap.
- Aksen: hitam — dipakai pada tombol utama ("Value my data", "REFER A COMPANY", "REQUEST CATALOG ACCESS") dengan teks putih.
- Garis pemisah: tipis, abu-abu muda.
- Halaman 404: putih polos.
- Warna aksen lain: tidak tercatat secara pasti (tidak diverifikasi dari stylesheet).

## 4. TIPOGRAFI

- Font display / judul besar: sans-serif grotesque, berat medium (teramati) — tidak ditebak sebagai extra-bold.
- Font isi: sans-serif, regular, ukuran relatif lebih kecil dari judul, rata kiri (teramati).
- Font mono/label: label kecil huruf kapital untuk penanda section ("01 Product", "02 Company", dsb.), label industri (LEGAL, HEALTHCARE, …), dan strip kode ("DEF LOAD_DATASET(SOURCE): …").
- Alignment: hero dan judul section rata kiri (teramati).
- Line-height / ukuran persis: tidak tercatat (tidak diukur dari stylesheet).

## 5. LAYOUT UMUM

- Container dengan padding sisi; konten tersusun sebagai section berurutan dari atas ke bawah.
- Header satu baris di atas: logo kiri, nav tengah, tombol CTA kanan.
- Footer multi-kolom bernomor (01–04) + baris bawah copyright.
- Radius sudut: tombol pill / radius kecil (tidak tercatat persis).
- Bayangan: tidak tercatat secara pasti.
- Garis pemisah tipis antar-section (tidak tercatat persis).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://threadline10.example)
Header → Hero (H1 + subtext + 2 tombol + statistik $10M / 4X / 25B+) → "You already own the asset." / "Turn data into a balance-sheet asset." → "Your data is worth more than you think." (rentang valuasi) → "How it works." (4 langkah) → "Data De-Identification." (3 tab) → "Where your data gets sold." (daftar industri, tampil dua kali) → "Any industry. Any size." → FAQ "Questions about licensing" (8 pertanyaan) → CTA akhir "Find out what your data is worth" → Footer → Banner cookie (bawah).

### About (/about)
Header → H1 "We exist to give companies a new way to grow." → "OUR STORY" → "OUR PURPOSE" (perbandingan CASH vs OPERATING DATA) → Footer → Banner cookie.

### Careers (/careers)
Header → H1 "Every company has data. We turn it into revenue." → Nilai 01–06 → "OPEN ROLES" (filter + kotak search + 11 lowongan) → "Don't see a fit?" + "hello@threadline10.example" → Footer → Banner cookie.

### AI buyers (/ai-buyers)
Header → H1 "Real-world enterprise data for AI training." + subtext + CTA "Request catalog access" → Katalog sumber data → Contoh dataset ("Dataset SP-87: 240M+ support records") → Footer → Banner cookie.

### Data privacy (/data-privacy)
Header → H1 "Securely license your data. Stay in compliance." → De-identifikasi ("60+ categories", standar HIPAA "eighteen categories", klaim "3X more identifiers than the leading frontier AI") → "Your data stays yours." → "[01] STRUCTURE [02] COUNSEL [03] LIABILITY [04] OWNERSHIP" → Footer → Banner cookie.

### Referrals (/referrals)
Header → H1 "Refer a company. Earn $10,000+" + tombol "REFER A COMPANY" → Proses 4 langkah → Rentang imbalan menurut ukuran perusahaan → FAQ referral (8 pertanyaan) → Footer → Banner cookie.

### Value my data (/value-my-data)
Header → H1 "See what your data could be worth." → Form (tidak diisi saat observasi) → Tombol "Value my data" (disabled) → Footer → Banner cookie.

### Request catalog access (/request-catalog-access)
Header → H1 "Get access to the catalog." → Form (tidak diisi saat observasi) → Tombol "REQUEST CATALOG ACCESS" (disabled) → Widget Cloudflare "Verifying..." → Footer → Banner cookie.

### Privacy (/privacy)
Header → Judul "Privacy Policy | Threadline 10" → "LAST UPDATED: SEPTEMBER 28, 2026" → Isi kebijakan (teks lengkap tidak tercatat verbatim) → Kontak "hello@threadline10.example" → Footer → Banner cookie.

### Terms (/terms)
Header → Judul "Terms of Use | Threadline 10" → "LAST UPDATED: SEPTEMBER 28, 2026" → Isi ketentuan (teks lengkap tidak tercatat verbatim) → Alamat + kontak → Footer → Banner cookie.

### Halaman 404 (/pricing, /blog, /contact, /privacy-policy, /terms-of-use)
Halaman putih polos: "404" / "This page could not be found." — tanpa redirect, tanpa halaman pengganti.

## 7. PER SECTION

### 7.1 Header (semua halaman)

- Logo: "Threadline 10" (kiri).
- Nav: "AI buyers", "Data privacy", "Referrals", "Careers" (urutan itu).
- Tombol hitam: "Value my data" (kanan).
- Tidak ada tautan pricing, sign-in, atau pencarian di header.

### 7.2 Homepage — Hero

- H1: "Fund growth by licensing the data you already have."
- Subtext: "Threadline 10 licenses your company's operating data to the AI labs building the future — with de-identification and legal cover, and no upfront cost."
- Tombol: "Value my data" dan "How it works".
- Statistik hero:
  - "$10M" — "In data licensing already paid out"
  - "4X" — "More than comparable growth capital"
  - "25B+" — "Records cleaned and licensed"

### 7.3 Homepage — "You already own the asset."

- Judul: "You already own the asset."
- Sub-judul: "Turn data into a balance-sheet asset."
- Isi paragraf lengkap: tidak tercatat verbatim.

### 7.4 Homepage — "Your data is worth more than you think."

- Judul: "Your data is worth more than you think."
- Rentang valuasi menurut jumlah karyawan:
  - 10–20 orang: "$100K - $250K"
  - 20–50 orang: "$250K - $1M"
  - 50–250 orang: "$1M - $5M"
  - 250+ orang: "$5M+"

### 7.5 Homepage — "How it works."

- Judul: "How it works."
- 4 langkah:
  - 01 "Valuation"
  - 02 "De-identification"
  - 03 "Offer & licensing"
  - 04 "Get paid"
- Ringkasan alur: valuasi gratis lewat panggilan 120 menit, data di-de-identifikasi, lalu penawaran lisensi dan pembayaran berulang / revenue share.
- Teks lengkap tiap langkah: tidak tercatat verbatim.

### 7.6 Homepage — "Data De-Identification."

- Judul: "Data De-Identification."
- Tab: "The pipeline", "Coverage", "Policy".
- Hanya isi tab "The pipeline" yang terlihat: "60+ categories", klaim "3X more identifiers than the leading frontier AI".
- Isi tab "Coverage" dan "Policy": tidak tercatat.

### 7.7 Homepage — "Where your data gets sold."

- Judul: "Where your data gets sold."
- Daftar industri (16): LEGAL, HEALTHCARE, FINANCE, REAL ESTATE, EDUCATION, RETAIL, MANUFACTURING, LOGISTICS, MEDIA, HOSPITALITY, ENERGY, GOVERNMENT, INSURANCE, TRANSPORTATION, TELECOM, E-COMMERCE.
- Daftar ini tampil DUA kali di halaman.

### 7.8 Homepage — "Any industry. Any size."

- Judul: "Any industry. Any size."
- Kategori ukuran: 10–20, 20–50, 50–250, 250+ PEOPLE.

### 7.9 Homepage — FAQ "Questions about licensing"

- Judul: "Questions about licensing".
- 8 pertanyaan (judul saja yang tercatat):
  1. "What happens to my data?"
  2. "How do you de-identify my data?"
  3. "How is my data valued?"
  4. "What data do you license?"
  5. "Who buys my data?"
  6. "What if I shut down my company?"
  7. "How long does it take?"
  8. "What if I'm no longer the owner?"
- Hanya jawaban Q01 yang sempat terlihat terbuka; isi jawabannya tidak tercatat. Jawaban Q02–Q08 tidak tercatat.

### 7.10 Homepage — CTA akhir

- Judul: "Find out what your data is worth"
- Tombol: "Value my data".

### 7.11 Footer (semua halaman)

- 01 Product — OVERVIEW (→ /#overview), HOW IT WORKS (→ /#how-it-works), VALUATION, DATA CLEANING. Href VALUATION dan DATA CLEANING tidak tercatat.
- 02 Company — ABOUT, CAREERS.
- 03 Partners — AI BUYERS, DATA PRIVACY, REFERRALS.
- 04 Legal — PRIVACY POLICY (→ /privacy), TERMS OF USE (→ /terms), tombol "COOKIE SETTINGS".
- Baris bawah: "© 2026 Threadline 10. ALL RIGHTS RESERVED", "SUNSETS HQ CORP.", tautan "X (Twitter)" dan "LinkedIn" (tujuan tautan tidak tercatat).
- TIDAK ada email, telepon, atau alamat kantor di footer.

### 7.12 About (/about)

- Judul halaman: "About — Threadline 10".
- H1: "We exist to give companies a new way to grow."
- "OUR STORY" (ringkasan): pendiri bercerita pernah menjual satu perusahaan, menutup satu, dan mendirikan Sunset yang "has helped thousands of founders wind down their companies"; data operasi perusahaan — email, Slack, dokumen, tiket, source code — kini dibutuhkan lab AI karena "Frontier AI labs have run out of public data".
- Label "FOUNDER & CEO" terlihat, tetapi nama pendiri tidak tercatat.
- "OUR PURPOSE": "Your data should earn, just like your cash." — perbandingan CASH / "A BANK" / YIELD vs OPERATING DATA / Threadline 10 / YIELD.

### 7.13 Careers (/careers)

- Judul halaman: "Threadline 10 | Careers".
- H1: "Every company has data. We turn it into revenue."
- Nilai perusahaan 01–06: "Be the painkiller", "Keep your promises", "Swing big, learn fast", "Make it world-class", "Carry each other", "Set good goals".
- "OPEN ROLES" — 11 lowongan, semuanya "NEW YORK" dan "FULL-TIME".
- Filter: "ALL 11", "SALES 1", "MARKETING 1", "ENGINEERING 6", "Threadline 10 3".
- Daftar lowongan:
  1. Account Executive, Data Partnerships
  2. Head of Marketing
  3. RL Environment Engineer
  4. Data Scientist
  5. Full-Stack Product Engineer
  6. Engineering Manager
  7. Machine Learning Engineer
  8. Backend Engineer — Data Pipeline
  9. Build Your Own Job Description
  10. Strategic Project Lead
  11. Head of Product
- Kotak "Search All roles" (tidak digunakan saat observasi).
- "Don't see a fit?" + "hello@threadline10.example".
- TIDAK ada angka gaji di daftar lowongan. Detail tiap lowongan TIDAK dibuka.

### 7.14 AI buyers (/ai-buyers)

- Judul halaman: "AI buyers — Real-world enterprise data for AI training".
- H1: "Real-world enterprise data for AI training."
- Subtext: "Threadline 10 partners with companies across every industry to license the record of how they operate. Clear provenance, de-identified, never synthetic."
- CTA: "Request catalog access" → /request-catalog-access.
- Katalog sumber data: "Slack", "Atlassian", "GitHub", "Notion", "Intercom", "Asana", "Google Docs/Sheets", "GitLab", "Linear", "Microsoft Teams", "+10 MORE".
- Contoh dataset: "Dataset SP-87: 240M+ support records" (teks kartu dataset lengkap tidak tercatat seluruhnya).

### 7.15 Data privacy (/data-privacy)

- Judul halaman: "Threadline 10 | Data Privacy".
- H1: "Securely license your data. Stay in compliance."
- De-identifikasi mencakup "60+ categories"; standar HIPAA "eighteen categories"; klaim "3X more identifiers than the leading frontier AI".
- Bagian "Your data stays yours."
- "[01] STRUCTURE [02] COUNSEL [03] LIABILITY [04] OWNERSHIP".

### 7.16 Referrals (/referrals)

- Judul halaman: "Referrals — Earn $10,000+ referring companies to Threadline 10".
- H1: "Refer a company. Earn $10,000+".
- Tombol: "REFER A COMPANY" (tujuan tautan tidak tercatat — tidak diklik).
- Proses 4 langkah: Submit a referral → We reach out → They license their data → You get paid.
- FAQ referral: 8 pertanyaan (judul pertanyaan dan sebagian besar jawaban tidak tercatat; satu jawaban singkat terlihat: "No. It's paid separately by Threadline 10.").
- Angka imbalan:
  - "$10,000+", "$10K+"
  - "$10K - $30K+" (20–50 PEOPLE)
  - "$30K - $50K+" (50–250 PEOPLE)
  - "every closed referral pays at least $10K"
  - "One-time per company, and no cap"

### 7.17 Value my data (/value-my-data)

- Judul halaman: "Value My Data — See what your data could be worth".
- H1: "See what your data could be worth."
- Form HANYA diamati, tidak diisi: Company name (placeholder "Acme Inc."), Work email ("hello@threadline10.example"), Company industry, lokasi tim, status operasional, Years of operation, jumlah karyawan, porsi komunikasi berbahasa Inggris, kepemilikan codebase.
- Tombol "Value my data" dalam keadaan disabled.

### 7.18 Request catalog access (/request-catalog-access)

- Judul halaman: "Request catalog access — Real-world enterprise data for AI".
- H1: "Get access to the catalog."
- Form HANYA diamati, tidak diisi: Name ("Jane Smith"), Business email, "Which best describes you?" (Frontier AI lab / RL environment / Data broker / Other).
- Tombol "REQUEST CATALOG ACCESS" dalam keadaan disabled.
- Widget Cloudflare "Verifying..." (tidak diinteraksi).

### 7.19 Privacy (/privacy)

- Judul halaman: "Privacy Policy | Threadline 10".
- "LAST UPDATED: SEPTEMBER 28, 2026".
- "Threadline 10 Data, Inc., a Delaware corporation".
- Kontak: "hello@threadline10.example".
- Teks lengkap isi kebijakan: tidak tercatat verbatim.

### 7.20 Terms (/terms)

- Judul halaman: "Terms of Use | Threadline 10".
- "LAST UPDATED: SEPTEMBER 28, 2026".
- "Threadline 10 Data, LLC, a Delaware limited liability company".
- Alamat: "45 Main Street, Suite 502, Brooklyn, New York 11201".
- Kontak: "hello@threadline10.example".
- Pengguna "18 years of age or older" dan berdomisili di AS.
- Teks lengkap isi ketentuan: tidak tercatat verbatim.

### 7.21 Halaman 404

- Halaman putih polos: "404" / "This page could not be found."
- Berlaku untuk /pricing, /blog, /contact, /privacy-policy, /terms-of-use — tanpa redirect dan tanpa halaman pengganti.

### 7.22 Banner cookie (hampir semua halaman)

- Muncul di bagian bawah halaman (terlihat setelah pemuatan awal / pada kunjungan berikutnya).
- Teks: "Optional measurement helps us understand how you found us and measure website performance. Change your choice in Cookie settings. Details"
- Tombol: "Reject" / "Accept" (dalam struktur halaman tertulis "Reject optional" / "Accept optional").
- Tidak diklik saat observasi. Tombol footer "COOKIE SETTINGS" dan tautan "Details" tidak diklik; isi dialognya tidak tercatat.

### §8A — Tabel per gerakan animasi

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Daftar industri di "Where your data gets sold." tampil dua kali (tampak seperti marquee) | Saat halaman dimuat / scroll | Daftar 16 industri berulang dua kali; gerakannya tidak terverifikasi | tidak tercatat | B |
| 2 | Strip "PROCESS — IDENTIFIED / STRUCTURED / VERIFIED / LICENSED" yang berulang | Saat halaman dimuat / scroll | Strip teks proses berulang; gerakannya tidak terverifikasi | tidak tercatat | B |
| 3 | Kode "DEF LOAD_DATASET(SOURCE): …" yang berulang | Saat halaman dimuat / scroll | Blok kode berulang; gerakannya tidak terverifikasi | tidak tercatat | B |
| 4 | Accordion FAQ homepage "Questions about licensing" (8 pertanyaan) | Klik pertanyaan (tidak diklik saat observasi) | Q01 sempat terlihat terbuka; perilaku buka/tutup saat klik tidak terverifikasi | tidak tercatat | B |
| 5 | Accordion FAQ referrals (8 pertanyaan) | Klik pertanyaan (tidak diklik saat observasi) | Jawaban singkat terlihat; perilaku buka/tutup saat klik tidak terverifikasi | tidak tercatat | B |
| 6 | Tab "Data De-Identification." ("The pipeline" / "Coverage" / "Policy") | Klik tab (tidak diklik saat observasi) | Hanya isi tab "The pipeline" yang terlihat; pergantian tab tidak terverifikasi | 220ms cubic-bezier(0.77, 0, 0.175, 1) (indikator tab) | B |
| 7 | Filter lowongan Careers ("ALL 11" / "SALES 1" / "MARKETING 1" / "ENGINEERING 6" / "Threadline 10 3") | Klik filter (tidak diklik saat observasi) | Penyaringan daftar tidak terverifikasi | tidak tercatat | B |
| 8 | Banner cookie muncul di bawah halaman | Saat halaman dimuat / kunjungan berikutnya | Banner tampil di bawah; tombol "Reject" / "Accept" tidak diklik, perilakunya tidak terverifikasi | tidak tercatat | B |
| 9 | Animasi counter pada statistik hero ("$10M", "4X", "25B+") | Scroll ke hero | Tidak ada counter beranimasi yang terverifikasi bergerak | tidak tercatat | X |
| 10 | Kata berputar di hero | — | Tidak ada kata berputar yang teramati | tidak tercatat | X |
| 11 | Carousel | — | Tidak ada carousel yang teramati | tidak tercatat | X |
| 12 | Loader / preloader | — | Tidak ada preloader, spinner, atau layar loading yang teramati | tidak tercatat | X |
| 13 | Efek hover / scroll-reveal yang terukur | Scroll / hover | Tidak ada efek hover atau scroll-reveal yang terukur | 500ms / 600ms / 800ms ease-out (reveal-fade) | X |

Ringkasan §8A: Terdokumentasi: 0 gerakan. Belum teramati: 13 gerakan.

## 8. KOMPONEN & INTERAKSI

- Header + tombol "Value my data": navigasi statis; tujuan tombol tidak diklik satu per satu saat observasi, tetapi tautan footer/header yang terverifikasi dicatat di §2.
- FAQ (homepage + referrals): model accordion diduga, tetapi perilaku klik tidak terverifikasi — jangan klaim perilaku klik sebagai fakta observasi.
- Tab "Data De-Identification.": hanya tab "The pipeline" yang isinya terlihat; tab lain tidak tercatat.
- Filter + search Careers: kontrol tampil, tetapi tidak digunakan saat observasi.
- Form Value my data dan Request catalog access: hanya diamati, tidak diisi/dikirim; tombol submit dalam keadaan disabled.
- Banner cookie: tampil di bawah; tombol tidak diklik.
- Strip berulang (daftar industri, PROCESS, kode DEF LOAD_DATASET): dibangun sebagai strip STATIS — gerakannya tidak terverifikasi, jangan klaim bergerak.
- Tidak ada elemen `<video>` di halaman mana pun.

## 9. ALUR

- Valuasi data: homepage → "Value my data" → /value-my-data → isi form → tombol submit disabled (alur tidak diselesaikan; form tidak dikirim saat observasi).
- Alur "How it works": Valuation (panggilan 120 menit, gratis) → De-identification → Offer & licensing → Get paid (pembayaran berulang / revenue share).
- Referral: Submit a referral → We reach out → They license their data → You get paid.
- Akses katalog: /ai-buyers → "Request catalog access" → /request-catalog-access → isi form → tombol disabled (tidak dikirim saat observasi).
- Tidak ada alur checkout/pembayaran/langganan di situs ini.

## 10. RESPONSIF

- Hanya desktop yang terverifikasi.
- Layout mobile/tablet: tidak tercatat (belum diverifikasi — jangan ditebak).

## 11. YANG TIDAK ADA

- TIDAK ada halaman pricing (/pricing = 404 polos). TIDAK ada tautan pricing di header/footer. TIDAK ada harga langganan, matriks harga, plan, toggle bulanan/tahunan, free plan, atau trial.
- TIDAK ada halaman blog (/blog = 404) dan TIDAK ada halaman kontak (/contact = 404). TIDAK ada form kontak.
- TIDAK ada halaman di /privacy-policy dan /terms-of-use (keduanya 404; yang benar /privacy dan /terms).
- TIDAK ada elemen `<video>` di halaman mana pun; pencarian kata "video" di homepage tidak menghasilkan teks apa pun.
- TIDAK ada email, telepon, atau alamat kantor di footer.
- TIDAK ada loader/preloader, carousel, kata berputar, atau counter beranimasi yang terverifikasi.
- TIDAK ada gaji di daftar lowongan Careers.
- TIDAK ada tautan sign-in di header/footer halaman mana pun yang dibuka.

## 12. YANG BELUM PASTI

- Jawaban FAQ homepage Q01 (terlihat terbuka, isinya tidak tercatat) dan Q02–Q08 (tidak tercatat); judul pertanyaan tercatat di §7.9.
- Isi tab "Coverage" dan "Policy" di "Data De-Identification.".
- Judul dan jawaban FAQ referrals (hanya satu jawaban singkat yang tercatat: "No. It's paid separately by Threadline 10.").
- Teks lengkap kartu dataset AI buyers (hanya "Dataset SP-87: 240M+ support records" yang tercatat).
- Nama pendiri di halaman About (label "FOUNDER & CEO" terlihat, nama tidak tercatat).
- Href persis VALUATION dan DATA CLEANING di footer; tujuan tautan X (Twitter)/LinkedIn; tujuan tombol "REFER A COMPANY".
- Detail tiap lowongan Careers (halaman detail peran dan gaji tidak dibuka).
- Isi dialog "Details" / "COOKIE SETTINGS" pada banner cookie.
- Teks lengkap isi /privacy dan /terms (hanya fakta kunci di §7.19–§7.20 yang tercatat).
- Isi paragraf lengkap section "You already own the asset." dan tiap langkah "How it works." (hanya ringkasan yang tercatat).
- Layout mobile; durasi loader/animasi apa pun (tidak ada yang terukur).
