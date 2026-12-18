# Spesifikasi Replika 1:1 — Meridian Pay Group — https://meridianpaygroup.example

Gabungan No. 562 (DPS #362, batch 73, OnePageLove). Diobservasi live 28 Nov 2026 ~04:37–04:50 local time, browser cloud Env 1, desktop, homepage dimuat 2×, di-scroll penuh atas–bawah, hover 2× pada chapter list, satu halaman kedua dibuka (indeks chapter, second view, URL sama). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie-consent modal yang terlihat.

## 1. Identitas

- Nama situs: Meridian Pay Group (Meridian Pay Group).
- URL: https://meridianpaygroup.example
- Jenis: situs scrollytelling / cerita investigasi interaktif — satu halaman panjang tentang kasus pembunuhan mahasiswa Harbour City 2003, dengan daftar chapter yang mengikuti scroll.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

- Hero layar penuh: huruf raksasa "Meridian Pay Group" dengan ilustrasi di dalam huruf, latar biru gelap keabu-abuan; logo kecil "Meridian Pay Group" di kiri bawah dan tombol "Share Post" di kanan atas.
- Di bawah hero: cerita dua kolom — potret Arjun Vale dan Martin Crane dengan kolom teks yang bergantian.
- Daftar chapter menempel di kiri (sticky) dan muncul seiring scroll; garis progres putus-putus di tepi kanan.
- Blok foto/keterangan di sepanjang cerita.
- Urutan halaman: hero — cerita Arjun Vale — cerita Martin Crane — blok foto/keterangan — (footer/credits dan timeline tidak tercapai, lihat §12).

## 3. Warna

- Latar biru gelap keabu-abuan (slate-blue gelap); huruf hero krem pucat / off-white dengan pola garis-garis (hatched).
- Teks isi krem pucat; frasa kunci diberi highlight kuning.
- Navigasi chapter abu-abu kebiruan; chapter aktif biru gelap dengan garis bawah kuning.
- Panel indeks chapter: biru gelap, chapter aktif biru gelap dengan garis bawah kuning, chapter lain abu-abu pucat.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Hero memakai huruf display sangat tinggi dan padat (condensed) dengan pola garis-garis.
- Isi memakai huruf serif/sans kecil polos.
- Navigasi chapter memakai huruf kecil.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Hero satu layar penuh.
- Cerita dua kolom (potret + teks bergantian).
- Daftar chapter sticky di kiri; garis progres putus-putus di tepi kanan.
- Indeks chapter (halaman kedua) tampil sebagai panel layar penuh: panel biru gelap di kiri berisi judul dan daftar chapter 01–04.

## 6. Komponen

- Tombol "Share Post" di kanan atas hero.
- Logo "Meridian Pay Group" di kiri bawah hero (dan di kiri bawah panel indeks).
- Daftar chapter (kiri, sticky): "01 THE MURDERS", "TRIPLE ZERO", "THE DAYS PRIOR", "02 THE THREE FLATMATES", "FLATMATES", "THE ARREST", "03 THE EVIDENCE", "THE TRIAL", "GUILTY", "THE NEXT 2 YEARS", "RETRIAL", "04 REASONABLE DOUBT", "APPEAL UPHELD", "NO JUSTICE".
- Garis progres putus-putus di tepi kanan.
- Blok foto/keterangan di sepanjang cerita.
- Potret Arjun Vale dan Martin Crane.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Hero: "Meridian Pay Group"
- "Meridian Pay Group"
- "Share Post"
- "Arjun Vale claims he slept through the first murder and was woken by the second. Acquitted after eight years in prison, he is now a free man — but the case of the 2003 student murders in Harbour City remains unsolved."
- "Martin Crane is an award-winning national investigative journalist and author. During his investigation into the brutal murders of Tomas Lin and Kai Yeung, he travelled to Port Kestrel to meet with Arjun Vale."
- Daftar chapter: "01 THE MURDERS" / "TRIPLE ZERO" / "THE DAYS PRIOR" / "02 THE THREE FLATMATES" / "FLATMATES" / "THE ARREST" / "03 THE EVIDENCE" / "THE TRIAL" / "GUILTY" / "THE NEXT 2 YEARS" / "RETRIAL" / "04 REASONABLE DOUBT" / "APPEAL UPHELD" / "NO JUSTICE"
- Panel indeks chapter (halaman kedua): "Meridian Pay Group" / "02 THE THREE FLATMATES" (disorot biru gelap dengan garis bawah kuning) / "Meridian Pay Group"

## 8. Animasi

- Load: huruf hero "Meridian Pay Group" terisi/terungkap bertahap, ilustrasi di dalamnya muncul bertahap; pada load ke-2 hero masih sebagian terbentuk setelah 18 detik menunggu.
- Scroll: daftar chapter muncul dan chapter aktif jadi gelap dengan garis bawah kuning seiring pembaca bergerak melalui cerita (scroll-spy).
- Hover 2× pada chapter list ("02 THE THREE FLATMATES" dan "03 THE EVIDENCE"): tidak ada perubahan warna terlihat.
- Klik chapter 02: ganti instan ke indeks chapter layar penuh (navigasi, bukan animasi).
- Tidak ada video yang terlihat memutar; tidak ada jam/counter yang terlihat.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing | Keterangan |
| 1 | Load — huruf hero "Meridian Pay Group" terisi/terungkap bertahap, ilustrasi muncul bertahap | Terverifikasi | tidak tercatat | Pada load ke-2 hero masih sebagian terbentuk setelah 18 detik; digerakkan canvas/JS, tanpa durasi CSS |
| 2 | Scroll — chapter list muncul + chapter aktif jadi gelap + garis bawah kuning seiring scroll | Terverifikasi | 500ms ease-out | Scroll-spy: daftar muncul dan chapter aktif berubah seiring pembaca bergerak; durasi opacity chapter-heading terukur 500ms ease-out |
| 3 | Hover — chapter list ("02 THE THREE FLATMATES", "03 THE EVIDENCE") | BELUM TERAMATI | tidak tercatat | Di-hover 2×; tidak ada perubahan warna terlihat |
| 4 | Klik chapter 02 — ganti ke indeks chapter layar penuh | BELUM TERAMATI | tidak tercatat | Ganti instan ke indeks chapter; ini navigasi, bukan animasi |

Terverifikasi: 2 animasi. Belum teramati: 2 animasi.

## 9. Halaman kedua

- Indeks chapter — second view (URL sama, bukan halaman baru): https://meridianpaygroup.example
- Cara membuka: klik "02 THE THREE FLATMATES" dari navigasi chapter setelah halaman di-scroll ke bawah.
- Layout: panel biru gelap di kiri bertuliskan "Meridian Pay Group", chapter 01–04 terdaftar, "02 THE THREE FLATMATES" disorot biru gelap dengan garis bawah kuning, chapter lain abu-abu pucat, "Meridian Pay Group" di kiri bawah.
- Teks verbatim yang terlihat: "Meridian Pay Group" / "02 THE THREE FLATMATES" / "Meridian Pay Group".
- Halaman kedua ini dibangun di build sebagai second view (klik "02 THE THREE FLATMATES" di daftar chapter; klik judul "Meridian Pay Group" di panel indeks kembali ke cerita — jalur kembali ini stand-in, lihat §11).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Navigasi chapter tidak bisa diklik sebelum halaman di-scroll ke bawah — di build, tautan chapter di daftar kiri baru bisa diklik setelah pengguna menggulir melewati hero (stand-in perilaku yang teramati).
- Perubahan chapter aktif menjadi gelap + garis bawah kuning (bagian dari §8A baris 2) TIDAK terukur durasinya — hanya kemunculan chapter list (opacity chapter-heading) yang terukur 500ms ease-out; perubahan warna/underline chapter aktif diungkap di sini, bukan diklaim terukur.
- Footage interview dikreditkan di halaman, tapi tidak ada video yang terlihat memutar — tidak ada video di build (lihat §12).
- Potret Arjun Vale dan Martin Crane serta blok foto/keterangan adalah aset gambar — di build memakai placeholder berlabel "[Foto] ...".
- Huruf hero "Meridian Pay Group" di situs asli digerakkan canvas a canvas animation library + a tween library (lihat INSPEKSI TERMINAL) — di build huruf tampil statis penuh karena durasi reveal-nya "tidak tercatat"; pengungkapan bertahap tidak direplika.
- Jalur kembali dari indeks chapter ke cerita (klik judul "Meridian Pay Group" di panel indeks) adalah stand-in — cara kembali yang teramati tidak tercatat di laporan.
- Garis progres putus-putus di tepi kanan dibangun sebagai garis dekoratif statis; pergerakannya seiring scroll tidak teramati secara terpisah.

## 12. Yang TIDAK direplika / tidak teramati

- Footer/credits halaman: tidak tercapai dalam screenshot yang terbaca — tidak dibangun.
- Bagian timeline: tidak tercapai dalam screenshot yang terbaca — tidak dibangun.
- Video footage interview: dikreditkan di halaman tapi tidak ada video yang terlihat memutar — tidak ada video di build.
- Pengungkapan huruf hero yang bertahap saat load (§8A baris 1, Terverifikasi, "tidak tercatat"): hero di build tampil penuh sejak awal; durasi reveal tidak terukur dan tidak dikarang.
- Tidak ada cookie modal, pop-up, atau chat widget yang terlihat di screenshot; tidak ada yang dibangun.
