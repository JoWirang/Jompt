# Stackline Nine

- **URL:** https://stacklinenine.example
- **Gallery:** the gallery
- **Type:** SaaS/dashboard (studio desain grafis animasi/interaktif WebGL) — landing page
- **Author:** agot
- **Source:** DPS/prompt-library (17-stackline-nine)

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
Stackline Nine (https://stacklinenine.example) agar SAMA PERSIS 1:1 dengan situs
aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku —
tanpa menambah, mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Jangan ubah angka, harga, tanggal. "$14/mo billed
  yearly $168" jangan jadi "$14/bulan". "W1440 H900" jangan diubah.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi.
- JANGAN UBAH MODEL INTERAKSI. Editor preview aslinya UI statis (screenshot editor) —
  jangan dibuat editor interaktif yang bisa mengedit. Toggle tema aslinya mengganti
  gelap/terang — jangan dibuat dropdown tema. Toggle Monthly/Yearly aslinya mengganti
  harga — jangan dibuat dropdown.
- JANGAN UBAH ARSITEKTUR HALAMAN. Banyak halaman tetap banyak halaman (Home + Pricing;
  Templates dan Docs tidak dibangun karena isinya tidak tercatat — jangan dikarang).
- JANGAN PINDAH ELEMEN. "No credit card required" aslinya di bawah tombol hero — tetap
  di sana, bukan di footer. "© 2025 Stackline Nine" aslinya di footer — tetap di sana.
- JANGAN UBAH BERAT FONT. Jangan membuat headline extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Scene WebGL aslinya bergerak/interaktif — placeholder
  canvas harus berupa visual bergerak sesuai deskripsi, dan dicatat sebagai perbedaan.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Thumbnail scene/template berhak cipta — pakai
  pengganti paling mirip (gradien sesuai palet yang dipublikasikan) dan catat sebagai
  perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
Stackline Nine — https://stacklinenine.example — SaaS/dashboard, studio desain untuk
grafis animasi/interaktif WebGL — landing page. the gallery detail:
https://stacklinenine.example
(10 saves, Verified Nov 13; styles Black & White, Animation, Cards; Sections 11,
Headlines 5, History 1).

## 2. PETA SITUS
Banyak halaman: Home + Pricing + Templates + Docs. Replikasi dulu: Home + Pricing.
Halaman Templates dan Docs TIDAK dibangun (isi tidak tercatat — lihat §12).
Menu header (versi research, observasi live): "Pricing", "Templates", "Community",
"Help Center", "Log in", "Try for free" (tombol hitam). KONFLIK: Fase 0 mencatat
"Docs", "Templates", "MCP", "Pricing"; "Sign up"; "Log in" — perlu dicek ulang.
Footer: Resources (Getting Started, Changelog, Embed, Events, Performance, Templates),
Company (About, CodeHub, X/Twitter, YouTube, Terms, Privacy), Support (Chatroom,
Documentation, FAQs, Hire an expert); kolom menurut research: Product, Resources,
Company, Legal. Di balik login/paywall: editor desain itu sendiri (Sign up / Log in).
Konten statis di sekitar scene WebGL/3D interaktif yang bisa di-drag (Flowing ribbon,
Persistent Glitch, Spa Glass, Grassy Sphere, Rocket Part, Tracing Paper) plus video
launch film ("Play the launch film"). Bahasa Inggris saja. Gelap by default DENGAN
toggle "Switch to light" (ikon bulan di header). Perilaku loading teramati: halaman
pertama tampil hitam kosong ~10 detik sebelum konten muncul (halaman WebGL berat).

## 3. PALET WARNA (perkiraan visual)
Latar halaman gelap hitam ~#000000; header pill putih ~#FFFFFF; tombol "Try for free"
di header hitam; tombol "Export" ungu ~#756CA6; teks utama putih; teks sekunder abu
~#8A8A8A. Palet yang dipublikasikan the gallery (verbatim — warna scene/template, BUKAN
nilai stylesheet): #C94B5A, #8B3736, #B8543A, #97402B, #CF5243, #A73347, #94274E,
#F2757A, #D43E72, #756CA6.

## 4. TIPOGRAFI
Sans Serif saja (the gallery). Tidak ada nama font yang dipublikasikan — jangan karang
nama font. Plain sans untuk nav/body, headline sans besar; editor UI memakai label
sans kecil dan label teknis mono-ish (mis. "W1440 H900"). Berat font tidak terverifikasi
spesifik — jangan membuat headline extra-bold. Header berbentuk pill (membulat penuh);
tombol membulat; kartu template membulat.

