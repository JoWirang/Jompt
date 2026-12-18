# Prompt Replika 1:1 — Type & Grid Craft (typegridcraft.example)

Replika situs Type & Grid Craft (gabungan No. 376) secara 1:1 dari spesifikasi di bawah ini. Ikuti spesifikasi persis apa adanya: teks verbatim termasuk typo, warna dideskripsikan dengan kata-kata (jangan karang kode hex atau nama font), durasi animasi hanya yang terukur ("tidak tercatat" bila tidak terukur), jangan tambah elemen yang tidak ada di spesifikasi, jangan replika banner cookie/privasi (teksnya hanya ada di §12 spesifikasi). Nilai CSS terukur (durasi, easing, font, token warna) ada di section INSPEKSI TERMINAL di bawah — nilai itu berasal dari file CSS situs, bukan karangan.

---
# Spesifikasi Replika 1:1 — Type & Grid Craft (typegridcraft.example)

- Nomor gabungan: 376 (DPS-500 #176)
- Sumber: Godly
- Jenis: Studio kreatif / ide (imersif, WebGL/3D-led), pengalaman tentang ide, talenta, dan pengetahuan.
- URL: https://typegridcraft.example
- Diobservasi live: 27 November 2026 (Environment 1, batch 36; observasi ulang Environment 2 ~21:29–21:35 Makkah, lihat ADDENDUM di laporan batch 36). Homepage dimuat 2× di tiap environment, di-scroll atas-bawah, hover 2× pada elemen kunci, satu tampilan kedua dibuka (scene utama di URL yang sama, via klik "EXPLORE").
- Status: hidup, tidak butuh login. Di Env 1 situs tidak pernah tembus layar "LOADING" (45+ detik, 2× load); di Env 2 situs TER-RENDER setelah load >40 detik — hidup, bukan situs mati. Kontradiksi ini dicatat apa adanya (lihat §8 dan §12).

## 1. Identitas

- Nama situs: Type & Grid Craft
- Deskripsi: situs studio kreatif imersif tentang ide — entry screen hitam, lalu scene pegunungan emas full-screen, lalu satu paragraf besar dengan beam cahaya scroll-linked.
- Bahasa tampilan: Inggris (URL /en).

## 2. Peta Situs

- Homepage: https://typegridcraft.example
- Halaman kedua yang dibuka: scene utama di URL yang sama — klik "EXPLORE" tidak navigasi ke URL lain; URL tetap sama. Tidak ada halaman lain yang bisa dibuka (tombol "menu" hanya di-hover, tidak diklik).
- Tidak ada header, hero text block, menu navigasi, atau footer yang pernah tercapai.

## 3. Header & Navigasi

- Tidak ada header atau menu navigasi yang terlihat di entry screen.
- Setelah klik "EXPLORE", overlay scene menampilkan: "menu" + bar vertikal di kanan atas, "sound" + lingkaran kosong di kanan bawah, "↓ scroll" di kiri bawah (sebagian terpotong di tepi kiri pada beberapa tampilan).
- "menu" (hover 2×, tanpa perubahan, tidak diklik), "sound" (hover 2×, tanpa perubahan, tidak diklik), tombol "scroll" (tombol panah bawah, tidak diklik).
- Teks tombol/tautan yang tercatat di page data tapi tidak terlihat/klikable karena overlay loading (Env 1): "scroll" (button), "m e n u c l o s e" (button), "sound" (button).

## 4. Hero

- Tidak ada hero konvensional. Urutan tampilan: layar "LOADING" hitam (Env 1, tidak pernah tembus; Env 2, ~40–45 detik) → entry screen hitam ("Type & Grid Craft" / "Type & Grid CraftÉES" / "EXPLORE") → scene pegunungan emas full-screen setelah klik "EXPLORE" → paragraf besar dengan beam cahaya saat scroll.
- Entry screen: layar hitam penuh; di tengah dua titik putih kecil bertumpuk vertikal di samping kata "Type & Grid Craft" (baris atas) dan "Type & Grid CraftÉES" (baris bawah); "EXPLORE" abu redup di bawah-kanan; di paling bawah tengah: "BY ENTERING THE SITE, YOU AGREE TO OUR USE OF COOKIES." — baris cookie ini HANYA §12, TIDAK di build.
- Scene pegunungan emas: langit hazy golden-olive, matahari pucat terang rendah di tengah kejauhan, pegunungan hampir hitam kiri-kanan, lantai lembah pucat, jejak cahaya golden-white menyala diagonal ke kiri bawah.

## 5. Bagian Homepage

- Entry screen (lihat §4): "Type & Grid Craft", "Type & Grid CraftÉES", "EXPLORE".
- Scene pegunungan emas full-screen (lihat §4), dengan overlay: "menu |" (kanan atas), "CLICK TO ILLUMINATE" samar di tengah, "↓ scroll" (kiri bawah), "sound ○" (kanan bawah).
- Paragraf besar: satu paragraf huruf raksasa memenuhi layar, dengan beam cahaya terang melintang diagonal. Teks paragraf yang terlihat, verbatim: "Collective intelligence is at the heart of its creative process. A collaboration of inventive and passionate emerging talents." — baris pertama terpotong di tepi atas pada beberapa tampilan (ditandai cut off, tidak dilengkapi); ada baris teks terpotong di atasnya, juga cut off, tidak dilengkapi.
- Setelah scroll setara 20+ layar, tampilan masih pada paragraf yang sama (bergerak sangat lambat) — tidak ada section lain yang tercapai.

## 6. Teks Paragraf

- Satu-satunya teks paragraf yang terlihat, verbatim: "Collective intelligence is at the heart of its creative process. A collaboration of inventive and passionate emerging talents."
- Paragraf dideskripsikan di laporan sebagai huruf kapital raksasa (outline abu pucat → putih solid mengikuti beam) — tetapi teks yang dikutip di laporan tertulis dalam huruf kalimat biasa ("Collective intelligence…"). Kedua catatan ini dicatat apa adanya, tidak direkonsiliasi; di build, teks ditulis verbatim seperti yang dikutip.
- Tidak ada teks paragraf lain yang terlihat — jangan karang kelanjutan paragraf.

## 7. Footer

- Footer tidak pernah tercapai meski scroll ekstensif (20+ layar) — BELUM TERAMATI, tidak dibangun, tidak dikarang.
- Tidak ada teks footer yang terlihat di layar. Item menu/footer yang ada di page data tapi tidak terlihat dicatat di §12.

## 8. Animasi & Interaksi

- Satu-satunya gerakan nyata yang terverifikasi: beam cahaya scroll-driven yang mengiluminasi huruf paragraf (outline abu → putih solid mengikuti scroll; halus; tidak ada durasi tetap). Beam digerakkan JS (scroll listener), tanpa durasi.
- Scene hero (pegunungan/matahari/jejak cahaya): tidak ada gerakan otomatis terukur (screenshot 5 detik dan ~3 menit berselang, posisi sama).
- Titik putih kecil di tengah scene bergerak mengikuti pointer mouse — itu indikator pointer, BUKAN animasi otomatis; jangan dibangun sebagai animasi.
- Hover EXPLORE / menu / sound: tanpa perubahan terlihat.
- Rotasi slogan: tidak terlihat selama ~4 menit (hanya "CLICK TO ILLUMINATE" yang tampil).
- Indikator "↓ scroll": tanpa gerakan teramati.
- Transisi load ("LOADING" → entry screen) dan transisi klik EXPLORE (entry → scene): perubahan tidak terlihat terjadi, durasi tidak terukur (total load >40 detik).
- Kontradiksi antar environment soal indikator loading: di Env 1 posisi/tampilan dua titik putih tengah bergeser sedikit antar screenshot yang diambil selang beberapa detik (konsisten dengan denyut/blink indikator loading); di Env 2 titik tampak tidak berubah 5 detik berselang. Kedua pengamatan dicatat apa adanya; status §8A #1 tetap BELUM TERAMATI.
- Kontradiksi soal pemicu render: di Env 2 entry screen baru muncul setelah total ~40–45 detik + percobaan scroll — tidak dapat dipastikan apakah scroll yang memicunya atau load yang akhirnya selesai.
- Reload tidak mempertahankan state (kembali ke layar "LOADING").

### 8A. Tabel Per-Animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Indikator loading: layar hitam "LOADING" + dua titik putih tengah — denyut tidak terukur (Env 2: titik tampak tidak berubah 5 detik berselang) | Load, homepage | BELUM TERAMATI (indikator loading, bukan animasi konten; denyut tidak terverifikasi) | tidak tercatat |
| 2 | Transisi load: layar "LOADING" → layar entry "Type & Grid Craft / Type & Grid CraftÉES / EXPLORE" — perubahan tidak terlihat terjadi, durasi tidak terukur (total >40 detik) | Load, homepage | BELUM TERAMATI | tidak tercatat |
| 3 | Klik EXPLORE: entry → scene pegunungan emas — scene baru sudah hadir penuh, tanpa fade/gerakan teramati | Klik EXPLORE, entry screen | BELUM TERAMATI (perubahan instan, bukan gerakan terukur) | tidak tercatat |
| 4 | Scroll: beam cahaya terang bergerak melintasi paragraf besar, huruf berubah dari outline abu pucat ke putih solid mengikuti scroll | Scroll, paragraf besar | TERVERIFIKASI (scroll-linked; JS scroll listener, tanpa durasi) | tidak tercatat |
| 5 | Scene hero (pegunungan/matahari/jejak cahaya): tidak ada gerakan otomatis terukur (screenshot 5 detik dan ~3 menit berselang, posisi sama) | Otomatis, scene hero | BELUM TERAMATI (statis) | tidak tercatat |
| 6 | Hover EXPLORE / menu / sound: tidak ada perubahan terlihat | Hover 2×, entry + scene | BELUM TERAMATI | tidak tercatat |
| 7 | Rotasi slogan: 7 slogan ada di page data, tidak ada rotasi terlihat selama ~4 menit — hanya "CLICK TO ILLUMINATE" yang tampil | Otomatis, scene | BELUM TERAMATI (tidak ada rotasi terlihat) | tidak tercatat |
| 8 | Indikator "↓ scroll": tidak ada gerakan teramati | Scene | BELUM TERAMATI (statis) | tidak tercatat |

Terverifikasi: 1. Belum teramati: 7.

## 9. Warna & Tipografi

- Entry screen dan loading: latar hitam seluruhnya; teks putih; "LOADING" huruf kecil abu pucat, spasi lebar, huruf kapital, sans-serif polos; "EXPLORE" abu redup.
- Scene: langit hazy golden-olive (emas kehijauan pucat), matahari pucat terang, pegunungan hampir hitam, lantai lembah pucat, jejak cahaya golden-white (emas-putih).
- Paragraf: huruf outline abu pucat yang berubah menjadi putih solid saat beam cahaya melewatinya.
- Warna dideskripsikan dengan kata-kata di sini; nilai terukur dari stylesheet (kode hex dan nama font) ada di section INSPEKSI TERMINAL pada prompt final — nilai itu berasal dari file CSS situs, bukan karangan.

## 10. Halaman Kedua — Scene Utama (URL yang Sama)

- URL: https://typegridcraft.example (URL yang sama; klik "EXPLORE" tidak navigasi).
- Teks terlihat: "CLICK TO ILLUMINATE", "menu |", "↓ scroll", "sound ○", paragraf "Collective intelligence is at the heart of its creative process. A collaboration of inventive and passionate emerging talents." (baris pertama terpotong di beberapa tampilan).
- Animasi: beam cahaya scroll-driven seperti di §8.
- Tidak ada halaman lain yang bisa dibuka (tombol "menu" hanya di-hover, tidak diklik). Footer tidak tercapai meski scroll ekstensif.

## 11. Responsif & Batasan

- Hanya ukuran desktop yang diobservasi; tampilan lain (tablet/mobile) tidak terverifikasi.
- Tidak ada formulir yang diisi, tidak ada login yang dicoba, tidak ada banner cookie dengan tombol Accept/Allow — baris cookie dibiarkan tak tersentuh (klik "EXPLORE" memasuki situs dan baris cookie menyatakan masuk = setuju cookie; tidak ada kontrol Accept/Allow yang diklik karena tidak ada yang ditampilkan).
- Load sangat lama: entry screen baru muncul setelah total ~40–45 detik + percobaan scroll di Env 2; di Env 1 tidak pernah tembus dalam 45+ detik. Di build, layar "LOADING" TIDAK dibangun sebagai penunda — build langsung menampilkan entry screen (loading >40 detik adalah perilaku load, bukan konten).
- Area klik "CLICK TO ILLUMINATE" dan tombol "menu" TIDAK diklik → interaksinya BELUM TERAMATI; di build keduanya dibangun statis (data-dead), jangan dikarang fungsinya.
- Titik putih kecil yang mengikuti pointer mouse adalah indikator pointer, bukan animasi — tidak dibangun sebagai animasi di build.
- Beam cahaya dibangun dengan JS scroll listener (tanpa durasi), sesuai observasi; huruf paragraf berubah outline abu pucat → putih solid mengikuti posisi scroll.
- Tidak ada audio di build (tombol "sound" tidak diuji; jangan tambah elemen audio).

## 12. Catatan — Tidak Terverifikasi / Hanya §12

- Baris cookie di entry screen: "BY ENTERING THE SITE, YOU AGREE TO OUR USE OF COOKIES." — hanya §12, TIDAK di build (tidak ada banner cookie yang direplika).
- Tujuh slogan yang ada di page data tapi TIDAK terlihat di layar — hanya §12, TIDAK di build: "AMAZEWITHEMOTION", "ENLIGHTENMINDS", "SPREADKNOWLEDGE", "IMAGINEEXPERIENCES", "AWAKENYOURCURIOSITY", "MAGNIFYTALENTS", "ILLUMINATETOMORROWWITHYOURIDEAS".
- Teks lain di page data tapi tidak terlihat di layar — hanya §12: "I L L U M I N A T E T O M O R R O W W I T H Y O U R I D E A S", "Type & Grid Craft LOADING LOADING BY ENTERING THE SITE, YOU AGREE TO OUR USE OF COOKIES.", "CLICKTOILLUMINATE".
- Footer tidak pernah tercapai (20+ layar scroll, paragraf yang sama) — BELUM TERAMATI, tidak dikarang.
- Area klik "CLICK TO ILLUMINATE" / "ILLUMINATE TOMORROW WITH YOUR IDEAS" dan tombol "menu" TIDAK diklik — interaksinya BELUM TERAMATI, jangan dikarang.
- Nilai CSS terminal (5 token durasi, tanpa keyframes) hanya tercatat di section INSPEKSI TERMINAL pada prompt final — tidak ada yang jelas milik animasi §8A, sehingga semua durasi §8A tetap "tidak tercatat".
- Di Env 1 situs tidak pernah tembus layar "LOADING" (45+ detik, 2× load); di Env 2 situs ter-render setelah >40 detik — situs HIDUP, bukan mati; perbedaan environment dicatat apa adanya.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://typegridcraft.example — dicek terminal 27 Nov 2026, homepage 55.932 byte, HTTP 200, tidak diblokir. Satu-satunya CSS: inline `<style>` di homepage (1 blok, 27.806 karakter); Nuxt/Vue scoped CSS (`[data-v-...]`). Tidak ada file `.css` eksternal. Animasi situs digerakkan JS (Nuxt + WebGL); CSS hanya menyimpan sedikit transisi.
- Font: **"Barlow"** 6×; `"Barlow",Arial,Helvetica,sans-serif` 2× (font link Barlow juga ada di HTML).
- Warna token (hanya 4 token unik): **#fff** 16×, **#000** 5×, **#bbbab2** 3×, **#3e3d36** 2×. Cocok dengan observasi: layar hitam + teks putih/abu pucat.
- Durasi & easing (terukur dari CSS — total hanya 5 token durasi; tidak ada `animation-duration` sama sekali, semuanya `transition`):
  | Elemen / konteks | Durasi | Easing | Sumber |
  |---|---|---|---|
  | `.nuxt-progress` — width | **100ms** (`.1s`) | — | inline style |
  | `.nuxt-progress` — opacity | **400ms** (`.4s`) | — | inline style |
  | `.link[data-v-7823738c]` — color | **2000ms** (`2s`) | **cubic-bezier(.33,1,.68,1)** | inline style |
  | `.button[data-v-3936698a]` — color | **200ms** (`.2s`) | **cubic-bezier(.61,1,.88,1)** | inline style |
  | `.circle[data-v-99e23fd8]` — transform | **500ms** (`.5s`) | **ease-in-out** | inline style |
- Keyframes / `animation`: **tidak ada** (0 `@keyframes`).
- Layout: breakpoint `@media (min-width:850px)` 59×, `(min-width:500px)` 25×, `(min-width:0)` 20×, `(min-width:1920px)` 1×, `(min-width:850px) and (max-height:820px)` 1×; radius hanya `50%` 1×; ukuran teks paling sering `10px` 7×, `15px` 6×, `13px` 3×, `12px` 2×, `18px` 2×, `1vw` 2×; ukuran besar (vw/rem): `9.33333vw`, `6.80339vw`, `6.25vw`, `10.66667rem`, `7.63698rem`, `5.72917rem`, `4.26667rem`, `3.73333rem`, `13.33333rem`; H1: tidak ada rule `h1` khusus (hanya reset generik `font-size:100%`); container `.container-max-width { width:calc(100% - 13.33333rem); margin:auto }` (juga `133.33333rem` dan `87.76042rem` di breakpoint), `.container[data-v-6c212b60] { width:78.66667vw; margin:auto }` (71.61458vw / 71.25vw di breakpoint); grid: tidak ada `display:grid`; inline style: 0 atribut `style=` di homepage.
- Kaitan dengan §8A (376: 1/8) — **tidak satu pun durasi §8A terisi dari CSS**:
  - §8A #4 (beam cahaya scroll-linked, TERVERIFIKASI): tidak ada nilai CSS yang cocok. Tidak ada keyframes, tidak ada `animation-timeline`, tidak ada durasi scroll — beam digerakkan JS. Durasi tetap **tidak tercatat**.
  - §8A #1 (dua titik putih loading, denyut): tidak ada nilai CSS yang cocok. Tidak ada keyframes/animation untuk indikator loading. Durasi tetap **tidak tercatat**.
  - Satu-satunya nilai yang mendekati elemen loading adalah `.circle` transform `.5s` ease-in-out — tapi itu SVG circle (stroke `#fff`, `transform-origin:center`, kemungkinan cincin progres), BUKAN dua titik putih; jangan dikaitkan paksa.
  - `.link` color 2s dan `.button` color .2s adalah transisi warna hover menu/tombol yang tidak pernah teramati (loading overlay menutupi semua kontrol) — dicatat saja, bukan durasi §8A.

---

## GENERATION PROMPT

Bangun replika 1:1 situs Type & Grid Craft sebagai satu file `index.html` mandiri (CSS/JS inline, tanpa aset eksternal, tanpa gambar/video/audio) dari spesifikasi di atas. Tampilkan entry screen hitam ("Type & Grid Craft" / "Type & Grid CraftÉES" dengan dua titik putih kecil bertumpuk vertikal di sampingnya, "EXPLORE" abu redup di bawah-kanan; klik "EXPLORE" beralih instan ke scene — tanpa fade), lalu scene pegunungan emas full-screen (langit hazy golden-olive, matahari pucat rendah di tengah, pegunungan hampir hitam kiri-kanan, lantai lembah pucat, jejak cahaya golden-white diagonal ke kiri bawah; overlay "menu" + bar vertikal kanan atas, "CLICK TO ILLUMINATE" samar di tengah, "↓ scroll" kiri bawah, "sound" + lingkaran kosong kanan bawah — semuanya statis/data-dead), lalu paragraf besar "Collective intelligence is at the heart of its creative process. A collaboration of inventive and passionate emerging talents." dengan beam cahaya scroll-linked (JS scroll listener, tanpa durasi): huruf berubah dari outline abu pucat ke putih solid mengikuti posisi scroll. Semua teks verbatim dari spesifikasi, huruf kapital ditulis persis huruf besar (jangan pakai CSS text-transform). JANGAN tampilkan baris cookie, JANGAN tampilkan ketujuh slogan, JANGAN bangun footer (tidak pernah tercapai), JANGAN bangun layar "LOADING" sebagai penunda, JANGAN buat titik putih mengikuti pointer mouse. Warna memakai nama warna CSS deskriptif (bukan kode hex); font memakai keluarga generik sans-serif.
