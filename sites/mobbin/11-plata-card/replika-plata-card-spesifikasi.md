# SPESIFIKASI REPLIKA — SignalBoard Collective (mobile home/dashboard)
# ScreenVault: https://signalboardcollective.example
# Live URL: https://signalboardcollective.example — redirected ke https://signalboardcollective.example
# JENIS: SATU screen aplikasi mobile — home/dashboard (BUKAN website)
# Tanggal observasi: 22 Nov 2026 (research 16:27–16:37 WIB; Fase 0 19:31–19:42 WIB)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# ScreenVault tidak mempublikasikan hex atau nama font — tidak ada yang dikarang di bawah ini.
# Sumber: design-prompts/mobbin-research-2-2026-11-22.md §2 dan
# replika-website/mobbin-fase-0-batch2-2026-11-22.md §11.

---

## 1. IDENTITAS
- Nama: SignalBoard Collective — mobile Updated Dashboard (home/dashboard aplikasi SignalBoard Collective, kartu kredit / fintech Meksiko)
- ScreenVault: https://signalboardcollective.example
- Deskripsi ScreenVault: "Dashboard update with transaction details and cashback partners."
- Live URL: https://signalboardcollective.example — redirected ke https://signalboardcollective.example
- JENIS: SATU screen aplikasi mobile — home/dashboard. INI BUKAN WEBSITE dan bukan halaman web — replikanya adalah SATU screen itu saja, dalam layout PORTRAIT (lebar layar ponsel, tanpa frame ponsel). Bukan toko, bukan blog, bukan portofolio, bukan SaaS web.
- Tanggal observasi: 22 Nov 2026. Semua angka di screen ini adalah SNAPSHOT 22 Nov 2026 (lihat §12).

## 2. PETA SITUS
- Arsitektur: SATU screen aplikasi. Tidak ada peta situs / sitemap — tidak ada halaman lain yang ditiru dalam tugas ini.
- Screen yang ditiru: home/dashboard SignalBoard Collective di ScreenVault (URL di atas).
- Halaman lain: tidak ada. Tab bar bawah menampilkan label "Home", "Payments", "Invest", "Support", "Invite $200" — tapi navigasi antar-tab TIDAK teramati (capture ScreenVault adalah screenshot statis); jangan bangun navigasi antar-tab.
- Login/paywall: tidak ada yang teramati di screen ini. Screen terlihat tanpa sign-in ke ScreenVault.
- Sifat konten: STATIS di capture (screenshot ScreenVault; tidak ada animasi yang teramati di ScreenVault itu sendiri). Angka-angka ("$70", "$3,470", "109 partners") adalah nilai snapshot saat observasi, bukan data live. Tidak ada video, audio, peta, atau 3D di screen yang ditangkap. Bahasa screen: Inggris ("Welcome to SignalBoard Collective", "USE YOUR CARD", "TO GET CASHBACK>", "Nothing due", "Available in SignalBoard Collective Crédito", "Payment dates", "Show", "Home", "Payments", "Invest", "Support", "Invite $200") — kecuali "SignalBoard Collective Crédito" yang memakai aksen Spanyol. Tidak ada mode gelap/terang yang teramati.
- PENTING: situs live (signalboardcollective.example) berbahasa Spanyol dan tampilannya BERBEDA TOTAL dari screen ScreenVault — replika ini meniru CAPTURE SCREENVAULT, bukan situs live (lihat §12).

## 3. PALET WARNA (perkiraan visual)
- Latar screen: pale grey-blue sangat pucat ~#EDF1F5 (perkiraan)
- Kartu/tile: putih ~#FFFFFF
- Teks utama: hitam ~#111111 (perkiraan)
- Teks sekunder/pendukung: abu kecil ~#8A8F98 (perkiraan)
- Pill "SignalBoard Collective": oranye terang ~#FF6A00 (perkiraan), teks putih
- Headline gradien: oranye → pink → ungu ~#FF7A00 → #FF4D8D → #8B5CF6 (perkiraan)
- Orb gradien (kartu Transactions): biru → merah ~#3B82F6 → #EF4444 (perkiraan)
- Ikon cashback: multicolour kecil (ikon %, pesawat, not musik, alat makan)
- Kartu CardNet 1: abu-abu ~#9AA0A6 (perkiraan)
- Kartu CardNet 2: gradien mint/pink pucat ~#C8F0E0 → #FADCE8 (perkiraan)
- Tautan "Show": ungu ~#7C3AED (perkiraan)
- Tab aktif ("Home"): oranye ~#FF6A00 (perkiraan); tab lain abu/hitam
- Badge "+" di sapaan: oranye/pink ~#FF6A00 → #FF4D8D (perkiraan)
- Baris "Payment dates": latar pucat ~#F4F6F8 (perkiraan)

