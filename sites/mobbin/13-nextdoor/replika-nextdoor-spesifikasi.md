# SPESIFIKASI REPLIKA — PulsePlay Prime
# ScreenVault: https://pulseplayprime.example
# Live: https://pulseplayprime.example
# JENIS: SATU SCREEN aplikasi mobile — home PulsePlay Prime (komunitas/sosial: PulsePlay Prime, posting, komentar, tombol aksi, notifikasi)
# Tanggal observasi: 22 Nov 2026 (research ScreenVault batch 2, 16:27–16:37 WIB; Fase 0 ScreenVault batch 2, 19:31–19:42 WIB)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet. ScreenVault tidak mempublikasikan hex/nama font.
# Sumber: ~/workspace/design-prompts/mobbin-research-2-2026-11-22.md (§1) + ~/workspace/replika-website/mobbin-fase-0-batch2-2026-11-22.md (§13)
# PENTING: Ini SATU screen aplikasi yang ditangkap di ScreenVault — BUKAN website. Replikanya adalah SATU screen itu.
# Angka adalah snapshot 22 Nov 2026.

---

## 1. IDENTITAS
- Nama: PulsePlay Prime
- ScreenVault: https://pulseplayprime.example
- Live URL: https://pulseplayprime.example
- JENIS SITUS: SATU SCREEN aplikasi mobile — home PulsePlay Prime (komunitas/sosial: PulsePlay Prime, posting, komentar, tombol aksi, notifikasi). Bukan website, bukan landing page, bukan toko, bukan blog, bukan dashboard.
- Deskripsi ScreenVault: "Home PulsePlay Prime displaying local news, sponsored content, and a bottom navigation bar."
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: SATU SCREEN. Bukan satu halaman panjang, bukan banyak halaman — satu tangkapan layar aplikasi mobile (home PulsePlay Prime). Tidak ada sitemap, tidak ada hierarki halaman, tidak ada halaman lain yang ditiru dalam tugas ini.
- Screen yang ditiru: Home PulsePlay Prime mobile (satu screen, portrait, lebar layar ponsel).
- Halaman di balik login/paywall: PulsePlay Prime asli di pulseplayprime.example TIDAK BISA diverifikasi tanpa sign-in — situs live hanya menampilkan gerbang sign-up (lihat §12). Replika meniru capture ScreenVault, BUKAN situs live.
- Sifat konten: DINAMIS (PulsePlay Prime: berita lokal, konten bersponsor, angka like/komentar) — nilai yang ditiru adalah snapshot 22 Nov 2026, bukan live. Tidak ada video, audio, peta, atau 3D di screen yang ditangkap. Bahasa: Inggris saja di screen ini. Tidak ada toggle gelap/terang yang teramati di screen ini.

## 3. PALET WARNA (perkiraan visual)
- Latar aplikasi: putih ~#FFFFFF (perkiraan)
- Kartu: bulat biru-abu pucat ~#E9EEF3–#EDF1F5 (perkiraan)
- Teks utama: navy gelap/hitam ~#1A2332–#111827 (perkiraan)
- Teks sekunder/meta: abu ~#6B7280 (perkiraan)
- Hijau terang ~#00B140 (perkiraan) — dipakai pada: logo PulsePlay Prime, cincin avatar, tombol Post
- Merah ~#CC0000 (perkiraan) — dipakai pada: logo "M" BayCourier dan bullseye Redmark; foto "LAYOFFS NOTICE" merah-putih
- Tab bar: pill putih mengambang ~#FFFFFF (perkiraan); tombol Post: lingkaran hijau ~#00B140 (perkiraan)
- Tidak ada hex/nama font yang dipublikasikan ScreenVault — jangan karang nilai stylesheet.

## 4. TIPOGRAFI
- Keluarga font: clean rounded sans-serif di seluruh screen. Tidak ada nama font yang dipublikasikan — jangan karang nama font; pakai rounded sans-serif sistem yang mirip.
- Heading "Today's local news": bold, besar.
- Headline post: bold, lebih kecil dari heading section.
- Teks meta dan isi: kecil, abu (meta) / navy gelap (isi).
- Label tab: small caps-style (huruf kecil bergaya kapital kecil).
- Berat font: bold untuk heading dan headline post; regular untuk isi dan meta — sesuai yang teramati; jangan dibuat extra-bold.
- Radius sudut: besar/membulat — kartu membulat, pill membulat, tab bar pill mengambang, tombol Post lingkaran.
- Bayangan: tab bar pill mengambang dan kartu punya bayangan lembut (teramati sebagai elemen mengambang di atas PulsePlay Prime).
- Garis pemisah: tidak ada garis pemisah keras yang teramati antar kartu — pemisah berupa jarak dan latar kartu pucat.