## 5. LAYOUT UMUM
Header pill putih centred di atas hero hitam. Hero teks rata tengah. Editor preview
lebar penuh di bawah hero — panel kiri (Layers), kanvas tengah, panel kanan
(Artboard/Breakpoints/Export). Lalu grid Templates, kartu Features, 3 langkah How it
works, case studies, testimoni, CTA, footer hitam. Lebar maksimum, padding sisi, dan
jarak antar-section persis TIDAK tercatat — jangan dikarang.

## 6. URUTAN SECTION (homepage, atas ke bawah)
Header (white pill, centred) → Hero (hitam) → Editor preview → Templates → Features
→ How it works → Case studies → Testimoni ("Loved by designers.") → CTA → Footer
(hitam). Halaman Pricing: Header → Toggle Monthly / Yearly SAVE 30% → dua tier
(Free, Legend) → tabel perbandingan → FAQ → Footer. the gallery mencatat satu section
"Brands" (logo) — nama brand TIDAK tercatat, jadi tidak ada baris logo yang dibangun.

## 7. PER SECTION (teks verbatim)
### Header
Pill putih, centred. Logo "Stackline Nine". Menu berurutan: "Pricing", "Templates",
"Community", "Help Center", "Log in", "Try for free" (tombol hitam). Toggle tema:
"Switch to light" dengan ikon bulan. Tidak ada: pencarian, keranjang, pengalih bahasa.

### Hero (hitam)
"Design something attention-worthy." / "Craft interactive graphics that ship." /
"Stackline Nine is the fastest way to design and ship interactive WebGL scenes — no code,
no plugins, no headaches." / Tombol "Try for free" dan "Browse templates" /
"No credit card required". Kanvas WebGL hero TIDAK ter-render di observasi.

### Editor preview
Panel kiri "Layers", berurutan: "Ribbon", "Film Grain", "3D Colonnade Corridor",
"Image", "Background", "Persistent Glitch", "Spa Glass", "Grassy Sphere", "Rocket Part".
Kanvas tengah, panel "Stackline Nine Agent", prompt berurutan: "Make it pop", "Add a 3D element",
"Change the background". Panel kanan, berurutan: "Artboard W1440 H900",
"Breakpoints Desktop 1440px / Tablet 768px / Mobile 390px", "Export" (tombol ungu),
"Share", "HD", "66%" (zoom). UI statis (screenshot editor di situs asli).

### Templates
Judul "Templates". Grid kartu scene, berurutan: "Ribbon", "Film Grain",
"3D Colonnade Corridor", "Spa Glass", "Grassy Sphere", "Rocket Part", "Persistent Glitch".
Deskripsi per kartu TIDAK tercatat — jangan dikarang.

### Features
Judul "Features". Headline: "No code. No plugins. Just drag, drop, and ship." Kartu,
berurutan: "Drag & drop", "Real-time preview", "Export anywhere", "3D scenes",
"Animations", "Templates". Teks isi per kartu TIDAK tercatat — jangan dikarang.

### How it works
Judul "How it works". 3 langkah: 1 "Pick a template." / 2 "Make it yours." /
3 "Ship it." Teks isi per langkah TIDAK tercatat — jangan dikarang.

### Case studies
Satu judul tercatat: "How we built the Stackline Nine homepage" — judul dan isi kartu
lain TIDAK tercatat — jangan dikarang.

### Testimoni
Judul: "Loved by designers." Isi kutipan, nama, dan peran TIDAK tercatat — jangan dikarang.

### CTA
"Design something attention-worthy." + tombol "Try for free".

### Footer (hitam)
Kolom Product, Resources, Company, Legal (research) — Resources: "Getting Started",
"Changelog", "Embed", "Events", "Performance", "Templates"; Company: "About", "CodeHub",
"X/Twitter", "YouTube", "Terms", "Privacy"; Support: "Chatroom", "Documentation",
"FAQs", "Hire an expert" (Fase 0). Social icons ada. Copyright: "© 2025 Stackline Nine".
Isi kolom Product dan Legal TIDAK tercatat — jangan dikarang.

### Halaman Pricing (https://stacklinenine.example)
Toggle: "Monthly" / "Yearly SAVE 30%".
Tier "Free" — "$0/mo" — "For trying out Stackline Nine." — fitur berurutan:
"8 publishes with Stackline Nine logo", "250 MCP changes/mo", "50 Agent credits trial",
"720p", "30fps", "No commercial license".
Tier "Legend" — "$14/mo billed yearly $168" — "For professionals shipping real work." —
fitur berurutan: "Unlimited publishes without logo", "Unlimited MCP changes",
"200 Agent credits/mo", "1080p+", "60fps+", "Commercial license", "JSON export",
"30MB 3D model upload", "Video scenes up to 15MB", "Production mode CDN",
"Folders, versioning & backups" — tombol "Start free trial".
Tabel perbandingan: ISI TIDAK TERCATAT — jangan dikarang; tandai.
FAQ, pertanyaan berurutan: "What is Stackline Nine?" / "Can I use it for commercial
projects?" / "What is MCP?" / "Can I cancel anytime?" — JAWABAN TIDAK TERCATAT — jangan
dikarang; tandai. Harga Monthly tier Legend TIDAK tercatat — jangan dikarang.

