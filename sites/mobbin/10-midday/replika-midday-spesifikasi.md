# SPESIFIKASI REPLIKA — OpsLedger (Web)
# URL (capture): https://opsledger.example
# URL (live, situs brand): https://opsledger.example
# JENIS SITUS: SaaS / web app / dashboard — SATU screen web (capture ScreenVault), bukan situs multi-halaman
# Tanggal observasi: 22 Nov 2026 (Fase 0: 22 Nov 2026, 19:31–19:41 WIB; research file: screenvault-research-2026-11-22.md)
# Tanggal snapshot data: angka di screen ini adalah snapshot dari capture ScreenVault — rentang tanggal yang tampil di screen: "Jul 1 '24 – Jul 9 '25"
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet. Tidak ada hex atau nama font yang dipublikasikan di halaman ScreenVault maupun di situs live.
# Sumber: ~/workspace/design-prompts/mobbin-research-2026-11-22.md (section "## 10. OpsLedger (web app, finance dashboard)" + "## IMPORTANT LIMITS") dan ~/workspace/replika-website/mobbin-fase-0-batch1-2026-11-22.md (section "## 10. OpsLedger").

---

## 1. IDENTITAS
- Nama situs/produk: OpsLedger
- URL capture: https://opsledger.example
- URL live (situs brand): https://opsledger.example
- JENIS SITUS: SaaS / web app / dashboard — SATU screen web yang ditangkap di ScreenVault (opsledger.example). Replikanya adalah SATU screen itu, bukan situs opsledger.example secara keseluruhan. Bukan landing page, bukan toko, bukan blog, bukan portofolio.
- Deskripsi ScreenVault (verbatim): "Dashboard displaying revenue chart, assistant, spending breakdown, and invoice information."
- Tag ScreenVault: Home, Charts, Logo, Side Navigation, Top Navigation Bar, Deleting & Removing, Filtering & Sorting, Searching & Finding, Switching View.
- Produk/alur: business finance stack for founders; dashboard overview.
- Tanggal observasi: 22 Nov 2026
- Tanggal snapshot: angka-angka di screen ini (mis. "$11,135.04", "vs $7,669 last period", rentang "Jul 1 '24 – Jul 9 '25") adalah snapshot dari capture ScreenVault, bukan data live.

## 2. PETA SITUS
- Arsitektur: SATU SCREEN. Yang ditiru adalah satu screen dashboard web (capture ScreenVault) — bukan satu halaman panjang dan bukan situs banyak halaman. Tidak ada peta situs multi-halaman untuk screen ini.
- Screen ini menampilkan dashboard overview OpsLedger setelah login (tampilan aplikasi web, bukan homepage marketing).
- Tidak ada halaman lain yang dicapai dari screen ini dalam catatan observasi: navigasi samping kiri hanya ikon (tanpa label teks yang tercatat), dan tidak ada tautan ke situs brand OpsLedger yang ditampilkan di halaman ScreenVault.
- Halaman di balik login/paywall: screen dashboard itu sendiri adalah tampilan setelah login di aplikasi OpsLedger; melihat capture-nya di ScreenVault tidak butuh sign-in ke ScreenVault. Isi di balik login OpsLedger (data akun asli) tidak tersedia — yang ditiru hanyalah tampilan screen yang tertangkap.
- Sifat konten: DINAMIS (data keuangan: angka revenue, grafik, spending, invoices) — di replika dibangun dengan data yang teramati saat observasi (snapshot 22 Nov 2026), bukan live. Tidak ada video, audio, peta, 3D, atau embed di screen ini (hanya gambar/foto statis — dalam hal ini grafik batang dan kartu, tanpa foto). Bahasa: Inggris saja. Mode gelap/terang: tidak ada toggle yang teramati di screen ini.

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: putih ~#FFFFFF (perkiraan)
- Teks utama: hitam ~#000000–#111111 (perkiraan)
- Teks sekunder: abu sedang ~#6B7280–#9CA3AF (perkiraan) — dipakai untuk "vs $7,669 last period", label sumbu, dan teks sekunder kartu
- Bar chart — Current Period: hitam ~#000000–#111111 (perkiraan)
- Bar chart — Last Period: abu muda ~#D1D5DB–#E5E7EB (perkiraan)
- Gridline chart: garis putus-putus (dashed) abu muda ~#E5E7EB (perkiraan)
- Garis pemisah / border kartu: abu sangat muda ~#E5E7EB–#EEEEEE (perkiraan)
- Aksen Spending — Office Supplies: kotak merah ~#DC2626–#EF4444 (perkiraan)
- Aksen Spending — Other: hitam ~#111111 (perkiraan)
- Aksen Spending — Internet And Telephone: salmon ~#FCA5A5–#F87171 (perkiraan)
- Aksen Invoices — Payment score: bar hijau vertikal ~#22C55E–#16A34A (perkiraan)
- Avatar: tidak ada warna yang tercatat — jangan dikarang (lihat section 12).
- Desain secara keseluruhan: strictly monochrome — putih, hitam, abu — kecuali aksen kategori Spending (merah/hitam/salmon) dan bar hijau Payment score.

