# Prompt Replika 1:1 — Cinder Works Plus & Cinder Works Plus — https://cinderworksplus.example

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
9. Halaman kedua yang eksternal didokumentasikan saja (URL), TIDAK dibangun. Halaman kedua internal (lompat in-page, URL sama) didokumentasikan di §9 dan dibangun sebagai posisi scroll/view di file yang sama.

# Spesifikasi Replika 1:1 — Cinder Works Plus & Cinder Works Plus — https://cinderworksplus.example

Gabungan No. 591 (DPS batch 79, CSSDA; DPS #391). Diobservasi live 28 Nov 2026, browser cloud, desktop, homepage dimuat 2×, di-scroll penuh atas–bawah, hover 2× pada link daftar isi dan headline, homepage dimuat ulang 1×, satu halaman kedua dibuka (lompat in-page ke Chapter 02, URL sama). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie-consent modal yang menutupi halaman.

## 1. Identitas

- Nama situs: Cinder Works Plus
- URL: https://cinderworksplus.example
- Jenis: situs cerita/scrollytelling satu halaman panjang tentang penerbangan orbital anjing Cinder Works Plus dan Cinder Works Plus (1960), gaya koran + ilustrasi.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

- Satu halaman scroll panjang; daftar isi tetap (fixed) di kiri dengan 7 chapter.
- Hero berupa halaman depan koran: baris header, H1 besar, paragraf pembuka, deret statistik.
- Chapter berilustrasi 02–06, adegan televisi (TV set), adegan pendaratan parasut di atas bukit hijau, halaman koran akhir, lalu kredit footer.
- Urutan halaman: hero (koran) — Chapter 02 Selection — Chapter 03 Ready, Set, Go! — Main characters — Chapter 05 Voyage into orbit — TV section — Chapter 06 Returning home — koran akhir — Life On The Earth — kredit footer.

## 3. Warna

- Latar kertas krem/off-white; teks hitam.
- Aksen merah pada headline.
- Adegan luar angkasa biru navy gelap; anjing ungu/lavender; api roket oranye-merah; bukit hijau.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Heading besar bergaya koran, huruf serif tebal.
- Body kecil huruf serif.
- Label chapter huruf kecil kapital.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu kolom konten dengan daftar isi fixed di kiri.
- Hero memenuhi layar sebagai halaman koran.
- Chapter-section bertumpuk vertikal; kotak teks di atas adegan ilustrasi.
- Statistik tampil sebagai deret tiga kolom.

## 6. Komponen

- Daftar isi fixed kiri: 7 item chapter dengan nomor.
- Hero koran: baris header, H1, paragraf, statistik.
- Portal Selection: lingkaran gelap dengan empat anjing.
- Adegan roket + Bumi di latar angkasa gelap.
- Adegan TV set (televisi).
- Adegan kapsul + parasut di atas bukit hijau.
- Koran akhir "Friday, 20" + "Life On The Earth".
- Footer kredit "Produced By:".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Baris header hero: "August, 1960" / "SCIENCE AND SPACE" / "Friday, 19"
- H1: "THE JOURNEY TO THE STARS" ("TO THE STARS" merah, sisanya hitam)
- "The USSR began sending animals into space in the 1950s, using them as test pilots. The reactions of living organisms to weightlessness and g-forces were studied using them. Dogs adapted to the harsh conditions the best, which is why they became the main test subjects."
- "However, the scientists aimed much higher: not just to study the animals' reactions, but to take the experiment to the point of a successful flight into Earth's orbit and the return of the pilots alive and unharmed. This ambitious goal was more challenging than anything Soviet scientists had faced before."
- Statistik: "17 ORBITS AROUND THE EARTH" / "25 HOURS IN SPACE" / "2 BRAVE PILOT DOGS"
- Daftar isi: "Toward the stars ........ 01" / "Selection ........... 02" / "Ready, Set, Go! ........... 03" / "Main characters ........ 04" / "Voyage into orbit ........ 05" / "Returning home ........ 06" / "After the mission ........ 07"
- "CHAPTER 02" "Selection" — "Before becoming part of space history, Cinder Works Plus and Cinder Works Plus were ordinary dogs. They were selected to participate in the testing program — along with a dozen other dogs. The small animals tolerated stress and high loads the best."
- "The training consisted of tests carried out under conditions as close as possible to those in space. Scientists and doctors monitored each dog's reactions and condition."
- "CHAPTER 03" "Ready, Set, Go!" — "Preparations for the flight took several months: the dogs got used to the confined space, the stress of g-forces, and eating from special feeding machines."
- "Main characters" — "Cinder Works Plus became the team leader. She showed the best results in the trials, actively responded to changes in conditions, and learned to bark if something was wrong. Her activity and [terpotong]"
- "Cinder Works Plus, by contrast, was timid and somewhat quiet. However, she reacted calmly to stressful situations and did not lose her composure in difficult conditions. Despite her reserved nature, she remained friendly and did not display aggression."
- "CHAPTER 05" "Voyage into orbit" — "Despite the stress during takeoff, Cinder Works Plus and Cinder Works Plus behaved calmly. The vibration and g-forces did not affect their appetite or overall condition. Even in zero gravity, Cinder Works Plus and Cinder Works Plus handled their task."
- "700 000" "kilometers. The distance that Cinder Works Plus and Cinder Works Plus covered during their orbital flight."
- TV section — "Scientists monitored the dogs' condition using a television system. Everything that happened aboard the spaceship was recorded on film. During the flight, detailed indicators of the dogs' condition were documented: blood pressure, ECG, heart sounds, physical activity, and body temperature."
- "CHAPTER 06" "Returning home" — "Scientists monitored the dogs' health in real time. Their well-being remained stable, and the capsule's systems operated without major issues. But an additional challenge arose: landing in the planned zone. To keep the capsule from [terpotong]"
- "The experts who conducted the initial examination report that the animals are in excellent condition. Cinder Works Plus and Cinder Works Plus tolerated the actual orbital flight better than the tests preceding it."
- Koran akhir, "Friday, 20": "THE RETURN OF THE STAR HEROES"
- "The daily orbital flight of Cinder Works Plus and Cinder Works Plus was a scientific breakthrough. Medicine and science received the first practical data on the condition of the body in zero gravity. The data collected during this journey into orbit became the foundation for future space exploration."
- "Less than a year later, on April 12, 1961, Yuri Gagarin would make the first human spaceflight in history. Strategically, this launch relied on the experience of four-legged predecessors who had spent more than a day in orbit."
- "Life On The Earth" — "After returning, the dogs continued to live their happy lives. Just a few months after the flight, Cinder Works Plus became the mother of six puppies. One of them, Pushinka, was given to Jacqueline Kennedy — the dog grew up in the family of the President of the United States."
- "Cinder Works Plus and Cinder Works Plus found their permanent home at the State Institute of Aviation and Space Medicine. They lived a long life surrounded by loving caregivers — this is exactly what the little heroes deserved."
- Footer kredit: "Produced By:" / "Art Director Ilya Gorobtsov" / "Creator, Design Viktoria Cherniakova" / "Illustrator Victor Sukhochev" / "Motion Artist Dmitriy Ryaskin" / "Copywriter Polina Podust" / "Copywriter Sofia Kulikova" / "Developer Aleksandr Shingarev" / "CEO Nikita Kechkin" / "Team AVA Digital"

## 8. Animasi

- Load: intro loader — dua anjing berhelm di latar krem, angka berubah di kanan bawah ("05" pada load pertama, "02" pada load kedua, "05" lalu "03" setelah reload) — loader memakan waktu 10+ detik sebelum hilang, lalu hero fade in.
- Setelah reload: koran hero miring/berputar lalu lurus.
- Scroll: kotak teks chapter slide/fade in.
- Scroll: roket naik, terbang diagonal lalu horizontal melintasi adegan angkasa gelap, Bumi membesar.
- Scroll: anjing di portal Selection berputar/berubah posisi mengelilingi portal lingkaran.
- Scroll: kapsul + parasut turun di atas bukit hijau.
- Scroll: daftar isi — chapter yang sedang dilihat jadi hitam, lainnya abu (scroll-spy).
- Hover 2× pada link daftar isi dan headline: tidak ada perubahan.
- Tidak ada durasi animasi yang terukur dari observasi browser — semua durasi "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing | Keterangan |
| 1 | Load — intro loader (dua anjing berhelm, angka kanan bawah berubah) lalu hero fade in, loader 10+ detik | BELUM | tidak tercatat | Loading indicator, bukan gerakan terverifikasi |
| 2 | Setelah reload — koran hero miring/berputar lalu lurus | Terverifikasi | tidak tercatat | Koran hero berputar dari miring ke posisi lurus setelah reload |
| 3 | Scroll — kotak teks chapter slide/fade in | Terverifikasi | tidak tercatat | Kotak teks chapter muncul saat scroll |
| 4 | Scroll — roket naik, terbang diagonal lalu horizontal, Bumi membesar | Terverifikasi | tidak tercatat | Roket naik lalu terbang diagonal dan horizontal melintasi adegan angkasa; Bumi membesar |
| 5 | Scroll — anjing di portal Selection berputar/berubah posisi | Terverifikasi | tidak tercatat | Anjing berputar/berubah posisi mengelilingi portal lingkaran |
| 6 | Scroll — kapsul + parasut turun di atas bukit hijau | Terverifikasi | tidak tercatat | Kapsul dengan parasut turun di atas bukit hijau |
| 7 | Scroll — daftar isi: chapter yang sedang dilihat jadi hitam, lainnya abu | Terverifikasi | tidak tercatat | Scroll-spy pada daftar isi |
| 8 | Hover link daftar isi/headline — tidak ada perubahan | BELUM | tidak tercatat | Di-hover 2×; tidak ada perubahan pada kedua pass |

Terverifikasi: 6 animasi. Belum: 2 animasi.

## 9. Halaman kedua

- Tidak ada halaman kedua yang terpisah. Mengklik "Selection 02" melompat di dalam URL yang sama ke Chapter 02 — portal lingkaran gelap, empat anjing yang berputar, dan kotak teks pelatihan; URL tidak berubah.
- Lompat in-page ini dibangun di build sebagai second view (posisi scroll) di file yang sama: klik item daftar isi menggulir ke chapter yang bersangkutan.
- Tidak ada halaman lain yang dibuka.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Angka loader ("05" / "02" / "03") adalah counter loader (§8A BELUM) — di build TIDAK direplika sebagai counter live; angkanya berbeda tiap load sehingga tidak ada satu angka settled yang bisa dibangun; halaman tampil langsung tanpa layar loading.
- Gambar-gambar dan ilustrasi asli adalah aset gambar; di build memakai placeholder berlabel "[GAMBAR] ...".
- Chapter "After the mission" hanya ada di daftar isi; isinya tidak teramati → §12. Item daftar isi 07 di build adalah tautan mati.
- Item daftar isi 01 "Toward the stars" di build mengarah ke hero (paling atas halaman); pemetaan ini tidak terverifikasi di observasi.
- Gerakan Terverifikasi di build diimplementasikan dengan durasi stand-in — durasi asli "tidak tercatat" di §8A, jadi nilai durasi di build adalah stand-in yang diungkap di sini dan di laporan-beda, bukan nilai terukur situs: koran hero lurus 1,2 detik, kotak teks chapter slide/fade in 0,6 detik, roket terbang 3 detik, anjing portal berputar 4 detik, kapsul turun 2,5 detik. Perubahan warna scroll-spy di daftar isi tanpa durasi (ganti class langsung).
- Teks label kaleng/toples tidak ada di situs ini.
- Tidak ada yang diketik; tidak ada tautan eksternal yang dibuka.

## 12. Yang TIDAK direplika / tidak teramati

- Baris "A Person Who Believes In Fairy Tales, Eventually Finds Themselves In One" TIDAK PERNAH terlihat di screenshot — tidak dikutip dan tidak dibangun.
- Label filter TV (Brightness/Hue/Grayscale/Blur) tidak terlihat di screenshot — tidak dibangun.
- Chapter "After the mission" — heading-nya tidak terlihat sebagai heading section (hanya di daftar isi); isi chapter 07 tidak teramati — tidak dibangun sebagai section.
- Beberapa gambar gagal decode di view akhir — dicatat; di build semua gambar adalah placeholder berlabel.
- Intro loader (dua anjing berhelm + angka berubah) — keadaan loading tidak direplika.
- Tidak ada video yang terlihat diputar; tidak ada cookie modal, pop-up, atau chat widget yang terlihat di screenshot; tidak ada yang dibangun.
## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 ~05:58 Makkah (cara Moy: curl homepage 1× dengan User-Agent browser + unduh CSS + bedah python3). Homepage HTTP 200. Sumber CSS: 1 stylesheet `/_nuxt/entry.AMuYVQsR.css` (31.271 karakter) + 15 blok inline `<style>`. Stack: Nuxt/Vue + Tailwind.

- Durasi terukur (animation/transition):
  - `contents-item-in` — 0.7s `cubic-bezier(.22,1,.36,1)` forwards, delay `calc(var(--item-index)*.08s)` — selector `.contents-item`
  - `header-item-in` — 0.7s `cubic-bezier(.22,1,.36,1)` forwards — item header
  - `hero-card` enter/leave — transition opacity + transform 0.45s `cubic-bezier(.22,1,.36,1)`; enter-from `translateY(110%)`, leave-to `translate(45%,-35%) rotate(16deg)`
  - `hero-lander-anim` — 5s linear infinite; keyframes rotate(0) → rotate(-.15rad) — selector `.hero-lander-anim`
  - `kf__1..4_transform` — scale pulse 4s / 5s / 6s / 7s linear infinite (scale 1 → 1.1 / 1.05 / 1.05 / 1.03)
  - `fireAnimation` — 0.25s infinite; keyframes rotate 0deg → 0.3deg → 0deg — selector `.fire-animation`
  - `head-animation` — 3s infinite (rotate 0 → 3deg + translateY(-2%)); varian `head-animation-d0f0ba98` — 4s infinite
  - `tail-animation` — 2s infinite; varian `tail-animation-d0f0ba98` — 1s infinite (rotate -15deg ↔ 10deg, `cubic-bezier(.31,.64,.69,1.04)`)
  - `b-h-animation` / `s-h-animation` — 3s infinite (kepala anjing)
  - `noise` — 1.2s (tekstur noise translate3d acak); `noise-animation` — 0.4s infinite
  - Preloader SVG (`prel_*`: body, Group_78/80/81, ear-1/ear-2 + varian `_2`) — 7s linear infinite tiap bagian, easing `cubic-bezier(.5,0,.5,1)`
  - `page-transition-fly` — `var(--fly-duration,10s)` linear, nilai inline aktual 2s / 2.5s / 3s / 3.5s (4 layer bintang, `--fly-delay:0s`)
  - Utilitas Tailwind: `transition-duration:.15s` (default), `.duration-300` = 0.3s, `.duration-500` = 0.5s; `transition-timing-function:cubic-bezier(.4,0,.2,1)`
- Easing: `cubic-bezier(.22,1,.36,1)`, `cubic-bezier(.31,.64,.69,1.04)`, `cubic-bezier(.4,0,.2,1)`, `cubic-bezier(.5,0,.5,1)`, ease, ease-in-out, linear, `steps(3)`.
- Font: `Praho Pro` (sans-serif fallback) — satu-satunya font-face; H1 `text-[10.5vw] lg:text-[7.3vw]`, `leading-[0.95em]`, uppercase. Variabel ukuran: `--h1-font-size: calc(var(--px)*52)`, `--h2-font-size: calc(var(--px)*24)` / `*32`, `--body-font-size: calc(var(--px)*14)` / `*16` / `*17`, `--descriptor-font-size: calc(var(--px)*10)`; `--px` = .0625vw / .06667vw / .13021vw / .27778vw (per breakpoint).
- Warna (hex): `#AD0C11` (merah headline), `#D34939`, `#1A1B3A` / `#1a1b3a` (navy ruang angkasa), `#2f2921`, `#9ca3af`, `#e5e7eb`, `#fff`, `#faf8f680`, `#28282880`, rgb(234 230 225) (krem kertas), rgb(250 248 246).
- Breakpoint (min-width): 576px, 768px, 1024px, 1280px, 1440px, 1536px. Tanpa max-width. Ada `@media(prefers-reduced-motion:reduce)`.
- Border-radius: tidak ada nilai `border-radius` di CSS (class Tailwind `rounded-5` dipakai di HTML, nilainya tidak terurai di file CSS yang diunduh).
- Inline style elemen kunci: logo kepala `transform:translateY(40vh) translateX(-50%) scale(2)`; 12× `article.hero-card` `display:none`; bintang page-transition `--fly-duration:2s/2.5s/3s/3.5s`; kertas hero `opacity:1`, `[transform-origin:50%_100%]`.
- Token durasi mentah lain tanpa pemetaan: 10s (default `--fly-duration`), 15s — selector tidak teridentifikasi dalam inspeksi ini; TIDAK dipetakan ke baris §8A mana pun.
- CATATAN PEMETAAN §8A: (1) load — intro loader → kandidat: preloader SVG `prel_*` 7s linear infinite (gerak idle anjing loader). Durasi total loader TIDAK ada di CSS (digerakkan JS) → durasi loader tetap tidak terpetakan. (2) setelah reload — koran hero miring/berputar lalu lurus → kandidat: `hero-lander-anim` 5s linear infinite (rotate 0 → -.15rad) pada `.hero-lander-anim`; alternatif kandidat: transisi `hero-card` 0.45s `cubic-bezier(.22,1,.36,1)` (enter `translateY(110%)`, leave `rotate(16deg)`). Keduanya loop/transisi kartu, bukan sekali-lurus yang terverifikasi — tidak ada yang pasti. (3) scroll — kotak teks chapter slide/fade in → tidak terpetakan: tidak ada aturan CSS scroll-trigger untuk kotak teks chapter (kemungkinan GSAP/JS, tidak terlihat di CSS statis). (4) scroll — roket naik, terbang diagonal lalu horizontal, Bumi membesar → kandidat: `fireAnimation` 0.25s infinite (api roket, rotate ±0.3deg, `.fire-animation`). Gerak terbang roket + Bumi membesar TIDAK ada di CSS (JS) → tidak terpetakan. (5) scroll — anjing di portal Selection berputar/berubah posisi → kandidat: `head-animation` 3s/4s + `tail-animation` 1s/2s + `b-h/s-h-animation` 3s (gerak idle kepala/ekor anjing). Putaran/posisi portal TIDAK ada di CSS (JS) → tidak terpetakan. (6) scroll — kapsul + parasut turun di atas bukit hijau → kandidat: `hero-lander-anim` 5s linear infinite (kelas `hero-lander` = pendarat/kapsul, goyangan rotate -.15rad). Ambigu dengan baris (2) — satu keyframe yang sama, tidak bisa dipastikan milik baris yang mana. Penurunan kapsul TIDAK ada di CSS (JS) → tidak terpetakan. (7) scroll — daftar isi: chapter yang dilihat jadi hitam, lainnya abu (scroll-spy) → kandidat: `contents-item-in` 0.7s `cubic-bezier(.22,1,.36,1)`, delay `calc(var(--item-index)*.08s)` pada `.contents-item` — itu animasi MASUK item daftar isi, bukan perubahan warna scroll-spy. Perubahan warna scroll-spy sendiri tidak punya durasi di CSS (kemungkinan transition default .15s, tidak terbukti) → durasi scroll-spy tidak terpetakan. (8) hover link daftar isi/headline — tidak ada perubahan → tidak terpetakan: tidak ada aturan hover untuk link daftar isi/headline (keyframe `head-stamp-hover` ada tapi untuk stempel header, bukan link ini).
- Ringkasan pemetaan 591: 0 nilai TERPETAKAN, 6 kandidat, 2 tidak terpetakan. Semua sel Durasi §8A tetap "tidak tercatat".
