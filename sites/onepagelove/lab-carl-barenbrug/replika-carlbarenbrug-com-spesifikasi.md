# Spesifikasi Replika 1:1 — LAB — Cinder Press 79 — https://cinderpress79.example

Gabungan No. 549 (DPS batch 70, OnePageLove). Diobservasi live 28 Nov 2026 ~03:45–03:56 Makkah, browser cloud Env 1, desktop 1919×998, homepage dimuat 2×, di-scroll penuh atas–bawah (naik-turun diulang), hover 2× pada tautan "cinderpress79.example", satu halaman kedua dibuka (cinderpress79.example, eksternal). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie-consent modal yang menutupi halaman.

## 1. Identitas

- Nama situs: Cinder Press 79
- URL: https://cinderpress79.example
- Jenis: halaman lab/portofolio desainer multidisiplin — daftar proyek eksperimen/side project, satu homepage + halaman kedua eksternal (situs proyek pertama, cinderpress79.example).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

- Halaman sangat polos dan minimal, latar putih, dengan pembatas vertikal titik-titik tipis di antara dua kolom.
- Kolom kiri (sekitar sepertiga lebar) berisi teks proyek; kolom kanan (sekitar dua pertiga) berisi panel gambar persegi besar berwarna abu-abu pucat.
- Bilah atas: logo kecil bergaya piksel di kiri, tautan navigasi kecil di kanan.
- Tombol kecil "↑" menempel di kiri bawah.
- Urutan halaman: bilah atas — intro — proyek "Cinder Press 79 SUPPLY" — proyek "FORMFEELINGFUNCTION" — proyek "TALKJS" — proyek "MINIMALISSIMO" — proyek "MINIMALISM.COM".

## 3. Warna

- Latar putih; teks hitam.
- Pembatas vertikal berupa garis titik-titik tipis.
- Panel gambar kanan abu-abu pucat saat masih loading.
- Tautan "Visit cinderpress79.example" berwarna merah dan bergaris bawah.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Intro memakai huruf sans-serif polos kecil.
- Judul proyek memakai huruf serif yang lebih besar.
- Isi proyek dan daftar memakai huruf monospace bergaya mesin ketik.
- Judul proyek tampil huruf kapital semua.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Dua kolom: teks kiri sekitar sepertiga, galeri kanan sekitar dua pertiga, dipisah pembatas vertikal titik-titik.
- Kolom teks kiri menempel (sticky) sementara galeri kanan berganti per langkah scroll; teks proyek berikutnya baru muncul setelah galeri proyek sebelumnya selesai di-scroll.
- Bilah atas tipis; tombol "↑" menempel di kiri bawah.
- Panel gambar kanan berbentuk persegi besar.

## 6. Komponen

- Tautan teks saja: "Visit cinderpress79.example", "Visit formfeelingfunction.com", "Visit talkjs.com" (merah, bergaris bawah).
- Tombol "↑" menempel di kiri bawah (back-to-top).
- Galeri gambar kanan per proyek (Cinder Press 79 Supply: beberapa gambar, termasuk satu video — lihat §11).
- Tidak ada tombol lain yang terlihat.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Bilah atas: "Cinder Press 79" (logo bergaya piksel) / "LAB" / "INDEX" / "ABOUT" / "WORK"
- "Cinder Press 79 is a multidisciplinary designer focused on digital interfaces and identities. In the LAB he experiments with ideas and side projects. A selection of previous projects:"
- "Cinder Press 79 SUPPLY"
- "Cinder Press 79 Supply is a Swiss-influenced design studio creating digital tools for visual creators. What began as a catalogue of photorealistic Photoshop mockups is now evolving into a browser-based mockup editor for customising and exporting high-quality 3D product visuals directly from the web. Alongside this, Cinder Press 79 Supply also develops modular Framer components for no-code website building."
- "• creative direction" / "• web design" / "• UX design" / "• copywriting" / "• research and development" / "• product development" / "• communications"
- "Visit cinderpress79.example"
- "FORMFEELINGFUNCTION"
- "FormFeelingFunction is a study of typography's relationship to form and feeling, presented as an interactive tool that generates abstract posters based on a selection of typefaces. The goal was to show that type is more than a means of communication; it's a means of expression."
- "Visit formfeelingfunction.com"
- "TALKJS"
- "TalkJS is a messaging API with built-in UI that helps companies add chat to their product. I worked together with the TalkJS team to redesign their website and help them reposition their brand to align with a wider set of B2B products."
- "Visit talkjs.com"
- "MINIMALISSIMO"
- "MINIMALISM.COM"

Galeri Cinder Press 79 Supply (gambar yang terlihat setelah reload dan scroll):

- Laptop di atas latar pucat menampilkan grid gelap berisi tile produk.
- Hoodie hitam bertuliskan "Cinder Press 79".
- Laptop dan smartwatch menampilkan "00 20".
- Muka jam dan ponsel menampilkan dua lingkaran gradien abu-abu, lencana "Made in Framer", dan teks "099-004.framer.website".
- Gambar ponsel menampilkan teks "Loader Cinder Press 79" dan "BUY FOR $1".

