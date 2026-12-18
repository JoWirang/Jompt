# Laporan Beda — Sable & Co Press (gabungan No. 579)

Perbandingan antara situs asli (laporan inspeksi batch 76) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load — loading screen "đạt đỗ" lalu homepage muncul | Loading screen "đạt đỗ" (hitam/abu-abu bertumpuk) lalu homepage muncul | Overlay statis "đạt đỗ" yang langsung hilang saat load, tanpa fade | Tidak — §8A BELUM (loading indicator), "tidak tercatat"; nilai terminal 1,2 detik tidak diisi; efek asli slide, bukan fade |
| 2 | Homepage | Scroll — proyek featured berganti + strip berputar/melengkung | Proyek berganti (Seeson → ISHCMC → Phê La → the Cocoon Vietnam → Cololab); strip bawah berputar/melengkung | Wheel mengganti proyek featured seketika (tanpa transisi); strip berubah posisi/lengkung seketika mengikuti proyek aktif | Tidak — §8A Terverifikasi, "tidak tercatat"; pergantian proyek sendiri instan; strip adalah canvas WebGL tanpa durasi CSS |
| 3 | Homepage | Hover "( Typeface )" | Hover pertama: tidak ada perubahan warna; hover kedua: cincin kecil muncul di bawah link | Hover state: cincin kecil muncul di bawah link, tanpa perubahan warna, tanpa durasi | Tidak — §8A BELUM (hover state), "tidak tercatat"; nilai terminal (scale 0,32 detik / opacity 0,24 detik / rotate 0,4 detik) tidak diisi; perbedaan hover pertama/kedua tidak bisa direplika sebagai state |
| 4 | Homepage | Badge "HOLD TO SEE SUPERPOWER" | Badge melingkar muncul di pembagi tengah saat scroll ke Phê La | Badge tampil saat proyek Phê La aktif, hilang saat proyek lain aktif; seketika, tanpa transisi; tanpa aksi hold | Tidak — §8A BELUM (kemunculan, bukan animasi), "tidak tercatat"; tidak ada aksi hold yang teramati |
| 5 | Homepage | Header | "đạt đỗ" kecil kiri atas; "EN / VI"; "Portfolio © 2026"; "(Typeface)" / "(Info)" / "(Blog)" | Dibangun apa adanya; tidak ada headline besar | Tidak |
| 6 | Homepage | Tagline + layanan | "Brand identity designer with over 10 years of experience"; Services (Logo Design, Branding, Visual Identity, Typeface Design, Print & Publications Design); Other roles (Teaching, Speaking, Advising) | Dibangun apa adanya | Tidak |
| 7 | Homepage | Proyek featured | 01 Seeson 2025; 08 ISHCMC – American Academy 2026; 02 Phê La 2025; 04 the Cocoon Vietnam 2026; 09 Cololab 2020 — masing-masing dengan layanannya | Dibangun apa adanya; proyek awal 01 Seeson 2025 | Tidak |
| 8 | Homepage | Strip bawah | "SEESON", "Phê·La", "8189" [terpotong di beberapa tempat] | Dibangun apa adanya dengan penanda [terpotong]; tidak dilengkapi | Tidak — teks terpotong tidak dilengkapi (§12) |
| 9 | Homepage | Potret + gambar proyek | Potret halftone hitam-putih pria bertopi; gambar proyek abu-abu muted / beige | Placeholder berlabel "[Gambar] Potret halftone hitam-putih pria bertopi" dan "[Gambar] Gambar proyek {nama}" | Tidak — gambar diganti placeholder berlabel |
| 10 | #info | View Info | "Info"; dua paragraf bio; pita logo melingkar dengan "SEESON" terbalik; tombol "Email" / "Be" / "Phone" | Dibangun sebagai second view (klik "( Info )"; kembali via "Back to home") | Tidak — dibangun sebagai view kedua |
| 11 | Semua | Cookie modal / pop-up / chat widget | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Loading screen (§8A baris 1, BELUM — loading indicator): durasi tidak tercatat; nilai terminal 1,2 detik tidak diisi karena baris BELUM; efek asli slide (bukan fade opacity), jadi build menghilangkan overlay seketika tanpa fade.
- Pergantian proyek (§8A baris 2, Terverifikasi): pergantian proyek sendiri instan — yang terverifikasi geraknya adalah strip; strip adalah canvas WebGL "project ribbon" tanpa durasi CSS; build mengganti proyek dan strip seketika.
- Cincin hover (§8A baris 3, BELUM): nilai terminal scale 0,32 detik / opacity 0,24 detik / rotate 0,4 detik tidak diisi karena baris BELUM; build menampilkan cincin sebagai hover state tanpa durasi; perbedaan hover pertama (tanpa perubahan) vs hover kedua (cincin muncul) tidak bisa direplika sebagai state.
- Badge "HOLD TO SEE SUPERPOWER" (§8A baris 4, BELUM — kemunculan, bukan animasi): pemicu terminal "pointer diam 0,5 detik" hanya kandidat (aturan `.snip-hold` tidak membawa `transition` eksplisit); build menampilkan/menyembunyikan badge seketika mengikuti proyek Phê La; tidak ada aksi hold yang teramati, jadi tidak ada aksi hold yang dibangun.
- Strip bawah "SEESON", "Phê·La", "8189" [terpotong di beberapa tempat]: terpotong di view; dikutip apa adanya, tidak dilengkapi.
- "Logo Design, Brandsign Direction" pada Phê La: dikutip verbatim; tidak dikoreksi.
- Footer: tidak teramati; scrolling tidak membuka footer terpisah; tidak dibangun.
- Daftar lengkap proyek: tidak teramati; hanya proyek featured yang dikutip dan dibangun.
- Halaman "(Typeface)" dan "(Blog)": tidak dibuka saat observasi; tidak dibangun sebagai halaman; tautannya tampil sebagai teks navigasi saja.
- Detail kontak di luar tombol "Email" / "Be" / "Phone": tidak teramati.
- Tidak ada video yang main; tidak ada form yang diisi.
