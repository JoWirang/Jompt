# SPESIFIKASI REPLIKA — SyncHarbor 59 (Web Chat Start / Home)
# ScreenVault: https://syncharbor59.example
# Live: https://syncharbor59.example
# JENIS: SATU SCREEN aplikasi web — chat start / home (bukan website marketing, bukan halaman panjang)
# Tanggal observasi: 22 Nov 2026 (capture ScreenVault; desktop)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# ScreenVault tidak mempublikasikan hex atau nama font — jangan karang nama font.
# Sumber: screenvault-research-2-2026-11-22.md §7 (Fase 1) + screenvault-fase-0-batch2-2026-11-22.md §12 (Fase 0).
# Snapshot angka/teks: 22 Nov 2026.

---

## 1. IDENTITAS
- Nama: SyncHarbor 59 — Web Chat Start (home)
- ScreenVault: https://syncharbor59.example
- Live: https://syncharbor59.example
- Deskripsi ScreenVault: "Chat interface displaying travel suggestions with a prominent input box and a navigation menu."
- JENIS: SATU SCREEN aplikasi web — chat start / home (AI travel planning). INI BUKAN WEBSITE: replikanya adalah SATU screen itu, bukan homepage marketing. Bukan toko, bukan blog, bukan dashboard SaaS.
- Judul ScreenVault: "SyncHarbor 59 Web Chat Start"
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: SATU SCREEN. Tidak ada peta situs multi-halaman — yang ditiru adalah satu screen chat start yang ditangkap di ScreenVault. Tidak ada halaman lain yang ditiru dalam pass ini.
- Screen ini adalah tampilan chat yang butuh login di situs live. Situs live syncharbor59.example yang bisa dibuka tanpa login adalah homepage marketing (bukan chat ini) — lihat §12. Replika meniru CAPTURE SCREENVAULT, BUKAN situs live.
- Tidak ada login/paywall yang ditiru di dalam screen ini; screen menampilkan keadaan sudah login (pengguna "Alex Smith" terlihat di sidebar).
- Sifat konten: STATIS dalam capture (screenshot diam). Satu-satunya elemen dinamis yang teramati dari sifatnya: rekomendasi berbasis lokasi ("For you in 📍 Harbor Square") — nilainya adalah snapshot 22 Nov 2026. Tidak ada video, audio, peta yang dirender, atau 3D di screen yang ditangkap (tombol toggle "Map" ada, tapi tidak ada peta yang dirender — lihat §7.3 dan §12). Bahasa: Inggris saja, tidak ada pengalih bahasa yang teramati. Mode gelap/terang: tidak ada toggle yang teramati; screen berlatar putih.

## 3. PALET WARNA (perkiraan visual)
- Latar halaman/screen: putih ~#FFFFFF (perkiraan)
- Teks utama: hitam ~#000000–#111111 (perkiraan)
- Logo: hitam "SyncHarbor 59." ~#000000 (perkiraan)
- Sidebar dan pill filter: abu-abu pucat ~#F5F5F5–#EFEFEF (perkiraan)
- Kartu promo mobile: hijau-mint pucat ~#D9F2E6–#CFF0DF (perkiraan)
- Kartu foto: warna-warni (foto asli: interior bar, museum, hotel biru Loftline, pantai, mobil biru dan flamingo, lengkung kuning)
- Teks metadata: abu kecil ~#888888 (perkiraan)
- Label putih di atas foto: putih ~#FFFFFF (perkiraan)
- Kartu "Create a trip" (Get started): biru ~#2E6BFF–#3B82F6 (perkiraan)

## 4. TIPOGRAFI
- Satu keluarga font: sans-serif.
  1. Heading: bold black sans-serif — dipakai untuk "Where to today, Alex?"
  2. Isi/nav: regular small sans-serif — dipakai untuk label nav, teks isi, dan metadata.
  3. Metadata: small grey sans-serif — dipakai untuk teks metadata kecil.
  4. Label di atas foto: small white sans-serif — dipakai untuk nama dan kategori di atas kartu foto.
- Tidak ada nama font yang dipublikasikan — jangan karang nama font; pakai sans-serif yang mirip.
- Berat font: heading bold (teramati); isi regular (teramati). Jangan ubah berat font.
- Radius sudut: pill (tombol "New chat", pill filter, pill mengambang "What can I ask SyncHarbor 59?") membulat penuh; kartu foto bersudut membulat; kotak input besar bersudut membulat. Nilai radius persis tidak terverifikasi dari capture — pakai perkiraan visual yang wajar.
- Bayangan: pill mengambang "What can I ask SyncHarbor 59?" tampak mengambang (bayangan halus, perkiraan); tidak ada bayangan keras yang teramati di elemen lain.
- Garis pemisah: tidak ada garis pemisah tebal yang teramati; pemisahan antar kolom mengandalkan ruang putih dan latar abu pucat sidebar.

