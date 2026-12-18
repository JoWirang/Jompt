# Spesifikasi Replika 1:1 — The Search for Work SynthDrive Digital — https://synthdrivedigital.example

Gabungan No. 514 (DPS batch 63, SiteInspire). Diobservasi live 28 Nov 2026 ~03:07–03:18 Makkah. Homepage dimuat 2× (load awal + reload), di-scroll penuh atas–bawah, hover 2× pada tombol panah bundar kuning, satu halaman kedua dibuka (/about). Tidak ada form yang diisi, tidak ada login, audio player tidak pernah dimainkan. Tidak ada cookie modal yang terlihat di screenshot.

## 1. Identitas

- Nama situs: SynthDrive Digital
- URL: https://synthdrivedigital.example
- Jenis: situs buku (landing + halaman About the Book), satu homepage + halaman kedua /about.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Loader: latar hijau sage pucat, sampul buku di tengah, kata angka raksasa putih.
- Hero: langit biru pucat, cityscape kartun, kartu putih di tengah, tombol panah bundar kuning.
- Halaman About: huruf raksasa "ABOUT" warna krem di belakang buku 3D.
- Tidak ada nama font yang dicatat; tidak ada kode hex yang dicatat.

## 3. Header dan navigasi

- Atas: tombol pil "CHAPTER SUMMARIES", "ABOUT THE BOOK", "DOWNLOAD".
- "CHAPTER SUMMARIES" dan "DOWNLOAD" tidak dibuka saat observasi; isinya tidak teramati (lihat bagian 12).

## 4. Hero

- Cityscape kartun: langit biru pucat, helikopter di kiri, balon udara di kanan, panah merah menunjuk ke sampul buku.
- Kartu putih di tengah: teks melengkung "THE NEW BOOK" mengelilingi foto penulis, lalu "THE SEARCH FOR WORK SynthDrive Digital" / "Anecdotes to help leaders find work SynthDrive Digital" / "by David Lubofsky" / "David Lubofsky", dan tombol panah bundar kuning.
- Bagian bawah: audio player "CH. BOOK SYNOPSIS" / "0:00 — 3:34", dan pil kuning di kanan bawah "ENTER WITHOUT SOUND".
- Scrolling homepage tidak menghasilkan section baru di screenshot — hero yang sama tetap tampil, dengan latar bergeser sedikit (parallax).

## 5. Isi homepage

- Hanya hero di atas yang terlihat; tidak ada section lain yang teramati saat scroll.
- Tidak ada harga yang terlihat; tidak ada footer yang tertangkap di screenshot.

## 6. Footer

- Tidak ada footer yang tertangkap di screenshot homepage maupun halaman About.

## 7. Halaman kedua — About the Book (https://synthdrivedigital.example)

- Hero: huruf raksasa krem "ABOUT" di belakang buku 3D, balon udara di kiri atas, dan tanda tangan "by David".
- Scroll memutar buku 3D ke sampul belakang ("THE SEARCH FOR WORK SynthDrive Digital" / ilustrasi kota / "by David Lubofsky").
- Section teks yang terlihat saat scroll:
  - Heading "I NEVER SET OUT TO BE A LEADER." / "I've worked a lot of jobs for a lot of people, and along the way I noticed the type of people I love" (paragraf di bawahnya terpotong di screenshot — lihat bagian 12).
  - Heading "I HAD TO LEAVE HOME TO BUILD A BETTER LIFE" dengan paragraf yang diawali "So I picked up and left home for the promise of a better future, open to wherever that would lead me. I swapped sweltering Louisi" (terpotong di screenshot — lihat bagian 12).
  - Heading "THIS IS NOT AN ALL-OR-" (terpotong di screenshot — lihat bagian 12) dengan paragraf "So that's what this book is: a collection of some of my learnings on how leaders can chill out about productivity and profit—and start treating their employees like the living, breathing humans they are".
- Satu statistik terbaca di tepi screenshot: "16,020" / "words" — statistik lain di strip itu tidak terbaca dan tidak dikutip (lihat bagian 12).
- Strip adegan ilustrasi (pasar, jalan dengan pelampung unicorn, rumah sakit) memisahkan section teks.

## 8. Animasi

- Loading counter: kata angka raksasa berganti (screenshot menangkap "FOURTEEN", "ONE HUNDRED" dan "EIGHTY SIX") sementara sampul buku tetap di tengah dan "Loading Chapters" di kiri bawah; total load lebih dari 30 detik (load pertama masih loading setelah sekitar 24 detik; homepage baru muncul setelah sekitar 40 detik menunggu pada load kedua). Loader ini §12 saja, TIDAK dibangun sebagai animasi (preseden 410).
- Hover tombol panah bundar kuning: wajah smiley kuning raksasa (dua mata dan senyum) muncul menutupi kartu, menutupi judul.
- Scroll homepage: latar kartun bergeser pelan (parallax) — cityscape, helikopter dan balon bergeser; tidak ada section baru yang muncul.
- Scroll halaman About: buku 3D berputar dari sampul depan ke sampul belakang, lalu section teks slide masuk.
- Audio: player tidak pernah dimainkan; tidak ada efek yang tercatat.
- Durasi animasi yang terukur dari inspeksi terminal hanya untuk baris 3 dan 4 §8A (lihat bawah); sisanya "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Loading counter: kata angka raksasa berganti + "Loading Chapters" (total load 30+ detik) | Load, homepage | BELUM TERAMATI (interval pergantian kata tidak terpetakan; loader §12 saja, tidak dibangun sebagai animasi) | tidak tercatat |
| 2 | Hover tombol panah bundar kuning: wajah smiley kuning raksasa muncul menutupi kartu | Hover, kartu judul | BELUM TERAMATI (state hover dibangun di build; lihat §11) | tidak tercatat |
| 3 | Scroll homepage: parallax latar kartun (cityscape, helikopter, balon) | Scroll, homepage | Terverifikasi | 1 detik cubic-bezier(.19,1,.22,1) |
| 4 | Scroll halaman About: buku 3D berputar dari cover depan ke cover belakang, section teks slide masuk | Scroll, halaman About | Terverifikasi | 0,5 detik cubic-bezier(.34,1.56,.64,1) |
| 5 | Audio player "CH. BOOK SYNOPSIS" / "0:00 — 3:34" | Tidak dites, homepage | BELUM TERAMATI (tidak pernah dimainkan) | tidak tercatat |

