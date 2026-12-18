# Laporan Beda — SyncHarbor Works (replika vs situs asli)

- **URL:** https://syncharborworks.example
- **JENIS SITUS:** Company profile / landing page (Applied AI for food and beverage)
- **Tanggal observasi:** 25 Nov 2026, 18:36–18:51 WIB
- **Sumber:** laporan inspeksi batch-01-landbook (laporan-inspeksi-batch-01.md) + replika-cerve-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Contact sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Foto close-up blueberry biru gelap sedikit blur memenuhi seluruh layar | Blok gradient biru gelap deskriptif (tanpa foto) — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 2 | Homepage | Dua kartu | Foto: wanita strategist bicara dengan pria di laptop; monitor dashboard SyncHarbor Works AI OS | Blok placeholder berwarna deskriptif | Ganti placeholder dengan foto asli bila tersedia | Low |
| 3 | Homepage | Customer Stories | Foto gudang malam (Go Local); foto gelap (Woods Foodservice); blok cokelat / oranye (The Wholesale Group) | Blok placeholder berwarna deskriptif | Ganti placeholder dengan foto asli bila tersedia | Low |
| 4 | Contact | Contact | Foto portrait kecil Lana Bahikah | Blok placeholder bundar kecil | Ganti placeholder dengan foto asli bila tersedia | Low |
| 5 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (biru gelap moody, biru royal, hampir hitam — bukan kode hex terukur); font memakai keluarga generik serif / sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 6 | Homepage | Hero, Customer Stories | Durasi / easing animasi persis | Nilai transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 7 | Homepage | Customer Stories | Apakah ada story lain di luar tiga ini | Carousel hanya berisi 3 tile yang teramati; "Next story" menggeser dan "← Previous story" muncul — story keempat TIDAK dibuatkan (BELUM TERAMATI) | Klik "Next story" berulang di situs asli dan catat story tambahan bila ada | Medium |
| 8 | Semua | Semua | Homepage + Contact sebagai halaman terpisah (URL berbeda) | Satu file index.html; Contact sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 9 | Contact | Form | Perilaku submit form (Company email, First name, Last name) | Form tampil lengkap; tombol "Submit" tidak mengirim apa pun (form TIDAK diisi / dikirim — perilaku submit BELUM TERAMATI) | Isi dan kirim form di situs asli (atau tiru dari dokumentasi) dan tambahkan perilakunya | Medium |
| 10 | Homepage | Header | Tujuan tautan "Demo" | Tautan tampil tanpa fungsi terpisah (tidak diklik terpisah — tujuan BELUM TERAMATI) | Cek tujuan tautan "Demo" di situs asli | Low |
| 11 | Homepage | Footer | Perilaku "Back to top" | Tautan tampil tanpa fungsi (TIDAK diklik — perilaku BELUM TERAMATI) | Klik "Back to top" di situs asli dan tiru | Low |
| 12 | Homepage | Header | Isi di balik "Login" | Tidak ada (tanpa sign-in) | Jangan tambahkan sampai teramati dari luar | Low |
| 13 | Contact | Footer | Footer halaman Contact | Footer homepage dipakai ulang (footer Contact BELUM TERAMATI terpisah) | Cek footer halaman Contact di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk headline "Solving food and beverage hardest problems" (tanpa "the" — TIDAK diperbaiki) dan eyebrow "Applied AI for food and beverage".
- Header: logo putih lowercase "SyncHarbor Works", "Login" / "Demo"; banner privasi "By using this website, you accept our Privacy Policy." + "Accept" (diklik, banner hilang).
- Intro: "What we do" + teks persis.
- Dua kartu: judul dan deskripsi persis, termasuk prompt "What do you want to know?" di foto dashboard.
- Customer Stories: 3 tile dengan judul dan teks persis, termasuk "£1.3M" dan "£3.2M" dan "4,800 hrs".
- CTA: "From problem to value, in weeks. We embed with your team and own the outcome, end to end." + tombol biru "See demo →".
- Footer: kolom Company / Legal persis, "© 2026 SyncHarbor Works / All rights reserved", "Back to top".
- Contact: "See how we turn data into insights and automations instantly.", quote Woods persis dengan nama dan peran, form dengan field dan placeholder persis ("Enter the email you use for work *"), catatan privasi persis.
- Animasi §8A: hero fade-in, progressive image load, carousel slide, section reveal — diterapkan; story keempat — tidak dibuatkan.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Apakah ada story lain di luar tiga yang tampil di carousel.
- Perilaku submit form Contact (form tidak diisi / dikirim).
- Perilaku "Back to top" (tidak diklik).
- Isi di balik "Login" (tanpa sign-in).
- Tujuan tautan "Demo" di header (tidak diklik terpisah).
- Footer halaman Contact (terpisah).
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