## 4. TIPOGRAFI
- Headline utama: sans-serif bold, tight (rapat), UPPERCASE — "USE YOUR CARD" / "TO GET CASHBACK>".
- Angka besar: "$3,470" besar dan bold.
- Label: sans-serif regular untuk label ("Welcome to SignalBoard Collective", "Transactions", "Available in SignalBoard Collective Crédito", "Payment dates", label tab bar).
- Teks pendukung kecil: abu, ukuran kecil ("$70 Spent in June", "Nothing due", "109 partners").
- Tidak ada nama font yang dipublikasikan oleh ScreenVault — jangan karang nama font; pakai sans-serif sistem yang mirip.
- Radius sudut: besar/membulat — kartu dan tile putih bersudut membulat, pill "SignalBoard Collective" membulat penuh, tab bar membulat.
- Bayangan: kartu putih dengan bayangan lembut tipis (teramati sebagai kartu yang terangkat dari latar pucat).

## 5. LAYOUT UMUM
- SATU screen portrait, lebar layar ponsel (sekitar 390 px), TANPA frame ponsel.
- Latar pale grey-blue penuh; konten dalam satu kolom dari atas ke bawah dengan padding sisi.
- Kartu-kartu putih bersudut membulat, berjarak satu sama lain.
- Tab bar bawah menempel di bawah screen; tombol bulat putih sparkle/asterisk mengambang di atas tengah tab bar.
- Status bar mobile di paling atas ("9:41").

## 6. URUTAN SECTION PER SCREEN (atas ke bawah)
1. Status bar: "9:41" + pill oranye "SignalBoard Collective" di tengah
2. Baris sapaan: avatar foto bulat + nama yang diburamkan + badge "+" oranye/pink + "Welcome to SignalBoard Collective"
3. Headline: "USE YOUR CARD" (hitam) / "TO GET CASHBACK>" (gradien oranye-pink-ungu)
4. Dua tile putih kecil: "Cashback" dan "MSI" ("109 partners")
5. Kartu "Transactions": "$70 Spent in June" + orb gradien biru-merah di kanan
6. Kartu kredit: "$3,470" + "Nothing due" di kanan + "Available in SignalBoard Collective Crédito" + thumbnail dua kartu CardNet + tile tambah kartu "+" + baris pucat "Payment dates" + tautan ungu "Show"
7. Tab bar bawah: "Home" (oranye, aktif), "Payments", "Invest", "Support", "Invite $200" + tombol bulat putih sparkle/asterisk mengambang di atas tengah tab bar

## 7. PER SECTION
### 7.1 Status bar
- Kiri: "9:41" (jam mobile, hitam, kecil).
- Tengah: pill oranye terang bertuliskan "SignalBoard Collective" (huruf kapital putih, kecil).
- Tidak ada elemen lain yang teramati di status bar (ikon sinyal/baterai tidak tercatat di research — jangan dikarang; lihat §12).

### 7.2 Baris sapaan
- Kiri: avatar foto bulat (foto orang — berhak cipta, diganti stand-in siluet di replika).
- Di samping avatar: nama pengguna yang DIBURAMKAN / greyed out di capture — tidak bisa dibaca, JANGAN dikarang (lihat §12). Di replika, nama ditampilkan sebagai bar abu buram (stand-in), bukan teks.
- Badge kecil "+" oranye/pink di dekat nama.
- Teks: "Welcome to SignalBoard Collective" (verbatim).

### 7.3 Headline
- Dua baris, bold, tight, UPPERCASE:
  - Baris 1 (hitam): "USE YOUR CARD"
  - Baris 2 (gradien oranye-pink-ungu): "TO GET CASHBACK>"
- Tanda ">" di akhir baris 2 ADA di capture (Fase 0 menuliskannya sebagai "›" — bentuk yang sama, chevron kanan; spesifikasi ini memakai ">" seperti di research).
- Tidak ada tombol atau teks lain di headline ini.

