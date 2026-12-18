# SPESIFIKASI REPLIKA — GridRunner North
# ScreenVault: https://gridrunnernorth.example
# Live URL (situs brand, BUKAN yang ditiru): https://gridrunnernorth.example
# JENIS: SATU SCREEN aplikasi mobile — homepage pembayaran (BUKAN website)
# Tanggal observasi: 22 Nov 2026 (research Fase 1: 16:27–16:37 WIB; Fase 0: 19:31–19:42 WIB)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# ScreenVault tidak mempublikasikan hex atau nama font — tidak ada yang dikarang.
# Sumber: ~/workspace/design-prompts/mobbin-research-2-2026-11-22.md (§5)
# dan ~/workspace/replika-website/mobbin-fase-0-batch2-2026-11-22.md (§15).
# Angka adalah snapshot 22 Nov 2026.

---

## 1. IDENTITAS
- Nama: GridRunner North — mobile Home Page
- ScreenVault: https://gridrunnernorth.example
- Live URL situs brand: https://gridrunnernorth.example — situs live ini berbahasa Norwegia dan BUKAN yang ditiru; replika meniru capture ScreenVault, bukan situs live (lihat §12).
- JENIS: SATU SCREEN aplikasi mobile — homepage pembayaran. Ini BUKAN website: tidak ada header website, menu navigasi website, hero, atau footer website. Replikanya adalah SATU screen itu saja, layout PORTRAIT (lebar layar ponsel, tanpa frame ponsel).
- Judul ScreenVault: "GridRunner North"
- Deskripsi ScreenVault (verbatim): "Homepage displaying recent activities, split amount options, and a wish list section."
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: SATU SCREEN aplikasi, bukan website — tidak ada peta situs, tidak ada halaman lain, tidak ada hierarki halaman. Yang ditiru hanya screen "Home Page" ini.
- Tidak ada login/paywall yang terlihat di screen ini (screen ditangkap ScreenVault tanpa sign-in; cara mencapai screen ini dari dalam aplikasi — misalnya setelah login — tidak terverifikasi dari capture).
- Sifat konten: STATIS dalam capture (screenshot statis ScreenVault) — data yang tampil (aktivitas terakhir, jumlah) adalah snapshot saat capture, 22 Nov 2026. Tidak ada video, audio, peta, atau 3D di screen ini. Bahasa di screen: Inggris ("Now", "Latest", "Wish list", "Send", "Show QR", "Split an amount", "Add wish", "Wish lists", "Birthday", "owes you", "sorry wrong person", "Paid"), sementara situs live gridrunnernorth.example berbahasa Norwegia — perbedaan ini dicatat di §12. Tidak ada mode gelap/terang yang teramati di screen ini.

## 3. PALET WARNA (perkiraan visual — ScreenVault tidak mempublikasikan hex)
- Latar screen: putih ~#FFFFFF
- Teks utama: hitam ~#111111–#000000
- Teks sekunder: abu ~#8A8A8A (perkiraan) — dipakai pada "owes you", "sorry wrong person · Today", "Paid · Today"
- Lingkaran "RR": latar peach pucat ~#FDE9DC (perkiraan), huruf "RR" oranye ~#F26A1B (perkiraan)
- Lingkaran split: latar lavender-abu pucat ~#E9E7F2 (perkiraan), ikon split (bentuk Y) ungu gelap ~#4B2E83 (perkiraan)
- Bar aksi bawah: oranye ~#FF5B24 (perkiraan), teks/ikon putih di atasnya
- Ikon/teks ungu: ~#6A3FA0 (perkiraan) — dipakai pada "Add wish" dan "Wish lists" (ikon bintang dan ikon hadiah + labelnya)
- Kartu foto "Birthday": foto berwarna (foto berhak cipta — diganti stand-in, lihat §12)
- Pill jumlah "1 €": latar abu pucat ~#F0F0F0 (perkiraan), teks hitam
- Bar jumlah yang di-grey-out (di bawah "RR", section "Now"): abu ~#D9D9D9 (perkiraan)
- Logo "TOV": gambar logo dengan salib biru ~#2B5EA7 (perkiraan)

