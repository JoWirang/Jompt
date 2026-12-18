# Laporan Beda — Ledgerly Nine (gabungan No. 390)

Perbandingan antara situs asli (laporan inspeksi batch 38 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | Logo asterisk tengah atas, "Github ★177" (muat pertama "Github177") | Sama ("Github ★177"); kedua ejaan dicatat di §12 spec | Tidak |
| 2 | Homepage | Hero | "Ledgerly Nine is an open-source workbench for CAD made with agents.", "It works with your Claude, Codex or Grok subscription. Fork it and make it yours.", "Download for Mac, for Apple Silicon", "Download for ARM Linux (AppImage)", "Version 0.0.25." | Sama, verbatim; tombol unduh berupa lingkaran (teks "Mac"/"Linux"), tidak mengunduh | Tidak |
| 3 | Homepage | Lengan robot 3D | Model 3D SO-101 warna-warni memenuhi layar; pose berubah saat scroll (tegak diagonal → terlipat horizontal menghadap kiri) | Rangkaian balok berwarna stand-in yang berputar mengikuti scroll (scroll-linked, tanpa durasi) | Tidak — model 3D asli tidak bisa dipakai di file mandiri |
| 4 | Homepage | Catatan kaki hero | "The arm is the SO-101, open-sourced by TheRobotStudio" | Sama, verbatim | Tidak |
| 5 | Homepage | Tangkapan layar aplikasi | "The Ledgerly Nine window: project cards over a 3D view of a robot arm, a column of view tools, and a conve[terpotong]" | Sama, verbatim, sebagai panel teks [terpotong] | Tidak |
| 6 | Homepage | Kartu fitur (deret 1) | 6 kartu: "Every project in view", "A version for each conversation", "Projects that go together", "A history of every change", "Backed up on Ledgerly Nine Cloud", "The agent you already pay for" | Sama, verbatim; deretan horizontal bergeser mengikuti scroll vertikal | Tidak |
| 7 | Homepage | Kartu fitur (deret 2) | 6 kartu: "A note on every part", "Colours and materials", "Every part, listed", "Pulled apart", "Blueprints, ready to print", "Assembly guides" | Sama, verbatim | Tidak |
| 8 | Homepage | Powered by + deret 3 | "Powered by tscircuit", "Learn more"; 7 kartu: "In 3D", "Technical view", "The schematic", "Routed in real time", "Inspiration board", "Tools made for your model", "Seen at its size" | Sama, verbatim | Tidak |
| 9 | Homepage | Tooltip + kotak catatan | Hover bagian lengan: tooltip "Lower arm" + kotak "Make |" ("⌘ Enter to send now", "× Cancel") muncul instan; kotak TIDAK diisi/dikirim | Tooltip + kotak tampil saat hover lengan (instan); kotak berupa teks STATIS, bukan form — tidak bisa diisi/dikirim | Tidak |
| 10 | Homepage | Hover Download for Mac | Di-hover 2×: tidak ada perubahan visual | Tidak ada efek hover | Tidak |
| 11 | Homepage | Jeda muat ~10 detik | Muat awal kosong/putih ~10 detik, lalu hero muncul | TIDAK direplika — konten tampil langsung | Tidak — jeda pemuatan, bukan animasi |
| 12 | About | Teks lengkap | Teks About lengkap verbatim (§10 spec) | Sama, verbatim, sebagai bagian About di build | Tidak |
| 13 | Homepage | Footer | "©2026 Ledgerly Nine is an open-source project maintained by Glauber. AGPL-3.0", "Github", "About", "Contact", "Terms", "Privacy" | Sama, verbatim | Tidak |
| 14 | Semua | Pop-up / cookie | Tidak ada pop-up, tidak ada banner cookie | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Model 3D lengan robot SO-101 asli (WebGL): diganti rangkaian balok berwarna stand-in yang berubah pose mengikuti scroll; tidak ada durasi yang diklaim untuk perubahan pose.
- Teks "#54FF7D" pada kartu "Colours and materials" adalah TEKS verbatim yang terlihat di layar situs (nilai warna yang ditampilkan situs itu sendiri) — ditulis sebagai teks di build, bukan sebagai warna CSS; build tetap memakai nol kode hex sebagai warna.
- Kotak catatan "Make |" TIDAK dibangun sebagai form aktif — sesuai observasi (kotak tidak diisi dan tidak dikirim).
- Jeda kosong ~10 detik saat muat awal tidak direplika; konten tampil langsung.
- Teks yang terpotong di layar ditandai "[terpotong]" persis seperti laporan; tidak dikarang lanjutannya.
- KONTRADIKSI RINGAN (tidak direkonsiliasi): observasi menyebut tooltip + kotak catatan muncul "instan", tetapi CSS terminal mencatat animasi kemunculan catatan CAD `cad-kept` 0,45s. Nilai 0,45s hanya tercatat di §8A #4 sebagai terminal-only, status tetap BELUM TERAMATI; build menampilkan kotak secara instan.
- Indikator cue scroll (`home-cue-roll` 1,8s + `home-cue-in` 0,8s, delay 1,6s) dari CSS terminal tidak ada baris §8A-nya; tidak dibangun sebagai animasi di build.