### 7.4 Dua tile putih kecil ("Cashback" dan "MSI")
- Tile kiri: "Cashback" — kata "Cashback" dengan gradien; di bawahnya ikon-ikon kecil multicolour: "%" (persen), pesawat, not musik, alat makan (cutlery).
- Tile kanan: "MSI" dengan "109 partners" (verbatim: "MSI" / "109 partners").
- Kedua tile putih, bersudut membulat, berdampingan.

### 7.5 Kartu "Transactions"
- Label: "Transactions" (verbatim).
- Isi: "$70 Spent in June" (verbatim — angka snapshot 22 Nov 2026).
- Kanan: orb gradien biru-merah (lingkaran gradien).
- Tidak ada baris transaksi individual yang teramati di kartu ini — jangan ditambah.

### 7.6 Kartu kredit
- Angka besar bold di kiri: "$3,470" (verbatim — angka snapshot 22 Nov 2026).
- Kanan, sejajar "$3,470": "Nothing due" (verbatim).
- Di bawah angka: "Available in SignalBoard Collective Crédito" (verbatim — perhatikan aksen "é" di "Crédito").
- Di bawahnya: thumbnail dua kartu CardNet — satu abu-abu, satu gradien mint/pink pucat — diikuti tile tambah kartu "+" (tile dengan tanda "+").
- Baris bawah kartu, latar pucat: "Payment dates" di kiri + tautan ungu "Show" di kanan (verbatim).
- Tidak ada nomor kartu, tanggal jatuh tempo, atau angka lain yang teramati di kartu ini — jangan ditambah.

### 7.7 Tab bar bawah
- Lima label, berurutan dari kiri ke kanan: "Home" (oranye, AKTIF), "Payments", "Invest", "Support", "Invite $200" (verbatim, termasuk "$200" di "Invite $200").
- Di atas tengah tab bar mengambang tombol bulat putih dengan ikon sparkle/asterisk.
- Tidak ada label atau ikon lain di tab bar yang teramati.

## 8. KOMPONEN & INTERAKSI
- Semua komponen tampil sekaligus dalam satu screen statis — tidak ada accordion, carousel, filter, sort, pagination, atau "load more" yang teramati.
- Animasi/interaksi: TIDAK ADA yang teramati — capture ScreenVault adalah screenshot statis; tidak ada gerakan, hover, atau transisi yang terverifikasi. Replika membangun screen sebagai tampilan statis (tidak ada animasi yang dikarang).

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 0 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Teks scramble/glitch | load | Tidak ada teks scramble/glitch yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang dashboard dan amati teks saat load |
| 2 | Count-up angka ("$3,470", "$70 Spent in June") | load | Angka tampil langsung sebagai nilai statis; bukan odometer, bukan count-up | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka dashboard dan amati apakah angka berhitung naik |
| 3 | Animasi gradien (headline "TO GET CASHBACK>" dan orb) | load | Gradien oranye-pink-ungu pada headline dan orb tampil statis; tidak ada gerak gradien yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati apakah gradien bergerak/berubah di aplikasi live |
| 4 | Transisi tab bar ("Home" / "Payments" / "Invest" / "Support" / "Invite $200") | klik | Tab "Home" aktif (oranye); model interaksi tab tidak terverifikasi dari capture statis | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: ketuk tiap tab dan amati perpindahan screen + transisinya |
| 5 | Transisi tombol sparkle mengambang (tengah tab bar) | klik | Tombol lingkaran putih dengan sparkle/asterisk tampil mengambang di atas tengah tab bar; perilakunya tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: ketuk tombol sparkle dan amati apa yang muncul |
| 6 | Animasi hover | hover | Tidak ada animasi hover yang teramati (aplikasi mobile, sentuh) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tidak berlaku untuk hover di mobile; amati respons ketuk pada tile/kartu |

Batas observasi: sumbernya satu capture statis ScreenVault (22 Nov 2026) — tidak ada sesi live dari screen ini yang diamati, jadi tidak ada gerak yang bisa diklaim terverifikasi; jangan membangun animasi dari tabel ini.
- State komponen: tab "Home" aktif (oranye); tab lain tidak aktif. Tidak ada state kosong/loading/error yang teramati. Hover state tidak teramati (screen aplikasi mobile, bukan web).
- Model interaksi tab bar: TIDAK terverifikasi (capture statis) — tab bar di replika adalah tampilan saja, bukan navigasi yang berfungsi; jangan klaim tab bisa diklik untuk berpindah screen.
- Angka: semua angka statis di capture ("$70", "$3,470", "109 partners") — bukan odometer, bukan count-up.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di screen ini.
- Tidak ada alur yang teramati sama sekali — ini satu screen dashboard statis. Tulis "tidak ada" sesuai instruksi tugas.

