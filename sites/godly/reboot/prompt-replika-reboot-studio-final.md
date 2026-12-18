# Prompt Replika 1:1 — OpenDesk Learn Co — https://opendesklearnco.example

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

# Spesifikasi Replika 1:1 — OpenDesk Learn Co — https://opendesklearnco.example

Gabungan No. 333 (DPS batch 27, Godly). Diobservasi live 27 Nov 2026 (19:22–19:47 Makkah, Environment 1). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada tautan utama, satu halaman kedua dibuka ("Book a call" — opendesklearnco.example, situs eksternal pihak ketiga). Tidak ada form yang diisi, tidak ada login, tidak ada cookie banner yang teramati.

## 1. Identitas

- Nama situs: OpenDesk Learn Co
- URL: https://opendesklearnco.example
- Jenis: situs studio/agency (satu kolom, rata tengah), satu homepage + halaman kedua eksternal (opendesklearnco.example).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner yang teramati.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar putih polos; teks hitam untuk teks yang sudah terungkap dan teks abu-abu muda pucat untuk teks yang belum terungkap.
- Kotak membulat biru terang (logo Framer) inline di kalimat pembuka; lingkaran hijau bertuliskan "100" putih; tab kalender merah ("DEC" dan "NOV"); ikon jendela browser putih kecil.
- Huruf sans-serif besar, membulat, polos di seluruh halaman; disiplin tercantum dalam huruf besar yang sama, satu per baris.
- Nama font persis dan token warna terukur dari inspeksi terminal ada di section INSPEKSI TERMINAL pada prompt.md (bukan dari pengamatan browser).

## 3. Header dan navigasi

- Tidak ada menu header dan tidak ada bar navigasi terpisah.
- Satu-satunya kontrol: pil "Hiring · Web Designer" di atas, pil mengambang "See work +" di tengah bawah, dan tautan di baris penutup.
- Pil mengambang "See work" dengan tombol "+" (membuka dialog, tidak diklik — halaman kedua yang dipilih adalah "Book a call").

## 4. Hero

- Tidak ada hero terpisah; halaman dibuka kalimat pembuka dalam teks sangat besar: "We build world-class marketing sites for software startups."
- Dua gambar logo Framer inline yang kecil gagal termuat/decode di lingkungan ini (dua gambar gagal dilaporkan di posisi yang sama di kalimat pembuka) — dicatat seperti terlihat, bukan dilengkapi.

## 5. Isi homepage

- Kalimat pembuka: "We build world-class marketing sites for software startups."
- Caption gambar, dalam teks lebih kecil yang berulang: "album cover album cover album cover Framer".
- Baris enam gambar persegi kecil "album cover" dengan tiga nama tim: "Weareatight-knitteam" (ter-render tanpa spasi, seperti ditampilkan) / "Ivan|Design Director" / "Toni|Sr. Software Engineer" / "Adri|Design Engineer" / "with8+yearsofexperiencehelpingfoundersshowcasehowgoodtheirproductsreallyare." (ter-render tanpa spasi, seperti ditampilkan).
- Area video: persegi panjang putih membulat yang tidak terputar, menampilkan "Unable to play media."
- Daftar disiplin: "Buildinggreatsitesinvolvesmanydisciplines." (ter-render tanpa spasi, seperti ditampilkan) / "Design." / "Engineering." / "Branding." / "Copywriting" / "." / "Video." / "3D" / "." / "Interaction."
- Pernyataan penutup: "Pullingeverythingtogethercomesattheexpenseofyourproduct.Yourteamshouldneverstopshipping.That'swherew" (ter-render tanpa spasi dan terpotong persis di situ, seperti ditampilkan) / "Wedesignandbuildtheperfectsiteforyourproduct." (ter-render tanpa spasi, seperti ditampilkan) / "Wemovefast,whileensuringthehighestlevelofcraft,attentiontodetailandperformance." (ter-render tanpa spasi, seperti ditampilkan) / "Projectsstartat8weeks." (ter-render tanpa spasi, seperti ditampilkan) / "Yourproductdeservesabettersite." (ter-render tanpa spasi, seperti ditampilkan) / "Book a call" (tautan bergaris bawah).
- Ikon inline di kalimat penutup: lingkaran hijau bertuliskan "100"; dua kalender tumpang tindih berlabel "DEC" (tegak) dan "NOV" (miring di bawahnya, seperti halaman yang dibalik); ikon jendela browser putih kecil.

