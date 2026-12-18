# Laporan Beda — Tessa Mercer (gabungan No. 947)

Perbandingan antara situs asli (laporan inspeksi batch 150) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | State awal krem | Halaman krem pucat nyaris kosong — titik gelap kecil di tengah, hint samar bawah "Remember that you can", "Hold [spacebar] to switch", "during your experience" | Dibangun sebagai state awal: krem, titik gelap kecil tengah, hint bawah samar | Tidak |
| 2 | Homepage | Tahan spasi krem→gelap | Halaman beralih ke gelap setelah menahan prompt spasi ~2 detik; instant swap, tanpa mid-transition tertangkap | Keydown spasi beralih mode (krem ↔ gelap) + §11; tween 1 detik di kode adalah kandidat terminal — DITOLAK sebagai fill oleh parent | Tidak — §8A r1 BELUM |
| 3 | Homepage | Mode gelap | "Tessa Mercer", "Creative Developer", "Aiming to make feel and engage through narrative digital experiences", "Now available as freelance ↗", pill bawah dengan lingkaran dan ikon menu | Dibangun sebagai tampilan utama + §11 | Tidak |
| 4 | Homepage | Carousel proyek | "Selected Creative projects", kartu "360° video website", "Immersive installation", "3D website", "MIRAGE", judul terpotong "ERIC…D", "VAS…", "MIF…"; kartu bergeser menyamping dan berputar saat scroll vertikal | Dibangun sebagai section horizontal scroll-driven + §11; smoothing 0,3 detik di kode BUKAN durasi animasi | Tidak — §8A r2 BELUM |
| 5 | Homepage | Oval mengikuti pointer | Oval gelap dengan arc menyala berada di posisi pointer pada screenshot berurutan (tengah → kartu kiri → kartu kanan di bawah kursor) | Mouse-follow JS ASLI: oval mengikuti pointer, GSAP quickTo x/y 0,5 detik easeOut + §11 | Tidak — §8A r3 Terverifikasi, durasi terisi dari terminal |
| 6 | Homepage | Hover kartu proyek | Tidak ada perubahan terlihat selain oval yang bergerak | Kartu dibangun tanpa efek hover + §11 | Tidak — §8A r4 BELUM |
| 7 | Homepage | Overlay menu PROJECTS | Klik PROJECTS membuka overlay "HOME", "PROJECTS", "ABOUT", "Hold [spacebar] to switch", "X"; klik kedua menutup, URL tidak berubah | Dibangun sebagai overlay buka/tutup di file yang sama, BUKAN view + §11 | Tidak |
| 8 | Homepage | Section bawah + footer | "Selected Useful projects" dan footer TIDAK pernah terjangkau (scroll terjebak di carousel) | TIDAK dibangun + §11 | Tidak |
| 9 | Homepage | Judul kartu terpotong | "ERIC…D", "VAS…", "MIF…" terpotong di tepi | Ditampilkan terpotong, JANGAN dilengkapi (§12) | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Tahan spasi krem→gelap (§8A r1, BELUM): instant swap, tanpa mid-transition tertangkap; tween `--spacebar-left` 1 detik easeInOut + timeline intro 1 detik adalah kandidat terminal — DITOLAK sebagai fill oleh parent; keydown spasi di build beralih mode + §11.
- Carousel scroll-driven (§8A r2, BELUM): scroll-driven; smoothing scroll 0,3 detik di kode BUKAN durasi animasi — JANGAN isi §8A; carousel dibangun sebagai section horizontal scroll-driven + §11.
- Oval mengikuti pointer (§8A r3, Terverifikasi): GSAP quickTo x/y 0,5 detik easeOut terpetakan di terminal; mouse-follow JS ASLI di build.
- Hover kartu (§8A r4, BELUM): hover tanpa gerak; tidak ada aturan hover khusus kartu proyek di CSS/JS yang diperiksa (terminal-only).
- Section bawah "Selected Useful projects" dan footer (§11): tidak pernah terjangkau karena scroll terjebak di carousel — TIDAK dibangun.
- PROJECTS (§9): anchor ke halaman yang sama, bukan halaman terpisah — dibangun sebagai overlay, BUKAN view.
- Judul kartu terpotong (§12): ditampilkan terpotong, JANGAN dilengkapi.
- Tidak ada cookie banner, strip, atau modal di situs ini.
