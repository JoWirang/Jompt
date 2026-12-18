# Prompt Replika 1:1 — Workshop Morrow Objects Works Guide — https://morrowobjectsworks.example

Buat replika 1:1 situs di atas sebagai SATU file index.html mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview). Ikuti spesifikasi di bawah ini persis.

ATURAN DASAR (tidak boleh dilanggar):
1. Teks disalin VERBATIM persis seperti di spesifikasi, termasuk typo, ejaan aneh, dan kata yang tersambung tanpa spasi. Jangan lengkapi teks yang terpotong.
2. Warna dideskripsikan dengan kata-kata saja. JANGAN karang kode hex warna dan JANGAN karang nama font. Di build, font-family hanya keluarga generik (sans-serif, serif, monospace).
3. Durasi animasi: pakai "tidak tercatat" kecuali spesifikasi mencatat durasi terukur. JANGAN karang angka durasi.
4. Banner cookie/persetujuan dan dialog pop-up TIDAK PERNAH direplika di build. Teksnya hanya ada di bagian 12 spesifikasi.
5. TANPA elemen audio di build. Video diganti placeholder berlabel tanpa pemutaran.
6. Tulis huruf kapital secara literal apa adanya; jangan pakai properti CSS yang mengubah kapitalisasi teks.
7. Teks yang hanya ada di data halaman (bagian 12) TIDAK masuk ke build.
8. Tabel per-animasi di bagian 8A harus direplika apa adanya; hanya animasi berstatus Terverifikasi yang diimplementasikan sebagai gerakan di build, sisanya tampil statis. Pengecualian yang dicatat di §11 spesifikasi: hover "Buy on Amazon" memakai :hover state di build meskipun baris §8A-nya BELUM TERAMATI.
9. Halaman kedua eksternal (geni.us) TIDAK dibangun — hanya didokumentasikan di spesifikasi.

---

# Spesifikasi Replika 1:1 — Workshop Morrow Objects Works Guide — https://morrowobjectsworks.example

Gabungan No. 546 (DPS batch 70, OnePageLove). Diobservasi live 28 Nov 2026 ~03:45–03:56 Makkah, browser cloud Env 1, desktop 1919×998. Homepage dimuat 2×, di-scroll penuh, hover 2× pada tombol utama, satu halaman kedua dibuka (eksternal, URL saja — lihat §9). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie-consent modal yang menutupi halaman mana pun.

## 1. Identitas

- Nama situs: Morrow Objects Works
- URL: https://morrowobjectsworks.example
- Jenis: landing page buku (satu homepage + tautan pembelian eksternal).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate.

## 2. Struktur

- Urutan homepage dari atas ke bawah: hero dua panel — bagian ulasan (reviews) — bagian isi buku (contents) — bagian penutup hitam (closing).
- Hero: panel kiri berisi logo, headline, dan tombol pembelian; panel kanan berupa blok kuning besar berisi buku 3D dan grafis stiker bundar.
- Bagian ulasan: kartu-kartu merah muda di atas latar pucat.
- Bagian isi buku: kartu-kartu putih dengan dotted leaders dan nomor halaman.
- Bagian penutup: blok hitam dengan teks perpisahan dan daftar "Jump to".

## 3. Warna

- Latar homepage krem pucat; blok hero kanan kuning cerah; kartu ulasan merah muda; kartu isi buku putih; bagian penutup hitam.
- Kata-kata terakhir headline berwarna koral merah-oranye.
- Stiker hero: oranye, merah muda, hijau, dan biru.
- Tombol "Menu" hitam dengan teks putih; tombol "Buy on Amazon →" krem pucat dengan teks hitam.
- Warna dideskripsikan dengan kata-kata saja (described, no hex published); tidak ada kode hex yang dicatat di sini.

## 4. Tipografi

- Heading memakai sans-serif besar, tebal, dan membulat; body memakai sans-serif polos yang lebih kecil.
- Tidak ada nama font yang dicatat di sini (described, no hex published).

## 5. Layout

