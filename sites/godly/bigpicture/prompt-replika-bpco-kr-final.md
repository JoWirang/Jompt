# Prompt Replika 1:1 — Foundry School Prime Company — https://foundryschoolprime.example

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

# Spesifikasi Replika 1:1 — Foundry School Prime Company — https://foundryschoolprime.example

Gabungan No. 332 (DPS batch 27, Godly). Diobservasi live 27 Nov 2026 (19:22–19:47 Makkah, Environment 1). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada tautan header, satu halaman kedua dibuka (Projects). Tidak ada form yang diisi, tidak ada login, tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.

## 1. Identitas

- Nama situs: Foundry School Prime
- URL: https://foundryschoolprime.example
- Jenis: situs agensi periklanan (homepage panjang dengan section 3D yang digerakkan scroll), satu homepage + halaman kedua internal (Projects).
- Bahasa: Inggris (sebagian besar teks) + Korea (beberapa entri proyek).
- Tidak ada login gate atau age gate; tidak ada cookie banner yang teramati.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar abu-abu pucat/off-white; teks hitam; merah-oranye untuk judul proyek aktif dan aksen merah kecil; foto berwarna-warni; pola papan catur hitam-putih dan globe wireframe putih di section word-cloud; section biru gelap di belakang huruf 3D.
- Huruf: gaya mesin ketik/monospace untuk label, alamat, dan teks kecil; sans-serif sangat tinggi, sempit, condensed untuk huruf raksasa "VISION"/"MISSION" dan judul proyek; gaya tebal membulat untuk word cloud.
- Nama font persis dan token warna terukur dari inspeksi terminal ada di section INSPEKSI TERMINAL pada prompt.md (bukan dari pengamatan browser).

## 3. Header dan navigasi

- Header tetap di atas, kiri ke kanan: blok wordmark, label, navigasi bentuk pil di tengah, label, dan label lokasi dengan ikon globe kecil.
- Header, verbatim: "Foundry School Prime Company" / "We share" / "Our pleasure" / "Creativity_agency" / "HOME" / "PROJECTS" / "CONTACT" / "Offline_marketing" / "Seoul,Korea".
- Tautan header "HOME", "PROJECTS", "CONTACT" di dalam pil ber-outline putus-putus. Hover "PROJECTS" 2× memberinya highlight pil abu-abu dan teks "HOME" memudar menjadi putih — perubahan keadaan instan tanpa gerakan terlihat.
- Satu gambar header kecil (kanan atas, 22 × 22 piksel) dilaporkan gagal termuat/decode di homepage hasil reload maupun halaman Projects (kondisi lingkungan, §11).

## 4. Hero

- Gambar hero besar gaya billboard 3D di bawah header, dengan strip vertikal gambar di kanan.
- Teks hero, verbatim: "08-2018, START Foundry School Prime" / "PEOPLE BRAND" / "BIG PICTURE COMPANY" / "We share our pleasure" / "9-7, 3F/4F/5F Itaewon-ro 20-ga-gil Yongsan-gu Seoul Republic of Korea" / "Diversity breathe life into our existence, inspiring us to take the lead in shaping change."
- Saat di-scroll, gambar billboard 3D berubah sudut/perspektif dan strip vertikal gambar di kanan bergerak mengikuti scroll (lihat §8).

## 5. Isi homepage

