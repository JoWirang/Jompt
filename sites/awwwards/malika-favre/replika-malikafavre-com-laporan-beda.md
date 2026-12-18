# Laporan Beda — Cairn Provisions (gabungan No. 740)

Perbandingan antara situs asli (laporan inspeksi batch 108) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Banner sale marquee (§8A r1) | "Enjoy 20% off all editions with code WINTER20." / "THE WINTER SALE IS OPEN." — teks berjalan ke kiri | Dibangun sebagai marquee berjalan, 30 detik per siklus (FILL terukur dari terminal: `data-scrolling-speed="30"` + `--animation-speed: 30s`) | Tidak |
| 2 | Homepage | Navigasi | Mark mark merah + "SHOP", "WORK", "BAZAAR", "ABOUT", "CONTACT", "Login" | Dibangun apa adanya; mark bibir sebagai bentuk merah sederhana | Tidak |
| 3 | Homepage | Dropdown SHOP (§8A r2) | Panel putih instant: "All Limited Editions", "The Harbor Weekly", "Théâtre des Trois Rives", "The Literature Classics", "Collaborations", "Editions by theme ⌄" | Dibangun sebagai dropdown hover instant (tanpa transisi) | Tidak — §8A r2 BELUM |
| 4 | Homepage | Dropdown WORK (§8A r3) | Panel putih instant: "Women ⌄", "Geometry ⌄", "Society ⌄", "Erotica ⌄", "Travel", "Collaborations" | Dibangun sebagai dropdown hover instant (tanpa transisi) | Tidak — §8A r3 BELUM |
| 5 | Homepage | Hero | Ilustrasi berani biru/hitam/merah/putih + "20% off with code WINTER20", "2026 Winter Sale", "EXPLORE" | Dibangun apa adanya; ilustrasi sebagai placeholder berlabel [GAMBAR ...] | Tidak |
| 6 | Homepage | Limited Editions | "Limited Editions", "The Shop", "DISCOVER" | Dibangun apa adanya | Tidak |
| 7 | Homepage | Open Editions | "TOP", "Open Editions", "The Harbor Weekly", "DISCOVER" | Dibangun apa adanya | Tidak |
| 8 | Homepage | Portfolio / The Work | Section merah, teks putih, foto, "Portfolio", "The Work", "EXPLORE" | Dibangun apa adanya; foto sebagai placeholder berlabel [GAMBAR ...] | Tidak |
| 9 | Homepage | Bazaar | "Curated by Cairn Provisions", "The Bazaar", "DISCOVER" + kolase produk warna-warni | Dibangun apa adanya; kolase sebagai placeholder berlabel [GAMBAR ...] | Tidak |
| 10 | Homepage | Newsletter | "The Newsletter", "Sign up below and get 10% off all editions and books on your first order.", "A little welcome treat.", "Enter your email", "SUBMIT" | Dibangun sebagai teks statis (tanpa form fungsional) | Tidak |
| 11 | Homepage | FAQ | "Frequently asked questions" + "Shipping & delivery", "Import & taxes", "Returns & exchanges", "Contacting us" (jawaban collapsed) | Pertanyaan dibangun apa adanya; jawaban tidak dibangun | Tidak — §12 |
| 12 | Homepage | Footer | "Photogram", "Animations by Mathis Maillard", "Shipping policy", "Returns Policy", "Privacy policy", "Copyright © 2026 Cairn Provisions .", "TOP" | Dibangun apa adanya | Tidak |
| 13 | Homepage | Nav sticky (§8A r4) | Banner sale menjauh saat scroll, nav putih tetap di atas | Nav dibangun sticky di atas (tanpa animasi) | Tidak — §8A r4 BELUM |
| 14 | The artist (view) | Halaman kedua | "Cairn Provisions", "I am a French artist based in Marisol. My bold, minimal style always springs from a strong" [terpotong] | Dibangun sebagai view; kalimat dikutip verbatim sampai titik terpotongnya | Tidak — §12 |

## Yang tidak bisa direplika (dan kenapa)

- Pop-up newsletter ("Get 10% off on your first order!", "Stay in the loop by signing up below and get 10% off your first order. A little welcome treat.", "Enter your email", "SUBMIT") — TIDAK dibangun; pop-up muncul setelah hover SHOP pertama dan ditutup pakai close-nya sendiri (bukan kontrol cookie); teksnya di §12 spec.
- Jawaban FAQ — collapsed, tidak terlihat, tidak dibangun.
- Tidak ada cookie banner, dialog, atau strip di situs ini — tidak ada yang perlu dicatat sebagai cookie.
- "Login" — tidak diklik; halaman login tidak dibuka, tidak dibangun.
- Kalimat halaman The artist terpotong di screenshot — dikutip verbatim sampai titik terpotongnya, tidak dilengkapi.
- §8A 1/4: r1 marquee 30 detik adalah nilai TERUKUR (bukan stand-in); r2/r3/r4 BELUM, tidak ada stand-in lain di build situs ini.