- Hero dua panel berdampingan: kiri teks, kanan blok kuning besar.
- Bagian ulasan berupa grid kartu; bagian isi buku berupa kartu-kartu berisi baris-baris dengan dotted leaders dan nomor halaman di kanan.
- Bagian penutup hitam satu kolom dengan daftar "Jump to" bernomor.
- Hanya ukuran desktop yang dicek (lihat §10).

## 6. Komponen

- Tombol "Menu" (pill hitam, teks putih, kanan atas).
- Tombol "Buy on Amazon →" (pill krem pucat, teks hitam) di hero; tombol "Amazon →" dan "Goodreads →" (pill krem pucat di atas kartu kuning) di bagian ulasan.
- Overlay Menu full-screen: terbuka saat "Menu" diklik, berisi "1 — Welcome", "2 — Authors", "3 — Reviews", "4 — Content" dalam pill berwarna dan tombol "Buy on Amazon →" selebar penuh; Escape menutupnya. Item-item Menu adalah anchor jumps di dalam homepage, bukan halaman terpisah.
- Buku 3D di panel kuning hero: dirender sebagai elemen 3D/canvas, bukan foto (0 gambar HTML di halaman ini).
- Grafis stiker bundar di hero dan di area isi buku.
- Badge kecil di bawah hero: "4.6" dengan lima bintang (sebagian terpotong di satu screenshot).
- Kartu ulasan dengan lima bintang hitam; kartu isi buku dengan dotted leaders dan nomor halaman.

## 7. Konten/teks

Teks di bawah ini verbatim persis dari screenshot, termasuk typo. Teks yang terpotong di tepi viewport dikutip apa adanya dan tidak dilengkapi.

- Kiri atas: "The Workshop" / "Morrow Objects Works Guide"
- Kanan atas: "Menu"
- "Learn how to design & teach educational workshops that work every time."
- "Whether workshops are your whole world or just a small part, this book will equip you with the tools to design and run a brilliant session, every time, with no stress or drama."
- "Buy on Amazon →"
- "4.6" (dengan lima bintang, dalam badge kecil di bawah hero, sebagian terpotong di satu screenshot)
- "About the authors"
- "Hi! We're Rob & Devin"
- "We've designed everything from 20-minute teasers to 3-month intensives, in locations ranging from Co" [terpotong di screenshot]
- "Reviews"
- "What people are saying about The Workshop Morrow Objects Works Guide"
- Judul-judul ulasan, semuanya terlihat: "Funny, Clear, Concise — an excellent read for anyone who teaches"; "Everything you need to know to design and teach a successful workshop"; "Punchy and relevant"; "A great and easy read, helping to define an end-to-end process to build workshop delight!"; "An absolute must-read for anyone giving presentations / workshops"; "Wow. This book is phenomenal"; "Well-structured, super pragmatic"; "No fluff"; "Amazing guide to creating workshops"; "I highly recommend this book for anyone who teaches, runs public speaking events, and/or workshops"
- Isi ulasan yang terbaca penuh di screenshot: "Just straight to valuable information on how to facilitate highly successful workshops. It's an easy read. A lot of what you will learn in this book can be used to improve your workshops right away." — "Maryan"; "I don't consider myself a beginner, but I definitely lacked some frameworks and structure, and this is a topic with few options available. The book is great, to the point, and a handy reference guide." — "Nacho"; "You probably couldn't ask for any better guide to help you prepare and deliver a successful workshop. With science and education-based learning and teaching methods, Rob and Devin provide several chapters on how to present and present a valuable workshop that helps students to achieve the learning objectives you set for them." — "Matt" (masing-masing dengan lima bintang hitam). Isi ulasan lain hanya terlihat sebagian di screenshot dan karena itu tidak dikutip penuh.
- "Read more reviews from all our readers on" — tombol: "Amazon →" dan "Goodreads →"
- "What's in the book"
- "Workshop Design Essentials" — "Part 1" — "Maintain goodwill with regular "a-ha" moments ............ 3"; "Don't start with the slides (do start with the Skeleton) ............ 7"; "Vary the Teaching Formats to improve energy, attention, and learning ............ 32"; "The five essential Teaching Formats ............ 37"; "Design your exercises and refine your schedule ............ 63"; "Begin with the bare minimum number of slides ............ 69"; "Summary of Part 1 ............ 83"
- "Facilitation Essentials" — "Part 2" — "How to introduce yourself without making everyone hate you ............ 88"; "Don't treat your audience as bigger than it is ............ 93"; "Seating and group formation ............ 99"; "Getting more from your exercises ............ 107"; "Answering student questions ............ 114"; "How to recover the crowd after an exercise ............ 119"; "Overcoming hostility, skepticism, and troublemakers ............ 126" (baris-baris Part 2 selanjutnya hanya terlihat sebagian di bawah fold)
- "Conclusion and final thoughts" — "Part 3" — "Appendix: Advanced Teaching Formats ............ 182"; "Appendix: An example of inventing, testing, and perfecting a new exercise ............ 203"
- Stiker bundar oranye di area isi buku, teks melengkung: "TIPS, CHECKLISTS, AND GUIDES"
- Bagian penutup hitam: "Hey! Thanks for stopping by and checking out the book." / "When we started doing workshops professionally, we were really quite inexperienced. However, we were passionate and had something important to teach. So, we showed up each day, made numerous mistakes, and slowly improved our practice. We developed a system that allowed us to design great workshops quickly and teach them effortlessly. And that's what we're sharing in this book. So, if you have something you want to teach, and if you've made it this far, why not give it a read?" / "— Rob & Devin" / "Jump to" / "1 — Welcome" / "2 — Authors" / "3 — Reviews" / "4 — Content" / "Buy on Amazon" / "Oh, by the way, Rob has also written a couple of other books: one about talking to customers and one" — "The Mom Test" / "Write Useful Books"
- Grafis stiker hero (terlihat di screenshot): "OVER / 18,000 / COPIES SOLD" (oval oranye); "START / WITH A / SKELETON" (lingkaran merah muda, dengan gambar tulang bersilang); "SCHEDULE SPRINGS HELP YOU FLOW" (lingkaran hijau, teks melengkung, dengan gambar pegas merah muda); "• MAKE ENGAGING WORKSHOPS • / WITH TEACHING FORMATS" (oval biru).
- Sampul buku itu sendiri terbaca: "How to design & teach workshops that work every time." / "The Workshop Morrow Objects Works Guide" / "Devin Hunt" (baris terakhir kecil dan sebagian sulit dibaca di screenshot).