## 6. Footer

- "Designed in Barcelona" / "for a global audience." / "Drop us a line at" / "hello@opendesklearnco.example" / "." / "Follow us on" / "or tune in our" / "radio." / "© OpenDesk Learn Co 2025".
- Tautan: "hello@opendesklearnco.example"; tautan ke profil sosial studio dan ke "radio."

## 7. Halaman kedua — Book a call — https://opendesklearnco.example (terbuka di tab baru)

- Mengklik "Book a call" membuka halaman booking opendesklearnco.example berjudul "Intro call | OpenDesk Learn Co | opendesklearnco.example" — layanan pihak ketiga, bukan bagian dari situs OpenDesk Learn Co
- Layout: kartu putih di tengah di latar abu-abu sangat pucat, dalam tiga kolom — detail di kiri, kalender bulan di tengah, waktu tersedia di kanan. Kanan atas: tiga ikon kecil pengalih tampilan (bulanan/mingguan/kolom). Bawah: "opendesklearnco.example".
- Teks terlihat, verbatim: "OpenDesk Learn Co" / "Intro call" / "A quick intro about OpenDesk Learn Co and our services to see if we're a fit." / "15m" / "Google Meet" / "Asia/Riyadh" / "November" / "2026" / "MON" "TUE" "WED" "THU" "FRI" "SAT" "SUN" / "Mon" "30th" / "12h" "24h" / "Available times for Monday, November 30, 2026".
- Kalender: 8–29 November 2026 ditampilkan "Unavailable"; 30 November 2026 terpilih (hitam); 1–4 dan 7–11 Desember 2026 tersedia (tile abu-abu), 5–6 dan 12–13 Desember "Unavailable".
- Waktu tersedia yang tercantum untuk Senin, 30 November 2026: "13:00", "13:15", "13:30", "13:45", "14:00", "14:15", "14:30", "14:45", "15:00", "15:15", "17:30", "17:45", "19:00", "19:15", "21:00", "21:15".
- Tidak ada waktu yang dipilih dan tidak ada form yang diisi. Tidak ada animasi yang teramati di halaman ini.
- Halaman kedua eksternal ini didokumentasikan saja — tidak direplika sebagai bagian dari situs ini (§12).

## 8. Animasi

- Animasi utama situs adalah reveal kata per kata saat scroll: kalimat pembuka dan penutup yang panjang di-render abu-abu muda pucat, dan kata-kata berubah hitam satu per satu saat halaman di-scroll — di atas hanya kata-kata pertama yang hitam, di tengah scroll sekitar separuh kalimat hitam dan separuh abu-abu, dan lebih jauh ke bawah seluruh kalimat hitam. Efek yang sama berlaku pada daftar disiplin: "Engineering." terlihat hitam penuh dengan titik teal sementara "Video." berada di tengah transisi, separuh hitam dan separuh abu-abu, dan kata disiplin lainnya abu-abu atau outline.
- Pil mengambang "See work +" tetap di tengah bawah viewport saat scroll — kontrol tetap/sticky, tanpa gerakan sendiri.
- Ikon inline (lingkaran hijau "100", kalender DEC/NOV) muncul statis di screenshot; tidak ada gerakan membalik atau menghitung yang teramati di berbagai tampilan berulang.
- Hover "Book a call" 2x tidak menghasilkan perubahan terlihat di screenshot.
- Area video menampilkan "Unable to play media." dan tidak terputar, jadi tidak ada gerakan video yang teramati. Tidak ada loop, marquee, atau skeleton loading yang teramati.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Word-by-word scroll reveal: long sentences and discipline list rendered pale grey, words turn black one by one as the page scrolls ("Video." caught half black, half grey mid-transition) | Scroll, opening sentence + closing statements + disciplines list | Terverifikasi | tidak tercatat (Framer Motion, scroll-driven; no CSS duration) |
| 2 | Floating pill "See work +" stays centred at the bottom of the viewport while scrolling | Scroll, bottom centre | BELUM TERAMATI (fixed/sticky control, no motion of its own) | tidak tercatat |
| 3 | Inline icons: green circle "100", overlapping calendars "DEC" (upright) and "NOV" (tilted below, like a flipped page) | In closing statements | BELUM TERAMATI (static in screenshots; no flip or counting motion observed) | tidak tercatat |
| 4 | Hover "Book a call" | Hover, closing section | BELUM TERAMATI (no visible change on 2x hover) | tidak tercatat |

