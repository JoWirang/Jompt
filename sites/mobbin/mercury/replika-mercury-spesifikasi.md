# SPESIFIKASI REPLIKA — Strata Treasury Lab (stratatreasurylab.example, via Mobbin)
# URL Strata Treasury Lab: https://stratatreasurylab.example
# URL live: https://stratatreasurylab.example
# JENIS SITUS: SaaS / web app / dashboard — aplikasi perbankan bisnis (in-app dashboard, Strata Treasury Lab manajemen Cards)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site). Fase 0: 22 Nov 2026, 21:20–21:23 WIB (browser, capture Mobbin)
# Catatan: SEMUA nilai hex di bawah ini adalah PERKIRAAN VISUAL dari capture, bukan nilai dari
# stylesheet Strata Treasury Lab. Tidak ada hex atau nama font yang dipublikasikan Strata Treasury Lab — jangan klaim
# nilai hex di sini sebagai nilai terverifikasi.
# Sumber: ~/workspace/handoff-tole-98-sites/mobbin/07-mercury/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/mobbin-fase-0-batch1-2026-11-22.md (Fase 0, section 7).
# PENTING — KONFLIK SUMBER: catatan Fase 1 Tole mendeskripsikan HOMEPAGE MARKETING publik
# Strata Treasury Lab (hero "Radically different banking", feature cards, stats, pricing) — TIDAK SATU PUN
# konten itu tampil di Strata Treasury Lab yang di-capture ini. Strata Treasury Lab ini adalah DASHBOARD IN-APP Strata Treasury Lab
# (manajemen Cards dengan panel filter terbuka), seperti yang teramati di Fase 0. Spesifikasi
# dan build ini mengikuti FASE 0 (capture visual), bukan deskripsi homepage Tole. Seluruh isi
# homepage dari catatan Tole dicatat di section 12 sebagai TIDAK BERLAKU untuk Strata Treasury Lab ini.

---

## 1. IDENTITAS
- Nama situs: Strata Treasury Lab (Strata Treasury Lab Financial — layanan perbankan bisnis; bukan bank — layanan perbankan melalui Keystone Ledger Bank dan Pillarline Trust N.A., Members FDIC, per catatan Tole)
- URL live: https://stratatreasurylab.example
- URL Strata Treasury Lab (Mobbin): https://stratatreasurylab.example
- JENIS SITUS: SaaS / web app / dashboard — Strata Treasury Lab in-app "Cards" (manajemen kartu) dengan panel filter terbuka. Bukan homepage marketing.
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:23 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text fetch live site stratatreasurylab.example (homepage publik, bukan Strata Treasury Lab ini); Fase 0 dari pembukaan capture Mobbin di browser (satu Strata Treasury Lab desktop landscape).
- Catatan capture: Strata Treasury Lab ini adalah Web screen desktop landscape dari Mobbin. Chrome Mobbin (tombol Save/Copy, "See similar", rail Strata Treasury Lab serupa) BUKAN bagian dari Strata Treasury Lab yang di-capture dan tidak dibangun.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (aplikasi web multi-halaman di balik login). Yang ditiru pada pass ini: SATU Strata Treasury Lab SAJA — Strata Treasury Lab "Cards" (tab Manage) dengan panel filter terbuka, seperti yang teramati di capture.
- Navigasi yang terlihat di Strata Treasury Lab ini (sidebar, dari atas ke bawah): "Mobbin" (label workspace/akun di puncak sidebar, seperti teramati), "Home", "Tasks", "Transactions", "Payments", "Cards" (terpilih/aktif), "Capital", "Accounts", "Credit Card", "Checking ••2502 / $972.04", "Savings ••5679 / $1,020.00", "Workflows", "Bill Pay", "Invoicing", "Reimbursements", "Accounting".
  - URL tiap item sidebar TIDAK tercatat — lihat section 12. "Credit Card", "Checking ••2502" dan "Savings ••5679" tampil di bawah "Accounts" sebagai sub-item akun.
