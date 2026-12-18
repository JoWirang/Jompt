# Prompt Replika 1:1 — Outline — https://notetypeone.example — DPS #253 (gabungan No. 453)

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

---

# Spesifikasi Replika 1:1 — Outline — https://notetypeone.example

Gabungan No. 453 (DPS #253, batch 51, SiteInspire). Diobservasi live 28 Nov 2026 (~00:53–01:01 +03, browser task, Env 1, desktop). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada "Studio" dan "Type", satu halaman kedua dibuka (Studio). Tidak ada form yang diisi, tidak ada login, tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.

## 1. Identitas

- Nama situs: Note & Type One
- URL: https://notetypeone.example
- Jenis: situs studio branding/desain, sangat mengandalkan gambar; satu homepage + halaman kedua Studio.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner yang teramati.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar belakang putih, teks hitam.
- Placeholder krem pucat / beige pucat berbentuk persegi panjang di tempat gambar belum termuat.
- Satu gambar yang termuat menunjukkan semangkuk perak berisi kartu di atas permukaan pucat.
- Jenis huruf serif klasik dan polos untuk teks isi/footer, dan sans-serif tinggi dan polos untuk wordmark "OUTLINE" dan judul grid.
- Tidak ada nama font yang dicatat; tidak ada kode hex yang dicatat.

## 3. Header dan navigasi

- Header minimal: logo "Outline" di kiri, tiga tautan tengah "Work", "Studio", "Type" (halaman saat ini ditandai dengan bullet "•").
- Tautan berupa teks saja, tanpa tombol.
- Hover "Studio" dan "Type" 2×: tidak ada perubahan yang terlihat di tangkapan layar.

## 4. Hero

- Kata "OUTLINE" dalam huruf kapital hitam yang sangat besar, di tengah, di atas slideshow gambar layar penuh.
- Caption slide di kiri bawah, contohnya saat load pertama "Journée" dan kemudian "Kloo" (lihat §2).
- Di tengah bawah terdapat titik-titik slide (slide dots).

## 5. Isi homepage

### 5.1 Slideshow hero

- Slideshow 7 slide; teks yang terlihat: "Displaying slide 1 of 7".
- Caption slide yang teramati: "Journée" dan "Kloo". Pada load kedua, slide pertama yang ditampilkan adalah "Kloo", bukan "Journée".
- Caption slide pertama tercatat sebagai "Journée [terpotong]" dalam ekstraksi teks browser; tidak dilengkapi.

### 5.2 Work grid

- Grid karya 4 kolom berisi kartu proyek (gambar di atas judul kecil).
- Judul grid yang terlihat: "Laureate", "Heyday", "Journée", "Market House", "Acre", "Omsom", "Hop Atomica", "Millers All Day".
- Beberapa judul grid terpotong di tepi kartu dalam tangkapan layar dan tidak dikutip lebih lanjut.
- Sebagian besar gambar grid tidak pernah termuat dalam sesi ini — tetap berupa persegi panjang beige pucat; hanya gambar kartu "Laureate" (label kuning-hijau pucat) yang ter-render.

## 6. Footer

- Pernyataan footer dua baris: "Leave open the possibility of creating something you can't quite envision yet." / "Identity, strategy and experience design for the most imaginative brands."
- "hello@notetypeone.example".
- "Instagram", "Pinterest", "Are.na", "Twitter".
- Tidak ada baris copyright atau alamat yang terlihat di tangkapan layar.

## 7. Halaman kedua — Studio (https://notetypeone.example)

- "Outline specializes in brand foundations – the essential elements that make a brand identifiable, unmissable and successful. Our unique process links strategy and design at every stage, defining brands through an inside-out approach to unlock deep meaning and bold ideas."
- "Inquire about starting a project: hello@notetypeone.example"
- "We prioritize full-scope engagements; we reserve select spots for condensed, limited-scope brand spr[terpotong]"
- Judul "CAPABILITIES".
- Judul "TEAM" — nama tim: "Ky Allport Creative Director", "Margaret Pilarski Strategy Director", "William Allport Design Director", "Ashton Guyatt Studio Manager", "Faith Dwight", "Special Projects".
- "SELECT PRESS, AWARDS, SPEAKING" dengan daftar press bernomor, contoh: "01 SHOPIFY", "02 CREATIVE BOOM" / "Inside Outline: the South Carolina studio bringing brands' inner truth to life", "07 FAST COMPANY" / "The pantry is getting a high-design makeover, and it's paying off".
- "CONTACT" / "hello@notetypeone.example" / "Charleston, SC" / "+1 843.754.6465".
- Bagian atas halaman Studio menunjukkan area kosong pucat yang besar (gambar tidak termuat).

## 8. Animasi

- Slideshow hero: gambar/caption hero berubah antar slide ("Journée" pada load pertama, "Kloo" pada load kedua; "Displaying slide 1 of 7").
- Load/paint: gambar hero dan grid muncul terlambat atau tidak sama sekali (banyak yang tidak pernah muncul).
- Hover "Studio" / "Type": tidak ada perubahan yang terlihat di tangkapan layar.
- Tidak ada durasi animasi yang terukur — semua durasi "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Slideshow — hero — gambar/caption berubah ("Journée" → "Kloo") | Load / pergantian slideshow otomatis, hero | TERVERIFIKASI | tidak tercatat |
| 2 | Load paint — gambar hero dan grid muncul terlambat atau tidak sama sekali | Load/scroll, hero dan grid | BELUM TERAMATI (loading — gambar muncul terlambat; sebagian besar tidak pernah muncul) | tidak tercatat |
| 3 | Hover — "Studio" / "Type" | Hover, header | BELUM TERAMATI (tidak ada perubahan yang terlihat) | tidak tercatat |

Terverifikasi: 1 animasi. Belum teramati: 2 animasi.

## 9. Alur

Homepage: header ("Outline" / "Work" / "Studio" / "Type") — slideshow hero layar penuh "OUTLINE" — grid karya 4 kolom — footer pernyataan besar dengan email dan tautan sosial. Halaman kedua Studio: pernyataan spesialisasi brand foundations — "CAPABILITIES" — "TEAM" — "SELECT PRESS, AWARDS, SPEAKING" — "CONTACT".

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Sebagian besar gambar tidak termuat dalam sesi observasi — diganti placeholder krem pucat berlabel (bukan foto asli).
- Hanya caption slide "Journée" dan "Kloo" yang teramati; caption 5 slide lainnya belum teramati dan tidak dikarang — slide 3–7 ditampilkan tanpa caption.
- Kalimat yang terpotong dalam ekstraksi teks browser tetap terpotong; tidak dilengkapi.
- Interval ganti slide slideshow tidak tercatat — pergantian slide di build terjadi lewat klik titik slide, bukan timer otomatis.
- Hanya 1 dari 3 animasi yang Terverifikasi; 2 lainnya tampil statis di build.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Tidak ada cookie banner yang teramati di homepage maupun di Studio.
- Klik "Studio" tidak langsung bernavigasi; halaman Studio baru muncul pada pembacaan ulang berikutnya.
- Reload memakan waktu lama untuk paint (awalnya hanya header yang terlihat; aksi reload dilaporkan melewati deadline).
- Studio branding/desain di Charleston, SC. Situs sangat bergantung pada gambar dan ter-render buruk dalam sesi ini karena sebagian besar gambar tidak termuat.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://notetypeone.example — dicek terminal 28 Nov 2026, URL final https://notetypeone.example — HTTP 200 — homepage 167.549 byte.
- CSS berhasil didownload: 1 file (32.103 byte) — `https://notetypeone.example`.
- Durasi terukur (transition/animation): .3s (7×), .15s (2×), .1s (2×), .5s (1×), .2s (1×). Pemakaian: `a{transition:.3s}`; `.pill{transition:.3s}`; `.transition-smooth{transition:.3s}` (dipakai juga di H1 hero dan grid); `.transition` duration .15s cubic-bezier(.4,0,.2,1); delay utility .1s/.15s/.5s (delay-100, delay-150, delay-500). Interval ganti slide slideshow TIDAK terukur dari CSS (JS-driven; tidak ada keyframes slideshow di CSS).
- Easing: cubic-bezier(.4,0,.2,1) (1×, pada class `.transition`); easing lain tidak tercatat.
- Keyframes: tidak tercatat di CSS yang didownload.
- Nama font: SigniferLight (6×), SigniferLightItalic (5×), RulesRegular (5× + 1×, dengan fallback ui-sans-heading/system-ui/-apple-system/BlinkMacSystemFont/Segoe UI/Roboto/Helvetica Neue/Arial), ui-monospace stack (1×).
- Token warna (hex terbanyak): #0000 (8×), #fff (5×), #1a1a1a (4×), #9ca3af (2×). Situs hampir monokrom hitam-putih + placeholder krem (warna placeholder tidak terukur sebagai token hex di CSS ini).
- Breakpoint: min-width 768px / 992px / 1441px; max-width 767px (16×), 1440px / 1199px / 991px (1× masing-masing).
- Radius: 9999px (1×), .25rem (1×), 0 (1×).
- Ukuran teks: 17px (3×), 42px (3×), 14px (2×), 24px (2×), 40px (2×), 20px (2×), 11px (2×), 32px (1×), 18px (1×), clamp(60px,8vw,102px) (1×). H1 hero: `.text-massive{font-size:clamp(60px,8vw,102px);line-height:1;letter-spacing:.02em}` + `.text-massive{font-family:RulesRegular,...}`; H1 lain `.text-17` (17px).
- Inline style di HTML: 87 atribut — contoh: `min-height:0px`, `left:-35px;top:-35px`, `opacity:0`, `color:transparent` (banyak elemen slideshow/grid yang opacity-nya dikendalikan JS).
- Container/grid: class `container-full`, `grid-layout` (dipakai berulang, termasuk `grid-layout md:transition-smooth`, `col-span-full grid w-full md:gap-[25px]`, grid work `2xl:grid-cols-4 lg:grid-cols-6 md:grid-cols-2`, `gap-x-[calc(10vw_+_40px)]`).
- Cross-check string: "Laureate" — KETEMU (2× di HTML homepage).
- Catatan: durasi .3s/.15s di atas TIDAK dipasangkan ke animasi §8A mana pun — tidak ada nilai yang jelas milik slideshow, load paint, atau hover — sehingga §8A tetap "tidak tercatat" untuk ketiganya.
- Status: TERINSPEKSI.
