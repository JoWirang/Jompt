# Laporan Beda — Verdant Market Co (gabungan No. 928)

Perbandingan antara situs asli (laporan inspeksi batch 146) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Video hero | Frame berubah antar screenshot dalam satu load tanpa scroll: intro hitam → tangan memegang catatan "Reel 9:16" → pemain basket di lapangan warna-warni | Dibangun sebagai area video yang jalan: placeholder berlabel + animasi pergantian frame (BUKAN video asli) + §11; STAND-IN interval 4 detik per frame (dinyatakan §11) | Tidak — §8A r1 Terverifikasi, durasi "tidak tercatat" (durasi file video tidak tercatat di kode) |
| 2 | Homepage → Shop | Transisi halaman | Pixel dissolve tertangkap mid-transition setelah klik "All assets" | Dibangun sebagai wipe pixel dissolve saat klik "All assets": fade 0,45 detik ease none + vt-fade-in 0,01 detik / vt-fade-out 0,3 detik + pixel reveal 600 ms, sel 4 px, jitter 0,3 | Tidak — §8A r2 Terverifikasi, durasi terisi dari terminal |
| 3 | Homepage | Hover "Shop Now" | Tidak ada highlight atau gerak terlihat | Tanpa perubahan saat hover | Tidak — §8A r3 BELUM |
| 4 | Homepage | Hover kartu "Specular Devices" | Tidak ada highlight atau gerak terlihat | Tanpa perubahan saat hover | Tidak — §8A r4 BELUM |
| 5 | Homepage | Jam footer | Jarum detik; tidak ada perubahan jelas antar dua screenshot dekat | Dibangun statis + §11 | Tidak — §8A r5 BELUM (nilai terminal jam real-time cocok elemen tapi baris BELUM — terminal-only) |
| 6 | Homepage | Kolase komunitas | Tidak ada perubahan posisi terlihat | Dibangun statis + §11 | Tidak — §8A r6 BELUM |
| 7 | Homepage | Top bar | "Menu [+]", "All assets", "VS Goods", "Account (0)", "Verdant Market Co©", "MOVE FAST DESIGN RIGHT" | Dibangun apa adanya | Tidak |
| 8 | Homepage | Hero | "Plug-and-play mockups created by hot designers for real creators.", "Shop Now"; caption video sebagian terpotong di tepi ("Reel 9:16" + caption lapangan outdoor) | Dibangun apa adanya; caption ditampilkan terpotong, tidak dilengkapi | Tidak |
| 9 | Homepage | Kartu kanan | "Specular Devices", "149,00 €", "NEW", "NOW OR NEVER", "One year's price. Lifetime access.", "199 €", "399 €", "649 €" | Dibangun apa adanya | Tidak |
| 10 | Homepage | Section | "Ready to Glow", "Specular Devices", "Branding", "Just Landed", "The community's freshest work", "Fresh drops in your inbox", "Sign up", "All created with our mockups.", "Explore Community" | Dibangun apa adanya; kolase komunitas sebagai area placeholder | Tidak |
| 11 | Homepage | Footer | "VS Goods©", "Contact", "Instagram", "Linkedin", "TikTok", "X", "Youtube", "Website", "Manage Cookies", "Legal Center" + jam footer | Dibangun apa adanya | Tidak |
| 12 | /shop/ | Halaman kedua Shop | "Shop your vibe"; filter "All Assets", "AI workflows", "Pitch decks", "Social media", "Web components", "Filter [+]"; 3 produk terbaca: Specular Vertical / Horizontal / Tablet DOOH Interactive Mockups, "39,00 €", "NEW" | Dibangun sebagai view kedua di file yang sama | Tidak |
| 13 | Homepage | Kartu cookie pink | "We use Cookies", "Some are essential, some help us improve. Set your preferences anytime.", "Accept All", "Reject non-essential" — kanan-bawah, menutupi sebagian nama/harga produk | TIDAK dibangun; teks §12 saja | Tidak — cookie banner tidak pernah dibangun |

## Yang tidak bisa direplika (dan kenapa)

- Video hero (§8A r1, Terverifikasi, "tidak tercatat"): video HLS loop asli tidak dipakai — build memakai placeholder berlabel + animasi pergantian frame + §11; STAND-IN interval 4 detik per frame (dinyatakan di §11 spec + prompt + laporan ini); durasi file video tidak tercatat di kode.
- Kartu cookie pink (§12): tidak diklik, TIDAK dibangun; menutupi sebagian nama/harga produk kanan di beberapa screenshot — nama/harga yang tertutup tidak dilengkapi.
- Gambar produk Shop ke-3/ke-4 sempat putih-kosong lalu termuat — build menampilkan ketiganya terisi + §11; produk Shop ke-4 nama/harganya tidak terbaca, tidak dibangun.
- Final reload halaman Shop tertangkap mid-transition (heading dissolve) — build menampilkan Shop terisi penuh setelah transisi selesai (§11).
- Jam footer (§8A r5, BELUM): nilai terminal jam analog JS real-time (detik 60.000 ms/putaran, menit 3.600.000 ms/putaran, jam 43.200.000 ms/putaran, frame 16,67 ms) cocok dengan elemennya tapi baris BELUM — terminal-only, JANGAN isi §8A; build statis + §11.