## 4. TIPOGRAFI
- Font display/angka headline: monospace-style (gaya monospace) untuk angka besar "$11,135.04" — teramati sebagai "huge monospace-style figure". Berat: tidak tercatat secara pasti — jangan dikarang; tampil tebal/menonjol seperti angka headline dashboard.
- Font isi: sans-serif bersih (sans) untuk seluruh teks antarmuka (label, menu, kartu). Nama font TIDAK dipublikasikan di ScreenVault maupun situs live — jangan karang nama font; pakai sans-serif sistem yang mirip.
- Ukuran relatif: angka headline "$11,135.04" sangat besar (elemen paling dominan di area utama); judul kartu ("Assistant", "Spending", "Invoices") ukuran sedang; teks sekunder/label kecil ("vs $7,669 last period", label sumbu, chip prompt) ukuran kecil.
- Alignment: rata kiri untuk sebagian besar teks; angka headline rata kiri; label sumbu y rata kanan (tidak terverifikasi persis — lihat section 12).
- Radius sudut: kecil–sedang pada kartu, pill, chip, dan kolom pencarian (sudut membulat halus, bukan tajam 0 dan bukan sangat bulat).
- Bayangan: tidak ada bayangan yang tercatat — desain datar, kartu dibedakan dengan border tipis.
- Divider: garis tipis antar area/kartu.

## 5. LAYOUT UMUM
- Layout aplikasi web desktop landscape: navigasi samping kiri sempit hanya ikon + bar atas + area konten utama.
- Navigasi samping kiri: rail sempit hanya ikon (icon-only), di tepi kiri layar, membentang vertikal.
- Bar atas: satu baris horizontal di atas area konten, berisi logo OpsLedger, kolom pencarian, pill trial, bel, dan avatar.
- Area konten utama: di kanan rail kiri, di bawah bar atas; berisi kontrol chart (dropdown + rentang tanggal + ikon filter), angka headline, legenda, bar chart, lalu tiga kartu di bawah chart.
- Tiga kartu bawah tersusun berdampingan dalam satu baris (Assistant | Spending | Invoices) dan SEBAGIAN TERLIHAT / TERPOTONG di tampilan halaman ScreenVault — bagian bawah kartu berada di luar/di bawah area yang terlihat.
- Lebar maksimum / padding sisi: tidak tercatat angkanya — jangan dikarang; replika memakai padding yang wajar untuk dashboard desktop landscape.
- Jarak antar-section: chart di atas, tiga kartu di bawahnya, dengan jarak sedang antar blok.

