# PROMPT FINAL — REPLIKA 1:1 Mateo Cruz Nine (mateocruznine.example)
# URL: https://mateocruznine.example
# JENIS SITUS: Company profile / landing page untuk aplikasi iPhone (name-badge) — MULTI-PAGE
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL. Spesifikasi lengkap:
# replika-badgey-marcoluthi-com-spesifikasi.md. Laporan perbedaan:
# replika-badgey-marcoluthi-com-laporan-beda.md. Replika hasil build:
# Mateo Cruz Nine/index.html (+ support.html, privacy.html).
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
Mateo Cruz Nine (https://mateocruznine.example) agar SAMA PERSIS 1:1 dengan situs
aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku —
tanpa menambah, mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. Teks yang aslinya huruf kapital semua tetap huruf kapital semua.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Kalau situs aslinya menulis sesuatu dengan ejaan
  tertentu, tulis persis seperti itu.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "© 2025 Mateo Cruz Nine" jangan jadi "© 2026 Mateo Cruz Nine".
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi.
- JANGAN UBAH MODEL INTERAKSI. FAQ aslinya accordion (klik membuka jawaban) — jangan
  dibuat semua jawaban tampil sekaligus.
- JANGAN UBAH ARSITEKTUR HALAMAN. Homepage + Support + Privacy Policy tetap begitu;
  jangan jadikan satu halaman panjang, jangan tambah halaman.
- JANGAN PINDAH ELEMEN. Tagline footer tetap di footer, bukan di section lain.
- JANGAN UBAH BERAT FONT. Judul aslinya bold membulat — jangan dibuat extra-bold
  yang memecah kata, jangan dibuat regular.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Kartu badge meluncur/berputar masuk saat scroll —
  bangun sebagai animasi masuk, bukan posisi akhir yang statis.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Foto/mockup asli berhak cipta — gunakan mockup atau gambar generated dengan komposisi, mood warna, dan subjek umum serupa
  laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
Mateo Cruz Nine — https://mateocruznine.example — Company profile / landing page untuk
aplikasi iPhone (name-badge). Teknologi (One Page Love): Next.js, Tailwind CSS.
Typeface: tidak ada yang dicantumkan di halaman detail One Page Love.

## 2. PETA SITUS
Multi-page. Tidak ada login/paywall/langganan.
- Homepage — https://mateocruznine.example (satu-satunya tautan header "Download" ke App Store)
- Support — https://mateocruznine.example (isi TIDAK terekam verbatim)
- Privacy Policy — https://mateocruznine.example (isi TIDAK terekam verbatim)
- Press Kit — https://mateocruznine.example (isi TIDAK terekam; tidak dibangun pada pass ini)
- TIDAK dibangun: Terms of Use (mengarah ke EULA Apple), Imprint dan "More apps" (mengarah ke mateocruznine.example).
- Konten STATIS. Tidak ada video/audio/peta/3D/embed. Bahasa Inggris saja. Tema abu terang; tanpa toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual)
Latar halaman abu-biru pucat ~#E8EDF2; garis progres loading biru terang ~#2E7CF6;
teks hitam ~#111111; teks sekunder abu ~#6B7280; kartu badge merah-oranye hangat
~#E85D3D; lanyard kuning mustard ~#D9A62E; kartu hijau-kuning ~#B8C93A; kartu
"Aurora" biru ~#4A7DE0; kartu pastel (pink ~#F5B8C8, biru ~#A8C8F0, kuning
~#F5D76E, merah ~#E85D3D, hijau ~#9CCB6B); section download hitam ~#0A0A0A dengan
teks putih.

## 4. TIPOGRAFI
Dua keluarga: (1) Display sans-serif besar, BOLD, membulat (rounded), ramah — untuk
semua judul section. (2) Sans-serif biasa, ukuran lebih kecil — untuk paragraf isi,
FAQ, dan footer. Teks badge sans-serif bersih; frasa "Hello my name is" gaya tulisan
tangan (script). Tidak ada nama font yang dipublikasikan — jangan karang nama font.
Radius sudut membulat sedang pada kartu badge dan mockup telepon.

