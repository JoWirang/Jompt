# Laporan Beda — ArcadeNine 15 (replika vs situs asli)

- **URL:** https://arcadenine15.example
- **JENIS SITUS:** Situs studio engineering — agentic and design engineering house (React Native / Expo)
- **Tanggal observasi:** 29 Nov 2026 ~15:16 Makkah
- **Sumber:** laporan inspeksi batch-143-dps-onepagelove (laporan-inspeksi-batch-143-dps.md) + replika-arcadenine15.example-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage saja — halaman kedua Blog EKSTERNAL tidak dibangun)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (whitesmoke, white, black, grey, blue, yellow, red — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Panel mixer 3D asli (gambar placeholder 3D) dan badge gambar | Panel mixer dan badge dibangun sebagai bentuk statis berlabel, bukan gambar asli | Ganti dengan gambar asli bila tersedia | Medium |
| 3 | Homepage | Hero | Dial mixer dan badge diam (statis) | Dial dan badge dibangun statis | — | — |
| 4 | Homepage | EXPERTISE | Baris ikon app (ikon logo app asli) | Baris ikon dibangun sebagai chip teks statis ("NGL", "Burger Crown", "Chorus", "Pizza Hearth", "TicketNest", "Gadget Depot") | Ganti chip teks dengan ikon logo asli bila tersedia; marquee 30 detik/loop di kode tidak dibangun karena observasi tidak memverifikasi | Low |
| 5 | Homepage | Header | Pill "Let's talk" menampilkan outline biru saat hover; outline juga tampak di final reload tanpa hover | Pill dibangun normal tanpa outline | Tidak ada — outline adalah state hover, bukan state default; r5 BELUM | — |
| 6 | Homepage | Kartu offering | Kartu Product/Consulting punya tilt JS mengikuti kursor (maks ±5°, tanpa durasi) yang tidak terlihat di observasi | Kartu dibangun statis tanpa tilt | Tidak ada — observasi tidak melihat perubahan; r6 BELUM | — |
| 7 | Homepage | Memo | Teks Memo terpotong di tepi kartu ("Liquid Glass,") | Teks dibangun terpotong apa adanya | Lengkapi teks bila teks penuh teramati | Low |
| 8 | Homepage | EXPERTISE | Kalimat brand terpotong ("use React Native") | Teks dibangun terpotong apa adanya | Lengkapi teks bila teks penuh teramati | Low |
| 9 | Halaman kedua | Blog | Blog di subdomain arcadenine15.example (tiga post, "React Native engineering deep dives") | Tidak dibangun sebagai view; hanya didokumentasikan di §9; link "< Blog/ >" menaut ke situs eksternal | Tidak ada — halaman kedua EKSTERNAL, sesuai aturan | — |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk "Savoir-faire, at Machine Speed.", "Montréal agentic and design engineering house.", pernyataan "OUR STANCE ON AI", teks kartu Product/Consulting, daftar pill teknologi, baris kontribusi open source, daftar Recent Work, dan teks About.
- Satu kolom sangat terang, konten di tengah, hero mixer + badge, logo klien, dua kartu service, nav pill mengambang, Memo, EXPERTISE, OPEN SOURCE, Recent Work, About, footer.
- Dial mixer dan badge statis; kata "Copied!" tidak pernah dikutip/dibangun.
- §8A 0/8 sesuai keputusan parent: r1–r8 BELUM, semua durasi "tidak tercatat".

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Durasi §8A r1–r8: tidak tercatat. (Nilai terminal — marquee ikon app 30 detik/loop, border "< Blog/ >" 10 detik/loop, blob blur 2 detik, pulse 6 detik, wobble hover 0,3 detik, toggle bulan 0,3/0,35 detik — hanya di section INSPEKSI TERMINAL; tidak ada yang mengisi §8A.)
- Teks penuh kartu Memo dan kalimat brand EXPERTISE (terpotong di screenshot).
- Aturan hover/outline spesifik pill "Let's talk" (tidak ditemukan di chunk yang dibedah).
- Tablet dan mobile: not verified.