## 8. Animasi

- Scroll-driven image swap: saat teks proyek kiri tetap di tempat, gambar kanan berganti pada tiap langkah scroll (grid laptop → hoodie → jam/laptop → jam/ponsel, dan seterusnya); teks proyek berikutnya baru muncul setelah galeri itu selesai di-scroll. Perubahan yang sama terlihat saat scroll naik maupun turun.
- Hover 2× pada tautan merah "cinderpress79.example": tidak ada perubahan terlihat yang tertangkap di screenshot (tetap merah dan bergaris bawah, dengan pointer di atasnya).
- Load: panel gambar kanan berupa persegi abu-abu pucat kosong pada load pertama; gambar ter-render setelah reload dan scroll.
- Tidak ada durasi animasi yang terukur dari observasi browser — semua durasi "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing | Keterangan |
| 1 | Scroll-driven image swap — panel gambar kolom kanan | Terverifikasi | tidak tercatat | Teks kiri tetap, gambar kanan berganti tiap langkah scroll; terlihat di kedua arah scroll |
| 2 | Hover — tautan "cinderpress79.example" | BELUM TERAMATI | tidak tercatat | Di-hover 2×; tidak ada perubahan terlihat yang tertangkap |
| 3 | Load — panel gambar kolom kanan | BELUM TERAMATI | tidak tercatat | Persegi abu-abu pucat kosong pada load pertama, gambar ter-render setelah reload dan scroll; ini pemuatan gambar, bukan gerakan terverifikasi |

Terverifikasi: 1 animasi. Belum teramati: 2 animasi.

## 9. Halaman kedua

- Situs proyek pertama, eksternal, URL saja (isinya tidak diobservasi): https://cinderpress79.example ("Visit cinderpress79.example").

## 10. Responsif

- Hanya ukuran desktop yang dicek (viewport 1919×998). Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- "BUY FOR $1" ada di DALAM gambar produk (galeri Cinder Press 79) — di build, teks itu dibangun sebagai teks caption gambar seperti terlihat, dan dicatat di sini. Ini bukan harga dari teks situs itu sendiri: tidak ada harga yang tercantum dalam teks situs.
- Image swap ikut scroll di build diimplementasikan sebagai galeri yang berganti mengikuti posisi scroll (teks kiri menempel, panel kanan berganti per langkah scroll) — stand-in/simulasi dengan nilai aktual: pergantian mengikuti posisi scroll, tanpa durasi (durasi "tidak tercatat" di §8A). Tidak ada transisi berdurasi yang dipakai.
- Panel gambar di build memakai placeholder berlabel "[GAMBAR] ..." — bukan foto asli.
- Galeri Cinder Press 79 Supply menurut inspeksi terminal berisi 35 tag gambar dan 1 video (compare-slider.mp4, muted loop autoplay); di build video itu diganti placeholder still berlabel "Video placeholder — compare slider" tanpa pemutaran.
- H1 di HTML mentah (inspeksi terminal) berisi tautan "Cinder Press 79 LAB" dan span "PRODUCT DESIGN AND CREATIVE DIRECTION" — teks itu tidak dikutip sebagai teks terlihat di screenshot, jadi hanya dicatat di sini.
- Satu-satunya durasi terminal (.2s) adalah milik tooltip gambar, BUKAN image swap — TIDAK dipetakan ke §8A dan TIDAK dipakai sebagai gerakan di build; nilai itu hanya tercatat di section INSPEKSI TERMINAL pada prompt final.
- Mekanisme swap menurut inspeksi terminal bekerja lewat position:sticky pada kolom teks kiri — pergantian gambar mengikuti posisi scroll, bukan transisi berdurasi.
- Tidak ada harga dalam teks situs; satu-satunya harga yang terlihat adalah "BUY FOR $1" di dalam gambar produk.

## 12. Yang TIDAK direplika / tidak teramati

- Isi (body) proyek MINIMALISSIMO dan MINIMALISM.COM berada di bawah posisi scroll yang tertangkap penuh dan tidak dikutip — hanya judulnya yang tercatat di §7; tidak dibangun isinya.
- Isi halaman cinderpress79.example (eksternal): tidak diobservasi — URL saja.
- Satu slot gambar tetap berupa panel abu-abu pucat polos saat masih loading di satu screenshot — keadaan loading itu tidak direplika.
- Tautan navigasi bilah atas sebagian terpotong di tepi kanan pada satu screenshot ("…LAB …INDEX …ABOUT") — teks dikutip lengkap sesuai laporan; keadaan terpotong tidak direplika.
- Judul "FORMFEELINGFUNCTION" sempat terlihat terpotong ("FORMFEELING") di batas scroll pada satu screenshot — dikutip lengkap; keadaan terpotong tidak direplika.
- Foto-foto galeri asli: aset gambar, tidak direplika sebagai gambar; build memakai placeholder berlabel.
- Tidak ada cookie modal, pop-up, atau chat widget yang terlihat di screenshot; tidak ada yang dibangun.