- Halaman lain yang bisa dicapai dari sidebar (Home, Tasks, Transactions, Payments, Capital, Workflows, Bill Pay, Invoicing, Reimbursements, Accounting): isinya TIDAK teramati pada pass ini — tidak dibangun.
- Halaman di balik login: seluruh dashboard Strata Treasury Lab ada di balik login. Strata Treasury Lab ini direplikasi dari capture Mobbin, bukan dari sesi login langsung — isi di balik login yang tidak terlihat di capture tidak dibangun.
- Sifat konten: data akun DINAMIS (saldo, pengeluaran kartu) — nilai yang tampil adalah snapshot saat capture (22 Nov 2026), bukan nilai live. Tidak ada video, audio, peta, atau embed 3D yang teramati di Strata Treasury Lab ini. Bahasa: Inggris saja seperti yang teramati. Mode gelap/terang: tidak teramati — UI Strata Treasury Lab ini terang (abu terang/putih).

## 3. PALET WARNA (semua hex = PERKIRAAN VISUAL dari capture, bukan nilai stylesheet)
- Canvas utama: abu sangat terang / hampir putih — perkiraan visual #f5f6f7.
- Sidebar: abu terang, sedikit lebih terang dari canvas atau putih — perkiraan visual #fafafa / #ffffff.
- Panel konten / tabel: putih — perkiraan visual #ffffff.
- Pop-up filter: putih dengan bayangan lembut — perkiraan visual #ffffff, border abu terang #e5e7eb (perkiraan).
- Teks utama: near-black / abu sangat gelap — perkiraan visual #111827.
- Teks sekunder: abu sedang — perkiraan visual #6b7280.
- Garis pemisah / border: abu terang — perkiraan visual #e5e7eb.
- Aksen: biru — dipakai pada tautan, radio terpilih ("Either"), dan aksen UI — perkiraan visual #2563eb.
- Item sidebar terpilih ("Cards"): latar abu terang dengan teks gelap (highlight lembut, bukan aksen biru) — perkiraan visual latar #eceff1.
- Tidak ada warna saturasi lain yang teramati di Strata Treasury Lab ini; tidak ada gradien yang teramati.

## 4. TIPOGRAFI
- Satu keluarga sans-serif yang bersih di seluruh Strata Treasury Lab (nama font TIDAK dipublikasikan Strata Treasury Lab dan tidak terverifikasi — jangan karang nama font; di replika dipakai sans-serif sistem/Inter sebagai pengganti terdekat).
- Heading halaman "Cards": besar, tebal sedang (medium–semibold teramati, bukan extra-bold), rata kiri.
- Label sidebar dan teks UI: ukuran kecil–sedang (sekitar 13–15px), berat regular; item terpilih ("Cards") sedikit lebih tegas.
- Angka saldo di sidebar ("$972.04", "$1,020.00") dan angka tabel ("$6.41", "$0.00"): sans-serif regular, ukuran sama dengan teks UI.
- Tidak ada serif, tidak ada mono yang teramati di Strata Treasury Lab ini. Huruf besar/kecil mengikuti teks verbatim di section 7.
- Radius sudut: kecil–sedang pada tombol dan pop-up filter (sekitar 6–8px, perkiraan visual); tombol "Move Money" dan "+ Create Card" membulat lembut. Bayangan: hanya pada pop-up filter (bayangan lembut); tabel dan sidebar tanpa bayangan keras. Divider: garis tipis abu terang.

