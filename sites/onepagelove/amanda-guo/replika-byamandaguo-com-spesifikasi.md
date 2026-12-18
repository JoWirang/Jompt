# Spesifikasi Replika 1:1 — Klara Holm 37 — https://klaraholm37.example

Gabungan No. 528 (DPS batch 66, OnePageLove). Diobservasi live 28 Nov 2026 ~03:45–03:55 Makkah, browser cloud Env 1, desktop 1919×998, homepage dimuat 2× (keduanya identik), di-scroll penuh, hover 2× pada tile proyek, satu halaman kedua dibuka (panel proyek "Oasio", in-page). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi dan tidak ada login. Tidak ada harga yang terlihat di mana pun; tidak ada harga yang dikutip.

## 1. Identitas

- Nama situs: Klara Holm 37
- URL: https://klaraholm37.example
- Jenis: situs portofolio desainer multidisiplin (brand, interactive web, motion, print, type), satu homepage + panel proyek in-page.
- Bahasa: Inggris.
- Tidak ada login gate; tidak ada modal cookie yang menutupi homepage.

## 2. Struktur

- Intro atas (paragraf + tautan + email + tombol) — grid proyek 3 kolom (14 tile) — teks kecil "click to copy" di bagian bawah halaman.
- Panel proyek "Oasio" terbuka sebagai panel in-page di alamat yang sama (bukan navigasi ke halaman baru).

## 3. Warna

- Halaman off-white sangat pucat, abu-abu sangat terang; teks hitam.
- Tile yang di-hover terisi hitam pekat dengan judul dan tag menjadi putih.
- Tombol "dark" hitam dengan teks putih.
- Garis crop-mark abu-abu tipis pada tile; garis crosshair tipis mengikuti kursor.
- Tidak ada kode hex yang dicatat di teks deskriptif (described, no hex published).

## 4. Tipografi

- Judul proyek memakai serif hitam yang sengaja dibuat lembut/blur (gaya situs — blur ini bagian dari penampilan, bukan cacat render).
- Tag kategori memakai huruf kecil bergaya mesin tik (typewriter-style) kapital.
- Teks intro dan isi memakai huruf sans kecil.
- Tidak ada nama font yang dicatat di teks deskriptif (described, no hex published).

## 5. Layout

- Paragraf intro di kiri atas, tautan dan alamat email di bawahnya, tombol "grid" dan "list" untuk mengganti tampilan.
- Grid proyek 3 kolom; tiap tile berisi judul dan tag di atas area gambar besar.
- Garis crop-mark tipis dan garis crosshair tipis mengikuti kursor di seluruh halaman.
- Panel proyek terbuka menutupi sisi kanan grid, dengan tombol tutup "×" di kiri atasnya.

## 6. Komponen

- Tombol: "disable ink", "dark" (tombol hitam, teks putih, di kanan atas), "grid", "list".
- Tile proyek: judul + tag kategori + area gambar besar; tiap judul diikuti tanda panah kecil.
- Panel proyek: berbingkai, dengan tombol tutup "×", judul, dan tag kategori.
- Tidak ada tombol harga atau tombol beli.

## 7. Konten/teks

- Intro: "Klara Holm 37", "is a multidisciplinary designer working across brand, interactive web, motion, print, and type. She" (terpotong di screenshot), "She is currently working as a freelance designer, and has worked with clients such as Nimbus, Westbrook U," (terpotong di screenshot), "Resume available upon request.", "Instagram", "LinkedIn", "hello@klaraholm37.example", "Last Updated: 08/07/2026".
- Teks kecil di bawah halaman: "click to copy".
- Daftar proyek (judul + tag), verbatim:
  - "Oasio", "■ BRANDING ■ IDENTITY"
  - "Birch Haus", "■ BRANDING ■ IDENTITY"
  - "Keller Contemporary Museum of Arts", "■ IDENTITY ■ MOTION DESIGN"
  - "Artvane Art Awards", "■ EVENT GRAPHICS ■ IDENTITY"
  - "ESI", "■ INTERACTION DESIGN ■ WEB DESIGN"
  - "Nimbus Next", "■ MOTION DESIGN"
  - "Westbrook U Arts Welcome Brochure", "■ EDITORIAL"
  - "Revive", "■ IDENTITY ■ WEB DESIGN"
  - "Chaplet", "■ TYPEFACE DESIGN"
  - "Trapezoid", "■ TYPEFACE DESIGN"
  - "Westbrook U Extension", "■ CAMPAIGN ■ WEB DESIGN"
  - "Parallel Contrast", "■ EDITORIAL ■ MOTION DESIGN"
  - "how do we see the world", "■ WEB DESIGN ■ WEB DEVELOPMENT"
  - "Quiet Season AW21", "■ EDITORIAL ■ PHOTO EDITING"
- Panel "Oasio": judul "Oasio" dan "■ BRANDING ■ IDENTITY" saja yang terbaca; isi dan gambar panel tetap putih kosong di screenshot.

## 8. Animasi