- Section word-cloud raksasa: awan kata (seperti ter-render, termasuk typo yang tampak): "OOH", "ADVERTISING", "DIGITAL", "MEDIA", "DESIGN", "PLEASURE", "DIVERSITY", "SOCIAL", "GLOBAL", "VIRAL", "CREATIVE", "CAMPAIGN", "POP-UP", "EXHIBITION", "INSTALLATION", "OUTDOOR", "CONTENT", "INNOVATION", "PLANNING", "PRODUCTION", "EXECUTION", "EXPERIENCE", "BRANDING", "MARKETING", "CAMPAGIN", "INTERACTIVE", "SPACE". Bentuk 3D mengambang: bentuk pil/kapsul pucat, globe wireframe, blok papan catur.
- Section lanjutan (seperti ter-render, sebagian terpotong di tepi): "We are" / "creative" / "marketing" / "partner" / "atuuned to the" / "riniple" / "MISSION" / "ISION" / "N O I S S I M" (terbalik).
- Section huruf 3D besar: huruf 3D putih sangat besar ("VISION", "MISSION", "e are", "ission") di atas section biru gelap, dengan strip gambar vertikal di sampingnya.
- Section "FEATURED" (daftar proyek dalam teks kecil): "01" / "BAEMIN B" / "OOH" / "2025. 10" / "MARITHÉ AN ANNUAL OOH CAMPAIGN" / "2024. 12" / "DESCENTE" / "OOH CAMPAIGN" / "2025. 01" / "POKÉMON GO" / "2025. 02" / "HINCE" / "OOH & POP-UP" / "2025. 01".
- Daftar featured kedua (seperti ter-render): "02" / "MARITHÉ" / "AN ANNUAL OOH CAMPAIGN" / "2024.12" / "03" / "DESCENTE" / "OOH CAMPAIGN" / "2025. 01" / "04" / "POKÉMON GO" / "CAMPAIGN" / "2025. 02" / "05" / "HINCE" / "OOH & POP-UP" / "2025. 01" / "VIEW ALL" / "SCROLL DOWN".
- Lalu section dengan dua logo, lalu footer (footer homepage hanya ada di page data — §12).

## 6. Footer

- Tidak ada footer yang terlihat di screenshot homepage; teks footer homepage hanya ada di page data (§12).
- Footer halaman Projects terlihat di layar dan tercantum di §7.

## 7. Halaman kedua — Projects — https://foundryschoolprime.example