## 6. URUTAN SECTION PER SCREEN (atas ke bawah)
1. Bar atas (top bar): logo OpsLedger, pencarian "Find anything…" (⌘K), "Pro trial · 7 days left", bel, avatar
2. Navigasi samping kiri (icon-only rail): logo asterisk, lalu ikon chart, inbox, list, doc, timer, people, briefcase, grid, gear
3. Kontrol chart: dropdown "Revenue", rentang tanggal "Jul 1 '24 – Jul 9 '25", ikon filter
4. Angka headline: "$11,135.04" dengan "vs $7,669 last period"
5. Legenda chart: "● Current Period ● Last Period"
6. Bar chart: bulan Jul–Jul (sumbu-x), 0–6000 (sumbu-y), Current Period hitam vs Last Period abu-abu, puncak di Agu/Sep; panah pagination < > di kanan-bawah chart
7. Tiga kartu bawah (sebagian terlihat/terpotong):
   a. "Assistant" dengan chip prompt "What's my burn rate" / "What's my runway"
   b. "Spending — Last 30 days" (Office Supplies, Other, Internet And Telephone…)
   c. "Invoices — Good / Payment score" dengan bar hijau dan tombol "+"

## 7. PER SECTION
### 7.1 Bar atas (top bar)
- Kiri: logo OpsLedger.
- Tengah/kiri: kolom pencarian dengan teks placeholder "Find anything…" dan chip shortcut "⌘K".
- Kanan: pill "Pro trial · 7 days left", ikon bel (lonceng), avatar (lingkaran).
- Tidak ada teks lain yang tercatat di bar atas. Urutan elemen dari kiri ke kanan: logo OpsLedger, pencarian "Find anything…" (⌘K), "Pro trial · 7 days left", bel, avatar.
- Catatan konflik sumber (lihat section 12): research file menempatkan logo asterisk di rail kiri, sedangkan catatan Fase 0 menyebut "logo OpsLedger" di bar atas. Spesifikasi ini mengikuti keduanya: logo OpsLedger di bar atas, logo asterisk di puncak rail kiri.

### 7.2 Navigasi samping kiri (icon-only rail)
- Rail sempit, hanya ikon, tanpa label teks.
- Urutan ikon dari atas ke bawah: logo asterisk, lalu ikon chart, inbox, list, doc, timer, people, briefcase, grid, gear.
- Ikon mana yang aktif/terpilih: TIDAK tercatat — jangan dikarang (lihat section 12).
- Rail ini tidak bisa dilipat atau tidaknya tidak tercatat.

### 7.3 Kontrol chart
- Dropdown "Revenue" dengan chevron bawah (ditulis "Revenue ▾").
- Rentang tanggal "Jul 1 '24 – Jul 9 '25" dengan chevron bawah (ditulis "Jul 1 '24 – Jul 9 '25 ▾").
- Ikon filter di samping rentang tanggal.
- Tidak ada kontrol lain yang tercatat di baris ini.

### 7.4 Angka headline
- Angka besar, monospace-style: "$11,135.04"
- Di samping/bawahnya, teks abu: "vs $7,669 last period"
- Teks persis: "$11,135.04" dan "vs $7,669 last period" — jangan ubah angka, format, atau tanda baca.

### 7.5 Legenda chart
- "● Current Period" (titik hitam) dan "● Last Period" (titik abu-abu).
- Teks persis: "Current Period" dan "Last Period".

### 7.6 Bar chart
- Jenis: grouped bar chart (batang berkelompok per bulan: Current Period hitam + Last Period abu-abu muda).
- Sumbu-x: bulan Jul–Jul (Jul, Aug, Sep, Oct, Nov, Dec, Jan, Feb, Mar, Apr, May, Jun, Jul — 13 label bulan, satu tahun penuh Jul ke Jul).
- Sumbu-y: 0–6000 (label 0, 2000, 4000, 6000 — interval 2000 adalah perkiraan visual dari rentang 0–6000; nilai label tengah tidak tercatat verbatim).
- Gridline: garis putus-putus (dashed) horizontal.
- Pola data: puncak di Agu/Sep (Agustus/September) — batang tertinggi ada di bulan-bulan tersebut. Nilai per batang TIDAK tercatat angkanya — jangan dikarang; tinggi batang di replika adalah perkiraan visual yang mengikuti pola "puncak di Agu/Sep" (lihat section 12).
- Panah pagination "<" dan ">" di kanan-bawah chart.
- Tidak ada tooltip, label nilai di atas batang, atau garis tren yang tercatat.