## 4. TIPOGRAFI
- Satu keluarga sans-serif bersih membulat (gaya sistem mobile) di seluruh screen; TIDAK ADA nama font yang dipublikasikan ScreenVault — jangan karang nama font.
- Heading section kecil, tebal, hitam: "Now", "Latest", "Wish list".
- "RR" dan "TOV" tebal (bold, teramati).
- Sub-teks kecil abu: "owes you", "sorry wrong person · Today", "Paid · Today".
- Label kecil ungu di bawah ikon wish list ("Add wish", "Wish lists") dan label putih kecil di bar oranye ("Send", "Show QR").
- Berat font: bold untuk heading section dan "RR"/"TOV"; regular untuk sub-teks — berat lain tidak ditebak.
- Radius sudut: besar/membulat — lingkaran penuh untuk avatar "RR" dan ikon split; bar bawah berbentuk pill bulat lebar; pill "1 €" membulat; kartu "Birthday" bersudut membulat.
- Bayangan: tidak ada bayangan yang tercatat di research; kartu "Latest" tampil sebagai kartu putih — pemisah antar baris berupa garis tipis (tidak dirinci ketebalannya di research, jangan dilebih-lebihkan).

## 5. LAYOUT UMUM
- SATU screen portrait, lebar layar ponsel (~390 px), tanpa frame ponsel.
- Latar putih penuh; konten disusun vertikal atas-ke-bawah dengan padding sisi; tidak ada container sempit terpisah — screen adalah satu kolom.
- Tidak ada header aplikasi (tidak ada logo GridRunner North, tidak ada menu, tidak ada tombol pencarian/pengaturan yang tercatat) — bagian paling atas adalah status bar "09:41".
- Bar aksi oranye berbentuk pill bulat lebar berada di BAWAH screen (di atas tepi bawah), berisi empat ikon sejajar.
- Jarak antar-section: section "Now", "Latest", dan "Wish list" bertumpuk vertikal dengan heading kecil masing-masing.

## 6. URUTAN SECTION PER HALAMAN (atas ke bawah — SATU screen)
1. Status bar: "09:41"
2. Section "Now": dua lingkaran besar sejajar — "RR" (peach) dan ikon split (lavender)
3. Section "Latest": kartu putih dua baris — "RR" lalu "TOV"
4. Section "Wish list": tiga tile sebaris — "Add wish", "Wish lists", kartu foto "Birthday" (terpotong di tepi kanan, carousel)
5. Bar aksi bawah: pill oranye lebar dengan empat ikon — "Send", (label tengah 1 belum terverifikasi), (label tengah 2 belum terverifikasi), "Show QR"

## 7. PER SECTION
### 7.1 Status bar
- Teks "09:41" (seperti tertulis di research §5). Ikon status sisi kanan (sinyal/Wi-Fi/baterai) TIDAK tercatat di research — tidak dibuat (lihat §12).
- Catatan: file Fase 0 menulis "9:41" (tanpa nol di depan); research §5 — yang dibaca dari capture ukuran penuh — menulis "09:41". Spesifikasi ini mengikuti research §5; perbedaan dicatat di §12.

### 7.2 Section "Now"
- Heading kecil tebal hitam: "Now".
- Dua lingkaran besar sejajar:
  - Kiri: lingkaran peach pucat dengan huruf "RR" oranye tebal di tengah; di bawahnya ada bar jumlah yang di-grey-out (jumlahnya TIDAK terbaca — di-grey-out di capture) dan teks kecil abu "owes you" di bawahnya.
  - Kanan: lingkaran lavender-abu pucat dengan ikon split (bentuk Y / panah split) ungu gelap di tengah; teks kecil di bawahnya: "Split an amount".
- Tidak ada teks, tombol, atau elemen lain di section ini.

### 7.3 Section "Latest"
- Heading kecil tebal hitam: "Latest".
- Satu kartu putih berisi DUA baris, masing-masing diakhiri chevron (>) di kanan:
  - Baris 1: avatar lingkaran kecil "RR", nama yang di-grey-out (TIDAK terbaca di capture), teks kecil abu "sorry wrong person · Today", chevron.
  - Baris 2: gambar logo "TOV" (logo berisi tulisan "TOV" dan salib biru), teks tebal "TOV", teks kecil abu "Paid · Today", pill abu-abu "1 €", chevron.
- Urutan baris: "RR" di atas, "TOV" di bawah — jangan dibalik.
- Tidak ada baris ketiga yang terlihat; tidak ada tombol "See all" atau sejenis yang tercatat.

