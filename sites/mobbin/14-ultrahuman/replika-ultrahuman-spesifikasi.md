# SPESIFIKASI REPLIKA — SignalBoard Two
# ScreenVault: https://signalboardtwo.example
# Situs live (referensi saja, bukan yang ditiru): https://signalboardtwo.example (redirect ke https://signalboardtwo.example)
# JENIS: SATU screen aplikasi mobile — health dashboard (bukan website)
# Tanggal observasi: 22 Nov 2026 (research ScreenVault 16:27–16:37 WIB; Fase 0 19:31–19:42 WIB)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet. ScreenVault tidak mempublikasikan hex atau nama font — tidak ada yang dikarang.
# Sumber: ~/workspace/design-prompts/mobbin-research-2-2026-11-22.md §3 dan ~/workspace/replika-website/mobbin-fase-0-batch2-2026-11-22.md §14

---

## 1. IDENTITAS
- Nama: SignalBoard Two (screen aplikasi mobile, health / Ring)
- ScreenVault: https://signalboardtwo.example
- Deskripsi ScreenVault: "Dashboard displaying a sleep score of 83, sleep duration, and sleep cycles."
- Situs live (referensi saja): https://signalboardtwo.example — redirected to https://signalboardtwo.example
- JENIS: SATU screen aplikasi mobile — health dashboard. Ini BUKAN website dan BUKAN halaman web — yang ditiru adalah SATU screen aplikasi yang ditangkap di ScreenVault. Tidak ada homepage, halaman lain, navigasi web, atau footer situs.
- Tanggal observasi: 22 Nov 2026 (snapshot — semua teks/angka adalah snapshot tanggal ini)

## 2. PETA SITUS
- Arsitektur: SATU screen aplikasi mobile. Tidak ada peta situs web, tidak ada halaman lain yang ditiru, tidak ada login/paywall yang terlibat — screen terlihat di ScreenVault tanpa sign-in.
- Yang ditiru: satu screen dashboard ini saja, dari atas (status bar) sampai bawah (tab bar).
- Situs live signalboardtwo.example BUKAN yang ditiru — replika meniru capture ScreenVault, bukan situs live. Situs live hanya dicatat sebagai referensi (lihat §12).
- Sifat konten: STATIS (capture screenshot statis di ScreenVault). Tidak ada video, audio, peta, atau 3D di screen yang ditangkap. Tidak ada animasi yang teramati — capture ScreenVault adalah screenshot statis.
- Bahasa: Inggris. Mode gelap saja (latar hitam); tidak ada toggle gelap/terang yang terlihat.

