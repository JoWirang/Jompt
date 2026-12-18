# Prompt Replika 1:1 — Civic Academy Plus — https://civicacademyplus.example

Buat replika 1:1 situs di atas sebagai SATU file index.html mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview). Ikuti spesifikasi di bawah ini persis.

ATURAN DASAR (tidak boleh dilanggar):
1. Teks disalin VERBATIM persis seperti di spesifikasi, termasuk typo, ejaan aneh, dan kata yang tersambung tanpa spasi. Jangan lengkapi teks yang terpotong.
2. Warna dideskripsikan dengan kata-kata saja. JANGAN karang kode hex warna dan JANGAN karang nama font. Di build, font-family hanya keluarga generik (sans-serif, serif, monospace).
3. Durasi animasi: pakai "tidak tercatat" kecuali spesifikasi mencatat durasi terukur. JANGAN karang angka durasi.
4. Banner cookie/persetujuan dan dialog pop-up TIDAK PERNAH direplika di build. Teksnya hanya ada di bagian 12 spesifikasi.
5. TANPA elemen audio di build. Video diganti placeholder berlabel tanpa pemutaran.
6. Tulis huruf kapital secara literal apa adanya; jangan pakai properti CSS yang mengubah kapitalisasi teks.
7. Teks yang hanya ada di data halaman (bagian 12) TIDAK masuk ke build.
8. Tabel per-animasi di bagian 8A harus direplika apa adanya; hanya animasi berstatus Terverifikasi yang diimplementasikan sebagai gerakan di build, sisanya tampil statis.
9. Halaman kedua yang eksternal didokumentasikan saja (URL), TIDAK dibangun. Halaman kedua internal (numpad) didokumentasikan di §9 dan juga TIDAK dibangun — build hanya homepage.

# Spesifikasi Replika 1:1 — Civic Academy Plus — https://civicacademyplus.example

Gabungan No. 550 (DPS batch 70, OnePageLove). Diobservasi live 28 Nov 2026 ~03:45–03:56 Makkah, browser cloud Env 1, desktop 1919×998, homepage dimuat 2×, di-scroll penuh atas–bawah, hover 2× pada tombol "Order Today $439 USD", satu halaman kedua dibuka (numpad, internal). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie-consent modal yang menutupi halaman.

## 1. Identitas

- Nama situs: Civic Academy Plus
- URL: https://civicacademyplus.example
- Jenis: situs produk keyboard mekanik (satu produk utama + halaman kedua numpad), satu homepage panjang + halaman kedua numpad internal.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

- Halaman hitam dengan teks putih.
- Bilah atas tipis: logo "Civic Academy Plus by work louder" di kiri, tautan tengah "keyboard" (bergaris bawah, aktif), "numpad", "keysets NEW", "lightswitch", "community", dan di kanan kolom email dengan tombol "Notify me".
- Hero: headline serif besar di atas foto/video besar keyboard, diikuti tombol order kuning-limau dan tautan "Already a customer?".
- Di bawah hero: tabel "Specifications", lalu bagian fitur hitam yang sangat panjang (satu caption muncul satu per satu sementara foto-foto keyboard besar berganti), lalu kapsul footer oranye dan footer hitam.
- Urutan halaman: bilah atas — hero — Specifications — bagian fitur — kapsul footer oranye — footer.

## 3. Warna

- Halaman hitam; teks putih.
- Tombol order kuning-limau dengan teks hitam.
- Kapsul footer oranye.
- Tombol "Notify me" gelap.
- Foto hero: keyboard perak dengan dua Civic Academy Plus putar hitam, tombol escape/panah oranye, dan layar kecil berwarna menampilkan "9:00".
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Headline utama memakai huruf serif besar.
- Isi dan tabel memakai huruf sans-serif polos kecil.
- Tautan "keyboard" di bilah atas bergaris bawah (aktif).
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu kolom penuh lebar; hero terpusat.
- Tabel "Specifications" dua kolom (label — nilai).
- Bagian fitur hitam sangat panjang: satu caption tampil pada satu waktu di area hitam sementara foto besar berganti mengikuti scroll.
- Kapsul footer oranye membulat lebar, lalu footer hitam.

