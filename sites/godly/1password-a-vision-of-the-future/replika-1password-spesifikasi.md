# SPESIFIKASI REPLIKA — Driftless House (driftlesshouse.example)
# URL: https://driftlesshouse.example
# JENIS SITUS: SaaS / company profile landing page (manajemen password / akses — Unified Access)
# Tanggal observasi: Fase 1 (the researcher): 22 Nov 2026 (text/DOM fetch live site). Fase 0: 22 Nov 2026, 21:20–21:26 WIB (browser)
# Catatan: SEMUA nilai hex dan nama font di bawah ini berasal dari ANALISIS PIHAK KETIGA atas live site
# (pengukuran live-DOM oleh Emblematic, Nov 2026), BUKAN dari Driftless House dan BUKAN dari observasi
# visual. Nilai-nilai itu diperlakukan sebagai "third-party reported" dan ditandai di tiap tempat muncul.
# Tidak ada hex atau nama font lain yang ditambahkan. Warna lain yang dipakai di build adalah
# PERKIRAAN VISUAL dan ditandai sebagai perkiraan.
# Sumber: ~/workspace/handoff-tole-98-sites/gallery/10-driftlesshouse-a-vision-of-the-future/prompt.md (catatan Fase 1 the researcher)
# dan ~/workspace/replika-website-tole/gallery-fase-0-batch1-2026-11-22.md bagian 9 (Fase 0).
# PENTING: entri galeri the gallery mengkurasi halaman kampanye lama "A Vision of the Future", tapi halaman
# itu sudah tidak bisa diambil di mana pun pada 22 Nov 2026. Spesifikasi ini mengikuti LIVE SITE SAAT INI
# (22 Nov 2026) — repositioning "Unified Access" untuk manusia, AI agent, dan mesin — bukan halaman
# kampanye lama. Halaman kampanye lama TIDAK direkonstruksi dari ingatan.

---

## 1. IDENTITAS
- Nama situs: Driftless House
- URL: https://driftlesshouse.example
- JENIS SITUS: SaaS / company profile landing page — manajemen password, passkey, dan secrets; platform access management ("Unified Access") untuk manusia, AI agent, dan mesin. Perusahaan: Meadowbit, didirikan 2005, Toronto (per catatan the researcher).
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (the researcher): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:26 WIB.
- Sumber observasi: catatan Fase 1 the researcher ditulis dari text/DOM fetch live site (bukan screenshot visual) ditambah analisis pihak ketiga; Fase 0 dari pembukaan homepage di browser plus dua halaman anak (/pricing/enterprise dan /platform).

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman. Homepage: https://driftlesshouse.example
- Nav atas (terverifikasi di Fase 0, browser): Products, Solutions, Resources, Developers, Pricing, Enterprise. Kanan: "Sign in".
  - KONFLIK NAV (lihat section 12): catatan the researcher (dari indeks UI pihak ketiga) melaporkan nav "Sign in / Business / Personal / Developers / Partners / Resources" — label pastinya tidak sepenuhnya tertangkap di text fetch dan tidak terverifikasi. Build mengikuti Fase 0 (observasi browser live, paling baru).
  - Isi dropdown tiap item nav TIDAK tercatat di kedua sumber — lihat section 12.
- Footer (heading + tautan terverifikasi di Fase 0; lihat section 7.9): Unified Access Platform, Products and Tools, Features, Solutions, Resources, Developers, Support, Company, Partners, Downloads. Pemilih bahasa "English" di footer.
- Halaman anak yang direplikasi dulu (per Fase 0): homepage (/), /pricing/enterprise, /platform. Pada pass ini yang dibangun: homepage + /pricing/enterprise (enterprise.html) + /platform (platform.html).
- Halaman login/paywall: "Sign in" di header mengarah ke halaman di balik login — tidak dimasuki, tidak dibangun.
- Sifat konten: sebagian besar konten marketing STATIS, dengan visual hero ANIMASI (kontrol "Pause animation" ada) dan screenshot produk. Tidak ada video, audio, peta, atau 3D yang teramati di homepage. Bahasa: Inggris, dengan pemilih "English" di footer (bahasa lain tidak dibuka). Header TERANG dengan section hero GELAP; tidak ada toggle gelap/terang yang terlihat.
- Teknologi (per catatan the researcher): dibangun dengan a React framework + Tailwind, a headless CMS, di-host di a host.

