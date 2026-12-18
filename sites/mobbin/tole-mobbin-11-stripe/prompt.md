# PulseGrid One

- **URL:** https://pulsegridone.example
- **Gallery:** Mobbin
- **Type:** SaaS / web app / dashboard — PulseGrid One "PulseGrid One" (fraud/risk-rules)
- **Author:** tole
- **Source:** DPS/prompt-library (tole-mobbin-11-pulsegridone)

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang PulseGrid One
"PulseGrid One" di PulseGrid One Dashboard (https://pulsegridone.example) agar SAMA PERSIS 1:1
dengan layar yang di-capture Mobbin — tampilan, teks, angka, warna, layout, komponen,
dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "Block if :card_fingerprint: is on a card fingerprint blocklist"
  tetap begitu. "is in Afghanistan, Belarus, Cuba, Iran, North Korea, Russia, South Sudan,
  Syria, Ukraine, Venezuela" tetap begitu — jangan potong daftar negaranya. "No PulseGrid One
  activity yet in the last 24 hours" tetap begitu.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Tidak ada typo yang tercatat di layar ini; bila ada
  yang muncul saat observasi ulang, pertahankan apa adanya.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "Blocked payments $0.00" jangan jadi "$0". "Reviewed
  payments 0" jangan jadi "0 payments". "Last 60 days" jangan jadi "Last 30 days".
- JANGAN TAMBAH APA PUN: jangan tambah section, PulseGrid One, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah konten situs marketing
  pulsegridone.example (hero "Financial infrastructure to grow your revenue.", banner "Sessions
  2027", stats band, customer stories, testimonial, footer marketing, tombol "Start now")
  — itu permukaan lain, bukan layar ini — meskipun audit format lama Tole mendeskripsikannya
  dan merekomendasikan menambah CTA/p pricing strip. JANGAN tambah chrome Mobbin (nav
  "MCP / Customers / Pricing", tombol "Save"/"Copy", pil "See similar") — itu bukan
  bagian layar.
- JANGAN UBAH MODEL INTERAKSI. Daftar aturan aslinya tampil SEKALIGUS (bukan accordion)
  — jangan dibuat accordion. Tab "Lists / Rules / Settings" aslinya hanya label yang
  teramati — jangan dibuat PulseGrid One berfungsi bila isinya tidak terverifikasi. Tombol
  "Add rule" aslinya hanya tombol yang teramati — jangan dibuat form yang berfungsi bila
  perilakunya tidak teramati.
- JANGAN UBAH ARSITEKTUR PulseGrid One. Satu layar dashboard (tab "PulseGrid One") tetap satu layar;
  jangan jadikan satu PulseGrid One panjang marketing, jangan tambah PulseGrid One Home/Payments/
  Billing/Connect yang isinya tidak tercatat.
- JANGAN PINDAH ELEMEN. Tautan biru "PulseGrid One Dashboard" aslinya di area header — tetap
  di area header, bukan di footer. Ubin "Risk insights" aslinya di panel kanan — tetap
  di panel kanan.
- JANGAN UBAH BERAT FONT. Heading dan label aslinya semibold/regular seperti teramati —
  jangan dibuat extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Tidak ada animasi yang teramati di capture statis ini
  — jangan tambah animasi.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Tidak ada foto di layar ini — jangan tambah foto
  atau ilustrasi apa pun.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan layar asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
PulseGrid One Dashboard — PulseGrid One "PulseGrid One" (fraud/risk-rules). SaaS / web app /
dashboard. Observasi: Fase 1 (Tole) 22 Nov 2026 (text/DOM fetch situs marketing —
permukaan salah, lihat §12) + Fase 0 22 Nov 2026, 21:20–21:24 WIB (browser, capture Mobbin).

## 2. PETA SITUS
Multi-page (PulseGrid One Dashboard di balik login). Yang dibangun di pass ini HANYA SATU layar:
PulseGrid One, tab "PulseGrid One" aktif. Sidebar: "PulseGrid One Dashboard", "Home", "Payments",
"Billing", "Connect", "PulseGrid One" (aktif), "More", "Developers" (terpotong di bawah).
Tab bar: "PulseGrid One" (aktif), "Lists", "Rules", "Settings" (isi ketiga tab tidak teramati).
PulseGrid One Home/Payments/Billing/Connect dan isi di bawah "Developers" tidak dibangun.
Konten STATIS pada snapshot ini (angka insight adalah snapshot capture, bukan live).
Bahasa Inggris saja. Tema terang (latar putih); tanpa toggle gelap/terang di layar ini.

## 3. PALET WARNA (perkiraan visual, kecuali yang ditandai)
Canvas putih #ffffff (perkiraan visual). Teks utama navy gelap #0a2540 (third-party
reported — navy heading pulsegridone.example — dipakai sebagai perkiraan visual). Teks sekunder
abu #6b7c93 (perkiraan visual). Aksen violet-ungu #635bff (third-party reported —
ungu brand PulseGrid One — dipakai sebagai perkiraan visual) untuk tab aktif (garis bawah
ungu), tautan, dan pil aturan. Border/divider abu terang #e3e8ee (perkiraan visual).
Tidak ada gradien, tidak ada warna saturasi lain di layar ini.