## 8. KOMPONEN & INTERAKSI

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 8 gerakan. Belum teramati: 8 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Morph bentuk iridescent hero | kontinu (saat diam) | Bentuk iridescent hero bermorfosis terus: blob bulat dengan rim pink menjadi kubah lebih besar yang naik dari bawah, warna bergeser; jelas berbeda antar dua screenshot berjarak 5 detik | tidak tercatat | Terverifikasi (sumber: observasi live Chrome Jo 23 Nov 2026) |
| 2 | Scene hero pinned/mengembang saat scroll, mockup editor terungkap | scroll | Scene hero pinned dan mengembang saat scroll, menampilkan mockup editor dengan lapisan "Ribbon", "Film Grain", "3D Colonnade Corridor", "Image", "Background", "Stackline Nine Agent" | tidak tercatat | Terverifikasi (sumber: observasi live Chrome Jo 23 Nov 2026) |
| 3 | Heading glitch/scramble | scroll | Heading "When creating gets easier, standing out gets harder." ter-render dengan huruf yang visibly glitch/scramble di tengah animasi | tidak tercatat | Terverifikasi (sumber: observasi live Chrome Jo 23 Nov 2026) |
| 4 | Toggle tema "Switch to light" | klik | Klik mengganti seluruh halaman seketika ke tema terang (latar off-white, teks hitam; tombol menjadi "Switch to dark"); selesai di screenshot berikutnya | tidak tercatat | Terverifikasi (sumber: observasi live Chrome Jo 23 Nov 2026) |
| 5 | Hover CTA "Start creating for free" | hover | Saat hover tombol menampilkan isian gradien biru/pink iridescent (sebelumnya putih polos); apakah gradien dipicu hover atau menganimasi sendiri tidak tercatat | tidak tercatat | Terverifikasi (sumber: observasi live Chrome Jo 23 Nov 2026) |
| 6 | Loading halaman hitam kosong | load | Header, bar promo ("Get One Year 30% off with promocode BLACKFRIDAY30. Ends Nov. 30th.") dan nav termuat sekaligus, tetapi badan halaman hitam kosong saat tiba; hero ter-render selama rest 5 detik; teks preloader tidak ada yang terlihat | ~5 detik (observasi live Chrome Jo 23 Nov 2026; ~10 detik di riset + Fase 0) | Terverifikasi (sumber: observasi live Chrome Jo 23 Nov 2026 + riset + Fase 0) |
| 7 | Toggle Monthly/Yearly (Pricing) | klik | Mengganti harga yang ditampilkan; harga Monthly tier Legend tidak tercatat | tidak tercatat | Terverifikasi (sumber: riset) |
| 8 | Video launch film ("Play the launch film") | klik | Keberadaan tombol/link tercatat di Fase 0; posisi dan perilakunya tidak tercatat dalam observasi live homepage; sengaja tidak diklik di observasi 23 Nov 2026 (video/audio) | tidak tercatat | Terverifikasi (sumber: Fase 0) |
| 9 | Drag scene template | drag | Grid template bisa di-drag ("Ribbon", "Persistent Glitch", "Spa Glass", "Grassy Sphere", "Rocket Part", "Tracing Paper") dengan instruksi "Drag the scenes around"; drag tidak dilakukan saat observasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: drag tiap scene template dan catat respons scene |
| 10 | "Stackline Nine Agent" prompts | klik | Prompt tampil di panel kanvas ("Make it pop", "Add a 3D element", "Change the background"); perilaku klik tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tiap prompt Stackline Nine Agent dan catat apa yang berubah di kanvas |
| 11 | Grid Templates (klik/hover kartu scene) | klik/hover | Kartu scene; perilaku klik/hover tidak teramati secara spesifik | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik/hover tiap kartu template dan catat tujuannya |
| 12 | Animasi section lain saat scroll | scroll | Logo klien (Paystream, a commerce platform, Intercom, Supabase, xAI, Mistral AI…) dan section launch-film terlihat saat scroll; animasi reveal masing-masing tidak tercatat detail | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: animasi reveal tiap section di bawah heading glitch |
| 13 | Header pill putih | scroll | Header pill putih posisi centred; perilaku saat scroll tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: perilaku header saat scroll |
| 14 | Hover state komponen lain | hover | Hover state elemen/kartu lain tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover tiap elemen dan kartu template |
| 15 | "Start creating for free" (tujuan klik) | klik | Tombol tidak diklik saat observasi (akan mengarah ke sign-up); tujuan dan perilaku klik tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tombol dan catat tujuannya (tanpa menyelesaikan sign-up) |
| 16 | Halaman Templates/Pricing | navigasi | Halaman Templates dan Pricing tidak dibuka di observasi 23 Nov 2026; animasi/interaksi di kedua halaman tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka halaman Templates dan Pricing dan catat animasinya |

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian yang tercatat. Alur yang tercatat:
navigasi — "Pricing" → halaman Pricing; "Templates" → halaman Templates; "Try for free"
→ (tujuan tidak tercatat); "Log in" → login (editor di balik login).

