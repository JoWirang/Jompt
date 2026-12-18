# PROMPT FINAL — REPLIKA 1:1 NightRun Craft (nightruncraft.example)
# URL: https://nightruncraft.example
# JENIS SITUS: Lain-lain — satu halaman seni/interaktif/eksperimen
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL. Spesifikasi lengkap:
# replika-nothing-to-watch-port80-ch-spesifikasi.md. Laporan perbedaan:
# replika-nothing-to-watch-port80-ch-laporan-beda.md. Replika hasil build:
# nothing-to-watch-port80-ch/index.html.
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
NightRun Craft (https://nightruncraft.example) agar SAMA PERSIS 1:1 dengan
situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku —
tanpa menambah, mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. (Tidak ada typo yang tercatat untuk situs ini — bila
  menemukan typo di situs asli, tulis apa adanya.)
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "78%" jangan jadi "80%". "(1964)" jangan jadi "(1965)".
  "354.4K impressions, 10.4K outbound" adalah angka galeri kurasi NightRun Craft, BUKAN isi situs —
  jangan dimasukkan ke replika sebagai isi situs.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi.
- JANGAN UBAH MODEL INTERAKSI. Situs ini interaktif via keyboard/mouse, bukan halaman
  panjang berscroll dan bukan carousel yang diklik — jangan dibuat halaman berscroll,
  jangan dibuat carousel klik. "Tab — Switch layout" tetap ganti layout; "A / D" tetap
  Next / Previous.
- JANGAN UBAH ARSITEKTUR HALAMAN. Satu halaman pengalaman interaktif tetap satu halaman;
  jangan tambah halaman, jangan tambah footer.
- JANGAN PINDAH ELEMEN. Keyboard hints tetap kanan-bawah; tiga tombol ikon tetap
  kanan-atas; headline tetap di tengah entry screen.
- JANGAN UBAH BERAT FONT. Headline aslinya bold italic — jangan dibuat regular, jangan
  dibuat extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Kutipan intro mengetik/beranimasi masuk dan berakhir
  menjadi teks normal yang bisa dibaca "There's NightRun Craft".
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Poster film berhak cipta — gunakan mockup atau gambar generated dengan komposisi, mood warna, dan subjek umum serupa.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
NightRun Craft — https://nightruncraft.example — Lain-lain: satu halaman
seni/interaktif/eksperimen, BUKAN landing page biasa. Halaman NightRun Craft:
https://nightruncraft.example (354.4K impressions, 10.4K outbound;
Style: 3D, Interactive, Animation; Colour: Dark; Interaction: Transitions; React,
Tailwind CSS, Radix UI, Cloudflare).

## 2. PETA SITUS
SATU HALAMAN. Tidak ada menu, footer, atau tautan halaman lain yang terlihat; hanya
petunjuk "Keyboard Shortcuts" dan ikon keyboard/mouse kanan-bawah. Tanpa login/paywall.
Konten sebagian besar teks statis dengan interaksi keyboard/mouse; tanpa harga, feed,
video, audio, peta, 3D, atau embed (menurut catatan Fase 0 — lihat kontradiksi di
section 12). Inggris saja; gelap (hitam) by design, tanpa toggle terang/gelap.

## 3. PALET WARNA (perkiraan visual)
Latar full-screen hitam pekat ~#000000; teks putih ~#FFFFFF; tombol "Continue" pill
putih fully-rounded; pilihan picker terpilih (High-end) grey pill ~#3A3A3A–#555555.
Tidak ada warna aksen lain yang tercatat; tidak ada kode hex yang dipublikasikan.

## 4. TIPOGRAFI
Headline entry screen: sans besar, BOLD ITALIC, rata tengah. Tidak ada nama font yang
dipublikasikan — jangan karang nama font. Tombol "Continue" fully-rounded (pill);
picker berupa grey pill; tiga tombol ikon kanan-atas berbentuk bundar.

## 5. LAYOUT UMUM
Full-screen, satu layar penuh, tanpa nav/header/footer konvensional. Entry screen:
headline besar di tengah; di bawahnya device/quality picker; di bawahnya tombol
"Continue". Tiga tombol ikon bundar kecil kanan-atas. Petunjuk keyboard kanan-bawah.