## 5. LAYOUT UMUM
Satu halaman panjang dengan latar abu-biru pucat. Header satu baris (tautan "Download").
Loading splash muncul lebih dulu sebelum hero. Section download terakhir adalah blok
hitam full-width dengan teks putih. Footer latar terang dengan tagline, copyright, dan tautan.

## 6. URUTAN SECTION (homepage, atas ke bawah)
Loading splash → Header → Hero → "Wear your phone." → "Every badge is unique." →
"Shine with Aurora." → FAQ (accordion 6 pertanyaan) → Final download section (blok hitam) → Footer.

## 7. PER SECTION (teks verbatim)
### Loading splash
Latar abu pucat. Outline ikon aplikasi abu-abu dengan garis progres biru tipis.
Headline hero ada di data halaman tapi tidak terlihat di screenshot pertama; baru
muncul setelah scroll. TIDAK ADA teks persen, spinner lain, atau tombol yang tercatat.

### Header
Satu baris. Satu-satunya tautan yang tercatat: "Download" (ke App Store). Logo/wordmark
dan perilaku saat scroll TIDAK tercatat — lihat section 12.

### Hero
Headline: "Your name badge, on your iPhone."
Paragraf: "Mateo Cruz Nine puts your name badge on your iPhone. So you can use your phone as your name badge. It works at work, at conferences, or at any event where people want to know who you are."
Tombol: "Download on the App Store" dan "Scan the QR code".

### "Wear your phone."
Judul: "Wear your phone."
Paragraf: "Wear your phone around your neck and Mateo Cruz Nine shows your name badge the right way up. So you can use your phone as a name badge."
Gambar: mockup telepon miring menampilkan kartu badge merah-oranye "Hello my name is Sofia Martinez — UX Designer" pada tali lanyard kuning mustard. Demo iPhone interaktif dengan toggle "Swing"/"Still" (Fase 0).

### "Every badge is unique."
Judul: "Every badge is unique."
Paragraf: "Make your badge truly yours. In the app you can personalize your name badge. With your name, role, company, colors, and fonts. Your badge will automatically rotate, so it's always the right way up, no matter how you wear your phone."
Gambar: grid kartu-kartu badge (pink/biru, kuning, merah, hijau — pastel). Isi teks tiap kartu TIDAK tercatat.

### "Shine with Aurora."
Judul: "Shine with Aurora."
Paragraf: "In the Aurora color scheme your badge is shown on your lock screen. So your phone becomes a name badge, even when it's locked. Aurora is only available on the iPhone."
Gambar: kartu "Aurora" biru (lock-screen card).

### FAQ (accordion — klik membuka jawaban; terverifikasi untuk pertanyaan pertama)
Pertanyaan (berurutan):
1. "How does Mateo Cruz Nine work?"
2. "Which devices does Mateo Cruz Nine support?"
3. "How much does Mateo Cruz Nine cost?"
4. "Can I design my own badge?"
5. "Can I share my badge with others?"
6. "I need help — where can I find support?"
Jawaban yang terverifikasi (hanya pertanyaan 1):
1. "Mateo Cruz Nine displays your name badge on your iPhone, using the phone's built-in gyroscope to keep it upright — regardless of how you wear it. To use it, download the app and create a badge — it's that simple."
Jawaban 2–6 TIDAK terekam — tandai "[jawaban tidak terekam verbatim saat observasi]", jangan dikarang.

### Final download section (blok hitam)
Judul: "Get Mateo Cruz Nine". Tagline: "Mateo Cruz Nine — Your Name Badge, on Your iPhone".
Paragraf: "Download Mateo Cruz Nine now and start making your badge!"
Tombol: "Download on the App Store" dan "Scan the QR code".

### Footer
Tagline: "Mateo Cruz Nine — Your Name Badge, on Your iPhone". Copyright: "© 2025 Mateo Cruz Nine".
Tautan (berurutan): "Privacy Policy", "Terms of Service", "Imprint", "Contact".
"Terms of Service" → EULA Apple; "Imprint" → https://mateocruznine.example
"Contact" → halaman Support.