### 7.4 Section "Wish list"
- Heading kecil tebal hitam: "Wish list".
- Tiga tile sebaris (carousel horizontal — tile ketiga terpotong di tepi kanan):
  - Tile 1: "Add wish" — ikon bintang ungu di atas, label ungu kecil "Add wish" di bawah.
  - Tile 2: "Wish lists" — ikon hadiah ungu di atas, label ungu kecil "Wish lists" di bawah.
  - Tile 3: kartu foto "Birthday" — kartu foto (foto berhak cipta, diganti stand-in) dengan label "Birthday"; kartu ini TERPOTONG di tepi kanan screen, menandakan carousel — ada kartu wish-list selanjutnya yang tidak terlihat.
- Tidak ada teks, harga, atau tombol lain di section ini.

### 7.5 Bar aksi bawah
- Satu bar pill bulat lebar berwarna oranye di bawah screen, berisi EMPAT ikon sejajar dengan label putih kecil di bawah masing-masing ikon:
  - Ikon 1: panah naik, label "Send".
  - Ikon 2: panah turun — LABELNYA BELUM TERVERIFIKASI (tertutup overlay putih tombol "See similar" milik ScreenVault; lihat §12). Jangan ditebak dari ikonnya saja.
  - Ikon 3: ikon scan-frame — LABELNYA BELUM TERVERIFIKASI (tertutup overlay yang sama; lihat §12). Jangan ditebak dari ikonnya saja.
  - Ikon 4: ikon grid QR, label "Show QR".
- Overlay "See similar" milik ScreenVault adalah UI ScreenVault, BUKAN bagian dari screen GridRunner North — jangan direplika.

## 8. KOMPONEN & INTERAKSI
- "Owes you" contact circle (lingkaran "RR" peach) — tampil statis di capture; perilaku saat diketuk tidak teramati.
- Split an amount (lingkaran lavender + ikon split) — tampil statis; perilaku saat diketuk tidak teramati.
- Latest activity list — dua baris dengan chevron di kanan (menandakan baris bisa diketuk); tujuan ketukan tidak teramati.
- Wish list tiles + kartu foto "Birthday" — carousel horizontal (tile ketiga terpotong di tepi kanan); arah/animasi carousel tidak teramati (capture statis).
- Orange bottom action bar — empat aksi (Send / dua label belum terverifikasi / Show QR); perilaku saat diketuk tidak teramati.
- Animasi: TIDAK ADA yang teramati — capture ScreenVault adalah screenshot statis; tidak ada motion, hover, atau transisi yang terverifikasi.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 0 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Teks scramble/glitch | load | Tidak ada teks scramble/glitch yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang homepage dan amati teks saat load |
| 2 | Count-up jumlah ("1 €", jumlah di bawah "RR") | load | Jumlah tampil sebagai teks statis; jumlah di bawah "RR" di-grey-out dan tidak terbaca | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka homepage dan amati apakah jumlah berhitung naik |
| 3 | Geser carousel wish list (kartu "Birthday") | drag | Kartu "Birthday" terpotong di tepi kanan sebagai tanda carousel; gerak geser tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: geser deretan wish list dan amati perpindahan kartu |
| 4 | Transisi ketuk baris "Latest" (chevron) | klik | Dua baris tampil dengan chevron di kanan; tujuan ketukan tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: ketuk baris dan amati layar detail + transisinya |
| 5 | Transisi ketuk bar aksi oranye (Send / Scan / Show QR) | klik | Bar oranye tampil statis dengan empat ikon; perilaku ketuk tidak teramati; dua label tengah belum terverifikasi (tertutup overlay "See similar" ScreenVault) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: ketuk tiap ikon bar bawah dan amati aksi + transisinya |
| 6 | Animasi hover | hover | Tidak ada animasi hover yang teramati (aplikasi mobile, sentuh) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tidak berlaku untuk hover di mobile; amati respons ketuk pada lingkaran/tile |

Batas observasi: sumbernya satu capture statis ScreenVault (22 Nov 2026) — tidak ada sesi live dari screen ini yang diamati, jadi tidak ada gerak yang bisa diklaim terverifikasi; jangan membangun animasi dari tabel ini.
- State komponen: loading state, empty state, error state, hover state, active/selected state, disabled state — semuanya TIDAK teramati di capture ini.
- Filter/sort/search, pagination, "load more", infinite scroll: tidak ada di screen ini.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di screen ini.
- Tidak ada alur langkah-demi-langkah yang teramati dari capture statis ini (tujuan ketukan tiap baris/ikon tidak tercatat di research maupun Fase 0).