## 6. Komponen

- Tombol "Order Today $439 USD" (pill kuning-limau).
- Kolom email "your email address" dengan tombol "Notify me" (bilah atas dan footer).
- Tautan teks "Already a customer? Manage your order".
- Tabel "Specifications" (10 baris).
- Kapsul footer: "Get one while you can." / "Order now.".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Bilah atas: "Civic Academy Plus by work louder" / "keyboard" / "numpad" / "keysets NEW" / "lightswitch" / "community" / "your email address" / "Notify me"
- "In a world of keyboards that are all the same, we made one that's nothing like the others."
- "Order Today $439 USD"
- "Already a customer? Manage your order"
- Foto hero (still dari elemen video yang melaporkan "Unable to play media"): keyboard perak difoto miring, dengan dua Civic Academy Plus putar hitam, tombol escape/panah oranye, dan layar kecil berwarna menampilkan "9:00"
- "Specifications"
- "What's in the box" / "K.no.b.1 keyboard, 2x USB-C Cable, Screw Driver, Quick Start Guide, Travel Case"
- "Weight" / "2.3 lbs (1 kg)"
- "Dimensions" / "315 x 121 x 18 mm"
- "Connectivity" / "Bluetooth 5.3, USB-C, 2.4Ghz, with multi-device support"
- "Battery" / "4500 mAh, up to 6 weeks with backlight off, 1 week with backlight on"
- "Backlight" / "Hotswap LED sockets, north facing"
- "Layout" / "65% - 68 keys"
- "Switches" / "Low-profile mechanical, hot-swappable Kailh choc v2"
- "Keycaps" / "Tactile Aluminum"
- "OS Support" / "macOS, Windows, iOS, Android, Linux"
- Caption fitur yang terbaca di screenshot: "A full color screen with customizable software features." dan "Do more with less"
- Kapsul footer: "Get one while you can." / "Order now."
- Footer: "No, not that kind of Civic Academy Plus" / "Copyright © 2026 / Work Louder" / "Press Inquiries // hello@civicacademyplus.example" / "your email address" / "Notify me"

## 8. Animasi

- Hero video: tidak ada gerakan yang teramati; browser melaporkan "Unable to play media" dan hanya foto still yang ditampilkan.
- Scroll-driven feature sequence: satu caption muncul satu per satu di area hitam saat halaman di-scroll, sementara foto berubah; beberapa foto masih loading selama urutan ini.
- Hover 2× pada tombol "Order Today $439 USD": tidak ada perubahan terlihat yang tertangkap di screenshot (tetap kuning-limau dengan teks hitam).
- Load: logo kiri atas blank pada load pertama, ter-render pada load kedua.
- Tidak ada durasi animasi yang terukur dari observasi browser — semua durasi "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing | Keterangan |
| 1 | Hero video | BELUM TERAMATI | tidak tercatat | Video tidak memutar ("Unable to play media"); hanya foto still yang ditampilkan |
| 2 | Scroll-driven feature sequence — caption + foto bagian fitur | Terverifikasi | tidak tercatat | Satu caption muncul satu per satu saat scroll, foto berganti mengikuti scroll |
| 3 | Hover — tombol "Order Today $439 USD" | BELUM TERAMATI | tidak tercatat | Di-hover 2×; tidak ada perubahan terlihat yang tertangkap |
| 4 | Load — logo kiri atas | BELUM TERAMATI | tidak tercatat | Blank pada load pertama, ter-render pada load kedua; ini pemuatan gambar, bukan gerakan terverifikasi |

Terverifikasi: 1 animasi. Belum teramati: 3 animasi.

## 9. Halaman kedua

