# Laporan Beda — Oakhaven Studio House (gabungan No. 598)

Perbandingan antara situs asli (laporan inspeksi batch 80) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load — loader persentase naik ke 100% | Loader persentase ("090 %", "100 %") | Tidak direplika sebagai layar loading; homepage tampil langsung dalam keadaan sudah dimuat | Tidak — loading indicator (§8A BELUM) |
| 2 | Homepage | Hero headline berputar | Kata berputar otomatis (proposals / time tracking / QA rounds / clients / client calls) | Kata berputar otomatis lewat 5 varian (JS, interval stand-in — lihat bawah) | Tidak — gerakan Terverifikasi; durasi asli "tidak tercatat" |
| 3 | Homepage | Hover "Sign up for free" | Jadi hijau limau (tukar warna, tanpa gerakan) | Tukar warna instan ke hijau limau saat hover, tanpa transisi | Tidak — hover state (§8A BELUM), tanpa gerakan |
| 4 | Homepage | Hover "Features" | Tampak lebih tebal (hover state) | Lebih tebal instan saat hover, tanpa transisi | Tidak — hover state (§8A BELUM), tanpa gerakan |
| 5 | Homepage | Scroll — section slide/fade in + kartu miring | Konten slide/fade in dan kartu miring saat masuk view | Reveal saat masuk view dengan transisi 0.6 detik + kemiringan kartu | Tidak — gerakan Terverifikasi dengan durasi terukur dari inspeksi terminal |
| 6 | Homepage | Klik "Pricing" | Smooth scroll ke section pricing | Klik "Pricing" smooth scroll (JS) ke section pricing | Tidak — gerakan Terverifikasi; durasi smooth-scroll "tidak tercatat" |
| 7 | Homepage | Gambar/foto workspace | Foto dan tangkapan layar aplikasi asli | Placeholder berlabel "[GAMBAR] ..." | Tidak — aset gambar |
| 8 | Homepage | Copy-paste tax | Daftar harga aplikasi lain + total "$1,156+ a year" | Dibangun verbatim untuk item yang lengkap; 2 item atas yang terpotong tidak dibangun | Tidak — item atas terpotong (§12) |
| 9 | Homepage | Fitur 2/6 | "2/6 Keep clients in the loop" + 4 butir | Dibangun verbatim | Tidak |
| 10 | Homepage | Roadmap | "The roadmap", kartu "01 Live", kartu berikutnya | Dibangun verbatim kecuali baris/butir yang terpotong | Tidak — "No fake launch dates..." dan "Client portal..." terpotong (§12) |
| 11 | Pricing | Second view | "One Plan. Everything included.", toggle Monthly/Yearly, "$12 / month", 5 butir, "Try it free for 14 days" | Dibangun verbatim sebagai section di file yang sama | Tidak |
| 12 | Pricing | Toggle Monthly/Yearly | Toggle terlihat; harga Yearly tidak teramati | Toggle statis dengan Monthly aktif; harga Yearly tidak dikarang | Tidak — harga Yearly tidak teramati (§11) |
| 13 | Semua | Strip cookie | Strip kecil kiri bawah, tidak diklik | Tidak ada di build | Tidak — strip cookie tidak pernah direplika (§12) |
| 14 | Semua | Testimoni / FAQ / changelog / footer | Tidak tercapture di screenshot | Tidak dibangun | Tidak — §12 |

## Yang tidak bisa direplika (dan kenapa)

- Foto workspace dan tangkapan layar aplikasi: aset gambar; build memakai placeholder berlabel.
- Testimoni, FAQ, changelog, footer: tidak tercapture di screenshot (§12).
- "176 freelancers": tidak teramati di screenshot (§12).
- Item atas copy-paste-tax, heading "Everything around your", fitur "3/6", baris roadmap "No fake launch dates...", dan butir "Client portal for approvals and fi[terpotong]": terpotong/tertutup strip cookie (§12).
- Loader persentase sebagai counter live: tidak dibangun (§8A BELUM, loading indicator).
- Harga Yearly: tidak teramati — toggle pricing statis, tidak dikarang.
- Nilai terminal yang TIDAK dipetakan ke §8A dan TIDAK dipakai di build: rotasi kata hero digerakkan variabel JS `--enter/--leave` tanpa durasi CSS; tombol sign-up tanpa transition; nav "Features" memakai WeightHover JS tanpa durasi; smooth scroll Lenis JS tanpa durasi CSS — tercatat di section INSPEKSI TERMINAL pada prompt final.
- Durasi stand-in di build (BUKAN nilai terukur situs, diungkap di §11 spesifikasi): interval rotasi headline hero 3 detik per kata; durasi reveal 0.6 detik adalah nilai TERUKUR dari inspeksi terminal, bukan stand-in.