## 6. URUTAN SECTION (satu halaman, dua keadaan berurutan — BUKAN section berscroll)
1. Entry screen — headline + picker + "Continue" + tiga tombol ikon kanan-atas +
   petunjuk "Keyboard Shortcuts" dan ikon keyboard/mouse kanan-bawah.
2. Pengalaman inti (setelah klik "Continue") — kutipan intro mengetik/beranimasi masuk
   + spinning 3D sphere dari tile poster film dengan poster tengah + keyboard hints
   kanan-bawah ("Tab — Switch layout", "A / D — Next / Previous").

## 7. PER SECTION (teks verbatim)
### Entry screen
Latar full-screen hitam pekat. Headline besar bold italic sans, rata tengah:
"There's NightRun Craft". Device/quality picker (berurutan): "Potato" /
"Mid-range" / "High-end" — "High-end" terpilih (grey pill). Tombol: pill putih
fully-rounded "Continue". Kanan-atas: tiga tombol ikon bundar kecil — info, sound,
help. Kanan-bawah: petunjuk "Keyboard Shortcuts" dan ikon keyboard/mouse. TIDAK ADA:
menu/nav, header, footer, logo, teks lain, form, harga.

### Pengalaman inti (setelah Continue)
Kutipan intro singkat ("There's NightRun Craft") mengetik/beranimasi masuk.
Keyboard hints kanan-bawah: "Tab — Switch layout" / "A / D — Next / Previous".
Pengalaman inti menurut preview Godly — TIDAK ter-render di sesi observasi live walau
sudah ditunggu ~10 detik dan diklik (catat jujur sebagai tidak ter-render, bukan tidak
ada): spinning 3D sphere dari tile poster film; poster tengah "A Fistful of Dollars
(1964)" dengan tagline "In his own way he is perhaps, the most dangerous man who ever
lived!", tag "Western" dan cincin rating melingkar 78%. Live, sphere tetap hitam/kosong.

### Poster tengah (dari preview Godly; tidak ter-render live)
Judul: "A Fistful of Dollars (1964)". Tagline: "In his own way he is perhaps, the
most dangerous man who ever lived!". Tag: "Western". Rating: cincin melingkar 78%.
Poster-poster lain di sphere TIDAK tercatat judulnya — jangan dikarang.

## 8. KOMPONEN & INTERAKSI
- Picker: "Potato" / "Mid-range" / "High-end"; "High-end" terpilih. Efek pemilihan
  terhadap pengalaman tidak tercatat — jangan dikarang.
- "Continue": entry screen → pengalaman inti (kutipan intro mengetik/beranimasi masuk).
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
- Keyboard: "Tab — Switch layout"; "A / D — Next / Previous". Layout apa saja dan
  poster apa saja TIDAK tercatat — jangan dikarang.
- Tiga tombol ikon kanan-atas (info, sound, help): keberadaannya tercatat; fungsi kliknya
  tidak tercatat — jangan dikarang (jangan tambah popup/modal).
- Ikon keyboard/mouse kanan-bawah: petunjuk "Keyboard Shortcuts"; isi lengkapnya tidak
  tercatat.
- State: loading state tidak tercatat; empty/no-data, error, disabled, filter/sort/search,
  pagination — tidak ada di situs ini sejauh catatan observasi. Hover tidak diverifikasi.

## 9. ALUR
Entry screen → pilih device/quality (opsional; "High-end" terpilih secara default) →
klik "Continue" → kutipan intro mengetik/beranimasi masuk → pengalaman sphere poster
dengan navigasi keyboard ("Tab — Switch layout", "A / D — Next / Previous"). Tidak ada
alur form/keranjang/checkout/pencarian; tidak ada transaksi.

## 10. RESPONSIF
Ukuran layar observasi tidak tercatat. Perilaku tablet/mobile BELUM TERVERIFIKASI —
jangan ditebak dari desktop.

## 11. YANG TIDAK ADA
Tidak ada nav/header/footer konvensional; tidak ada menu; tidak ada logo yang tercatat.
Tidak ada form; tidak ada tombol CTA selain "Continue"; tidak ada popup, modal, atau
banner cookie yang tercatat. Tidak ada harga, feed, video, audio, peta, atau embed
(menurut catatan Fase 0). Tidak ada pengalih bahasa (Inggris saja); tidak ada toggle
terang/gelap (gelap by design). Tidak ada login/paywall; tidak ada newsletter, langganan,
akun, keranjang, checkout. Tidak ada pagination, "load more", infinite scroll; tidak ada
filter/sort/search. Tidak ada halaman lain.