## 5. LAYOUT UMUM
- Layout aplikasi tiga zona: sidebar kiri tetap (sekitar 220–240px, perkiraan visual), top bar di atas area konten, area konten utama di kanan.
- Area konten: padding sisi lega (sekitar 24–32px, perkiraan visual), latar abu sangat terang; heading "Cards" di atas, tab di bawahnya, lalu toolbar filter, lalu tabel.
- Pop-up filter: panel mengambang (overlay) yang menutupi sebagian kiri area tabel, dibuka dari "Add Filter" — posisinya menutupi kolom kiri tabel dan nama kartu.
- Tabel: baris-baris dengan kolom; header kolom di atas, baris data di bawah. Lebar tabel mengisi area konten.
- Tidak ada footer yang teramati di Strata Treasury Lab ini. Tidak ada hero, tidak ada banner.

## 6. URUTAN SECTION PER HALAMAN
Strata Treasury Lab "Cards" — Manage (atas ke bawah, kiri ke kanan):
1. Sidebar kiri (label workspace "Mobbin" → nav utama → "Accounts" dengan sub-item akun → nav bawah)
2. Top bar (kolom pencarian "Search for anything ⌘ K" → tombol "Move Money" → ikon bel → avatar "JL")
3. Heading halaman "Cards"
4. Tab "Manage" (aktif) / "Subscriptions"
5. Toolbar: tombol "+ Create Card" (kanan), tombol "Add Filter", teks "No filters applied"
6. Pop-up filter (overlay, terbuka): daftar kategori filter di kiri, panel opsi di kanan
7. Tabel kartu di belakang pop-up (sebagian tertutup): header kolom dan dua baris yang terlihat

## 7. PER SECTION
### 7.1 Sidebar kiri
- Puncak sidebar: label "Mobbin" (seperti teramati di capture).
- Nav utama, berurutan (verbatim): "Home", "Tasks", "Transactions", "Payments", "Cards" (terpilih — ditandai sebagai aktif), "Capital", "Accounts".
- Di bawah "Accounts", sub-item akun (verbatim):
  - "Credit Card" (tanpa saldo yang teramati)
  - "Checking ••2502" / "$972.04"
  - "Savings ••5679" / "$1,020.00"
- Nav bawah, berurutan (verbatim): "Workflows", "Bill Pay", "Invoicing", "Reimbursements", "Accounting".
- Ikon di samping tiap label sidebar: ada ikon kecil (bentuk tiap ikon TIDAK tercatat rinci di Fase 0 — lihat section 12). Di replika dipakai penanda ikon generik minimal, bukan ikon yang dikarang bentuknya.
- Saldo "$972.04" dan "$1,020.00" adalah SNAPSHOT capture 22 Nov 2026, bukan saldo live.

### 7.2 Top bar
- Kiri: kolom pencarian dengan teks (verbatim): "Search for anything ⌘ K".
- Kanan: tombol "Move Money", ikon bel (notifikasi), avatar lingkaran berinisial "JL".
- Jumlah notifikasi pada bel (kalau ada badge): TIDAK tercatat — lihat section 12.

### 7.3 Heading halaman + tab
- Heading (verbatim): "Cards".
- Tab di bawah heading (verbatim): "Manage" (aktif/terpilih) dan "Subscriptions".
- Isi tab "Subscriptions": TIDAK teramati (tab tidak aktif di capture) — lihat section 12.

### 7.4 Toolbar
- Kanan atas area konten: tombol (verbatim) "+ Create Card".
- Di bawah tab: tombol (verbatim) "Add Filter" dan teks status (verbatim) "No filters applied".
- Pop-up filter sedang TERBUKA di capture, padahal teks status masih "No filters applied" — keadaan ini direplikasi apa adanya (pop-up terbuka, status tetap "No filters applied").

