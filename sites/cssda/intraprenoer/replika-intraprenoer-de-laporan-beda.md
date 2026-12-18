# Laporan Beda — Meridian Studio (gabungan No. 577)

Perbandingan antara situs asli (laporan inspeksi batch 76) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero | Langit kuning, matahari oranye bermata, headline putih melengkung "Farewell", awan putih | Dibangun apa adanya; "Farewell" dari huruf-huruf yang sedikit diputar mengikuti lengkung | Tidak |
| 2 | Homepage | Scroll day→night | Langit kuning → biru gelap, matahari tenggelam, bintang muncul, horizon putih melengkung | Scroll-linked: overlay malam, bintang, horizon, dan matahari turun mengikuti progres scroll (tanpa durasi tetap) | Tidak — sesuai §8A (Terverifikasi, tidak tercatat) |
| 3 | Homepage | Scroll — bentuk blur + kartu Experiments | Bentuk blur bergerak/membesar; kartu miring/melebar ke samping | Bentuk blur digerakkan scroll (tanpa durasi); kartu miring/melebar lalu tegak saat masuk view, transisi transform 0.9 detik, cubic-bezier(.65,0,.35,1) | Tidak — sesuai §8A |
| 4 | Homepage | Scroll surat perpisahan | Kartu + kolase foto bergeser/susun ulang per chapter | Teks chapter masuk 1.1 detik, cubic-bezier(.16,1,.3,1), delay 0.42 detik; veil pergantian chapter 0.5 detik ease | Tidak — sesuai §8A |
| 5 | Homepage | Hover "Experiments" | Highlight pill pucat muncul di belakang tautan | Hover state: pill pucat muncul saat di-hover; tanpa durasi | Tidak — hover state (§8A BELUM, tidak tercatat) |
| 6 | Homepage | Klik "Learn more" | Dialog terbuka di atas halaman yang meredup | Dialog overlay di file yang sama; dibuka/tutup tanpa durasi terukur | Tidak — §8A BELUM, tidak tercatat; nilai terminal tidak diisi ke §8A |
| 7 | Homepage | Cloud badge | "Meridian Studio becomes part of HRpepper in 2027" / "Learn more →" | Dibangun apa adanya; "Learn more →" membuka dialog | Tidak |
| 8 | Homepage | Experiments | "Experiments" / "What if we tried out work on ourselves first?"; filter "All" / "Time" / "Collaboration" / "Places" / "Network"; kartu "4-Day Week", "Roles, not hierarchies", "Zero email", "Culture Book", masing-masing "Read more →" | Dibangun apa adanya; foto kartu diganti placeholder berlabel "[Gambar] ..." | Tidak — foto asli tidak tersedia sebagai aset |
| 9 | Homepage | Surat perpisahan | "DEAR EVERYONE WHO WAS PART OF IT," + teks pembuka surat; chapter "Brief" / "2012" / "2013 – 2017" / "2018 – 2020" / "2020 – 2022" / "2023 – 2024" / "2025 – 2026" / "Now" / "Thanks" / "Us three"; "2018-2020" / "Holidays at number one in the work charts." | Dibangun apa adanya; kolase foto diganti placeholder berlabel "[Gambar] ..." | Tidak — isi chapter lain hanya sebagian terlihat (§12) |
| 10 | Homepage | Wordmark bawah | "NTRAPRE…" (terpotong) | Dibangun apa adanya, tidak dilengkapi | Tidak — terpotong di screenshot (§12) |
| 11 | Dialog HRpepper | Second view (halaman sama) | "Meridian Studio becomes part of HRpepper" / "On 1 January 2027 our consulting business becomes part of the renowned Berlin transformation consultancy HRpepper." / ""We're the new ones!" ... In 2012 we" (terpotong) | Dibangun sebagai dialog overlay di file yang sama; teks terpotong tidak dilengkapi | Tidak — dibangun sebagai view kedua |
| 12 | Semua | Cookie modal / pop-up / chat widget | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Heading footer: tidak teramati di screenshot; tidak dikutip dan tidak dibangun.
- Wordmark bawah "NTRAPRE…": terpotong di screenshot; dikutip apa adanya, tidak dilengkapi.
- Isi lengkap chapter akhir surat perpisahan: hanya sebagian terlihat; tidak dilengkapi dan tidak dibangun.
- Heading lengkap hero selain "Farewell": tidak sepenuhnya terlihat; tidak dilengkapi.
- Foto kartu Experiments dan kolase foto surat: foto asli tidak tersedia sebagai aset; diganti placeholder berlabel "[Gambar] ...".
- Warna top bar: tidak tercatat di observasi — build memakai top bar fixed dengan mix-blend-mode difference agar tetap terbaca di atas langit kuning, langit malam, dan section krem.
- Tombol tutup dialog: labelnya tidak teramati — build memakai tombol "×" generik (bukan copy situs).
- §8A baris 4 dan 5 berstatus BELUM: nilai terminal (hover 200ms; sheet-in 0.7 detik + settle 1.25 detik, backdrop 0.45 detik) TIDAK diisi ke §8A dan tidak dipakai sebagai durasi di build; hover dan dialog diimplementasikan tanpa durasi.
- §8A baris 1 (day→night): transisi scroll-linked tanpa satu durasi CSS; nilai terkait (gradien malam, fill 0.8 detik, sun-spin 160/100 detik, sun-sink 2.6 detik ikon panah) hanya kandidat dan tidak dipakai sebagai durasi transisi; keyframe sun-sink adalah animasi ikon panah, bukan matahari hero.
- Bentuk blur (§8A baris 2): keyframe fl-move/fl-rot dan bg-enter didefinisikan tapi pemakaiannya tidak ditemukan di CSS — kandidat; build menggerakkan bentuk blur mengikuti scroll tanpa durasi.
- Kolase foto (§8A baris 3): keyframe shelf-l/shelf-r didefinisikan tapi pemakaiannya tidak ditemukan di CSS — kandidat; build memakai animasi teks + veil yang terpetakan.
- Tidak ada video yang main; tidak ada form yang diisi.