### Halaman Support dan Privacy Policy
Header dan footer SAMA dengan homepage. Isi teks TIDAK tercatat — bangun HANYA dengan
struktur/header/footer yang sama + penanda jujur "[konten tidak terekam verbatim saat
observasi]" untuk isi yang tidak tercatat. JANGAN karang isi Support/Privacy.

## 8. KOMPONEN & INTERAKSI

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 7 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Preloader | load | Halaman abu dengan outline ikon aplikasi kotak membulat di tengah dan garis progres biru pendek di bawahnya; masih tampil saat observasi ulang langsung, halaman termuat penuh setelah menunggu 6 detik lagi | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 15) |
| 2 | Badge hero berayun di lanyard | auto | Badge hero berayun lembut di lanyardnya — selama menunggu 5 detik posisi dan kemiringannya bergeser sedikit (mis. badge "Alex Chen" dan "Priya") | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 15) |
| 3 | Latar section berubah + section slide masuk saat scroll | scroll | Latar halaman berubah per section (putih → abu gelap → biru terang) dan section slide masuk saat scroll | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 15) |
| 4 | Carousel badge horizontal + paginasi titik | scroll / klik | Section "A badge for every occasion." adalah carousel badge horizontal dengan paginasi titik; apakah carousel auto-advance tidak tercatat | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 15) |
| 5 | Klik "Show Alex Chen's badge" | klik | Memusatkan badge Alex Chen (swirl biru, "Alex Chen / iOS Engineer · Speaker") dengan titik paginasi pertama aktif | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 15) |
| 6 | FAQ accordion | klik | Klik pertanyaan membuka jawabannya; terverifikasi untuk pertanyaan pertama (riset) dan "Can I stop the badge from swinging?" (live, batch 15) — jawabannya mulai "Yes. Turn Swing off above your badges and it hangs still. With Reduce Motion turned on in iOS, it do…" (terpotong dalam observasi) | tidak tercatat | Terverifikasi (riset + observasi live 23 Nov 2026, batch 15) |
| 7 | Klik "Give the badge a push" | klik | Badge "Your Name / Your role" tampak miring di tengah ayunan di section biru terakhir | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 15) |
| 8 | Mockup telepon miring saat scroll | scroll | Klaim lama (riset): mockup telepon miring (tilts) saat scroll | tidak tercatat | TIDAK terverifikasi di observasi live 23 Nov 2026 (batch 15) — observasi scroll mencatat perubahan latar dan slide-in section, tanpa tilt mockup telepon; perlu observasi ulang untuk memastikan |
| 9 | Kartu badge slide/rotate masuk saat scroll | scroll | Klaim lama (riset): kartu badge meluncur/berputar masuk ke tampilan saat scroll | tidak tercatat | TIDAK terverifikasi di observasi live 23 Nov 2026 (batch 15) — slide-in section teramati, tapi slide/rotate khusus kartu badge tidak terkonfirmasi secara terpisah; perlu observasi ulang |
| 10 | Toggle Swing/Still demo iPhone (+ Reduce Motion) | klik | Demo iPhone interaktif dengan toggle "Swing"/"Still" (Fase 0); jawaban FAQ live menyebut "Turn Swing off above your badges" — toggle belum diklik/diamati langsung | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik toggle Swing/Still, catat posisi/label persis dan perubahan demo; uji perilaku Reduce Motion iOS |
| 11 | Hover | hover | Tidak ada tes hover yang dijalankan di situs ini pada sesi live | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: uji hover pada tombol, kartu badge, dan tautan |
| 12 | Jawaban FAQ 2–6 | klik | Tidak dibuka saat observasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tiap pertanyaan, salin jawabannya (catatan: live membuka "Can I stop the badge from swinging?" yang tidak ada di daftar 6 pertanyaan spec — lihat §12) |
| 13 | Alur QR-code / App Store / form email "Send my code" | klik | Tidak diikuti/dipakai saat observasi (observasi saja) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: ikuti alur QR dan tautan App Store; uji form email "Send my code", catat tujuannya |