## 10. RESPONSIF
- Screen ini HANYA teramati sebagai satu capture mobile portrait (lebar layar ponsel). Tidak ada tampilan desktop, tablet, atau ukuran lain yang teramati.
- Replika dibangun dengan lebar layar ponsel (portrait) saja — jangan asumsikan layout desktop/tablet dari capture ini.
- Konten di bawah tab bar tidak terlihat di capture — tidak terverifikasi apakah screen bisa di-scroll atau ada konten di bawah tab bar (lihat §12).

## 11. YANG TIDAK ADA
- Tidak ada loader/preloader yang teramati.
- Tidak ada header/navigasi web, menu, logo besar, atau tombol CTA (headline "USE YOUR CARD / TO GET CASHBACK>" adalah teks, bukan tombol — tidak ada tombol di bawahnya yang teramati).
- Tidak ada form, kolom pencarian, keranjang, checkout, atau harga jual.
- Tidak ada baris transaksi individual di kartu "Transactions" (hanya ringkasan "$70 Spent in June").
- Tidak ada nomor kartu, tanggal jatuh tempo, atau detail pembayaran lain di kartu kredit (hanya "Payment dates" + "Show").
- Tidak ada popup, modal, banner cookie, newsletter, atau tombol "back to top".
- Tidak ada video, audio, peta, 3D, atau embed.
- Tidak ada pagination, "load more", infinite scroll, filter, atau sort.

## 12. YANG BELUM PASTI
- Nama pengguna di baris sapaan DIBURAMKAN di capture dan tidak bisa dibaca — JANGAN dikarang. Di replika ditampilkan sebagai bar abu buram (stand-in), dicatat sebagai perbedaan di laporan beda.
- Konten di bawah tab bar TIDAK TERLIHAT di capture — tidak terverifikasi apakah ada konten di bawahnya atau screen berakhir di tab bar. Jangan dikarang.
- Ikon status bar mobile (sinyal, Wi-Fi, baterai) tidak tercatat di research — tidak dibuat di replika; hanya "9:41" dan pill "SignalBoard Collective" yang teramati.
- Hex dan nama font TIDAK dipublikasikan oleh ScreenVault — semua hex di §3 adalah perkiraan visual, semua font adalah pendekatan sans-serif sistem.
- Foto avatar (foto orang) berhak cipta — replika memakai stand-in siluet gradien; dicatat sebagai perbedaan di laporan beda. Thumbnail kartu CardNet juga stand-in (gradien abu-abu dan mint/pink), bukan gambar kartu asli.
- Angka adalah SNAPSHOT 22 Nov 2026 ("$70 Spent in June", "$3,470", "109 partners") — di replika ditampilkan apa adanya sebagai nilai snapshot, bukan data live.
- Animasi/interaksi TIDAK teramati (screenshot statis) — replika statis; jangan klaim perilaku animasi apa pun.
- Navigasi tab bar TIDAK terverifikasi — tab bar di replika tampilan saja.
- PENTING — REPLIKA MENIRU CAPTURE SCREENVAULT, BUKAN SITUS LIVE: situs live signalboardcollective.example redirect ke signalboardcollective.example (Bahasa Spanyol) dengan tampilan yang berbeda total: latar burnt-orange/merah, headline putih "La tarjeta de crédito de Banco SignalBoard Collective", pill "Queda 1 día", teks "Solicítala antes del 24 de noviembre sin anualidad y obtén hasta $200,000 la línea de crédito T&C", tombol oranye "Obtener tarjeta", nav atas "Tarjeta de Crédito, SignalBoard Collective Cuenta, Inversiones, PyME, Seguridad, FAQ". Area gambar hero kartu tidak menampilkan kartu di viewport yang terlihat; tidak ada animasi yang teramati di situs live. Semua isi situs live itu TIDAK dipakai di replika ini — replika mengikuti capture ScreenVault (screen aplikasi mobile berbahasa Inggris) sesuai tugas.
