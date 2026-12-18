# Prompt Replika 1:1 — ALT STUDIOS — https://arcadeninesystems.example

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

# Spesifikasi Replika 1:1 — ALT STUDIOS — https://arcadeninesystems.example

Gabungan No. 349 (DPS batch 30, Godly). Diobservasi live 27 Nov 2026 (16:22–16:40 UTC). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (Work). Tidak ada form yang diisi, tidak ada login, tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.

## 1. Identitas

- Nama situs: ArcadeNine Systems
- URL: https://arcadeninesystems.example
- Jenis: situs agensi arsitektur/desain — homepage daftar manifesto + halaman Work berupa carousel proyek.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner yang teramati.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar putih; teks hitam tebal sans-serif untuk "ALT STUDIOS" dan daftar manifesto; latar halaman Work berubah abu-abu krem hangat pucat begitu carousel tercapai.
- Nama font persis dan token warna terukur dari inspeksi terminal ada di section INSPEKSI TERMINAL pada prompt.md (bukan dari pengamatan browser).

## 3. Header dan navigasi

- Tidak ada header, hero image, atau teks lain yang terlihat di atas halaman.
- Bar footer tetap di bawah: kiri "ALT STUDIOS" hitam tebal; tengah "Work, Information, Index" (tautan bergaris bawah dipisah koma, dalam sans-serif hitam); kanan "Instagram, Subscribe".

## 4. Hero

- Tidak ada hero; area utama awalnya putih kosong; kontennya daftar vertikal panjang yang terungkap lewat scroll.

## 5. Isi homepage

- Daftar manifesto, verbatim (dua kolom per baris, "Less…" di kiri, "More…" di kanan, sans-serif hitam besar, seluruh daftar terulang dua kali di halaman): "LessYes / MoreIntegrity", "LessQuantity / MoreQuality", "LessComplacency / MoreInterrogation", "LessAcceptance / MoreResearch", "LessRepetition / MoreOriginality", "LessNarrow / MoreWide", "LessLaziness / MoreAmbition", "LessLoose / MoreRigour", "LessFashion / MoreSubstance", "LessApathy / MorePassion", "LessComplication / MoreConsideration", "LessHaste / MoreTime", "LessSeparate / MoreHolistic", "LessOrnamentation / MoreLongevity", "LessAssumption / MoreUnderstanding", "LessConventional / MoreAlternative" — lalu enam belas pasang yang sama terulang kedua kalinya.
- Tautan: "ALT STUDIOS" (home), "Work", "Information", "Index", "Instagram", "Subscribe". Tidak ada search, form, atau kontrol lain yang terlihat.

## 6. Footer

- Bar footer tetap di bawah (lihat §3): "ALT STUDIOS" | "Work, Information, Index" | "Instagram, Subscribe".

## 7. Halaman kedua — Work (https://arcadeninesystems.example)

- Layout: awalnya putih kosong seperti homepage; setelah scroll, latar berubah abu-abu krem hangat pucat dan carousel proyek horizontal muncul. Kiri atas: "1 / 10". Tengah atas: "Work, Information, Index" dengan "Work" bergaris bawah (aktif). Kiri bawah: "ALT STUDIOS" tebal. Kanan bawah: "Instagram, Subscribe".
- Proyek, verbatim, berurutan: "Ebrington Gardens", "Schoolhouse Lane", "A Deadgood Workspace", "Hospitality Pavilion", "Rambler’s Retreat", "Torre Rinalda", "Moseley Passage", "Ravensworth Nurseries", "Public Re-convenience", "Glen Aray TRS". Proyek pertama yang tampil: "Ebrington Gardens", foto hitam-putih model arsitektur putih (balkon dengan pagar tipis); proyek berikutnya, "Schoolhouse Lane", sebagian terlihat di tepi kanan.
- Tautan: tiap judul/gambar proyek adalah tautan, plus tautan "Work", "Information", "Index", "Instagram", "Subscribe" yang sama. Tidak ada kontrol lain yang terlihat.

## 8. Animasi

- Load (kedua load, homepage dan Work): kedua halaman pertama tampil sebagai layar putih kosong; konten baru terlihat setelah scroll. Tidak ada fade-in, slide-in, atau gerakan lain yang tertangkap saat load.
- Scroll, homepage: scroll ke bawah mengungkap daftar Less/More bergerak naik melewati viewport — scroll vertikal biasa, tanpa easing terukur. Setelah 5 detik diam di atas, halaman masih kosong dan daftar belum bergerak, jadi tidak ada auto-scroll atau loop yang teramati.
- Scroll, Work: scroll vertikal menggerakkan carousel proyek horizontal — proyek bergeser ke kiri dan counter "1 / 10" adalah item pertama; latar juga berubah dari putih ke abu-abu krem hangat pucat begitu carousel tercapai. Ini slide horizontal yang terikat scroll.
- Hover: tidak ada efek hover yang terverifikasi di situs ini. Tidak ada skeleton loading, loop, atau micro-animasi yang teramati.
- Tidak ada durasi CSS yang jelas milik carousel Work (lihat section INSPEKSI TERMINAL pada prompt.md) — durasi carousel tetap "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Work project carousel slides leftwards as the page is scrolled vertically; background changes from white to pale warm grey/beige once the carousel is reached; counter starts at "1 / 10" | Scroll, Work page | Terverifikasi | tidak tercatat |
| 2 | Less/More manifesto list is revealed moving up through the viewport as the page is scrolled down | Scroll, homepage | BELUM TERAMATI (ordinary vertical scrolling, no measured easing) | tidak tercatat |
| 3 | Pages first appear as a blank white screen; content only becomes visible after scrolling | Load, homepage and Work | BELUM TERAMATI (no fade-in, slide-in, or other motion captured at load) | tidak tercatat |
| 4 | Hover on any element | Hover, homepage and Work | BELUM TERAMATI (no hover effect verified) | tidak tercatat |

