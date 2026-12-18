# Laporan Beda — Replika Cinder Works 58 (806)

- **URL asli:** https://cinderworks58.example
- **Tanggal observasi:** 29 Nov 2026
- **File replika:** `index.html` (single file, inline CSS/JS, tanpa aset eksternal)
- **Status observasi asli:** FULL 3/8 (§8A: r1, r2, r3 Terverifikasi; r4, r5, r6, r7, r8 BELUM)

## Ringkasan

Build mereplika homepage Cinder Works 58 (header, hero dengan gelembung, Core Collections, section personalisasi, newsletter + footer) dan halaman Core Collections sebagai view terpisah dalam file yang sama. Loading screen gelap TIDAK dibangun, sesuai catatan drafting.

## Perbedaan build vs spesifikasi

1. **Loading screen tidak dibangun.** Situs asli menampilkan layar loading gelap "Cinder Works 58 - The ultimate celebration of life." dengan panel yang meluncur ke atas; build langsung menampilkan hero. Disengaja, sesuai catatan drafting. §8A r1 tetap "slide-up 1 detik, delay 1 detik, power2.out" (nilai terukur terminal).
2. **Kata hero fade satu-per-satu.** Dibangun dengan kata-kata yang memudar satu per satu: 1 detik/kata, stagger 0,05 detik, delay 1,5 detik (nilai terukur terminal, r2).
3. **Gelembung hero statis.** Gelembung ungu, magenta, dan teal dibangun sebagai bentuk bulat statis di atas hero; drift/mengambang tidak dibangun karena durasi drift tidak terukur di terminal (0 elemen/kode bubble). §8A r3 tetap "tidak tercatat".
4. **Fade scroll (r4, BELUM) tidak dibangun.** Section tampil statis; tidak ada fade yang ditentukan posisi scroll.
5. **Hover Blossom Hoops — instant swap.** Build mengikuti observasi: gambar langsung berganti ke foto alternatif saat hover dan kembali saat pointer pergi, tanpa transisi. Kode situs memakai crossfade 1 detik — dicatat dua arah di §11, tidak direkonsiliasi.
6. **Hover nav / "Explore our core collections" (r5, r6, BELUM).** Tampil tanpa efek hover khusus, sesuai observasi.
7. **Klik nav "Core Collections".** Situs asli: klik tidak bernavigasi di browser. Build: nav "Core Collections" dan tautan "Explore our core collections" membuka view Collections dalam file yang sama, karena halaman Collections tetap dibangun sebagai view dan perlu bisa dibuka. Perbedaan ini disengaja agar view bisa diakses.
8. **Foto produk.** Foto asli (Blossom Hoops, Reflection Necklace, Flow Ring, foto pria di balik kain tipis, foto tangan memakai cincin) tidak disertakan (tanpa aset eksternal); diganti placeholder berlabel [GAMBAR] dengan warna bernama.
9. **Tombol chat ungu bulat tidak dibangun.** Widget chat hanya dicatat di §12.
10. **Halaman Core Collections.** Dibangun sebagai view terpisah dalam file yang sama (tampil saat nav "Core Collections" atau "Explore our core collections" diklik; "← Back" kembali ke homepage). Filter "All Products ↓" / "All Collections ↓" dan kartu "Blossom Ring Regular" tampil sesuai laporan.
11. **Tanpa banner cookie.** Tidak ada banner cookie di situs asli; build juga tidak punya.

## Yang sama dengan spesifikasi

- Semua teks verbatim dari laporan, termasuk typo "SUSCRIBE TO OUR NEWSLETTER".
- Urutan section, kartu produk, dan isi halaman Collections sesuai §6–§7 spesifikasi.
- Kata hero: 1 detik/kata, stagger 0,05 detik, delay 1,5 detik — sesuai §8A dan inspeksi terminal.

## Yang tidak diverifikasi

- Durasi r3, r4, r5, r6, r7, r8 tetap "tidak tercatat".
- Tujuan tautan "Personalize", "Our Story", "Contact", "FAQ" tidak tercatat.