- Hover tile proyek (2× pada "Oasio", juga "Revive", "ESI", "Westbrook U Extension"): tile terisi hitam pekat, judul dan tag menjadi putih, dan penanda kursor kotak putih kecil dengan garis crosshair tipis mengikuti pointer di seluruh halaman.
- Scroll: tile masuk sebagai area putih kosong; beberapa gambar muncul hanya setelah scroll dan gerakan kursor.
- Klik "Oasio": panel berbingkai terbuka di sisi kanan grid dengan tombol tutup "×"; isi dan gambar panel tetap putih kosong.
- Tidak ada animasi looping yang terlihat di screenshot.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing | Keterangan |
| 1 | Hover tile proyek + crosshair mengikuti kursor | Terverifikasi | 400 ms, cubic-bezier(0.165, 0.84, 0.44, 1) | Tile terisi hitam pekat, judul dan tag menjadi putih; penanda kursor kotak putih kecil dengan garis crosshair tipis mengikuti pointer. |
| 2 | Scroll — tile masuk, gambar muncul belakangan | BELUM TERAMATI | tidak tercatat | Tile masuk sebagai area putih kosong; beberapa gambar muncul hanya setelah scroll dan gerakan kursor. Gerakan fade tidak terverifikasi; ini pola loading. Durasi 600 ms .in-view dari inspeksi terminal TETAP terminal-only dan tidak masuk §8A. |
| 3 | Klik "Oasio" — panel proyek terbuka di sisi kanan grid | BELUM TERAMATI | tidak tercatat | Panel berbingkai terbuka dengan tombol tutup "×", judul "Oasio" dan "■ BRANDING ■ IDENTITY"; isi dan gambar panel tetap putih kosong di screenshot. |

Terverifikasi: 1 animasi. Belum teramati: 2 animasi.

## 9. Halaman kedua

- Proyek pertama, "Oasio", dibuka sebagai panel in-page pada alamat yang sama, https://klaraholm37.example — tidak bernavigasi ke alamat baru.
- Isi panel yang terlihat di screenshot hanya judul "Oasio", "■ BRANDING ■ IDENTITY", dan tombol tutup; sisa panel putih kosong dan gambarnya tidak termuat di screenshot. Panel kemudian ditutup.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Judul proyek sengaja dibuat lembut/blur (gaya situs). Di build, judul dirender sebagai teks dengan blur lembut sesuai nilai terukur inspeksi terminal (blur 0.08rem, hilang saat hover/in-view); blur ini bukan cacat dan tidak "diperbaiki".
- Tidak ada kontradiksi internal yang tercatat.
- Stand-in di build (dengan nilai aktualnya):
  - Area gambar proyek hampir semuanya putih kosong di screenshot; di build diganti placeholder berlabel "[GAMBAR]". Tiga fragmen gambar yang sempat terlihat di screenshot ("Nimbus Next": gambar hitam dengan lingkaran konsentris oranye, kuning, biru bercahaya dan bintang putih; "ESI": gambar kecil gradien pink-oranye bertuliskan "ESI"; "Artvane Art Awards": strip gelap kecil) juga direpresentasikan sebagai placeholder "[GAMBAR]" karena hanya sebagian kecil yang terlihat dan tidak ada aset gambar asli.
  - Tombol "dark" di build mengganti tema terang/gelap (tema gelap memakai latar abu-abu sangat gelap dan teks off-white, didekati dengan nama warna CSS karena hex dilarang di build); transisi tema 400 ms mengikuti nilai terukur inspeksi terminal.
  - Tombol "disable ink" di build mematikan blur lembut pada judul (interpretasi stand-in; perilaku tombol ini tidak dites di situs asli).
  - Tombol "grid"/"list" di build mengganti tampilan grid 3 kolom menjadi daftar baris berisi judul dan tag yang sama; tampilan list tidak teramati di situs asli (tombol tidak diklik saat observasi), jadi susunannya adalah stand-in.
  - Teks "click to copy": di build, klik alamat email menyalinnya ke clipboard (perilaku stand-in; tidak dites di situs asli).
  - Crosshair mengikuti kursor di build digerakkan JavaScript (dua garis tipis + kotak putih kecil di posisi pointer); garis crosshair memakai warna abu-abu (nama warna CSS) sebagai pendekatan.
  - Panel "Oasio" di build menampilkan judul, tag, tombol tutup, dan area isi berupa placeholder "[GAMBAR]"; isi panel asli putih kosong di screenshot.

## 12. Yang TIDAK direplika / tidak teramati

- Isi panel "Oasio" (body + gambar): putih kosong di screenshot, tidak ada teks yang terbaca — tidak direplika sebagai konten; hanya judul dan tag yang dibangun.
- Gambar proyek: hampir semua area gambar putih kosong di screenshot; tidak ada foto asli yang direplika.
- Kelanjutan dua kalimat intro yang terpotong di screenshot ("...type. She" dan "...such as Nimbus, Westbrook U,") — tidak dilengkapi.
- Tidak ada harga di mana pun; tidak ada harga di build.
- Tidak ada modal cookie, pop-up newsletter/diskon, atau chat widget yang terlihat di screenshot; tidak ada yang dibangun.