- Numpad — internal: https://civicacademyplus.example (judul: "Civic Academy Plus / k.no.b.less / numpad peripheral with magnetic attachments").
- Layout: halaman abu-abu pucat/putih, bilah atas yang sama, heading serif besar, deretan pill status, lalu paragraf serif besar dan tabel dua kolom "Materials" dan "Connectivity and Power".
- Teks verbatim yang terlihat:
  - "k•no•b•less"
  - "A macroset made up of a numpad module, big Civic Academy Plus module, and a smaller slide module."
  - "Design / Development" (pill hitam, aktif) / "Prototype" / "Pre-Orders" / "Production"
  - "Enhance your creative workflow with a numpad module, big Civic Academy Plus module, and a small slider attachment. Designed to reduce your time spent switching hand positions for cumbersome shortcuts."
  - "Materials" — "Top Enclosure / CNC Alu / Anodized Silver", "Bottom Enclosure / CNC Alu / Anodized Gun Metal", "Switch Plate / Stamped Alu / Anodized Black", "Base pad / Rubberized Plastic", "Keycaps / Dye Sub PBT", "Knobs / Tactile Aluminum", "Big Civic Academy Plus / Rubberized Plastic w/ motorized detents", "Attachment Method / Pogo pins with magnetic anchors"
  - "Connectivity and Power" — "USB-C Connection / Cable Included", "Bluetooth / TBD", "Battery / Numpad, Big-Knob"
  - "Do more with less"
  - "your email address" / "Get Updates"
  - "Copyright © 2026 / Work Louder"
- Foto produk utama dan empat gambar kecil masih loading (pending) saat tertangkap, sehingga area itu tampil sebagai ruang abu-abu pucat/putih polos — di build memakai placeholder berlabel.
- Tidak ada harga di halaman numpad.
- Halaman kedua ini dibangun di build sebagai view kedua (klik "numpad" di bilah atas; klik "keyboard" kembali ke homepage).

## 10. Responsif

- Hanya ukuran desktop yang dicek (viewport 1919×998). Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Video hero TIDAK memutar ("Unable to play media") — di build, hero memakai still image placeholder berlabel "[Foto] Keyboard Civic Academy Plus ..." tanpa pemutaran.
- Feature sequence ikut scroll di build diimplementasikan sebagai urutan langkah scroll: tiap caption tampil pada langkah scrollnya sendiri bersama placeholder fotonya — stand-in/simulasi dengan nilai aktual: kemunculan mengikuti posisi scroll, tanpa durasi (durasi "tidak tercatat" di §8A). Tidak ada transisi berdurasi yang dipakai.
- Foto-foto di build memakai placeholder berlabel "[Foto] ..." — bukan foto asli.
- "Order Today $439 USD" dikutip verbatim; tidak ada harga lain di homepage.
- H1 di HTML mentah (inspeksi terminal) berbunyi "The low-profile mechanical keyboard of your dreams." — teks itu tidak dikutip sebagai teks terlihat di screenshot, jadi hanya dicatat di sini (lihat §12).
- NOL durasi terukur di CSS situs ini (Framer; angka "2s"/"9s" mentah adalah false positive nama class) — tidak ada nilai yang dipetakan ke §8A; feature sequence tetap "tidak tercatat".
- Kolom email ("your email address") hanya diobservasi; tidak ada yang diketik ke dalamnya.
- Halaman kedua numpad dibangun di build sebagai view kedua (lihat §9); foto produk utama dan empat gambar kecilnya masih loading saat tertangkap, jadi di build memakai placeholder berlabel. Penempatan empat gambar kecil di halaman numpad tidak tercatat di laporan — di build diletakkan sebaris setelah tabel, dicatat di sini.

## 12. Yang TIDAK direplika / tidak teramati