## 5. LAYOUT UMUM
- Layout DESKTOP landscape: tiga kolom dalam satu screen penuh (viewport desktop).
  - Kolom kiri: sidebar ~200 px, latar abu-abu pucat.
  - Kolom tengah: area chat (bar atas + badan sapaan + kotak input di bawah).
  - Kolom kanan: kolom rekomendasi (kartu foto dan kartu "Get started").
- Tidak ada container sempit; screen mengisi viewport penuh.
- Tidak ada header halaman terpisah — bar atas tengah adalah bagian dari area chat.
- Tidak ada footer.
- Jarak antar-section: ruang putih antar blok; kartu-kartu di kolom kanan bertumpuk vertikal dengan jarak kecil.

## 6. URUTAN LAYOUT SCREEN (atas ke bawah, kiri ke kanan)
Screen ini SATU screen, bukan halaman panjang — urutan di bawah adalah layout screen, bukan urutan scroll:
1. Sidebar kiri (atas ke bawah): logo "✦ SyncHarbor 59." → nav (Chats, Explore, Saved, Trips, Updates, Inspiration, Create) → tombol pill abu-abu "New chat" → kartu hijau-mint "SyncHarbor 59 for mobile" → baris pengguna "AS / Alex Smith / @syncharbor59.example…" + menu "…"
2. Bar atas tengah (kiri ke kanan): "New chat" (kiri) → pill filter "Where / When / 2 travelers / Budget" (tengah) → "Invite" dan "Create a trip" (ikon koper) di kanan
3. Badan tengah: "Where to today, Alex?" → avatar sparkle + "Hey there, I'm here to assist you in planning your experience. Ask me anything travel related."
4. Bawah tengah: pill mengambang "What can I ask SyncHarbor 59?" di atas kotak input besar "Ask anything…"
5. Kolom kanan (atas ke bawah): "For you in 📍 Harbor Square [Map]" + "Explore" di kanan → tiga kartu foto (Maison Corvel, Tinyvault Museum, Loftline Harborside Downtown – …) → "Get started" (Take our travel quiz / Create a trip / Creator tools) → "Get inspired" + "See all" → kartu foto terpotong di bawah

## 7. PER BAGIAN
### 7.1 Sidebar kiri (~200 px, latar abu-abu pucat)
- Logo di atas: "✦ SyncHarbor 59." — simbol sparkle/bintang empat "✦" diikuti "SyncHarbor 59." hitam, huruf kecil, dengan titik di akhir.
- Nav, berurutan dari atas: "Chats" (dengan badge "1"), "Explore", "Saved", "Trips", "Updates", "Inspiration", "Create".
  - Badge "1" pada "Chats" — angka "1" (snapshot 22 Nov 2026).
  - Item nav yang aktif/terpilih tidak terverifikasi dari capture — jangan dikarang; tampilkan nav apa adanya.
- Tombol pill abu-abu: "New chat".
- Kartu hijau-mint (promo mobile): teks "SyncHarbor 59 for mobile — Personalized recs, real-time answers and location smarts. Learn more" + gambar ponsel. Teks verbatim: "SyncHarbor 59 for mobile", "Personalized recs, real-time answers and location smarts.", "Learn more".
- Baris pengguna di bawah: avatar lingkaran "AS" / nama "Alex Smith" / handle "@syncharbor59.example…" (terpotong di capture, dengan elipsis "…") + menu "…" di kanan.
- TIDAK ADA di sidebar: kolom pencarian, tombol logout, tautan pengaturan, atau elemen lain — jangan ditambah.

### 7.2 Bar atas tengah
- Kiri: "New chat".
- Tengah: pill filter, berurutan: "Where" / "When" / "2 travelers" / "Budget".
  - "2 travelers" — angka "2" adalah snapshot 22 Nov 2026; jangan diubah.
- Kanan: "Invite" dan "Create a trip" (dengan ikon koper/suitcase).
- Tidak ada elemen lain di bar atas: tidak ada kolom pencarian, tidak ada avatar pengguna, tidak ada ikon notifikasi.

### 7.3 Badan tengah (sapaan chat)
- Heading, bold hitam: "Where to today, Alex?"
- Di bawah heading: avatar sparkle (ikon sparkle/bintang) + teks sapaan verbatim: "Hey there, I'm here to assist you in planning your experience. Ask me anything travel related."
- Di bawah tengah: pill mengambang "What can I ask SyncHarbor 59?" di atas kotak input besar.
- Kotak input besar: placeholder/teks awal "Ask anything…" (sebagian tertutup tombol "See similar" ScreenVault — lihat §12).
- TIDAK ADA di badan tengah: riwayat pesan/chat sebelumnya, tombol kirim yang terverifikasi, atau kartu balasan AI — jangan ditambah.