## 10. RESPONSIF
Breakpoints tercatat di panel editor: "Desktop 1440px / Tablet 768px / Mobile 390px".
Perilaku layout tablet/mobile situs asli BELUM TERVERIFIKASI — jangan ditebak dari desktop.

## 11. YANG TIDAK ADA
Tidak ada form yang tercatat di homepage; tidak ada popup, modal, atau banner cookie
yang tercatat; tidak ada harga di homepage; tidak ada pagination/load more/infinite
scroll, filter/sort/search, peta, embed sosial, atau pengalih bahasa yang tercatat;
tidak ada tombol "back to top" yang tercatat. Editor desain di balik login TIDAK
dibangun. Halaman Templates dan Docs TIDAK dibangun (konten tidak cukup tercatat).

## 12. YANG BELUM PASTI
- Isi lengkap case studies (hanya satu judul tercatat) — jangan dikarang.
- Isi testimoni "Loved by designers." — jangan dikarang.
- Isi tabel perbandingan pricing — jangan dikarang.
- Jawaban FAQ pricing — jangan dikarang.
- Isi lengkap halaman Templates dan Docs — jangan dikarang; halaman tidak dibangun.
- Isi kolom footer Product dan Legal — jangan dikarang.
- Teks isi per kartu Features dan per langkah How it works — jangan dikarang.
- KONFLIK MENU HEADER (research vs Fase 0) dan KONFLIK KOLOM FOOTER — perlu dicek ulang.
- Section "Brands" (the gallery): nama brand/logo tidak tercatat.
- Video launch film ("Play the launch film"): posisi dan perilaku tidak tercatat.
- Label/ikon toggle tema di mode terang; harga Monthly tier Legend; tombol CTA tier Free;
  perilaku header saat scroll; layout tablet/mobile — belum terverifikasi.
- Kanvas WebGL hero tidak ter-render di observasi — tampilan persis scene hero tidak
  terverifikasi; replika memakai placeholder visual.
- Halaman di balik login/paywall: editor desain — hanya tampilan luarnya yang direplikasi.
- Harga pricing adalah snapshot saat observasi (22 Nov 2026).
- Thumbnail scene/template berhak cipta — tidak disalin mentah; pakai pengganti visual.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk
"menambah-nambah" di luar spesifikasi.
- Homepage: index.html — header pill putih + hero hitam + preview editor (panel
  Layers/artboard/breakpoints sebagai UI statis) + grid Templates + Features + How it
  works 3 langkah + case studies + testimoni + CTA + footer hitam; toggle
  "Switch to light" berfungsi mengganti tema.
- Halaman Pricing: pricing.html — toggle Monthly/Yearly SAVE 30%, 2 tier + tabel
  perbandingan (isi yang tidak tercatat ditandai, jangan dikarang) + FAQ (pertanyaan
  verbatim, jawaban yang tidak tercatat ditandai).
- Halaman Templates/Docs: JANGAN dibangun (konten tidak cukup tercatat) — catat sebagai
  batasan di laporan verifikasi.
- Editor desain di balik login TIDAK dibangun — catat sebagai batasan.
- Scene WebGL interaktif yang tidak ter-render di observasi: bangun sebagai
  canvas/placeholder visual sesuai deskripsi dan catat sebagai perbedaan.
- Teknologi: HTML + CSS + JS, self-contained, inline CSS+JS.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah,
section demi section, halaman demi halaman. Buat laporan perbedaan dengan format:
No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang
diperlukan | Prioritas (Critical/High/Medium/Low). Urutkan dari yang paling merusak
kemiripan: (1) arsitektur salah, tipografi & pemecahan kata, model interaksi salah;
(2) elemen hilang dan elemen karangan yang harus dihapus; (3) teks diparafrase, typo
"diperbaiki", angka berubah; (4) detail kecil: spasi, tanda baca, posisi tanggal,
styling tautan, warna aksen berlebihan. Verifikasi parse HTML bersih (tidak ada tag
tak tertutup) dan cek string verbatim kunci ada di index.html.

# HASIL YANG DIHARAPKAN
1. `replika-stackline-nine-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-stackline-nine-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-stackline-nine-final.md` — file ini.
4. Replika hasil build: `stackline-nine/index.html`, `stackline-nine/pricing.html`.
