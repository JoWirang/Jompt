# Prompt Replika 1:1 — ChronoBox Digital Jóna — https://chronoboxdigital.example

Buat replika 1:1 situs di atas sebagai SATU file index.html mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview). Ikuti spesifikasi di bawah ini persis.

ATURAN DASAR (tidak boleh dilanggar):
1. Teks disalin VERBATIM persis seperti di spesifikasi, termasuk typo, ejaan aneh, dan kata yang tersambung tanpa spasi. Jangan lengkapi teks yang terpotong.
2. Warna dideskripsikan dengan kata-kata saja. JANGAN karang kode hex warna dan JANGAN karang nama font. Di build, font-family hanya keluarga generik (sans-serif, serif, monospace). Nama font dan token hex di section INSPEKSI TERMINAL adalah data terukur dari inspeksi terminal — hanya untuk teks prompt, JANGAN disalin ke build.
3. Durasi animasi: pakai "tidak tercatat" kecuali spesifikasi mencatat durasi terukur. JANGAN karang angka durasi.
4. Banner cookie/persetujuan dan dialog pop-up TIDAK PERNAH direplika di build. Teksnya hanya ada di bagian 12 spesifikasi.
5. TANPA elemen audio di build. Video diganti placeholder berlabel tanpa pemutaran.
6. Tulis huruf kapital secara literal apa adanya; jangan pakai properti CSS yang mengubah kapitalisasi teks.
7. Teks yang hanya ada di data halaman (bagian 12) TIDAK masuk ke build.
8. Tabel per-animasi di bagian 8A harus direplika apa adanya; hanya animasi berstatus Terverifikasi yang diimplementasikan sebagai gerakan di build, sisanya tampil statis.
9. Durasi/easing di tabel 8A HANYA dari section INSPEKSI TERMINAL; bila nilainya tidak ada di sana atau tidak dapat dipetakan pasti ke animasi tersebut, tulis "tidak tercatat".

---

# Spesifikasi Replika 1:1 — ChronoBox Digital Jóna — https://chronoboxdigital.example

Gabungan No. 372 (DPS batch 35, Godly). Diobservasi live 27 Nov 2026 (Environment 1). Homepage dimuat 2× (load awal + reload), seluruh homepage di-scroll, hover 2× pada "LEARN MORE" dan pada "Halli", satu halaman kedua dibuka (LEARN MORE — Eater 404). Tidak ada form yang diisi, tidak ada login, tidak ada tombol like/aksi yang diklik, tidak ada banner cookie yang teramati di situs ini pada tampilan mana pun.

## 1. Identitas

- Nama situs: ChronoBox Digital
- URL: https://chronoboxdigital.example
- Jenis: Food & Drink (restoran, bar, bioskop di Reykjavík; kini sudah tutup). Situs memorial / penghormatan satu halaman.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner yang teramati.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar merah muda pucat; merah kuat untuk surat dan judul; merah gelap/hitam untuk kutipan besar; teks putih pada logo oval merah.
- Hurufnya serif yang tebal, padat, agak bergaya kuno untuk judul dan surat, dengan sans-serif polos untuk label bagian kecil ("Design", "Food and drinks", "Branding", "Good times", "Thank you").
- Nama font persis dan token warna terukur dari inspeksi terminal ada di section INSPEKSI TERMINAL pada prompt.md (bukan dari pengamatan browser).

## 3. Header dan navigasi

- Tidak ada menu navigasi sama sekali; tanpa menu header dan tanpa footer.
- Tautan: "Halli" (dua kali), "Lóla", "LEARN MORE".
- Tombol: "Previous Slide" dan "Next Slide" di bawah carousel sarapan dan lagi di bawah carousel "Good times" (total 4 tombol).
- Gambar bisa diklik (membuka penampil) tetapi tidak diklik.
- Tidak ada formulir, tidak ada login.

## 4. Hero

- Tidak ada hero terpisah; halaman dibuka dengan logo potret oval merah, lalu "ChronoBox Digital Jóna has been closed."

## 5. Isi homepage

- Satu halaman scroll yang sangat panjang, kolom tengah berisi teks dan baris-baris gambar lebar penuh, di atas latar merah muda pucat.
- Bagian-bagian dalam urutan: logo potret oval merah — "ChronoBox Digital Jóna has been closed." — surat — Design (baris foto) — kutipan besar — Food and drinks — Dining / Christmas menu — kutipan Eater + LEARN MORE — carousel sarapan — Drinks — Branding — carousel Good times — Thank you — logo potret penutup.
- "2023" muncul dalam teks gambar logo ("established in 2023"); "top 20" adalah satu-satunya angka lain.
- Semua teks terlihat (verbatim, typo dipertahankan):

