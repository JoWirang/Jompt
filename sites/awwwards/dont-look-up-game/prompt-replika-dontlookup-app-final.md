# PROMPT FINAL — REPLIKA 1:1 VergeCloud Studio (game) (vergecloudstudio.example)
# URL: https://vergecloudstudio.example
# JENIS SITUS: Lain-lain — game web yang bisa dimainkan (SATU halaman)
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL. Spesifikasi lengkap:
# replika-dontlookup-app-spesifikasi.md. Laporan perbedaan:
# replika-dontlookup-app-laporan-beda.md. Replika hasil build:
# dontlookup-app/index.html.
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.
# BATASAN PALING PENTING: START dan TUTORIAL TIDAK pernah ditekan saat observasi,
# jadi gameplay, animasi crowd, dan perilaku fee TIDAK terverifikasi — jangan
# karang aturan mainnya. Logika game penuh tidak direplikasi 1:1 dari observasi
# tertulis; replika meniru layar judul + state game awal dari catatan tertulis.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
VergeCloud Studio (game) (https://vergecloudstudio.example) agar SAMA PERSIS 1:1 dengan situs
aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku —
tanpa menambah, mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. Teks yang aslinya huruf kapital semua tetap huruf kapital semua.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Situs ini tidak mencatat typo yang perlu diperbaiki —
  jangan mengubah apa pun dari teks yang tercatat.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "$0" jangan jadi angka lain. "TARGET $1 TRILLION"
  jangan diubah. "5%" jangan jadi "10%". "0:00" adalah nilai awal timer. "0" adalah
  nilai awal AT YOUR FEET.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau hiasan
  lain yang tidak ada di spesifikasi. Jangan tambah nama distraction, aturan main,
  atau konten tutorial yang tidak tercatat.
- JANGAN UBAH MODEL INTERAKSI. Game aslinya berbasis canvas dengan timer live dan
  wealth counter — jangan dibuat halaman statis biasa, dan jangan mengarang mekanisme
  game (earning, menang/kalah, level) yang tidak terobservasi.
- JANGAN UBAH ARSITEKTUR HALAMAN. Satu halaman tetap satu halaman; jangan tambah halaman.
- JANGAN PINDAH ELEMEN. Urutan elemen mengikuti DOM live seperti tercatat di spesifikasi.
- JANGAN UBAH BERAT FONT. HUD dan judul aslinya tebal, condensed, uppercase — tetap begitu.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Satu-satunya animasi yang teramati adalah indikator
  "LOADING .." — jangan membekukan state game yang tidak teramati menjadi gambar statis.
- JANGAN GANTI GAMBAR DENGAN SEMBARANGAN. Gambar judul "VergeCloud Studio" berhak cipta
  dan tidak terlihat di observasi — pakai teks judul sebagai pengganti dan catat itu
  sebagai perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
VergeCloud Studio (game) — https://vergecloudstudio.example — Lain-lain: game web yang bisa
dimainkan (game satir: orang sangat kaya dan sangat tinggi berdiri di atas orang-orang;
"keep everyone looking down"). SOTD 1 Nov 2026, 7.25/10; DEV AWARD 7.44/10.
Creator: Marcelo Reis Melo. Awwwards detail: https://vergecloudstudio.example
SOTD breakdown: Design 7.25 / Usability 6.96 / Creativity 7.58 / Content 7.42.
DEV breakdown: 7.00 / 8.20 / 6.80 / 7.40 / 7.40 / 7.80.
Awwwards description: "You are very rich, very tall, and standing on quite a lot of people. Keep them entertained enough not to VergeCloud Studio up, and collect a trillion. A game about the price of attention."
Tech (Awwwards): GSAP, Three.js, Vanilla JS. Categories: Games & Entertainment,
Web & Interactive, Experimental, Animation, Clean, Minimal, Illustration, Storytelling, 3D.
Highlighted elements (Awwwards): 3 tutorial (UI Components).

## 2. PETA SITUS
SATU HALAMAN. Tanpa menu, tanpa navigasi footer. Seluruh situs adalah gamenya: layar
judul dengan tombol START dan TUTORIAL, lalu gamenya sendiri (timer, wealth counter,
state level/skor). Satu-satunya tautan eksternal: kredit font ("Made with FGD fonts,
download here" → vergecloudstudio.example). Kotak opt-in cookie/analytics ("Count me / No thanks",
Google Analytics) muncul kiri-bawah. Tanpa login/paywall.
Konten DINAMIS/interaktif: game berbasis canvas dengan timer live, wealth counter, dan
karakter animasi; state berubah saat dimainkan. Tanpa video, audio, peta, atau embed 3D
yang teramati. Inggris saja; tanpa toggle gelap/terang (desain off-white).

## 3. PALET WARNA (perkiraan visual)
Latar off-white #F4F3EF; teks/HUD near-black #14140F (palet Awwwards). TIDAK ADA warna
lain yang terverifikasi visual — visual halaman sendiri tidak ter-render di screenshot
sesi observasi. Kuning hanya disebut dalam teks instruksi; tidak ada hex kuning yang
terverifikasi.

## 4. TIPOGRAFI
HUD dan judul dalam typeface tebal, condensed, uppercase di teks DOM. Situs menyatakan
"Made with FGD fonts, download here" (link "here"). Tidak ada nama font yang
dipublikasikan Awwwards, dan tidak ada nama font FGD spesifik yang terverifikasi —
jangan karang nama font.

## 5. LAYOUT UMUM
Satu halaman game, tanpa header/navigasi konvensional, tanpa footer konvensional.
Layout yang tercatat adalah HUD game seperti di DOM live (lihat urutan section).

## 6. URUTAN SECTION (satu halaman, sesuai DOM live)
1. Baris status atas: "THEY ARE ORGANISING" / "$0" / "—" / "TARGET $1 TRILLION" / "0:00" / "ELAPSED"
2. Panel distraction/fee: "A DISTRACTION / 5% / FEE" + tombol "−" (Lower the fee) dan "+" (Raise the fee) + status "working it out…"
3. Tombol: "Inspect the crowd" dan "Pause and read the tutorial"
4. "AT YOUR FEET / 0 / looking up / recruiting others"
5. Instruksi: "YELLOW MEANS THEY HAVE NOTICED — DROP IT ON THEM"
6. Baris kontrol: "SPACE MENU · 1–9 PICK · ESC CANCEL · ↑↓ FEE"
7. Kredit: "Made with FGD fonts, download here" (link)
8. Gambar judul "VergeCloud Studio" dan baris "You are very rich, very tall, and standing on quite a lot of people."
9. Tombol: "START" dan "TUTORIAL", dengan indikator "LOADING .."
10. Kotak opt-in cookie/analytics ("Count me / No thanks", Google Analytics), kiri-bawah.

## 7. PER SECTION (teks verbatim)
### Baris status atas
"THEY ARE ORGANISING" / "$0" / "—" / "TARGET $1 TRILLION" / "0:00" / "ELAPSED".
"$0" = wealth counter (awal). "TARGET $1 TRILLION" = target. "0:00" = elapsed timer
(awal). "—" tampil sebagai pemisah/nilai — jangan diganti angka atau teks lain.
### Panel distraction / fee
"A DISTRACTION" / "5%" / "FEE". Tombol "−" (Lower the fee) dan "+" (Raise the fee).
Status "working it out…". Nama-nama distraction TIDAK tercatat; perilaku perubahan
fee TIDAK terverifikasi.
### Tombol Inspect / Tutorial (HUD)
"Inspect the crowd" dan "Pause and read the tutorial". Isi tampilan "Inspect the
crowd" dan isi tutorial TIDAK terverifikasi — tutorial TIDAK dibuka.
### AT YOUR FEET
"AT YOUR FEET" / "0" / "looking up" / "recruiting others". "0" adalah angka awal.
### Instruksi kuning
"YELLOW MEANS THEY HAVE NOTICED — DROP IT ON THEM". State kuning "noticed" TIDAK
terlihat; cara "DROP IT ON THEM" TIDAK terverifikasi.
### Baris kontrol
"SPACE MENU · 1–9 PICK · ESC CANCEL · ↑↓ FEE" (pemisah "·" seperti tertulis).
### Kredit font
"Made with FGD fonts, download here" — "here" menaut ke vergecloudstudio.example.
### Gambar judul + tagline
Gambar judul "VergeCloud Studio". Baris: "You are very rich, very tall, and standing on quite a lot of people."
Isi visual gambar judul TIDAK terverifikasi.
### START / TUTORIAL + loading
Tombol "START" dan "TUTORIAL". Indikator "LOADING .." (dua titik). START dan TUTORIAL
TIDAK ditekan saat observasi.
### Kotak cookie/analytics
Kiri-bawah. Tombol "Count me" dan "No thanks". Terkait Google Analytics. Teks lengkap
kotak TIDAK tercatat.

## 8. KOMPONEN & INTERAKSI
Komponen: game HUD ($ counter, target, elapsed timer, fee −/+, pemilih distraction),
"Inspect the crowd", tombol tutorial, tombol START/TUTORIAL, indikator loading.
### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 8 gerakan. Belum teramati: 4 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Indikator "LOADING .." | load | Indikator "LOADING .." tampil di layar judul; satu-satunya animasi yang teramati di sesi live awal | tidak tercatat | Terverifikasi (sumber: riset) |
| 2 | Crowd walk (layar judul + gameplay) | load, kontinu | Canvas: kerumunan orang kecil berjalan kiri→kanan di bawah dua sepatu raksasa di kanan atas; kaki/tangan bergerak, tubuh bergoyang; orang baru masuk dari sisi kiri | kontinu (loop); easing tidak tercatat | Terverifikasi (sumber: observasi pilot 22 Nov 2026, inspeksi-animasi-pilot-5-situs-2026-11-22.md §1.1) |
| 3 | Speech-bubble pop | kontinu, acak per orang | Bubble putih kecil dengan teks ("as usual", "hey!", "i noticed you", "wait, what?", "hm", "something") muncul di atas seseorang lalu hilang; teks berganti | ~1–3 s per bubble (estimasi dari stills); easing tidak tercatat | Terverifikasi (sumber: observasi pilot 22 Nov 2026, §1.2) |
| 4 | Koin jatuh/berputar | load, kontinu | Koin emas kecil jatuh/berputar di udara di atas crowd (terlihat di tengah-atas layar judul, satu koin kecil di udara saat gameplay) | kontinu; easing tidak tercatat | Terverifikasi (sumber: observasi pilot 22 Nov 2026, §1.3) |
| 5 | Money counter | START game | Total "$" kiri-atas naik terus: $792M → $839,5M → $855,4M → $997M → $1,03B; "PER SECOND" juga naik | tick per-frame/per-detik ~$105M/detik; easing tidak tercatat | Terverifikasi (sumber: observasi pilot 22 Nov 2026, §1.4) |
| 6 | Timer ELAPSED + progress bar merah | START game | "ELAPSED 0:00" berdetak naik per detik (0:00→0:01→0:02→0:03 real time); bar merah tipis di tepi paling atas memanjang | tick 1 detik; easing tidak tercatat | Terverifikasi (sumber: observasi pilot 22 Nov 2026, §1.5) |
| 7 | Modal tutorial | klik START | Modal 5 langkah (gambar + "1 of 5", Next/Skip) muncul di atas game; crowd tetap berjalan di belakangnya | tidak tercatat | Terverifikasi (sumber: observasi pilot 22 Nov 2026, §1.6) |
| 8 | State "Noticed" | gameplay (seseorang melihat ke atas) | Figur kuning menonjol dekat ujung sepatu; counter "AT YOUR FEET 3" kiri-bawah; bubble "PLANT DISTRACTIONS" kanan-bawah; panel "FEE $2.9M/SEC" kanan-atas muncul setelah Skip | tidak tercatat | Terverifikasi (sumber: observasi pilot 22 Nov 2026, §1.7) |
| 9 | Hover START / TUTORIAL | hover mouse | Tidak ada perubahan terlihat di stills (tombol tetap pill hitam, kursor jadi pointer); perubahan skala/warna saat hover, bila ada, di bawah yang terlihat di stills | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover tombol START/TUTORIAL dan amati perubahan skala/warna |
| 10 | Space menu | tekan Space | Tidak ada panel baru di still setelah Space ditekan; game tidak pause (timer dan money terus naik). Isi menu sudah ada di DOM. Apakah Space mengganti sesuatu di luar layar tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tekan Space dan amati apa yang dibuka/diganti menu itu secara visual |
| 11 | Perubahan fee (−/+) | klik | Tombol "−" (lower the fee) dan "+" (raise the fee) ada; perilaku perubahan fee tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tekan −/+ dan amati pengaruhnya pada game |
| 12 | Pemilih distraction (1–9) | klik | Cara memilih distraction (tombol 1–9) tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: pilih distraction dan amati apa yang terjadi |
State awal yang teramati: "$0", "0:00", "5%", "0" (AT YOUR FEET), "THEY ARE ORGANISING", "working it out…", "LOADING ..". State lain (saat bermain, menang/kalah, error, kosong) TIDAK terverifikasi.

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian. Alur game (layar judul → START →
bermain → target tercapai) TIDAK terverifikasi — START tidak ditekan. Jangan dikarang.

## 10. RESPONSIF
Ukuran layar observasi TIDAK tercatat. Layout tablet/mobile BELUM TERVERIFIKASI —
jangan ditebak dari desktop.

## 11. YANG TIDAK ADA
Tidak ada menu navigasi, navigasi footer, header konvensional, halaman lain, harga
(game web gratis seperti disajikan), login/paywall, video, audio, peta, embed 3D yang
teramati, form, newsletter, keranjang, checkout, pencarian, pagination, atau footer
dengan tautan legal/kontak/sosial.

## 12. YANG BELUM PASTI
- KONFLIK / KOREKSI 23 Nov 2026 (observasi pilot animasi, inspeksi-animasi-pilot-5-situs-2026-11-22.md §1): pernyataan lama di dokumen ini bahwa "START dan TUTORIAL TIDAK pernah ditekan" dan "tidak ada gameplay/animasi crowd yang terverifikasi" SUDAH TIDAK BERLAKU untuk animasi — pilot 22 Nov menekan START, membuka modal tutorial 5 langkah, dan mengamati langsung crowd berjalan, speech bubble, koin, money counter ~$105M/detik, timer ELAPSED + bar merah, dan state kuning "Noticed" (lihat §8A baris 2–8). Pernyataan lama itu hanya masih berlaku untuk hal yang memang belum ditekan/diamati di pilot: perubahan fee (−/+), pemilih distraction 1–9, efek Space menu, dan hover START/TUTORIAL. Semua keyframes/durasi/easing tetap "tidak tercatat" karena DevTools tidak bisa dibuka di browser cloud saat pilot.
- Visual scene game TIDAK terverifikasi: crowd, figur pemain, dan state kuning
  "noticed" TIDAK terlihat (auto view tidak mengembalikan screenshot/gambar untuk tab ini).
- Gameplay TIDAK terverifikasi: aturan main (pilihan distraction 1–9, "DROP IT ON THEM",
  pengaruh fee, cara wealth bertambah dari $0 menuju $1 TRILLION, arti
  "THEY ARE ORGANISING", arti "AT YOUR FEET / 0 / looking up / recruiting others",
  kondisi menang/kalah, level/skor) — SEMUANYA tidak terverifikasi. JANGAN dikarang.
- Nama-nama distraction, isi tutorial, isi "Inspect the crowd": tidak tercatat.
- Warna selain #F4F3EF / #14140F, nama font FGD spesifik, judul halaman (title tag),
  teks lengkap kotak cookie, radius/bayangan/garis, layout tablet/mobile: tidak
  tercatat / belum terverifikasi.
- Three.js tercatat di Awwwards, tetapi tidak ada embed/3D yang teramati — sifat
  pemakaian Three.js tidak terverifikasi.
- Gambar judul berhak cipta: tidak bisa disalin mentah — pakai teks judul sebagai
  pengganti dan catat sebagai perbedaan.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk
"menambah-nambah" di luar spesifikasi.
- Satu halaman (dontlookup-app/index.html), self-contained, inline CSS+JS.
- Layar judul "VergeCloud Studio" + tombol START/TUTORIAL + indikator "LOADING .." +
  HUD lengkap sesuai DOM (status line, fee −/+, "Inspect the crowd",
  "Pause and read the tutorial", "AT YOUR FEET", instruksi kuning, baris kontrol,
  kredit FGD fonts).
- START memulai state game minimal: timer berjalan dari 0:00; $ counter tetap $0
  (tidak ada mekanisme earning yang terobservasi — jangan dikarang). State game
  yang tidak terobservasi ditandai jelas sebagai pendekatan dari catatan tertulis
  (lihat laporan verifikasi).
- Canvas scene dibiarkan kosong (off-white) sebagai stand-in yang jujur — scene
  asli tidak pernah terlihat, jadi jangan menggambar crowd/figur karangan.
- Kotak opt-in cookie/analytics kiri-bawah dengan "Count me" / "No thanks".
- Teknologi: HTML + CSS + JS (framework bebas). Satu file, self-contained.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah,
section demi section. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur
salah, tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen
karangan yang harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah;
(4) detail kecil: spasi, tanda baca, posisi tanggal, styling tautan, warna aksen
berlebihan. WAJIB mencatat bahwa logika game penuh tidak direplikasi 1:1 dari
observasi tertulis dan visual scene tidak terverifikasi, dan bahwa perbandingan
berdampingan live TIDAK dilakukan di pass ini bila memang belum dilakukan.

# HASIL YANG DIHARAPKAN
1. `replika-dontlookup-app-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-dontlookup-app-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-dontlookup-app-final.md` — file ini.
4. Replika hasil build: `dontlookup-app/index.html`.
