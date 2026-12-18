# SPESIFIKASI REPLIKA — NightRun Craft
# URL: https://nightruncraft.example
# JENIS SITUS: Lain-lain — satu halaman seni/interaktif/eksperimen (bukan landing page biasa)
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/design-prompts/godly-research-2026-11-22.md bagian "1. NightRun Craft"
#   (observasi live 22 Nov 2026, 14:44–15:01 WIB) dan
#   ~/workspace/replika-website/godly-fase-0-batch1-2026-11-22.md bagian "01. NightRun Craft"
#   (Fase 0, 22 Nov 2026). Tidak ada sumber lain yang dipakai.

---

## 1. IDENTITAS
- Nama situs: NightRun Craft
- URL: https://nightruncraft.example
- JENIS SITUS: Lain-lain — satu halaman seni/interaktif/eksperimen, BUKAN landing page biasa. Tanpa framing perusahaan, toko, blog, atau portfolio.
- Halaman NightRun Craft (galeri kurasi): https://nightruncraft.example (354.4K impressions, 10.4K outbound; Style: 3D, Interactive, Animation; Colour: Dark; Interaction: Transitions; React, Tailwind CSS, Radix UI, Cloudflare)
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: SATU HALAMAN. Tidak ada menu, footer, atau tautan halaman lain yang terlihat di homepage; hanya petunjuk "Keyboard Shortcuts" dan ikon keyboard/mouse kanan-bawah. Replikasi dulu: homepage tunggal ini.
- Tidak ada halaman lain yang teramati; tidak ada hierarki halaman.
- Tautan eksternal: tidak ada yang tercatat di catatan observasi.
- Tidak ada halaman di balik login/paywall. Tanpa login/paywall.
- Sifat konten: sebagian besar teks statis ("There's NightRun Craft") dengan interaksi keyboard/mouse; tanpa harga, feed, video, audio, peta, 3D, atau embed. Inggris saja; gelap (hitam) by design, tanpa toggle terang/gelap.
- CATATAN KONTRADIKSI SUMBER (lihat juga section 12): catatan Fase 0 menulis "tanpa … 3D, atau embed", sementara preview Godly/Recent mendeskripsikan pengalaman inti sebagai spinning 3D sphere dari tile poster film. Sphere itu TIDAK ter-render di sesi observasi live, jadi sifat 3D-nya tidak bisa diverifikasi live di sini — spesifikasi ini mencatat kedua pernyataan apa adanya dari sumbernya masing-masing.

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: hitam pekat ~#000000 (perkiraan) — full-screen pure-black.
- Teks utama: putih ~#FFFFFF (perkiraan) — headline dan tombol "Continue".
- Tombol "Continue": pill putih fully-rounded (latar putih, teks gelap — warna teks tombol tidak tercatat; jangan dikarang).
- Picker device/quality: pill abu-abu (grey pill) untuk pilihan terpilih (High-end) ~#3A3A3A–#555555 (perkiraan); warna pill pilihan tidak terpilih tidak tercatat.
- Tidak ada warna aksen lain yang tercatat di catatan observasi. Tidak ada kode hex yang dipublikasikan di halaman NightRun Craft maupun yang terlihat di live page.

## 4. TIPOGRAFI
- Headline entry screen: sans besar, BOLD ITALIC, rata tengah (centred).
- Tidak ada nama font yang dipublikasikan — jangan karang nama font; pakai sans bold italic yang mirip.
- Teks lain (picker, tombol, keyboard hints): sans; berat dan ukuran relatifnya tidak tercatat secara rinci di catatan observasi.
- Radius sudut: tombol "Continue" fully-rounded (pill); picker berupa grey pill; tiga tombol ikon kanan-atas berbentuk bundar (round).
- Bayangan: tidak tercatat di catatan observasi.