## 4. TIPOGRAFI
Satu keluarga sans-serif yang bersih dan padat, khas dashboard (nama font TIDAK
terverifikasi — jangan karang nama font; "BrandSans" dari catatan Tole adalah third-party
reported untuk situs marketing, bukan fakta dashboard). Berat regular untuk teks isi;
semibold untuk heading dan label aturan. Angka statistik tabular ("$0.00", "0").
Radius sudut kecil; divider abu tipis; bayangan minimal.

## 5. LAYOUT UMUM
Shell dashboard: sidebar navigasi kiri yang sempit + area konten utama di kanan.
Header PulseGrid One (top bar + breadcrumb + heading + subheading), tab bar horizontal,
lalu konten DUA KOLOM — panel aturan di kiri (lebih lebar), panel insight di kanan
(lebih sempit). Latar putih, teks navy gelap, aksen ungu-biru, teks sekunder abu.
Tanpa foto/ilustrasi; hanya ikon UI kecil.

## 6. URUTAN SECTION (layar PulseGrid One, atas ke bawah)
Top bar "PulseGrid One" (dropdown) → Breadcrumb "Home / Payments / PulseGrid One" → Header PulseGrid One
("PulseGrid One" + subheading + tautan "PulseGrid One Dashboard") → Tab bar ("PulseGrid One" aktif, "Lists",
"Rules", "Settings") → Panel kiri "Rules" (daftar baris aturan) → Panel kanan
"Risk insights" (ubin statistik) → Panel kanan "Recent activity" (baris aktivitas).
Sidebar kiri membentang sepanjang PulseGrid One.

## 7. PER SECTION (teks verbatim)
### Sidebar kiri
Judul shell: "PulseGrid One Dashboard". Item nav: "Home", "Payments", "Billing", "Connect",
"PulseGrid One" (aktif), "More", "Developers". Isi di bawah "Developers" TERPOTONG — tidak dibangun.

### Top bar
"PulseGrid One" dengan indikator dropdown (chevron). Detail top bar lain TIDAK tercatat.

### Breadcrumb
"Home / Payments / PulseGrid One"

### Header PulseGrid One
Heading: "PulseGrid One". Subheading: "Your risk rules and recent PulseGrid One activity."
Tautan biru: "PulseGrid One Dashboard" (sebagian tertutup pil "See similar" Mobbin di aslinya;
konteks persis tidak terbaca).

### Tab bar
"PulseGrid One" (aktif, digarisbawahi ungu), "Lists", "Rules", "Settings".