## 10. RESPONSIF
- Screen ini HANYA teramati sebagai SATU capture portrait mobile (lebar layar ponsel). Tampilan desktop, tablet, dan ukuran layar lain TIDAK ADA dan BELUM TERVERIFIKASI — screen aplikasi mobile tidak punya versi desktop; jangan ditebak.
- Replika dibangun pada lebar layar ponsel portrait (~390 px), tanpa frame ponsel.

## 11. YANG TIDAK ADA
- Tidak ada header aplikasi (tidak ada logo GridRunner North, menu, tombol pencarian, tombol pengaturan, atau avatar profil di atas screen).
- Tidak ada tab bar bawah (navigasi bawah HANYA berupa bar aksi oranye — bukan tab bar Home/Search/dsb).
- Tidak ada form, kolom pencarian, keranjang, checkout, harga jual, atau tombol CTA selain empat aksi di bar oranye.
- Tidak ada popup, modal, atau banner persetujuan cookie.
- Tidak ada tombol "See similar" — itu overlay milik ScreenVault, bukan bagian screen GridRunner North.
- Tidak ada video player, audio, peta, penampil 3D, atau embed.
- Tidak ada pagination, "load more", infinite scroll, filter/sort/search di screen ini.
- Tidak ada baris ketiga di "Latest"; tidak ada tombol "See all" di section mana pun.

## 12. YANG BELUM PASTI
- DUA LABEL TENGAH di bar oranye bawah BELUM TERVERIFIKASI: tertutup overlay putih tombol "See similar" milik ScreenVault di capture. Ikonnya teramati (panah turun dan scan-frame), tapi labelnya JANGAN ditebak dari ikonnya saja. File Fase 0 §15 menyebut ikon kedua sebagai "request/download" dan ketiga sebagai "scan" — itu deskripsi ikon, bukan label terverifikasi; spesifikasi ini tidak menggunakannya sebagai label.
- Kartu foto "Birthday" dan kartu wish-list selanjutnya TERPOTONG di tepi kanan — isi kartu selanjutnya tidak diketahui; jangan dikarang.
- Jumlah di bawah "RR" (section "Now") dan satu nama di baris "RR" (section "Latest") di-grey-out di capture — nilainya tidak terbaca; jangan dikarang.
- Status bar: research §5 menulis "09:41", file Fase 0 §15 menulis "9:41" — selisih nol di depan ini belum dipastikan; spesifikasi mengikuti research §5.
- Ikon status sisi kanan status bar (sinyal/Wi-Fi/baterai) tidak tercatat di research — tidak dibuat di replika.
- Latar/tampilan tile "Add wish" dan "Wish lists" (warna latar tile) tidak dirinci di research — replika memakai tile putih polos dengan border abu tipis sebagai pendekatan netral.
- Perilaku saat diketuk (semua baris, lingkaran, tile, dan ikon bar bawah) tidak teramati dari capture statis.
- SITUS LIVE BERBEDA: gridrunnernorth.example yang dibuka saat research berbahasa Norwegia (strip gelap "Privat / Bedrift / Hjelp", header oranye dengan logo senyum GridRunner North putih, "Søk, Logg inn", tombol gelap "Bli kunde", nav "Tæpp med GridRunner North, GridRunner North for bedrifter, GridRunner North GO, GridRunner North Bill, GridRunner North i Spania, …", hero foto confetti, kartu putih "Hei, vi er GridRunner North 🧡" dengan tombol ungu "Tæpp med GridRunner North" dan "GridRunner North for bedrifter", berita bertanggal "25. november 2026", "18. november 2026"). Itu adalah situs marketing, BUKAN screen aplikasi yang ditangkap ScreenVault. Replika mengikuti capture ScreenVault, BUKAN situs live.
- Foto "Birthday" berhak cipta — tidak disalin mentah; replika memakai stand-in gradien dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Angka "1 €" adalah snapshot 22 Nov 2026 — bukan nilai live.
- Konten di balik login: isi aplikasi GridRunner North di balik login tidak bisa diverifikasi dari capture ScreenVault; screen ini hanya yang terlihat di capture.
