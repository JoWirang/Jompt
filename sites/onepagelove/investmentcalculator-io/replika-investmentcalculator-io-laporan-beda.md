# Laporan Beda — Summit Capital Craft (replika vs situs asli)

- **URL:** https://summitcapitalcraft.example
- **JENIS SITUS:** Situs kalkulator investasi / perencanaan pensiun (kalkulator + konten edukasi + blog)
- **Tanggal observasi:** 30 Nov 2026 (live browser, load 2× + scroll penuh + hover 2× + halaman kedua + reload final)
- **Status observasi:** Teramati (homepage + halaman kedua Blog)
- **Sumber:** laporan inspeksi DPS batch 190 OnePageLove (laporan-inspeksi-batch-190-dps.md) — bagian No. 1148 — + replika-investmentcalculator-io-spesifikasi.md + terminal-inspeksi-batch-190.md (bagian 1148)
- **Build yang dibandingkan:** index.html (satu file; homepage + view Blog)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Kalkulator | Satu pill terisi di tiap kelompok tombol pill | Semua pill ditampilkan tanpa penanda terisi — pill mana yang terisi tidak tercatat di laporan, jadi tidak ditebak | Observasi ulang pill yang terisi bila ada | Low |
| 2 | Homepage | Kalkulator | Nilai outcome ("Summit Capital Craft Total: $375,268", "$190,084", "Retirement Income: $1,407 / mo", "$712 / mo") adalah hasil kalkulasi live dari input default | Nilai default ditampilkan apa adanya sebagai teks statis; build tidak menghitung ulang dan input tidak diisi | Sambungkan logika kalkulasi bila tersedia; sampai saat itu biarkan statis | Low |
| 3 | Homepage | Kalkulator | Area chart biru lembut di panel "Your Outcome" (bentuk dan data pastinya tidak tercatat) | Chart digambar sebagai bentuk area SVG statis sederhana dengan label "$375K" / "$190K" | Observasi ulang bentuk chart bila ada | Low |
| 4 | Homepage | Seksi "How the Summit Capital Craft works" | Seksi dengan isi penjelasan (isi di luar judulnya tidak tercatat di laporan) | Hanya judul seksi yang dibangun; isi tidak dikarang | Observasi ulang isi seksi bila ada | Low |
| 5 | Homepage | Newsletter, header | Tautan judul artikel "Summit Capital Craft Resources" dan tombol "Subscribe" menuju tujuan tertentu | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik); form email dibiarkan kosong dan tidak dikirim | Cek tujuan tautan di situs asli | Low |
| 6 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (ungu, biru, putih, biru lembut — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 7 | Halaman Blog | Blog | Halaman Blog lengkap (hanya artikel unggulan dan sidebar yang tertangkap di laporan) | View Blog hanya berisi teks yang tertangkap: "Home", "Blog", "The Summit Capital Craft Blog", "Some of our best resources to think about your retirement", "Building the Nest Egg: How Much Do I Need to Retire?", "By Staff", "July 15, 2019", "Read More →", sidebar "Get the latest in your inbox" + "Subscribe to be the first to know when we publish updates and get the latest Summit Capital Craft tips." | Observasi ulang daftar artikel Blog bila ada | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim yang tertangkap: header "Summit Capital Craft" + "Blog", "Your Summit Capital Craft", "30 years old", "65 years old", "How much do you currently have saved?", "$0", "$10K", "$40K", "$100K", "$ Amount", "recommended", "How much do you want to save each month?", "$100", "$250", "$500", "$1K", "Your Outcome", "Age:65", "Year:2060", "Aggressive", "Conservative", "Summit Capital Craft Total: $375,268", "$190,084", "Retirement Income: $1,407 / mo", "$712 / mo", "Lifestyle: Frugal", "Frugal", "Adjusted for inflation", "$375K", "$190K", "How much money do I need for retirement?", "Current Expenses", "$2,200/mo", "How much should I be saving?", "$900/mo", "$1,000/mo", "Save more by…", "$24K", "$34K", "$49K", "How the Summit Capital Craft works", "Summit Capital Craft Resources" beserta kelima judul artikel, "Do you like the Summit Capital Craft?", "Get the latest in your inbox", "Enter your email", "Subscribe", "We promise not to spam you", "© 2026 Summit Capital Craft", serta seluruh teks halaman Blog yang tertangkap.
- Animasi §8A: 1/4 Terverifikasi (r1: hero 800 ms + konten 1200 ms stagger 200 ms/elemen + artefak SVG 25.000 ms loop); 3 baris BELUM dengan durasi "tidak tercatat".
- Input kalkulator dan form email tidak diisi; tidak ada banner cookie di situs; tidak ada yang dibangun terkait cookie.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Pill mana yang terisi di tiap kelompok.
- Isi seksi "How the Summit Capital Craft works" di luar judulnya.
- Tujuan judul artikel di "Summit Capital Craft Resources" dan tombol "Subscribe".
- Daftar artikel Blog di luar artikel unggulan yang tertangkap.
- Durasi / easing baris §8A r2, r3, r4 (tidak tercatat).
- Tablet dan mobile: not verified.