## 8. Animasi

- Load / idle — pemicu: page load dan waktu berjalan / gerakan mouse; elemen: buku 3D di panel kuning hero; efek: buku tidak ada saat first paint, lalu muncul, dan orientasinya berubah antar screenshot (edge-on, hanya terlihat spine, lalu front-facing dan miring); durasi: tidak tercatat.
- Hover, "Buy on Amazon →" (di-hover 2×) — pemicu: hover; elemen: tombol; efek: tombol berubah hitam pekat dan labelnya tidak terbaca di screenshot itu; menggerakkan mouse menjauh mengembalikan pill krem pucat dengan teks hitam; durasi: tidak tercatat.
- Hover, "Menu" — pemicu: hover; elemen: pill "Menu"; efek: tidak ada perubahan terlihat yang tertangkap; durasi: tidak tercatat.
- Klik, "Menu" — pemicu: klik; elemen: overlay menu full-screen; efek: overlay hitam terbuka di atas homepage yang blur, berisi "1 — Welcome", "2 — Authors", "3 — Reviews", "4 — Content" dalam pill berwarna dan tombol "Buy on Amazon →" selebar penuh; menekan Escape menutupnya; durasi: tidak tercatat.
- Scroll — pemicu: scrolling; elemen: bagian ulasan dan isi buku; efek: bagian-bagian masuk tampilan saat di-scroll; tidak ada fade atau slide terpisah yang terukur durasinya; durasi: tidak tercatat.
- Tidak ada durasi animasi yang terukur — semua durasi "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing | Keterangan |
| 1 | Buku 3D berputar di panel kuning hero (orientasi berubah antar screenshot: edge-on hanya spine, lalu front-facing dan miring) | Terverifikasi | tidak tercatat | Buku = canvas/three.js; tidak ada kecepatan rotasi terukur |
| 2 | Hover "Buy on Amazon →" (berubah hitam pekat, label tidak terbaca) | BELUM TERAMATI | tidak tercatat | Perubahan warna teramati, tetapi durasi 150ms hanya dari terminal (terminal-only) — bukan durasi animasi terverifikasi; build memakai :hover state |
| 3 | Hover "Menu" (pill hitam kanan atas) | BELUM TERAMATI | tidak tercatat | Tidak ada perubahan terlihat pada kedua hover |
| 4 | Klik "Menu" — overlay hitam full-screen terbuka | BELUM TERAMATI | tidak tercatat | Overlay terbuka dan Escape menutupnya (perubahan state teramati), tetapi gerakan/durasi pembukaannya tidak terukur |
| 5 | Scroll — bagian ulasan dan isi buku masuk tampilan | BELUM TERAMATI | tidak tercatat | Tidak ada fade atau slide terpisah yang terukur |