## 12. YANG BELUM PASTI
- Sphere 3D TIDAK ter-render di sesi observasi live (tetap hitam/kosong walau sudah
  ditunggu ~10 detik dan diklik). Seluruh deskripsi sphere, poster tengah, tagline, tag
  "Western", dan rating 78% berasal dari preview Godly/Recent, BUKAN dari render live.
  Perlu observasi ulang live: apakah sphere berputar, poster apa saja yang ada,
  layout apa saja yang diganti Tab, tampilan persis poster tengah.
- Poster-poster lain di sphere: judulnya tidak tercatat — jangan dikarang.
- Layout-layout yang diganti "Tab — Switch layout": tidak tercatat.
- Fungsi klik ketiga tombol ikon kanan-atas (info, sound, help): tidak tercatat.
- Isi lengkap petunjuk "Keyboard Shortcuts": tidak tercatat selain dua baris hint.
- Efek pemilihan Potato / Mid-range / High-end: tidak tercatat.
- Warna teks tombol "Continue", warna pill picker yang tidak terpilih, nama font, ukuran
  font persis, durasi animasi ketik: tidak tercatat.
- Perilaku tablet/mobile: belum terverifikasi.
- Kontradiksi sumber: catatan Fase 0 menulis konten "tanpa … 3D, atau embed", sementara
  preview Godly/Recent mendeskripsikan spinning 3D sphere sebagai pengalaman inti.
  Kemungkinan penjelasan: Fase 0 mencatat apa yang ter-render live (sphere tidak tampil,
  jadi tidak ada 3D yang terlihat). Spesifikasi ini tidak menyelesaikan kontradiksi itu —
  perlu verifikasi live ulang.
- Foto/gambar berhak cipta: poster film tidak bisa disalin mentah — pakai pengganti
  paling mirip dan catat sebagai perbedaan.
- KONFLIK observasi live 23 Nov 2026 batch 18 vs spesifikasi lama: (a) halaman langsung
  terbuka pada kutipan di halaman hitam polos dengan gambar keyboard/mouse statis
  kanan-bawah — entry screen dengan headline + picker + tombol "Continue" TIDAK tampil
  di sesi itu, dan transisi Continue tidak teramati; kemungkinan situs berubah sejak
  22 Nov, atau sesi mendarat langsung di keadaan inti, atau entry screen hanya muncul
  dalam kondisi tertentu — perlu observasi ulang. (b) Kontrol "Toggle view mode" dan
  "Navigate right" teramati di sesi itu tetapi tidak ada di spesifikasi lama; "Toggle
  view mode" membuka panel "Keyboard Shortcuts" seketika di kanan bawah — ini
  bertentangan dengan §11 yang mencatat "tidak ada popup, modal". (c) Kutipan live tampil
  dibungkus tanda kutip ganda ('"There's NightRun Craft"'), sementara spesifikasi
  mencatatnya tanpa tanda kutip — perlu verifikasi apakah tanda kutip bagian dari teks.
  (d) Sphere 3D tetap tidak ter-render di sesi kedua ini (22 Nov dan 23 Nov), memperkuat
  statusnya sebagai tidak terverifikasi live. (e) Elipsis headline bertambah 2 → 3 titik
  selama sesi, tetapi pemicunya (berwaktu sangat lambat vs per interaksi) belum
  terpecahkan — lihat §8A baris 14.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah" di luar spesifikasi.
- Satu halaman pengalaman interaktif sesuai urutan keadaan di atas (entry screen → pengalaman inti).
- Teknologi: HTML + CSS + JS (framework bebas). Satu file self-contained.
- Poster film berhak cipta: pakai pengganti paling mirip (siluet/gradien sesuai deskripsi), catat sebagai perbedaan di laporan verifikasi.
- Sphere yang tidak ter-render live: bangun representasi dari deskripsi preview Godly/Recent dan catat jujur sebagai representasi di laporan verifikasi — jangan klaim sebagai tiruan render live.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, dari entry screen sampai pengalaman inti.
Buat laporan perbedaan dengan format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas (Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah, tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi, tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-nothing-to-watch-port80-ch-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-nothing-to-watch-port80-ch-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-nothing-to-watch-port80-ch-final.md` — file ini.
4. Replika hasil build: `nothing-to-watch-port80-ch/index.html`.