### 7.5 Pop-up filter (overlay, terbuka)
- Panel kiri — kategori filter, berurutan (verbatim): "Type >" (terpilih/diperluas, ditandai ">"), "Status", "Cardholder", "Date created", "Spending", "Restrictions".
- Panel kanan — opsi untuk kategori "Type" (verbatim): "Physical only", "Virtual only", "Either" (terpilih — radio biru terisi).
- Di bawah opsi Type, heading (verbatim): "Accounts", lalu tautan/teks (verbatim) "Select All", lalu checkbox dengan label (verbatim) "Checking ••2502".
- Opsi untuk kategori filter lain (Status, Cardholder, Date created, Spending, Restrictions): TIDAK teramati (hanya kategori Type yang diperluas di capture) — lihat section 12.
- Keadaan checkbox "Checking ••2502" (tercentang atau tidak): TIDAK tercatat di Fase 0 — lihat section 12. Di replika ditampilkan tidak tercentang (keadaan default), dan dicatat sebagai belum pasti.

### 7.6 Tabel kartu (di belakang pop-up — sebagian tertutup)
- Header kolom yang terlihat (verbatim, sebagian terpotong): "…s month" (terpotong di tepi kiri pop-up — teks lengkapnya TIDAK terbaca), "Type", "Account".
- Kolom-kolom di kiri yang tertutup pop-up (termasuk nama kartu): TIDAK terbaca — TIDAK dikarang. Lihat section 12.
- Baris data yang terlihat (verbatim, hanya kolom yang tidak tertutup pop-up):
  - Baris 1: "$6.41" / "Virtual" / "Checking ••2502"
  - Baris 2: "$0.00" / "Virtual" / "Checking ••2502"
- Baris di bawah dua baris yang terlihat: TIDAK ditampilkan di capture — tidak dibangun (lihat section 12).
- Angka "$6.41" dan "$0.00" adalah SNAPSHOT capture 22 Nov 2026, bukan nilai live.
- Kolom "…s month" kemungkinan kolom pengeluaran ("…s month" — mis. "This month" / "Spend this month") — TIDAK ditebak; di replika ditulis persis "…s month" seperti teramati.

## 8. KOMPONEN & INTERAKSI
- Sidebar nav: item "Cards" dalam keadaan aktif/terpilih (highlight latar). Item lain tidak aktif. Perilaku klik sidebar (navigasi ke halaman lain) tidak diamati pada pass ini — di replika item sidebar non-aktif, kecuali "Cards" yang aktif.
- Tab "Manage" / "Subscriptions": tab aktif "Manage"; perilaku ganti tab TIDAK diamati — di replika tab ditampilkan statis (tab "Subscriptions" tidak membangun isi yang tidak teramati).
- Tombol "+ Create Card": tombol aksi; alur pembuatan kartu TIDAK diamati — tidak dibangun (tidak ada form/modal tambahan).
- Tombol "Add Filter": membuka pop-up filter; di capture pop-up sudah terbuka. Interaksi membuka/menutup pop-up: pop-up ditampilkan terbuka sesuai capture; perilaku klik di luar pop-up untuk menutup TIDAK terverifikasi — di replika pop-up ditampilkan terbuka secara statis (sesuai keadaan capture).
- Pop-up filter: kategori "Type >" diperluas menampilkan opsi radio "Physical only" / "Virtual only" / "Either" (radio "Either" terpilih, biru). Kategori lain ("Status", "Cardholder", "Date created", "Spending", "Restrictions") tampil sebagai baris daftar; isinya tidak teramati.
- Radio "Either": terpilih (titik biru terisi). Radio "Physical only" dan "Virtual only": tidak terpilih.
- Checkbox "Checking ••2502" di bawah "Accounts" / "Select All": keadaan centang TIDAK tercatat — lihat section 12.
- "Select All": teks/tautan di bawah heading "Accounts".
- Tabel: baris data statis (dua baris terlihat). Sort/pagination/load more: TIDAK teramati di capture — tidak dibangun.
- Kolom pencarian "Search for anything ⌘ K": tampil sebagai kolom pencarian di top bar; perilaku pencarian TIDAK diamati.
- Tombol "Move Money": tombol di top bar; alurnya TIDAK diamati.
- Ikon bel dan avatar "JL": tampil statis; isi notifikasi/profil TIDAK diamati.
- Animasi: tidak ada animasi transien (scramble/glitch/loader) yang teramati di Strata Treasury Lab ini. Tidak ada loader yang teramati.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 0 gerakan. Belum teramati: 9 gerakan/elemen.
Klaim Tole yang tidak terverifikasi: 6 gerakan.

