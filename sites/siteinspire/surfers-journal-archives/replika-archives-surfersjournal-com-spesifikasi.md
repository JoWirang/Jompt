# Spesifikasi Replika 1:1 — Broadsheet West — https://broadsheetwest.example

Gabungan No. 873 (DPS batch 135, SiteInspire; DPS #673). Diobservasi live 29 Nov 2026 ~13:52 Makkah, browser cloud Env 1, desktop, homepage dimuat 2× (load pertama dan reload), scroll penuh atas-bawah (termasuk tombol End), hover 2×, halaman kedua Collections. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada tombol cookie yang diklik. FULL. Tidak ada modal cookie yang terlihat. §8A: 0/4 Terverifikasi.

## 1. Ringkasan

- Nama situs: Broadsheet West (THE Broadsheet West)
- URL: https://broadsheetwest.example
- Jenis: Arsip majalah selancar (arsip digital edisi majalah, daftar virtualised/infinite).
- Bahasa: Inggris.
- Page title homepage: tidak tercatat di laporan.
- Load 1: error browser — halaman error "This site can't be reached" / "ERR_TIMED_OUT"; retry baru tampil. Setiap load/reload berikutnya diawali splash hitam sekitar 15 detik sebelum halaman muncul (lihat §11 — splash TIDAK dibangun).
- Tidak ada login gate atau age gate; tidak ada modal cookie yang terlihat.

## 2. Struktur

- Header putih sticky: "Issues", "Collections", "Search", "THE Broadsheet West JOURNAL", "Subscribe", "Library".
- Tumpukan vertikal sampul majalah lebar penuh.
- Bar bawah (bottom bar) fixed: "2026", "All (189)", dan nomor issue saat ini (mis. "35.6").
- Tidak ada footer konvensional yang tercapai: daftar virtualised/infinite, tombol End tidak melewati issue 35.4.
- Halaman kedua Collections sebagai view terpisah.
- Urutan halaman: header — sampul-sampul majalah — bar bawah fixed.
- Splash hitam layar penuh di tiap load: teks "THE Broadsheet West 1992 — P." (terpotong di tepi), "THE Broadsheet West JOURNAL", "CALIFORNIA" — splash adalah loader, TIDAK dibangun (lihat §11).

## 3. Warna & Tipografi

- Halaman putih; teks hitam kecil serif; header hitam; judul dan punggung majalah merah; foto selancar besar berwarna.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal HANYA ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.
- Tidak ada nama font yang dicatat di observasi browser; nama font terukur dari inspeksi terminal HANYA ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Header

- Header putih sticky, tetap di atas saat scroll.
- Kiri: "Issues", "Collections", "Search".
- Tengah: "THE Broadsheet West JOURNAL".
- Kanan: "Subscribe", "Library".
- Hover "Collections" (2×): tidak ada perubahan terlihat di screenshot akhir. Hover "Subscribe" (2×): garis bawah (underline) muncul di bawah kursor — pergantian instan, tanpa gerak tertangkap.

## 5. Hero

- Tidak ada hero konvensional: halaman langsung berupa tumpukan vertikal sampul majalah lebar penuh.
- Pada sampul terlihat "THE Broadsheet West JOURNAL" dan nomor issue "35.6", "35.5", "35.4".
- Setiap load/reload diawali splash hitam layar penuh sekitar 15 detik sebelum halaman muncul — splash adalah loader, TIDAK dibangun (lihat §11).

## 6. Section demi section

- Daftar sampul (homepage): tumpukan vertikal sampul majalah lebar penuh; nomor issue yang terlihat "35.6", "35.5", "35.4". Foto placeholder yang belum load dibangun sebagai placeholder berlabel (lihat §11).
- Bar bawah fixed: "2026", "All (189)", dan nomor issue saat ini, mis. "35.6" — dibangun sebagai bar fixed di build.
- Collections (halaman kedua, view terpisah): pertama layar putih kosong, lalu setelah sekitar 15 detik muncul "TSJ Pillars" dan empat kotak placeholder abu pucat: "16 Articles / People", "13 Articles / Culture", "17 Articles / Travel", "19 Articles / Art". Foto placeholder belum load setelah 15 detik — dibangun sebagai placeholder berlabel. Satu layar lebih bawah: section hitam "Storytellers" dengan "Steve Pezman" putih, lalu "Scott Hulet", "C.R. Stecyk III", "Jamie Brisick", "Dave Parmenter", "Derek Hynd", "Richard Kenvin", "Matt Warshaw", "Kyle DeNuccio", "Joe Donnelly", dan "9 Articles".
- Tidak ada footer konvensional: daftar virtualised/infinite, tombol End tidak melewati issue 35.4 — footer TIDAK dibangun (lihat §11).

## 7. Teks Verbatim

- Splash hitam: "THE Broadsheet West 1992 — P." (terpotong di tepi), "THE Broadsheet West JOURNAL", "CALIFORNIA".
- Header: "Issues", "Collections", "Search", "THE Broadsheet West JOURNAL", "Subscribe", "Library".
- Homepage: "THE Broadsheet West JOURNAL", "35.6", "35.5", "35.4".
- Bar bawah: "2026", "All (189)", "35.6".
- Collections: "TSJ Pillars", "16 Articles / People", "13 Articles / Culture", "17 Articles / Travel", "19 Articles / Art", "Storytellers", "Steve Pezman", "Scott Hulet", "C.R. Stecyk III", "Jamie Brisick", "Dave Parmenter", "Derek Hynd", "Richard Kenvin", "Matt Warshaw", "Kyle DeNuccio", "Joe Donnelly", "9 Articles".
- Error load 1 (halaman error browser, bukan situs): "This site can't be reached", "broadsheetwest.example took too long to respond.", "Try:", "Checking the connection", "Checking the proxy and the firewall", "ERR_TIMED_OUT", "Details", "Reload".

## 8. Animasi & Interaksi

- Splash hitam tiap load: layar hitam dengan teks serif putih, lalu halaman muncul setelah sekitar 15 detik — loader/preloader, bukan animasi terukur.
- Sampul berganti saat scroll: satu sampul menggantikan sampul berikutnya — tidak ada fade/slide yang terukur.
- Hover "Subscribe": underline muncul — pergantian instan, tanpa gerak tertangkap.
- Hover "Collections": tidak ada perubahan terlihat.
- Header dan bar bawah: keduanya tetap fixed saat scroll — sticky/fixed, bukan animasi berdurasi.

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Setiap load/reload | Splash hitam layar penuh | Layar hitam dengan teks serif putih, lalu halaman muncul setelah sekitar 15 detik | BELUM | tidak tercatat | Loader/preloader, TIDAK dibangun; TIDAK ADA FILL terminal — koreksi terminal: `loader-fade-in` 2 detik milik trigger infinite-scroll, BUKAN splash hitam (terminal-only) |
| 2 | Scroll | Sampul majalah | Satu sampul menggantikan sampul berikutnya | BELUM | tidak tercatat | Tidak ada fade/slide yang terukur; TIDAK ADA FILL terminal — kandidat terminal (grid fadein 1,2 detik) lemah, JANGAN diisi ke kolom Durasi |
| 3 | Hover, 2× | Tautan "Subscribe" | Underline muncul | BELUM | tidak tercatat | Instant swap, tanpa gerak; TIDAK ADA FILL terminal — kandidat terminal (hover-fade 0,2 detik) lemah, JANGAN diisi ke kolom Durasi |
| 4 | Tanpa pemicu | Header dan bar bawah | Keduanya tetap fixed saat scroll | BELUM | tidak tercatat | Sticky/fixed, bukan animasi berdurasi; terminal-only |

Terverifikasi: 0/4. BELUM: 4.

## 9. Halaman Kedua

- "Collections": https://broadsheetwest.example — dibangun sebagai view kedua di file index.html yang sama (klik "Collections" membuka view Collections; kembali ke homepage dari view Collections).
- Isi view Collections yang tertangkap: "TSJ Pillars", empat kotak placeholder abu pucat ("16 Articles / People", "13 Articles / Culture", "17 Articles / Travel", "19 Articles / Art"), section hitam "Storytellers" dengan daftar nama (lihat §6/§7) dan "9 Articles".
- Saat pertama dibuka: layar putih kosong, lalu setelah sekitar 15 detik tampilan "TSJ Pillars" muncul; foto placeholder masih belum load setelah 15 detik. Final reload: splash hitam lagi, lalu setelah sekitar 15 detik tampilan "TSJ Pillars" yang sama dengan placeholder abu.
- Halaman "Issues", "Search", dan "Library" tidak dibuka — TIDAK dibangun sebagai view.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Perbedaan & Catatan

- Load 1 = error browser ERR_TIMED_OUT, retry baru tampil (§1/§7) — halaman error browser TIDAK dibangun; build langsung menampilkan homepage.
- Splash hitam sekitar 15 detik tiap load (§2/§5/§8A baris 1): loader, TIDAK dibangun di build.
- Tidak ada footer konvensional yang tercapai (§2/§6): daftar virtualised/infinite, tombol End tidak melewati issue 35.4 — footer TIDAK dibangun; build berakhir di bar bawah fixed.
- Collections sebagai view (§9): "TSJ Pillars" + 4 kotak placeholder + daftar Storytellers.
- Foto placeholder belum load (§6/§9): foto sampul dan foto placeholder Collections dibangun sebagai placeholder berlabel di build (foto asli tidak disalin).
- Bar bawah fixed (§6): "2026", "All (189)", nomor issue — dibangun sebagai bar fixed.
- "THE Broadsheet West 1992 — P." (§7): terpotong di tepi screenshot — ditampilkan apa adanya, JANGAN dilengkapi; splash tidak dibangun sehingga teks ini hanya ada di spesifikasi, bukan di build.
- Koreksi terminal (§8A baris 1): `loader-fade-in` 2 detik milik trigger infinite-scroll, BUKAN splash hitam — nilai itu terminal-only, tidak dipetakan ke §8A.
- Tidak ada stand-in durasi di situs ini (tidak ada animasi yang dibangun dengan durasi; semua Durasi §8A "tidak tercatat").
- Tidak ada kontradiksi yang tercatat.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Cookie & Data

- Tidak ada modal atau strip cookie yang terlihat di screenshot mana pun.
- Tidak ada banner cookie yang direplika di build.
- Teks di spesifikasi ini HANYA dari screenshot observasi browser; tidak ada teks dari page data / text view yang dikutip sebagai copy teramati.
- Teks halaman error browser load 1 dicatat sebagai catatan observasi, bukan copy situs.
- Tidak ada data pribadi yang dikumpulkan.
