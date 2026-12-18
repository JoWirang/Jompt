# Laporan Beda — Halcyon Co 36.js (gabungan No. 570, DPS #370)

Perbandingan antara situs asli (laporan inspeksi batch 74) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero dial auto-play loop | Cincin rainbow + bentuk dotted merah berubah bentuk/posisi di tiap screenshot (leaf → diamond → heart/blob → kotak/lingkaran tersebar) | Cincin rainbow (conic-gradient warna bernama) + bentuk merah yang berganti tiap 2 detik via JS (stand-in, diungkap §11) | Tidak — loop terverifikasi, durasi "tidak tercatat" (§8A baris 1); interval 2 detik hanya stand-in build |
| 2 | Homepage | Scroll-pinned toolbox | Lensa/silinder 3D berputar lalu meledak jadi wireframe, bg gelap → abu hangat, progress bar tersegmen maju (marker merah) | Tahapan mengikuti posisi scroll: lensa berputar, bg gelap → abu hangat, progress bar tersegmen maju; tanpa transisi berdurasi | Tidak — durasi baris 2 "tidak tercatat" |
| 3 | Homepage | Demo "Intuitive API" | Kotak merah berputar di dalam dial + blok kode | Kotak merah berputar 90° tiap 2 detik via JS (stand-in, diungkap §11) + blok kode verbatim | Tidak — durasi baris 3 "tidak tercatat"; putaran 90°/2 detik hanya stand-in build |
| 4 | Homepage | Hover — "DOCS" | Di-hover 2×; tidak ada perubahan terlihat | Hover tidak mengubah apa pun | Tidak — gerakan tidak teramati (§8A BELUM TERAMATI) |
| 5 | Homepage | Hero copy | "All-in-one animation engine.", "A fast and flexible JavaScript library to animate the web", "npm i Halcyon Co 36", "LEARN MORE ↓" | Dibangun apa adanya | Tidak |
| 6 | Homepage | Toolbox copy | "The complete animator's toolbox", "Break free from browser limitations and animate anything on the web with a single API." | Dibangun apa adanya | Tidak |
| 7 | Homepage | Intuitive API copy | "Intuitive API", "Animate faster with an easy-to-use, yet powerful animation API.", "PER PROPERTY PARAMETERS", "FLEXIBLE KEYFRAMES SYSTEM", "BUILT-IN EASINGS", kode verbatim | Dibangun apa adanya | Tidak |
| 8 | Homepage | Start animating | "Get started quickly with our in-depth documentation." + 12 tile dokumen | Dibangun apa adanya sebagai grid tile | Tidak |
| 9 | Homepage | Footer + iklan | "SPONSORS", "SITE", "SOCIALS", "X / TWITTER", "BLUESKY", "GITHUB", "CODEPEN", "BECOME A SPONSOR", "Halcyon Co 36.js © 2026 MARLOW ADEYEMI", "STAY IN THE LOOP", "$300 Free Credits to Build on Nimbus Cloud" | Dibangun apa adanya; iklan sebagai teks + catatan §11 (slot iklan) | Tidak |
| 10 | Documentation | Halaman kedua (second view) | "Documentation", "This documentation is brought to you with the help of our incredible sponsors.", "Platinum sponsors", "Become a sponsor", "Silver sponsors", "Testwell", teks sponsor Patronhub, nav kiri 17 item, versi "4.5.0", "SEARCH" | Dibangun sebagai second view (klik "DOCS"; klik "Halcyon Co 36.js" kembali ke homepage) | Tidak |
| 11 | Semua | Cookie modal / pop-up / chat widget | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Section fitur tengah antara "Intuitive API" dan "Start animating": tidak tercapture di screenshot — tidak dibangun.
- Dial hero, toolbox 3D, dan kotak merah asli digerakkan home.js (0 keyframes di CSS); build memakai simulasi JS stand-in yang diungkap di §11 — bentuk dan tahapan mengikuti yang terlihat, durasi tetap "tidak tercatat" di §8A.
- Hanya transisi kecil UI yang terukur di CSS (.1s/.125s/.5s) — bukan dial/toolbox/kotak merah; tidak ada satu pun yang dipetakan ke §8A atau dipakai di build.