## 3. PALET WARNA (third-party reported — BUKAN nilai observasi; hex lain = perkiraan visual)
- Canvas: charcoal gelap — dilaporkan pihak ketiga sebagai #1d1d21 (60,2% area yang ter-paint).
- Teks utama: putih — dilaporkan pihak ketiga sebagai #ffffff.
- Panel (surface): abu sedang — dilaporkan pihak ketiga sebagai #3c3d44.
- Teks muted: putih pada opasitas 80% — dilaporkan pihak ketiga sebagai #ffffffcc, terbaca sebagai #d2d2d3 di atas background.
- Aksen biru: satu biru kuat sebagai jangkar kromatik — dilaporkan pihak ketiga sebagai #145fe4 (9,5% paint); dipakai untuk tombol utama, gradien hero, dan highlight kunci.
- Biru pucat: dilaporkan pihak ketiga sebagai #99beff (highlight sekunder).
- Aksen tan hangat: dilaporkan pihak ketiga sebagai #cbb88e (detail kecil saja).
- Abu label gelap: dilaporkan pihak ketiga sebagai #303136.
- Token brand yang dilaporkan terdeklarasi tapi tidak ter-paint: navy brand #1a2860 (third-party reported); background tombol utama #0364d3 (third-party reported).
- Gradien hero: gradien vertikal dari charcoal gelap ke biru — dilaporkan pihak ketiga: `rgb(29, 29, 33)` 0–25%, `rgb(20, 95, 228)` 70%, berlanjut ke biru yang lebih dalam.
- Header terang: warna persis header terang TIDAK tercatat — di build dipakai putih (PERKIRAAN VISUAL).
- Footer: navy gelap (third-party reported #1a2860) — lihat section 12.

## 4. TIPOGRAFI
- Satu keluarga sans di seluruh situs. Analisis live site melaporkan a light grotesque sebagai keluarga display/body (display ~88px weight 300, line-height 1.1, tracking −0.02em; section headline ~64px weight 300; body ~16px weight 300, line-height 1.25; teks kecil 14px weight 350, tracking −0.023em; label 16px weight 350, line-height 1.6) — nilai-nilai ini DILAPORKAN PIHAK KETIGA, bukan dipublikasikan Driftless House.
- a mono face dilaporkan dipakai untuk label kredensial dan detail teknis — nilai third-party reported.
- Bobot ringan (300/350) pada ukuran besar adalah ciri khas tipografi situs ini — lapang, bukan tebal.
- Tidak ada nama font yang dipublikasikan Driftless House — jangan karang nama font lain; a light grotesque dan a mono face di atas adalah nilai third-party reported.
- Radius sudut, bayangan, dan garis pemisah: TIDAK tercatat di kedua sumber — lihat section 12.

## 5. LAYOUT UMUM
- Container konten dilaporkan 1248px (ekstraksi DOM, per catatan the researcher).
- Header terang di atas; hero gelap dengan gradien vertikal charcoal-ke-biru; body gelap dengan panel abu sedang; footer navy gelap (third-party reported).
- Visual utama: screenshot produk (dashboard dan panel produk) di dalam hero dan section kapabilitas — perangkat visual utama halaman, bukan ilustrasi.
- Konsistensi tinggi: satu keluarga tipe berbobot ringan, satu biru, satu perlakuan kartu. Halaman secara visual lebih tenang daripada yang disiratkan kampanye lama "A Vision of the Future".

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — SINTESIS dari kedua sumber; urutan relatif bagian yang hanya ada di satu sumber dicatat di section 12:
1. Announcement bar (dilaporkan pihak ketiga dalam catatan the researcher; tidak terverifikasi di Fase 0)
2. Header / nav (terang; logo, Products, Solutions, Resources, Developers, Pricing, Enterprise, Sign in)
3. Hero — eyebrow "Driftless House® Unified Access", headline, subhead (Fase 0), visual animasi + kontrol "Pause animation", screenshot produk
4. Trusted-by band — "Trusted by 200,000 businesses and millions of families" (dilaporkan pihak ketiga; tidak terverifikasi di fetch — lihat section 12)
5. Capability section — Credential Broker
6. Authority band — kutipan Analystra Magic Quadrant
7. Positioning — "Bring modern access under control"
8. Product variants block (isi tidak tertangkap di fetch — hanya penanda)
9. Quote pelanggan — Ivan Brentley, Crimson Hare Racing (teks TERPOTONG seperti terekam)
10. Footer — sepuluh kolom + pemilih "English"

Halaman /pricing/enterprise (enterprise.html): header/nav yang sama → H1 "Find the right plan for your business" + paragraf pertama → ringkasan harga (dari laporan halaman pricing, lihat 7.11) → footer yang sama.
Halaman /platform (platform.html): header/nav yang sama → H1 "A unified platform that makes access simple and secure" + paragraf pertama → penanda isi lanjutan (tidak tercatat) → footer yang sama.

## 7. PER SECTION
### 7.1 Announcement bar (dilaporkan pihak ketiga dalam catatan the researcher; TIDAK terverifikasi di Fase 0)
- Teks (verbatim seperti dilaporkan): "Driftless House for Agents: Give AI Agents access, not your passwords. Learn more"
- "Learn more" adalah tautan. Keberadaan bar ini di live site saat Fase 0 TIDAK terkonfirmasi — lihat section 12.

### 7.2 Header / nav
- Kiri: wordmark Driftless House. Tengah: Products, Solutions, Resources, Developers, Pricing, Enterprise (urutan seperti tercantum di Fase 0).
- Kanan: tautan "Sign in".
- TIDAK ADA tombol CTA "Get started" yang terverifikasi di header — generation prompt format lama the researcher menyebut tombol biru "Get started", tapi itu TIDAK tertangkap di fetch dan TIDAK teramati di Fase 0; aturan Moy melarang menambah elemen, jadi tombol itu TIDAK dibangun (lihat section 12).
- Header TERANG (Fase 0). KONFLIK: generation prompt format lama the researcher menyebut "navigation bar, dark" — build mengikuti Fase 0 (header terang).
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat di kedua sumber — lihat section 12.
- Tidak ada: kolom pencarian, ikon keranjang/akun, pengalih bahasa di header, toggle gelap/terang di header.

### 7.3 Hero
- Eyebrow (verbatim, per catatan the researcher): "Driftless House® Unified Access"
- Headline (verbatim, per catatan the researcher): "One secure platform for humans, AI agents, and machines"
- Subhead (verbatim, per Fase 0 — observasi browser live): "The only way to manage all your passwords, passkeys, and secrets. Now with the world’s first access management platform, purpose-built to secure every app, every identity, every device—wherever work happens."
  - KONFLIK SUBHEAD (lihat section 12): catatan the researcher merekam subhead yang berbeda: "Unified Access is built to discover, secure, and audit." Build mengikuti Fase 0 untuk subhead.
- Visual hero: ANIMASI (bukan gambar statis). Kontrol "Pause animation" hadir di hero — kontrol ini DIREPLIKASI (tombol "Pause animation" yang menghentikan animasi hero saat diklik).
- Konten animasi yang tepat TIDAK terverifikasi frame-per-frame — lihat section 12.
- Screenshot produk: screenshot dashboard dan panel produk mengapit/mengiringi copy hero (isi persis screenshot TIDAK tercatat — di replika dipakai panel stand-in, lihat laporan verifikasi).
- TIDAK ADA tombol CTA di hero yang terverifikasi di kedua sumber. Generation prompt format lama the researcher merekomendasikan MENAMBAH dua CTA paralel ("View plans" dan "Talk to sales") sebagai "robustness fix" — itu instruksi format audit lama, BUKAN situs asli; aturan Moy melarang menambah elemen, jadi CTA hero TIDAK dibangun (lihat section 12).

### 7.4 Trusted-by band (dilaporkan pihak ketiga; TIDAK terverifikasi di fetch)
- Baris (verbatim seperti dilaporkan): "Trusted by 200,000 businesses and millions of families"
- Logo yang dilaporkan (Canvasly, Taskana, Chatter, Dealforce, dan lainnya) TIDAK tertangkap di fetch, jadi TIDAK terverifikasi — daftar logo TIDAK dibangun (lihat section 12).
- Posisi band ini relatif terhadap section lain TIDAK tercatat — penempatan setelah hero adalah sintesis, lihat section 12.

### 7.5 Capability section — Credential Broker
- Heading (verbatim): "Credential Broker"
- Copy (verbatim): "Verify AI agents and machine workloads at runtime, then deliver only the credentials each is authorized to receive."
- Tautan (verbatim): "Explore Credential Broker"
- Visual: screenshot panel produk (isi persis TIDAK tercatat — stand-in di replika).
- Sibling capability card lain (mis. Password Manager, Extended Access Management) TIDAK tercatat di fetch — generation prompt format lama the researcher menulis copy untuk dua kartu sibling dan menandainya sendiri sebagai "rebuild copy, not quoted live copy"; copy itu TIDAK dibangun karena bukan teks live (lihat section 12).

### 7.6 Authority band — kutipan Analystra
- Teks (verbatim, kecil, di tengah): "Analystra, Magic Quadrant for SaaS Management Platforms, T. Carrow, T. Lanvers, L. Aldaine, 18 June 2026."

### 7.7 Positioning — "Bring modern access under control"
- Heading (verbatim): "Bring modern access under control"
- Copy (verbatim): "Keep people and AI agents moving with clarity and speed, while control and accountability are built into every action."
- Tiga poin pendukung ("Discover / Secure / Audit") yang ditulis generation prompt format lama the researcher adalah rebuild copy, BUKAN teks live — TIDAK dibangun (lihat section 12).

### 7.8 Product variants block
- Blok "Product Variants" tercatat di fetch hanya sebagai ID varian; ISINYA TIDAK TERTANGKAP. Di replika hanya penanda — jangan dikarang (lihat section 12).

### 7.9 Quote pelanggan — Ivan Brentley, Crimson Hare Racing
- Teks TERPOTONG seperti terekam di ekstraksi Fase 0 (verbatim, JANGAN dilengkapi): "At an organizational level, Driftless House helped impose discipline and clarity on access management acr…"
- Atribusi (verbatim): Ivan Brentley, Senior IT Infrastructure Engineer, Crimson Hare Racing.
- Posisi quote di halaman TIDAK tercatat — penempatan setelah positioning adalah sintesis, lihat section 12.

### 7.10 Footer
- Sepuluh kolom dengan heading (verbatim, urutan seperti tercantum di Fase 0):
  - Unified Access Platform: Extended Access Management, Password Manager, Passkeys, Device Trust, Enterprise Password Manager, Secrets Management, Developer Tools
  - Products and Tools: Driftless House, Driftless House Business, Driftless House Enterprise, Driftless House Families, Driftless House Individuals, Driftless House for Developers, Driftless House for IT Admins
  - Features: Autofill, Lookout Tower, Travel Mode, Secure Sharing, Biometric Unlock
  - Solutions: For Business, For Families, For Developers, For IT Admins, For Healthcare, For Financial Services
  - Resources: Blog, Help Center, Community, Webinars, Events, Podcast, Press
  - Developers: Documentation, API, CLI, SDK, Codehub
  - Support: Help Center, Contact Support, System Status, Community
  - Company: About, Careers, Press, Legal, Privacy, Terms, Security, Accessibility
  - Partners: Partner Program, Become a Partner, Partner Portal
  - Downloads: Desk, PaneOS, PhoneOS, DroidOS, Penguin OS, Browser Extensions
- Pemilih bahasa di footer (verbatim): "English".
- KONFLIK FOOTER (lihat section 12): laporan footer dalam catatan the researcher (dari fetch) menyebut Downloads "macOS, PaneOS, PhoneOS, DroidOS, Browser, Penguin OS, CLI" dan kolom "Personal / Pricing / … / Unified Access Enterprise / … / Credential Broker / Privileged…" (tidak lengkap). Build mengikuti Fase 0.
- Baris copyright / baris bawah footer (teks hak cipta, tahun): TIDAK tercatat di kedua sumber — tidak dibangun.
- Catatan: "Help Center" dan "Community" muncul dua kali (Resources dan Support) — dipertahankan seperti tercatat.

### 7.11 Halaman /pricing/enterprise (enterprise.html)
- H1 (verbatim, Fase 0): "Find the right plan for your business"
- Paragraf pertama (verbatim, Fase 0): "Driftless House Business and Enterprise are designed to keep your workforce secure."
- Ringkasan harga (dari halaman pricing live, diverifikasi via search 22 Nov 2026 — per catatan the researcher, BUKAN dari fetch homepage; penempatan di halaman /pricing/enterprise secara khusus TIDAK terverifikasi — lihat section 12):
  - Individual $3.99/mo billed annually ($2.99/mo first-year promo, $4.99/mo billed monthly), 1 user, 1GB storage.
  - Families $5.99/mo billed annually ($4.49/mo first-year promo, $7.99/mo monthly), 5 members.
  - Teams Starter Pack $24.95/mo flat billed annually for up to 10 members (up to 10 more seats at $4.99 each).
  - Business $8.99/user/mo billed annually ($10.99 monthly).
  - Enterprise custom.
  - No free tier; 14-day free trial on every plan, no credit card required.
  - First-year promo applies only to direct purchases from driftlesshouse.example, not app-store purchases.
- Isi lain halaman ini TIDAK tercatat — penanda di replika.

### 7.12 Halaman /platform (platform.html)
- H1 (verbatim, Fase 0): "A unified platform that makes access simple and secure"
- Paragraf pertama (verbatim, Fase 0): "Protect every credential, device, and access point."
- Isi lain halaman ini TIDAK tercatat — penanda di replika.

## 8. KOMPONEN & INTERAKSI
- Tombol "Pause animation" di hero: menghentikan animasi visual hero saat diklik. Label tombol saat keadaan paused TERVERIFIKASI live 23 Nov 2026: menjadi "Play animation" (ikon berbalik jadi ▶); setelah pause gerakan berhenti total (0,00% perubahan pixel selama 6,9 detik).
- Animasi hero: konten Admin Console di dalam panel hero scroll naik pelan (terverifikasi live 23 Nov 2026 — lihat §8A baris 1); klaim lama "gradien hero bergerak sangat pelan" DIBANTAH observasi live. Di replika animasi berupa pergeseran gradien pelan + panel produk stand-in; TIDAK ada video autoplay.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 7 gerakan. Belum teramati: 9 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Animasi visual hero — konten Admin Console scroll naik di dalam panel hero | auto | Konten product-UI di dalam panel hero yang fixed bergerak pelan ke atas (list dalam — Directory, Developer, SSH & Git — scroll naik di dalam frame); panel, headline, dan CTA tetap fixed; perubahan pixel memuncak 5,62% selama 10,8 detik, 3,36% di akhir | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 2 | Tombol "Pause animation" / "Play animation" menjeda animasi hero | klik | Klik "Pause animation" (tepi kanan panel hero) menghentikan gerakan hero/carousel; ikon tombol berbalik dan label menjadi "Play animation"; setelah pause, perubahan pixel terukur 0,00% selama 6,9 detik; berhenti langsung | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 3 | Logo strip trusted-by bergulir pelan + jeda saat hover | auto | Logo strip dilaporkan bergulir pelan dan berhenti saat hover; daftar logo tidak terverifikasi — observasi live menemukan carousel rotasi (baris 13), bukan strip bergulir; jeda saat hover tidak dites | tidak tercatat | TIDAK terverifikasi di observasi |
| 4 | Section fade and rise saat masuk viewport | scroll | Section memudar dan naik saat masuk viewport — tidak ada fade/slide-in yang tertangkap di observasi live; section tiba pada state akhir di setiap pemberhentian scroll | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll pelan section demi section (Unified Access, Driftless House Extend, Trust Center) dan amati frame reveal |
| 5 | Screenshot produk scale halus saat hover | hover | Screenshot produk membesar halus saat hover | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover screenshot produk dan amati perubahan |
| 6 | Capability cards lift saat hover | hover | Kartu capability terangkat sedikit saat hover | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover kartu capability dan amati perubahan |
| 7 | Tombol brighten saat hover | hover | Tombol lebih terang saat hover | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover tombol dan amati perubahan |
| 8 | Video autoplay | auto | Tidak ada video autoplay yang teramati; region video di bawah "Driftless House Extended Access Management" hanya menampilkan teks cookie (baris 15); tidak ada elemen video di accessibility tree | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 9 | Toggle gelap/terang | klik | Tidak ada toggle gelap/terang; header terang, hero gelap | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 10 | Label tombol saat keadaan paused | klik | Label tombol saat animasi dijeda adalah "Play animation" (ikon berbalik jadi ▶); klaim lama "label tidak tercatat" sudah terjawab live | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 11 | Loader/preloader | load | Tidak diketahui apakah ada loader saat halaman dimuat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang homepage dan amati frame pertama |
| 12 | Perilaku header saat scroll | scroll | Tidak diketahui apakah header fixed, menyusut, atau hilang saat scroll | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll homepage dan amati header |
| 13 | Logo/testimonial carousel (rotasi quote + logo customer) | auto | Quote tengah swap (teramati GitLab → ClickUp → Dealforce antar capture); logo customer aktif membesar, berubah putih, dan mendapat underline sementara yang lain tetap abu/redup; interval rotasi tidak diukur (swap terjadi di dalam window ~10 detik) | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 14 | Business mega-menu | klik | Klik "Business" di nav atas membuka panel gelap full-width di bawah nav berisi Products, Solutions, Resources, Pricing, Developers; konten halaman di belakang tetap di tempat; frame antara tidak tertangkap | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 15 | Hero video (di bawah "Driftless House Extended Access Management") | auto | Region video hanya menampilkan teks "This video is hidden because of your cookie preferences." dan tombol cookie-settings; video tidak main di sini karena cookie-gated (bukan failure situs) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: terima cookie lalu amati apakah video autoplay dan perilakunya |
| 16 | Hero load entrance | load | Headline "The trusted name in password management", CTA, dan panel hero sudah pada state akhir di capture pertama; tidak ada gerakan entrance yang tertangkap | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang dan tangkap frame-frame pertama load |

- Tombol utama (di mana ada): biru (third-party reported #0364d3 / #145fe4) dengan teks putih; tombol sekunder/ghost: putih translusen di atas gelap (per catatan the researcher).
- Capability card: kartu berbasis gambar dengan heading, satu baris deskripsi, dan tautan "Explore…".
- Logo strip trusted-by: dilaporkan bergulir pelan (per generation prompt lama — TIDAK terverifikasi); di replika TIDAK dibangun sebagai ticker bergerak karena daftar logo tidak terverifikasi.
- Footer: multi-kolom dengan download semua platform dan pemilih bahasa ("English").
- Efek scroll/hover: section fade dan naik saat masuk viewport (per generation prompt lama — TIDAK terverifikasi di observasi); di replika TIDAK dibangun animasi scroll yang tidak terverifikasi — halaman tampil statis kecuali animasi hero.
- State komponen: empty/no-data state, loading state, error state, hover state sistematis — TIDAK tercatat di kedua sumber. Filter/sort/search — tidak ada yang tercatat di landing publik. Pagination/load more/infinite scroll — tidak tercatat.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di landing site publik. Satu-satunya alur: navigasi — klik tautan nav/menu → halaman terkait; klik "Sign in" → halaman di balik login (tidak dimasuki saat observasi); klik tautan footer → halaman terkait; klik "Explore Credential Broker" → halaman kapabilitas (isi tidak tercatat, tidak dibangun pada pass ini).
- Form signup newsletter di footer TIDAK tercatat di kedua sumber untuk situs ini — tidak dibangun. Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch the researcher + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Catatan pihak ketiga (TIDAK terverifikasi di sini): halaman me-reflow pada lebar ponsel tanpa overflow yang teramati, body 16px, line-height 1.63, 70 karakter per baris.

## 11. YANG TIDAK ADA
- Tidak ada tombol CTA di hero yang terverifikasi (tidak ada "View plans" / "Talk to sales" — keduanya rekomendasi audit format lama, bukan situs asli).
- Tidak ada tombol "Get started" di header yang terverifikasi.
- Tidak ada pricing di homepage (harga berasal dari halaman pricing, bukan fetch homepage) — tidak ada strip pricing di homepage replika.
- Tidak ada video, audio, peta, penampil 3D, atau embed di homepage (terkonfirmasi Fase 0).
- Tidak ada toggle gelap/terang se-situs (terkonfirmasi Fase 0).
- Tidak ada form, kolom pencarian, keranjang, atau checkout di landing publik.
- Tidak ada popup, modal, atau banner cookie yang teramati selama kunjungan.
- Tidak ada newsletter signup yang teramati.
- Tidak ada pemutar video/audio.
- Aplikasi/dashboard di balik login tidak dibangun; hanya dicatat sebagai batasan.
- Catatan format lama the researcher (bagian "ROBUSTNESS" dan "GENERATION PROMPT" di prompt.md-nya) merekomendasikan MENAMBAH hero CTA ganda, pricing anchor line, closing CTA "Take control of access today.", dan "memperbaiki" heading/nested-interactive — itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah/mengubah: replika TIDAK menambahkan satu pun dari elemen itu. Penyimpangan sadar dari generation prompt the researcher ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- KONFLIK NAV: catatan the researcher (indeks UI pihak ketiga) melaporkan nav "Business / Personal / Developers / Partners / Resources" + "Sign in"; Fase 0 (browser live, 22 Nov 21:20–21:26 WIB) mengamati Products, Solutions, Resources, Developers, Pricing, Enterprise + "Sign in". Build mengikuti Fase 0. Isi dropdown tiap item nav tidak tercatat di kedua sumber.
- KONFLIK HEADER TERANG vs GELAP: Fase 0 mengamati header TERANG dengan section hero gelap; generation prompt format lama the researcher menyebut "navigation bar, dark". Build mengikuti Fase 0 (header terang).
- KONFLIK SUBHEAD HERO: catatan the researcher merekam "Unified Access is built to discover, secure, and audit."; Fase 0 merekam subhead yang lebih panjang ("The only way to manage all your passwords, passkeys, and secrets. Now with the world’s first access management platform…"). Build mengikuti Fase 0 untuk subhead. Headline "One secure platform for humans, AI agents, and machines" berasal dari catatan the researcher; Fase 0 TIDAK merekam H1 — kemungkinan halaman menampilkan H1 yang berbeda atau subhead Fase 0 adalah paragraf di bawah H1 lain; perlu cek ulang live.
- KONFLIK FOOTER: laporan footer catatan the researcher menyebut Downloads "macOS, PaneOS, PhoneOS, DroidOS, Browser, Penguin OS, CLI" dan kolom "Personal / Pricing / … / Unified Access Enterprise / … / Credential Broker / Privileged…" (tidak lengkap, tidak terverifikasi di fetch). Build mengikuti Fase 0 (Downloads: Desk, PaneOS, PhoneOS, DroidOS, Penguin OS, Browser Extensions; sepuluh heading kolom).
- Announcement bar "Driftless House for Agents: Give AI Agents access, not your passwords. Learn more" — dilaporkan indeks UI pihak ketiga dalam catatan the researcher; TIDAK terkonfirmasi di Fase 0 (tidak disebut). Di replika dibangun dengan label "reported" dan dicatat di sini.
- Trusted-by: baris "Trusted by 200,000 businesses and millions of families" dan logo Canvasly, Taskana, Chatter, Dealforce — dilaporkan indeks pihak ketiga, TIDAK tertangkap di fetch, jadi tidak terverifikasi. Daftar logo TIDAK dibangun. Posisi band relatif terhadap section lain TIDAK tercatat.
- SINTESIS URUTAN SECTION: urutan di section 6 menggabungkan urutan alur the researcher (announcement → hero → Credential Broker → Analystra → positioning → variants → footer) dengan item Fase 0-only (quote Ivan Brentley) dan band trusted-by. Urutan relatif quote vs positioning/variants dan posisi trusted-by TIDAK terverifikasi.
- Isi blok Product Variants TIDAK tertangkap di fetch (hanya ID varian) — hanya penanda di replika.
- Quote Ivan Brentley TERPOTONG di ekstraksi ("…access management acr…") — JANGAN dilengkapi; fragmen direplikasi apa adanya dengan penanda terpotong.
- Konten animasi hero yang tepat tidak terverifikasi frame-per-frame; kontrol "Pause animation" direplikasi, tetapi label tombol saat paused dan perilaku persis animasi tidak tercatat.
- REVISI 23 NOV 2026 (observasi live batch 6, cloud browser) — KONFLIK ANIMASI HERO: klaim lama "gradien hero bergerak sangat pelan ke bawah saat scroll" DIBANTAH — live yang bergerak adalah konten Admin Console (list Directory, Developer, SSH & Git) yang scroll naik pelan di dalam panel hero yang fixed; panel, headline, dan CTA tetap fixed (lihat §8A baris 1). Replika yang menganimasikan gradien perlu diperbaiki (build fix).
- REVISI 23 NOV 2026 — KONFLIK LOGO STRIP: klaim lama "logo strip trusted-by bergulir pelan + jeda saat hover" DIBANTAH — live yang ada adalah carousel rotasi quote + logo customer (quote tengah swap GitLab → ClickUp → Dealforce; logo aktif membesar, putih, underline), bukan strip bergulir (lihat §8A baris 3 dan 13). Jeda saat hover tidak dites.
- REVISI 23 NOV 2026 — LABEL PAUSED TERVERIFIKASI: label tombol saat animasi dijeda adalah "Play animation" (ikon berbalik jadi ▶); gerakan berhenti total (0,00% perubahan pixel selama 6,9 detik). Larangan lama "jangan karang label Play animation" tidak berlaku lagi — ini fakta live, bukan karangan. Replika yang labelnya tetap "Pause animation" saat paused perlu diperbaiki (build fix).
- REVISI 23 NOV 2026 — KONFLIK HEADLINE HERO: observasi live batch 6 merekam headline hero "The trusted name in password management" di capture pertama — berbeda dari headline spesifikasi "One secure platform for humans, AI agents, and machines" (catatan the researcher). Perlu observasi ulang untuk menentukan headline yang benar; teks CTA hero juga tidak terekam verbatim (observasi menyebut CTA ada dan tetap fixed).
- REVISI 23 NOV 2026 — VIDEO COOKIE-GATED: bertentangan dengan §11 ("tidak ada video di homepage") — live ada region video di bawah "Driftless House Extended Access Management", tapi hanya menampilkan "This video is hidden because of your cookie preferences." + tombol cookie-settings; video tidak main karena cookie-gated, bukan failure situs. Perilaku video setelah cookie diterima BELUM teramati.
- REVISI 23 NOV 2026 — MEGA-MENU BUSINESS: klik "Business" di nav atas membuka panel gelap full-width berisi Products, Solutions, Resources, Pricing, Developers (lihat §8A baris 14); isi dropdown nav lain masih belum tercatat. Durasi buka panel tidak diukur.
- REVISI 23 NOV 2026 — SCROLL REVEAL TIDAK TERTANGKAP: section (Unified Access, Driftless House Extend, Trust Center) tiba pada state akhir di setiap pemberhentian scroll; tidak ada fade/slide-in yang tertangkap — klaim lama "section fade and rise" tetap BELUM TERAMATI, perlu scroll lebih pelan / inspeksi DevTools.
- REVISI 23 NOV 2026 — HERO LOAD ENTRANCE TIDAK TERTANGKAP: headline, CTA, dan panel hero sudah pada state akhir di capture pertama; tidak ada gerakan entrance yang tertangkap — BELUM TERAMATI.
- Screenshot produk (dashboard hero, panel Credential Broker): isi persis tidak tercatat — replika memakai panel stand-in dari gradien + baris netral, dicatat sebagai perbedaan di laporan verifikasi.
- Sibling capability card, tiga poin pendukung positioning ("Discover / Secure / Audit"), pricing anchor line hero, dan closing CTA "Take control of access today." — semuanya rebuild copy dari generation prompt format lama the researcher, BUKAN teks live — TIDAK dibangun.
- Isi halaman /pricing/enterprise selain H1 + paragraf pertama, dan isi halaman /platform selain H1 + paragraf pertama, TIDAK tercatat. Ringkasan harga di enterprise.html berasal dari laporan halaman pricing (search 22 Nov 2026), dan penempatannya di /pricing/enterprise secara khusus TIDAK terverifikasi.
- Halaman lain yang ditautkan dari nav/footer (mis. halaman produk, pricing utama, halaman kapabilitas) TIDAK dibangun pada pass ini — isinya tidak tercatat; tautan ke halaman itu memakai href "#" dengan komentar penjelas.
- Semua nilai hex dan nama font: third-party reported (Emblematic, Nov 2026 — pengukuran live-DOM), bukan dari Driftless House dan bukan dari observasi visual — perlakukan sebagai laporan pihak ketiga, bukan nilai terverifikasi. Warna header terang (putih) adalah PERKIRAAN VISUAL.
- "A Vision of the Future" vs SAAT INI: entri the gallery mengkurasi halaman kampanye lama; live site sudah berubah ke repositioning Unified Access. Spesifikasi dan build mengikuti live site 22 Nov 2026; halaman kampanye lama tidak bisa dibuka 22 Nov 2026 (detail page the gallery tidak bisa dibuka; halaman kampanye tidak bisa diambil di mana pun).
- Baris copyright / baris bawah footer (teks hak cipta, tahun): tidak tercatat di kedua sumber — tidak dibangun.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan asumsikan.
- Judul halaman (title tag): tidak tercatat di kedua sumber.
- Perilaku header saat scroll (fixed? menyusut?): tidak tercatat di kedua sumber.
- Performa & aksesibilitas yang DILAPORKAN pihak ketiga (Wren, Sep 2026 — page weight 2,3 MB, largest paint 12,7 dtk; 2 skipped heading levels, 1 serious nested-interactive; kontras 13,0:1): tidak diverifikasi ulang di sini; BUKAN dasar build.
- Layout tablet/mobile: belum terverifikasi.
- Halaman di balik login/paywall: "Sign in" — isi tidak teramati, tidak dibangun.
- Konten dinamis: harga adalah snapshot observasi/search 22 Nov 2026 (termasuk promo first-year), bukan live.
- Foto/gambar berhak cipta: screenshot produk dan foto tidak bisa disalin mentah — replika memakai panel stand-in, dan mencatatnya sebagai perbedaan di laporan verifikasi.
