# Laporan Beda — Beacon Learning (gabungan No. 608)

Perbandingan antara situs asli (laporan inspeksi batch 82) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Loading screen | Halaman putih, "Loading..." kiri atas, dua baris "Beacon Learning 30th ANNIVERSARY" (delapan kali per baris), bertahan 15–20 detik | Homepage tampil langsung dalam keadaan sudah dimuat; tanpa layar loading berdurasi | Tidak — §8A baris 1 BELUM, "tidak tercatat" |
| 2 | Homepage | Hero | TIDAK PERNAH render — hanya "00%00%00%…" + blok garis horizontal tipis biru-abu | Hero dibangun sebagai placeholder: dua baris "00%00%00%…" + blok garis + label "Placeholder hero — gambar hero tidak pernah render"; copy hero tidak dikarang | Tidak — §8A baris 2 bukan baris animasi (§11) |
| 3 | Homepage | Timeline HISTORY | Scroll vertikal menggerakkan timeline ke samping (1996 → 2002 → 2009 → 2012 → 2020/2021 → 2024 → 2025) | Timeline horizontal dibangun sebagai strip yang bisa di-scroll horizontal; 10 entri dengan caption apa adanya | Tidak — §8A baris 3 Terverifikasi, "tidak tercatat" (KANDIDAT terminal-only) |
| 4 | Homepage | Daftar history vertikal | 14 entri, lebih lengkap dari timeline horizontal | Dibangun lengkap 14 entri dengan caption apa adanya | Tidak |
| 5 | Homepage | Marquee strips | "Beacon Learning 30th ANNIVERSARY" dan "Beacon Learning HISTORY" berulang; posisi tidak berubah terukur | Marquee "Beacon Learning HISTORY Beacon Learning HISTORY …" dibangun sebagai strip teks statis di atas panel HISTORY | Tidak — §8A baris 4 BELUM |
| 6 | Homepage | Hover kartu DIALOG 1 | Tidak ada perubahan terlihat | Tidak ada perubahan saat hover | Tidak — §8A baris 5 BELUM |
| 7 | Homepage | Hover kartu DIALOG 2 | Tidak ada perubahan terlihat | Tidak ada perubahan saat hover | Tidak — §8A baris 6 BELUM |
| 8 | Homepage | Manifesto | Tiap paragraf tampil dua kali berdampingan | Kelima paragraf dibangun SEKALI saja; duplikasi dicatat §11 | Tidak — duplikasi dicatat, bukan dibangun ganda |
| 9 | Homepage | DIALOG | Heading "DIALOG" raksasa + 4 kartu verbatim + "READ MORE→" | Dibangun apa adanya; kartu 1 "READ MORE→" membuka halaman pengumuman; kartu 2–4 tanpa navigasi (target tidak teramati) | Tidak — §11/§12 |
| 10 | Homepage | NEWS | 8 item bernomor verbatim | Dibangun apa adanya | Tidak |
| 11 | Homepage | PICKUP | Heading "PICKUP", subheading "おすすめ", 3 teks | Dibangun apa adanya | Tidak |
| 12 | Homepage | Footer | "(CONTENTS)" / "HOME" / "DIALOG" / "NEWS(08)" / "CONTACT" / "PRIVACY POLICY"; "(SOCIAL MEDIA)" / "X" / "IG"; wordmark raksasa; "(C)2026OSAKA GAS URBAN DEVELOPMENT Co., Ltd.ALL RIGHTS RESERVED." | Dibangun apa adanya | Tidak |
| 13 | Pengumuman | Typo "URABANEX" | Dieja "URABANEX" (dua kali) | Ditulis persis "URABANEX", tidak diperbaiki | Tidak |
| 14 | Pengumuman | Stat | 575 entri / 159 karya / 8 finalis | Dibangun apa adanya ("TOTAL ENTRIES 総エントリー数 575組" / "SUBMITTED ENTRIES 応募作品数 159作品" / "FINALIST 一次審査通過者 8名") | Tidak |
| 15 | Pengumuman | Pemenang | GRAND PRIZE "1.5 ROOM" (UX_341); 2nd GRANDPRIX "大阪ガス 北浜ダシ" (UX_506); JUDGES AWARDS 4 penghargaan; HONORABLE MENTION 2 karya | Dibangun apa adanya, lengkap dengan ENTRY ID dan NAME | Tidak |
| 16 | Pengumuman | Banner award | Banner biru navy gelap dengan teks hitam (kontras rendah) + huruf 3D besar "C", "2GP", "JA", "HM" | Banner navy dengan teks hitam + huruf "C" / "2GP" / "JA" / "HM" per kategori sesuai urutan tampil | Tidak — §11 |
| 17 | Pengumuman | Gambar gagal load | Beberapa gambar "作品パース画像" gagal load (ikon broken-image) | Placeholder berlabel "[Gambar] 作品パース画像" | Tidak — gambar asli gagal load di situs asli (§11) |
| 18 | Semua | Rendering styled/unstyled | Rendering bergantian styled/unstyled saat scroll; tampilan unstyled: link biru bergaris bawah, daftar bullet, ikon broken-image | Build memakai tampilan styled | Tidak — perilaku render browser saat observasi, bukan konten (§11) |

## Yang tidak bisa direplika (dan kenapa)

- Loading screen (§8A baris 1, BELUM, "tidak tercatat"): layar "Loading..." bertahan 15–20 detik di kedua load (pengamatan durasi tampil, bukan durasi animasi terukur); tidak ada durasi animasi di CSS untuk loading; build menampilkan homepage dalam keadaan sudah dimuat.
- Hero (§8A baris 2, bukan baris animasi): TIDAK PERNAH render — build hanya placeholder dengan "00%00%00%…" + blok garis; copy hero tidak dikarang.
- Timeline HISTORY bergerak sideways (§8A baris 3, Terverifikasi, "tidak tercatat"): KANDIDAT terminal-only — dua marquee otomatis terukur (20 detik dan 100 detik) tapi keduanya bukan scroll-driven; tidak ada scroll-timeline di CSS; gerakan sideways saat scroll kemungkinan digerakkan JS (tidak terukur di CSS).
- Marquee strips (§8A baris 4, BELUM): posisi tidak berubah terukur antar screenshot — build memakai strip teks statis.
- Hover kartu DIALOG 1 dan 2 (§8A baris 5–6, BELUM): tidak ada perubahan terlihat.
- Manifesto tampil dua kali di situs asli — build sekali saja (§11).
- Gambar yang gagal load di situs asli diganti placeholder berlabel "[Gambar]".
- Caption history yang terpotong tidak dilengkapi (§12).
- Tumpang tindih satu blok teks pemenang dengan ilustrasinya tidak direproduksi (§11).
- Target "READ MORE→" kartu DIALOG 2, 3, 4 dan target "CONTACT" tidak teramati — tidak dibangun sebagai navigasi.
- Tidak ada banner cookie di situs asli — tidak dibangun.