## 5. LAYOUT UMUM
- SATU screen portrait, lebar layar ponsel (tanpa frame ponsel). Layout vertikal atas-ke-bawah, satu kolom PulsePlay Prime.
- Latar putih; kartu-kartu PulsePlay Prime berwarna biru-abu pucat membulat dengan padding sisi.
- Tab bar: pill putih mengambang di bawah, di atas PulsePlay Prime (menutupi sebagian baris terakhir kartu Redmark).
- Tombol Post: lingkaran hijau terpisah di kanan tab bar.
- Carousel horizontal pada kartu pertama: kartu kedua terpotong di tepi kanan screen.
- Tidak ada container desktop, tidak ada lebar maksimum desktop — ini screen ponsel.

## 6. URUTAN SECTION PER SCREEN (atas ke bawah)
1. Status bar — "9:41"
2. Bar atas — avatar cincin hijau, "Lower Ashvale" + chevron, ikon bel + titik merah, ikon balon chat, avatar lingkaran abu-abu "A"
3. Baris heading — "Today's local news" + tombol pill putih "See more"
4. Kartu pertama — carousel horizontal (BayCourier; kartu kedua terpotong di tepi kanan)
5. Kartu kedua — Redmark (Sponsored)
6. Kartu gambar merah Redmark — terpotong ("Asto… / Redmark is / Now Op…")
7. Tab bar bawah mengambang — "Home" (aktif), "Search", "For Sale", "Faves" + tombol bulat hijau "Post" terpisah di kanannya

## 7. PER SECTION
### 7.1 Status bar
- Teks: "9:41" (kiri atas, seperti status bar mobile).
- Tidak ada elemen status bar lain yang dicatat verbatim di research (sinyal/baterai tidak dicatat) — jangan dikarang.

### 7.2 Bar atas
- Kiri: avatar dengan cincin hijau.
- Tengah-kiri: "Lower Ashvale" + chevron (pemilih lokasi).
- Kanan, berurutan: ikon bel + titik merah kecil (notifikasi), ikon balon chat, avatar lingkaran abu-abu "A".
- Tidak ada teks lain di bar atas. Tidak ada kolom pencarian di bar atas (lihat konflik §12).

### 7.3 Baris heading
- Kiri: "Today's local news" (bold, besar).
- Kanan: tombol pill putih "See more".
- Tidak ada teks lain di baris ini.

### 7.4 Kartu pertama — carousel horizontal (BayCourier)
- Kartu berwarna biru-abu pucat membulat. Ini carousel horizontal — kartu kedua terpotong di tepi kanan screen.
- Baris atas kartu: "BayCourier" + centang terverifikasi; di bawahnya "Local publisher · 17h".
- Headline (bold): "Biotech firm to lay off 150 people in Riverford, move manufacturing to Penmoor."
- Foto: foto kertas bertuliskan "LAYOFFS NOTICE" (merah-putih) + pill "baycourier.example".
- Di bawah foto: ikon sparkle + "How do you think the layoffs at Helixa will impact the job market here in Riverford?"
- Baris aksi (pill aksi): hati "2", komentar "1", panah share, menu tiga titik.
- Kartu kedua carousel: TERPOTONG — hanya tepi kiri + pill "w…" yang terlihat. Isinya tidak terbaca; jangan dikarang.

### 7.5 Kartu kedua — Redmark (Sponsored)
- Baris atas: bullseye merah Redmark, "Redmark", "Sponsored".
- Teks isi: "Hey neighbor, we're just around the corner."
- Teks isi lanjutan: "Get what you need & score major deals with every trip to Redmark. Come on over, save big now!" — baris terakhir sebagian tertutup tab bar.
- Headline kartu kedua TIDAK TERBACA (lihat §12) — jangan dikarang.

### 7.6 Kartu gambar merah Redmark (terpotong)
- Kartu gambar merah di bawah kartu Redmark, terpotong di bawah: teks yang terlihat "Asto… / Redmark is / Now Op…".
- Isi lengkapnya tidak terbaca; jangan dikarang.

### 7.7 Tab bar bawah + tombol Post
- Tab bar: pill putih mengambang, empat item: "Home" (ikon rumah, AKTIF), "Search", "For Sale" (ikon tas belanja), "Faves" (ikon hati).
- Terpisah di kanan tab bar: tombol bulat hijau "Post" dengan ikon pensil-kotak.
- Tab bar menutupi sebagian baris terakhir kartu Redmark (seperti di capture).