Terverifikasi: 1 animasi. Belum teramati: 4 animasi.

## 9. Halaman kedua

- Halaman kedua terpenting adalah tautan pembelian, yang bersifat eksternal. Isinya tidak diobservasi — URL saja: https://morrowobjectsworks.example ("Buy on Amazon").
- Halaman kedua eksternal didokumentasikan, TIDAK dibangun di build.

## 10. Responsif

- Hanya ukuran desktop yang dicek (1919×998). Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Buku 3D = canvas (0 gambar HTML di halaman ini; browser melaporkan 0 HTML images decoded sepanjang observasi). Build membentuk buku sebagai bentuk CSS (sampul + spine + halaman) — stand-in, bukan render 3D asli. Buku di build muncul setelah jeda singkat 800ms dengan fade 300ms (meniru panel kuning yang kosong saat first paint, buku baru muncul setelah delay) dan orientasinya berubah perlahan lewat pergantian sudut rotasi setiap 4000ms — ketiga nilai ini adalah placeholder implementasi, durasi asli "tidak tercatat"; didisclose juga di laporan-beda.
- Overlay Menu di build terbuka instan tanpa durasi terukur dan item-itemnya adalah anchor jumps ke bagian homepage (Welcome = hero, Authors, Reviews, Content); Escape menutup overlay.
- TIDAK ADA harga di homepage. Satu-satunya rute pembelian adalah tautan Amazon.
- Perbedaan penulisan yang dicatat dua arah, tidak direkonsiliasi: tombol di hero dan di overlay tertulis "Buy on Amazon →" (dengan panah), sedangkan di bagian penutup hitam tertulis "Buy on Amazon" (tanpa panah). Build memakai masing-masing bentuk persis seperti terlihat di lokasinya.
- Tidak ada kontradiksi internal lain yang tercatat dalam laporan untuk situs ini.
- Badge "4.6" sebagian terpotong di satu screenshot; build menampilkan "4.6" dengan lima bintang secara penuh seperti bentuk badge-nya.

## 12. Yang TIDAK direplika / tidak teramati