### 7.7 Kartu bawah — "Assistant"
- Judul kartu: "Assistant"
- Chip prompt (suggestion chips): "What's my burn rate" dan "What's my runway".
- Teks persis: "Assistant", "What's my burn rate", "What's my runway".
- Isi lain kartu Assistant (kolom input, jawaban AI, tombol kirim): TIDAK tercatat — jangan dikarang. Kartu ini sebagian terlihat/terpotong di capture.

### 7.8 Kartu bawah — "Spending"
- Judul kartu: "Spending — Last 30 days" dengan chevron bawah (ditulis "Spending — Last 30 days ▾").
- Baris kategori (dari atas ke bawah, sesuai catatan):
  - "Office Supplies" — kotak merah + progress bar
  - "Other" — hitam
  - "Internet And Telephone" — salmon
  - (tanda "…" di catatan: ada baris kategori lain di bawahnya yang terpotong/tidak terbaca)
- Jumlah/nominal per kategori: TIDAK tercatat — jangan dikarang. Panjang progress bar persis: TIDAK tercatat — perkiraan visual saja.
- Teks persis: "Spending", "Last 30 days", "Office Supplies", "Other", "Internet And Telephone".

### 7.9 Kartu bawah — "Invoices"
- Judul kartu: "Invoices"
- Tombol "+": tombol tambah di kartu Invoices.
- Sub-kartu "Good / Payment score": kartu dengan label "Good" dan "Payment score" serta bar meter vertikal hijau.
- Teks persis: "Invoices", "Good", "Payment score".
- Angka skor, jumlah invoice, daftar invoice: TIDAK tercatat — jangan dikarang. Kartu ini sebagian terlihat/terpotong di capture.

### 7.10 Foto/gambar
- Tidak ada foto produk/orang di screen ini. Satu-satunya elemen visual adalah grafik batang, ikon, dan avatar (avatar: isi/warna tidak tercatat).
- Logo OpsLedger: asterisk (tanda bintang) — di rail kiri; logo di bar atas tidak dideskripsikan bentuknya lebih jauh.