### 7.4 Kolom kanan — "For you in 📍 Harbor Square"
- Baris judul: "For you in 📍 Harbor Square" dengan toggle "[Map]" (tombol "Map") dan "Explore" di kanan.
  - PENTING: tombol toggle "Map" ADA tapi TIDAK ADA peta yang dirender di screen yang ditangkap. Replika meniru tombol "Map" itu tanpa peta; dicatat di laporan beda.
- Tiga kartu foto, berurutan dari atas:
  1. "Maison Corvel" / "French" (foto: interior bar)
  2. "Tinyvault Museum" / "Attraction" (foto: museum)
  3. "Loftline Harborside Downtown – …" / "Hotel" (judul terpotong dengan "– …"; foto: hotel biru Loftline)
  - Pola kartu: foto dengan label putih di atasnya — nama tempat di atas, kategori di bawahnya.
- TIDAK ADA di blok ini: harga, rating, jarak, atau tombol lain — jangan ditambah.

### 7.5 Kolom kanan — "Get started"
- Judul: "Get started"
- Tiga kartu, berurutan:
  1. "Take our travel quiz" (ilustrasi pantai)
  2. "Create a trip" (biru, mobil dan flamingo)
  3. "Creator tools" (lengkung kuning)
- Tidak ada teks isi lain yang terverifikasi pada kartu-kartu ini — jangan ditambah.

### 7.6 Kolom kanan — "Get inspired"
- Judul: "Get inspired" + "See all" di kanan.
- Kartu foto di bawahnya: foto-foto lengkung (arches), jembatan (bridge), dan teras atap (rooftop terrace) — TERPOTONG di bawah (lihat §12). Judul/nama kartu-kartu ini tidak terbaca — JANGAN dikarang.

## 8. KOMPONEN & INTERAKSI
- Navigasi sidebar: daftar nav statis dalam capture; perilaku klik tidak teramati (static screenshot) — replika tidak menambah perilaku klik apa pun di luar tautan/tombol yang tampil.
- Badge "1" pada "Chats": statis dalam capture.
- Pill filter "Where / When / 2 travelers / Budget": tampil sebagai pill; perilaku filter (apakah mengkliknya mengubah isi) TIDAK teramati — jangan dikarang; replika menampilkannya sebagai pill statis.
- Toggle "Map": tombol tampil; TIDAK ADA peta yang dirender saat toggle itu ada — replika meniru tombol tanpa peta. Perilaku klik toggle tidak teramati.
- Tombol "New chat" (sidebar dan bar atas), "Invite", "Create a trip": tampil sebagai tombol; alur setelah klik tidak teramati.
- Pill mengambang "What can I ask SyncHarbor 59?": tampil di atas kotak input; perilaku klik tidak teramati.
- Kotak input "Ask anything…": tampil sebagai kotak input besar; perilaku ketik/kirim tidak teramati; tombol kirim tidak terverifikasi (bagian bawah kotak input terpotong/tertutup — lihat §12).
- Kartu foto (Maison Corvel, Tinyvault Museum, Loftline, Get started, Get inspired): tampil sebagai kartu; perilaku klik tidak teramati.
- Animasi: TIDAK ADA yang teramati — static screenshot. Jangan tambah animasi.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 0 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Teks scramble/glitch | load | Tidak ada teks scramble/glitch yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang chat dan amati teks saat load |
| 2 | Count-up angka | load | Tidak ada angka berhitung yang teramati (badge "1" pada "Chats" dan "2 travelers" tampil statis) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka chat dan amati apakah ada angka yang berhitung naik |
| 3 | Video latar (situs live syncharbor59.example) | load | Di situs live, area video latar tampil kosong/putih di screenshot sehingga konten bergeraknya tidak terverifikasi; kontrol "Pause background video" tercatat — ini konteks live, bukan isi screen chat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat syncharbor59.example dan amati apakah video latar benar terputar |
| 4 | Efek ketik balasan AI ("Hey there, I'm here to assist you…") | load | Sapaan tampil lengkap sebagai teks statis; tidak ada efek ketik huruf-per-huruf yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: kirim pertanyaan di chat dan amati apakah jawaban muncul dengan efek ketik |
| 5 | Transisi toggle "Map" (peta muncul) | klik | Tombol "Map" tampil; tidak ada peta yang dirender saat toggle itu ada; perilaku klik tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik toggle "Map" dan amati apakah peta muncul + transisinya |
| 6 | Animasi hover | hover | Hover state tidak terverifikasi di screen ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: arahkan kursor ke kartu rekomendasi/pill dan amati perubahan hover |

