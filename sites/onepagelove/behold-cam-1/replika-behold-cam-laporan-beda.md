# Laporan Beda — Velora 59 (gabungan No. 918)

Perbandingan antara situs asli (laporan inspeksi batch 144) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Logo mark | Kotak hitam + lingkaran asterisk putih di atas kotak oranye koral + lingkaran asterisk hitam | Dibangun sebagai mark bertumpuk (placeholder berlabel) | Tidak |
| 2 | Homepage | Headline (§8A r1) | "The clever little / wildlife camera"; baris kedua blur di ~detik ke-5, tajam penuh di ~detik ke-9 | Dibangun dengan animasi blur→tajam per kata (CSS asli): 1 detik/kata, stagger 0–0,4 detik, mulai 800 ms setelah mount | Tidak — §8A r1 Terverifikasi (fill) |
| 3 | Homepage | Device 3D (§8A r2) | Perangkat kamera hitam besar dengan panel surya + frame arm; miring mengikuti pointer | Dibangun sebagai perangkat placeholder; tilt pointer-follow JS ASLI (maks yaw 5°/pitch 3°, damping, tanpa durasi) | Tidak — §8A r2 Terverifikasi |
| 4 | Homepage | Link Discover | "Discover Velora 59® Velora 59" di tengah bawah hero | Dibangun apa adanya | Tidak |
| 5 | Homepage | Wajah kamera koral (§8A r3) | Perangkat berotasi menjadi wajah kotak oranye koral dengan lensa bundar hitam + "Velora 59 CAM" saat scroll | Dibangun sebagai state section bawah (wajah koral), tanpa animasi waktu | Tidak — §8A r3 BELUM (scroll-linked) |
| 6 | Homepage | Teks + pre-order | "With automatic species detection and clear video, day and night — Velora 59® Velora 59 does the waiting so you can enjoy the watching", "Available to back on Kickstarter, right now.", pill "Pre-order on Kickstarter" | Dibangun apa adanya | Tidak |
| 7 | Homepage | Manifesto | "Velora 59®" besar + "Most technology fights for your attention. Ours hands it back to the wild—to the fox in the hedge, the owl on the roof, the hidden life that shares your day but goes unnoticed." + "MADE FOR ANIMALS" + "@velora59 hello@velora59.example" | Dibangun apa adanya | Tidak |
| 8 | Homepage | Footer | "© 2026 Velora 59 / Privacy Policy / Terms of Service / Cookie Policy" | Dibangun apa adanya | Tidak |
| 9 | Homepage | Layar hitam awal (§8A r5) | Layar hitam utuh, lalu hero muncul | TIDAK dibangun; hero langsung hadir | Tidak — §8A r5 BELUM |
| 10 | Homepage | Sticky pill + logo (§8A r4) | Pill pre-order dan logo mark tetap menempel di tengah atas saat scrolling | Dibangun dengan posisi fixed/sticky (posisi saja, tanpa klaim animasi) | Tidak — §8A r4 BELUM |
| 11 | Cookie Policy | Halaman kedua | Latar putih, "Velora 59®", "Cookie Policy", "Last updated: May 26, 2025", section "What Are Cookies?", "Types of Cookies We Use" (Essential, Analytics, Marketing, Preference), "How to Control Cookies" | Top view dibangun (judul-judul section saja) | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Layar hitam awal / loader (§8A r5, BELUM): fade-out 0,9 detik terukur di kode, DITOLAK sebagai fill oleh parent — loader TIDAK dibangun; hero langsung hadir.
- Rotasi device saat scroll (§8A r3, BELUM): scroll-linked, tanpa durasi waktu — build menampilkan wajah koral sebagai state section bawah, tanpa animasi waktu.
- Hover link "Discover Velora 59® Velora 59" (§8A r6, BELUM): observer melihat tanpa perubahan; aturan hover opacity .7 di kode adalah kandidat yang DITOLAK sebagai fill — tidak dibangun sebagai efek hover.
- Isi kata-per-kata section Cookie Policy — hanya judul section yang terlihat di screenshot; isi section tidak dibangun.
- Perangkat 3D asli (model GLB) tidak bisa direplika tanpa aset eksternal — dibangun sebagai placeholder berlabel dengan tilt pointer-follow JS asli.
- Tidak ada cookie modal/strip/banner di homepage asli — tidak ada banner yang dibangun; teks soal cookie hanya di §12 spec.
- Tidak ada stand-in di build situs ini (animasi headline memakai durasi terukur dari kode situs, bukan stand-in).