## 5. LAYOUT UMUM
- Full-screen, satu layar penuh, tanpa nav/header/footer konvensional.
- Entry screen: headline besar di tengah layar; di bawahnya device/quality picker; di bawahnya tombol "Continue".
- Tiga tombol ikon bundar kecil di kanan-atas.
- Petunjuk keyboard ("Keyboard Shortcuts" dan ikon keyboard/mouse) di kanan-bawah; setelah Continue, keyboard hints di kanan-bawah.
- Tidak ada container sempit, tidak ada garis pemisah, tidak ada jarak antar-section — situs ini bukan halaman panjang berscroll; ini satu layar pengalaman interaktif.

## 6. URUTAN SECTION PER HALAMAN
Satu halaman, dua keadaan (state) berurutan — BUKAN section berscroll:
1. Entry screen — headline + device/quality picker + tombol "Continue" + tiga tombol ikon kanan-atas + petunjuk "Keyboard Shortcuts" dan ikon keyboard/mouse kanan-bawah.
2. Pengalaman inti (setelah klik "Continue") — kutipan intro mengetik/beranimasi masuk + spinning 3D sphere dari tile poster film dengan poster tengah + keyboard hints kanan-bawah ("Tab — Switch layout", "A / D — Next / Previous").
- Tidak ada footer, tidak ada section tambahan.

## 7. PER SECTION
### 7.1 Entry screen
- Latar: full-screen hitam pekat.
- Headline besar bold italic sans, rata tengah: "There's NightRun Craft"
- Device/quality picker (teks persis, berurutan): "Potato" / "Mid-range" / "High-end" — "High-end" terpilih (grey pill).
- Tombol: pill putih fully-rounded bertuliskan "Continue".
- Kanan-atas: tiga tombol ikon bundar kecil — info, sound, help (urutan dan fungsi tiap ikon tidak tercatat lebih rinci; jangan dikarang).
- Kanan-bawah: petunjuk "Keyboard Shortcuts" dan ikon keyboard/mouse.
- TIDAK ADA: menu/nav, header, footer, logo, teks lain, form, harga.

### 7.2 Pengalaman inti (setelah Continue)
- Setelah Continue, kutipan intro singkat ("There's NightRun Craft") mengetik/beranimasi masuk (types/animates in). Teks kutipan intro persisnya adalah "There's NightRun Craft" — sama dengan headline entry screen.
- Keyboard hints kanan-bawah (teks persis):
  - "Tab — Switch layout"
  - "A / D — Next / Previous"
- Pengalaman inti menurut preview Godly — TIDAK ter-render di sesi observasi live walau sudah ditunggu ~10 detik dan diklik — catat jujur sebagai tidak ter-render, bukan tidak ada:
  - Spinning 3D sphere dari tile poster film.
  - Poster tengah: "A Fistful of Dollars (1964)" dengan tagline "In his own way he is perhaps, the most dangerous man who ever lived!", tag "Western" dan cincin rating melingkar 78%.
  - Live, sphere tetap hitam/kosong.
- Tidak ada teks lain yang tercatat untuk keadaan ini di catatan observasi.

### 7.3 Poster tengah (dari preview Godly; tidak ter-render live)
- Judul poster (verbatim): "A Fistful of Dollars (1964)"
- Tagline (verbatim): "In his own way he is perhaps, the most dangerous man who ever lived!"
- Tag (verbatim): "Western"
- Rating: cincin rating melingkar 78%.
- Gambar poster film aslinya berhak cipta — tidak disalin; replika memakai pengganti paling mirip (siluet/gradien) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Poster-poster lain di sphere TIDAK tercatat judulnya di catatan observasi — jangan dikarang.

