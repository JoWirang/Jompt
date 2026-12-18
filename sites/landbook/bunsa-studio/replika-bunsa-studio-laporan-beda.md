# Laporan Beda — Iris Lindholm 75 (gabungan No. 780)

Perbandingan antara situs asli (laporan inspeksi batch 116) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | Titik biru kecil di kiri atas, "Iris Lindholm 75" huruf kapital kecil biru di kanan atas; "Menu" di lingkaran biru pucat di kiri atas pada tampilan reload | Dibangun apa adanya | Tidak |
| 2 | Homepage | Preloader (§8A r1) | Layar loading putih pucat dengan "B" biru di dalam outline oval ganda, ~35 detik menunggu sebelum foto pertama muncul | TIDAK dibangun (loading indicator) | Tidak — sesuai aturan |
| 3 | Homepage | Foto pertama | Foto full-screen ruang tamu berpanel kayu, sofa krem, bunga kuning — tanpa judul terlihat | Placeholder berlabel tanpa judul | Tidak |
| 4 | Homepage | Tumpukan proyek | 10 judul terlihat berurutan: Los Arcos, Grove Townhouse, Lenox House, Sea Ranch Lakes, Ponte Vedra, The Roads, Sound Shore, John Lord House, San Juan, Hudson Farmhouse | Dibangun sebagai tumpukan foto full-screen dengan judul serif putih di kiri bawah; tiap foto sebagai placeholder berlabel krem pucat | Tidak |
| 5 | Homepage | "Aspen Mountain Retreat" | Tidak terlihat di screenshot mana pun (hanya dari page data) | TIDAK dikutip dan TIDAK dibangun | Tidak — sesuai aturan |
| 6 | Homepage | Scroll snap (§8A r3) | Halaman menjepret antar foto proyek full-screen | Tumpukan foto full-screen; snap tidak dibangun sebagai perilaku scroll | Tidak — §8A r3 BELUM |
| 7 | Homepage | Foto placeholder (§8A r4) | Foto muncul dulu sebagai placeholder krem pucat, lalu termuat setelah scroll | Placeholder berlabel krem pucat untuk tiap foto | Tidak — §8A r4 BELUM |
| 8 | Homepage | Hover (§8A r5) | "Menu" dot dan judul "Lenox House" — tidak ada perubahan terlihat | Tidak ada efek hover yang diklaim; durasi tidak diklaim | Tidak — §8A r5 BELUM |
| 9 | Homepage | Footer | Garis biru: "©2026", "Instagram", "Site Credit" | Dibangun apa adanya | Tidak |
| 10 | /work/lenox-house | Transisi halaman (§8A r2) | Overlay logo "B" biru memudar di atas foto saat pindah ke Lenox House | Overlay "B" tampil lalu memudar 0,4 detik sebelum view Lenox muncul (fill terminal) | Tidak — fill diterapkan |
| 11 | /work/lenox-house | Halaman kedua | Hanya foto ruang tamu Lenox dengan header yang sama; tidak ada teks judul proyek yang terlihat | Dibangun sebagai view terpisah: hanya foto (placeholder berlabel), tanpa judul | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Preloader "B" — loading indicator (§8A r1 BELUM), TIDAK dibangun sesuai aturan.
- "Aspen Mountain Retreat" — tidak screenshot-verified, tidak dikutip, tidak dibangun.
- Judul foto pertama — tidak ada judul yang terlihat di screenshot, tidak dibangun.
- Judul proyek di halaman Lenox House — tidak ada teks judul yang terlihat di screenshot atas halaman itu, tidak dibangun.
- Scroll snap (§8A r3, BELUM), placeholder foto → load (§8A r4, BELUM), hover (§8A r5, BELUM): durasi tidak tercatat — build tidak mengklaim durasi; nilai terminal (crossfade slide 0,5 detik, foto fade-in 0,25 detik, dot Menu hover scale 4 + fade 0,3 detik) hanya ada di section INSPEKSI TERMINAL prompt.
- Tidak ada cookie banner / pop-up / modal yang terlihat di situs ini — tidak ada yang tidak dibangun karena itu.
- Tampilan selain desktop — not verified, tidak dibangun.
- FILL yang diterapkan: §8A r2 — overlay "B" saat pindah halaman, fade 0,4 detik (Preloader wrapper, transition opacity 0.4s ease-out).