- Tidak ada cookie-consent modal yang muncul atau menutupi halaman mana pun selama observasi — tidak ada teks banner cookie untuk direplika; tidak ada banner cookie di build.
- Isi ulasan selain tiga yang terbaca penuh (Maryan, Nacho, Matt) hanya terlihat sebagian di screenshot — tidak dikutip penuh dan tidak dibangun di build; kartu ulasan tersebut hanya menampilkan judulnya.
- Baris-baris Part 2 selanjutnya di bawah "Overcoming hostility, skepticism, and troublemakers ............ 126" hanya terlihat sebagian di bawah fold — tidak dikutip dan tidak dibangun.
- Baris terakhir sampul buku ("Devin Hunt") kecil dan sebagian sulit dibaca di screenshot — dibangun seperti tertulis di §7 dengan catatan keterbacaan ini.
- Isi halaman kedua eksternal (geni.us) tidak diobservasi — hanya URL di §9, tidak dibangun.
- Tidak ada foto lain di halaman ini; bagian ulasan dan isi buku hanya teks dan kartu berwarna.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://morrowobjectsworks.example — dicek terminal 28 Nov 2026 ~04:02–04:20 Makkah, homepage HTTP 200, 100.988 byte.
- CSS: 1 file berhasil diunduh — `/_next/static/chunks/bfac1010887d75da.css`, 25.202 byte. Plus 7 blok `<style>` inline yang sangat kecil (32–43 karakter, hanya definisi warna tema) dan 13 atribut `style=` inline di HTML.
- Durasi terukur (file CSS): 150ms (1×), 200ms (2×), 300ms (2×). Default Tailwind v4: `--default-transition-duration:.15s` (150ms). Kelas `transition-colors` dipakai tombol "Buy on Amazon" (hover hitam).
- Easing: `cubic-bezier(.4,0,.2,1)` (default), `--ease-in: cubic-bezier(.4,0,1,1)`, `--ease-out: cubic-bezier(0,0,.2,1)`.
- Keyframes: TIDAK ADA di CSS.
- Font: `suisseIntl` (@font-face 4× + `suisseIntl Fallback` 1×); fallback sistem `ui-sans-serif, system-ui, sans-serif`.
- Warna (token): `--color-brand-yellow:#f6be0c`, `--color-brand-orange:#ff542f`, `--color-brand-pink:#f3a3d5`, `--color-brand-blue:#3338dd`, `--color-brand-green:#42a853`; latar `#ece7db`, teks `#212125`, `#fff`.
- Breakpoint: Tailwind `sm 40rem / md 48rem / lg 64rem / xl 80rem` (640/768/1024/1280px) + kustom `min-width:2000px` (kelas `4xl:`) dan `@media (hover:hover)`.
- Radius: `var(--radius-xl)` = .75rem, `var(--radius-2xl)`, `100%` (stiker bundar), `rounded-full` di tombol/pill.
- Ukuran teks: skala `--text-xs:.75rem, --text-sm:.875rem, --text-base:1rem, --text-lg:1.125rem, --text-xl:1.25rem, --text-2xl:1.5rem, --text-4xl:2.25rem, --text-5xl:3rem, --text-6xl:3.75rem`. H1: `text-4xl` (2.25rem), `md:text-[4.8vw]`, `leading-none`, `font-bold` — "Learn how to design & teach educational workshops that work *every time.*" (span `text-brand-orange`).
- H1/container/grid: tidak ada class `container`; pembungkus utama `mx-auto max-w-[2400px]`; grid ulasan `sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 4xl:grid-cols-6`; stiker bundar `grid place-items-center rounded-full -rotate-12`.
- Buku 3D / canvas: 1 `<canvas style="display:block">` dalam `<div id="book-canvas">`, pembungkusnya inline `style="opacity:0"` (buku muncul belakangan — cocok dengan observasi load 1: panel kuning kosong dulu). HTML mentah mengandung "rotation" 0× dan "three" 0×. 12 chunk JS `_next/static/chunks/*.js` dicek (curl + grep): satu-satunya hit `rotation` ada di chunk `ea649e6ae1b89d81.js` dan itu KODE LIBRARY three.js (atribut buffer `ROTATION`, shader `Rotation * ...`), BUKAN nilai rotasi buku. Tidak ada nilai kecepatan/sudut rotasi buku yang terukur dari HTML/CSS/JS.
- CATATAN PEMETAAN §8A: (a) Hover tombol "Buy on Amazon" → `transition-colors` + `hover:bg-off-black hover:text-off-white` pada elemen itu sendiri, durasi default 150ms `cubic-bezier(.4,0,.2,1)` — pemetaan ini jelas karena kelas dan durasi default-nya terukur di CSS yang sama; nilai 150ms ini TETAP TERMINAL-ONLY dan tidak mengisi sel Durasi §8A (baris §8A-nya tetap BELUM TERAMATI). (b) Buku 3D berputar (§8A T, 1/5) → tidak ada pemetaan §8A yang pasti: tidak ada durasi/keyframe/nilai rotasi di CSS; rotasi hidup di canvas/JS tanpa konstanta kecepatan yang teridentifikasi. (c) Overlay Menu (anchor jumps) → tidak ada durasi yang terpasang padanya di CSS → tidak terpetakan.