- "ChronoBox Digital Jóna has been closed."
- "This website is to honor all the hard work we put into creating a unique place, in the heart of Reykjavík."
- "A letter from Halli" (Halli adalah tautan)
- "I created this place in memory of my mom, ChronoBox Digital Jóna Jónsdóttir. She was an artist and costume designer. I lost her when I was eleven years old."
- "As many moms, she was the best mom in the world."
- "She was warm, kind and giving. Incredibly funny and creative. She could make anything out of nothing. She was soft and tender. Courageous and strong. I grew up across the street from where you are now. This was" [kutipan yang tertangkap berakhir di tengah kalimat; kalimat-kalimat berikutnya hanya tertangkap sebagian]
- "She taught me to see the beauty in everything. To look for the joy, even in moments of pain."
- "My hope is that this place helped you feel safe and cared for. That our food and drinks tasted like" [kutipan yang tertangkap berakhir di sini]
- "That you created new memories here with your friends and family, or just by yourself. And maybe you'" [kutipan yang tertangkap berakhir di sini]
- "Thank you for giving us your time. We know it's precious."
- "Design"
- "It was made to feel like a dream. A place you've never seen before, but somehow familiar. Every deta" [kutipan yang tertangkap berakhir di sini]
- "“One of the most beautiful restaurant I have ever been to.”"
- "Gordon Ramsey" [ejaan sesuai yang tampil]
- "Including purdy bathrooms."
- "I love movies. I love everything about them. The plots, the twists, escaping in to another world. Ci" [kutipan yang tertangkap berakhir di sini; "in to" ditulis dua kata seperti yang tampil]
- "But mostly I love the shared experience of going to a theater and watching a movie with others. So w" [kutipan yang tertangkap berakhir di sini]
- "Food and drinks"
- "Our food was French grandma cooking. If your French grandma was an amazing chef. It was rustic, abun" [kutipan yang tertangkap berakhir di sini]
- "Dining"
- "Christmas menu ❤️"
- "“One of the top 20 restaurants in Reykjavík””" [tanda kutip penutup ganda seperti yang tampil]
- "LEARN MORE"
- "Drinks"
- "Custom beer and signature cocktail"
- "Branding"
- "I wanted everything we made to feel like part of a whole, while still being unique. From the logo to" [kutipan yang tertangkap berakhir di sini]
- "Good times"
- "We had some great times at ChronoBox Digital At its best we filled the place with life, laughs and love. We" [kutipan yang tertangkap berakhir di sini]
- "Thank you"
- "Creating this place was incredibly hard, for many reasons, and closing it after all that work was de" [kutipan yang tertangkap berakhir di sini]
- "I want to end with gratitude. To all the people who made this possible. To our guests, staff, design" [kutipan yang tertangkap berakhir di sini]
- "And I'm so grateful you gave your time to my dream that lives on in Lóla, a new place by Michelin ch" [kutipan yang tertangkap berakhir di sini] — kalimat berlanjut di halaman sebagai "Lóla, a new place by Michelin chef Sigurður Laufdal."
- "Halli" (tautan, diulang di akhir)

- Tidak ada harga.

## 6. Footer

- Tanpa footer.

## 7. Halaman kedua — LEARN MORE (https://chronoboxdigital.example)

- Satu-satunya tautan konten eksternal situs ini MATI. Tautan membuka tab baru yang menampilkan "404 Not Found | Eater" dengan teks, verbatim:

- "404 Not Found"
- "We've looked everywhere for this page, and we can't find it."
- "You can go home, or read the latest stories here."
- "The Latest"
- "A Look Inside the New Restaurant From the Team Behind Silver Lyan"
- "You can find us on Facebook, Instagram, Threads, YouTube, and more."
- "Terms of Use"
- "Privacy Notice"
- "Cookie Policy"
- "Accessibility"
- "Cookie Settings"

- Tidak ada animasi yang teramati di halaman 404 itu.
- Catatan: kutipan Eater di homepage ChronoBox Digital Jóna karena itu menaut ke halaman yang sudah tidak ada lagi.

## 8. Animasi