Terdokumentasi: 1 animasi. Belum teramati: 3 animasi.

## 9. Alur

Homepage: scroll ke bawah — daftar manifesto Less/More terungkap; klik "Work" — halaman Work (carousel proyek); klik "ALT STUDIOS" — kembali ke homepage. Halaman Work: scroll vertikal — carousel proyek bergeser horizontal, counter "1 / 10" berubah mengikuti proyek yang tampil.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Daftar manifesto 16 pasang terulang dua kali di halaman — build mereplika pengulangannya.
- Foto-foto proyek adalah foto asli situs; build memakai placeholder abu-abu netral tanpa gambar eksternal.
- Tidak ada durasi CSS yang jelas milik carousel Work — durasi tetap "tidak tercatat"; build menggerakkan carousel mengikuti posisi scroll tanpa klaim durasi.
- Halaman "Information" dan "Index" tidak dibuka saat observasi — tautannya di build tidak berfungsi (data-dead).

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.
- Keyframes marquee ADA di CSS tapi TIDAK ADA pemakaian `animation:` — keyframe mati (dead code), konsisten dengan browser: tidak ada auto-scroll setelah 5 detik diam (inspeksi terminal).
- swiper-preloader-spin 1s (library Swiper) dan background-color 5000s (hack autofill Chrome) ada di CSS — bukan animasi situs (inspeksi terminal).
- H1 `class="site-logo"` berisi tautan teks "Alt Studios" (inspeksi terminal).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://arcadeninesystems.example — dicek terminal 27 Nov 2026, homepage 20.778 byte, CSS 1 file `wp-content/themes/alt-studios-2025/dist/bundle.css` (28.897 karakter). Blok `<style>` inline: 3 (135 + 350 + 9.335 karakter; blok terbesar tanpa nilai transisi/animasi/durasi — hanya layout). Inline `style="..."`: 1 — `position: absolute; left: -5000px;` (elemen tersembunyi, bukan transisi).
- Font: **UniversalSans-600** (woff2 `54da026c8f6ee5895ea7320ff73d8fc4.woff2`) dan **UniversalSans-750** (woff2 `5a0f0e78a72546a008bee291811e4686.woff2`), @font-face font-display:block. H1 `class="site-logo"` berisi tautan teks "Alt Studios".
- Warna token (variabel CSS): brown #bf946a, workGrey #dad6d5, infoBeige #c1b4a4, indexGrey #e3dfdc; #000 ×22, #fff ×8, rgba(0,0,0,.5) ×4, #007aff ×1, #406b95 ×1.
- Ukuran teks: html font-size 1.25vw (fluid); font-size 1rem ×2, 2.416rem ×2, 1.5rem ×2, 4.16rem, 3.5rem, 3.65rem, 2.34375vw, 2.9055690073vw, 1.25vw.
- Durasi & easing:

| Nilai | Sumber |
|---|---|
| Transisi tema: .2s, .3s, .5s, .6s (all .2s; all .5s; background-color .5s/.6s; opacity .3s/.5s; transform .3s/.5s; filter .3s; text-decoration-color .2s) | `bundle.css` |
| Keyframes marquee: ADA di CSS, tapi TIDAK ADA pemakaian `animation:` — keyframe mati (dead code) | `bundle.css` |
| swiper-preloader-spin (library Swiper): 1s linear infinite | `bundle.css` |
| background-color 5000s ease-in-out: hack autofill Chrome — BUKAN animasi | `bundle.css` |
| Easing tema: linear ×5, ease-in-out ×2 (sebagian besar transisi tanpa easing = default ease) | `bundle.css` |
| `--default-transition-duration` | tidak tercatat |

- Layout & mobile: breakpoint max-width 600px/1000px/1024px/1700px. Grid: repeat(2,minmax(0,1fr)) — dua kolom Less/More. Radius: 50% ×1, 0 ×1.
- Yang BELUM TERAMATI: `--default-transition-duration` tidak ada. Tidak ada durasi CSS yang jelas milik carousel Work yang digerakkan scroll (transisi .5s generik) — durasi carousel tetap tidak tercatat. Marquee tidak aktif (konsisten dengan browser: tidak ada auto-scroll setelah 5 detik diam).