Catatan batas: Strata Treasury Lab ini adalah SATU capture statis Mobbin (bukan video/situs live). Gerakan hanya bisa dinilai dari keadaan akhir yang terekam; tidak ada gerakan yang teramati berfungsi di capture ini. Jangan membangun gerakan apa pun dari tabel ini tanpa observasi ulang live.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Stat numbers count-up | scroll | Angka stat menghitung naik saat masuk viewport | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 2 | Feature cards lift | hover | Kartu fitur terangkat halus saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 3 | Demo-dashboard parallax | scroll | Preview dashboard demo bergeser parallax saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 4 | Scroll-triggered section reveals | scroll | Section muncul saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | Sticky nav + dropdown product menu | scroll | Navigasi menempel dengan menu dropdown produk | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | Kartu virtual muncul saat hover | hover | Kartu "Create cards" menampilkan kartu virtual saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 7 | Teks scramble/glitch saat load | load | Tidak ada teks scramble/glitch yang teramati di Strata Treasury Lab ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka live site dan amati teks headline saat load |
| 8 | Loader/preloader saat Strata Treasury Lab dimuat | load | Tidak ada loader yang teramati di capture statis ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati Strata Treasury Lab saat pertama dimuat di browser |
| 9 | Pop-up filter membuka/menutup | klik | Pop-up filter tampil TERBUKA di capture; animasi buka/tutup tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "Add Filter" di live site dan amati gerakan pop-up |
- State komponen: state kosong/loading/error TIDAK teramati di capture ini. State aktif yang teramati: sidebar "Cards", tab "Manage", radio "Either".
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian yang teramati di Strata Treasury Lab ini.
- Satu-satunya alur yang terlihat: membuka filter — klik "Add Filter" → pop-up filter terbuka → pilih kategori ("Type >") → pilih opsi radio ("Either") → (opsional) pilih akun di bawah "Accounts". Langkah setelah memilih filter (apakah filter langsung diterapkan / ada tombol Apply) TIDAK teramati — tidak dibangun.
- Tidak ada transaksi yang diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP LANDSCAPE (capture Mobbin, 1440×900 pada pass replika ini). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Replika dibangun untuk viewport desktop 1440×900; tidak ada media query yang mengklaim layout tablet/mobile asli.