- Load (load 1 dan load 2 identik): halaman langsung dimuat dengan potret, teks, dan foto terlihat; tidak ada loader, tidak ada pop-up, tidak ada banner cookie. Reload mempertahankan posisi scroll di tengah halaman. Gambar ter-decode normal.
- Scroll naik-turun: bagian dan foto muncul seketika, tanpa gerakan fade-in atau slide yang teramati.
- Hover (LEARN MORE dan "Halli", masing-masing 2x): tidak ada gerakan; "Halli" bergaris bawah dan tetap bergaris bawah, tanpa gerakan.
- Kedua carousel menampilkan set gambar yang diduplikasi (setiap gambar sarapan muncul dua kali, mengesankan strip yang berulang), tetapi Previous/Next tidak diklik, dan tidak ada slide otomatis yang terlihat selama halaman diamati, sehingga tidak ada gerakan carousel yang tercatat.
- Setiap perubahan yang terlihat bersifat instan. Durasi: tidak tercatat.
- Nilai CSS dari inspeksi terminal (block fade-in 800ms, galeri 500ms, mask 600ms, image fade-in 600ms) hanya ada di section INSPEKSI TERMINAL pada prompt.md — browser tidak melihat fade saat scroll, jadi nilai itu tidak dipetakan ke baris §8A mana pun dan tidak direplika sebagai animasi di build.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Load: halaman langsung dimuat dengan potret, teks, dan foto terlihat; tidak ada fade, slide, rotasi, atau loop | Load, homepage | BELUM TERAMATI (tidak ada gerakan yang terlihat pada kedua load) | tidak tercatat |
| 2 | Scroll: bagian dan foto muncul seketika, tanpa gerakan fade-in atau slide | Scroll naik-turun, homepage | BELUM TERAMATI (perubahan instan) | tidak tercatat |
| 3 | Hover "LEARN MORE" dan "Halli": tidak ada gerakan; "Halli" bergaris bawah dan tetap bergaris bawah | Hover, tautan "LEARN MORE" dan "Halli" | BELUM TERAMATI (tidak ada gerakan yang terlihat, masing-masing di-hover 2x) | tidak tercatat |
| 4 | Carousel sarapan dan "Good times": tidak ada slide otomatis selama halaman diamati; tombol Previous/Next tidak diklik | Carousel, homepage | BELUM TERAMATI (tidak ada gerakan carousel yang tercatat) | tidak tercatat |

Terdokumentasi: 0 animasi. Belum teramati: 4 animasi.

## 9. Alur

Satu halaman scroll: logo oval — "ChronoBox Digital Jóna has been closed." — surat — Design — kutipan besar — Food and drinks — Dining / Christmas menu — kutipan Eater + LEARN MORE (tautan mati ke Eater 404) — carousel sarapan (Previous/Next tidak diklik) — Drinks — Branding — carousel Good times (Previous/Next tidak diklik) — Thank you — logo potret penutup. Tautan "Halli" (dua kali) dan "Lóla" tidak diklik di sesi ini.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Teks surat yang terpotong di laporan tetap terpotong di build — jangan dilengkapi. Kalimat terakhir surat tetap berakhir di "Michelin ch" seperti tertangkap.
- Carousel sarapan dan "Good times": tombol Previous/Next tampil tapi tidak diklik — build menampilkan kontrol sebagai kontrol data-dead, tanpa gerakan; set gambar yang diduplikasi diganti blok placeholder netral.
- Foto dan baris foto diganti blok placeholder netral (tanpa aset eksternal, tanpa gambar) — build tidak memakai gambar apa pun.
- Tautan LEARN MORE mati (Eater 404) — halaman Eater TIDAK dibangun; di build tautan itu data-dead.
- Nilai CSS dari inspeksi terminal (block fade-in 800ms, galeri 500ms, mask 600ms, image fade-in 600ms) hanya ada di section INSPEKSI TERMINAL pada prompt.md — browser tidak melihat fade saat scroll, jadi nilai itu tidak dipetakan ke baris §8A mana pun dan tidak direplika sebagai animasi di build.
- Logo potret oval: potret di dalamnya diganti blok oval merah netral dengan teks "established in 2023" yang terekam dari teks gambar logo; isi potret tidak direplika.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Tautan LEARN MORE mati — halaman Eater menampilkan "404 Not Found | Eater" beserta teks halaman 404 (lihat §7); halaman Eater tidak dibangun di build.
- Teks surat yang terpotong tetap terpotong; kalimat-kalimat berikutnya hanya tertangkap sebagian.
- Gambar bisa diklik (membuka penampil) tetapi tidak diklik di sesi ini.
- Reload mempertahankan posisi scroll di tengah halaman.
- Nilai CSS dari inspeksi terminal (lihat section INSPEKSI TERMINAL pada prompt.md): block fade-in 800ms cubic-bezier(.4,0,.2,1), galeri 500ms ease-in-out, mask 600ms, image fade-in 600ms cubic-bezier(.4,0,.2,1). Browser tidak melihat fade saat scroll — nilai ini tidak direplika sebagai animasi di build.
- Tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://chronoboxdigital.example — dicek terminal 27 Nov 2026 ~20:20 Makkah, homepage **1.941.993 byte**, CSS **7 file, total 1.785.015 karakter** (`site.css` 1.287.554 + `static.css` 489.094 + `user-account-core.css` 2.221 + `comp-button.css` 1.087 + `comp-image.css` 2.578 + `comp-scrolling.css` 2.376 + `comp-html.css` 105). Platform: Squarespace. Catatan: sebagian besar nilai di bawah adalah framework Squarespace; nilai khusus situs ditandai.
- Font (khusus situs): heading **Sansita**, body **Nunito Sans** (`--body-font-font-family:"Nunito Sans"`, weight 400, line-height 1.5em, letter-spacing 0em); fallback framework: Clarkson, Helvetica Neue, Helvetica, Arial, sans-serif.
- Warna token (khusus situs): `--accent-hsl:355.56,81.82%,93.53%` (pink muda), `--black-hsl:354.19,68.28%,55.49%`, `--darkAccent-hsl:226.5,58.82%,13.33%`, `--lightAccent-hsl:357.14,67.74%,93.92%`, `--white-hsl:0,0%,100%`. Hex tersering di semua CSS: `#fff` (135×), `#000` (76×), `#272727` (25×), `#3e3e3e` (22×), `#f6f6f6` (13×), `#A9A9A9` (13×), `#f0523d` (12×), `#0e0e0e` (11×), `#FAFAFA` (10×).
- Durasi & easing (terukur dari CSS):