- Dibuka dengan mengklik "PROJECTS". Layout: latar pucat dan header sama, dengan "PROJECTS" kini ter-highlight di navigasi pil. Carousel horizontal foto proyek besar dengan judul raksasa di atas tiap foto: proyek aktif di tengah ditampilkan berwarna penuh dengan judulnya merah-oranye solid; tetangga kiri dan kanan hanya menampilkan judulnya dalam huruf outline, sebagian terpotong. Di bawah, tanggal dan judul proyek aktif dalam teks kecil; lebih jauh ke bawah, daftar "OTHER PROJECTS" dalam teks kecil.
- Teks terlihat, verbatim: "Foundry School Prime Company" / "We share" / "Our pleasure" / "Creativity_agency" / "Offline_marketing" / "Seoul,Korea" / "HOME" / "PROJECTS" / "CONTACT" / "(01) BAEMIN B" / "(02) MARITHÉ" / "(03) DESCENTE" / "(04) POKÉMON GO" / "(05) YEOGIEOTTAE" / "(06) HINCE" / "(07) NAVER SHOPPING".
- Caption yang terlihat: "25Y 10M07 01—BAEMIN B OOH CAMPAIGN" (tampilan pertama) dan, setelah satu scroll, "24Y 12M01 02—MARITHÉ AN ANNUAL OOH CAMPAIGN".
- Entri "OTHER PROJECTS" (klien, proyek, tipe, tanggal — verbatim, berurutan):
  1. YEOGIEOTTAE CORP — Yeogieottae — OOH — 2025. 12
  2. BENOW — fwee — OOH — 2026. 02
  3. EASTAR JET — Eastar Jet — OOH — 2025. 12
  4. NIANTIC — Pokémon GO — CAMPAIGN — 2026. 02
  5. ON KOREA — ON — OOH&CREATIVE — 2025. 12
  6. MEGASTUDY — Megastudy — OOH — 2025. 12
  7. BENOW — Knock — OOH — 2025. 12
  8. BENOW — numbuzin — OOH — 2025. 12
  9. LAYER — MARITHÉ — OOH&POP-UP — 2025. 12
  10. DESCENTE KOREA — DESCENTE — OOH&DEGITAL&VIRAL ETC — 2025. 12
  11. H.CORP — MIMIZ — OOH&DESIGN — 2025. 12
  12. JYPE — Stray Kids — OOH — 2025. 11
  13. SAMYANG CORP — MediAnswer — OOH&CAMPAIGN — 2025. 11
  14. iFAMILY SC — rom&nd — OOH — 2025. 11
  15. KT — KT Y — OOH — 2025. 11
  16. AMER SPORTS KOREA — SALOMON — OOH — 2025. 11
  17. FOREST AVENUE — MENOKIN — OOH&EVENT — 2025. 11
  18. NAOS KOREA — BIODERMA — OOH — 2025. 11
  19. NEWTREE — EVER COLLAGEN — OOH — 2025. 11
  20. FOUR COMPANY — Abib — OOH — 2025. 10
  21. INTEL — Intel — OOH — 2025. 10
  22. ABYSS COMPANY — SUNMI — OOH — 2025. 10
  23. FRL KOREA — UNIQLO — OOH — 2025. 10
  24. 우아한형제들 — 배민B마트 — OOH&CREATIVE — 2025. 09
  25. WANTED LAB — Wanted Lab — OOH — 2025. 08
  26. UPBIT — UPbit — OOH — 2025. 08
  27. GOODPEOPLE — HOOPOE — OOH — 2025. 07
  28. LOOKOPTICS — FERRAGAMO — OOH — 2025. 07
  29. FURSYS — DESKER — OOH — 2025. 06
  30. FURSYS — SIDIZ — OOH — 2025. 06
  31. FURSYS — iloom — OOH — 2025. 06
  32. PAULASCHOICE KOREA — PAULASCHOICE — OOH — 2025. 06
  33. GLOWNY — GLOWNY — OOH — 2025. 06
  34. NIANTIC — PIKMIN BLOOM — CAMPAIGN — 2025. 05
  35. LF — HAZZYS — EVENT&ETC — 2025. 05
  36. SHINSEGAE — SHINSEGAE SHOPPING — OOH — 2025. 04
  37. AMORE PACIFIC — LABOH — OOH — 2025. 04
  38. KWANGDONG — SUNKIST — OOH — 2025. 03
  39. MTW — MTW_RTW — OOH — 2025. 02
  40. 엔카닷컴 — 엔카 — CAMPAIGN — 2026. 03
  41. AMELI GLOBAL — Ameli — OOH — 2025. 01
  42. NIANTIC — MONSTER HUNTER NOW — CAMPAIGN — 2025. 01
  43. D'ALBA GLOBAL — d'Alba — OOH — 2025. 01
  44. DREAME — DREAME — OOH — 2025. 01
  45. ALLDiV — molvany — OOH — 2024. 12
  46. SCATTER LAB — ZETA Ai — OOH — 2024. 12
  47. 네이버 — 네이버쇼핑 — OOH — 2024. 11
  48. WESTJET — CANADA'S ALBERTA — OOH — 2024. 11
  49. MUSINSA — MUSINSA — OOH — 2023. 11
  50. 한국관광공사 — 한국관광공사 — OOH — 2024. 10
  51. ITOEN — Oi Ocha — OOH — 2024. 06
  52. SEORIN COMPANY — ROUND LAB — OOH — 2024. 05
  53. SEOYOUNe&t — 모닝이즈백 — OOH — 2024. 03
  54. VIVAWAVE — hince — OOH — 2023. 12
  55. CJ OLIVEYOUNG — OLIVEYOUNG — OOH — 2023. 04
  56. DAISIQUE — DAISIQUE — OOH — 2023. 12
  57. IICOMBIND — TAMBURINS — OOH — 2023. 11
  58. NEXON — NEXON GAMES — OOH — 2023. 12
  59. INCRUIT — INCRUIT — OOH — 2023. 12
  60. CHANNEL A — CHANNEL A — OOH&DIGITAL — 2023. 11
  61. CANON — CANON KOREA — DIGITAL&VIRAL ETC — 2023. 11
  62. CHRISTIAN DIOR — CHRISTIAN DIOR — OOH — 2023. 09
  63. S-OIL — S-Oil — OOH — 2023. 09
  64. BALANCEWAY — LEEDS.LAB — OOH — 2023. 08
  65. MBC — MBC 프로그램 — OOH&ETC — 2023. 07
  66. MA:NYO — 마녀공장 — OOH — 2023. 07
  67. SBS — SBS 프로그램 — OOH&DIGITAL — 2023. 07
  68. HANA FG — HANA BANK — OOH — 2023. 07
  69. YUHAN CORP — 유한양행 — OOH — 2023. 06
  70. JTBC — 최강야구 — OOH — 2023. 05
  71. SAMYANG CORP — 상쾌환 — OOH — 2023. 05
  72. Blockchainlabs — 블록체인랩스 — OOH — 2023. 03
  73. YOUNGWON — NORTHFACE — OOH — 2023. 02
  74. CK — CK UNDERWEAR — OOH — 2022. 12
  75. HANDSOME — TOMMY HILFIGER — OOH — 2022. 12
  76. CJ ENM — CJ Musical line — OOH — 2022. 11
  77. FILA — 2PAC POP-UP — POP-UP — 2022. 10
  78. Thebodyshop — Wellness Line — POP-UP & VIRAL — 2022. 10
  79. SAMSUNG — Galaxy Z-flip — OOH — 2022. 09
  80. TORRIDEN — TORRIDEN — OOH — 2022. 08
  81. KT STUDIO — 이상한변호사 우영우 — OOH — 2022. 07
  82. KAKAO — Melon — OOH — 2022. 04
  83. KAKAO — KAKAO Works — OOH — 2022. 06
  84. KAKAO — Kakao VX Golf — OOH — 2022. 06
  85. HEY`DEALER — Heydealer X Canon — OOH — 2022. 06
  86. NESCAFE — Dolcegusto — VIRAL — 2021. 12
  87. K2 — K2 Outdoor — OOH — 2021. 11
  88. RIOTGAMES — NETFLIX X Arcane — OOH — 2021. 10
  89. SAMIL — TIERSIL ONCE — OOH — 2021. 07
  90. BGZT — 번개장터 — OOH — 2021. 06
  91. FILA — Keds — IMC Campaign — 2021. 06
  92. SSTS — 신성통상 — OOH — 2021. 05
  93. JOBKOREA — Gigmon — OOH — 2021. 05
  94. SOLID — WOOYOUNGMI — OOH&DIGITAL — 2021. 02
- Footer di halaman Projects, verbatim: "©Foundry School Prime 2023" / "+82)02 798 9248" / "hello@foundryschoolprime.example" / "credential.pdf" / "WE ARE AN ADVERTISING AGENCY SPECIALIZING IN PLANNING, PRODUCTION AND EXECUTION OF LARGE-SCALE OUTDO" (terpotong persis di situ).

## 8. Animasi

- Gerakan di situs ini digerakkan scroll. Hero billboard 3D berubah sudut/perspektif saat halaman di-scroll, dan strip vertikal gambar di kanan bergerak mengikuti scroll.
- Huruf 3D putih sangat besar ("VISION", "MISSION", "e are", "ission") meluncur horizontal melintasi layar saat halaman di-scroll, dengan huruf sebagian terpotong di tepi; strip gambar vertikal bergerak di sampingnya.
- Awan kata ("OOH", "ADVERTISING", "PLEASURE", "DIVERSITY" dan lainnya) dan bentuk 3D mengambang (bentuk pil/kapsul pucat, globe wireframe, blok papan catur) muncul di section saat section itu dicapai; tidak ada gerakan loop berkelanjutan yang jelas teramati.
- Di halaman Projects, satu scroll ke bawah memindahkan carousel dari (01) BAEMIN B di tengah ke (02) MARITHÉ di tengah — foto aktif meluncur horizontal ke tengah dan judulnya terisi merah-oranye solid, sementara tetangga meluncur keluar sebagai huruf outline.
- Loader "LOADING 0%" muncul saat reload (hanya "0%" yang tertangkap; halaman bisa dipakai lagi setelah sekitar 10 detik) — keadaan loading, bukan animasi.
- Mengklik "PROJECTS" pertama membuat halaman putih kosong (hanya header) selama sekitar 6 detik sebelum halaman Projects muncul — keadaan load halaman, bukan gerakan; interval ~6 detik yang teramati adalah jeda layar kosong, BUKAN durasi animasi.
- Hover nav (highlight pil abu-abu pada "PROJECTS", "HOME" memudar menjadi putih) adalah perubahan keadaan instan, bukan animasi.
- Tidak ada loop autoplay, marquee, atau gerakan video yang jelas teramati.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Hero billboard 3D changes angle/perspective as the page scrolls, and the vertical strip of images on the right moves with the scroll | Scroll, hero | Terverifikasi | tidak tercatat |
| 2 | Giant white 3D letters ("VISION", "MISSION", "e are", "ission") slide horizontally across the screen as the page scrolls, letters partly cut off at the edge; vertical image strip moves beside them | Scroll, giant-letters section | Terverifikasi | tidak tercatat |
| 3 | Projects carousel shifts on scroll — (01) BAEMIN B in the centre moves to (02) MARITHÉ in the centre; the active photo slides horizontally to the centre and its title fills solid red-orange, while neighbours slide out as outline letters | Scroll, Projects page carousel | Terverifikasi | tidak tercatat |
| 4 | Loader "LOADING 0%" on reload (only "0%" captured; page usable again after about 10 seconds) | Reload, full screen | BELUM TERAMATI (loading state, not motion) | tidak tercatat |
| 5 | Word cloud appears when its section is reached (words "OOH", "ADVERTISING", "PLEASURE", "DIVERSITY" and others; floating 3D shapes); no continuous loop motion clearly observed | Scroll, word-cloud section | BELUM TERAMATI (appearance without observed motion) | tidak tercatat |
| 6 | Page transition: clicking "PROJECTS" shows a blank white page (header only) for about 6 seconds before the Projects page appears | Click "PROJECTS", page change | BELUM TERAMATI (load state, not motion — the ~6 seconds is an observed blank interval, not a duration) | tidak tercatat |
| 7 | Hover on header nav ("PROJECTS" grey pill highlight, "HOME" fades to white) | Hover, header nav pill | BELUM TERAMATI (instant state change, no motion) | tidak tercatat |

Terdokumentasi: 3 animasi. Belum teramati: 4 animasi.

## 9. Alur

Homepage: scroll menggerakkan hero 3D, huruf raksasa, dan word cloud. Klik "PROJECTS" — halaman Projects (setelah layar putih kosong ~6 detik di situs asli; build berpindah instan). Di Projects: scroll menggeser carousel (01) BAEMIN B → (02) MARITHÉ → dst.; daftar "OTHER PROJECTS" di bawah. Klik "HOME" — kembali ke homepage. Tautan footer "credential.pdf" (tidak diklik saat observasi).

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Transisi putih kosong ~6 detik di situs asli adalah keadaan load — build berpindah instan antara homepage dan Projects (tampilan kedua di file yang sama).
- Foto-foto asli (hero billboard, strip vertikal, foto carousel proyek, bentuk 3D) diganti placeholder netral abu-abu pucat; teks dan judul di atasnya direplika verbatim.
- Satu gambar header kecil (22 × 22 piksel, kanan atas) gagal termuat/decode di lingkungan observasi pada homepage hasil reload maupun halaman Projects — tidak direplika di build.
- Gerakan scroll (hero 3D, huruf raksasa, carousel Projects) tidak punya durasi CSS — scroll-driven, JS (lihat section INSPEKSI TERMINAL pada prompt.md); semua durasi §8A "tidak tercatat".
- Nilai terminal popup .4s/.3s/.7s/.5s milik popup/detail proyek, BUKAN scroll homepage — hanya di section terminal, tidak dipetakan ke baris §8A mana pun.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Footer homepage (page data; tidak terlihat di screenshot): "Foundry School Prime Company" / "We share" / "Our pleasure" / "Creativity_agency" / "Offline_marketing" / "Seoul,Korea" / "©Foundry School Prime 2023" / "+82)02 798 9248" / "hello@foundryschoolprime.example" / "credential.pdf" / "WE ARE AN ADVERTISING AGENCY SPECIALIZING IN PLANNING, PRODUCTION AND EXECUTION OF LARGE-SCALE OUTDO" (terpotong persis di situ di layar).
- Tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.
- `@keyframes spin` ADA di CSS situs tapi TIDAK ditemukan pemakaiannya (`animation:spin` tidak ada) — bukan animasi aktif, tidak tercatat sebagai durasi. Sebaliknya `animation:show_in .3s/.7s` DIPAKAI 4× tapi `@keyframes show_in` TIDAK ADA di file CSS yang didownload — durasi .3s/.7s dicatat apa adanya di section terminal, definisi keyframes-nya tidak tercatat.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://foundryschoolprime.example — dicek terminal 27 Nov 2026, homepage 20.958 byte, CSS 1 file Next.js `/_next/static/css/bc5efa9bcd1745b0.css` (46.708 karakter). Blok `<style>` inline: 0. Inline `style="...transition..."`: tidak ada.
- Font: **Helvetica Neue** (400 + 700, woff2 `NeueHelvetica55Roman_normal_normal.woff2` + file hash `6203242/`), **Pretendard** Medium (subset woff2), **PPSupplyMono**-Regular, **PPSupplySans**-Regular, **Rock Salt** (`rocksalt.woff2`). H1: tidak ada di HTML mentah.
- Warna token: `#fff` ×24, `#121212` ×17, `#fe4534` ×4 (aksen merah-oranye), `#e5e5e5` ×3, `#f3f3f3` ×3, `#e2e2e2` ×3, `#000` ×3, `#c5c5c5` ×2, `#fe1701` ×1, `#ccc`/`#e1e1e1`/`#aaa`/`#f1f1f1`/`#cfcfcf`/`#eee` ×1.
- Ukuran teks: 15px ×22, 14px ×10, 17px ×8, 18px ×8, 20px ×7, 16px ×7, 13px ×5, 6vw ×3, 19vw ×1, 5.2vw ×1, 1.9vw ×1, 80px ×1, 21px ×1, 3vw ×1, 11px ×1, 14vw ×1, 12vw ×1, 40px ×1, 22px ×2, 19px ×1.
- Durasi & easing:

