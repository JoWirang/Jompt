# Prompt Replika 1:1 — Solstice Works Co (solsticeworksco.example)

- **Nomor gabungan:** 215 (DPS #15, Awwwards)
- **URL:** https://solsticeworksco.example (redirect ke /en/)
- **Judul tab (intro):** "Intro | Pasticcino Bag World Tour 2026"
- **Sumber:** laporan inspeksi batch 03 DPS, observasi ulang live browser Env 2, 27 Nov 2026. Di Env 1 situs mentok di loading ("Loading assets... 0%"); di Env 2 situs TERBUKA penuh — prompt ini memakai observasi Env 2 sebagai dasar.

## 1. Identitas

Buat replika 1:1 pengalaman interaktif bergaya buku cerita "Pasticcino Bag World Tour 2026" (Weekend Max Mara): perjalanan kereta melewati pedesaan Solstice Works Co dengan tiga chapter, yang hanya Chapter 01-nya dapat dijelajahi (Chapter 02 dan 03 terkunci). Satu file HTML mandiri, inline CSS/JS, tanpa aset eksternal, tanpa gambar. Semua teks disalin verbatim persis seperti di spesifikasi, termasuk kontradiksi internal dan kalimat yang terpotong (disalin sampai titik potong, ditandai terpotong, jangan dilengkapi). Warna dideskripsikan dengan kata-kata saja, tanpa kode warna. Nama font tidak ditulis — gunakan hanya keluarga font generik (sans-serif, serif, monospace). Teks kapital ditulis LITERAL huruf besar di HTML — jangan mengandalkan CSS untuk mengubah kapitalisasi.

## 2. Struktur intro (urutan wajib)

### Loading

- Layar loading hijau zaitun solid tanpa teks terlihat; status "Loading experience".
- Loader dipercepat secara wajar (situs asli butuh 45 detik di Env 2; di Env 1 loading tidak selesai). Catat percepatan ini di laporan beda.

### Layar intro

- Latar: gerbong kereta bergambar dengan tirai garis krem-hijau, jendela menampilkan pedesaan Solstice Works Co, koper dan tas Pasticcino garis hijau-putih — buat sebagai blok warna dan bentuk CSS (tanpa gambar asli).
- Tengah, panel bentuk tiket hijau zaitun: "THE" / "Solstice Works Co" / "Solstice Works Co" — "Explore every chapter and receive a special gift." — tombol bentuk tiket krem "Start now".
- Tengah bawah, ikon headphone: "Activate sound for a better experience."
- Kiri bawah, tombol kayu bundar: "Disable sound".

### Adegan intro (setelah klik "Start now")

- Kiri atas: "PASTICCINO WEEKEND" × "WORLD TOUR ITALIAN ROOTS".
- Teks tengah bawah: "A Solstice Works Co, three stops. Get ready to discover where the Pasticcino Bag World Tour Italian Roots Solstice Works Co."
- Tengah bawah: "SKIP INTRO >".
- Lanskap Solstice Works Co di luar jendela kereta bergulir (bukit hijau, pohon cemara, ladang) dengan motion blur, seolah kereta bergerak.
- Adegan maju sendiri ke dialog registrasi setelah sekitar 10 detik (perkiraan pengamatan, bukan pengukuran — durasi di §8A tetap "tidak tercatat") atau lewat "SKIP INTRO >".

### Dialog registrasi (tampilan statis, tidak berfungsi)

- "BECOME A WEEKENDER!" — "Register now and claim your special gift after completing your Solstice Works Co."
- Field (sebagai label tampilan saja, bukan form yang berfungsi): "Name", "Surname", "email", "Phone (Optional)", "Date of birth (Optional)".
- "Do you want to receive exclusive updates about Max Mara and the Pasticcino Bag World Tour?" — "Yes" / "No".
- Teks persetujuan privasi (terpotong di tampilan tool — salin sampai titik potong, tandai terpotong, jangan dilengkapi): "By ticking the box, I agree that Weekend Max Mara, as data controller, processes my personal data for the following purposes: a) To share the activities related to the Pasticcino Bag World Tour Italian Roots and to send me updates on the products featured and related initiatives and to receive Max Mara and Weekend Max Mara communications, including invitations to events and market research. b) To share the activities related to the Pasticcino Bag World Tour Italian Roots and to receive personalised communications tailored to my tastes and preferences based on my profile (if the data I provide allows it)." [terpotong di tampilan tool]
- Tombol: "Receive now!" (disabled) dan "SKIP >" — "SKIP >" lanjut ke Chapter 01.

## 3. Chapter 01 — The Archive of Textiles (view kedua dalam file yang sama)

- "CHAPTER 01" "THE ARCHIVE OF TEXTILES" — "EXPLORE >".
- Adegan: ruangan bergambar dengan lemari kayu, alat tenun, lukisan lanskap Solstice Works Co dan tas Pasticcino, dibingkai border pola scallop — buat sebagai blok warna dan bentuk CSS.
- Fragmen subtitle di kanan bawah, muncul baris demi baris: "…della Seta Lisio. Here, since 1906," / "designs do not remain in the archives." / "…the surface. The light changes. The" / "textile comes to life, and tradition".
- Kontrol: tombol menu kanan atas, catatan suara kiri bawah, "CC", kontrol pause dan replay kanan bawah (presentasional).
- Setelah "EXPLORE >": kartu kain "01 – 06" "MASACCIO" — "The Masaccio velvet draws on the motifs of Renaissance cut velvet, reinterpreting its essential forms in a refined interplay of texture and movement." — "*All fabrics' rights belong to Fondazione Lisio", dengan panah kiri/kanan. Hanya kartu 01 (MASACCIO) yang teramati — panah bersifat presentasional, jangan karang kartu 02–06.
- Panel informasi (menggeser masuk dari tepi kiri): "A Solstice Works Co THROUGH THE" / heading "FONDAZIONE LISIO" — "Entering Fondazione Arte della Seta Lisio means stepping into an archive where design takes shape an" [terpotong di tampilan tool]; "For this stop of the Pasticcino Bag World Tour Italian Roots, Weekend Max Mara explored the archive" [terpotong di tampilan tool]; "RENAISSANCE CEILINGS, GEOMETRIC DECORATIONS, MOSAICS AND STAINED-GLASS WINDOWS."; "WEEKEND MAX MARA AND TEAM LISIO"; "TEXTILE ARCHIVE OF FONDAZIONE LISIO" — "Many of the historic designs preserved by the foundation stem from the observation of architecture:"; "TEXTILE INSPIRATION AT FONDAZIONE LISIO, FLORENCE." Tombol: "Swap photos" (presentasional).
- Menu utama (tiga kartu chapter bertumpuk, sedikit miring, seperti kertas): "CHAPTER 01 The Archive of Textiles"; "Chapter 02 — The Marble Quarry — Locked chapter"; "Chapter 03 — Crafting in San Miniato — Locked chapter" (dua terakhir disabled, masing-masing dengan stiker "locked chapter").

## 4. Warna dan tipografi

- Hijau zaitun, krem dan cokelat-merah terakota, dengan kontrol kayu hijau gelap dan cokelat keemasan; ilustrasi bergaya buku cerita; border pola scallop krem dan cokelat; panel tiket hijau zaitun dengan tombol krem.
- Huruf sans-serif kapital kecil untuk heading dan tombol; huruf serif miring untuk judul chapter; teks subtitle kecil di kanan bawah adegan chapter.

## 5. Loading

Lihat §2 — Loading. Layar hijau zaitun solid, status "Loading experience". Dipercepat secara wajar.

## 6. Interaksi

- Hover "Start now" 2× tidak menghasilkan perubahan terlihat di situs asli — jangan klaim efek hover.
- Klik "Start now" memutar adegan intro; "SKIP INTRO >" atau maju otomatis (sekitar 10 detik) ke dialog registrasi.
- Dialog registrasi tampil sebagai tampilan statis; "SKIP >" lanjut ke Chapter 01; "Receive now!" disabled.
- Chapter 01: "EXPLORE >" zoom/pan ke rak kain; panel informasi menggeser masuk dari tepi kiri; menu membuka tiga kartu chapter (02 dan 03 terkunci).
- Suara tidak pernah dinyalakan di observasi — kontrol suara bersifat presentasional.
- Jangan isi form, jangan buat halaman login, jangan tambah konten di luar spesifikasi.

## 7. Kontradiksi internal — pertahankan apa adanya

- Intro "A Solstice Works Co, three stops" dan "Explore every chapter", tapi Chapter 02 dan 03 terkunci, jadi hanya Chapter 01 yang benar-benar bisa dijelajahi.
- Intro menampilkan "Activate sound for a better experience." di samping tombol yang sudah berlabel "Disable sound", dan di Chapter 01 kontrol audio menampilkan "Play audio" disabled sementara kontrol "Pause audio" ditampilkan sebagai ditekan — status suara kontradiktif.
- Kontrol "Disable subtitles" ditampilkan sebagai ditekan/aktif sementara subtitle masih tampil di kanan bawah adegan chapter.
- Pengalaman ini bermerek "Weekend Max Mara" / "Pasticcino Bag World Tour" sementara gambar logo berlabel "Max Mara".

## 8. Animasi

Semua durasi "tidak tercatat" — tidak ada nilai milidetik yang terukur. Perkiraan "sekitar 10 detik" untuk maju otomatis intro adalah perkiraan pengamatan, bukan pengukuran — dicatat di teks deskripsi animasi, bukan di sel durasi §8A. Implementasikan gerakan sesuai tabel di bawah ini.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Lanskap Solstice Works Co di luar jendela kereta bergulir (bukit hijau, pohon cemara, ladang) dengan motion blur, seolah kereta bergerak | Video intro — jendela kereta | Terverifikasi | tidak tercatat |
| 2 | Intro maju sendiri ke dialog registrasi (teramati setelah sekitar 10 detik — perkiraan pengamatan, bukan pengukuran) | Otomatis — intro | Terverifikasi | tidak tercatat |
| 3 | Klik "EXPLORE >" — zoom/pan kamera masuk ke rak kain | Klik — Chapter 01 | Terverifikasi | tidak tercatat |
| 4 | Panel informasi menggeser masuk dari tepi kiri | Klik — Chapter 01 | Terverifikasi | tidak tercatat |
| 5 | Menu utama terbuka sebagai tiga kartu chapter bertumpuk, sedikit miring, seperti kertas | Klik — tombol menu | Terverifikasi | tidak tercatat |
| 6 | Teks subtitle muncul baris demi baris di kanan bawah adegan chapter | Otomatis — Chapter 01 | Terverifikasi | tidak tercatat |
| 7 | Loader Env 2: layar hijau zaitun solid, status "Loading experience" — tidak ada gerakan terkonfirmasi | Load — layar loading | BELUM TERAMATI | tidak tercatat |
| 8 | Hover "Start now" 2× — tidak ada perubahan terlihat pada tombol | Hover — tombol "Start now" | BELUM TERAMATI | tidak tercatat |
| 9 | Suara (tombol "Disable sound", "Play audio", "Pause audio") — tidak pernah dinyalakan/diamati | Intro / Chapter 01 | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 6 gerakan. Belum teramati: 3 gerakan/elemen.

## 9. Batasan

- Satu file HTML mandiri, inline CSS/JS, tanpa aset eksternal, tanpa gambar.
- Responsive tidak diverifikasi (hanya desktop yang diobservasi).
- Jangan isi form, jangan buat halaman login, jangan tambah konten di luar spesifikasi.
- Chapter 02 dan 03 terkunci — jangan karang isinya.
- Kartu kain 02–06 tidak teramati — jangan karang.


## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Solstice Works Co

- Sumber: https://solsticeworksco.example — dicek terminal 27 Nov 2026, homepage 8.813 byte (shell JS — konten dimuat via JavaScript), CSS 1 file, total 4.409 karakter.
- CSS: `/static/app-CpvkFC99.css` (4.409 byte); 0 gagal. Inline `<style>`: 265 karakter.
- Font: TIDAK ADA `font-family` / @font-face / file woff2 di CSS homepage (font dimuat via JS/bundle, tidak terjangkau inspeksi CSS ini).
- Warna token: hex: hanya #465016 (1×, hijau zaitun). Token warna bernama: tidak ada.
- Elemen utama / inline style: inline `style="...transition..."`: tidak ada.
- Durasi & easing:
  - Duration classes: tidak ada. Keyframes: 8 varian `vue-boost-marquee-*` (`marquee-b09415cb`, `marquee-reset-b09415cb`, `marquee-reverse-b09415cb`, `marquee-rtl-b09415cb`, `marquee-rtl-reverse-b09415cb`, `marquee-rtl-vertical-reverse-b09415cb`, `marquee-vertical-b09415cb`, `marquee-vertical-reverse-b09415cb`) — deklarasi `animation: vue-boost-marquee-b09415cb var(--v4966c200) linear infinite forwards`; nilai variabel `--v4966c200` TIDAK ditemukan di HTML/CSS homepage (diatur via JS) → durasi marquee tidak terukur.
  - Easing: `linear` 1×; cubic-bezier: tidak ada.
- Layout & mobile: H1: TIDAK ADA tag `<h1>` di homepage; pola `max-w-...`/grid: tidak ada. Breakpoint: 48rem (1×). Font-size: tidak ada deklarasi font-size di CSS. Radius: tidak ada deklarasi border-radius.
- Yang BELUM TERAMATI: durasi semua baris §8A (video intro kereta, auto-advance ~10 detik — itu perkiraan visual, bukan pengukuran — zoom/pan Chapter 01, panel info, menu kartu chapter, subtitle) — semua digerakkan video/JS, tidak ada di CSS homepage; tidak ada durasi §8A yang berubah dari inspeksi ini.