## 8. KOMPONEN & INTERAKSI
- Device/quality picker: tiga pilihan "Potato" / "Mid-range" / "High-end"; "High-end" terpilih (grey pill). Efek pemilihan terhadap pengalaman (apakah mengubah kualitas sphere) tidak tercatat di catatan observasi — jangan dikarang.
- Tombol "Continue": memindahkan tampilan dari entry screen ke pengalaman inti (kutipan intro mengetik/beranimasi masuk).
- Kutipan intro: mengetik/beranimasi masuk (types/animates in), lalu menjadi teks yang bisa dibaca "There's NightRun Craft". Animasi ini transien — jangan dibekukan di tengah animasi sebagai teks final.
- Sphere poster: berputar (spinning) menurut preview Godly; tidak ter-render live, jadi kecepatan, arah, dan perilaku putarannya tidak terverifikasi.
- Keyboard: "Tab — Switch layout" (mengganti layout); "A / D — Next / Previous" (pindah ke poster berikutnya/sebelumnya). Layout-layout apa saja yang tersedia dan poster apa saja yang ada TIDAK tercatat — jangan dikarang.
- Tiga tombol ikon kanan-atas (info, sound, help): keberadaannya tercatat; fungsi/perilaku kliknya tidak tercatat — jangan dikarang (jangan tambah popup/modal).
- Ikon keyboard/mouse kanan-bawah: petunjuk "Keyboard Shortcuts"; isi panel/petunjuk lengkapnya tidak tercatat.
- State komponen: loading state tidak tercatat; empty/no-data, error, disabled, filter/sort/search, pagination — tidak ada di situs ini sejauh catatan observasi. Hover state tidak diverifikasi.
- Model interaksi: interaksi keyboard/mouse, bukan scroll panjang dan bukan klik carousel biasa. Jangan ubah menjadi carousel yang diklik atau halaman berscroll.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 8 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Kutipan intro mengetik/beranimasi masuk | klik "Continue" | Klaim lama (riset/preview Godly): setelah klik "Continue", kutipan "There's NightRun Craft" mengetik/beranimasi masuk lalu menjadi teks yang bisa dibaca; animasi transien, jangan dibekukan di tengah animasi | tidak tercatat | TIDAK terverifikasi di observasi — observasi live 23 Nov 2026 batch 18 membuka halaman langsung pada kutipan lengkap tanpa animasi ketik/fade-in yang teramati, dan transisi Continue tidak teramati di sesi itu (entry screen tidak tampil); perlu observasi ulang: apakah entry screen + Continue masih ada dan apakah kutipan mengetik masuk |
| 2 | Sphere poster 3D berputar | auto | Menurut preview Godly/Recent, sphere terbuat dari tile poster film dan berputar (spinning); live 22 Nov sphere tetap hitam/kosong walau sudah ditunggu ~10 detik dan diklik; live 23 Nov batch 18 juga tidak menemukan sphere, carousel, atau teks berputar — halaman hanya hitam polos dengan kutipan | tidak tercatat | TIDAK terverifikasi di observasi — klaim dari preview Godly/Recent; live tidak tampil di dua sesi (22 Nov dan 23 Nov batch 18); perlu observasi ulang: apakah sphere berputar, poster apa saja yang ada, dan bagaimana transisinya |
| 3 | Ganti layout (Tab) | tombol Tab | Hint "Tab — Switch layout" terlihat setelah Continue; layout apa saja yang diganti Tab dan bagaimana transisi gantinya tidak tercatat; Tab tidak ditekan di observasi batch 18 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: layout apa saja yang tersedia dan bagaimana transisi saat Tab ditekan |
| 4 | Pindah poster (A/D) | tombol A / D | Hint "A / D — Next / Previous" terlihat setelah Continue; perpindahan poster berikutnya/sebelumnya tidak teramati karena sphere tidak ter-render; tombol A/D tidak ditekan di observasi batch 18 (yang dites: "Navigate right" dan ArrowRight — lihat baris 12) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: apakah A/D benar-benar mengganti poster tengah dan bagaimana transisinya |
| 5 | Tombol ikon info / sound / help | klik | Tiga tombol ikon kecil kanan-atas tercatat keberadaannya; fungsi/perilaku klik masing-masing tidak tercatat; tidak dites di observasi batch 18 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: apa yang terjadi saat tiap ikon diklik |
| 6 | Efek picker Potato / Mid-range / High-end | klik | Picker tiga pilihan kualitas perangkat; "High-end" terpilih; efek pemilihan terhadap pengalaman (apakah mengubah kualitas sphere) tidak tercatat; picker tidak tampil di observasi batch 18 (entry screen tidak tampil) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: apa yang berubah saat pilihan picker diganti |
| 7 | Tanpa preloader / tanpa fade-in saat load | load halaman | Halaman langsung terbuka di halaman hitam polos dengan teks putih miring di tengah dan gambar keyboard/mouse statis kanan-bawah; tidak ada preloader, tidak ada fade-in | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 batch 18 |
| 8 | Halaman statis — tidak ada gerakan kontinu | auto | 0,00% piksel berubah per detik selama 5 detik (satu sampel 0,01%); tidak ada video, marquee, counter, carousel, atau teks berputar yang teramati | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 batch 18 |
| 9 | Scroll / drag tidak mengubah tampilan | scroll / drag | Halaman tidak bisa di-scroll; scroll dan drag di tengah tidak menghasilkan perubahan terlihat | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 batch 18 |
| 10 | Hover tanpa perubahan terlihat | hover | Tidak ada perubahan hover yang teramati (elemen yang di-hover tidak dirinci di laporan observasi) | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 batch 18 |
| 11 | Panel "Keyboard Shortcuts" muncul | klik "Toggle view mode" | Panel "Keyboard Shortcuts" (Esc, arrow keys, Enter, mouse) muncul seketika di kanan bawah | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 batch 18 |
| 12 | "Navigate right" / ArrowRight | klik / tombol ArrowRight | Tidak menghasilkan perubahan terlihat | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 batch 18 |
| 13 | Enter | tombol Enter | Tidak menghasilkan perubahan terlihat | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 batch 18 |
| 14 | Elipsis headline bertambah (2 titik → 3 titik "…") | belum diketahui — berwaktu sangat lambat ATAU per interaksi | Elipsis setelah headline terlihat dua titik setelah langkah drag/scroll dan tiga titik ("…") setelah Enter; HANYA perubahan ini yang teramati — apakah ini elipsis berwaktu yang sangat lambat atau pertambahan per interaksi TIDAK dapat dipastikan, dan tidak ada waktu yang tercatat; JANGAN klaim mekanismenya | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 batch 18 (hanya perubahannya yang teramati; pemicu dan waktunya BELUM TERAMATI — perlu observasi ulang: catat waktu antar-titik dan uji apakah tiap interaksi menambah satu titik) |
## 9. ALUR (jika ada)
- Alur tunggal yang tercatat: entry screen → pilih device/quality (opsional; "High-end" terpilih secara default) → klik "Continue" → kutipan intro mengetik/beranimasi masuk → pengalaman sphere poster dengan navigasi keyboard ("Tab — Switch layout", "A / D — Next / Previous").
- Tidak ada alur form/keranjang/checkout/pencarian. Tidak ada transaksi. Tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Ukuran layar observasi tidak tercatat di catatan observasi (tidak ada viewport yang dicatat untuk situs ini). Perilaku tablet/mobile BELUM TERVERIFIKASI — jangan ditebak, jangan diisi dengan asumsi.