| Nilai | Sumber |
|---|---|
| Work popup muncul (`.contents_wrap .work_popup`) **show_up .4s** (translateY(100vh)→0) | `bc5efa9bcd1745b0.css` |
| Popup loading text (`.work_popup .loading_t`) **show_in .3s** | `bc5efa9bcd1745b0.css` |
| Popup tombol close (`.work_popup .close_bt`) **show_in .7s** | `bc5efa9bcd1745b0.css` |
| Detail proyek pd2 muncul (`.project_detail.pd2`) **opa_show_in .5s forwards** (opacity 0→1) | `bc5efa9bcd1745b0.css` |
| Hover play button (`.play_bt_section:hover .pl` / `.play_bt_t`) **play_bt_hover 1s / .5s** (opacity berkedip 0/1 per 10%) | `bc5efa9bcd1745b0.css` |
| Tombol submit loading (`.submit_bt:after`) **button-anim .7s linear infinite** (rotate 0→1turn; hanya terlihat saat loading) | `bc5efa9bcd1745b0.css` |
| Transisi generik **transition-duration .2s** ×4 (loading bar `.loaded_bar`, header `.back_round`, `.play_bt`, `.submit_bt`) | `bc5efa9bcd1745b0.css` |
| `@keyframes`: button-anim, opa_show_in, play_bt_hover, show_up, spin | `bc5efa9bcd1745b0.css` |
| Easing: tidak ada cubic-bezier/ease di CSS ini (semua durasi tanpa easing = default ease) | `bc5efa9bcd1745b0.css` |
| `--default-transition-duration` | tidak tercatat |