Terverifikasi: 2 animasi. Belum teramati: 3 animasi.

## 9. Alur

Homepage: pil "CHAPTER SUMMARIES", "ABOUT THE BOOK", "DOWNLOAD" — hero cityscape kartun + kartu putih "THE SEARCH FOR WORK SynthDrive Digital" / "Anecdotes to help leaders find work SynthDrive Digital" / "by David Lubofsky" + tombol panah bundar kuning — audio player "CH. BOOK SYNOPSIS" / "0:00 — 3:34" + pil "ENTER WITHOUT SOUND". Halaman kedua /about: huruf raksasa "ABOUT" + buku 3D — section "I NEVER SET OUT TO BE A LEADER." — section "I HAD TO LEAVE HOME TO BUILD A BETTER LIFE" — section "THIS IS NOT AN ALL-OR-" — strip statistik ("16,020" / "words") — strip adegan ilustrasi.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Loader kata-angka §12 saja dan tidak dibangun sebagai animasi; build langsung menampilkan homepage. Load 30–40 detik dicatat sebagai observasi browser, bukan durasi animasi.
- Parallax baris 3 §8A: durasi 1 detik adalah `.home-mask` (transform 1 detik cubic-bezier(.19,1,.22,1), delay 0,1/0,2/0,3 detik per mask); `.home__head` 0,75 detik easing sama (delay 0,25 detik) dan `.home__fade` opacity 0,5 detik ease-out (delay 0,25 detik) dicatat di sini. Build memakai transisi 1 detik easing sama untuk lapisan latar.
- Buku baris 4 §8A: `.bb__content` 0,3 detik ease-out (delay 0,5 detik) dicatat di sini; build memakai transisi 0,5 detik cubic-bezier(.34,1.56,.64,1) untuk putaran buku dan 0,3 detik ease-out (delay 0,5 detik) untuk konten teks.
- KONTRADIKSI — dicatat dua arah, tidak direkonsiliasi: (a) Hover smiley teramati di browser (wajah smiley kuning raksasa muncul saat hover tombol panah bundar kuning) dan state hover-nya dibangun di build — namun baris 2 §8A dicatat BELUM TERAMATI sesuai keputusan drafting. (b) Nilai terminal hover smiley terukur di CSS (clip-path 0,65 detik masuk / 0,75 detik dasar, panah 0,5 detik, teks melingkar spin 5 detik linear infinite) — namun nilai itu tetap terminal-only di section INSPEKSI TERMINAL, tidak masuk §8A, dan tidak dipakai sebagai durasi build; hover smiley di build tampil instan tanpa transisi.
- Audio player dibangun statis (teks "CH. BOOK SYNOPSIS" / "0:00 — 3:34" apa adanya), tanpa elemen audio dan tanpa pemutaran.
- Pil "ENTER WITHOUT SOUND" dibangun apa adanya sebagai pil kuning.
- Statistik: hanya "16,020" / "words" yang terbaca; statistik lain di strip itu tidak dibangun.
- Paragraf yang terpotong dikutip apa adanya dan tidak dilengkapi.
- "CHAPTER SUMMARIES" dan "DOWNLOAD" tidak dibuka saat observasi; pilnya statis di build.
- Cityscape, helikopter, balon udara dan adegan ilustrasi digambar ulang sederhana (bukan aset asli); foto penulis diganti placeholder berlabel.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Loader: sampul buku "THE SEARCH FOR WORK SynthDrive Digital" / "Helping leaders keep themselves and their people happy and mentally healthy." / "by David Lubofsky"; kata angka raksasa "FOURTEEN", "ONE HUNDRED", "EIGHTY SIX"; "Loading Chapters" di kiri bawah. Daftar kata loader di situs (terminal) memakai ejaan "fourty" apa adanya.
- Statistik lain di strip halaman About tidak terbaca di screenshot dan tidak dikutip.
- Paragraf di bawah "I NEVER SET OUT TO BE A LEADER." terpotong di screenshot; paragraf "I HAD TO LEAVE HOME TO BUILD A BETTER LIFE" terpotong di "I swapped sweltering Louisi"; heading "THIS IS NOT AN ALL-OR-" terpotong di screenshot.
- Isi halaman "CHAPTER SUMMARIES" dan "DOWNLOAD" tidak teramati (tidak dibuka saat observasi).
- Tidak ada cookie modal yang terlihat di screenshot.