| Elemen | Durasi | Easing | Sumber |
|---|---|---|---|
| Block fade-in (kutipan/blok konten) | opacity + transform **800ms** | cubic-bezier(.4,0,.2,1) | site.css (`.block-animation-fade-in`) |
| Galeri masuk/keluar (`gallery-image-enter/exit-from-left/right`) | **500ms** (`.5s`), both | ease-in-out | site.css |
| Mask gambar portfolio index | **600ms** | (tanpa easing, `both`) | site.css |
| Image fade-in | **600ms** | cubic-bezier(.4,0,.2,1), forwards | site.css |
| Underline link slide in/out | **600ms** (`.6s`) | cubic-bezier(.19,1,.22,1), forwards | site.css |
| Transisi umum (opacity/transform) | **200ms / 300ms / 400ms / 600ms / 1s** | cubic-bezier(.4,0,.2,1), cubic-bezier(.2,.6,.3,1), cubic-bezier(.19,1,.22,1), ease, ease-in-out | site.css |
| Hover/klik kecil | **100ms / 140ms / 150ms / 170ms / 250ms / 350ms** (`.35s` = 350ms) | linear / ease-in-out / cubic-bezier(.4,0,.2,1) | site.css |
| Spinner / loading | **750ms** linear infinite, **1s** linear infinite, **1.5s** ease-in-out infinite, **2s** linear infinite, **2.4s** cubic-bezier(0,.2,.8,1) infinite, dot **2.1s** steps(1) | — | site.css |
| Easing tersering (semua CSS) | cubic-bezier(.4,0,.2,1) (119×), ease (104×), ease-in-out (57×), cubic-bezier(.2,.6,.3,1) (30×), cubic-bezier(.19,1,.22,1) (23×) | | |
| Keyframes | `gallery-image-enter/exit-from-left/right`, `image-fade-in`, `portfolio-index-background-image-mask--mask-*-in/out` (8 arah), `underlineSlideIn/Out`, `tmpl-anim-fade-up/scale-up/stretch-up/clip-*`, `riseandfadein`, `shake-three`, `spin`, `sqs-spin`, `keyframes-spinner/bar/circle/check`, `loading-dot-2/3`, `no-image-fade-in`, `hideContent` (2s), `plyr-*`, `bounceIn/Out` | | |

- Layout & mobile: breakpoint **max-width 767px** (mobile) / **min-width 768px** (desktop) — 162 aturan tiap sisi; juga 575px, 432px, 1024px (pointer:coarse); `prefers-reduced-motion:reduce` ada (11 aturan). Ukuran teks (khusus situs): heading-1 **4rem (64px)**, heading-2 **2.8rem**, heading-3 **2.2rem**, heading-4 **1.6rem**, body **1rem**, small **.9rem** (`--heading-*-size-value`); font-size tersering di semua CSS: 12px, 1rem, 14px, 13px, 16px. Radius tersering: `50%`/`100%` (lingkaran), `300px`/`500px` (pil), `.4rem`, `8px`, `16px`. H1 di HTML mentah tanpa class ukuran (contoh teks: "ChronoBox Digital Jóna has been closed.", "Dining", "Christmas menu", "Drinks"); grid Tailwind tidak dipakai (Squarespace) — kolom grid tidak tercatat dari class; inline `style="...transition..."` tidak ada di HTML.
- Yang BELUM TERAMATI: ukuran H1 per breakpoint (H1 tanpa class ukuran di HTML), grid kolom, container max-width situs (nilai framework saja yang terukur).
- Pemetaan ke §8A: TIDAK ADA nilai di atas yang jelas milik keempat baris §8A — browser tidak melihat fade saat scroll (block fade-in 800ms dan galeri 500ms hanya tercatat di CSS, tidak teramati di browser). Semua durasi §8A tetap "tidak tercatat".