## 8. KOMPONEN & INTERAKSI
- Dropdown "Revenue": dropdown pemilih metrik — isi opsi dropdown TIDAK tercatat; model interaksinya (klik membuka daftar) tidak diverifikasi dari capture statis. Di replika: tampil sebagai dropdown statis (teks + chevron), tanpa mengarang isi opsinya.
- Dropdown rentang tanggal "Jul 1 '24 – Jul 9 '25": pemilih rentang tanggal — isi opsi TIDAK tercatat; di replika tampil statis.
- Ikon filter: tombol filter — perilakunya tidak terverifikasi.
- Pencarian "Find anything…" (⌘K): kolom pencarian dengan shortcut keyboard ⌘K — perilaku pencarian (apakah membuka command palette) TIDAK terverifikasi dari capture statis; di replika tampil sebagai kolom pencarian statis.
- Panah pagination "<" ">" di kanan-bawah chart: kontrol paginasi chart — perilakunya tidak terverifikasi; di replika tampil statis.
- Chip prompt Assistant ("What's my burn rate" / "What's my runway"): chip saran — perilakunya (klik mengisi/mengirim prompt) tidak terverifikasi; di replika tampil statis.
- Dropdown "Last 30 days" pada kartu Spending: pemilih periode — isi opsi TIDAK tercatat; di replika tampil statis.
- Tombol "+" pada kartu Invoices: tombol tambah — tujuannya tidak tercatat; di replika tampil statis.
- Ikon rail kiri: navigasi — halaman tujuan tiap ikon TIDAK tercatat (tanpa label); di replika tampil statis.
- Pill "Pro trial · 7 days left": penanda status trial — perilakunya (klik ke halaman upgrade) tidak terverifikasi.
- Bel dan avatar: tidak ada panel/menu yang teramati terbuka; di replika tampil statis.
- Animasi: tidak ada animasi yang tercatat/teramati di capture statis ini (tidak ada loader, scramble, count-up, atau carousel yang teramati).

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 0 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Teks scramble/glitch | load | Tidak ada teks scramble/glitch yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang dashboard dan amati teks saat load |
| 2 | Count-up angka headline ("$11,135.04" vs "$7,669") | load | Angka tampil langsung sebagai nilai akhir statis; tidak ada hitungan naik yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka dashboard dan amati apakah angka headline berhitung naik |
| 3 | Animasi batang bar chart (tumbuh dari sumbu) | load | Batang chart tampil penuh dan statis (puncak di Agu/Sep); gerak tumbuh batang tidak teramati; nilai per batang tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang dashboard dan amati apakah batang tumbuh dari sumbu |
| 4 | Transisi pagination chart ("<" ">") | klik | Panah pagination tampil statis di kanan-bawah chart; perilaku kliknya tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik panah pagination dan amati perubahan chart |
| 5 | Transisi dropdown ("Revenue", rentang tanggal, "Last 30 days") | klik | Dropdown tampil statis (teks + chevron); isi opsi tidak tercatat; gerak buka dropdown tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tiap dropdown dan amati daftar opsi + gerak bukanya |
| 6 | Animasi hover | hover | Hover state tidak terverifikasi di screen ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: arahkan kursor ke batang chart/kartu dan amati perubahan hover |

Batas observasi: sumbernya satu capture statis ScreenVault (22 Nov 2026) — tidak ada sesi live dari screen ini yang diamati, jadi tidak ada gerak yang bisa diklaim terverifikasi; jangan membangun animasi dari tabel ini.
- State komponen: state kosong/loading/error TIDAK teramati di screen ini. State aktif rail kiri TIDAK tercatat. State hover TIDAK terverifikasi.
- Filter/sort/search: ada kolom pencarian dan ikon filter, tetapi perilaku dan hasilnya tidak terverifikasi dari capture statis.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pembayaran di screen ini.
- Satu-satunya "alur" yang tersirat: pengguna melihat overview keuangan (revenue, spending, invoices) dan bisa bertanya ke Assistant lewat chip prompt — langkah-langkah alur itu TIDAK teramati (hanya chip-nya yang terlihat), jadi jangan dikarang.
- Tidak ada transaksi yang diselesaikan dan tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya sebagai SATU screen web desktop landscape (capture ScreenVault, tampilan web).
- Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak, jangan diisi dengan asumsi. Replika dibangun sebagai satu file HTML layout desktop landscape sesuai tugas.
- Apakah rail kiri berubah di layar kecil, apakah kartu bawah menumpuk vertikal, dan perilaku bar atas di mobile: BELUM TERVERIFIKASI.

## 11. YANG TIDAK ADA
- Tidak ada form apa pun di screen ini (tidak ada form login, form kontak, signup newsletter, form tambah invoice yang terbuka).
- Tidak ada tombol CTA besar, hero, pricing, testimoni, atau footer di screen ini — ini dashboard, bukan landing page.
- Tidak ada popup, modal, atau banner cookie yang teramati di screen ini.
- Tidak ada pagination halaman, "load more", atau infinite scroll yang teramati (hanya panah < > di chart).
- Tidak ada video player, audio, peta, penampil 3D, atau embed sosial di screen ini.
- Tidak ada pengalih bahasa dan tidak ada toggle gelap/terang yang teramati di screen ini.
- Tidak ada tab bar bawah (ini screen web, bukan aplikasi mobile).
- Tidak ada label teks pada ikon rail kiri (rail hanya ikon).
- Tidak ada angka/nominal per kategori di kartu Spending yang tercatat, dan tidak ada angka skor di kartu Invoices yang tercatat — keduanya TIDAK ADA di catatan, jadi tidak dibuat di replika.
- Perhatian: homepage marketing opsledger.example (banner "OpsLedger is joining LedgerPeak. Read the announcement", headline serif "The business stack for modern founders", tombol "Start your trial", dst.) adalah situs yang BERBEDA dari screen dashboard yang ditangkap — isinya TIDAK termasuk dalam replika ini. Jangan mencampur keduanya.

