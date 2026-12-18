# Spesifikasi Replika 1:1 — Cinder Press 99 — https://cinderpress99.example

Gabungan No. 553 (DPS batch 71, OnePageLove, DPS #353). Diobservasi live 28 Nov 2026 ~04:37–04:44 Makkah, browser cloud Env 1, desktop 1919×998, homepage dimuat 2×, di-scroll penuh atas–bawah, hover 2× pada tautan "Thoughts", satu halaman kedua dibuka ("Thoughts", eksternal, gagal). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie-consent modal yang menutupi halaman.

## 1. Identitas

- Nama situs: Cinder Press 99 (wordmark "gwdinc.").
- URL: https://cinderpress99.example
- Jenis: situs portofolio desainer independen — satu halaman carousel horizontal kartu besar.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

- Halaman berlatar oranye penuh, tanpa bilah navigasi atas.
- Satu carousel horizontal kartu besar membulat: kartu intro, kartu foto portrait, kartu course, kartu proyek, lalu kartu lanjutan di luar layar kanan.
- Scrollbar horizontal tipis di bagian bawah halaman.
- Scroll vertikal tidak menggerakkan halaman di screenshot.
- Urutan halaman: carousel kartu (intro — portrait — course — proyek — kartu lanjutan).

## 3. Warna

- Latar oranye terang; huruf krem/putih pudar.
- Wordmark besar dengan goresan tebal-tipis.
- Kartu course biru pucat dengan highlight hijau-limau pada kata "Everything".
- Kartu proyek biru.
- Kartu foto portrait fotografis.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Wordmark "gwdinc." sangat besar di kiri atas kartu intro.
- Headline intro memakai huruf polos tegak ukuran sedang-besar.
- Isi kartu memakai huruf sans-serif polos kecil.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu baris carousel horizontal; tiap kartu besar membulat, seukuran hampir setinggi viewport.
- Kartu-kartu tersusun berdampingan ke kanan; kartu di luar empat pertama tidak terlihat tanpa menggeser carousel.
- Scrollbar horizontal tipis di bawah.

## 6. Komponen

- Kartu intro: wordmark "gwdinc.", headline, tautan "Thoughts", "Pictures", "Questions", dan tombol "+".
- Kartu foto portrait.
- Kartu course: "Fast Forward Freelance" dengan tombol "Register Now".
- Kartu proyek: "gsei.ca".
- Scrollbar horizontal tipis bawah.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Wordmark besar kiri atas: "gwdinc."
- "Cinder Press 99 is an independent designer working with companies at the edge of new frontiers."
- Tautan kartu intro: "Thoughts" / "Pictures" / "Questions", dan tombol "+"
- Kartu course: "Everything you need to know for the first year of freelancing", "Fast Forward Freelance", "Register Now"
- Kartu proyek: "gsei.ca", "Brand Design, Web Design, Webflow", "Structural engineering for industrial clients"

## 8. Animasi

- Klik "next slide" carousel: tidak ada perubahan terlihat setelah klik.
- Scroll horizontal kanan lalu kiri: view kembali ke kartu awal; scroll biasa, bukan animasi.
- Hover 2× pada tautan "Thoughts": tidak ada perubahan terlihat yang tertangkap di screenshot.
- Load/reload: layout sama di kedua load.
- Tidak ada durasi animasi yang terukur dari observasi browser — semua durasi "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing | Keterangan |
| 1 | Klik "next slide" carousel | BELUM TERAMATI | tidak tercatat | Tidak ada perubahan terlihat setelah klik |
| 2 | Scroll horizontal — carousel | BELUM TERAMATI | tidak tercatat | View kembali ke kartu awal; scroll biasa, bukan animasi |
| 3 | Hover — tautan "Thoughts" | BELUM TERAMATI | tidak tercatat | Di-hover 2×; tidak ada perubahan terlihat yang tertangkap |
| 4 | Load / reload — seluruh halaman | BELUM TERAMATI | tidak tercatat | Layout sama di kedua load |

Terverifikasi: 0 animasi. Belum teramati: 4 animasi.

## 9. Halaman kedua

- "Thoughts" — eksternal: klik membuka x.com, yang hanya menampilkan "x.com", "403 ERROR" dan "The request could not be satisfied." — tidak ada halaman kedua yang bisa dipakai; didokumentasikan saja, TIDAK dibangun.
- Kartu proyek "gsei.ca": klik tidak menavigasi ke mana pun; dibuka di tab baru menuju https://cinderpress99.example — dead link, dicatat saja, tidak dibangun.

## 10. Responsif

- Hanya ukuran desktop yang dicek (viewport 1919×998). Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Carousel digerakkan scroll horizontal native (overflow scroll, tanpa transition pada mask/slide di CSS) — di build, carousel memakai wadah scroll horizontal native dengan scrollbar tipis bawah.
- Nilai `.w-slider-dot` 0.1s dari inspeksi terminal adalah transisi dot navigasi slider, BUKAN transisi geser slide — tidak dipetakan ke §8A, hanya tercatat di section INSPEKSI TERMINAL pada prompt final.
- Nilai `.text-link` 0.2s dari inspeksi terminal adalah kandidat hover generik yang tidak terpetakan secara spesifik ke tautan "Thoughts" — tidak dipetakan ke §8A, hanya tercatat di section INSPEKSI TERMINAL pada prompt final.
- Kartu foto portrait memakai placeholder berlabel "[Foto] ..." — bukan foto asli.
- Tautan "gsei.ca" di build tidak menavigasi (dead link "#", sesuai observasi).
- Tautan "Thoughts" di build tidak menavigasi ke halaman yang bisa dipakai (halaman kedua eksternal gagal 403, lihat §9).

## 12. Yang TIDAK direplika / tidak teramati

- Kartu carousel di luar empat pertama: tidak terlihat di screenshot dan tidak dikutip — tidak dibangun.
- Area "Life lately" dan area testimoni: tidak terlihat di screenshot mana pun setelah scroll vertikal — tidak dibangun.
- Tidak ada cookie modal, pop-up, atau chat widget yang terlihat di screenshot; tidak ada yang dibangun.
