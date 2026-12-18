# SPESIFIKASI REPLIKA — Mateo Cruz Nine
# URL: https://mateocruznine.example
# JENIS SITUS: Company profile / landing page untuk aplikasi iPhone (aplikasi name-badge) — MULTI-PAGE
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: onepagelove-research-2-2026-11-22.md section "=== 3. Mateo Cruz Nine ===" (observasi
# live Fase 1) + onepagelove-fase-0-batch2-2026-11-22.md entri 3 (Fase 0).

---

## 1. IDENTITAS
- Nama situs: Mateo Cruz Nine
- URL: https://mateocruznine.example
- JENIS SITUS: Company profile / landing page untuk aplikasi iPhone — aplikasi yang menampilkan name badge (lencana nama) di iPhone. Bukan toko, bukan blog, bukan portofolio, bukan SaaS.
- Judul halaman: tidak tercatat verbatim dalam observasi.
- Tanggal observasi: 22 Nov 2026
- Teknologi (menurut One Page Love): Next.js, Tailwind CSS. Typeface: tidak ada yang dicantumkan di halaman detail One Page Love.

## 2. PETA SITUS
- Arsitektur: MULTI-PAGE. Homepage + halaman footer. Tidak ada login, paywall, atau langganan.
- Halaman utama (ditiru dulu): Homepage — https://mateocruznine.example — satu-satunya tautan header adalah "Download" ke App Store.
- Halaman 2: Support — https://mateocruznine.example — dicapai dari footer homepage (tautan footer "Contact" mengarah ke halaman Support; jawaban FAQ terakhir "I need help — where can I find support?" juga mengarah ke sini). Isi teks halaman Support TIDAK tercatat dalam observasi — lihat section 12.
- Halaman 3: Privacy Policy — https://mateocruznine.example — dicapai dari tautan footer homepage "Privacy Policy". Isi teks halaman Privacy Policy TIDAK tercatat dalam observasi — lihat section 12.
- Halaman 4: Press Kit — https://mateocruznine.example — dicapai dari footer (tautan "Press Kit" tercatat di Fase 0; tidak tercatat di daftar tautan footer pada observasi Fase 1). Isi halaman Press Kit TIDAK tercatat dalam observasi — lihat section 12.
- Halaman yang TIDAK dibangun: Terms of Use — mengarah ke EULA Apple (eksternal, bukan halaman situs ini); Imprint — mengarah ke https://mateocruznine.example (eksternal); "More apps" — mengarah ke https://mateocruznine.example (eksternal). Ketiga tautan ini TIDAK dibangun sebagai halaman replika.
- Hierarki: homepage halaman primer; Support, Privacy Policy, dan Press Kit halaman sekunder. Urutan replikasi: homepage, lalu Support, lalu Privacy Policy. (Press Kit tidak dibangun pada pass ini karena isinya tidak tercatat sama sekali dan tidak termasuk dalam cakupan yang diminta; lihat section 12.)
- Tautan eksternal (terverifikasi dari observasi): "Download on the App Store" (App Store, URL tidak tercatat verbatim); "Scan the QR code" (alur kode QR — tidak diikuti saat observasi); Terms of Service → EULA Apple; Imprint dan "More apps" → mateocruznine.example.
- Sifat konten: STATIS (copy marketing tetap). Tidak ada harga live, stok, feed, atau data API. Tidak ada video, audio, peta, 3D, atau embed. Bahasa: Inggris saja, tidak ada pengalih bahasa. Tema abu terang; tidak ada toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: abu-biru pucat ~#E8EDF2 (perkiraan)
- Latar loading splash: abu pucat yang sama dengan garis progres biru terang ~#2E7CF6 (perkiraan)
- Teks utama: hitam ~#111111 (perkiraan)
- Teks sekunder: abu ~#6B7280 (perkiraan)
- Kartu badge merah-oranye hangat (mockup "Sofia Martinez"): ~#E85D3D (perkiraan)
- Tali lanyard kuning mustard: ~#D9A62E (perkiraan)
- Kartu badge hijau-kuning: ~#B8C93A (perkiraan)
- Kartu "Aurora" biru: ~#4A7DE0 (perkiraan)
- Kartu badge pastel dalam grid: pink ~#F5B8C8, biru ~#A8C8F0, kuning ~#F5D76E, merah ~#E85D3D, hijau ~#9CCB6B (semua perkiraan)
- Section download terakhir: hitam ~#0A0A0A (perkiraan) dengan teks putih ~#FFFFFF
- Tombol: teks hitam di atas latar terang (gaya tombol App Store gelap/putih tidak tercatat detailnya — lihat section 12)

## 4. TIPOGRAFI
- Display: sans-serif besar, BOLD, membulat (rounded), ramah — dipakai untuk semua judul section ("Your name badge, on your iPhone.", "Wear your phone.", "Every badge is unique.", "Shine with Aurora.", "Get Mateo Cruz Nine").
- Isi: sans-serif biasa (plain), ukuran lebih kecil — dipakai untuk semua paragraf isi, pertanyaan/ jawaban FAQ, dan teks footer.
- Teks badge: sans-serif bersih — dipakai untuk teks di dalam kartu badge ("Hello my name is Sofia Martinez — UX Designer").
- Badge "Hello my name is": gaya tulisan tangan (handwritten-style script) untuk frasa "Hello my name is".
- Tidak ada nama font yang dipublikasikan — jangan karang nama font; pakai sans-serif membulat tebal + sans-serif biasa yang mirip.
- Radius sudut: kartu badge dan mockup telepon membulat sedang; tidak ada pengukuran persis yang tercatat.
- Bayangan: tidak tercatat secara spesifik dalam observasi.
- Divider: tidak ada garis pemisah yang tercatat antar section.

## 5. LAYOUT UMUM
- Satu halaman panjang dengan latar abu-biru pucat; section-section mengikuti urutan vertikal dari atas ke bawah.
- Header: satu baris. Satu-satunya tautan header yang tercatat adalah "Download" (ke App Store). Logo/wordmark header tidak tercatat verbatim dalam observasi (lihat section 12).
- Loading splash muncul lebih dulu sebelum hero: outline ikon aplikasi abu-abu dengan garis progres biru tipis.
- Section terakhir (download) adalah blok hitam full-width dengan teks putih.
- Footer: latar terang (sama dengan halaman), berisi tagline, copyright, dan tautan.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Loading splash (setiap kali halaman dimuat)
2. Header (satu baris, tautan "Download")
3. Hero — headline "Your name badge, on your iPhone." + paragraf + dua tombol
4. "Wear your phone." — paragraf + mockup telepon miring dengan lanyard
5. "Every badge is unique." — paragraf + grid kartu badge
6. "Shine with Aurora." — paragraf + kartu lock-screen Aurora
7. FAQ — accordion 6 pertanyaan
8. Final download section (blok hitam) — "Get Mateo Cruz Nine" + dua tombol
9. Footer — tagline + "© 2025 Mateo Cruz Nine" + tautan
Halaman Support: header + isi halaman (tidak tercatat verbatim) + footer yang sama.
Halaman Privacy Policy: header + isi halaman (tidak tercatat verbatim) + footer yang sama.

## 7. PER SECTION
### 7.1 Loading splash
- Latar: abu pucat (sama dengan halaman).
- Elemen: outline ikon aplikasi berwarna abu-abu dengan garis progres biru tipis.
- Headline hero ada di data halaman tapi TIDAK terlihat di screenshot pertama (loading splash, lalu halaman pucat kosong) dan baru muncul setelah scroll.
- TIDAK ADA: teks persen, spinner lain, atau tombol yang tercatat.

### 7.2 Header
- Satu baris. Satu-satunya tautan yang tercatat: "Download" (ke App Store).
- Logo/wordmark, menu lain, dan perilaku header saat scroll TIDAK tercatat dalam observasi — lihat section 12.
- Tidak ada: kolom pencarian, pengalih bahasa, hamburger, keranjang yang tercatat.

### 7.3 Hero
- Headline (besar, bold, membulat): "Your name badge, on your iPhone."
- Paragraf (verbatim): "Mateo Cruz Nine puts your name badge on your iPhone. So you can use your phone as your name badge. It works at work, at conferences, or at any event where people want to know who you are."
- Tombol: "Download on the App Store" dan "Scan the QR code".
- Gambar hero (mockup telepon / kartu badge mengambang) tidak terlihat di screenshot pertama; baru muncul setelah scroll — posisi dan isi pastinya tidak tercatat lebih detail.
- TIDAK ADA tombol lain di hero yang tercatat.

### 7.4 "Wear your phone."
- Judul (verbatim): "Wear your phone."
- Paragraf (verbatim): "Wear your phone around your neck and Mateo Cruz Nine shows your name badge the right way up. So you can use your phone as a name badge."
- Gambar: mockup telepon miring (tilted phone mockup) yang menampilkan kartu badge merah-oranye hangat "Hello my name is Sofia Martinez — UX Designer" pada tali lanyard kuning mustard.
- Demo iPhone interaktif dalam halaman dengan toggle "Swing"/"Still" tercatat di Fase 0 (bagian dari demo iPhone ini); posisi dan label persis toggle tidak tercatat di observasi Fase 1 — lihat section 12.

### 7.5 "Every badge is unique."
- Judul (verbatim): "Every badge is unique."
- Paragraf (verbatim): "Make your badge truly yours. In the app you can personalize your name badge. With your name, role, company, colors, and fonts. Your badge will automatically rotate, so it's always the right way up, no matter how you wear your phone."
- Gambar: grid kartu-kartu badge (pink/biru, kuning, merah, hijau — pastel).
- Isi teks tiap kartu badge dalam grid TIDAK tercatat verbatim — lihat section 12.

### 7.6 "Shine with Aurora."
- Judul (verbatim): "Shine with Aurora."
- Paragraf (verbatim): "In the Aurora color scheme your badge is shown on your lock screen. So your phone becomes a name badge, even when it's locked. Aurora is only available on the iPhone."
- Gambar: kartu "Aurora" biru (lock-screen card).

### 7.7 FAQ (accordion)
- Enam pertanyaan (verbatim, berurutan):
  1. "How does Mateo Cruz Nine work?"
  2. "Which devices does Mateo Cruz Nine support?"
  3. "How much does Mateo Cruz Nine cost?"
  4. "Can I design my own badge?"
  5. "Can I share my badge with others?"
  6. "I need help — where can I find support?"
- Jawaban yang TERVERIFIKASI isinya (hanya pertanyaan pertama yang diklik dan dibuka saat observasi):
  1. "Mateo Cruz Nine displays your name badge on your iPhone, using the phone's built-in gyroscope to keep it upright — regardless of how you wear it. To use it, download the app and create a badge — it's that simple."
- Jawaban pertanyaan 2–6 TIDAK dibuka saat observasi, jadi teksnya TIDAK tercatat — JANGAN dikarang. Di replika, jawaban 2–6 ditandai "[jawaban tidak terekam verbatim saat observasi]".
- Model interaksi: accordion — klik pertanyaan membuka jawabannya (terverifikasi untuk pertanyaan pertama).

### 7.8 Final download section (blok hitam)
- Latar hitam, teks putih.
- Judul: "Get Mateo Cruz Nine"
- Tagline: "Mateo Cruz Nine — Your Name Badge, on Your iPhone"
- Paragraf (verbatim): "Download Mateo Cruz Nine now and start making your badge!"
- Tombol: "Download on the App Store" dan "Scan the QR code" (sama seperti di hero).

### 7.9 Footer
- Tagline (verbatim): "Mateo Cruz Nine — Your Name Badge, on Your iPhone"
- Copyright (verbatim): "© 2025 Mateo Cruz Nine"
- Tautan (verbatim, berurutan seperti tercatat): "Privacy Policy", "Terms of Service", "Imprint", "Contact".
- "Terms of Service" mengarah ke EULA Apple; "Imprint" mengarah ke https://mateocruznine.example "Contact" mengarah ke halaman Support.
- Tidak ada tanggal, alamat, atau kredit lain di footer yang tercatat.

### 7.10 Halaman Support (https://mateocruznine.example)
- Header dan footer SAMA dengan homepage (asumsi struktur, sesuai pola situs multi-page).
- Isi teks halaman TIDAK tercatat dalam observasi. Replika membangun halaman ini HANYA dengan header/footer yang sama + penanda jujur "[konten tidak terekam verbatim saat observasi]" untuk isi yang tidak tercatat. JANGAN karang isi Support.

### 7.11 Halaman Privacy Policy (https://mateocruznine.example)
- Header dan footer SAMA dengan homepage (asumsi struktur, sesuai pola situs multi-page).
- Isi teks halaman TIDAK tercatat dalam observasi. Replika membangun halaman ini HANYA dengan header/footer yang sama + penanda jujur "[konten tidak terekam verbatim saat observasi]" untuk isi yang tidak tercatat. JANGAN karang isi Privacy Policy.

## 8. KOMPONEN & INTERAKSI
- Loading splash: outline ikon aplikasi abu-abu + garis progres biru tipis; muncul sebelum hero terlihat.
- Hero: dua tombol ("Download on the App Store", "Scan the QR code"). Alur QR-code dan tautan App Store TIDAK diikuti saat observasi.
- Mockup telepon miring: menampilkan kartu badge "Hello my name is Sofia Martinez — UX Designer" di lanyard kuning mustard; demo iPhone interaktif dengan toggle "Swing"/"Still" (Fase 0).
- Animasi scroll-driven (observasi live 23 Nov 2026, batch 15): latar halaman berubah per section (putih → abu gelap → biru terang) dan section slide masuk saat scroll; klaim lama tilt mockup telepon dan slide/rotate kartu badge TIDAK terverifikasi di observasi live — lihat §8A baris 8–9.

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
- Badge hero berayun lembut di lanyard — terverifikasi observasi live 23 Nov 2026 (batch 15); lihat §8A baris 2.
- FAQ: ACCORDION — klik pertanyaan membuka jawabannya; terverifikasi untuk pertanyaan pertama. Apakah pertanyaan lain menutup yang sedang terbuka (satu terbuka sekaligus vs beberapa bisa terbuka) TIDAK terverifikasi — lihat section 12.
- Kode QR: ada di halaman (tombol "Scan the QR code"); isi/alur QR tidak terverifikasi.
- State komponen: loading state teramati (loading splash). Empty/no-data state: tidak ada di situs ini. Error state: tidak ada di situs ini. Hover state: tidak diverifikasi sistematis. Active/selected state: tidak tercatat. Filter/sort/search: tidak ada di situs ini. Pagination/load more/infinite scroll: tidak ada di situs ini.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini. Satu-satunya alur: klik "Download on the App Store" → App Store (tidak diikuti); klik "Scan the QR code" → alur QR (tidak diikuti); klik pertanyaan FAQ → jawaban terbuka; klik tautan footer → halaman Support / Privacy Policy / EULA Apple / Imprint.
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Ukuran viewport observasi tidak tercatat dalam berkas observasi. Layout desktop, tablet, dan mobile BELUM TERVERIFIKASI secara terpisah — jangan asumsikan layout mobile dari layout desktop. (Tidak ada menu hamburger yang tercatat di observasi; apakah muncul di mobile BELUM TERVERIFIKASI.)

## 11. YANG TIDAK ADA
- Tidak ada form apa pun di homepage (tidak ada form kontak, kotak pencarian, signup newsletter, form login).
- Tidak ada popup, modal, atau banner persetujuan cookie yang tercatat selama kunjungan.
- Tidak ada newsletter, langganan, akun/login, keranjang, checkout, atau harga jual yang tercatat. (Harga aplikasi tidak tercatat — pertanyaan FAQ "How much does Mateo Cruz Nine cost?" ada, tapi jawabannya tidak dibuka.)
- Tidak ada pagination, "load more", atau infinite scroll; tidak ada filter/sort/search; tidak ada video player, audio, peta, penampil 3D, atau embed sosial; tidak ada pengalih bahasa; tidak ada toggle gelap/terang; tidak ada komentar; tidak ada widget chat; tidak ada tombol "back to top" yang tercatat.
- Checklist Fase 0 yang tidak ada: empty/no-data state, error state, disabled state, filter/sort/search, pagination/load more/infinite scroll — semuanya tidak ada di situs ini.

## 12. YANG BELUM PASTI
- Isi teks halaman Support — tidak tercatat dalam observasi; replika hanya memakai struktur + penanda jujur. Perlu observasi ulang halaman https://mateocruznine.example dan salin isinya verbatim.
- Isi teks halaman Privacy Policy — tidak tercatat dalam observasi; replika hanya memakai struktur + penanda jujur. Perlu observasi ulang halaman https://mateocruznine.example dan salin isinya verbatim.
- Isi halaman Press Kit (https://mateocruznine.example) — tidak tercatat sama sekali; halaman ini TIDAK dibangun pada pass ini.
- Jawaban FAQ 2–6 — tidak dibuka saat observasi; teksnya tidak tercatat. Jangan dikarang; perlu observasi ulang (klik tiap pertanyaan dan salin jawabannya verbatim).
- Logo/wordmark header, menu header selain "Download", dan perilaku header saat scroll — tidak tercatat dalam observasi.
- Posisi dan label persis toggle "Swing"/"Still" pada demo iPhone — hanya tercatat di Fase 0 sebagai "toggle Swing/Still", tanpa posisi/label persis dari observasi Fase 1.
- Isi teks tiap kartu badge dalam grid "Every badge is unique." — hanya warna (pink/biru, kuning, merah, hijau) yang tercatat, bukan teks tiap kartu.
- Gaya persis tombol "Download on the App Store" dan "Scan the QR code" (warna, bentuk, ikon) — tidak tercatat detailnya.
- Alur QR-code dan tautan App Store — tidak diikuti saat observasi.
- Layout tablet/mobile — belum terverifikasi.
- Foto/gambar berhak cipta: mockup telepon, kartu badge, dan kartu Aurora tidak bisa disalin mentah — replika memakai pengganti yang paling mirip (bentuk/gaya yang dideskripsikan) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Konten dinamis: tidak ada elemen live yang tercatat di situs ini (tidak ada jam live, harga live, atau feed).
- KONFLIK observasi live 23 Nov 2026 (batch 15) vs spec ini: (a) pertanyaan FAQ "Can I stop the badge from swinging?" dibuka live tapi TIDAK ada dalam daftar 6 pertanyaan §7.7 — daftar FAQ spec mungkin tidak lengkap / situs berubah; perlu observasi ulang daftar FAQ lengkap; (b) section "A badge for every occasion." (carousel badge horizontal + paginasi titik) tidak ada dalam urutan section §6/§7; (c) section akhir live digambarkan biru ("final blue section", badge "Your Name / Your role") vs §7.8 blok hitam "Get Mateo Cruz Nine" — perlu verifikasi apakah ini section yang berbeda atau situs berubah; (d) form email "Send my code" terlihat live vs §11 "tidak ada form apa pun di homepage" — perlu observasi ulang; (e) durasi load preloader, periode/amplitudo ayunan badge, dan durasi/easing semua gerakan tidak tercatat (tidak diukur di sesi live).