Terdokumentasi: 1 animasi. Belum teramati: 3 animasi.

## 9. Alur

Homepage: kalimat pembuka → baris gambar tim → area video → daftar disiplin → pernyataan penutup → "Book a call" → footer. Pil "See work +" mengambang di tengah bawah sepanjang scroll. Klik "Book a call" — halaman booking opendesklearnco.example eksternal (tab baru).

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Teks yang ter-render tanpa spasi direplika persis tanpa spasi ("Weareatight-knitteam", "with8+yearsofexperiencehelpingfoundersshowcasehowgoodtheirproductsreallyare.", "Buildinggreatsitesinvolvesmanydisciplines.", "Pullingeverythingtogethercomesattheexpenseofyourproduct.Yourteamshouldneverstopshipping.That'swherew", "Wedesignandbuildtheperfectsiteforyourproduct.", "Wemovefast,whileensuringthehighestlevelofcraft,attentiontodetailandperformance.", "Projectsstartat8weeks.", "Yourproductdeservesabettersite.") — jangan "diperbaiki" dengan menambah spasi.
- Kalimat penutup pertama terpotong persis di "That'swherew" — jangan dilengkapi.
- Dua gambar logo Framer inline gagal termuat di lingkungan observasi — build memakai kotak biru terang kosong sebagai placeholder seperti terlihat, bukan gambar yang dikarang.
- Area video menampilkan "Unable to play media." — build menampilkan persegi panjang putih membulat dengan teks itu, tanpa pemutaran.
- Reveal kata per kata di build mengikuti posisi scroll (kata berubah hitam saat dicapai scroll), tanpa durasi terukur — durasi §8A tetap "tidak tercatat".
- Halaman kedua adalah layanan pihak ketiga (opendesklearnco.example) — tidak direplika di build; hanya didokumentasikan di §7 dan §12.
- Dialog "See work +" tidak dibuka saat observasi — tidak ada isinya yang direplika.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Halaman kedua eksternal opendesklearnco.example (https://opendesklearnco.example): "Intro call | OpenDesk Learn Co | opendesklearnco.example"; "A quick intro about OpenDesk Learn Co and our services to see if we're a fit."; "15m"; "Google Meet"; "Asia/Riyadh"; "November" / "2026"; "Mon" "30th"; "12h" "24h"; "Available times for Monday, November 30, 2026"; kalender 8–29 November 2026 "Unavailable", 30 November 2026 terpilih, 1–4 dan 7–11 Desember 2026 tersedia, 5–6 dan 12–13 Desember "Unavailable"; waktu tersedia 13:00, 13:15, 13:30, 13:45, 14:00, 14:15, 14:30, 14:45, 15:00, 15:15, 17:30, 17:45, 19:00, 19:15, 21:00, 21:15.
- Load kedua (reload) mempertahankan posisi scroll sebelumnya, jadi halaman muncul kembali di tengah jalan pada pernyataan penutup bukan di atas.
- Tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.


## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://opendesklearnco.example — dicek terminal 27 Nov 2026, homepage 44.931 byte, CSS 1 file Next.js `/_next/static/css/e37c372068a9c39a.css` (48.276 karakter, Tailwind). Blok `<style>` inline: 0. Inline `style="...transition..."`: tidak ada.
- Font: **Inter** — `__inter` / `__Inter` (woff2 di `/_next/static/media/`, mis. `5a9db70e0fbc3067-s.p.woff2`, `d938fffb5d040305-s.p.woff2`, `e4af272ccee01ff0-s.p.woff2`); fallback ui-monospace/SFMono-Regular/Menlo/Monaco/Consolas. H1: tidak ada di HTML mentah.
- Warna token (tersering): `#0000` ×23 (transparan), `#fff` ×5, `#232323` ×4, `#000` ×3, `#9ca3af` ×2, `#e5e7eb` ×1, `#1F1F1F` ×1, `#222326` ×1, `#262626` ×1, `#2B33FF` ×1, `#00C8FB` ×1, `#A4341E` ×1, `#EF3313` ×1, `#1A2FF7` ×1 (tiga terakhir = warna ilustrasi inline: biru, merah-oranye, biru tua).
- Ukuran teks: 13px/14px/15px ×1, 30px ×1, 40px ×1, 1rem ×1, 1.125rem ×1, .875rem ×1, 1.5rem ×1, 1.875rem ×1, 2.25rem ×1, .625rem ×1, .9375rem ×1, 1em ×1.
- Durasi & easing:

| Aturan | Nilai terukur |
|---|---|
| Default transition (Tailwind) | transition-duration .15s ×8, timing cubic-bezier(.4,0,.2,1) ×7 — pada class `.transition`, `.transition-all`, `.transition-colors`, `.transition-opacity`, `.transition-shadow`, `.transition-transform` |
| Duration classes | duration-150/200/300/500/700 (transition-duration .15s/.2s/.3s/.5s/.7s); delay-150/200/500 (.15s/.2s/.5s) |
| Animasi enter/exit (Tailwind, dialog) | `.animate-in` animation-name enter, animation-duration .15s; `[data-state=closed]:animate-out` animation-name exit, animation-duration .15s |
| fadeIn | `animation:fadeIn 1s ease .3s 1 normal backwards running` — class arbitrer `.animate-[fadeIn_1s_ease_0.3s_1_normal_backwards_running]` |
| Keyframes | enter, exit (Tailwind animate-in/out) |
| Easing tersering | cubic-bezier(.4,0,.2,1) ×7; ease ×2; cubic-bezier(.16,1,1,1) ×1; cubic-bezier(.19,1,.22,1) ×1; cubic-bezier(.68,-.55,.27,1.55) ×1 |

- Elemen utama / inline style di HTML mentah: pil mengambang "See work" memakai `duration-300 [transition-timing-function:cubic-bezier(0.19,1,0.22,1)]` (peer-hover translate/opacity); elemen video memakai `duration-500`; teks memakai `transition-all duration-500 opacity-25`. Framer Motion terdeteksi di HTML (reveal kata-per-kata digerakkan JS/scroll — tidak ada durasi CSS).
- Layout & mobile: container max-w 232px/405px/508px/856px (dari class HTML). Breakpoint: 640/768/1024/1200/1340/1536 px. Radius: 1rem ×2, 9999px ×2, .5rem ×2, .75rem ×2, .25rem ×1, 10px/4px/5px/6px/7px/9px ×1. Grid: tidak ada grid-cols di HTML mentah.
- Yang BELUM TERAMATI: class `fadeIn` 1s TIDAK dipakai di HTML mentah (0 kemunculan) — bukan animasi aktif di homepage. `animate-in`/`animate-out` juga 0 di HTML mentah — keyframes enter/exit adalah class library yang tidak terpakai di halaman ini. Reveal kata-per-kata abu-abu→hitam saat scroll tidak punya durasi CSS (Framer Motion, mengikuti posisi scroll). Hitungan kasar "15s/3s/2s/5s/7s" ternyata false positive — semuanya bagian dari `.15s`/`.3s`/`.2s`/`.5s`/`.7s`. Tidak ada `--default-transition-duration` (nilai .15s di atas adalah class Tailwind, bukan variabel situs).