## 11. YANG TIDAK ADA
- Tidak ada nav/header/footer konvensional; tidak ada menu; tidak ada logo yang tercatat.
- Tidak ada form apa pun; tidak ada tombol CTA selain "Continue"; tidak ada popup, modal, atau banner cookie yang tercatat.
- Tidak ada harga, feed, video, audio, peta, atau embed (menurut catatan Fase 0).
- Tidak ada pengalih bahasa (Inggris saja); tidak ada toggle terang/gelap (gelap by design).
- Tidak ada login/paywall; tidak ada newsletter, langganan, akun, keranjang, checkout.
- Tidak ada pagination, "load more", atau infinite scroll; tidak ada filter/sort/search.
- Tidak ada halaman lain.

## 12. YANG BELUM PASTI
- Sphere 3D TIDAK ter-render di sesi observasi live (tetap hitam/kosong walau sudah ditunggu ~10 detik dan diklik). Seluruh deskripsi sphere, poster tengah, tagline, tag "Western", dan rating 78% berasal dari preview Godly/Recent, BUKAN dari render live. Perlu observasi ulang live untuk memverifikasi: apakah sphere berputar, poster apa saja yang ada di sphere, layout apa saja yang diganti oleh Tab, dan tampilan persis poster tengah.
- Poster-poster lain di sphere selain "A Fistful of Dollars (1964)": judulnya tidak tercatat — jangan dikarang.
- Layout-layout yang diganti oleh "Tab — Switch layout": tidak tercatat — jangan dikarang.
- Fungsi klik ketiga tombol ikon kanan-atas (info, sound, help): tidak tercatat.
- Isi lengkap petunjuk "Keyboard Shortcuts": tidak tercatat selain dua baris hint setelah Continue.
- Efek pemilihan Potato / Mid-range / High-end terhadap pengalaman: tidak tercatat.
- Warna teks tombol "Continue", warna pill pilihan picker yang tidak terpilih, nama font, ukuran font persis, dan durasi animasi ketik: tidak tercatat.
- Perilaku tablet/mobile: belum terverifikasi.
- Kontradiksi sumber: catatan Fase 0 menulis konten "tanpa … 3D, atau embed", sementara preview Godly/Recent mendeskripsikan spinning 3D sphere sebagai pengalaman inti. Kemungkinan penjelasan: Fase 0 mencatat apa yang ter-render live (sphere tidak tampil, jadi tidak ada 3D yang terlihat), sementara preview mendeskripsikan pengalaman yang dimaksud. Spesifikasi ini tidak menyelesaikan kontradiksi itu — perlu verifikasi live ulang.
- Halaman di balik login/paywall: tidak ada.
- Konten dinamis: tidak ada konten dinamis yang tercatat (teks sebagian besar statis); angka NightRun Craft (354.4K impressions, 10.4K outbound) adalah angka galeri kurasi, bukan isi situs — jangan dipindah ke dalam replika sebagai isi situs.
- Foto/gambar berhak cipta: poster film tidak bisa disalin mentah — replika memakai pengganti paling mirip (siluet/gradien) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- KONFLIK observasi live 23 Nov 2026 batch 18 vs spesifikasi lama: (a) halaman langsung terbuka pada kutipan di halaman hitam polos dengan gambar keyboard/mouse statis kanan-bawah — entry screen dengan headline + picker + tombol "Continue" TIDAK tampil di sesi itu, dan transisi Continue tidak teramati; kemungkinan situs berubah sejak 22 Nov, atau sesi mendarat langsung di keadaan inti, atau entry screen hanya muncul dalam kondisi tertentu — perlu observasi ulang. (b) Kontrol "Toggle view mode" dan "Navigate right" teramati di sesi itu tetapi tidak ada di spesifikasi lama; "Toggle view mode" membuka panel "Keyboard Shortcuts" seketika di kanan bawah — ini bertentangan dengan §11 yang mencatat "tidak ada popup, modal". (c) Kutipan live tampil dibungkus tanda kutip ganda ('"There's NightRun Craft"'), sementara spesifikasi mencatatnya tanpa tanda kutip — perlu verifikasi apakah tanda kutip bagian dari teks. (d) Sphere 3D tetap tidak ter-render di sesi kedua ini (22 Nov dan 23 Nov), memperkuat statusnya sebagai tidak terverifikasi live. (e) Elipsis headline bertambah 2 → 3 titik selama sesi, tetapi pemicunya (berwaktu sangat lambat vs per interaksi) belum terpecahkan — lihat §8A baris 14.