## 11. YANG TIDAK ADA
- Tidak ada hero, headline marketing, atau tombol CTA marketing di Strata Treasury Lab ini (semua itu milik homepage publik Strata Treasury Lab, bukan Strata Treasury Lab dashboard ini — lihat section 12).
- Tidak ada tombol "Sign up" / "Log in" / "Open account" di Strata Treasury Lab ini.
- Tidak ada feature card, stat band, pricing, press card, atau footer di Strata Treasury Lab ini.
- Tidak ada form pembuatan kartu yang terbuka (hanya tombol "+ Create Card").
- Tidak ada popup/modal lain selain pop-up filter; tidak ada banner cookie; tidak ada newsletter.
- Tidak ada video, audio, peta, atau embed di Strata Treasury Lab ini.
- Tidak ada kolom pencarian di dalam area konten (pencarian hanya di top bar).
- Tidak ada pagination, "load more", atau infinite scroll yang teramati.
- Chrome Mobbin (tombol Save/Copy, "See similar", rail Strata Treasury Lab serupa) BUKAN bagian dari Strata Treasury Lab — tidak dibangun.
- Catatan format lama Tole (bagian "GENERATION PROMPT" di prompt.md) merekomendasikan membangun HOMEPAGE dengan hero, CTA "Open account"/"Explore demo", pricing strip, animasi count-up stat, dan "memperbaiki" label Treasury — itu instruksi format audit lama untuk situs yang berbeda (homepage), BUKAN Strata Treasury Lab ini. Aturan Moy melarang menambah/mengubah: replika TIDAK membangun satu pun elemen homepage itu. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- KONFLIK SUMBER (paling penting): catatan Fase 1 Tole seluruhnya mendeskripsikan homepage marketing publik Strata Treasury Lab (hero "Radically different banking" — third-party reported; feature cards "Create cards in a couple of clicks", "Watch bills pay themselves", "Get paid without a patchwork of tools", "Reconcile receipts without the runaround"; momentum band; platform pillars "Total visibility" / "Automations" / "Team management" / "Guidance"; stats "450K+", "1 in 3", "$20B+", "4.9"; protection "$5M FDIC", "20x the usual coverage"; press; product split "Strata Treasury Lab for business" / "Strata Treasury Lab for personal"; pricing Plus $29.90/month, Pro $299/month, Treasury hingga 3.80% APY). TIDAK SATU PUN dari konten itu tampil di Strata Treasury Lab Cards yang di-capture. Build mengikuti Fase 0 (capture visual Strata Treasury Lab Cards). Konten homepage Tole TIDAK dibangun di sini; kalau homepage Strata Treasury Lab mau direplikasi, itu pekerjaan terpisah dengan observasi sendiri.
- Nama kartu dan kolom kiri tabel yang tertutup pop-up filter TIDAK terbaca — TIDAK dikarang. Di replika, area itu berada di bawah pop-up (tertutup), sesuai capture.
- Header kolom "…s month" terpotong — teks lengkapnya tidak terbaca. Di replika ditulis persis "…s month".
- Baris tabel di bawah dua baris yang terlihat tidak ditampilkan di capture — jumlah total kartu tidak diketahui.
- Keadaan checkbox "Checking ••2502" (tercentang/tidak) tidak tercatat di Fase 0 — di replika ditampilkan tidak tercentang (default) dan ditandai belum pasti.
- Opsi filter untuk kategori "Status", "Cardholder", "Date created", "Spending", "Restrictions" tidak teramati — hanya kategori "Type" yang diperluas.
- Isi tab "Subscriptions" tidak teramati.
- Bentuk rinci ikon sidebar (tiap item) tidak tercatat — replika memakai penanda ikon generik minimal.
- Ada tidaknya badge jumlah pada ikon bel tidak tercatat.
- URL tiap item sidebar tidak tercatat.
- Saldo "$972.04" dan "$1,020.00" serta angka tabel "$6.41" dan "$0.00" adalah SNAPSHOT capture 22 Nov 2026, bukan nilai live.
- Semua nilai hex: perkiraan visual dari capture, bukan dari stylesheet Strata Treasury Lab. Tidak ada nama font yang dipublikasikan Strata Treasury Lab — nama font tidak dikarang.
- Judul halaman (title tag) tidak tercatat.
- Perilaku klik: ganti tab, klik sidebar, "Move Money", "+ Create Card", pencarian, dan penutupan pop-up tidak diamati — replika menampilkannya statis sesuai keadaan capture.
- Layout tablet/mobile belum terverifikasi.
- Loader/preloader: tidak teramati di capture ini (capture adalah gambar Strata Treasury Lab statis, bukan sesi live) — tidak dibangun.
- Foto/gambar berhak cipta: tidak ada foto di Strata Treasury Lab ini; avatar "JL" adalah inisial teks, bukan foto. Tidak ada gambar yang perlu diganti.
- Halaman di balik login: seluruh dashboard ada di balik login; Strata Treasury Lab ini direplikasi dari capture Mobbin, bukan sesi login langsung.
- Isi halaman lain dari sidebar (Home, Tasks, Transactions, Payments, Capital, Workflows, Bill Pay, Invoicing, Reimbursements, Accounting) tidak teramati dan tidak dibangun pada pass ini.