Batas observasi: sumbernya satu capture statis ScreenVault (22 Nov 2026) — tidak ada sesi live dari screen ini yang diamati, jadi tidak ada gerak yang bisa diklaim terverifikasi; jangan membangun animasi dari tabel ini.
- State komponen: loading state tidak teramati; empty/no-data state tidak teramati; error state tidak teramati; hover state tidak terverifikasi; active/selected state nav tidak terverifikasi; disabled state tidak ada yang teramati. Filter/sort/search: pill filter ada (§7.2) tapi perilakunya tidak teramati. Pagination/load more/infinite scroll: tidak ada yang teramati.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian yang teramati di screen ini.
- Tidak ada alur yang bisa dicatat langkah demi langkah dari capture statis ini — tulis: tidak ada.
- Satu-satunya alur yang tersirat dari elemen yang tampil (tidak terverifikasi perilakunya): pengguna mengetik di kotak input "Ask anything…" untuk memulai chat. Langkah setelah mengetik tidak teramati dan tidak dicatat sebagai alur.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (capture ScreenVault, landscape). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Replika dibangun sebagai layout DESKTOP landscape (satu screen, tiga kolom). Tidak ada fallback responsif yang diobservasi; perilaku di viewport kecil tidak diverifikasi dan tidak dikarang.

## 11. YANG TIDAK ADA
- Tidak ada peta yang dirender (meski tombol "Map" ada).
- Tidak ada riwayat pesan/chat sebelumnya di badan tengah.
- Tidak ada tombol kirim yang terverifikasi di kotak input.
- Tidak ada harga, rating, atau jarak pada kartu rekomendasi.
- Tidak ada kolom pencarian di sidebar atau bar atas.
- Tidak ada avatar pengguna, ikon notifikasi, atau tombol logout yang terverifikasi.
- Tidak ada form, keranjang, checkout, popup, modal, banner cookie, newsletter, pagination, "load more", atau infinite scroll di screen ini.
- Tidak ada video, audio, peta, atau 3D yang dirender di screen yang ditangkap.
- Tidak ada footer.
- Tidak ada tombol "back to top", pengalih bahasa, atau toggle gelap/terang yang teramati.

## 12. YANG BELUM PASTI
- Bagian bawah kotak input "Ask anything…" terpotong/tertutup (sebagian tertutup tombol "See similar" ScreenVault) — isi dan kontrol di bawahnya (misal tombol kirim) TIDAK TERVERIFIKASI; jangan dikarang.
- Kartu "Get inspired" terpotong di bawah — judul/nama kartu-kartu itu (foto arches, bridge, rooftop terrace) tidak terbaca; JANGAN dikarang.
- Judul kartu ketiga "Loftline Harborside Downtown – …" terpotong — akhir judul tidak terbaca; tulis persis seperti terpotong ("Loftline Harborside Downtown – …").
- Handle pengguna "@syncharbor59.example…" terpotong — akhir handle tidak terbaca; tulis persis seperti terpotong.
- Gambar detail ScreenVault awalnya termuat sebagai area abu-abu kosong dan baru muncul saat dibaca ulang — tidak ada dampak pada isi; dicatat sebagai catatan metode.
- Situs live syncharbor59.example adalah homepage marketing (bukan chat yang butuh login) — replika meniru capture ScreenVault, BUKAN situs live. Yang teramati di situs live (bukan bagian replika): top nav "SyncHarbor 59" dengan "Log in", "Sign up free", "Get the app" dan "Pricing, About Us, Contact Us, FAQs, Blog, Press, Help Center", headline hitam besar "Travel that gets you." dan "Ask SyncHarbor 59 anything", kontrol "Pause background video", dan cookie banner ("Accept All Cookies", "Cookie Settings"). Area video latar tampil kosong/putih di screenshot sehingga isinya tidak terverifikasi. Screen chat itu sendiri butuh sign-in dan tidak dibuka.
- Item nav sidebar yang aktif/terpilih tidak terverifikasi dari capture.
- Perilaku klik semua tombol/pill/kartu tidak teramati (static screenshot).
- Hex warna dan nama font: ScreenVault tidak mempublikasikan hex/nama font — semua hex di §3 adalah perkiraan visual, dan nama font tidak dikarang.
- Foto berhak cipta: semua foto (interior bar, museum, hotel Loftline, pantai, mobil dan flamingo, lengkung kuning, arches, bridge, rooftop terrace) dan gambar ponsel di kartu mobile tidak bisa disalin mentah — replika memakai stand-in (gradien/siluet) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Angka adalah snapshot 22 Nov 2026: badge "1" pada "Chats", "2 travelers".
- Layout tablet/mobile belum terverifikasi.