Catatan: tidak ada marquee, counter, atau teks berputar yang teramati di sesi live 23 Nov 2026 (batch 15).

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian. Satu-satunya alur: klik "Download on the App Store" → App Store (tidak diikuti); klik "Scan the QR code" → alur QR (tidak diikuti); klik pertanyaan FAQ → jawaban terbuka; klik tautan footer → halaman Support / Privacy Policy / EULA Apple / Imprint.

## 10. RESPONSIF
Ukuran viewport observasi tidak tercatat. Layout desktop, tablet, dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop.

## 11. YANG TIDAK ADA
Tidak ada form apa pun di homepage; tidak ada popup, modal, banner cookie; tidak ada newsletter, langganan, akun/login, keranjang, checkout, harga jual; tidak ada pagination/load more/infinite scroll; tidak ada filter/sort/search; tidak ada video player, audio, peta, penampil 3D, embed sosial; tidak ada pengalih bahasa; tidak ada toggle gelap/terang; tidak ada komentar, widget chat, tombol "back to top".

## 12. YANG BELUM PASTI
- Isi teks halaman Support dan Privacy Policy — tidak tercatat; replika hanya memakai struktur + penanda jujur.
- Isi halaman Press Kit — tidak tercatat sama sekali; tidak dibangun pada pass ini.
- Jawaban FAQ 2–6 — tidak dibuka saat observasi.
- Logo/wordmark header, menu header selain "Download", dan perilaku header saat scroll — tidak tercatat.
- Posisi dan label persis toggle "Swing"/"Still" — hanya tercatat di Fase 0.
- Isi teks tiap kartu badge dalam grid — hanya warna yang tercatat.
- Gaya persis tombol "Download on the App Store" dan "Scan the QR code" — tidak tercatat detailnya.
- Alur QR-code dan tautan App Store — tidak diikuti.
- Layout tablet/mobile — belum terverifikasi.
- Foto/mockup berhak cipta: tidak bisa disalin mentah — pakai pengganti paling mirip dan catat sebagai perbedaan.
- KONFLIK observasi live 23 Nov 2026 (batch 15) vs spesifikasi ini: (a) pertanyaan FAQ "Can I stop the badge from swinging?" dibuka live tapi TIDAK ada dalam daftar 6 pertanyaan §7 — daftar FAQ mungkin tidak lengkap / situs berubah; (b) section "A badge for every occasion." (carousel badge horizontal + paginasi titik) tidak ada dalam urutan section §6/§7; (c) section akhir live digambarkan biru ("final blue section", badge "Your Name / Your role") vs §7 blok hitam "Get Mateo Cruz Nine"; (d) form email "Send my code" terlihat live vs §11 "tidak ada form apa pun di homepage"; (e) durasi load preloader, periode/amplitudo ayunan badge, dan durasi/easing semua gerakan tidak tercatat (tidak diukur di sesi live).

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah" di luar spesifikasi.
- Homepage: satu halaman panjang sesuai urutan section di atas.
- Halaman Support dan Privacy Policy: bangun sebagai halaman terpisah dengan header/footer yang sama; isi yang tidak terekam ditandai "[konten tidak terekam verbatim saat observasi]" — jangan dikarang.
- Halaman Press Kit, Terms of Use (EULA Apple), Imprint, dan "More apps" TIDAK dibangun.
- Teknologi: HTML + CSS + JS (framework bebas). Satu file per halaman, self-contained.
- Foto/mockup berhak cipta: pakai pengganti paling mirip (blok warna/bentuk sesuai deskripsi), catat sebagai perbedaan di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas (Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah, tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang harus dihapus; (3) teks diparafrase, typo yang "diperbaiki", angka yang berubah; (4) detail kecil: spasi, tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-badgey-marcoluthi-com-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-badgey-marcoluthi-com-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-badgey-marcoluthi-com-final.md` — file ini.
4. Replika hasil build: `Mateo Cruz Nine/index.html`, `Mateo Cruz Nine/support.html`, `Mateo Cruz Nine/privacy.html`.
