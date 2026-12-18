# Prompt Final Replika 1:1 — Oakhaven Studio Group

- **URL:** https://oakhavenstudiogroup.example
- **JENIS SITUS:** Portfolio pribadi satu layar (brand designer)
- **Tanggal observasi:** 28 Nov 2026, ~00:28–00:35 +03 (live browser Env 1, load 2×, desktop)
- **Sumber:** laporan inspeksi DPS batch-50-dps-siteinspire (laporan-inspeksi-batch-50-dps.md) + terminal-inspeksi-batch-50.md + replika-summermcclure-xyz-spesifikasi.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

# PERAN

Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, dan membangun ulang website agar sama persis 1:1 dengan aslinya.

# TUJUAN

Bangun ulang website Oakhaven Studio Group (https://oakhavenstudiogroup.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Bangun HANYA dari spesifikasi di bawah ini. Jangan membuka situs asli lagi untuk "menambah-nambah" di luar spesifikasi.

# ATURAN DASAR

1. SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil, jangan ubah tanda baca. Teks yang aslinya huruf kapital semua tetap huruf kapital semua.
2. JANGAN PERBAIKI TYPO/EJAAN ASLI. "I'm an brand designer" dan "dabbles in in illustration" disalin persis seperti di spesifikasi.
3. JANGAN UBAH ANGKA, HARGA, TANGGAL. Angka disalin persis seperti di spesifikasi.
4. JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau hiasan lain yang tidak ada di spesifikasi. JANGAN buat footer karangan — footer halaman About hanya "About ↗" / "Fun ↗" / "Instagram ↗" dan "© 2025 Oakhaven Studio Group", seperti di spesifikasi.
5. JANGAN UBAH MODEL INTERAKSI. Load fade-in (layar putih kosong lalu konten muncul sekaligus); stiker/label hilang setelah scroll/hover dengan pemicu yang tidak dipastikan — bangun state awal lengkap + state berubah saat scroll, dan catat ketidakpastian pemicu.
6. JANGAN UBAH ARSITEKTUR HALAMAN. Situs ini DUA HALAMAN: homepage + About. Jangan jadikan satu halaman.
7. JANGAN PINDAH ELEMEN.
8. JANGAN UBAH BERAT FONT. Kalau aslinya medium, jangan dibuat extra-bold.
9. JANGAN BEKUKAN ANIMASI TRANSIEN. Load fade-in harus terjadi; stiker/label harus bisa hilang.
10. ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Deskripsikan ilustrasi asli sedetail mungkin; kalau harus memakai pengganti, catat itu sebagai perbedaan di laporan verifikasi.
11. JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
12. JANGAN PERNAH mengarang kode hex warna atau nama font. Warna dan font hanya deskripsi kata-kata; kalau tidak terpublikasi tulis "described, no hex published". Hex/font di prompt ini SAH hanya di section INSPEKSI TERMINAL dan hanya yang terukur dari CSS situs.
13. Durasi/easing animasi HANYA kalau teramati dan terverifikasi; kalau tidak, tulis "tidak tercatat" — jangan karang milidetik.
14. Yang BELUM TERAMATI tetap BELUM TERAMATI — jangan diisi dengan tebakan. Pemicu hilangnya stiker/label (scroll, hover, atau berwaktu) TIDAK dipastikan — jangan pilih satu sebagai fakta.
15. KONTRADIKSI DICATAT APA ADANYA DI KEDUA SISI. Perbedaan footer homepage vs halaman About dicatat apa adanya, jangan "dirapikan".
16. Teks terpotong ditulis apa adanya (jangan dilengkapi). Teks tampil di build = copy situs saja, tanpa catatan Indonesia/meta — "[terpotong]", "Catatan:" dll. JANGAN muncul sebagai teks tampil.
17. Banner cookie/persetujuan TIDAK PERNAH direplika di build. Pop-up newsletter/diskon + chat widget hanya §12. Footer newsletter ASLI yang memang bagian halaman BOLEH dibangun.

# SPESIFIKASI

# Spesifikasi Replika 1:1 — Oakhaven Studio Group

- **URL:** https://oakhavenstudiogroup.example
- **JENIS SITUS:** Portfolio pribadi satu layar (brand designer)
- **Tanggal observasi:** 28 Nov 2026, ~00:28–00:35 +03 (live browser Env 1, load 2×, desktop)
- **Sumber:** laporan inspeksi DPS batch-50-dps-siteinspire (laporan-inspeksi-batch-50-dps.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Oakhaven Studio Group
- URL: https://oakhavenstudiogroup.example
- Jenis situs: Portfolio pribadi satu layar (brand designer)
- Tanggal observasi: 28 Nov 2026
- Page title homepage: tidak tercatat di laporan.
- Page title halaman kedua: tidak tercatat di laporan.

## 2. PETA SITUS

- Dua halaman yang teramati: homepage (https://oakhavenstudiogroup.example) dan About (https://oakhavenstudiogroup.example).
- Halaman kedua: About — dicapai dari tautan footer "About ↗".
- Tautan footer "Fun ↗" (homepage): tujuan BELUM TERAMATI (tidak diklik).
- Tautan footer "Instagram ↗", "Twitter ↗", "LinkedIn ↗", "Email ↗": tujuan BELUM TERAMATI (tidak diklik).
- Tautan "Smith & Diction." di body: tujuan BELUM TERAMATI (tidak diklik).

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Halaman: latar abu-abu-hijau pucat.
- Teks: hitam.
- Starburst: kuning terang.
- Oval: merah terang.
- Garis gambar tangan (panah): hitam tipis.
- Bentuk halaman About: starburst kuning, oval merah terang, kotak biru-hijau pucat.

## 4. TIPOGRAFI

(described, no font names published)

- Headline "Hi, I'm Oakhaven Studio Group.": sangat besar, serif kontras tinggi dengan serif besar.
- Body dan tautan footer: sans-serif polos kecil, hitam.
- Heading halaman About "ABOUT": huruf kapital.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Satu layar penuh: hero + footer, tanpa navigation bar, tanpa section di bawah hero.
- Headline besar di tengah-kiri; starburst kuning di kanan huruf "S" pada kata "Oakhaven Studio Group".
- Teks body di bawah headline, di tengah.
- Panah gambar tangan tipis hitam di bawah-kiri, menunjuk ke atas-kanan.
- Label kecil hitam "LIKE THE SEASON" di bawah starburst kuning dan "OR THE SAUSAGE" di bawah oval merah di kiri bawah (hanya pada tampilan awal).
- Ikon tangan/peace-sign kecil hitam-putih di tengah bawah.
- Footer: dua kolom tautan di kiri bawah, "© 2025 Oakhaven Studio Group" di kanan bawah.
- Scroll satu layar penuh ke bawah tidak menampilkan konten lebih lanjut — tampilan hero/footer yang sama tetap terlihat.
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://oakhavenstudiogroup.example)
1. Headline — "Hi, I'm Oakhaven Studio Group." + starburst kuning
2. Teks body — "I'm an brand designer based in the mountains of Virginia, currently working with the fine folks at Smith & Diction." [sic]
3. Panah gambar tangan (menunjuk ke atas-kanan)
4. Label "LIKE THE SEASON" / "OR THE SAUSAGE" + oval merah (tampilan awal saja)
5. Ikon tangan/peace-sign kecil (tengah bawah)
6. Footer — kolom tautan kiri bawah, "© 2025 Oakhaven Studio Group" kanan bawah

### Halaman About (https://oakhavenstudiogroup.example)
1. Heading — "ABOUT" (kiri atas)
2. Teks body (kiri)
3. Kolom kanan — "PAST CLIENTS" + daftar klien
4. Tiga bentuk warna besar di tengah — starburst kuning "INSTAGRAM" (miring), oval merah terang "EMAIL", kotak biru-hijau pucat miring "LINKEDIN"
5. Footer — hanya "About ↗" / "Fun ↗" / "Instagram ↗" kiri bawah dan "© 2025 Oakhaven Studio Group" kanan bawah

## 7. PER SECTION

### 7.1 Headline / hero (homepage)
- Verbatim: "Hi, I'm Oakhaven Studio Group." — headline serif hitam sangat besar, di tengah-kiri, di atas latar abu-abu-hijau pucat.
- Di kanan huruf "S" pada kata "Oakhaven Studio Group" ada starburst kuning multi-titik.
- Di bawah headline, di tengah:
  - "I'm an brand designer based in the mountains of Virginia, currently working with the fine folks at Smith & Diction." [sic: "an brand" — typo seperti terlihat]
  - "Smith & Diction." bergaris bawah titik-titik (dotted underline) dan merupakan tautan.
- Di bawah-kiri ada panah gambar tangan tipis hitam yang melengkung menunjuk ke atas-kanan.
- Pada tampilan awal (load pertama) dua label kecil hitam juga terlihat: "LIKE THE SEASON" di bawah starburst kuning, dan "OR THE SAUSAGE" di bawah oval merah di kiri bawah.
- Ikon tangan/peace-sign kecil hitam-putih ada di tengah bawah.
- Headline "Hi, I'm Oakhaven Studio Group." bisa diklik.

### 7.2 Footer (homepage)
- Kiri bawah, kolom pertama: "About ↗" / "Fun ↗" / "Instagram ↗".
- Kiri bawah, kolom kedua: "Twitter ↗" / "LinkedIn ↗" / "Email ↗".
- Kanan bawah: "© 2025 Oakhaven Studio Group".
- Tautan footer semuanya memakai panah kecil ke arah timur-laut (↗).

### 7.3 Halaman About (https://oakhavenstudiogroup.example)
- Latar abu-abu-hijau pucat yang sama dan footer yang sama (dengan isi footer yang berbeda, lihat 7.4).
- Heading kiri atas, verbatim: "ABOUT".
- Teks body, verbatim:
  - "I'm a multidisciplinary designer who dabbles in in illustration, branding, typography, sticker making, neon sign designing, cookie embossing, and whatever else I can get my hands on. More than anything, I'm interested in learning new mediums and new ways of thinking." [sic: "in in" — seperti terlihat]
- Kolom kanan, verbatim: "PAST CLIENTS" / "Axe" / "Buffalo Wild Wings" / "CarMax" / "Coinbase" / "DoorDash" / "Hanes" / "Happy Egg" / "Oreo" / "Old Navy" / "Perplexity" / "Ritz" / "Snapchat" / "UPS" / "+"
- Tiga bentuk warna besar di tengah: starburst kuning bertuliskan "INSTAGRAM" (miring), oval merah terang bertuliskan "EMAIL", dan kotak biru-hijau pucat miring bertuliskan "LINKEDIN".
- Scroll tidak menampilkan konten lebih lanjut.

### 7.4 Footer halaman About
- Kiri bawah hanya: "About ↗" / "Fun ↗" / "Instagram ↗".
- Kanan bawah: "© 2025 Oakhaven Studio Group".
- Kolom kedua footer homepage ("Twitter ↗" / "LinkedIn ↗" / "Email ↗") TIDAK ada di halaman About — perbedaan ini tercatat apa adanya, seperti teramati.

### 7.5 Kontradiksi di situs ini (dicatat apa adanya, kedua sisi)
- Tidak ada kontradiksi internal yang tercatat di laporan untuk situs ini.
- Perbedaan footer homepage vs halaman About (kolom kedua tautan ada di homepage, tidak ada di About) dicatat di 7.4 — itu perbedaan antar halaman, bukan kontradiksi dalam satu halaman.

## 8. KOMPONEN & INTERAKSI

- Homepage satu layar; tidak ada navigation bar; tidak ada section di bawah hero.
- Scroll satu layar penuh ke bawah tidak menampilkan konten lebih lanjut.
- Headline "Hi, I'm Oakhaven Studio Group." bisa diklik (tujuan klik BELUM TERAMATI).
- Tautan footer: About, Fun, Instagram, Twitter, LinkedIn, Email — semuanya dengan panah ↗.
- "Smith & Diction." di body adalah tautan (garis bawah titik-titik).
- Bentuk warna halaman About (INSTAGRAM / EMAIL / LINKEDIN) adalah tautan.
- Tidak ada form, tidak ada pencarian, tidak ada harga.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Load fade-in — seluruh halaman (headline, star, teks, footer) muncul sekaligus setelah layar putih kosong | Load / reload — homepage | Terverifikasi | tidak tercatat |
| 2 | Sticker/label disappearance — label "LIKE THE SEASON" / "OR THE SAUSAGE" dan oval merah hilang; starburst membesar/terpotong di atas | Scroll dan/atau hover headline — homepage | Terverifikasi | tidak tercatat |
| 3 | Hover pada headline "Hi, I'm Oakhaven Studio Group." — tidak ada perubahan warna, garis bawah, atau tooltip yang terlihat di screenshot setelah hover | Hover — homepage | BELUM | tidak tercatat |
| 4 | Scroll-reveal, carousel, marquee, atau animasi bergerak lain — tidak ada yang terlihat; ikon tangan kecil tidak terlihat bergerak | Homepage | BELUM | tidak tercatat |

Terdokumentasi: 2 gerakan. Belum: 2 gerakan/elemen.

Catatan §8A No. 2: apakah hilangnya label/stiker disebabkan scroll, hover, atau fade berwaktu TIDAK dapat dipisahkan dari screenshot. Di replika, dibangun state awal lengkap (label + oval merah + starburst utuh) dan state berubah saat scroll (label + oval hilang, starburst membesar/terpotong di atas); ketidakpastian pemicu dicatat di §11.

## 9. ALUR

1. Load halaman → layar putih kosong seluruhnya, lalu seluruh konten muncul sekaligus (headline, star, teks, footer, label, oval).
2. Scroll ke bawah (dan/atau hover headline) → label "LIKE THE SEASON" / "OR THE SAUSAGE" dan oval merah hilang; starburst membesar/terpotong di atas.
3. Klik "About ↗" di footer → halaman About (https://oakhavenstudiogroup.example).
4. Di halaman About: klik bentuk "INSTAGRAM" / "EMAIL" / "LINKEDIN" → tautan terkait (tujuan BELUM TERAMATI).
5. Alur tautan "Fun ↗", "Instagram ↗", "Twitter ↗", "LinkedIn ↗", "Email ↗", "Smith & Diction.": BELUM TERAMATI (tidak diklik).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.
- Ukuran viewport tidak tercatat di laporan inspeksi.
- Tidak ada klaim responsif yang diuji.

## 11. YANG TIDAK ADA

- Tidak ada navigation bar.
- Tidak ada section di bawah hero; tidak ada konten tambahan saat scroll.
- Tidak ada harga, tidak ada form, tidak ada pencarian.
- Tidak ada banner cookie di halaman yang dikunjungi (tidak ada tombol Accept/Allow yang diklik).
- Tidak ada scroll-reveal, carousel, marquee, atau animasi bergerak lain yang terlihat.

## 12. YANG BELUM PASTI

- Durasi load fade-in: tidak tercatat.
- Pemicu hilangnya stiker/label ("LIKE THE SEASON" / "OR THE SAUSAGE", oval merah): scroll, hover, atau fade berwaktu — tidak dapat dipisahkan dari observasi; dicatat sebagai ketidakpastian, bukan ditebak.
- Durasi hilangnya stiker/label: tidak tercatat.
- Efek hover pada headline: BELUM (tidak ada perubahan yang terlihat).
- Tujuan klik headline "Hi, I'm Oakhaven Studio Group.": BELUM TERAMATI.
- Tujuan tautan "Fun ↗", "Instagram ↗", "Twitter ↗", "LinkedIn ↗", "Email ↗", "Smith & Diction.": BELUM TERAMATI.
- Nama font headline & body situs; ukuran H1; container/grid: tidak tercatat (lihat INSPEKSI TERMINAL di prompt.md).
- Page title homepage dan halaman About: tidak tercatat di laporan.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Durasi / easing semua animasi: tidak tercatat.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

(Sumber: terminal-inspeksi-batch-50.md, situs 446 — Oakhaven Studio Group. Nilai di bawah ini HANYA yang terukur dari CSS/HTML situs; yang tidak ketemu tetap "tidak tercatat".)

- Platform: Readymag (data-project 3345522; konten di-render JS via `viewer.js`).
- Homepage: **96.400 byte** (HTTP 200). CSS: **1 file**, `viewer.css` 183.976 byte, total **183.976 karakter**.
- Font: **tidak tercatat** untuk font situs (headline/konten tidak ada di HTML mentah; `viewer.css` hanya berisi stack generik Readymag: `-apple-system/system-ui`, `Charter, Times New Roman`, `Nobel-RM`, `Roboto`, `Source Sans Pro` — tidak dapat diatribusikan ke headline situs). Tidak ada file woff2 di HTML.
- Warna token: **tidak tercatat** (tidak ada variabel `--*` situs; hex di HTML hanya `#282828` 1× dan `#A2A2A2` 1×).
- Durasi & easing (semua dari `viewer.css` — CSS viewer generik Readymag, BUKAN animasi situs):

| elemen | durasi | easing | sumber |
|---|---|---|---|
| transition umum (transform/opacity/visibility) | .2s / .3s / .4s / .45s / .6s | ease / ease-in-out / cubic-bezier(.56,.86,.59,1) | viewer.css |
| `dot-anim` (loading dots) | 2.4s infinite steps(1) | steps(1) | viewer.css |
| `loader` / `preloader_rotation` | 1.5s / 1.3s linear infinite | linear | viewer.css |
| `spin` | .8s / 1s linear infinite | linear | viewer.css |
| `shake` | .5s | linear | viewer.css |
| `move` | 1.2s infinite alternate | tidak tercatat | viewer.css |

- Easing tersering di viewer.css: ease-out 89×, ease-in-out 80×, ease 79×, cubic-bezier(.56,.86,.59,1) 10×.
- Keyframes: `dot-anim`, `formsloadingindicatoranimation`, `loader`, `move`, `preloader_rotation`, `preloading_rotation`, `shake`, `soundcite-spin`, `spin` — semuanya milik viewer/loader Readymag.
- Layout & mobile: H1 **tidak tercatat di HTML mentah** ("Hi, I'm Oakhaven Studio Group." tidak ditemukan); tidak ada class `max-w-*` / `grid-cols-*`; breakpoint: `@media screen and (max-width: 768px)` 1×, variabel `--min-desktop-width: 1024px`. Radius tersering: 50% 8×, 4px 7×, 8px 6× (generik viewer). Font-size tersering: 16px 13×, 12px 12×, 14px 10× (generik viewer).
- Terkait §8A laporan:
  - Load fade-in: **tidak tercatat** — durasi fade tidak ada di CSS maupun HTML; konten muncul lewat JS Readymag.
  - Sticker/label disappearance ("LIKE THE SEASON" / "OR THE SAUSAGE", starburst, oval merah): **tidak tercatat** — label tidak ada di HTML mentah; tidak ada aturan opacity/transition yang dapat dipetakan ke elemen itu.
- Yang belum teramati: nama font headline & body situs; durasi load fade-in; durasi/trigger hilangnya stiker & label; ukuran H1; container/grid.