- Elemen utama: loading section fixed full-screen; `.loading_bar` 670px × 20px, border 1px #fff, radius 20px; `.loaded_bar` transition-duration .2s.
- Layout & mobile: breakpoint hanya `@media screen and (max-width:900px)` ×1. Radius: 20px ×5, 40px ×1, 28px ×1, 4px ×1, 65px ×1, 50% ×1. Grid: tidak ada grid-template-columns.
- Yang BELUM TERAMATI: `@keyframes spin` ADA di CSS tapi TIDAK ditemukan pemakaiannya (`animation:spin` tidak ada) — bukan animasi aktif, tidak tercatat sebagai durasi. Sebaliknya `animation:show_in .3s/.7s` DIPAKAI 4× tapi `@keyframes show_in` TIDAK ADA di file CSS yang didownload (kemungkinan didefinisikan di JS/bundle lain) — durasi .3s/.7s dicatat apa adanya, definisi keyframes-nya tidak tercatat. Gerakan scroll (hero 3D, huruf raksasa, carousel Projects) tidak punya durasi CSS — scroll-driven, JS; transisi putih kosong ~6 detik saat klik PROJECTS adalah load halaman, bukan animasi CSS. Hitungan kasar "2s/7s/5s" ternyata false positive — bagian dari `.2s`/`.7s`/`.5s`. Tidak ada `--default-transition-duration`.
