# Laporan Beda — Tidewater Goods Lab Design (gabungan No. 327)

Perbandingan antara situs asli (laporan inspeksi batch 26 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | Kiri atas tautan logo "Tidewater Goods Lab Design", kanan atas tautan pil "Open Studio NYC — Dec 2" | Sama, verbatim; pil berisi marquee teks yang sama | Tidak |
| 2 | Homepage | Marquee pil | Teks pil tampak terpotong/bergerak ("… NYC · Open Studi…") mengindikasikan marquee; gerakan berkelanjutan tidak terukur di tangkapan | Teks pil ber-marquee 48s linear infinite (dari CSS terminal) | Tidak — durasi dari CSS terminal, gerakan tidak terukur visual |
| 3 | Homepage | Hero | "Make the new normal" (heading raksasa tebal hitam), "How we work is changing shape. So is what’s possible.", "LIVE", "FROM ARTIFACT" | Sama, verbatim | Tidak |
| 4 | Homepage | Grid kartu karya | Grid masonry tiga kolom, 23 kartu tombol berujung membulat (gambar dan video loop pendek): "Tidewater Goods Lab Supply", "Tidewater Goods Lab Mobile", "Basket", "Onboarding Graphic", "Renaissance", "Tidewater Goods Lab Racing", "Artifact Identity", "Visual Search", "Tidewater Goods Lab Editions Fall ’26", "Tidewater Goods Lab Admin", "Markets Graph", "Shop Week", "Immersive Search", "Send Money", "Text Strings", "Duo Studio", "Canvas", "Everywhere", "Start Page Hero", "Tinker", "Sidekick", "Shop App Card Stacks", "Card Sorting" | Grid tiga kolom, 23 kartu dengan label yang sama, verbatim; gambar/video diganti placeholder netral berwarna aksen (tanpa video) | Tidak |
| 5 | Homepage | Hover kartu | Hover kartu Tidewater Goods Lab Supply 2×: tidak ada pembesaran, perubahan label, atau gerakan terlihat; video kartu "Unable to play media." | Tidak ada efek hover khusus | Tidak |
| 6 | Homepage | Garis/busur oranye | Garis/busur diagonal oranye bergerak melintasi halaman seiring posisi scroll (busur besar di dekat footer, lalu garis diagonal curam melintasi section pernyataan) | Garis oranye diagonal yang posisi/sudutnya mengikuti scroll (JS, tanpa timer) | Tidak — aproksimasi visual; tidak ada nilai CSS untuk elemen ini |
| 7 | Homepage | Section pernyataan | "Make commerce better for everyone.", "Every 26 seconds, a merchant makes their first sale on Tidewater Goods Lab. That kind of scale changes the job and how we approach design.", "Our design philosophy" | Sama, verbatim; "Our design philosophy" membuka dialog | Tidak |
| 8 | Homepage | Design in public | "Design in public", "Ideas and conversations shaping how we design at Tidewater Goods Lab.", semua entri seperti di spesifikasi §5 | Sama, verbatim | Tidak |
| 9 | Homepage | Lokasi | "Remote by design.", "Together in", "Toronto, Ontario, Canada", "Ottawa, Ontario, Canada", "New York, New York, USA", "View the studio", "Montreal, Quebec, Canada", "Seattle, Washington, USA", "TIDEWATERDESIGN", "2026" | Sama, verbatim | Tidak |
| 10 | Homepage | Penutup | "Help shape what comes next", "Join Tidewater Goods Lab Open Roles" | Sama, verbatim | Tidak |
| 11 | Homepage | Load | Load pertama ter-render putih kosong di lingkungan ini, konten muncul setelah scroll; tidak ada durasi fade/slide terukur | Konten dimuat normal (tanpa layar putih palsu); tidak ada fade saat load | Tidak — layar putih adalah batasan lingkungan |
| 12 | Dialog | Our design philosophy | Dialog hitam layar penuh (URL tetap), "Design is how it works.", "Our goals", "Hire the best people", "Build an environment where the best people can do their best work", "Define the interaction patterns of AI in commerce", "That's it."; ditutup dengan Escape | Dialog hitam layar penuh dengan teks yang sama, verbatim; tampil/sembunyi instan (tanpa gerakan); tutup via tombol close atau Escape | Tidak |
| 13 | Semua | Cookie banner | Tidak ada yang teramati pada tampilan mana pun | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Video loop pendek di kartu karya: menampilkan "Unable to play media." di lingkungan observasi — build memakai placeholder statis berwarna aksen; tidak ada video palsu yang dibuat.
- Load pertama putih kosong: batasan rendering lingkungan, bukan perilaku situs — build tidak meniru layar putih itu.
- Geometri persis garis/busur oranye: tidak ada nilai CSS untuk elemen itu (scroll-driven via JS) — build mengaproksimasi dengan garis oranye diagonal yang posisinya mengikuti scroll.
- Nilai terminal hero-rise 1.9s, kartu slide-in 1.5–2.1s, header-in 0.8s, live-bar 1.6s, livePulse 2s, label fade-in 0.8s, scroll reveal 1.8s/1.2s, dan buka modal 0.576s/0.612s: hanya di section INSPEKSI TERMINAL — browser tidak melihat fade terukur untuk elemen-elemen itu, jadi tidak ada baris §8A tambahan dan tidak diimplementasikan sebagai gerakan di build.
- Teks dialog yang tampak motion-blur/berlapis saat scroll di dalam dialog adalah artefak tampilan, bukan konten — tidak direplika.