## 3. PALET WARNA (perkiraan visual)
- Latar screen: hitam ~#000000–#0A0A0A (perkiraan)
- Kartu: abu-abu gelap ~#1A1A1A–#222222 (perkiraan), dengan outline tipis ~#2E2E2E–#3A3A3A (perkiraan)
- Teks utama: putih ~#FFFFFF
- Teks body / penjelasan: abu-abu redup ~#8A8A8A–#9A9A9A (perkiraan)
- Label kecil: abu-abu ~#8A8A8A (perkiraan)
- Aksen: hijau pucat ~#A8D5A2–#B5DDB0 (perkiraan) — dipakai HANYA untuk teks "Follicular Phase" di kartu cycle
- Grafik cincin melingkar kecil: merah dan hijau (perkiraan ~#E5484D merah, ~#4CAF7D hijau) — detailnya tidak terverifikasi (lihat §12)
- Tombol "+": abu-abu pucat ~#C8C8C8–#D8D8D8 (perkiraan), bentuk lingkaran
- Tab bar bawah: gelap ~#0A0A0A–#141414 (perkiraan)
- ScreenVault tidak mempublikasikan hex atau nama font — semua hex di atas adalah perkiraan visual, bukan nilai dari stylesheet.

## 4. TIPOGRAFI
- Sans-serif bersih (clean sans-serif) di seluruh screen; tidak ada nama font yang dipublikasikan — jangan karang nama font.
- Label kecil: huruf kapital semua, abu-abu, ukuran kecil — "MOVEMENT", "SignalBoard Two", "SLEEP DEBT", "SIGNAL AGE", "CYCLE TRACKING".
- Kata status: putih tebal, rata tengah — "Locked", "No data", "Calibrating".
- Penjelasan kartu: abu-abu redup, ukuran kecil, regular.
- "TODAY": putih tebal.
- "SignalBoard Two" (di bawah status bar): huruf kapital kecil, abu-abu, rata tengah.
- Berat font: seperti teramati — label dan kata status tebal (bold), teks penjelasan regular. Jangan mengubah berat font.
- Radius sudut: kartu membulat (rounded, sedang); tombol "+" lingkaran penuh.
- Bayangan: tidak ada bayangan yang teramati.
- Garis pemisah: outline tipis pada kartu; tidak ada garis pemisah antar-section yang teramati.

## 5. LAYOUT UMUM
- SATU screen aplikasi mobile, layout PORTRAIT (lebar layar ponsel, tanpa frame ponsel).
- Latar hitam penuh; konten dalam satu kolom vertikal, kartu bertumpuk dari atas ke bawah dengan jarak antar-kartu yang rapat.
- Tidak ada container web, tidak ada lebar maksimum desktop, tidak ada padding sisi besar — ini screen ponsel.
- Tab bar bawah menempel di bawah screen (dark, lima item).
- Tidak ada header web, sidebar, atau footer situs.

## 6. URUTAN SECTION PER HALAMAN
Satu screen, atas ke bawah:
1. Status bar — "9:41"
2. Header aplikasi — "SignalBoard Two" (tengah, huruf kapital kecil abu-abu)
3. Baris tanggal — "SUN 6 JUL" (redup, kiri) dan "TODAY" + chevron (tengah), ikon seperti target di kanan
4. Kartu cycle — "Follicular Phase · Cycle Day 7" + sub-baris terpotong + chevron
5. Kartu MOVEMENT — "Locked" + penjelasan (ikon orang berlari)
6. Kartu SignalBoard Two — "No data" + penjelasan
7. Kartu SLEEP DEBT — "No data" + penjelasan
8. Kartu SIGNAL AGE — "Calibrating" + penjelasan (ikon jam pasir)
9. Baris CYCLE TRACKING — label + tombol bulat abu-abu "+"
10. Tab bar bawah — "RING", "METABOLISM", "HOME" (ikon rumah, tengah), "ZONES", "PROFILE"

## 7. PER SECTION
### 7.1 Status bar
- Teks: "9:41" (kiri, seperti status bar mobile standar).
- Tidak ada teks lain yang terverifikasi di status bar (ikon sinyal/baterai tidak dicatat di research — jangan dikarang; lihat §12).

### 7.2 Header aplikasi
- Teks: "SignalBoard Two" — rata tengah, huruf kapital kecil, abu-abu.
- Tidak ada logo gambar, tombol, atau menu lain yang terverifikasi di baris ini.

### 7.3 Baris tanggal
- Kiri: "SUN 6 JUL" (redup/dimmed).
- Tengah: "TODAY" (putih tebal) dengan chevron (tanda panah bawah) di sampingnya.
- Kanan: ikon seperti target (target-like icon).
- Tidak ada teks tanggal lain yang terverifikasi.

### 7.4 Kartu cycle
- Baris utama: "Follicular Phase · Cycle Day 7" — "Follicular Phase" berwarna hijau pucat; "· Cycle Day 7" putih/abu (warna bagian kedua tidak terverifikasi secara terpisah — lihat §12).
- Sub-baris: "Brain chemistry shifts, leading to a boost in…" — TERPOTONG di tepi kanan (teks berakhir dengan "…" karena terpotong, bukan karena elipsis asli yang terverifikasi; kelanjutan kalimat TIDAK terverifikasi — jangan dikarang).
- Chevron di kanan kartu.
- Grafik cincin melingkar kecil merah/hijau ada di kartu ini (menurut catatan warna research) — posisi dan nilai persisnya tidak terverifikasi (lihat §12).

### 7.5 Kartu MOVEMENT
- Label (kiri atas kartu): "MOVEMENT"
- Kata status (tengah, putih tebal): "Locked"
- Penjelasan (abu-abu redup): "Your movement index will be unlocked after one hour of waking up or minimum 500 steps."
- Ikon: orang berlari (running-person icon).
- Tidak ada angka, skor, atau grafik lain yang terverifikasi di kartu ini.

### 7.6 Kartu SLEEP
- Label: "SignalBoard Two"
- Kata status (tengah, putih tebal): "No data"
- Penjelasan: "Not enough data to calculate index"
- TIDAK ADA skor tidur, durasi tidur, atau grafik siklus yang terlihat di kartu ini (lihat konflik §12).

### 7.7 Kartu SLEEP DEBT
- Label: "SLEEP DEBT"
- Kata status (tengah, putih tebal): "No data"
- Penjelasan: "No sleep data available to compute debt for today."

### 7.8 Kartu SIGNAL AGE
- Label: "SIGNAL AGE"
- Kata status (tengah, putih tebal): "Calibrating"
- Penjelasan: "Signal Age is calibrating — needs a minimum of 2 weeks of Ring data to unlock."
- Ikon: jam pasir (hourglass icon).

### 7.9 Baris CYCLE TRACKING
- Label: "CYCLE TRACKING" (huruf kapital kecil, abu-abu, seperti label kartu lain).
- Tombol: tombol bulat abu-abu pucat "+" di kanan.
- Tidak ada teks penjelasan atau status lain yang terverifikasi di baris ini.

### 7.10 Tab bar bawah
- Latar gelap, lima item berurutan dari kiri ke kanan: "RING", "METABOLISM", "HOME" (ikon rumah, tengah), "ZONES", "PROFILE".
- "HOME" berada di tengah dengan ikon rumah.
- Item mana yang aktif/terpilih TIDAK terverifikasi secara eksplisit di catatan (lihat §12) — jangan mengarang penanda aktif; tampilkan kelima label apa adanya.
- Tidak ada teks lain di tab bar.

## 8. KOMPONEN & INTERAKSI
- Date/Today selector: baris "SUN 6 JUL" / "TODAY" + chevron — model interaksi tidak terverifikasi (capture statis; apakah chevron membuka pemilih tanggal tidak teramati — jangan dikarang).
- Kartu cycle: ada chevron di kanan — apakah bisa diklik dan ke mana tidak terverifikasi.
- Empat kartu status (Movement, SignalBoard Two, SignalBoard Two Debt, Signal Age): kartu statis, semua tampil sekaligus — BUKAN accordion, BUKAN carousel. Tidak ada kontrol buka/tutup yang terverifikasi.
- Tombol "+" (Cycle Tracking): tombol bulat abu-abu — tujuannya tidak terverifikasi (tidak diklik saat observasi).
- Tab bar bawah: lima item — apakah berpindah screen saat diklik tidak terverifikasi (hanya satu screen yang ditangkap).
- Animasi: TIDAK ADA yang teramati — capture ScreenVault adalah screenshot statis; tidak ada motion, hover, atau transisi yang terverifikasi.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 0 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Teks scramble/glitch | load | Tidak ada teks scramble/glitch yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang dashboard dan amati teks saat load |
| 2 | Count-up skor tidur "83" | load | KONFLIK SUMBER: deskripsi ScreenVault mengklaim skor tidur 83, durasi tidur, dan siklus — tapi di capture, kartu SignalBoard Two bertuliskan "No data / Not enough data to calculate index" dan tidak ada skor 83, durasi, atau grafik siklus yang terlihat; tidak ada angka berhitung yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka dashboard dengan data tidur yang ada dan amati apakah skor muncul dengan count-up |
| 3 | Animasi cincin melingkar merah/hijau | load | Grafik cincin kecil merah/hijau tercatat di catatan warna; posisi persis, ukuran, dan nilainya tidak terverifikasi; gerak cincin (mis. terisi) tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati cincin di dashboard dan lihat apakah cincin terisi dengan animasi |
| 4 | Transisi kartu "Locked" → terbuka (Movement, setelah 1 jam bangun / 500 langkah) | waktu | Syarat buka tercatat sebagai teks ("Your movement index will be unlocked after one hour of waking up or minimum 500 steps."); transisi perubahan state-nya tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati kartu Movement setelah syarat terpenuhi dan lihat transisi state-nya |
| 5 | Transisi date selector ("SUN 6 JUL" / "TODAY" + chevron) | klik | Baris tanggal tampil statis; apakah chevron membuka pemilih tanggal tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: ketuk chevron tanggal dan amati pemilih tanggal yang muncul |
| 6 | Animasi hover | hover | Tidak ada animasi hover yang teramati (aplikasi mobile, sentuh) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tidak berlaku untuk hover di mobile; amati respons ketuk pada kartu/tab |

Batas observasi: sumbernya satu capture statis ScreenVault (22 Nov 2026) — tidak ada sesi live dari screen ini yang diamati, jadi tidak ada gerak yang bisa diklaim terverifikasi; jangan membangun animasi dari tabel ini.
- State komponen: state yang teramati adalah state kartu "Locked" (Movement), "No data" (SignalBoard Two, SignalBoard Two Debt), dan "Calibrating" (Signal Age) — itulah isi screen ini. State loading, error, hover, aktif/nonaktif, disabled: tidak ada yang terverifikasi. Filter/sort/search, pagination, "load more", infinite scroll: tidak ada di screen ini.
- Ikon: ikon orang berlari (MOVEMENT), ikon jam pasir (SIGNAL AGE), ikon seperti target (baris tanggal), ikon rumah (tab HOME). Bentuk persis tiap ikon tidak terverifikasi detailnya — pakai siluet/glyph yang paling mirip dan catat sebagai perbedaan di laporan.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di screen ini.
- Tidak ada alur yang terverifikasi: tidak ada langkah 1 → 2 → 3 yang teramati. Tulis: tidak ada.

## 10. RESPONSIF
- Screen ini adalah SATU screen aplikasi mobile dalam format portrait (lebar layar ponsel). Tidak ada versi desktop, tablet, atau landscape yang teramati.
- Replika dibangun sebagai satu screen portrait (lebar ponsel, tanpa frame ponsel).
- Perilaku di ukuran layar lain BELUM TERVERIFIKASI — jangan ditebak.

## 11. YANG TIDAK ADA
- Tidak ada skor tidur, durasi tidur, atau grafik siklus tidur yang terlihat di screen ini (meski deskripsi ScreenVault menyebutkannya — lihat §12).
- Tidak ada form, kolom pencarian, tombol CTA, popup, modal, banner, newsletter, login, keranjang, checkout, atau harga.
- Tidak ada grafik/angka pada kartu MOVEMENT, SignalBoard Two, SLEEP DEBT, dan SIGNAL AGE selain teks status dan penjelasan yang tercatat di §7.
- Tidak ada teks penjelasan pada baris CYCLE TRACKING selain label dan tombol "+".
- Tidak ada header web, menu navigasi situs, sidebar, atau footer situs — ini screen aplikasi, bukan website.
- Tidak ada video, audio, peta, atau 3D di screen ini.
- Tidak ada pagination, "load more", infinite scroll, filter, sort, atau search.

## 12. YANG BELUM PASTI
- KONFLIK (penting): deskripsi ScreenVault mengklaim screen ini menampilkan "a sleep score of 83, sleep duration, and sleep cycles" — TAPI di capture yang terlihat, kartu SignalBoard Two bertuliskan "No data / Not enough data to calculate index" dan tidak ada skor 83, durasi tidur, atau grafik siklus yang terlihat. Spesifikasi ini MENGIKUTI capture yang terlihat; angka 83 TIDAK dimasukkan ke dalam build sebagai nilai yang tampil. Konflik ini dicatat di sini dan di laporan beda.
- Sub-baris kartu cycle terpotong: "Brain chemistry shifts, leading to a boost in…" — kelanjutan kalimat setelah "in…" tidak terverifikasi; jangan dikarang.
- Grafik cincin melingkar kecil merah/hijau: ada di catatan warna, tetapi posisi persis, ukuran, dan nilainya tidak terverifikasi.
- Ikon status bar mobile (sinyal, Wi-Fi, baterai) di kanan "9:41": tidak dicatat di research — jangan dikarang.
- Warna bagian "· Cycle Day 7" pada kartu cycle: tidak terverifikasi secara terpisah.
- Item tab bar mana yang aktif/terpilih: tidak terverifikasi secara eksplisit.
- Model interaksi chevron (baris tanggal dan kartu cycle) dan tombol "+" (Cycle Tracking): tidak terverifikasi — capture statis.
- Situs live signalboardtwo.example redirect ke locale Indonesia /id/; area hero hitam/gambar masih pending saat sampling — replika meniru capture ScreenVault, BUKAN situs live. Isi situs live (top bar "Home, SignalBoard Two X, Products, Science, Blog", banner "Black Friday" dan "40% off on Ring AIR | 20% off on Ring PRO", tombol "Power Moves" dan "Get Yours", dropdown "Explore") TIDAK termasuk dalam replika ini.
- Angka adalah snapshot 22 Nov 2026: "SUN 6 JUL", "Cycle Day 7", "500 steps", "2 weeks" adalah nilai yang terlihat di capture pada tanggal observasi — catat sebagai snapshot, bukan data live.
- Hex dan nama font: ScreenVault tidak mempublikasikan keduanya — semua hex di §3 adalah perkiraan visual, nama font tidak dikarang.
- Foto/gambar berhak cipta: tidak ada foto yang perlu disalin di screen ini; ikon diganti glyph/siluet yang paling mirip dan dicatat sebagai perbedaan di laporan verifikasi.