- Caption lain di bagian fitur yang panjang: masih di-scroll saat posisi tertangkap; caption lain tidak terbaca di screenshot dan tidak dikutip — tidak dibangun.
- Beberapa foto bagian fitur masih loading saat tertangkap dan tampil sebagai ruang hitam/empty kosong — keadaan loading itu tidak direplika.
- Foto produk utama dan empat gambar kecil halaman numpad masih loading saat tertangkap — di build memakai placeholder berlabel, bukan foto asli.
- H1 "The low-profile mechanical keyboard of your dreams." tercatat di HTML mentah (inspeksi terminal) tetapi tidak dikutip sebagai teks terlihat di screenshot — tidak masuk build.
- Logo kiri atas pada load pertama blank; keadaan blank itu tidak direplika.
- Tidak ada cookie modal, pop-up, atau chat widget yang terlihat di screenshot; tidak ada yang dibangun.
## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 ~04:02–04:20 Makkah (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 217.020 byte. CSS: 0 file eksternal — HTML tidak mengandung satu pun href `.css` (situs Framer). Seluruh CSS ada di 3 blok `<style>` inline besar, total 153.204 karakter + 181 atribut `style=` inline (ukuran/font tiap elemen ditulis inline oleh Framer).

- Durasi terukur: TIDAK ADA. Di 153.204 karakter CSS inline tidak ditemukan satu pun deklarasi `transition` atau `animation`, dan tidak ada durasi ber-satuan yang valid (angka "2s"/"9s" yang sempat muncul dari regex mentah adalah false positive di dalam nama class seperti `framer-…2s…` / `…9s…`, BUKAN nilai waktu — tidak dipakai). `script_main` Framer (`script_main.Cc1g2BSK.mjs`, HTTP 200, 6.635 byte) hanyalah loader; durasi motion Framer hidup di modul JS `motion.*.mjs` dan tidak terukur dari CSS. Jadi: nol durasi CSS terukur.
- Easing: TIDAK ADA di CSS. Keyframes: TIDAK ADA di CSS.
- Font: headline `"PP Editorial New Ultralight"` (weight 200) + `"PP Editorial New Bold"` (+ varian Italic); body/UI `"Inter"`, `"Inter Display"`, `"Inter Variable"` (ratusan @font-face turunan Inter/Inter Display — Framer men-generate per varian).
- Warna: `#000` (35×, latar hitam), `#cdea19` (7× — lime, tombol "Order Today"), `#ff4d00` (5× — oranye), `#f0ece0` (4× — krem), `#14100b` (5×), `#09f` (9× — link), `#1947ea`.
- Breakpoint: `@media (max-width:809.98px)` (2×), `(max-width:1199.98px)` (1×), `(max-width:1800.98px)` (3×) — breakpoint Framer ≈ 810px / 1200px / 1801px; lebar varian layout 390px / 810px.
- Radius: `6px` (6×), `103px` (2×), `238px` (1×, kapsul footer), `inherit`.
- Ukuran teks: H1 "The low-profile mechanical keyboard of your dreams." — PP Editorial New Ultralight, weight 200, ukuran responsif per breakpoint di atribut inline: 52px / 44px / 60px / 42px (empat varian H1 yang sama di HTML; 60px = varian desktop lebar). Body default Framer `16px`; label kecil `12px`.
- H1/container/grid: H1 di atas; layout Framer berbasis grid/flex per-section (`.framer-*`, `grid-template-rows:repeat(1,minmax(0,1fr))`); tidak ada class `container` klasik.
- Video hero: 1 `<video src="[generated-placeholder — civicacademyplus.example]" autoplay muted playsinline>` dengan `poster="…/Yuq9eTRZF1OdytVZwWXcyEVLY.jpg?width=3840&height=2160"`, `object-fit:fill`, `width/height:100%`. 8 tag `<img>`. "Order Today $439 USD" terkonfirmasi di HTML mentah (`Order Today` 1×, `439` 3× — sesuai cross-check laporan).
- CATATAN PEMETAAN §8A: tidak ada pemetaan §8A yang pasti. Feature sequence ikut scroll (§8A T, 1/4) digerakkan Framer Motion via JS (modul `motion.*.mjs`), dan CSS situs ini tidak mengandung satu pun durasi/easing/keyframe — jadi tidak ada nilai terukur yang bisa dipetakan ke sequence tersebut. Video hero juga tidak punya durasi CSS (hanya atribut `autoplay/muted/playsinline`).
