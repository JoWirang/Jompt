# Spesifikasi Replika 1:1 — Solstice Works 37 (solsticeworks37.example)

- Nomor gabungan: 492 (DPS-500 #292)
- Sumber: SiteInspire
- Jenis: Restoran / Pizza
- URL: https://solsticeworks37.example
- Diobservasi live: Sabtu 28 November 2026, sekitar 02:28–02:32 +03 (Asia/Riyadh, browser task, Env 1, desktop). OBSERVASI PARSIAL — observasi dihentikan saat modal cookie muncul; homepage dimuat 1×, di-scroll; load kedua, halaman kedua, dan footer TIDAK teramati.
- Status: hidup, tidak butuh login.

## 1. Identitas

- Nama situs: Solstice Works 37
- Deskripsi: situs restoran pizza Solstice Works 37; homepage berupa video layar penuh, copy menu, dan section catering & delivery dengan alamat lokasi.
- Bahasa tampilan: Inggris.

## 2. Peta Situs

- Homepage: https://solsticeworks37.example
- Navigasi yang terlihat: menu hamburger di kiri atas; tombol "ORDER DELIVERY" di kanan atas.
- Halaman kedua TIDAK teramati (lihat §12).

## 3. Header & Navigasi

- Menu hamburger di kiri atas.
- Logo besar "Solstice Works 37" bergaya script (tulisan tangan) berwarna merah.
- Tombol merah "ORDER DELIVERY" di kanan atas.
- Isi menu hamburger tidak teramati.

## 4. Hero / Cover

- Video layar penuh yang sedang bermain: tangan menyiapkan pizza.
- Tidak ada headline teks di atas video selain logo "Solstice Works 37".
- Di sepanjang bawah hero terdapat tombol-tombol: "ORDER FROZEN", "BOOK A TABLE" (hitam), "ORDER CATERING", dan di kanan bawah "PAUSE VIDEO".

## 5. Bagian Homepage — Copy Menu

- Section hitam dengan copy berikut (verbatim):
  - "Solstice Works 37 menu embodies a diverse collection of seasonally focused dishes, from wood-fired Neapolitan- inspired pizzas to house-cured meats, handmade pasta, seasonal seafood and vegetable dishes, and equally ambitious desserts."

## 6. Bagian Homepage — Catering & Delivery

- Heading besar: "CATERING & DELIVERY".
- Tombol: "ORDER CATERING" dan "ORDER DELIVERY".
- Area persegi panjang abu-abu besar di kiri section ini tidak menampilkan gambar di screenshot — direplika sebagai placeholder.
- Alamat lokasi (verbatim):
  - "Culver City: 8810 Washington Blvd. Culver City, Ca 90232"
  - "Bushwick: 261 Moore Street, Brooklyn, NY 11206"
  - "Domino Park: 6 Grand St., Brooklyn, NY 11249"
  - "MSG: 1 Penn Plaza, Plaza 33 East, NY, NY 10119"
  - "Nashville (Urban Cowboy): 103 N 16th St, Nashville, TN 37206"

## 7. Footer

- Footer TIDAK teramati (lihat §12).

## 8. Animasi & Interaksi

- Video hero bermain saat halaman dimuat.
- Tidak ada animasi lain yang teramati sebelum observasi dihentikan.

### 8A. Tabel Per-Animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Video hero bermain | Load, hero homepage | Terverifikasi | tidak tercatat |

Terverifikasi: 1. Belum teramati: 0.

## 9. Warna & Tipografi

- Hero: video; logo "Solstice Works 37" script merah; tombol "ORDER DELIVERY" merah; tombol "BOOK A TABLE" hitam; section menu: hitam dengan teks putih.
- Logo bergaya script besar; tombol huruf kapital.
- Tidak ada kode warna hex dan tidak ada nama font yang dipublikasikan (described, no hex published).

## 10. Halaman Kedua

- Halaman kedua TIDAK teramati — observasi dihentikan saat modal cookie muncul. Tidak ada halaman kedua yang dibangun.

## 11. Responsif & Batasan

- Hanya ukuran desktop yang diobservasi; tampilan lain (tablet/mobile) tidak terverifikasi.
- Observasi PARSIAL: load kedua, halaman kedua, dan footer tidak teramati; draft hanya dari konten homepage yang teramati.
- Tidak ada formulir yang diisi, tidak ada login yang dicoba; tidak ada yang diklik di modal cookie.
- Video hero direplika sebagai placeholder berlabel (bukan video asli yang bermain); tombol "PAUSE VIDEO" di build hanya mengganti label menjadi "PLAY VIDEO" dan sebaliknya.
- Area abu-abu besar di kiri section catering direplika sebagai placeholder berlabel, sesuai keadaan di screenshot (tidak ada gambar).
- Nilai Splide AutoScroll `speed: 0.25` adalah SATUAN Splide, BUKAN detik — tidak pernah ditulis sebagai nilai durasi di mana pun, termasuk §8A dan build.
- Nilai terminal lain (transisi tombol/menu `.2s`–`.6s`, panah slider `.3s`, kartu flip `.3s ease`, garis bawah footer `.3s ease`) tidak dipetakan ke §8A karena gerakannya tidak diamati browser.

## 12. Catatan — Tidak Terverifikasi / Hanya §12

- Load kedua, halaman kedua, dan footer TIDAK teramati — tidak dilengkapi, tidak dikarang.
- Modal cookie-consent — teksnya hanya dicatat di sini, TIDAK dibangun di build: modal muncul di kanan bawah halaman, berjudul "Hi there!" dan "We're the cookies", dengan copy "We waited to make sure that you were interested in the content of this website before bothering you, but we would love to be your companions during your visit...", tautan "Read our privacy policy", kotak berjudul "Here's why we use cookies." berisi daftar "Data Sharing with Google", "Functional cookies", dan "Miscellaneous fun stuff", tombol "Customize my choices" dan "Ok, got it", serta pil "Keep going without consent" di atasnya. Tidak ada yang diklik di modal ini.
- Isi menu hamburger tidak teramati.
- Slider/marquee "What's On" (Splide, `autoScroll speed: 0.25`, `type: 'loop'`, `autoWidth: true`, `focus: 'center'`, `gap: '1.25rem'`, `drag: 'free'`, `pauseOnHover: true`, `pauseOnFocus: true`, `autoStart: true`) hanya diketahui dari kode situs, tidak teramati di browser — tidak dibangun.
- Nilai terminal GSAP `duration:"500"` (2×) dan `delayedCall(.08)` / `delayedCall(.25)` tidak diklaim sebagai durasi elemen tertentu karena konteks selector tidak terlacak dari bundle minified.
- Transisi modal cookie ConsentPro (`transition: opacity .2s`) dicatat saja; modal tidak direplika.