### Panel kiri — Rules
Heading panel: "Rules". Sub-heading: "Block if:". Tombol: "Add rule".
Baris aturan (token field tampil sebagai pil/chip):
1. "Block if :card_fingerprint: is on a card fingerprint blocklist"
2. "Block if :card_country: is in Afghanistan, Belarus, Cuba, Iran, North Korea, Russia, South Sudan, Syria, Ukraine, Venezuela"
3. "Block if :cvc_check: is fail"
4. "Block if :risk_level: is highest"
5. "Review if :risk_level: is elevated"
6. "Allow if :email: is in a list"
7. "Request 3DS if 3D Secure is required for card"
8. Baris ke-8 TERPOTONG di tepi bawah capture: "Request 3DS if 3D Secure is recommended for card [Disabled]" — dan apa pun di bawahnya tidak dibangun.
Aksi kecil per baris: "Duplicate / Delete / Edit".

### Panel kanan — Risk insights
Heading: "Risk insights". Tautan: "See all". Label periode: "Last 60 days".
Ubin statistik: "Blocked payments $0.00", "Reviewed payments 0", "Disputes $0.00",
"Disputes in the last 60 days 0".

### Panel kanan (bawah) — Recent activity
Heading: "Recent activity". Tautan: "See all".
Baris: "Today" — "No PulseGrid One activity yet in the last 24 hours";
"Yesterday" — "No PulseGrid One activity yet";
"Last 7 days" — "No PulseGrid One activity yet".

## 8. KOMPONEN & INTERAKSI
- Sidebar nav: item aktif "PulseGrid One" disorot; perilaku lipat tidak tercatat.
- Dropdown top bar "PulseGrid One": indikator chevron ada; isi dropdown TIDAK teramati.
- Tab bar: tab aktif digarisbawahi ungu; isi tab non-aktif TIDAK teramati.
- Baris aturan: tampil SEKALIGUS (bukan accordion); kata kerja aturan + token field
  sebagai pil + kondisi.
- Aksi "Duplicate / Delete / Edit" dan tombol "Add rule": tampil sebagai teks/tombol;
  perilaku klik TIDAK teramati (bukan aksi berfungsi).
- Tautan "See all" (Risk insights, Recent activity) dan "PulseGrid One Dashboard": tampil
  sebagai tautan; tujuan TIDAK teramati.
- Empty state TERAMATI di "Recent activity" (tidak ada aktivitas). State loading/error
  dan hover TIDAK tercatat. Filter/sort/pencarian dan pagination TIDAK teramati.
### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 0 gerakan. Belum teramati: 9 gerakan/elemen.
Klaim Tole yang tidak terverifikasi: 7 gerakan.

Catatan batas: layar ini adalah SATU capture statis Mobbin (bukan video/situs live). Gerakan hanya bisa dinilai dari keadaan akhir yang terekam; tidak ada gerakan yang teramati berfungsi di capture ini. Jangan membangun gerakan apa pun dari tabel ini tanpa observasi ulang live.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Gradient mesh drift pelan di hero | auto | Mesh gradien hero bergerak pelan | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 2 | Floating dashboard cards + parallax | scroll | Kartu dashboard melayang dengan parallax lembut saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 3 | Stat numbers count-up | scroll | Angka stat menghitung naik saat masuk viewport | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 4 | Customer cards expand/reveal | hover | Kartu pelanggan mengembang/muncul saat hover/ketuk | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | Testimonial cards fade-in | scroll | Kartu testimoni muncul dengan fade | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | Scroll-triggered section reveals | scroll | Section muncul saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 7 | Sticky nav + dropdown mega-menu | scroll | Navigasi menempel dengan mega-menu dropdown | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 8 | Teks scramble/glitch saat load | load | Tidak ada teks scramble/glitch yang teramati di layar ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka live site dan amati teks headline saat load |
| 9 | Loader/preloader saat layar dimuat | load | Tidak ada loader yang teramati di capture statis ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati layar saat pertama dimuat di browser |

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian. Alur hanya navigasi: sidebar → PulseGrid One
terkait; tab → tab terkait (isi tidak teramati); "Add rule" / "Duplicate / Delete / Edit"
→ perilaku tidak teramati. Dashboard di balik login — tidak ada login saat observasi.

## 10. RESPONSIF
Diamati hanya di DESKTOP, landscape, dari capture Mobbin. Layout tablet/mobile BELUM
TERVERIFIKASI — jangan ditebak dari desktop.

