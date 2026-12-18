# Spesifikasi Replika 1:1 — LatticeCore Studio (latticecorestudio.example)

- Nomor gabungan: 440 (DPS-500 #240)
- Sumber: SiteInspire
- Jenis: Produk finansial — embedded financial OS untuk platform bisnis.
- URL: https://latticecorestudio.example
- Diobservasi live: 28 November 2026 ~00:28–00:40 +03 (batch 48, browser task, Env 1, desktop). Homepage dimuat 2× (load awal + reload), scroll dicoba berkali-kali (scroll 1 halaman, 3 halaman, PageDown ×2, tombol End), menu Products dibuka, satu halaman kedua dibuka (Capital — https://latticecorestudio.example). Tidak ada formulir yang diisi, tidak ada login yang dicoba, tidak ada banner cookie yang diklik.
- Status: hidup, tidak butuh login.

## 1. Identitas

- Nama situs: LatticeCore Studio
- Deskripsi: embedded financial OS yang memberdayakan bisnis di platform pengguna.
- Bahasa tampilan: Inggris.
- Judul halaman: tidak dikutip verbatim dalam laporan — jangan dikarang (lihat §12).

## 2. Peta Situs

- Homepage: https://latticecorestudio.example
- Halaman kedua yang dibuka: Capital — https://latticecorestudio.example (judul: "LatticeCore Studio Capital | Working Capital that actually works.")
- Navigasi atas: "Products", "Partners", "Developers", "Resources", "Company"; kanan atas: "Sign In", "Demo".

## 3. Header & Navigasi

- Bar atas: kiri — wordmark putih "LatticeCore Studio" dengan mark kecil; tengah — nav abu-abu "Products", "Partners", "Developers", "Resources", "Company"; kanan atas — "Sign In" (abu-abu) dan "Demo" (teks oranye-merah).
- Menu Products (klik "Products" — menu terbuka instan, semua grup menu mengembang sekaligus dalam screenshot yang sama), item-item yang terbaca:
  - Products: "Capital"
  - Partners: "Our partners", "Small business"
  - Developers: "Experience", "Documentation"
  - Resources: "Articles", "Press", "News", "FAQs", "Media Kit", "API Docs"
  - Company: "About", "Leadership", "Careers", "Contact"
- Tombol: "Book a demo" (hero, oranye), "Demo" (kanan atas). Tautan "Sign In" kanan atas (tidak dipakai).

## 4. Hero

- Latar: hitam.
- Headline besar sans-serif bersih, "LatticeCore Studio is" berwarna oranye-merah, sisanya putih:
  - "LatticeCore Studio is the embedded financial OS"
  - "powering businesses on your platform"
- Subhead (abu-abu, dua baris, terbaca penuh dalam satu screenshot):
  - "Smart embedded tools that keep your customers' cash flowing so they never need to go anywhere else"
- Tombol oranye, kiri bawah: "Book a demo".
- Kanan: foto besar seorang wanita berkepang sedang menelepon, memegang pena merah, laptop dan kertas di atas meja, botol ungu di sampingnya.
- Label kecil "scroll" di tengah bawah hero.

## 5. Bagian Homepage

- BATASAN (baca dulu): dalam sesi browser ini homepage TIDAK MAU di-scroll melewati hero di screenshot. Scroll ke bawah satu halaman, tiga halaman, PageDown ×2, dan tombol End semuanya meninggalkan hero yang identik di screenshot, baik pada load pertama maupun load kedua. Bagian-bagian di bawah hero karena itu TIDAK terlihat di screenshot mana pun dan teksnya TIDAK dikutip di sini. Satu-satunya teks homepage lain yang terbaca di screenshot adalah menu Products (lihat §3) dan halaman Capital (§6). Jangan rekonstruksi bagian bawah homepage dari page data.
- Struktur (seperti teramati di screenshot): satu hero full-screen yang pinned (lihat §2). Halaman lebih panjang — scrollbar ada — tetapi bagian bawahnya tidak bisa dibawa ke screenshot dalam sesi ini.

## 6. Capital (Halaman Kedua)

- URL: https://latticecorestudio.example (judul: "LatticeCore Studio Capital | Working Capital that actually works."). Setelah keadaan loading hitam di §8A #3, halaman tampil sebagai:
  - "LatticeCore Studio is capital that drives growth for you and your customers" ("LatticeCore Studio is" oranye-merah, sisanya putih)
  - "Give your customers fast, frictionless access to capital so they can grow faster. Because when they grow, so do you."
  - Tombol: "Watch the video" (abu-abu gelap), "Book a demo" (oranye)
  - Kanan: kartu "Capital Offer" — pill "Available", "$30,000" dari "$100,000", progress bar, "30% Requested", "Available 70%", kartu-kartu bertumpuk — di atas panel gradien merah-ke-biru. Navigasi atas yang sama seperti homepage.

## 7. Footer

- Footer homepage TIDAK tercapai di screenshot mana pun (lihat §5), jadi tidak ada teks footer yang dikutip.

## 8. Animasi & Interaksi

- Tidak ada gerakan yang tertangkap; hero statis di setiap screenshot.
- Scroll, hero pinned: scroll ke bawah (1 halaman dan 3 halaman), PageDown ×2, dan End TIDAK menghasilkan perubahan yang terlihat — hero tetap identik di setiap screenshot. Ini dicatat sebagai perilaku yang teramati dalam sesi ini (hero pinned / scroll-driven yang tidak maju di bawah perintah scroll browser), bukan sebagai animasi terukur; durasi tidak tercatat (lihat §8A #1).
- Klik "Products": menu muncul instan dalam satu screenshot, dengan semua grup menu mengembang sekaligus. Tidak ada transisi yang tertangkap; durasi tidak tercatat (lihat §8A #2).
- Navigasi ke Capital: halaman baru hitam segera setelah navigasi dan kontennya terlihat hanya setelah menunggu 10 detik. Itu delay loading, bukan durasi animasi terukur; durasi tidak tercatat (lihat §8A #3).
- Hover "Demo" (kanan atas, di-hover sekali): tidak ada perubahan yang terlihat di screenshot; durasi tidak tercatat (lihat §8A #4).
- Reload (load ke-2): homepage kembali ke hero yang identik; tidak ada animasi masuk yang terlihat; durasi tidak tercatat (lihat §8A #5).
- Tidak ada animasi looping atau berurutan lain yang teramati.

### 8A. Tabel Per-Animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Scroll, hero pinned: scroll 1 dan 3 halaman, PageDown ×2, End — TIDAK ada perubahan yang terlihat; hero tetap identik | Scroll, hero homepage | BELUM | tidak tercatat |
| 2 | Klik "Products": menu muncul instan, semua grup mengembang sekaligus; tidak ada transisi yang tertangkap | Klik, nav "Products" | BELUM | tidak tercatat |
| 3 | Navigasi ke Capital: halaman hitam segera setelah navigasi, konten terlihat setelah menunggu 10 detik — delay loading, bukan animasi | Navigasi, halaman Capital | BELUM | tidak tercatat |
| 4 | Hover "Demo": tidak ada perubahan yang terlihat | Hover, "Demo" kanan atas | BELUM | tidak tercatat |
| 5 | Reload (load ke-2): homepage kembali ke hero yang identik; tidak ada animasi masuk yang terlihat | Reload | BELUM | tidak tercatat |

Terdokumentasi: 0. Belum teramati: 5.

## 9. Warna & Tipografi

- Latar hero hitam; teks headline putih; aksen oranye-merah ("LatticeCore Studio is", "Demo", tombol "Book a demo"); nav dan subhead abu-abu; foto hangat di kanan.
- Font: sans-serif bersih berbobot sedang di seluruh situs: headline besar, subhead abu-abu yang lebih kecil, nav abu-abu kecil, wordmark putih tebal. Tidak ada kode warna atau nama font yang diberikan di sini.
- Warna dideskripsikan dengan kata-kata di sini; nilai terukur dari stylesheet (kode hex dan nama font) ada di section INSPEKSI TERMINAL pada prompt final — nilai itu berasal dari file CSS situs, bukan karangan.

## 10. Halaman Kedua — Capital

- URL: https://latticecorestudio.example (lihat §6 untuk seluruh teks).
- Animasi di sana: delay loading hitam ~10 detik sebelum konten tampil (bukan animasi terukur); durasi tidak tercatat.

## 11. Responsif & Batasan

- Hanya ukuran desktop yang diobservasi; tampilan lain (tablet/mobile) tidak terverifikasi.
- Tidak ada formulir yang diisi, tidak ada login yang dicoba.
- Hero dibangun pinned full-screen seperti teramati (tinggi satu viewport, tetap di tempat saat scroll) — sesuai §8A #1.
- Menu Products dibangun sebagai menu yang terbuka instan saat "Products" diklik (tanpa transisi) — sesuai §8A #2.
- Halaman Capital dibangun sebagai view kedua dalam file yang sama, lengkap dengan kartu "Capital Offer" ("$30,000" / "$100,000", "30% Requested", "Available 70%").
- Bagian bawah homepage TIDAK dibangun — hanya §12, jangan direkonstruksi dari page data.
- Foto hero berupa blok placeholder netral berlabel.
- Semua tombol/tautan data-dead (tidak berfungsi); tidak ada elemen audio di build.
- Tidak ada banner cookie yang terlihat di situs ini — tidak ada yang dibangun.

## 12. Catatan — Tidak Terverifikasi / Hanya §12

- Bagian bawah homepage (global solution, logo partner, kartu produk, statistik, studi kasus, footer) TIDAK BISA diverifikasi lewat screenshot dalam sesi ini karena scroll tidak maju melewati hero yang pinned; item menu Products di §3 dan halaman Capital di §6 adalah satu-satunya konten di bawah hero yang terverifikasi dari screenshot — HANYA §12, TIDAK dibangun, TIDAK direkonstruksi dari page data.
- Footer homepage tidak tercapai — tidak ada teks footer yang dikutip, tidak dibangun.
- Judul halaman (title tag) homepage tidak dikutip verbatim dalam laporan — BELUM TERAMATI, tidak dikarang.
- Tidak ada banner cookie yang terlihat di screenshot mana pun.
- Durasi keyframe `optimizedMapScroll` tidak tercatat (tidak ada pemakaian `animation:` yang mengacu ke keyframe itu di CSS yang terambil) — lihat section INSPEKSI TERMINAL di prompt final.
- Nilai durasi generik dari CSS (token Chakra 100/150/200/300/400 ms, opacity 0,3 s ease-in-out) adalah nilai CSS situs, BUKAN klaim bahwa item §8A.1–5 punya durasi — kelima item §8A tetap "tidak tercatat" (lihat section INSPEKSI TERMINAL di prompt final).