## 8. KOMPONEN & INTERAKSI
- Pemilih lokasi: "Lower Ashvale" + chevron (di bar atas).
- Bel notifikasi dengan titik merah (status dot).
- Avatar (cincin hijau di kiri, lingkaran abu-abu "A" di kanan).
- Heading section dengan tombol "See more".
- Kartu berita (BayCourier) + carousel horizontal (kartu kedua terpotong di tepi kanan).
- Kartu bersponsor (Redmark, label "Sponsored").
- Pill aksi like/komentar/share/more: hati "2", komentar "1", panah share, menu tiga titik.
- Prompt diskusi gaya AI: ikon sparkle + "How do you think the layoffs at Helixa will impact the job market here in Riverford?"
- Tab bar mengambang + floating action button "Post".
- Animasi/interaksi: TIDAK ADA yang teramati — capture ScreenVault statis; tidak ada motion, hover, atau transisi yang terverifikasi.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 0 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Teks scramble/glitch | load | Tidak ada teks scramble/glitch yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang PulsePlay Prime dan amati teks saat load |
| 2 | Count-up like "2" / komentar "1" | load | Angka like dan komentar tampil sebagai teks statis; tidak ada hitungan naik yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka PulsePlay Prime dan amati apakah angka like berhitung naik |
| 3 | Geser carousel kartu berita (horizontal) | drag | Kartu kedua terpotong di tepi kanan sebagai tanda carousel; gerak geser tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: geser carousel kartu berita dan amati perpindahannya |
| 4 | Animasi prompt diskusi (ikon sparkle) | load | Ikon sparkle + pertanyaan "How do you think the layoffs at Helixa will impact the job market here in Riverford?" tampil statis; tidak ada gerak yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati apakah prompt diskusi muncul dengan animasi |
| 5 | Transisi tab bar mengambang + tombol "Post" | klik | Tab "Home" aktif; perilaku pindah tab dan aksi tombol "Post" tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: ketuk tiap tab dan tombol "Post", amati perpindahan + transisinya |
| 6 | Animasi hover | hover | Tidak ada animasi hover yang teramati (aplikasi mobile, sentuh) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tidak berlaku untuk hover di mobile; amati respons ketuk pada kartu/pill aksi |

Batas observasi: sumbernya satu capture statis ScreenVault (22 Nov 2026) — tidak ada sesi live dari screen ini yang diamati, jadi tidak ada gerak yang bisa diklaim terverifikasi; jangan membangun animasi dari tabel ini.
- State komponen: aktif/terpilih teramati di tab "Home" (aktif). State kosong/loading/error/hover/nonaktif: tidak ada yang teramati di screen ini.
- Filter/sort/pencarian, pagination, "load more", infinite scroll: tidak ada yang teramati di screen ini (carousel horizontal adalah satu-satunya pola geser).
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di screen ini.
- Tidak ada alur yang teramati — screen ini adalah satu tampilan PulsePlay Prime statis. Tulis: tidak ada.

## 10. RESPONSIF
- Screen ini HANYA tersedia sebagai satu ukuran: capture mobile portrait (lebar layar ponsel).
- Tidak ada tampilan desktop, tablet, atau ukuran lain yang teramati — jangan ditebak, jangan dibuatkan layout lain.
- Replika dibangun pada lebar layar ponsel, portrait, tanpa frame ponsel.

## 11. YANG TIDAK ADA
- Tidak ada loader/preloader yang teramati di screen ini.
- Tidak ada header website, menu navigasi website, hero, atau footer website — ini screen aplikasi, bukan website.
- Tidak ada form, kolom pencarian (di screen yang terlihat), keranjang, checkout, harga jual, popup, modal, banner cookie, newsletter, atau tombol "back to top".
- Tidak ada video player, audio, peta, penampil 3D, atau embed.
- Tidak ada pengalih bahasa atau toggle gelap/terang yang teramati.
- Tidak ada halaman lain, tidak ada tautan eksternal yang terlihat di screen ini.

## 12. YANG BELUM PASTI
- Kartu carousel kanan terpotong — hanya tepi kiri + pill "w…" yang terlihat; isi kartu kedua tidak terbaca. Jangan dikarang.
- Copy kartu gambar Redmark sebagian tersembunyi di balik tab bar; teks lengkap "Asto… / Redmark is / Now Op…" tidak terbaca penuh. Jangan dikarang.
- Headline kartu kedua (Redmark) tidak terbaca. Jangan dikarang.
- KONFLIK CATATAN: research §1 mencatat ikon di bar atas sebagai "ikon balon chat", sedangkan Fase 0 §13 mencatat "pencarian" di posisi yang sama. Spesifikasi ini mengikuti research §1 (dibaca ukuran penuh dengan crop zoom) — ikon balon chat — dan konflik ini dicatat di sini untuk verifikasi ulang di capture ScreenVault.
- Situs live pulseplayprime.example hanya gerbang sign-up — "Discover your neighborhood", "Continue with Searchly" (ditampilkan nonaktif), "Continue with Orchard", "Use your email or mobile phone number to sign up", field email, field password, pill hijau "Continue", "Existing member? Log in" — PulsePlay Prime asli tidak bisa diverifikasi tanpa sign-in; replika meniru capture ScreenVault, BUKAN situs live.
- Angka like "2" dan komentar "1" serta "17h" adalah snapshot 22 Nov 2026 — bukan nilai live.
- Foto "LAYOFFS NOTICE" dan gambar merah Redmark berhak cipta — tidak disalin mentah; replika memakai stand-in (gradien/siluet) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Hex dan nama font: ScreenVault tidak mempublikasikan keduanya; semua hex di §3 adalah perkiraan visual, nama font tidak dikarang.
- Animasi/interaksi: tidak ada yang terverifikasi (capture statis).
- Elemen status bar selain "9:41" tidak dicatat verbatim — jangan dikarang.