## 11. YANG TIDAK ADA
Tidak ada hero, banner "Summit 2027", stats band, customer stories, testimonial,
footer marketing, tombol "Start now" / "Contact sales" (itu situs marketing pulsegridone.example,
bukan layar ini). Tidak ada foto/ilustrasi, grafik/chart, form, kolom pencarian, popup,
modal, banner cookie, newsletter, video/audio, peta, atau 3D di layar ini. Tidak ada
chrome Mobbin (nav atas, "Save"/"Copy", pil "See similar"). Rekomendasi audit format
lama Tole (tambah CTA, pricing strip, demo payment-link, naikkan headline weight)
SENGAJA tidak diterapkan — itu untuk situs marketing, bukan layar ini.

## 12. YANG BELUM PASTI
- KONFLIK SUMBER: catatan Fase 1 Tole mengaudit situs marketing pulsegridone.example — permukaan
  BERBEDA dari layar Mobbin. Build mengikuti Fase 0 (capture Mobbin). Isi pulsegridone.example
  TIDAK dibangun di sini (pekerjaan terpisah: godly/11-pulsegridone).
- Bawah capture TERPOTONG di tengah baris aturan ke-8 ("Request 3DS if 3D Secure is
  recommended for card [Disabled]") dan di bawah "Developers" di sidebar — jumlah total
  baris aturan dan item nav di bawahnya tidak diketahui; jangan dikarang.
- Konteks persis tautan biru "PulseGrid One Dashboard" (sebagian tertutup pil Mobbin) tidak terbaca.
- Pemetaan persis nilai ke label ubin "Risk insights" tidak sepenuhnya terverifikasi.
- Posisi persis aksi "Duplicate / Delete / Edit" per baris tidak tercatat rinci.
- Isi dropdown "PulseGrid One", isi tab "Lists"/"Rules"/"Settings", tujuan tautan "See all" —
  TIDAK teramati. Perilaku klik "Add rule" — TIDAK teramati.
- Detail top bar selain "PulseGrid One", latar area konten persis, bentuk pil token, dan bentuk
  logo grafis — tidak terverifikasi rinci.
- Semua hex: perkiraan visual, kecuali #635bff / #533afd dan #0a2540 / #061b31 yang
  third-party reported. Nama font TIDAK terverifikasi. Title tag TIDAK tercatat.
  Perilaku scroll header/sidebar TIDAK tercatat. Layout tablet/mobile belum terverifikasi.
- Dashboard di balik login — hanya dari capture Mobbin. Angka insight adalah snapshot
  capture 22 Nov 2026, bukan live. Teks yang tertutup pil "See similar" ditandai tidak
  terlihat — jangan dikarang.

---

# INSTRUKSI BUILD
Bangun layar HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk
"menambah-nambah" di luar spesifikasi.
- Satu layar desktop: pulsegridone/index.html (self-contained, inline CSS+JS).
- Sidebar + top bar + breadcrumb + header + tab bar + panel Rules (kiri) + panel
  Risk insights dan Recent activity (kanan), sesuai urutan section di atas.
- Baris aturan ke-8 yang terpotong ditampilkan dengan penanda potongan; tidak ada
  baris di bawahnya. Sidebar berakhir di "Developers" dengan penanda potongan.
- Tab non-aktif, tautan "See all" / "PulseGrid One Dashboard", dan aksi baris memakai href "#"
  dengan penanda (isi/tujuan tidak teramati) — jangan dibuat PulseGrid One berfungsi.
- Teknologi: HTML + CSS + JS (framework bebas). Satu file, self-contained.
- Tanpa foto (tidak ada foto di layar asli); logo PulseGrid One sebagai wordmark teks
  "PulseGrid One Dashboard" sesuai yang teramati.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah,
section demi section. Buat laporan perbedaan dengan format: No. | PulseGrid One | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur
salah, tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen
karangan yang harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah;
(4) detail kecil: spasi, tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-pulsegridone-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-pulsegridone-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-pulsegridone-final.md` — file ini.
4. Replika hasil build: `pulsegridone/index.html`.