## 12. YANG BELUM PASTI
- Kartu bawah terpotong: ketiga kartu bawah (Assistant, Spending, Invoices) SEBAGIAN TERLIHAT / TERPOTONG di tampilan halaman ScreenVault — bagian bawah kartu berada di luar area yang terlihat. Isi yang terpotong (baris kategori Spending setelah "Internet And Telephone", isi bawah kartu Assistant, detail bawah kartu Invoices) BELUM TERVERIFIKASI — jangan dikarang. Di replika, kartu dibangun hanya dengan isi yang teramati; bagian bawah kartu dibiarkan terpotong oleh viewport seperti di capture.
- Nilai per batang chart: tidak ada angka per batang yang tercatat — hanya pola "puncak di Agu/Sep" dan rentang sumbu 0–6000. Tinggi batang di replika adalah PERKIRAAN VISUAL mengikuti pola tersebut, bukan data asli.
- Label sumbu-y tengah (2000, 4000): rentang 0–6000 tercatat; label antara 0 dan 6000 tidak tercatat verbatim — interval 2000 adalah perkiraan visual.
- Label sumbu-x: bulan Jul–Jul tercatat sebagai rentang; urutan 13 label bulan (Jul, Aug, Sep, Oct, Nov, Dec, Jan, Feb, Mar, Apr, May, Jun, Jul) mengikuti rentang tersebut.
- Ikon rail kiri yang aktif/terpilih: tidak tercatat.
- Isi avatar (foto/inisial/warna): tidak tercatat.
- Isi opsi dropdown "Revenue", rentang tanggal, dan "Last 30 days": tidak tercatat.
- Perilaku interaksi (pencarian ⌘K, filter, pagination < >, chip Assistant, tombol "+", bel, avatar, pill trial): tidak terverifikasi dari capture statis — semuanya ditampilkan statis di replika.
- Konflik/ambiguitas sumber: research file menempatkan logo asterisk di rail kiri, sedangkan catatan Fase 0 menyebut "logo OpsLedger" di bar atas. Keduanya dipakai (logo di bar atas + asterisk di puncak rail); bentuk persis logo bar atas tidak terverifikasi.
- Alignment label sumbu-y dan posisi persis legenda: tidak tercatat detailnya.
- Perilaku hover, state kosong/loading/error, dan layout tablet/mobile: belum terverifikasi.
- Hex semua warna adalah PERKIRAAN VISUAL dari tampilan capture, bukan nilai dari stylesheet — tidak ada hex atau nama font yang dipublikasikan di halaman ScreenVault maupun situs live.
- Konten dinamis: semua angka adalah snapshot capture 22 Nov 2026 (rentang data "Jul 1 '24 – Jul 9 '25"); di replika nilainya statis sesuai snapshot, bukan live.
- Foto/gambar berhak cipta: tidak ada foto yang disalin — screen ini tidak mengandung foto; avatar dan logo diganti bentuk generik (asterisk/lingkaran) dan dicatat sebagai perbedaan di laporan verifikasi.
- Catatan batasan ScreenVault (dari research file): halaman Explore ScreenVault menampilkan banner "Log in to explore more"; tanpa sign-in tidak tersedia urutan "flow" multi-screen — tiap contoh adalah satu screen tunggal. Halaman detail OpsLedger sendiri termuat dan gambarnya tampil (tidak seperti KakaoBank/Canva/OpenSea yang gambarnya gagal muat).
